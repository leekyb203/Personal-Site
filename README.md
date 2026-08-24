# Melek — Personal Website (V1)

A clean, responsive, static personal website built with plain HTML, CSS,
and vanilla JavaScript. No frameworks, no build step, no backend.

This is **V1**: the structural and functional foundation. Visual design is
intentionally restrained — a dedicated UI/UX redesign pass comes next.

## Project Structure

```
personal-site/
├── index.html        # All page content and structure
├── css/
│   └── style.css      # All styling
├── js/
│   └── script.js       # All interactivity
├── images/            # Image assets (currently empty placeholders)
└── README.md
```

## Running Locally

No build tools or dependencies are required. Two options:

1. **Open directly**: double-click `index.html` (or open it via
   `File > Open` in your browser).
2. **Local server** (recommended, avoids some browser file-path quirks):

   ```bash
   cd personal-site
   python3 -m http.server 8000
   ```

   Then visit `http://localhost:8000` in your browser.

## Deploying to GitHub Pages

1. Push this folder's contents to a GitHub repository.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, set the source to **Deploy from a
   branch**, choose the branch (e.g. `main`) and the root folder (`/`).
4. Save. GitHub will publish the site at
   `https://<username>.github.io/<repository-name>/`.
5. If you want a custom domain later, add a `CNAME` file at the project
   root and configure DNS accordingly.

No additional configuration is needed since the site is fully static.

## Notes for the Next Stage

- Replace placeholder contact links (email, LinkedIn, GitHub) with real
  ones in `index.html`.
- Add real images to `images/` (photo, favicon, Open Graph image) and
  update the corresponding paths in `index.html`.
- The CSS is organized by section with variables at the top, so the
  upcoming redesign can change colors, type, and spacing globally without
  touching the HTML structure.