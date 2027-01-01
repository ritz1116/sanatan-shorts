# Free 3D pipeline (owner's choice, 1 Jan 2027) — use for ALL new Sanatan videos

Real 3D scenes in Three.js, rendered in headless Chromium (software WebGL), applying all 12 techniques of the "realistic-video-look" skill properly:
procedural noise terrain, normal maps, roughness maps, GTAO ambient occlusion, physically based Sky + PMREM environment (HDRI-style light),
PCF soft shadows, planar water reflection (Water.js), emissive flames/door glow with bloom, dust/petal particles,
volumetric light scattering (god-rays shader pass), motion blur (ffmpeg tmix) and a film grade (ffmpeg).

Setup in a work folder:
  npm init -y && npm install three@0.170.0
  ln -s <repo>/tools/fonts fonts ; copy index_newyear.html as index.html (fonts at /fonts/, importmap to /node_modules/three)
  python3 -m http.server 8765 &
  python3 cap3d.py http://localhost:8765/index.html out stills 1 9 18     # check frames first
  python3 cap3d.py http://localhost:8765/index.html out full 0 10.5 0 & python3 cap3d.py http://localhost:8765/index.html out full 10.5 21 1 & wait
Finish (grade + motion blur + music):
  -vf "tmix=frames=2:weights='1 1',colorbalance=rs=-.02:bs=.06:rm=.06:bm=-.04:rh=.16:gh=0:bh=-.2,eq=contrast=1.1:saturation=1.35:gamma=.97,vignette=PI/5,noise=alls=6:allf=t,format=yuv420p"
About 3 s per frame on 2 CPUs, so a 21 s reel renders in roughly 30–45 minutes.

Each reel gets a NEW 3D scene built from these parts (ghats with steps and bells, forest temple, snow Kedarnath, night aarti with lamps, river with boats):
change terrain, buildings, time of day and camera path; keep the materials, lighting, post-processing and grade.
Text stays minimal: one line at a time, Tiro Devanagari / Cinzel, gold, fading in from blur. No cards or boxes.
