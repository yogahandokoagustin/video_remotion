---
name: "stickman-video-director"
description: Use when turning copy, notes, articles, scripts, or topics into customizable-length stick-figure videos (in 10-second multiples such as 30s, 60s, 3min, 5min, default 60s), kinetic line-animation explainers, Ricks Clips style 2.5D stickman-in-3D-world parables, Dynamic Meme Animation (Style B6), motivational shorts, storyboards, or video generation prompt packages in Director Mode (Styles A1-A8) or Autopilot Mode (Styles B1-B6). The default main character in every style is Bodi (stickman with a tall black quiff, thick dark glasses, rust-brown blazer, and mustard tie, converted from the user's voxel Bodi reference). Use this skill whenever the user mentions Bodi, a stickman video, or storyboard prompts, and keep Bodi consistent across all clips.
---

# Stickman Video Director

Turn topics, requirements, articles, or scripts into multi-style animated stickman videos for YouTube Shorts, Reels, or long-form faceless channels using structured high-retention narrative arcs, strict character consistency anchors, and scene-by-scene visual and voiceover continuity.

## When to Use

- The user wants to turn a topic, article, note, or script into a stickman animation video or storyboard.
- The user asks for Stickman Video Director, Director Mode (Styles A1 to A8, including Ricks Clips 2.5D Hybrid style), or Autopilot Mode (Styles B1 to B6, including B6 Dynamic Meme Animation).
- The user needs scene-by-scene video generation prompts (for Google Flow, Gemini Omni Flash, Runway, Kling, Luma, or Remotion) featuring consistent stick-figure characters.

## Setup Gate

The main character is always **Bodi** (`references/character-bodi.md`). Do not ask about the character; use another one only if the user explicitly names it.

Require these inputs before planning:

- Source material (topic, script, article, or brief).
- Aspect ratio: `16:9` (landscape) or `9:16` (vertical short).
- Target duration: in multiples of 10 seconds (for example `30s`, `60s`, `90s`, `3min`, `5min`; default to `60s` / 6 clips if unspecified).
- Visual style and theme:
  - **Style A1 (Classic Minimalist)**: light (pure white background, black figure) or dark (pure black background, white figure) with up to 3 saturated accent colors.
  - **Style A2 (Modern Pop / Beanie Zeke)**:
    - **Style A2.1 (Minimal Tech)**: pure white high-key studio, subtle light-gray perspective grid, floating cyan/blue glass UI.
    - **Style A2.2 (Colorful Story)**: full-color narrative environments, cinematic lighting and depth.
  - **Style A3 (Prehistoric Cave / Dark Comedy)**: expressive white-filled heads, black stick limbs, animal-hide costumes, and earthy prehistoric settings with workplace/modern satire twists.
  - **Style A4 (Cozy Storytelling)**: expressive minimalist white-filled characters with dark stick limbs in warm, full-color 2D cartoon everyday environments.
  - **Style A5 (Historical Cartoon)**: white-filled round heads, simple black oval eyes, and thin black stick limbs in era-specific costumes (such as Edo Japan or Ancient Egypt) with painterly settings.
  - **Style A6 (Amber Noir)**: orange-hooded stickman figure moving through golden amber highlights, dark silhouettes, and deep plum city shadows for what-if scenarios and modern fables.
  - **Style A7 (Rubber Hose Animation)**: vintage 1930s fine-line stickman with white circular face, two curved hair tufts, elastic gestures, and muted sage/ivory/faded-red matte painted scenery.
  - **Style A8 (Ricks Clips 2.5D Hybrid Stickman-in-3D-World)**: 2D flat-shaded cutout stickman characters (large white circular head with thick dark outline and subtle bottom rim shadow, role-specific vest/uniform torso, thin black noodle limbs, and exaggerated cartoon reactions like purple anger face with ear steam) staged inside a full 3D stylized low-poly environment with sweeping 3D drone/tracking camera movements, physical scale props (coins, paper sheets, calipers), thermal color-coded physics overlays, and 1-3 word bold outlined center-bottom captions. Reference benchmark: `https://www.youtube.com/shorts/7xS87iActkU`.
  - **Style B1-B5 (Autopilot Illustrated Modes)**: B1 Minimal Line Art, B2 Colorful Hand-Drawn, B3 Retro TV, B4 Survival Thriller, B5 Character Explainer.
  - **Style B6 (Dynamic Meme Animation)**: Warm, richly detailed 2D storybook/vintage-illustrated full-screen environments (e.g., hotel lobbies, cafes, classrooms, streets with warm painterly textures and soft lighting) where a **proportionally scaled full-body stickman** (~20-30% of frame height, standing/walking directly on the floor plane in side or three-quarter profile with white round head, rosy cheek blush, tailored coat/outfit, and thin black stick limbs) interacts naturally with the room's furniture and props, paired with clean bottom-center outlined subtitles (no box container).

If aspect ratio or visual style is missing, ask for all missing items in one concise message and stop. If duration is omitted, default to 60 seconds (6 clips). If a user provides a duration not divisible by 10, round to the nearest 10-second multiple. If a user specifies only light or dark theme, default to Style A1. Never select an aspect ratio or style silently.

## Steps

1. **Read Reference Rules**: Check `references/character-bodi.md` (Bodi Identity Lock, wardrobe, style-specific anchor, expression library), `references/animation-rules.md` (realistic walking and running), `references/style-catalog.md`, `references/storyboard-template.md`, and `references/voice-continuity.md` (plus `references/ricks-clips-hybrid-3d.md` for Style A8 or `references/dynamic-meme-animation.md` for Style B6) to lock in character anchors, proportional staging, voice profile, and scene formatting.
2. **Phase A - Director Proposal (Narrative Engine)**:
   - For general explainers and stories (including Style B6), use the **5-Stage Heartbeat Engine** (Golden Hook -> Disrupting Assumptions -> Unveiling Insider Secrets -> Ultimate Truth Revelation -> Elevation and High-Engagement Discussion).
   - For **Style A8 (Ricks Clips 2.5D Hybrid / Underdog Engineering & Science Parables)**, use the **6-Stage Ricks Clips Parable Arc** (`references/ricks-clips-hybrid-3d.md`).
3. **Pacing and Density**: Scale English or Indonesian VO word count to approximately 20 to 28 words per 10-second clip across N clips. Give each 10-second clip 3 timed action beats (`[0-3s]`, `[3-7s]`, `[7-10s]`) and a camera angle or visual device change every 2 to 3 seconds.
4. **Approval Gate**: Present Phase A (Director's Proposal with frozen character anchor, frozen narrator voice profile, and scene-by-scene breakdown in the user's language plus VO) and stop for explicit user approval (unless the user explicitly requested an immediate full bundle).
5. **Phase B - Standalone Scene Prompts**: After approval of Phase A, read `references/omni-flash-prompt-contract.md` and generate N standalone 10-second video generation prompts repeating the frozen character anchor and frozen voice profile verbatim in every clip.

## Gotchas

- **Bodi Lock**: Every Frozen Character Anchor must be the Bodi anchor for the chosen style from `references/character-bodi.md`, pasted verbatim into every clip. Never drop the quiff, thick glasses, or tan head. Only A3/A5/A6 may swap the blazer for a period costume.
- **Realistic Gait**: Walking or running characters must bend knees and elbows, swing arms opposite to the legs, and never slide the feet (`references/animation-rules.md`). In AI prompts write this explicitly (for example: `natural human walking cycle with bent knees and bent elbows, arms swinging opposite to the legs`).
- **Render-Ready Remotion**: Every Remotion project must be runnable with just `npm install` then `npm run render`. Always ship `remotion.config.ts` copied from `assets/remotion/remotion.config.ts` (auto-detects installed Chrome; the user's Windows setup fails with the downloaded Headless Shell), and `package.json` scripts `dev`, `build`, `render` (identical), `still` as in `assets/remotion/package.scripts.json` with the real composition id. Pin Remotion 4.0.242, state Node 20/22 LTS in the README, and put supplied audio in `public/` wired with `<Audio>`. Validate package.json is valid JSON (no missing commas).
- **Remotion Projects**: Use `assets/remotion/Stickman.tsx`, `poses.ts`, and `utils.ts` as the Bodi rig; the reference image is `assets/bodi-reference.jpg`.
- **Proportional Environment Integration (Crucial for Style B6 & Story Scenes)**: Never paste an oversized character cutout floating in front of a disconnected card. In full-scene styles like **Style B6 (Dynamic Meme Animation)**, place the full-body stickman directly on the scene's floor plane at natural environmental scale (~20-30% of frame height relative to doors, desks, and props) with soft contact shadows.
- **Character Consistency**: Never replace the character description with "same character" or ellipses in clip 2 through N. Repeat the full frozen character anchor in every standalone prompt so each clip generates identically.
- **Concrete Physical Comparisons Over Abstract Jargon**: Following Style A8 (`https://www.youtube.com/shorts/7xS87iActkU`), replace abstract numbers with visual, everyday physical objects (finger, coin, paper sheet, thermal glow).
- **Clean Outlined Subtitles**: For Style A8 and Style B6, keep captions in the lower-center safe zone as bold white sans-serif text with a thick black outline and drop shadow (no heavy background box) so the illustrated background remains unobstructed.
- **Clean Visual Canvas in AI Video Prompts**: Default raw AI video generator prompts to audio-only narration (`Audio voiceover only, strictly no speech bubbles, no dialogue boxes, no on-screen text`) and avoid raw hex color codes inside image/video prompts.
