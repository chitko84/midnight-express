# V25.1 — 25-requirement acceptance matrix

All 150 V25 requirements and approved creative/technical decisions remain in force. This is not a new full 150-item acceptance; unchanged V25 gaps remain in `V25_Requirements_Acceptance.md`.

| ID | Requirement | Status | Evidence / gap |
|---:|---|---|---|
| 01 | Native environment resolution | Partial | Ten original vector sources directly rendered at 3840×1280 and 7680×2560; no claim of native painted detail. |
| 02 | Display rendering resolution | Implemented (source/model) | DPR, fit, render scale and bounded 2:1 canvas sizing; live verification pending. |
| 03 | Original detailed illustrations | Partial | Ten new vector illustrations; no V24 raster enlargement for these files. Full premium art target unmet. |
| 04 | High-DPI support | Partial | DPR-aware render math, scalable CSS; no actual Retina/mobile device evidence. |
| 05 | Sharpness and filtering | Implemented (source/model) | Smoothing settings, high-quality filtering and CSS; legacy toggle retained. |
| 06 | 35 locations / 175 variants | Partial | 2/35 locations and 10/175 variants newly illustrated; remaining 165 use inherited art. |
| 07 | Layered environments | Partial | Independent clipped moving scenery in passenger carriage and foreground atmospheric layer in both new locations; no complete asset-based parallax across all rooms. |
| 08 | Environment detail | Partial | New rail architecture, trim, upholstery, material gradients, clock, platform locomotive and props for two locations. |
| 09 | Lighting | Partial | Existing flashlight/lighting retained; new authored light gradients; no full lighting redesign. |
| 10 | Environmental motion | Partial | New clipped window animation and atmosphere; existing rain/fog retained; curtains not animated. |
| 11 | Character resolution | Partial | 8 Original outfits: 128×256 native vector frame cells; others remain 64×128 V24. |
| 12 | Character presentation | Partial | 8 new stylised illustrated side-profile sheets, identity palette preserved; premium semi-realistic art target unmet. |
| 13 | Animation cadence | Partial | Existing 12 pose rows and state-driven frame selection used; all live animation quality/FPS unverified. |
| 14 | Outfit quality | Partial | 8 Original combinations redrawn; 216 non-Original combinations retained; no 28-outfit redesign. |
| 15 | 39 supernatural entities | Outstanding | Preserved; no new artwork or animations. |
| 16 | Camera movement | Partial | Existing follow/reduced-motion preserved; resolution-aware fallback transform; no live verification. |
| 17 | Camera zoom quality | Partial | Display-aware rendering and pointer mapping; no live display comparison. |
| 18 | HUD | Partial | Refined panels/contrast; no complete high-resolution icon system. |
| 19 | Menus/collections | Outstanding | Inherited menus preserved; no comprehensive redesign. |
| 20 | Cinematics/endings | Partial | Ending renderer gains display pipeline; no five new standalone levels or cinematic redraw. |
| 21 | Quality presets | Implemented (source/model) | Maximum setting added, maps to Ultra texture tier, separate backing-resolution cap; adaptive support. |
| 22 | 60/30 FPS targets | Unverified | No real browser or physical-device benchmark. |
| 23 | Optional graphics packs | Implemented (archive level) | Standard edition includes lower tiers and 10 new High backgrounds; optional packs restore high/ultra legacy and new Ultra. |
| 24 | Remaining V25 completion | Partial | Graphics pipeline improved; campaign, audio, persistence and ending overhaul not completed. |
| 25 | Final quality verification | Partial | 411 tests, asset dimensions and selected HTTP checks; actual browser screenshots and runtime/device measurements unavailable. |
