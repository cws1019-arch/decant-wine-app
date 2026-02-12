'use client';

interface WineListInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function WineListInput({ value, onChange }: WineListInputProps) {
  return (
    <div className="space-y-3">
      <label htmlFor="wine-list" className="block">
        <span className="text-lg font-serif font-semibold text-wine-900">
          Paste the wine list
        </span>
        <span className="block text-sm text-wine-600 mt-1">
          Copy and paste from the restaurant's menu or wine list
        </span>
      </label>
      <textarea
        id="wine-list"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste wine list here... 

Example:
2019 Châteauneuf-du-Pape, Domaine du Vieux Télégraphe - $95
2020 Barolo, Pio Cesare - $120
2021 Meursault, Louis Jadot - $85
..."
        className="w-full h-64 wine-input font-mono text-sm resize-y"
        spellCheck={false}
      />
      <p className="text-xs text-wine-500">
        Include as much detail as possible: wine name, producer, vintage, price
      </p>
    </div>
  );
}
