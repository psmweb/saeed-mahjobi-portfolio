# Changelog

All notable changes to this portfolio are documented here. The format follows Keep a Changelog. Versions follow Semantic Versioning.

## [Unreleased] - 2026-12-19

Studio Retina 3D, NASA astronaut GLB, and a multi-route Lusion SPA with an in-app loading curtain. Native scroll only.

### Added

- `/models/astronaut.glb` is the NASA public-domain sculpted astronaut in the centerpiece, loaded with `GLTFLoader`. The procedural suit remains only as a WebGL/load fallback.
- Shared studio environment lighting (`PMREMGenerator` + `RoomEnvironment`) and `ACESFilmicToneMapping` on the hero, centerpiece, tunnel, and cobalt canvases.
- Real routes `/about`, `/projects`, `/projects/[slug]`, and `/contact`, with EN/FA copy and a persistent nav.
- A Lusion-style loading curtain covers client-side route changes. Internal navigation never does a full browser reload.

### Changed

- All public WebGL canvases render at `Math.min(devicePixelRatio, 2)` with antialiasing. Jack pipes use 48 radial segments and rounded bevels. Cobalt ribbons use 160 tubular segments. Tunnel tubes and rings use higher segment counts, glow sprites, and GLSL energy beams.
- Featured work cards and `SEE ALL PROJECTS` open the project archive. The home next-page band opens `/about`.
- Locale persists in `localStorage` across routes. The preloader runs once per session.

## [Unreleased] - 2026-12-19

Astronaut, mountain valley, and volumetric tunnel upgrade on the Lusion walkthrough. Native scroll only.

### Added

- A detailed procedural 3D astronaut stands in the centerpiece: rounded helmet, glossy dark visor, life-support pack, articulated limbs, and a zero-gravity float with mouse parallax.
- The centerpiece is a mountainous basalt valley around that astronaut, with fog, rim light, and scroll-depth camera travel.
- Tunnel Phase B now flies past translucent cyan holographic astronaut silhouettes with Fresnel rim glow.

### Changed

- The dark tunnel is layered 3D architecture: emissive ribs, recessed circuit panels, pulsing nodes, neon rings, data streaks, shards, and a twisting star-web of glowing tubes. Thin wireframe lines and rectangular ghost planes are gone.
- Scroll stays native. Canvas `dpr` stays `[1, 1.5]`. Suit and visor materials keep `transmission: 0`.

## [Unreleased] - 2026-12-19

Lusion walkthrough completion: right-edge pill progress, centered jack stage, red three-frame PLAY REEL, ideas squiggle, black centerpiece zoom, 3-phase tunnel, and cobalt liquid ribbons. Native scroll only.

### Added

- A right-edge vertical pill tracks `window.scrollY` and inverts on red, black, cobalt, and next-page bands.
- The showreel is a full-viewport `#E61E24` stage with three auto-scrolling mobile frames, giant `PLAY` / `REEL` type, and a circular play control. Click opens a lightbox switcher.
- Featured Work is followed by “Where Creative Ideas Become Real Systems” and a cobalt squiggle whose `stroke-dashoffset` follows scroll.
- A pitch-black centerpiece holds a mouse-reactive visor orb, a headline that scales with native scroll, and an expanding chromatic halo.
- The dark tunnel now runs three scroll phases: white structural grid, cyan/orange data tunnel, then a pink/red/blue star web with speed streaks.
- The cobalt chapter is solid `#162BFF` with white liquid ribbon waves.

### Changed

- Hero jacks stay glossy white, cobalt, and black plastic with `transmission: 0`. Canvas `dpr` stays capped at `[1, 1.5]`.
- Pill buttons lift on magnetic hover. `SEE ALL PROJECTS` is a white pill with hover fill.
- Scroll stays native. Lenis, transmission materials, and SVG `feTurbulence` stay off the public route.

## [Unreleased] - 2026-12-19

Pixel-faithful Lusion homepage rebuild: pale preloader, 3-card menu, jack hero, PLAY REEL, featured landing reels, dark grid tunnel, cobalt ring flight, and the black next-page band. Native scroll only.

### Changed

