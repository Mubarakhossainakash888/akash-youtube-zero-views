# YouTube Video-তে Zero Views কেন? সমস্যা সমাধান A-Z (Remotion Project)

- **Composition:** `YouTubeZeroViews`
- **Resolution:** `1920×1080`
- **Frame rate:** `30fps`
- **Duration:** `11793 frames` (`393.10s` / `06:33.10`) — matches `public/audio/voiceover.mp3`
- **Watermark:** `Mubarak Hossain Akash` (top-right, ~85% opacity, subtle dark outline)
- **Thumbnail:** `public/thumbnail.jpg` (`1280×720`)

## ফাইল কাঠামো

- `public/audio/voiceover.mp3` — মূল বাংলা ভয়েসওভার
- `public/audio/bg-music.wav` — সফট অ্যাম্বিয়েন্ট ব্যাকগ্রাউন্ড মিউজিক লুপ (`3.5%` ভলিউম — ভয়েসওভারের নিচে খুব হালকা)
- `public/fonts/HindSiliguri-Bold.ttf` — যুক্তাক্ষর-নিরাপদ বাংলা ফন্ট
- `public/sfx/` — স্পষ্ট ও বাড়ানো সাউন্ড ইফেক্ট (`whoosh.wav`, `pop.wav`, `click.wav`, `tick.wav`, `warning.wav`) (`2.6x` boost applied in `src/components/Sfx.tsx`)
- `public/thumbnail.jpg` — `1280×720` ইউটিউব থাম্বনেইল
- `src/timeline.ts` — ১২টি সিনের সঠিক টাইমিং
- `src/theme.ts` — ডার্ক নেভি কালার প্যালেট ও বাংলা ফন্ট হেল্পার
- `src/components/` — `SceneShell.tsx`, `Motion.tsx`, `Sfx.tsx`
- `src/scenes/` — `Part1Scenes.tsx`, `Part2Scenes.tsx`, `Part3Scenes.tsx`
- `src/Root.tsx` — মূল Remotion Composition
- `remotion.config.ts` — নিরাপদ ফাস্ট রেন্ডার (`concurrency: 2`, JPEG `90`, H.264, CRF `19`)

## VS Code-এ চালানোর নিয়ম

### ১. ইনস্টল
```bash
npm install
```

### ২. Remotion Studio (প্রিভিউ)
```bash
npm start
```

### ৩. ৩০০ ফ্রেমের টেস্ট রেন্ডার (আগে এটা চালিয়ে চেক করুন)
```bash
npm run test:render
```
*(কমান্ড: `remotion render src/index.ts YouTubeZeroViews out/test-300.mp4 --frames=0-299 --codec=h264 --crf=20 --concurrency=2`)*

### ৪. ফাইনাল ফুল রেন্ডার (নিরাপদ `concurrency=2`)
```bash
npm run render
```
*(কমান্ড: `remotion render src/index.ts YouTubeZeroViews out/youtube-zero-views.mp4 --codec=h264 --crf=19 --concurrency=2`)*

## আনুমানিক রেন্ডার সময় (সাধারণ PC)
- **৩০০ ফ্রেম টেস্ট রেন্ডার (~১০ সেকেন্ড):** আনুমানিক **২০–৪৫ সেকেন্ড**
- **ফুল রেন্ডার (`11793` ফ্রেম / `06:33`):** `concurrency=2` দিয়ে আনুমানিক **১০–২০ মিনিট** (CPU ও RAM-এর ওপর নির্ভরশীল; ভারী blur বা particle না থাকায় PC গরম হওয়ার ঝুঁকি কম)।
