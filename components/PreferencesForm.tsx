'use client';

import { WinePreferences } from '@/lib/types';

interface PreferencesFormProps {
  preferences: WinePreferences;
  onChange: (preferences: WinePreferences) => void;
}

export default function PreferencesForm({ preferences, onChange }: PreferencesFormProps) {
  const updateField = <K extends keyof WinePreferences>(
    field: K,
    value: WinePreferences[K]
  ) => {
    onChange({ ...preferences, [field]: value });
  };

  const updateSlider = (slider: keyof WinePreferences['sliders'], value: number) => {
    onChange({
      ...preferences,
      sliders: { ...preferences.sliders, [slider]: value },
    });
  };

  const updateAvoid = (avoid: keyof WinePreferences['avoid'], value: boolean) => {
    onChange({
      ...preferences,
      avoid: { ...preferences.avoid, [avoid]: value },
    });
  };

  const updateExample = (example: keyof WinePreferences['examples'], value: string) => {
    onChange({
      ...preferences,
      examples: { ...preferences.examples, [example]: value },
    });
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-serif font-bold text-wine-900">Your preferences</h2>

      {/* Vibe */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-wine-900">Vibe</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {(['date night', 'celebratory', 'cozy', 'impress', 'adventurous', 'safe'] as const).map(
            (vibe) => (
              <button
                key={vibe}
                type="button"
                onClick={() => updateField('vibe', vibe)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  preferences.vibe === vibe
                    ? 'bg-wine-700 text-white shadow-md'
                    : 'bg-wine-50 text-wine-700 hover:bg-wine-100'
                }`}
              >
                {vibe}
              </button>
            )
          )}
        </div>
      </div>

      {/* Color */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-wine-900">Color preference</label>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {(['red', 'white', 'bubbles', 'rose', 'open-minded'] as const).map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => updateField('color', color)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                preferences.color === color
                  ? 'bg-wine-700 text-white shadow-md'
                  : 'bg-wine-50 text-wine-700 hover:bg-wine-100'
              }`}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      {/* Budget */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-wine-900">Budget per bottle</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(['<$80', '$80-150', '$150-300', '$300+'] as const).map((budget) => (
            <button
              key={budget}
              type="button"
              onClick={() => updateField('budgetBand', budget)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                preferences.budgetBand === budget
                  ? 'bg-wine-700 text-white shadow-md'
                  : 'bg-wine-50 text-wine-700 hover:bg-wine-100'
              }`}
            >
              {budget}
            </button>
          ))}
        </div>
      </div>

      {/* Confidence Mode */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-wine-900">Confidence mode</label>
        <div className="grid grid-cols-3 gap-2">
          {(['safe hits', 'balanced', 'swing'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => updateField('confidenceMode', mode)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                preferences.confidenceMode === mode
                  ? 'bg-wine-700 text-white shadow-md'
                  : 'bg-wine-50 text-wine-700 hover:bg-wine-100'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
        <p className="text-xs text-wine-600">
          Safe = crowd pleasers • Balanced = some adventure • Swing = bold choices
        </p>
      </div>

      {/* Avoid Checkboxes */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-wine-900">Things to avoid</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { key: 'heavyOak' as const, label: 'Heavy oak' },
            { key: 'highAlcohol' as const, label: 'High alcohol' },
            { key: 'tooFunky' as const, label: 'Too funky' },
            { key: 'sweet' as const, label: 'Sweet' },
            { key: 'nattyVolatile' as const, label: 'Natty/volatile' },
          ].map(({ key, label }) => (
            <label key={key} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={preferences.avoid[key]}
                onChange={(e) => updateAvoid(key, e.target.checked)}
                className="w-4 h-4 text-wine-700 border-wine-300 rounded focus:ring-wine-500"
              />
              <span className="text-sm text-wine-800">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Sliders */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-wine-900">Palate preferences</h3>
        
        {[
          { key: 'acid' as const, label: 'Acidity', low: 'Low', high: 'High' },
          { key: 'oakTolerance' as const, label: 'Oak tolerance', low: 'None', high: 'Love it' },
          { key: 'fruitToSavory' as const, label: 'Fruit to savory', low: 'Fruity', high: 'Savory' },
          { key: 'funkTolerance' as const, label: 'Funk tolerance', low: 'Clean', high: 'Funky' },
        ].map(({ key, label, low, high }) => (
          <div key={key} className="space-y-1">
            <div className="flex justify-between text-xs text-wine-700">
              <span>{label}</span>
              <span className="font-semibold">{preferences.sliders[key]}/5</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value={preferences.sliders[key]}
              onChange={(e) => updateSlider(key, parseInt(e.target.value))}
              className="wine-slider"
            />
            <div className="flex justify-between text-xs text-wine-500">
              <span>{low}</span>
              <span>{high}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Examples (optional) */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-wine-900">Examples (optional)</h3>
        
        <div className="space-y-2">
          <label htmlFor="love" className="block text-xs text-wine-700">
            Wines you love
          </label>
          <input
            id="love"
            type="text"
            value={preferences.examples.love}
            onChange={(e) => updateExample('love', e.target.value)}
            placeholder="e.g., Brunello, Oregon Pinot, Chablis"
            className="w-full wine-input text-sm"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="dislike" className="block text-xs text-wine-700">
            Wines you dislike
          </label>
          <input
            id="dislike"
            type="text"
            value={preferences.examples.dislike}
            onChange={(e) => updateExample('dislike', e.target.value)}
            placeholder="e.g., Oaky Chardonnay, Malbec"
            className="w-full wine-input text-sm"
          />
        </div>
      </div>

      {/* Tone */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-wine-900">Response tone</label>
        <div className="grid grid-cols-3 gap-2">
          {(['straight', 'dry', 'sharp'] as const).map((tone) => (
            <button
              key={tone}
              type="button"
              onClick={() => updateField('tone', tone)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                preferences.tone === tone
                  ? 'bg-wine-700 text-white shadow-md'
                  : 'bg-wine-50 text-wine-700 hover:bg-wine-100'
              }`}
            >
              {tone}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