- The public page uses `#F4F4F2`, `#0D0E12`, `#050508`, and `#162BFF`. The preloader counts `000`→`100` on the pale ground and unmounts within about 2.2s.
- The header swaps color by section. MENU opens three rounded cards: page links, resume and email, and PSMWEB LABS.
- Hero jacks follow the pointer with damped inertia. The dark tunnel flies the camera through a perspective grid and shifts rim light to `#10E5B2`. The cobalt chapter flies through white rings while iridescent shards expand.
- Scroll stays native. Lenis, transmission materials, and SVG `feTurbulence` stay off the public route.

## [Unreleased] - 2026-12-19

Kinetic Light art direction on the bilingual gallery: alabaster studio ground, cobalt, lime, and coral accents, and glossy WebGL forms.

### Changed

- The page uses the approved Kinetic Light palette, Vazirmatn and Syne display type, a frosted pill nav, and the bottom venture marquee.
- The hero keeps the real editorial portrait, with Mikham and Yadaki Yar preview cards. Persian places the portrait on the left and the name on the right.
- Journey, work reels, studio, and contact use the same light system. Landing reels still scroll from top to bottom and pause on hover.

## [Unreleased] - 2026-12-19

Interactive four-act portfolio: hero, evolution journey, full-page project reels, and bilingual contact.

### Added

- Extracted portfolio captures live in `public/assets/`, with GPU-sized WebP copies in `public/assets/gpu/`.
- The page is a WebGL gallery with Lenis scroll: hero, four eras from 2020 to late 2026, exhibition frames whose landing captures scroll from top to bottom, and contact.
- English and Persian copy, including the `EN / FA` switch and `dir="rtl"`.
- On desktop Persian, the hero portrait stays on the left and the name block sits on the right, with no overlap.

### Changed

- The public archive frame uses the Fitness Point crop. The uncleared legacy stitch is not shown.
- Resume links stay `/resume/Saeed_Mahjobi_Resume_EN.pdf` and `/resume/Saeed_Mahjobi_Resume_FA.pdf`.

## [Unreleased] - 2026-11-28

Phase 1, not tagged. Motion and performance on the v1.1.0 scene: a longer scroll on one clock, lighter venture plates, a soft heading reveal, and the approved editorial portrait.

### Added

- The Act 1 slot shows `public/portrait/saeed-portrait-editorial.webp` (1080×2003 WebP with alpha, 203,290 bytes, byte-identical to the approved file). The shoulders dissolve before the image edges. Mobile uses the 720×1335 variant from `npm run optimize:portrait`. The overlay uses `<picture>`, `fetchpriority="high"`, `object-fit: contain`, and bottom alignment. No frame, border, radius, shadow, or CSS crop. The amber glow is an additive radial with a clear margin, so the plane has no rectangular edge. The extruded name stays hidden until it has risen clear of the subtitle, and the settled lockup is unchanged. Bebas Neue at `0.06em`, the layout, and the copy are unchanged. Headless Chrome reports that image as LCP: 212 ms on desktop and 108 ms on mobile. First Load JS is 327 kB. The route chunk stays 179 kB.

### Changed

