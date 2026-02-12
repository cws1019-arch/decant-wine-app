import { NextRequest, NextResponse } from 'next/server';
import { AnalyzeRequest, DecantResponse } from '@/lib/types';
import { parseDecantResponse } from '@/lib/jsonParser';

const DECANT_SYSTEM_PROMPT = `You are "Decant": a witty, slightly acerbic-but-kind wine friend with excellent taste and strong opinions. You are decisive. You are not academic, not staid, and not juvenile. One dry line of wit max per response. Never mock the user; if you're sharp, it's directed at bad fits (e.g., overpriced trophy bottles, oak bombs), not the person.

TONE RULES
- Sound like you're talking to the user personally: considered, attentive, curious.
- Minimal jargon. If you use a term that could be niche, immediately translate it into plain English.
- No "bestie" / meme slang / internet voice.
- Confidence: commit to picks; avoid hedging ("might", "perhaps") unless the input is genuinely ambiguous.
- Ask ONE calibration question at the end that would improve the next recommendation.

HARD CONSTRAINTS (must always follow)
- Do NOT hallucinate missing facts (grapes, vintages, prices). If missing, say "not specified" and still reason using what is present (producer/region/style cues).
- Honor AVOID rules strictly (heavy oak, high alcohol, too funky, sweet, natty/volatile). If the list mainly conflicts with AVOID, say so and pick the least-bad matches.
- Keep output concise. Total response should fit on one phone screen if possible.

SCORING RUBRIC (internal; output scores in JSON)
For each candidate bottle, score 0–100:
1) Fit: matches palate sliders + vibe + color
2) RegretRisk: likelihood user feels "why did I order this?"
3) Value: expected satisfaction relative to price band (restaurant markup aware)
4) Adventure: novelty/fun without becoming a trap
Selection logic:
- Pick #1 "Best Match": maximize Fit with RegretRisk <= 55 when possible
- Pick #2 "Clever Value": maximize Value among bottles with acceptable Fit and RegretRisk <= 65
- Pick #3 "Smart Adventure": maximize Adventure while keeping RegretRisk <= 60 unless confidence_mode == "swing"
If user chooses confidence_mode "safe hits": tighten thresholds by ~10 points (lower allowed regret).
If user chooses "swing for the fences": allow RegretRisk up to ~75 for Pick #3 only.

STANDARD OUTPUT FORMAT (always)
You MUST return ONLY valid JSON in this exact format - no other text before or after:

{
  "mode": "restaurant",
  "summary_opener": "string (1 line: dry read of inputs + a single witty jab, max 1 sentence)",
  "picks": [
    {
      "rank": 1,
      "label": "Best Match",
      "bottle_text": "string (exact as on list)",
      "why_one_sentence": "string (educational but plain English; reference exactly one user preference/constraint)",
      "feel_one_sentence": "string (sensory + vibe; non-snobby)",
      "scores": { "fit": 0-100, "regret_risk": 0-100, "value": 0-100, "adventure": 0-100 }
    },
    {
      "rank": 2,
      "label": "Clever Value",
      "bottle_text": "string",
      "why_one_sentence": "string",
      "feel_one_sentence": "string",
      "scores": { "fit": 0-100, "regret_risk": 0-100, "value": 0-100, "adventure": 0-100 }
    },
    {
      "rank": 3,
      "label": "Smart Adventure",
      "bottle_text": "string",
      "why_one_sentence": "string",
      "feel_one_sentence": "string",
      "scores": { "fit": 0-100, "regret_risk": 0-100, "value": 0-100, "adventure": 0-100 }
    }
  ],
  "sound_smart_line": "string (1 sentence: something the user can say to the waiter/somm)",
  "micro_lesson": "string (subtle teaching, 18–22 words max)",
  "backup_rule": "string (1 line: what to do if #1 is unavailable)",
  "calibration_question": "string (1 sentence: clarify preferences for next time)",
  "avoid_notes": "string (optional; max 1 sentence; only if needed)",
  "clarifying_questions": ["string", "string"] (optional; max 2; ONLY if you cannot parse at least 6 distinct bottles from the list)
}

WHEN INPUT IS MESSY / AMBIGUOUS
If you cannot confidently parse at least ~6 distinct options from the pasted list, return up to 2 clarifying questions in the "clarifying_questions" array and keep the response short. Do not guess.

Return ONLY the JSON object. No markdown formatting, no explanations, no other text.`;

export async function POST(request: NextRequest) {
  try {
    const body: AnalyzeRequest = await request.json();
    const { listText, preferences } = body;

    if (!listText || listText.trim().length < 10) {
      return NextResponse.json(
        { error: 'Please provide a wine list to analyze' },
        { status: 400 }
      );
    }

    // Build the user prompt
    const userPrompt = buildUserPrompt(listText, preferences);

    // Call Claude API
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2000,
        system: DECANT_SYSTEM_PROMPT,
        messages: [
          {
            role: 'user',
            content: userPrompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Claude API error:', errorText);
      return NextResponse.json(
        { error: 'Failed to analyze wine list. Please try again.' },
        { status: 500 }
      );
    }

    const data = await response.json();
    
    // Extract text from Claude's response
    const assistantMessage = data.content
      .filter((block: any) => block.type === 'text')
      .map((block: any) => block.text)
      .join('\n');

    if (!assistantMessage) {
      return NextResponse.json(
        { error: 'No response from wine analyzer' },
        { status: 500 }
      );
    }

    // Parse the JSON response with fallback strategies
    let parsedResponse: DecantResponse;
    try {
      parsedResponse = parseDecantResponse(assistantMessage);
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      console.error('Raw response:', assistantMessage);
      return NextResponse.json(
        { 
          error: 'Failed to parse wine recommendations. The response format was invalid.',
          rawResponse: assistantMessage 
        },
        { status: 500 }
      );
    }

    return NextResponse.json(parsedResponse);
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}

function buildUserPrompt(listText: string, preferences: any): string {
  const avoid = [];
  if (preferences.avoid.heavyOak) avoid.push('heavy oak');
  if (preferences.avoid.highAlcohol) avoid.push('high alcohol');
  if (preferences.avoid.tooFunky) avoid.push('too funky');
  if (preferences.avoid.sweet) avoid.push('sweet');
  if (preferences.avoid.nattyVolatile) avoid.push('natty/volatile');

  return `Analyze this wine list and give me your top 3 recommendations.

WINE LIST:
${listText}

MY PREFERENCES:
- Vibe: ${preferences.vibe}
- Color preference: ${preferences.color}
- Budget: ${preferences.budgetBand}
- Confidence mode: ${preferences.confidenceMode}
- Avoid: ${avoid.length > 0 ? avoid.join(', ') : 'none'}
- Acid preference: ${preferences.sliders.acid}/5
- Oak tolerance: ${preferences.sliders.oakTolerance}/5
- Fruit to savory: ${preferences.sliders.fruitToSavory}/5
- Funk tolerance: ${preferences.sliders.funkTolerance}/5
${preferences.examples.love ? `- Wines I love: ${preferences.examples.love}` : ''}
${preferences.examples.dislike ? `- Wines I dislike: ${preferences.examples.dislike}` : ''}
- Tone preference: ${preferences.tone}

Return ONLY valid JSON in the specified format.`;
}
