# The Tech Tune — Next.js (Phase 1, as-is)

Static marketing pages ported from `E:\Badsha\techtunes\public_html` **without redesign**.

- Original Brk CSS / JS / RevSlider / images under `public/`
- Original markup + copy in `content/html/`
- Next.js App Router only wraps those HTML files

## Run

```bash
cd E:\Badsha\techtunemigrated
npm install
npm run dev
```

## Note

No redesign: original Brk CSS/JS/images and original page HTML/copy.

Rental pricing cards came from MySQL (`plan`) in PHP, so that block is empty here until plans are pasted as static HTML. 

## Important: Console Ninja

The **Console Ninja** VS Code/Cursor extension rewrites served `.js` files and **breaks** the Brk `scripts.min.js` bundle.

This project loads theme JS via `/api/raw` (base64 JSON) + blob URLs to avoid that.

For fewest surprises: disable Console Ninja for this workspace, or turn off its Next.js hook.