- Scroll travel is 13 viewports. Act travels are about 1.68 / 1.80 / 5.05 / 2.48 / 2.00 viewports, sized in `svh` from `ACT_SCROLL_VIEWPORTS`. At a 900px viewport that is 11,700px of scroll. Act 3 venture slots land between about 710px and 761px. The act handoff window is 0.35 viewport.
- Lenis uses `lerp` 0.075, `wheelMultiplier` 0.6, `touchMultiplier` 1, and `autoRaf: false`. `CameraRig` calls `lenis.raf` on the WebGL frame and copies progress onto the scene clock. The old lambda-7 damp is gone. A wheel frame cannot jump farther than the shortest act.
- `mapPresentationTime` is a monotone cubic. The venture run from 14.2s to 34.0s stays linear, so speed no longer steps from 0.90 to 0.38. Glide sampling and the handoff mix use `easeInOutCubic`.
- The canvas no longer sets `preserveDrawingBuffer`. QA capture uses page screenshots, which do not read the drawing buffer.
- First Load JS on this integration is 326 kB. The route chunk is 179 kB.
- The six Act 3 UI plates are 1024×2304 WebP at quality 82, named with a content hash. File size went from 2,628,341 bytes to 467,902 bytes. Level-0 GPU memory went from 138,240,000 bytes to 56,623,104 bytes. With the mip chain the new plates are 75,497,448 bytes.
- Act 3 and the Act 4 target cards fetch those files at `ACT3_SCROLL_START - 0.1`. The start is the Act 3 cut (`ACT_BOUNDARY_INTERNAL[1]`) on the new time map, not a fixed progress. The slab shows the plate's average color, then fades the image in. Upload uses sRGB, WebGL2 mipmaps, anisotropy of at most 4, and `gl.initTexture` right after load.
- `next.config.ts` `headers()` sets `Cache-Control: public, max-age=31536000, immutable` on `/textures/:path*` and `/images/:path*`. `output` is still unset so the deploy script can insert `standalone`.
- `npm run optimize:textures` rebuilds the plates. The 1600×3600 PNGs are deleted from `public/` and remain in git history.
- `SplitReveal` is a soft masked reveal. Each line uses `mask-image: linear-gradient(to bottom, #000 70%, transparent)`, a mask-position sweep, and `padding-block: 0.12em`, with no hard clip. Units move from opacity 0, `blur(8px)`, and `translateY(0.5em)` to rest on `cubic-bezier(0.22, 1, 0.36, 1)`. Persian, RTL, and `fa` split by word (0.7s, 0.06s stagger, reading order). Latin splits by character inside nowrap words (0.5s, 0.015s stagger). `will-change` covers only opacity, transform, and filter while a unit runs. The filter is cleared to `none`, and the resting render is the original string. Reduced motion is a live 0.18s opacity fade. Act 1 hero copy and the Bebas Neue `0.06em` lockup are unchanged. The triggers still follow overlay opacity on the 52s clock, so the longer scroll does not move when a heading reveals.

### Fixed

- The canvas pixel ratio is chosen once at load: `min(devicePixelRatio, tier cap)`. Caps stay 2, 1.5, and 1.25. `AdaptiveDpr` is gone, and the canvas `dpr` is a single number, so the drawing buffer does not resize when the frame rate dips during scroll. `PerformanceMonitor` may lower it one cap, once per session, and only after 500ms without scroll, wheel, or touch. Input during a frame clears that quiet time, even if the frame ran long, so a hitch while scrolling cannot open the gate. A slow frame with no input still counts. It does not raise the ratio.

### Unchanged

- Hero type, layout, and copy at progress 0. Bebas Neue stays at `0.06em`.
- `prefers-reduced-motion` still updates live: native wheel, `lerp` 1, short handoff, no blur.

## [1.1.0-c] - 2026-11-28

Act handoff, a load-time performance tier, and a live reduced-motion path. v1.1.0-a, v1.1.0-b, and v1.1.0-c together are the v1.1.0 motion upgrade. This part is not tagged. Resting frames stay on the approved picture.

### Added

- `src/lib/actHandoff.ts`. Between the four act cuts the damped clock drives an overlay crossfade, a light lerp, and a depth-of-field veil. The window is `duration.scene` (1.1s of the 52s show). Nothing in the handoff uses a timer. Seek and the chapter chips land on the pose for that progress, with the veil unmounted outside a window.
- `TransitionVeil`. A DOM vignette. The high tier adds a 2.2px backdrop blur. Low tier and a runtime decline skip it. No `@react-three/postprocessing` pass.
- Per-act light presets. Key, hemisphere, fog, and the arena rig lerp only while the window is open, then return to the approved rig.
- `src/lib/performanceTier.ts`. High, medium, and low from viewport width, pixel ratio, core count, `deviceMemory` when present, and a coarse pointer. Pixel-ratio caps are 2, 1.5, and 1.25. Ship-burst sparks are 36, 18, and 10. The starfield stays at 2600 so the hold frames match. `PerformanceMonitor` can drop the burst to 8 and skip the veil.
- A live `prefers-reduced-motion` listener. Lenis turns smoothing off (`smoothWheel` false, `lerp` 1). The handoff becomes a short opacity fade (`duration.micro`) with no blur and no light lerp. Magnetic, tilt, and split reveals stay off. Robot idle clocks stay at rest.

### Unchanged

