# MeditationClip

Faceless AI video generator for meditation/mindfulness instructors — upload guided meditation audio → ambient nature B-roll + waveform visuals + calming text overlays → viral TikTok/Reels/Shorts.

## Features

- [ ] Audio upload + VibeVoice ASR transcription
- [ ] Waveform visualization generator
- [ ] Nature B-roll scenes (forest, ocean, mountains, abstract)
- [ ] Calming text overlay animations (breath pacing, affirmations)
- [ ] Ambient background music selection
- [ ] 3 aspect ratios: 9:16, 1:1, 16:9
- [ ] 4 styles: ZEN, OCEAN, FOREST, ABSTRACT
- [ ] Social account connections (TikTok, Instagram, YouTube)
- [ ] Auto-posting pipeline

## Stack

- **Backend:** NestJS + MongoDB + GraphQL
- **Frontend:** Next.js + Material UI
- **Video Processing:** FFmpeg
- **Storage:** Cloudinary
- **APIs:** TikTok, Instagram, YouTube

## Quick Start

```bash
# Backend
cd backend && npm install && npm run start:dev

# Frontend
cd frontend && npm install && npm run dev
```