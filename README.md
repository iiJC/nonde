# 🍾 nonde

A web application for party drinking games, starting with **Spin the Bottle**.

## Features

### Spin the Bottle

- Add/remove players dynamically
- Smooth bottle spin animation
- **Alcoholic Mode** toggle for drinking game punishments
- Customizable punishment list
- Random punishment assignment after each spin
- Mobile-friendly responsive design

### Coming Soon

- Truth or Dare
- Never Have I Ever
- Kings Cup
- And more drinking games!

## Tech Stack

- **Vite** - Fast build tool and dev server
- **React** - UI framework
- **TypeScript** - Type safety
- **CSS** - Custom styling with animations

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start dev server
npm run dev
```

Visit `http://localhost:5173` in your browser.

### Build for Production

```bash
# Build the app
npm run build

# Preview production build
npm run preview
```

## Usage

1. **Add Players**: Enter player names and click "Add Player"
2. **Enable Alcoholic Mode**: Check the box to activate punishment suggestions
3. **Customize Punishments**: Add or remove punishments in alcoholic mode
4. **Spin**: Click "Spin the Bottle!" to randomly select a player
5. **Follow the Punishment**: When alcoholic mode is on, a random punishment will be shown

## Project Structure

```
nonde/
├── src/
│   ├── components/
│   │   ├── SpinTheBottle.tsx    # Main game component
│   │   └── SpinTheBottle.css    # Game styling
│   ├── App.tsx                   # App shell
│   ├── App.css                   # App styles
│   ├── main.tsx                  # React entry point
│   └── index.css                 # Global styles
├── index.html                    # HTML template
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript config
└── package.json                 # Dependencies
```

## Contributing

More games coming soon! Feel free to suggest new party games or features.

## License

MIT

---
