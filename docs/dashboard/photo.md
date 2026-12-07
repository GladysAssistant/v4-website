---
id: photo
title: "Photo widget"
description: "Display one photo or a slideshow on your Gladys Assistant dashboard, from any web address, including photos stored on your local NAS, even remotely with Gladys Plus."
sidebar_label: Photo
---

The "Photo" widget displays one photo, or a slideshow of several, on your dashboard.

The images are downloaded by your Gladys, not by your browser. A photo hosted on a NAS of your local network is therefore displayed even when you open your dashboard from outside, through Gladys Plus.

With several photos, the widget shows previous / next arrows and a dot per photo to jump to one, and changes photo by itself.

## Prerequisites

Each photo needs a web address (URL) that your Gladys can reach, in `http://` or `https://`, for example `https://my-nas.local/photos/vacation.jpg`. The address must point directly to an image file.

## Configuration

Go to the dashboard, and click "Edit". Then add a "Photo" widget (see [the dashboard](/docs/dashboard/intro) for the general editing flow). The editor offers:

| Option | What it does |
| --- | --- |
| "Widget name (optional)" | A title displayed on top of the widget ("E.g. Summer vacation 2025"). Empty: no title. |
| "Photos" | The list of photos. For each one, the address of the image and an optional caption ("Caption (optional)"), with a preview and a trash button to remove it. "Add a photo" adds a line. |
| "Image display" | "Fill (crop)": the photo fills the widget and is cropped if needed. "Contain (full image)": the whole photo is shown. |
| "Slideshow (seconds)" | The delay before the next photo, from 0 to 3600 seconds. 10 by default. 0 disables the slideshow. Recommended: 10 to 30 seconds. |
| "Show captions" | Displays the caption over the photo. On by default. |

Click "Save" when you are done.

## Limits

- Without any photo, the widget shows "No photos configured.". If an image cannot be loaded: "Unable to load this image.".
- The address must be `http://` or `https://` and answer directly with an image (JPEG, PNG, GIF, WebP, AVIF or BMP). A redirection to another address is not followed, and a page that is not an image is refused.
- Addresses of the Gladys machine itself (`localhost`, `127.0.0.1`) and link-local addresses are refused. Addresses of your local network (`192.168.x.x`...) are allowed.
- The source image can weigh up to 25 MB and must answer within 15 seconds. Gladys resizes it to 800 x 400 pixels at most before sending it to the dashboard: use the widget for display, not to view photos at full resolution.
- The slideshow only starts with at least two photos.
