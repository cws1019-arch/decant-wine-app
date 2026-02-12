# Decant - Your Witty Wine Companion

A sophisticated wine recommendation app that analyzes restaurant wine lists and provides three smart picks based on your preferences. Features a distinctive "Decant" personality - witty, slightly acerbic but kind, with strong opinions and zero pretense.

## Features

- **Smart Recommendations**: Get 3 wine picks (Best Match, Clever Value, Smart Adventure)
- **Detailed Scoring**: Each pick scored on Fit, Regret Risk, Value, and Adventure
- **Preference Controls**: 
  - Vibe (date night, celebratory, cozy, etc.)
  - Color preference (red, white, bubbles, rosé, open-minded)
  - Budget bands
  - Confidence mode (safe hits, balanced, swing)
  - Avoidance filters (heavy oak, high alcohol, too funky, sweet, natty/volatile)
  - Palate sliders (acid, oak tolerance, fruit to savory, funk tolerance)
- **"Sound Smart" Line**: Get a line to impress your sommelier
- **Micro-lessons**: Learn something new with each recommendation
- **Free Tier**: 2 analyses per month (resets monthly)
- **Robust JSON Parsing**: Multiple fallback strategies for error-free results

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (with custom wine-themed colors)
- **Claude API** (Sonnet 4) for recommendations
- **localStorage** for usage tracking

## Local Development

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repo-url>
cd decant-wine-app
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Important Note on API

The app calls the Claude API from the backend route at `/api/analyze`. In the current implementation, the API call **does not include an API key** because it's designed to work in the Claude.ai environment where authentication is handled automatically.

**For standalone deployment**, you'll need to:

1. Get an Anthropic API key from [console.anthropic.com](https://console.anthropic.com)
2. Add it to your environment variables:
```bash
# .env.local
ANTHROPIC_API_KEY=your_api_key_here
```
3. Update `app/api/analyze/route.ts` to include the API key in headers:
```typescript
headers: {
  'Content-Type': 'application/json',
  'anthropic-version': '2023-06-01',
  'x-api-key': process.env.ANTHROPIC_API_KEY, // Add this line
},
```

## Usage

1. **Paste Wine List**: Copy and paste a restaurant's wine list into the text area
2. **Set Preferences**: Choose your vibe, color preference, budget, and other settings
3. **Analyze**: Click "Analyze Wine List" to get recommendations
4. **Review Results**: Get 3 smart picks with explanations, scores, and tips

### Example Wine List Format

```
2019 Châteauneuf-du-Pape, Domaine du Vieux Télégraphe - $95
2020 Barolo, Pio Cesare - $120
2021 Meursault, Louis Jadot - $85
2018 Brunello di Montalcino, Biondi-Santi - $185
2020 Rioja Reserva, López de Heredia - $75
```

The more detail you provide (vintage, producer, price), the better the recommendations.

## Project Structure

```
decant-wine-app/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts          # API endpoint for wine analysis
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Main page component
│   └── globals.css               # Global styles
├── components/
│   ├── WineListInput.tsx         # Wine list textarea
│   ├── PreferencesForm.tsx       # Preference controls
│   └── ResultsDisplay.tsx        # Results rendering
├── lib/
│   ├── types.ts                  # TypeScript interfaces
│   ├── usage.ts                  # Free tier tracking
│   └── jsonParser.ts             # Robust JSON parsing
├── public/                       # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variable `ANTHROPIC_API_KEY`
4. Deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js:

- **Netlify**: Use the Next.js build plugin
- **Railway**: Supports Next.js out of the box
- **Render**: Configure as a Next.js app
- **AWS Amplify**: Use the Next.js preset

**Remember to add `ANTHROPIC_API_KEY` to your environment variables!**

### Build Commands

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Features Roadmap

### Tier 1 ($10.99/mo) - Coming Soon
- 30 analyses per month
- Saved palate preferences
- Wine history tracking
- Stripe payment integration
- User authentication

### Future Enhancements
- Retail wine page support
- Wine pairing suggestions
- Restaurant database integration
- Wine cellar management
- Social sharing

## Design Philosophy

Decant embraces a refined, wine-centric aesthetic:

- **Typography**: Cormorant Garamond (serif) + Manrope (sans-serif)
- **Colors**: Wine/burgundy palette with cream backgrounds
- **Tone**: Sophisticated but approachable, witty but never mean
- **UX**: One-screen workflow, progressive disclosure, mobile-first

## Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details

## Disclaimer

Decant provides heuristic recommendations based on available information. Wine preferences are subjective and recommendations should be verified with restaurant staff. Always drink responsibly.

Wine knowledge is powered by AI and should be used as a helpful guide, not absolute truth. When in doubt, ask your sommelier!

## Support

For issues or questions:
- Open a GitHub issue
- Contact: [your-email]

---

**Built with 🍷 by wine lovers, for wine lovers**
