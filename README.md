# Some website

The landing page of [Some](https://github.com/opensome/some), a Simple, Opinionated Media Experience for Android and Windows.

## Run it

Needs Node.js 20.9 or newer and pnpm.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm lint
pnpm build
```

Set `SITE_URL` (for example `https://example.com`) when you build it for the web. The social image needs it for its address.

## Where things are

- `src/lib/site.ts`: the versions and links of the releases, and the chapters. **Update the versions here after a release.**
- `src/components/<chapter>/`: one folder for each part of the page.
- `src/components/player/`: the bar at the bottom, which seeks through the page and plays it.
- `src/lib/soft-logo.ts`: the logo as four soft balloons. `src/lib/logo-stage.ts` runs it on a canvas.
- `src/assets/`: screenshots of the app, from its repository.

## How it moves

Most of the motion is CSS that follows the scroll (`animation-timeline: view()`), without a library. The balloons and the falling features are drawn on a canvas.

All of it is an addition: with reduced motion turned on, or in a browser without scroll timelines, the same content is laid out as a still page. Check both when you change a chapter.

## Generated files

`scripts/generate_shapes.py` writes the outlines of the logo and of the Material shapes, and the icon: `src/lib/logo-data.ts`, `src/lib/shapes-data.ts` and `src/app/icon.svg`. Change the script, not these files.
