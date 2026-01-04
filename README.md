# Full Width Text Blocks

A WordPress Gutenberg plugin with full-width, single-line text blocks that scale to fill their container.

## Blocks

1. **Headline Banner** - Large bold text with background color picker
2. **Marquee Text** - CSS animated scrolling text with speed control
3. **Accent Title** - Text with decorative underline
4. **Quote Strip** - Semantic blockquote with attribution

## Requirements

- WordPress 6.3+
- Node.js 18+

## Development

```bash
npm install
npm start    # Watch mode
npm run build  # Production build
```

## Installation

1. Build the plugin: `npm install && npm run build`
2. Copy the entire folder to `wp-content/plugins/`
3. Activate in WordPress admin

## Features

- Text scales to fill container width using JS + data attributes
- Fluid typography with `clamp()` for responsive sizing
- Single-line text (`white-space: nowrap`)
- Uses `@wordpress/scripts` build pipeline
