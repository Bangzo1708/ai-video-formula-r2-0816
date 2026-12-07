import { writeFileSync } from "node:fs";

const text = `LOCK-3 FORMULA
TOOLS: Flux sheet>Kling img2vid>ElevenLabs voice>Suno music>CapCut
1 CHARACTER: sheet(4 views+faces) "Milo, tiny orange cat, huge green eyes, blue knit scarf, Pixar3D". ref.png+seed421337; SAME ref+seed every scene, never text-only. Neg: extra limbs, morphing face, color change.
2 SOUND: ElevenLabs ONE warm Milo meow ID(stability70, similarity85) all scenes; rain -18dB; Suno "soft piano 72bpm" -12dB, duck -6dB under meow.
3 QUALITY: 9:16 1080x1920, 24fps, 5s/scene, Pixar3D, soft warm light, motion5/10, slow push-in, same LUT, H.264 16Mbps.
FLOW: sheet>stills(ref+seed)>animate>last frame=next first>voice/SFX>music>grade
PREFIX: "Milo[ref,seed421337] blue scarf, 9:16 Pixar3D"
S1 "alone, gentle rain, unlit paper lantern, blue-grey dusk" rain+sparse piano
S2 "lantern ignites gold, rain>sparkles, eyes widen" hopeful meow, piano lifts
S3 "shares glow, friends under one big umbrella, cozy" joyful meows, piano resolves
RERUN: swap sheet only; keep ref/seed/voice/settings.`;

const out = process.env.OUTPUT_PATH || "/output/entry.txt";
writeFileSync(out, text, "utf8");
