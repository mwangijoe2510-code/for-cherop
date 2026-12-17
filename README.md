# For Cherop 💗

A tiny, installable love app (React + Vite + PWA). Pink and purple, interactive, works offline once opened.

## 1. Make it yours
Open `src/config.js` and change:
- the 🎭🃏 masks (`masks`, `maskTrail`) shown above the envelope and after your name
- your promise message (`promise`)
- the "Why I love you" cards, the letter, the love notes

Real memories and inside jokes will land far harder than the defaults.

**Optional extras (both in `src/config.js`):**
- 📸 Photos: drop pictures into `public/photos/` and list them in `photos` (e.g. `{ src: '/photos/1.jpg', caption: 'Our first date' }`). Empty list = section hidden.
- 🎵 Song: put an mp3 in `public/music/` and set `music: '/music/our-song.mp3'`. It starts when she taps the envelope.

## 2. Run it
```bash
npm install
npm run dev        # preview on your computer and on your phone (same Wi-Fi)
npm run build      # makes the `dist` folder
```

## 3. Get the link for WhatsApp (free, ~2 minutes)
**Netlify Drop:** go to https://app.netlify.com/drop and drag the `dist` folder in. You get a link like `https://something.netlify.app`. In Site settings you can rename it to something like `cherop-love.netlify.app`.

**Or Vercel:** push the project to GitHub, import it on vercel.com, framework = Vite, deploy.

The link must be HTTPS (both give you that), otherwise the "install on phone" part will not work.

## 4. Install on her phone
- Android: open the link in **Chrome** (not inside WhatsApp), tap "Keep this on your phone" or the ⋮ menu, then Install app.
- iPhone: open in **Safari**, Share, then Add to Home Screen.

## Customising colours
Colours live at the top of `src/styles.css` (`:root` variables).
