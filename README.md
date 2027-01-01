# Website and Blog

Website built with [11ty](https://www.11ty.dev/) static site generator and hosted on Azure.

## Run Locally

Run `npm ci` to install dependencies, then `npm start` to build and serve the site.
Use `npm run build` for a production build in `_site/`.

The default port is `8080`. If you need another port use the below:

```bash
npx @11ty/eleventy --serve --port 1234
```

## Theme

The site uses plain Bootstrap 5.3.9 with custom styling in `css/site.css`, including
light/dark Prism token colors for Eleventy's syntax highlighting. Update Bootstrap
CSS and JavaScript versions and integrity hashes together in `_includes/layouts/base.njk`.

Use Bootstrap components and utilities for layout, spacing, and standard controls.
Keep `css/site.css` focused on the custom palette, typography, and visual details
that Bootstrap does not supply, such as the fixed book-cover height and Prism colors.

`js/theme.js` applies the OS color preference before styles load. The navigation
toggle saves an explicit light/dark choice in local storage under `jk-theme`.
Without a saved choice, the site follows changes to the OS preference.

## Code Blocks

Prism's Line Numbers, Toolbar, and Copy to Clipboard plugins enhance code blocks
without replacing Eleventy's build-time highlighting. Line numbers are enabled
throughout the main content. The **Copy all** button appears on hover or keyboard
focus, and stays visible on touch devices. It copies the entire block without
line numbers.

For an exception, wrap a fenced block in `<div class="no-line-numbers">` (leave
blank lines around the Markdown fence), or add that class to a raw HTML `<pre>`.
Use `data-start="10"` on `<pre>` to start numbering at 10. To disable the copy
toolbar for a block, add `data-toolbar-order=""` to its `<pre>` or a wrapper.
The plugin assets are served locally from the pinned `prismjs` dependency via
passthrough copies in `.eleventy.js`. `js/code-blocks.js` initializes them without
highlighting the code again, and `css/site.css` supplies theme overrides.