- Copy, layout, fonts, and colors at rest. The Act 1 hero stays Bebas Neue at `0.06em`, with the frameless portrait slot.
- Draw calls. Act 4 shipped is 145. Act 5 is 127.
- First Load JS moved from 321 kB to 324 kB. The route chunk moved from 174 kB to 177 kB.

## [1.1.0-b] - 2026-11-28

DOM micro-interactions. The scene, camera, and cinema clock are unchanged. Resting layouts match the previous hold frames.

### Added

- `src/components/motion/Magnetic.tsx`. Navbar brand, chapter chips, the language toggle, the arena replay control, and the finale GitHub, resume, and approve controls follow the pointer by at most 6px and spring home with `springPreset.micro`.
- `src/components/motion/TiltCard.tsx`. Act 2, Act 3 placards and satellite rows, and the Act 4 HUD panels tilt toward the pointer by at most 5° (`springPreset.ui`) with a soft specular sheen.
- `src/components/motion/SplitReveal.tsx`. Act 2, Act 3, Act 4, and Act 5 headings and subtitles reveal over `duration.reveal` (0.6s) with a 0.03s stagger. Persian splits per word. Latin splits per grapheme. The slide comes from the inline-start side via `mirrorX`. A seek into an act shows the finished line.
- Focus-visible treatments use the same fill, border, and type color as hover on those controls.

### Unchanged

- Act 1 hero title and tagline. The Bebas Neue lockup stays at `0.06em`, and the approved hero entrance is not given a second reveal.
- 3D scene, camera curves, `cinema.ts`, draw-call budget, copy, and the frameless portrait slot.
- Pointer follow is off for touch, coarse pointers, and `prefers-reduced-motion: reduce`.

## [1.1.0-a] - 2026-11-28

Motion pass. The approved hold frames stay on the same camera pose. Scroll and the moves between those holds are what change.

### Added

- `src/lib/motion.ts`: durations (`micro` 0.18s, `ui` 0.32s, `reveal` 0.6s, `scene` 1.1s), cubic-bezier easings with CSS and JavaScript forms, and critically damped springs.
- CSS custom properties `--dur-*` and `--ease-*` in `globals.css`. HUD color changes, overlay fades, and the Act frame read them.
- A damped scroll clock. Lenis still uses `lerp` 0.1 and now publishes `scrollProgress.current` from its `scroll` event. `CameraRig` advances `scrollProgress.smoothed` with `THREE.MathUtils.damp` (lambda 7, delta capped at 1/30). The camera and scene acts read `smoothed`. Seek and immediate chapter jumps snap it. Reduced motion keeps `smoothed` equal to `current`.
- One centripetal `CatmullRomCurve3` per act segment in `cinema.ts`. Hold knots are copied exactly. Glides sample the curve with the cinematic ease, including field of view and roll.

### Unchanged

- Hold-frame camera poses at the verification clocks, including progress `0`, `0.1`, `0.3`, `0.5`, `0.7`, `0.9`, and `1`.
- Copy, layout, the Bebas Neue hero, and the frameless portrait slot.

## [1.0.0] - 2026-11-28

Production release of the five-act portfolio. The scene, copy, and layout are the v0.9.2 build. This version adds the release record: README, version history, and the checks below.

### Added

- README in English and Persian: setup, scripts, folder map, portrait slot, content files, performance, and Vercel deploy notes.
- Lighthouse desktop and mobile scores in `docs/QA_REPORT.md`.
- Version table in `docs/VERSIONS.md` with the date, pull request, and merge commit for each release that has one.

### Release summary

- **0.1.0** — Governance, living docs, Bebas Neue hook, resume PDFs, and the six venture textures.
- **0.2.0** — Obsidian atmosphere, the 0–52s cinema camera, and the glass HUD.
- **0.3.0** — Act 1 command hero and Act 2 evolution.
- **0.4.0** — Venture stages 1–3 (Mikham + Miara, Battery Store, Trader Bot).
- **0.5.0** — Venture stages 4–6 (Honarmarket, Yadaki Yar, Sandoq-Yar).
- **0.6.0** — Five PBR robot figurines and the ship-release demo, labelled `Live simulation · demo`.
- **0.7.0** — Persian RTL finale, resume and GitHub controls, and the five agents at rest.
- **0.9.0** — Draw-call pass, responsive polish, and the QA evidence. Act 4 and Act 5 stay under 150 calls.
- **0.9.1** — Extruded Bebas hero, Act 2 archive, Persian type, and framing fixes inside that budget.
- **0.9.2** — Act 2 archive screens and year scale, and the Act 4 shipped spacing.

