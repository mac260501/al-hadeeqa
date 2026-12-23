# Managing assets

There is one library: **`public/assets/`**. Whatever is in it goes live as is, so there is nothing to sync.

## Where things go

| Folder | What it holds |
|---|---|
| `public/assets/brand/` | Logo artwork |
| `public/assets/docs/` | PDFs |
| `public/assets/images/<area>/` | Images, one folder per area: `heroes`, `services`, `projects`, `rentals`, `glass-aluminium`, `shelters`, `vault` |
| `public/assets/videos/` | Videos |

`public/logo.jpeg` stays at the top level. The favicon, the schema and the social preview image use it.

## File names

Lowercase, with hyphens instead of spaces or underscores: `pool-villa-jumeirah.jpg`.

## Adding a project photo

1. Save it as `public/assets/images/projects/proj-NN.jpg`, using the next free number.
2. Add an entry to `PROJECT_IMGS` in `src/data/projects.js`:
   ```js
   { src: "/assets/images/projects/proj-NN.jpg", label: "Your Label — Location" }
   ```
3. Run `npm run check:assets`, then commit.

## Replacing or removing a file

- To replace an image, overwrite the file and keep its name.
- To remove or rename one, update every reference to it first. `npm run check:assets` fails if a page still points at a missing file.
- If a renamed file was public, add a 301 from its old URL to `public/_redirects`, above the catch-all line.
