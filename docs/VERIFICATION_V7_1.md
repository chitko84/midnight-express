# V7.1 verification — Character selection

## Implemented
- Eight distinct protagonist appearances, including the original hero; seven additional procedural pixel-art sprite sheets and matching compact sheets and portrait strips. Eight individual preview pairs.
- Homepage play links, selectable homepage character thumbnails, responsive selection modal, gender filters, full-body preview, and explicit departure confirmation.
- Selected avatar is used by the main renderer in every preset and fallback palette in the loading renderer; checkpoint migration and safe validation of avatar IDs.
- Existing story, puzzles, NPCs, audio, inventory and gameplay systems retained. No additional runtime dependencies.

## Checks performed
- Node test suite: 71 passed, 0 failed (64 inherited + 7 new). New tests cover avatar count, checkpoint round-trip and legacy fallback, full puzzle completion for every avatar, bundled art dimensions, simulated rendering for all avatars and quality settings, and entrypoint assertions.
- 47 HTTP route and asset checks returned 200 through the local Node server.
- JavaScript syntax checked; ZIP integrity checked after packaging.
- Static gallery generated from actual bundled portraits and sprites.

## Limitations
- Chromium rejected local navigation with ERR_BLOCKED_BY_ADMINISTRATOR; browser interaction, layout on actual mobile hardware, physical gamepad support and real gameplay rendering are not verified. Gallery is not a screenshot.
- Avatar art uses the existing procedural pixel-art pipeline, not individually hand-painted art. The original opening cinematic panels and story are retained; avatar selection changes player appearance, not the narrative or abilities. No mid-journey switching; beginning a new journey replaces the existing checkpoint after confirmation. Windows launcher not tested on Windows.
- V8 not started.
