# Midnight Express V25.2.0-dev.10 — Accelerated implementation report

## Scope and baseline
- Reused the intact `/mnt/data/V252_dev9_work` project, with all 533 dev.9 cumulative patch entries independently compared byte-for-byte and ZIP CRC verified. Did not rerun a full original six-source-archive audit during this turn.
- Dev.9 baseline: 457/457 tests passed in a fresh run.
- Retained all 4,061 inherited file paths and all 3,725 inherited asset/preview files byte-for-byte. Modified 10 inherited files; no story, avatar, outfit, enemy definition, original asset or save-storage schema removal.
- V25.2 scope remains frozen. Only the incremental development identifier advances.

## Implemented and tested
1. Four new individually authored, stylized vector creature atlases: Limner, Red Widow, Glass Child, Memory Stag. Each is 1024×1152 with 48 clipped 128×192 frames (six pose rows, eight frames per row). The native renderer uses them; the legacy option continues to select inherited sheets. Creature behavior, IDs and encounter rules are unchanged. These are not premium painted creature illustrations.
2. Five additional architectural overlays: Abandoned Midnight Express (12), Hall of Reflections (14), Inverted Carriage (15), Ward 05 (16), Medical Records Basement (17). Five SVGs at 1440×480, with bounded realm-specific motion over inherited backgrounds. All 25 renderer selection combinations checked in simulated canvas. Cumulative detail-layer coverage: 75 room–reality combinations across 15 rooms, separate from seven standalone painted environments. No new paintings produced.
3. Three new 3072×480 vector portrait atlases for Rowan, Mara (detective), Professor Vale (prof), eight expressions each. Identity, expression IDs and legacy fallback retained. Load callback refreshes selected portrait when ready. These are stylized vectors, not final semi-realistic portraits. Full-body avatar anatomy and fitted outfit art remain as dev.9; no new full-body redraws.
4. All five ending routes now contain a second three-question evidence checkpoint at station 3, alongside the inherited station-2 puzzle. Correct answers persist; incorrect and out-of-order answers do not advance. Older saves already past station 3 retain that progress. All five eligible ending fixtures were exercised through the new challenge, save export/import and reward recording. This is source-level simulation, not an interactive playthrough. Full standalone 5–10 minute endings remain incomplete.
5. Epilogue recap allows manual next/previous navigation through the four existing authored stills for each ending; no new cinematic illustrations. Existing ending music cues are used in the manual preview; automatic music is ducked while it plays. Preview is paused on modal navigation/close. No new audio tracks.
6. Added location- and reality-dependent ambience mix for all 35 rooms, limiting unnecessary rail sounds in wards and gardens. Failed soundtrack playback is throttled for five seconds; stale media cleanup guarded. Input focus for ending movement buttons corrected, and hidden-tab controller press state reset.
7. Prior dev.8 transaction architecture and dev.9 wardrobe system preserved. Real-browser transaction/concurrent-tab verification remains outstanding.

## Evidence
- Fresh final automated suite: 468/468 pass; 11 new regression tests. Existing assertions retained; two added in the inherited progression test file, nine in a new test file.
- `npm run check` passed.
- 12 newly authored SVGs parsed and rasterized by CairoSVG; representative sprite and portrait frames inspected, including corrected portrait neck joins and inset stag art. Static asset review only, not gameplay screenshots.
- 28 HTTP resources served and compared byte-for-byte.
- Chromium attempted with installed executable; exit -6 with fatal zygote-host startup error; no page DOM or live gameplay evidence obtained. No attempt to bypass restriction.
- No physical device FPS or full campaign testing performed.

## Remaining requirements
Standalone painted environments 7/175; further authored detail layers 75/175. Higher-resolution fitted outfit coverage 224/224 (stylized inherited modular art, not premium anatomy). Five newly drawn creature atlases cumulative (including Moss Conductor); 34 remaining without new redraw, and existing redraws need premium refinement. Three conversation portrait atlases improved (24 expression frames), not the complete 56 central-expression overhaul. Five expanded ending routes with second challenge, no standalone ending level accepted. Cinematic art and original audio production, save interruption tests, genuine end-to-end gameplay, device performance and release acceptance remain unfinished.

## Browser smoke-test diagnostic
Chromium exit -6; stderr: [7615:7615:1209/144807.307024:FATAL:content/browser/zygote_host/zygote_host_impl_linux.cc:221] Check failed: . : No such file or directory (2)
[1209/144807.311345:ERROR:third_party/crashpad/crashpad/util/file/file_io_posix.cc:145] open /sys/devices/system/cpu/cpu0/cpufreq/scaling_cur_freq: No such file or directory (2)
[1209/144807.311414:ERROR:third_party/crashpad/crashpad/util/file/file_io_posix.cc:145] open /sys/devices/system/cpu/cpu0/cpufreq/scaling_max_freq: No such file or directory (2)
; DOM sample: 

Classification: development build, not release candidate or verified public release.
