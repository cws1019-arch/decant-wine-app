'use client';

import { useState, useEffect } from 'react';
import { WinePreferences } from '@/lib/types';
import { getRemainingUses, canUse, incrementUsage, getResetDateString } from '@/lib/usage';
import WineListInput from '@/components/WineListInput';
import PreferencesForm from '@/components/PreferencesForm';
import ResultsDisplay from '@/components/ResultsDisplay';

export default function Home() {
  const [listText, setListText] = useState('');
  const [preferences, setPreferences] = useState<WinePreferences>({
    vibe: 'date night',
    color: 'red',
    budgetBand: '$80-150',
    confidenceMode: 'balanced',
    avoid: {
      heavyOak: false,
      highAlcohol: false,
      tooFunky: false,
      sweet: false,
      nattyVolatile: false,
    },
    sliders: {
      acid: 3,
      oakTolerance: 3,
      fruitToSavory: 3,
      funkTolerance: 2,
    },
    examples: {
      love: '',
      dislike: '',
    },
    tone: 'dry',
  });
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [remainingUses, setRemainingUses] = useState(2);
  const [resetDate, setResetDate] = useState('');

  useEffect(() => {
    // Update usage info on mount
    setRemainingUses(getRemainingUses());
    setResetDate(getResetDateString());
  }, []);

  const handleAnalyze = async () => {
    if (!canUse()) {
      setError('You\'ve used all your free analyses this month. Upgrade to continue.');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          listText,
          preferences,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze');
      }

      // Increment usage count
      incrementUsage();
      setRemainingUses(getRemainingUses());

      setResults(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setResults(null);
    setError(null);
  };

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b-2 border-wine-200 bg-white/60 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-serif font-bold text-wine-900 tracking-tight">
                Decant
              </h1>
              <p className="text-sm text-wine-600 mt-1 font-sans">
                Your acerbic wine companion
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-wine-700 font-medium">
                {remainingUses} {remainingUses === 1 ? 'analysis' : 'analyses'} remaining
              </div>
              <div className="text-xs text-wine-500">
                Resets {resetDate}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!results ? (
          <div className="space-y-8">
            {/* Usage Warning */}
            {remainingUses === 0 && (
              <div className="wine-card border-burgundy-300 bg-burgundy-50/50">
                <div className="flex items-start space-x-3">
                  <svg className="w-6 h-6 text-burgundy-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <h3 className="font-semibold text-burgundy-900">Free tier limit reached</h3>
                    <p className="text-sm text-burgundy-700 mt-1">
                      You've used all {2} free analyses this month. Upgrade to Tier 1 ($10.99/mo) for 30 analyses per month plus saved preferences.
                    </p>
                    <button className="mt-3 px-4 py-2 bg-burgundy-600 hover:bg-burgundy-700 text-white text-sm font-medium rounded-lg transition-colors">
                      Upgrade Now
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Main Input Area */}
            <div className="wine-card">
              <WineListInput 
                value={listText} 
                onChange={setListText}
              />
            </div>

            {/* Preferences */}
            <div className="wine-card">
              <PreferencesForm
                preferences={preferences}
                onChange={setPreferences}
              />
            </div>

            {/* Analyze Button */}
            <div className="flex justify-center">
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !listText.trim() || remainingUses === 0}
                className={`wine-button text-lg px-12 py-4 disabled:opacity-50 disabled:cursor-not-allowed ${
                  isAnalyzing ? 'animate-pulse' : ''
                }`}
              >
                {isAnalyzing ? 'Analyzing...' : 'Analyze Wine List'}
              </button>
            </div>

            {/* Error Display */}
            {error && (
              <div className="wine-card border-red-300 bg-red-50">
                <div className="flex items-start space-x-3">
                  <svg className="w-6 h-6 text-red-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-red-800">{error}</p>
                </div>
              </div>
            )}

            {/* Footer Disclaimer */}
            <div className="text-center text-xs text-wine-500 mt-12">
              <p>Heuristic recommendations based on available information. Drink responsibly.</p>
              <p className="mt-1">Wine knowledge powered by AI • Always verify with your sommelier</p>
            </div>
          </div>
        ) : (
          <ResultsDisplay 
            results={results} 
            onReset={handleReset}
          />
        )}
      </div>
    </main>
  );
}
