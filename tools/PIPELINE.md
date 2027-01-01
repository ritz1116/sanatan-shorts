# Sanatan Adventures – how a reel is made

Everything a fresh session needs to make and post a reel. Work in a scratch folder outside the repo; only finished files go back into the repo.

## 0. Setup (fresh machine)
```
git clone https://github.com/ritz1116/sanatan-shorts && cd sanatan-shorts
pip install playwright --break-system-packages && python -m playwright install --with-deps chromium
# ffmpeg and bc must be installed (apt-get install -y ffmpeg bc if missing)
```


## Look and feel (owner's decision, 1 Jan 2027): REAL 3D, not drawn 2D
UPDATE 1 Jan 2027: the owner said the 2D cinematic version still looks the same. All new videos are built as real 3D scenes with Three.js: see tools/3d/README.md. The 2D notes below are only a fallback.

### (fallback) cinematic 2D
The owner disliked the old UI (boxed cards, pills, flat illustration). Every new video uses a cinematic look, free and code-drawn, following the saved skill "realistic-video-look":
- A real-feeling scene as the base (landscape, temple, river/lake, sky) with camera push-in; never boxed cards or pill lists.
- Text: one short line at a time, centred, elegant serif (Tiro Devanagari for Hindi, Cinzel for numbers/Latin), gold gradient with soft glow, fading in from a slight blur. No badges or boxes.
- Use the 2D realism techniques: textured surfaces (noise), light/shadow side shading and rim light, contact shadows (AO), sky-driven lighting, soft shadows, water reflection with ripples, glow through petals/flames, dust/embers/mist particles, volumetric god rays, motion blur, colour grade with grain and vignette.
- Reference template: `templates/cinematic_lake_newyear.html` (sunrise over Himalaya, temple on a lake, floating diyas, petals). Change the scene each time (ghats, forest temple, river, night aarti, snow), keep the finish.
- Grade in ffmpeg after rendering: `tmix=frames=2:weights='1 1',eq=contrast=1.06:saturation=1.08,curves=r='0/0.02 0.5/0.52 1/1':b='0/0.05 0.5/0.47 1/0.93',noise=alls=7:allf=t,format=yuv420p`

## 1. Pick the reel
Content calendar Sheet (Claude_Docs tools, container {"kind":"project","id":"fa872414-3e3c-4aa8-86b6-f25337ff3cdd"}, engine "workbook"), tab "Calendar". Take tomorrow's rows whose Posting is "Auto". Title is column E, caption column L, post time column H (07:55 → am, 12:25 → noon, 17:25 → eve), animation style column O. Also read the "Trend ideas" tab for fresher angles.

## 2. Script (25–40 s, about 330–420 Hindi characters)
- First 2 seconds: a hook (question, surprising fact, "POV:").
- One clear story or insight. Facts must be right: check dates against Drik Panchang; for scripture name the source (Valmiki Ramayana, Gita chapter.verse). Never quote copyrighted lyrics.
- End: "सेव करें / शेयर करें / Follow" plus a jaikara.

## 3. Voice: ElevenLabs Viraj
`creative_generate_speech` with voice_id `bTQ95wUqqzrQbvYGBBR5`, model `eleven_v4`, generations_count 1. Then call `creative_get_flow_run_status` once with the flow_id and session_ids; download `media[0].url` with curl (it gives word timestamps in `media[0].words` — use them to time on-screen text). About 380 credits per 35 s reel; free monthly limit 10,000.