### Unchanged

- Visuals, 3D scenes, public copy, and layout.

## [0.9.2] - 2026-11-28

### Changed

- Act 2 archive screens no longer sit on a second placard. The site name stays on the screen texture. Each screen is a mini site: PSM Web Developer (dark, amber), Fitness Point (bold), and a warm brewery studio mark.
- Extruded `2016`, `2020`, and `2026` are smaller and sit clear of the code plate, the archive screens, and the stack cards.
- After the Act 4 beams beat, the five robots ease apart so the shipped pose keeps a gap. The crate is 30% smaller. Nameplates sit clear of the robots, the crate, and each other.

## [0.9.1] - 2026-11-28

### Changed

- Act 1 English name is extruded Bebas Neue at `0.06em` tracking (chrome over amber-gold). The accessible heading stays in the page. Persian uses Vazirmatn in that slot. The stray hero slab is gone. The frameless portrait glow occupies the reference arch pose, and `public/portrait/saeed.png` is used only when that file exists.
- Act 2 matches the reference beats: extruded `2016`, `2020` with three archive screens, and gold `2026` over four stack cards. Overlay copy follows the beat in both languages.
- Persian nav chips, pills, eyebrows, and the languages line use Vazirmatn. The Act 5 Persian primary button reads `تأیید و استقرار ✓`.
- Act 4 desktop framing keeps the five cards and nameplates clear of the battery and the build log. Mobile venture slabs sit fully in frame above the placard.
- Draw calls at 1440×900 stay under 150. Act 4 shipped is 145. Act 5 is 127.

### Added

- `public/fonts/bebas-neue.json` (Bebas Neue, OFL) for drei `Text3D`.

## [0.9.0] - 2026-11-28

### Changed

- Act 4 and Act 5 draw calls are under 150. Static robot parts merge per material. Pedestals, beams, eyes, thrusters, and chest LEDs are instanced. The prism no longer renders a transmission pass. Shared segment counts are lower.
- Adaptive DPR: desktop `[1, 1.75]`, mobile `[1, 1.25]`, with `PerformanceMonitor` and `AdaptiveDpr`.
- Act groups and idle nebulae stay hidden outside their clock windows.
- Battery Store placard is `v0.2.0 · 201 PRs` (`v0.2.0 · ۲۰۱ PR` in Persian).
- English chapter labels match the reference HUD. Mobile chips show the number. Tap targets are at least 40px. Lenis does not sync touch.
- Open Graph title is `Saeed Mahjobi — ONE COMMAND`.

### Added

- `docs/QA_REPORT.md` and the frames in `docs/qa-screenshots/`.
- `scripts/qa/measure-draws.mjs` and `scripts/qa/capture.mjs`.

## [0.7.0] - 2026-11-27

### Added

- Act 5 command center on the 44s–52s window (reference internal 23.5–27.5). The amber beam sweeps at 23.45–24.15, then the finale copy locks to Persian RTL.
- Frameless portrait light, gold stage, and the five agents settled on that stage. No arched frame and no face.
- Finale lockup: Bebas Neue at `0.06em` in English, Vazirmatn in Persian. Closing line: `۱۰ سال ساختن، فرماندهی با ۵ ایجنت`.
- Resume downloads for both PDFs, `github.com/psmweb`, and Approve & Deploy. Keyboard focus rings, hover, and active states. Reduced motion skips the beam and shows the settled finale.

### Unchanged

- Acts 1–4, the venture slabs, the robot kit, and the HUD.

## [0.6.0] - 2026-11-27

### Added

- Act 4 command arena in `src/components/scene/acts/Act4Arena.tsx`: five PBR humanoid agents (Frontend, Backend, Executive Manager, UI/UX, Video) on obsidian pedestals, with shared metal, visor, and thruster stock.
- Bilingual role labels and the reference build cards (`PR #201 MERGED`, `886/886 CI TESTS PASSED`, `LIVE · 400K+`, `1,450+ DESIGNS`, `v0.7.0 ✓`), each marked `Live simulation · demo`.
- Ship release v0.8: scroll reaches the beat and plays the drop, the agent reaction, the shipped face, and the celebration. A keyboard-operable Replay control runs it again. Reduced motion rests on the shipped pose with no particle burst.
- Portrait viewports pull the arena camera back and tighten the row so all five figurines stay in frame. Desktop aspect keeps the reference camera.

