<p align="center">
  <img src="src/app/icon.svg" alt="" width="112" height="112">
</p>

<h1 align="center">Some website</h1>

<p align="center">
  The landing page of <a href="https://github.com/opensome/some">Some</a>, a Simple, Opinionated Media Experience for Android and Windows.
</p>

<p align="center">
  <img src="src/app/opengraph-image.png" alt="You only use some of it. The word “some” is the logo: a disc of four balloons, S, O, M and E." width="720">
</p>

One page that scrolls through the name: Simple, Opinionated, Media, Experience. The bar at the bottom works like the app's player. It seeks through the page, or plays it for you.

Built with Next.js, React, Tailwind CSS and CSS modules. The animations use no library.

## Run it

You need Node.js 20.9 or newer, and pnpm.

```bash
pnpm install
pnpm dev
```

The page is then on http://localhost:3000.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Runs the page and updates it as you edit |
| `pnpm lint` | Checks the code with ESLint |
| `pnpm build` | Builds the page for the web |
| `pnpm start` | Serves what was built |

Set `SITE_URL` to the site's address, such as `https://example.com`, when you build for the web. Links to the social image need it.

## Find your way around

| Path | What is there |
| --- | --- |
| `src/app/` | The page itself, the global styles, the icons and the social image |
| `src/components/` | A folder for each chapter: `hero`, `simple`, `opinionated`, `media`, `experience` and `get` |
| `src/components/player/` | The bar at the bottom |
| `src/lib/site.ts` | The repository's links, and the chapters the bar moves between |
| `src/lib/releases.ts` | The versions and files behind the download buttons |
| `src/lib/soft-logo.ts` | The logo as four soft balloons, which `logo-stage.ts` runs on a canvas |
| `src/assets/` | Screenshots and other pictures |
| `scripts/` | The generator of the logo, the shapes and the icons |

## Change something

### After a release

Nothing to do. The download buttons ask GitHub for the newest Android and Windows files, and the answer is kept for an hour. If GitHub doesn't answer, the buttons lead to its release pages instead.

### A screenshot

The screenshots are copies of those in the [app's repository](https://github.com/opensome/some/tree/main/assets/screenshots). Take new ones there, then copy them over the files of the same name in `src/assets/desktop` or `src/assets/mobile`.

The desktop's `video-player.webp` has to show the moment in `film.webp`, 0:33 of Big Buck Bunny. In the Experience chapter, one turns into the other.

### What the app plays

The list in the Media chapter is `ITEMS` in `src/components/media/queue.tsx`. An item with a screenshot needs a wide one for computers and a tall one for phones.

### The tools

They are under that list, in `src/components/media/tools.tsx`: two drawn ones, and screenshots of the others.

### An app that Some replaces

The Simple chapter starts with one field of features for each. Its name goes in `APPS` in `src/components/simple/simple.tsx`, and its shape in `KINDS` in `simple-field.tsx`, in the same order. `spots()` there needs a place for each of the features that stay, five for an app. The hero's caption says how many apps there are.

### The logo, a shape or an icon

Don't edit `logo-data.ts`, `shapes-data.ts`, `icon.svg` or `apple-icon.png` by hand. Change `scripts/generate_shapes.py`, which writes all four, and run it:

```bash
pip install shapely pillow
python scripts/generate_shapes.py
```

The social image, `src/app/opengraph-image.png`, is not generated. If the logo changes, replace it too.

### An animation

Most of the motion is CSS that follows the scroll, with `animation-timeline: view()`. The balloons and the falling features are drawn on a canvas.

The page has to work without any of it. With reduced motion turned on, or in a browser without scroll timelines, the same content is laid out as a still page. Check that version too when you change a chapter.

## License and credits

The website is licensed under [GPL-3.0](LICENSE), as the app is.

- The film in the pictures is [Big Buck Bunny](https://peach.blender.org) by the Blender Foundation, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- The icons are from [Material Symbols](https://fonts.google.com/icons) by Google, and the shapes from Compose's `MaterialShapes.kt` by The Android Open Source Project. Both are under the Apache License 2.0.
- The cover in the widget is from *The Slow Rush*, and the one in the small window from *Currents*, both by Tame Impala. They and the other covers, thumbnails and channel pictures in the screenshots belong to their owners.

Some is not affiliated with, endorsed by, or sponsored by YouTube or Google LLC. YouTube and YouTube Music are trademarks of Google LLC.
