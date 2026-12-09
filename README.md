# SL-CodeAlpha — Image Gallery

A responsive neo-brutalist image gallery built with plain HTML, CSS and vanilla JavaScript.

## Run locally
1. Extract the project folder.
2. Open `index.html` in a browser, or use the VS Code Live Server extension.
3. Internet access is required for the remote Unsplash images and Google Fonts.

## Features
- Responsive masonry-style gallery using CSS columns.
- Category filters and live text search.
- Image hover overlays and transitions.
- Lightbox with previous/next navigation.
- Keyboard support: Left / Right arrows and Escape.
- Mobile navigation menu.
- Reduced-motion accessibility support.

## Files
- `index.html` — page structure and image content.
- `style.css` — design system, masonry layout and responsive styles.
- `script.js` — filters, search, lightbox and navigation.

## Customising images
Each gallery item is an `<article class="gallery-card">` in `index.html`.
Replace the image URL in its `<img src="...">` and update its `alt` text and `data-*` details.
Use one of these category values: `nature`, `architecture`, `portraits`, `abstract`, `lifestyle`.

## Image credits
Images are loaded remotely from Unsplash image CDN URLs. Keep the source URLs or replace them with images you have permission to use. Images may require an internet connection.
# CodeAlpha_gallery
