# 🚀 Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Add Audio Files

Place your audio files in the `public/sounds/` directory. You need these 10 files:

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

### Audio File Requirements:
- **Duration**: Exactly 2 seconds (4 beats at 120 BPM)
- **Format**: MP3, 192kbps minimum
- **Loop**: Perfect seamless loop
- **Volume**: Normalized to -6dB
- **Key**: C Major or A Minor

### Where to Get Sounds:
1. **Free Sources**:
   - Looperman.com
   - Freesound.org
   - BBC Sound Effects

2. **AI Generation**:
   - Suno.ai
   - Udio.com
   - Stable Audio

3. **Create Your Own**:
   - Use Audacity (free) to edit loops
   - Ensure perfect 2-second loops
   - Normalize to -6dB

## Step 3: Run Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

## Step 4: Build for Production

```bash
npm run build
```

Deploy the `dist` folder to any static hosting service (Vercel, Netlify, etc.)

## 🎯 Testing Without Audio Files

If you want to test the UI without audio files, the app will still load but show errors when trying to play sounds. You can:

1. Use placeholder MP3 files (any 2-second audio)
2. The app will gracefully handle missing files with error messages

## ✅ Verification Checklist

- [ ] Dependencies installed (`npm install`)
- [ ] Audio files added to `public/sounds/`
- [ ] Development server running (`npm run dev`)
- [ ] App loads without errors
- [ ] Can drag and drop sounds
- [ ] Play/Pause buttons work
- [ ] Help tooltip appears

## 🐛 Troubleshooting

**Audio files not loading?**
- Check file names match exactly (case-sensitive)
- Verify files are in `public/sounds/` directory
- Check browser console for errors

**Drag and drop not working?**
- Ensure you're using a modern browser (Chrome, Firefox, Safari, Edge)
- Check browser console for errors

**Build errors?**
- Run `npm run type-check` to check TypeScript errors
- Ensure all dependencies are installed

## 📞 Need Help?

Check the main README.md for more detailed information.
