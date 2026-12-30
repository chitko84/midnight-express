# Midnight Express V25.2.0-dev.13 — development update

Classification: development build; not release-ready. Actual reconstructed dev.12 source used. Six base source ZIPs and the dev.12 cumulative ZIP passed fresh CRC verification. Dev.12 baseline: 492 tests passed. Final: 499 tests passed, no failures/skips. JavaScript syntax check passed.

## Actual changes
- Integrated a standalone AI-assisted Blackwater Forgotten Reality background, native 2172 × 724, with lower 960 × 320 and 1920 × 640 exports. No claim of native 4K. Added scene-specific lighting/window anchors and clock overlay; all original interactive world coordinates remain. All five quality presets select the new asset and legacy artwork remains available. The Memory Realm image-generation attempt was a promotional dashboard with fictitious numbers; it was rejected and is not in the package.
- New arrival-controls252 module aligns continuous position and logical station index only after proximity checks, resolves conflicting movement inputs without falling through to the controller, and centralizes key mapping. Detached ending UI actions are rejected. Explicit save-and-return now waits for the asynchronous save result before closing; the prior close behavior still provides a secondary save. Stale ending render loops stop when the arrival modal closes.
- Five-route model-level integration test covers physical movement through every station and trail anchor, all existing tasks, evidence questions and finale mechanisms, repeated save-envelope export/import, and idempotent ending reward recording. These are model tests, not real browser playthroughs.
- Optional timed play/pause cinematic recap uses the four inherited stills per ending; retains manual controls and reduced-motion behavior; stops on close, navigation, hidden page, or image error. No new cinematic paintings or voice recordings.
- No new avatar anatomy, fitted outfit, portrait or creature artwork redesigns this batch. No new soundtrack. Previous asset coverage preserved. Premium painted refinement remains substantial.

## Verification
All 4,624 inherited archive paths retained, eight inherited files modified, no inherited assets modified. Six new implementation files before report. One existing assertion updated to reflect Forgotten painting while retaining Memory fallback. Seven new tests. The cumulative patch includes all preceding dev.12 patch paths and new/modified files.
Local server resource comparison: 10 responses byte-identical. Chromium Playwright smoke test failed at navigation: ERR_BLOCKED_BY_ADMINISTRATOR. No live interaction, FPS, or physical-device benchmark was obtained.

## Remaining work
9/175 standalone painted variants, 166 remaining; Blackwater 4/5. All 175 architectural detail layers, 39 stylised creature sheets and 224 fitted outfit variants retained; none of these coverage counts certify premium artistic acceptance. Semi-realistic anatomy, detailed portraits, cinematic paintings, professional audio, genuine campaign and ending playthroughs and device performance remain unverified or incomplete. No public release.

## Installation
Stop server and back up saves; extract cumulative patch into existing V25.2 dev.1–dev.12 installation with replacement. Start Windows launcher. This archive is an update, not a standalone installer. Node 18+. Full source users can run npm test. For local acceptance, start a new journey, move and interact, test all five ending routes from eligible campaign saves, save/resume at each challenge, verify duplicate reward prevention, and inspect Forgotten station visual alignment and FPS.
