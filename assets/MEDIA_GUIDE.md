# waterr-amber — Campaign Media Replacement Guide

This landing page is pre-configured with studio-style placeholder visuals and live video/gallery slots so you can review the full UI/UX immediately and drop in your final shoot assets once ready.

## 1. Quick File Replacement (No Code Edits Needed)

Overwrite these files in the repository with the exact same filenames:

| Asset Slot | File Path | Recommended Specs |
|---|---|---|
| **Hero Product Bottle** | `assets/images/hero-bottle.jpg` | Portrait `3:4` or `4:5`, min `1200×1500px`, PNG/JPG/WebP |
| **Campaign Film Video** | `assets/video/campaign.mp4` | Landscape `16:9` MP4 (H.264), `1080p`, ideally under `25 MB` for fast web streaming |
| **Video Poster / Key Visual** | `assets/images/campaign-poster.jpg` | Landscape `16:9`, min `1920×1080px` |
| **Lifestyle Lookbook Shot** | `assets/images/lifestyle-ritual.jpg` | `4:3` or `1:1`, min `1400×1050px` |

## 2. Adding Extra Gallery Images

To add more campaign images or change filenames, edit [`media-config.js`](../media-config.js) and add entries to the `gallery` array.

## 3. Instant Browser Preview Before Uploading

Open the live site and click **"Preview Local Media"** in the footer (or append `?preview=1` to the URL) to temporarily load your local `.mp4` video and product images directly in the browser without modifying or pushing any code yet.
