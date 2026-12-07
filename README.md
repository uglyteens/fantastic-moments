# Fantastic Moments

A small photo timeline built with Next.js and deployed to GitHub Pages.

## Add a moment

Put the image under `moments/`, then add one item to `moments.yml`:

```yaml
- title: Moment title
  date: "2026-12-08"
  description: Optional description
  tags: [optional, tags]
  images:
    - moments/folder/photo.jpg
```

One moment can contain multiple image paths. `title`, `date`, and at least one image are required.

## Local development

```bash
npm install
npm run dev
```

Dependencies are installed from `https://registry.npmjs.org` via `.npmrc`.

Pushing to `dev` runs `.github/workflows/deploy.yml` and publishes the static export to GitHub Pages.
