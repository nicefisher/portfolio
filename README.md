# Andrew Sampson Portfolio

A Linux-inspired portfolio for human–computer interaction and design.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` to generate the static site in `dist/`, or `npm run preview` to check the production build locally.

## Add your content

Edit [src/content.js](src/content.js) to change the display name and introduction, replace the sample About copy, and update the project list. Each project needs a unique URL-friendly `id`. The home grid and category filters update automatically as you add projects.

To use a project image, put it in `public/` and set the project's `image` to its path relative to that folder, such as `images/campus-map.webp`. Clear the `sample` flag when replacing a sample case study with your own work.

For the Résumé page, put your PDF in `public/` and set `profile.resumeFile` to its filename. The page then offers a view link and a download link.
