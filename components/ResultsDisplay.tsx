'use client';

import { DecantResponse } from '@/lib/types';

interface ResultsDisplayProps {
  results: DecantResponse;
  onReset: () => void;
}

export default function ResultsDisplay({ results, onReset }: ResultsDisplayProps) {
  // Handle clarifying questions case
  if (results.clarifying_questions && results.clarifying_questions.length > 0) {
    return (
      <div className="space-y-6 animate-fadeInUp">
        <div className="flex justify-between items-start">
          <h2 className="text-3xl font-serif font-bold text-wine-900">
            Need clarification
          </h2>
          <button
            onClick={onReset}
            className="text-wine-600 hover:text-wine-800 text-sm font-medium"
          >
            ← Back
          </button>
        </div>

        <div className="wine-card">
          <p className="text-wine-800 mb-4">{results.summary_opener}</p>
          <div className="space-y-3">
            {results.clarifying_questions.map((question, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-wine-50 rounded-lg">
                <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-wine-600 text-white text-xs font-bold rounded-full">
                  {index + 1}
                </span>
                <p className="text-wine-800">{question}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <button onClick={onReset} className="wine-button">
            Update wine list
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeInUp">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-serif font-bold text-wine-900">
            Your recommendations
          </h2>
          <p className="text-wine-600 mt-2 italic">"{results.summary_opener}"</p>
        </div>
        <button
          onClick={onReset}
          className="text-wine-600 hover:text-wine-800 text-sm font-medium flex items-center space-x-1"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>New analysis</span>
        </button>
      </div>

      {/* Avoid Notes (if present) */}
      {results.avoid_notes && (
        <div className="wine-card border-amber-300 bg-amber-50/50">
          <div className="flex items-start space-x-3">
            <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <p className="text-amber-900 text-sm">{results.avoid_notes}</p>
          </div>
        </div>
      )}

      {/* Wine Picks */}
      <div className="space-y-6">
        {results.picks.map((pick, index) => (
          <div 
            key={pick.rank} 
            className="wine-card hover:border-wine-300 transition-all"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Header with rank badge */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-10 h-10 bg-wine-700 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  {pick.rank}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-wine-600 uppercase tracking-wide">
                    {pick.label}
                  </h3>
                  <p className="text-lg font-serif font-semibold text-wine-900 mt-1">
                    {pick.bottle_text}
                  </p>
                </div>
              </div>
            </div>

            {/* Why and Feel */}
            <div className="space-y-3 mb-4">
              <div className="flex items-start space-x-2">
                <svg className="w-5 h-5 text-wine-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-wine-800">{pick.why_one_sentence}</p>
              </div>
              <div className="flex items-start space-x-2">
                <svg className="w-5 h-5 text-wine-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-wine-700 italic">{pick.feel_one_sentence}</p>
              </div>
            </div>

            {/* Scores */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-wine-100">
              {[
                { label: 'Fit', value: pick.scores.fit, color: 'bg-emerald-500' },
                { label: 'Regret Risk', value: pick.scores.regret_risk, color: 'bg-red-500' },
                { label: 'Value', value: pick.scores.value, color: 'bg-blue-500' },
                { label: 'Adventure', value: pick.scores.adventure, color: 'bg-purple-500' },
              ].map((score) => (
                <div key={score.label} className="space-y-1">
                  <div className="flex justify-between text-xs text-wine-600">
                    <span>{score.label}</span>
                    <span className="font-semibold">{score.value}</span>
                  </div>
                  <div className="h-2 bg-wine-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${score.color} transition-all duration-500 rounded-full`}
                      style={{ width: `${score.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Sound Smart Section */}
      <div className="wine-card bg-gradient-to-br from-wine-50 to-burgundy-50 border-wine-200">
        <div className="flex items-start space-x-3">
          <svg className="w-6 h-6 text-wine-700 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          <div className="flex-1">
            <h4 className="font-semibold text-wine-900 mb-1">Say to the sommelier:</h4>
            <p className="text-wine-800 italic">"{results.sound_smart_line}"</p>
          </div>
        </div>
      </div>

      {/* Quick Tips */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="wine-card bg-wine-50/50">
          <h4 className="font-semibold text-wine-900 text-sm mb-2">💡 Quick lesson</h4>
          <p className="text-wine-700 text-sm">{results.micro_lesson}</p>
        </div>
        <div className="wine-card bg-wine-50/50">
          <h4 className="font-semibold text-wine-900 text-sm mb-2">🔄 Backup plan</h4>
          <p className="text-wine-700 text-sm">{results.backup_rule}</p>
        </div>
      </div>

      {/* Calibration Question */}
      <div className="wine-card border-burgundy-200 bg-burgundy-50/30">
        <div className="flex items-start space-x-3">
          <svg className="w-6 h-6 text-burgundy-700 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h4 className="font-semibold text-burgundy-900 mb-1">For next time:</h4>
            <p className="text-burgundy-800">{results.calibration_question}</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-center space-x-4">
        <button onClick={onReset} className="wine-button">
          Analyze another list
        </button>
      </div>
    </div>
  );
}
