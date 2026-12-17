# Coloring page production checklist

Public technical reference adapted from the 2026-10-04 coloring page quality checklist. This is a reusable review template, not a record of completed artwork reviews or approval of any unpublished illustrations.

Use one checklist for each page before it is approved for production. Review every item at its intended print size and for the intended audience. An automated pass does not replace a human review.

| Check | Automated / human |
|---|---|
| Prefer vector artwork; raster art should be pure black and white at the required print resolution (600 DPI preferred; never below 300 DPI at final size). | Both |
| Keep the linework inside the printer's specified safe area. | Both |
| Remove gray edge pixels, stray specks, unintended marks, and artifacts. | Both |
| Ensure coloring regions are closed, appropriately sized and easy to distinguish. | Both |
| Match the detail level, line weight and subjects to the intended age range. | Both |
| Avoid large solid black fills, shading, and tangled outlines. | Both |
| Check anatomy, clarity, consistency, and originality. | Human |
| Check that the scene and setting accurately reflect the cited Scripture. | Human |
| Verify that illustrations are age appropriate, respectful, and free of unapproved text, logos or watermarks. | Human |
| Confirm applicable permissions and complete all relevant editorial and theological reviews before release. | Human |

### Automated check

The original [check_page.py](tools/check_page.py) utility checks raster resolution, gray pixels, edge ink, specks, connected regions and selected other print-quality metrics. Its thresholds are configurable in the code and should be validated against the current production specification before use.

```bash
python3 -m pip install pillow numpy scipy
python3 docs/illustration/tools/check_page.py /path/to/page.png --band C
```

The optional `--clean` argument writes a separate 1-bit copy. Never overwrite the original with an automated conversion. [advent_clean_art.py](tools/advent_clean_art.py) cleans a directory of extracted images; [advent_mono.py](tools/advent_mono.py) replaces raster images in a working PDF (requires `pikepdf`). Review outputs before publishing. Work only with files you have permission to use.
