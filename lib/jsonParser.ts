import { DecantResponse } from './types';

/**
 * Attempts to repair common JSON formatting issues
 */
export function repairJSON(jsonString: string): string {
  let repaired = jsonString.trim();
  
  // Remove markdown code blocks if present
  repaired = repaired.replace(/^```json?\s*/i, '');
  repaired = repaired.replace(/\s*```\s*$/i, '');
  
  // Remove any leading/trailing text that's not JSON
  const jsonStart = repaired.indexOf('{');
  const jsonEnd = repaired.lastIndexOf('}');
  
  if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
    repaired = repaired.substring(jsonStart, jsonEnd + 1);
  }
  
  // Fix common escaping issues
  repaired = repaired.replace(/\n/g, '\\n');
  repaired = repaired.replace(/\r/g, '\\r');
  repaired = repaired.replace(/\t/g, '\\t');
  
  // Fix trailing commas in objects and arrays
  repaired = repaired.replace(/,(\s*[}\]])/g, '$1');
  
  // Fix unescaped quotes in strings (basic attempt)
  // This is tricky and may not catch all cases
  
  return repaired;
}

/**
 * Parses JSON with multiple fallback strategies
 */
export function parseDecantResponse(responseText: string): DecantResponse {
  // Strategy 1: Direct parse
  try {
    const parsed = JSON.parse(responseText);
    return validateDecantResponse(parsed);
  } catch (e) {
    // Continue to next strategy
  }

  // Strategy 2: Repair and parse
  try {
    const repaired = repairJSON(responseText);
    const parsed = JSON.parse(repaired);
    return validateDecantResponse(parsed);
  } catch (e) {
    // Continue to next strategy
  }

  // Strategy 3: Extract JSON from mixed content
  try {
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return validateDecantResponse(parsed);
    }
  } catch (e) {
    // Continue to next strategy
  }

  // Strategy 4: Try with repaired extracted JSON
  try {
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const repaired = repairJSON(jsonMatch[0]);
      const parsed = JSON.parse(repaired);
      return validateDecantResponse(parsed);
    }
  } catch (e) {
    // All strategies failed
  }

  throw new Error('Unable to parse response as valid JSON');
}

/**
 * Validates and normalizes the response structure
 */
function validateDecantResponse(data: any): DecantResponse {
  if (!data || typeof data !== 'object') {
    throw new Error('Response is not an object');
  }

  // Check for clarifying questions (ambiguous input)
  if (data.clarifying_questions && Array.isArray(data.clarifying_questions)) {
    return {
      mode: 'restaurant',
      summary_opener: data.summary_opener || 'Need some clarification...',
      picks: [],
      sound_smart_line: '',
      micro_lesson: '',
      backup_rule: '',
      calibration_question: '',
      clarifying_questions: data.clarifying_questions,
    };
  }

  // Validate required fields
  if (!data.picks || !Array.isArray(data.picks) || data.picks.length !== 3) {
    throw new Error('Response must contain exactly 3 picks');
  }

  // Ensure all picks have required fields
  data.picks.forEach((pick: any, index: number) => {
    if (!pick.bottle_text || !pick.why_one_sentence || !pick.feel_one_sentence) {
      throw new Error(`Pick ${index + 1} is missing required fields`);
    }
    if (!pick.scores || typeof pick.scores !== 'object') {
      throw new Error(`Pick ${index + 1} is missing scores`);
    }
  });

  return data as DecantResponse;
}
