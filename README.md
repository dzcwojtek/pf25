# wojtek dziedzic – portfolio

Next.js and Tailwind rebuild of wojtekd.webflow.io.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

## Move your images and videos off Webflow

Until you do this, media loads from the Webflow CDN and would disappear if the Webflow site were deleted.

```bash
npm run media    # copies 215 files (about 136 MB) into public/media
```

Commit `public/media` and `src/content/local-media.json`. The site then uses your copies.

## Publish on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose Add New > Project and import the repository.
3. If this project sits in a subfolder of the repository, set Root Directory to that folder.
4. Deploy. `vercel.json` selects Next.js, and no environment variables are needed.

## Debug menu

Press Cmd + Shift + Option + \ (Ctrl + Shift + Alt + \ on Windows) on any page. Changes are saved in your browser only.
To change something for every visitor, edit `defaults` in `src/lib/settings.ts`.

## Where things are

| To change | Edit |
| --- | --- |
| Home page work cards | `src/content/work.ts` |
| Case studies | `src/content/cases.tsx` |
| Talks | `src/content/talks.ts` |
| Bio and its hover cards | `src/components/Bio.tsx` |
| Name animation on the home page | `public/animations/AnimatedEntry.json` |
| Email, social links, page description | `src/content/site.ts` |
| Default size of the middle section, tilt, blur, scroll and theme | `src/lib/settings.ts` |
| Colours (light and dark) and animations | `src/app/globals.css` |
| Transition between pages | `src/components/PageTransition.tsx` |

To add your own picture, put it in `public` and use its path, for example `src: "/my-image.png"`.
A work card without an `href` is shown but isn't clickable.