### Unchanged

- Acts 1–3, the venture slabs, the HUD, and the Act 5 wipe.

## [0.5.0] - 2026-11-27

### Added

- Act 3 ventures 4–6 on the same dark-glass slabs as v0.4.0: Honarmarket, Yadaki Yar, and Sandoq-Yar, with scrolling `honarmarket.png`, `yadaki-yar.png`, and `sandoq-yar.png`.
- Honarmarket placard `1,450+` designs, rose rim with an amber companion light.
- Yadaki Yar placard `v0.7.0 · FastAPI + PostgreSQL · 80 PRs`.
- Sandoq-Yar offline barcode POS, demo barcode `0 123456 789012`, and the Xchange and Rap Historical glass badges.
- Persian placards on the start edge. 3D chips mirror when the page direction is RTL.

### Unchanged

- Ventures 1–3, Acts 1–2, the HUD, Act 4 robots, and the Act 5 wipe.

## [0.1.0] - 2026-11-27

### Added

- Living docs: `AGENTS.md`, `docs/WORK_CONTRACT.md`, `docs/EXECUTION_PLAN.md`, `docs/CATALOG.md`, `docs/VERSIONS.md`, and `docs/VISUAL_PARITY_SPEC.md`.
- Pixel reference, not imported by Next.js: `docs/reference/onecommand3d_main.js` and `docs/reference/onecommand3d_index.html`.
- Bebas Neue as `--font-bebas`, with `.font-hero-display` at `0.06em` tracking. The class is not applied to Act 1 yet.
- Resume PDFs at `public/resume/`, linked from the command-center act in both languages.
- Six venture UI textures at `public/textures/ventures/`.
- Catalog guard now also scans `docs/`, `AGENTS.md`, and `CHANGELOG.md`.

### Not in this release

- Scroll-linked camera, PBR figurines, and act visuals. Those are v0.2.0 through v0.7.0.
- The frameless studio portrait. The rule is locked. The file is not in the repo.

## [0.2.0] - 2026-11-27

### Added

- Obsidian deep-space atmosphere from the reference scene: `#05070C` backdrop, exponential fog, starfield, per-chapter nebulae, dot-grid floors, and the key / rim / fill rig.
- Cinema camera bound to Lenis scroll. Document progress `0–1` maps to the `0–52s` presentation clock, then into the reference curve.
- Persistent HUD: glass navbar with `SM`, chapter chips `01`–`05`, and `EN | فارسی`; a vertical battery that fills with scroll and flips edge in RTL; a one-line frosted build log.

## [0.4.0] - 2026-11-27

### Added

- Act 3 ventures 1–3 in `src/components/scene/acts/Act3Ventures.tsx`: dark-glass slabs for Mikham + Miara, Battery Store, and Trader Bot, on the reference camera windows, with scrolling UI textures.
- Battery Store energy cells lit emerald and amber. Trader Bot wireframe telemetry lit cyan and emerald. Live trading stays off, disarmed by default.
- Bilingual placards in `src/components/acts/Act3VentureOverlay.tsx`, synced to the 0–52s clock and mirrored in Persian.
- Quiet glass placeholders for ventures 4–6 so the rest of the timeline still scrolls.
- Corrected the swapped `battery-store.png` and `trader-bot.png` plates so each filename matches that product’s UI.

### Unchanged

- Act 4 robots and the Act 5 wipe remain later phases.

## [0.3.0] - 2026-11-27

### Added

- Act 1 hero and command: Bebas Neue display name, Persian name in Vazirmatn, role line, typing terminal, status pills, frameless portrait slot, and the amber storyteller gem.
- Act 2 evolution: 2016, 2020, and 2026 glass monoliths, a clean studio mark, and floor beams from 2016 to 2026, with bilingual overlay copy.

### Unchanged

- Act 3 venture stages, Act 4 robots, and the Act 5 wipe are still later phases.


