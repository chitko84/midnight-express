# V24 — Static texture and CPU decode benchmarks

Measurements from the current Linux Python/Pillow process; not browser benchmarks. Seven ordinary-reality sample locations, two sequential full image decode measurements per file, median per file. No cold-cache guarantee. CPU load and codec differences may affect timings.

| Room index | Path/tier | Dimensions | Encoded MiB | CPU decode median (ms) |
|---:|---|---|---:|---:|
| 0 | V23 full | 7680×2560 | 1.017 | 274.7 |
| 0 | V24 high | 3840×1280 | 1.109 | 32.7 |
| 0 | V24 ultra | 7680×2560 | 2.582 | 102.9 |
| 12 | V23 full | 7680×2560 | 1.200 | 91.2 |
| 12 | V24 high | 3840×1280 | 0.917 | 27.7 |
| 12 | V24 ultra | 7680×2560 | 1.987 | 89.6 |
| 23 | V23 full | 7680×2560 | 2.586 | 83.3 |
| 23 | V24 high | 3840×1280 | 1.630 | 35.0 |
| 23 | V24 ultra | 7680×2560 | 3.705 | 101.0 |
| 26 | V23 full | 7680×2560 | 2.703 | 83.5 |
| 26 | V24 high | 3840×1280 | 1.771 | 39.5 |
| 26 | V24 ultra | 7680×2560 | 3.939 | 111.3 |
| 29 | V23 full | 7680×2560 | 1.910 | 82.3 |
| 29 | V24 high | 3840×1280 | 1.098 | 29.4 |
| 29 | V24 ultra | 7680×2560 | 2.471 | 90.9 |
| 33 | V23 full | 7680×2560 | 0.586 | 62.0 |
| 33 | V24 high | 3840×1280 | 0.886 | 29.2 |
| 33 | V24 ultra | 7680×2560 | 1.745 | 82.5 |
| 34 | V23 full | 7680×2560 | 0.569 | 73.6 |
| 34 | V24 high | 3840×1280 | 0.855 | 25.7 |
| 34 | V24 ultra | 7680×2560 | 1.660 | 90.3 |

Across the seven per-file medians: V23 full 83.3 ms; V24 High 29.4 ms; V24 Ultra 90.9 ms. This is a selected static decode comparison, not a claim of faster game startup or FPS. Full paths differ in codec and image content.

| Active tier | RGBA estimate per background |
|---|---:|
| Low (960×320) | 1.17 MiB |
| Medium (1920×640) | 4.69 MiB |
| High (3840×1280) | 18.75 MiB |
| Ultra (7680×2560) | 75 MiB |

High theoretical decoded RGBA footprint is 75% below the full-resolution path, before browser overhead. Bounded background cache budgets references at 80 MiB with at most five entries, except a single over-budget item is retained. The browser may keep internal copies; actual reclamation and GPU memory are unverified. New V24 assets total 630.46 MiB uncompressed filesystem bytes; preservation of originals adds archive size.
