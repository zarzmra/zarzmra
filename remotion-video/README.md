# Zamora — 30s Remotion cartoon

Silent motion-graphics cartoon. Original character Zamora: cream/gold jacket,
amber headphones, confident smirk. No dialogue, no voice, no external assets.

## Run

```bash
cd remotion-video
npm install
npm run dev
```

## Render

```bash
npm run build            # out/video.mp4 (1920x1080)
npm run build:vertical   # out/video-vertical.mp4 (1080x1920, Shorts/Reels)
```

30 seconds, 30fps, 900 frames. Acts: `src/Scenes/Act1.tsx` (walk-in),
`Act2.tsx` (build + bills stack), `Act3.tsx` (arms crossed + title card).
Character: `src/Zamora.tsx` (blink, animated hands, squash-and-stretch).
