# 🎵 BeatBox Builder

A minimalistic, browser-based music creation tool where users drag sound loops onto character slots to build layered compositions. Perfect for recruiters and non-technical users - intuitive and easy to use!

## ✨ Features

- **Drag & Drop Interface** - Simply drag sounds onto character slots
- **Perfect Audio Sync** - All sounds play in perfect synchronization
- **Intuitive Design** - Zero learning curve, works immediately
- **Beautiful Animations** - Smooth visual feedback
- **Keyboard Shortcuts** - Press Spacebar to play/pause
- **Help System** - Built-in help tooltip for guidance

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Add audio files to `public/sounds/`:
   - kick.mp3
   - snare.mp3
   - hihat.mp3
   - bass1.mp3
   - bass2.mp3
   - bass3.mp3
   - synth1.mp3
   - piano.mp3
   - vocal1.mp3
   - vocal2.mp3

   **Note:** All audio files should be:
   - Exactly 2 seconds long (4 beats at 120 BPM)
   - Perfect loops (seamless start/end)
   - Normalized to -6dB
   - MP3 format, 192kbps minimum

3. Run the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## 📖 How to Use

1. **Add Sounds**: Drag any sound tile from the library onto a character slot
2. **Remove Sounds**: Click on an active character slot to remove its sound
3. **Play/Pause**: Click the Play button or press Spacebar
4. **Stop**: Click Stop to reset playback
5. **Clear All**: Click Clear All to remove all sounds
6. **Get Help**: Click the help button (bottom right) for tips

## 🛠️ Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development
- **Tone.js** for audio processing
- **@dnd-kit** for drag and drop
- **Framer Motion** for animations
- **Tailwind CSS** for styling
- **Lucide React** for icons

## 📁 Project Structure

```
beatbox-builder/
├── public/
│   └── sounds/          # Audio files
├── src/
│   ├── components/      # React components
│   ├── contexts/        # Audio context
│   ├── hooks/           # Custom hooks
│   ├── utils/           # Utility functions
│   ├── types/           # TypeScript types
│   ├── data/            # Sound data
│   └── styles/          # CSS styles
└── package.json
```

## 🎨 Design Principles

- **Zero Learning Curve** - Intuitive from first interaction
- **Beautiful Minimalism** - Clean, uncluttered, modern
- **Perfect Audio Sync** - Professional-quality timing
- **Responsive** - Works on desktop, tablet, mobile
- **Fast** - Instant feedback, no lag

## 🚢 Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready to deploy to any static hosting service (Vercel, Netlify, etc.).

## 📝 License

This project is open source and available for portfolio use.

## 🎯 For Recruiters

This project demonstrates:
- **Creative Thinking** - Unique music creation concept
- **Technical Skill** - Audio programming with Web Audio API
- **Design Sense** - Minimalist, user-friendly interface
- **Problem-Solving** - Complex audio synchronization challenges
- **Attention to Detail** - Polished animations and UX

Enjoy creating music! 🎵
