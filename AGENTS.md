# Repository Guidelines

## Project Structure & Module Organization

This repository contains Jeremy Knight's website and blog, built with Eleventy and hosted on Azure Static Web Apps.

- Root `.njk` files define pages such as the home page, blog index, and tag listings.
- `posts/YYYY/` contains Markdown blog posts; section pages live in directories such as `about/`, `toolbox/`, and `training/`.
- `_includes/` holds reusable Nunjucks partials and layouts; `_data/` holds shared JSON data.
- `css/`, `js/`, and `img/` contain static assets copied into the generated site.
- `.eleventy.js` configures filters, collections, plugins, and output to `_site/`. Treat `_site/` as generated content.

## Build, Test, and Development Commands

- `npm ci`: install dependencies from `package-lock.json`.
- `npm run build`: generate the static site in `_site/`.
- `npm start` or `npm run serve`: build and serve locally at port `8080`.
- `npm run watch`: rebuild when source files change.
- `npx @11ty/eleventy --serve --port 1234`: serve on a different port.

## Coding Style & Naming Conventions

Follow `.editorconfig`: two spaces for indentation, UTF-8 encoding, LF line endings, a final newline, and no trailing whitespace. Match nearby JavaScript and Nunjucks conventions; no formatter or linter script is configured.

Name posts `posts/YYYY/YYYY-MM-DD-descriptive-slug.md`. Preserve existing front matter conventions, including `title`, `date`, and `tags`. Use shared layouts and data rather than duplicating markup. Apply the existing `url` filter to internal template links where appropriate.

## Testing Guidelines

There is no automated test framework, test script, or coverage threshold configured. Run `npm run build` before submitting changes. Preview affected pages locally and check navigation, links, images, and responsive layout. For template or collection changes, also inspect blog listings, tags, and feeds. Edit source files rather than generated output.

## Commit & Pull Request Guidelines

Recent commits use short, descriptive summaries such as `updated npm packages` and `Add new course on working with GitHub Copilot`; no strict commit prefix convention is evident. Keep changes focused and use clear action-oriented summaries.

In pull requests, describe the change and validation performed, link related issues when applicable, and include screenshots for visible layout changes. Commit lockfile updates with intentional dependency changes; keep unrelated edits out of the pull request.