## 4. Scene
An HTML page in 1080×1920 that defines `window.setT(t)` (draws the frame at time t) and `window.ready`. Fonts: `templates/head.html` (Rozha One, Tiro Devanagari, Mukta, Cinzel; paths relative to a page inside `tools/templates/`). Examples:
- `templates/kharmas_list_body.html` – illustrated dawn-on-ghats scene with do/don't lists (combine: `cat head.html kharmas_list_body.html > page.html`).
- `templates/shloka_card.html` – night-to-dawn, mandala, shloka card.
- `templates/papercut_surya/page.html` – layered paper-cut style on canvas (Bal Hanuman, Surya face, cloud wipes); used 22 Dec 2026.
- `templates/kashi_postcard/` – vintage screen-print travel postcard (Kashi skyline, trishul in pralaya, stamps); used 24 Dec 2026.
- `templates/pichwai_tulsi/` – Pichwai temple-cloth look (deep green, gold, lotus pond, tulsi chaura); used 25 Dec 2026 am.
- `templates/puppet_ravan/` – shadow-puppet (Tholu Bommalata) look: backlit amber screen, leather puppets with punched holes and rods, ten-headed Ravana; used 25 Dec 2026 eve.
- `templates/pahari_yamunotri/` – Pahari/Garhwal miniature look: cream paper, vermilion+gold border, ochre inscription band, sage hills, indigo snow peaks, walking pilgrim; used 26 Dec 2026 am.
- `templates/kalighat_sindoor/` – Kalighat pat look: warm white paper, bold black brush outlines, flat vermilion/indigo/ochre, almond eyes, torn indigo text strips; used 26 Dec 2026 eve.
- `templates/sohrai_baidyanath/` – Sohrai/Khovar wall-painting look (Jharkhand): terracotta mud wall, rice-paste white lines, comb-scratched borders, chalk India map (uses ../map/mapdata.js), Sohrai cattle, kanwar route; used 27 Dec 2026 eve.
- `templates/malwa_mahakal/` – Malwa miniature + night postcard look: ultramarine night, vermilion border with yellow rosettes, compass hook with 12 lingas, Avanti city + demon, earth-split reveal, bhasma aarti sanctum with ash cloth, hourglass, cream map end card; used 28 Dec 2026 eve.
- `templates/gond_sanjeevani/` – Gond painting look (MP tribal art): charcoal night ground, turquoise/magenta/marigold shapes filled with dot/dash/stripe/fish-scale patterns and cream outlines, Gond tree of life, dotted sun badges '1'/'2', patterned Hanuman carrying the glowing herb mountain, Jambavan bear, cloud raining arrows; used 29 Dec 2026 eve.
- `templates/map/map.html` – India map journey with temple icons (`kit.js` has the temple drawing kit).
EVERY reel must look different from the last few (YouTube refuses to pay for template-looking channels): change palette, setting, layout, motion and illustration each time.

## 5. Film and finish
```
python tools/cap.py page.html out stills 2 8 15 25 33      # look at these before the full render
python tools/cap.py page.html out full 0 18 0 & python tools/cap.py page.html out full 18 DUR 1 & wait
tools/finish.sh voice.mp3 "tools/music/Bhakti Sandhya - Raag Yaman.m4a" DUR "$PWD/out" "Name.mp4" 500 20   # OUTDIR must be absolute
# long voice? python tools/tighten.py WORKDIR 1.15  (needs WORKDIR/voice.mp3 + words.json [[word,start],...]; writes voice_t.mp3, words_t.json)
```
Music: Shiv Dhyan (Shiv), Bhakti Sandhya (general), Himalaya (yatra/mountains), Utsav (festivals).
Check: open 3–4 frames of the final file; loudness about -14 LUFS.

## 6. Posting (automatic since 21 Dec 2026)
The owner chose automatic posting. Put the finished video straight into `queue/YYYY-MM-DD-{am|noon|eve}/video.mp4` with `meta.json` (title, description, ig_caption, video_url, publish "public"), push, check both raw URLs return 200, and set the Sheet Status to "Scheduled". A reel with any doubt (unverified fact, bad frame) goes to `staging/` instead, and the owner is told why.
- Make scenario 9003726 posts queue/<today>-<slot> at 07:55 / 12:25 / 17:25 IST to YouTube and Instagram. After it posts, remove the queue folder and set Status "Posted".
- The owner can stop a reel by changing its Status in the Sheet; if a queued reel's Status is no longer "Scheduled", remove its queue folder.

meta.json video_url format: `https://raw.githubusercontent.com/ritz1116/sanatan-shorts/main/queue/<slot>/video.mp4`
