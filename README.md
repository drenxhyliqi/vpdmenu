# VPD Restaurant: digital menu

A mobile-first menu for QR codes on the tables, built with Next.js, TypeScript and Motion.

```
data/menu.ts               ← EDIT THIS: categories, dishes, prices, photos
public/images/menu/        ← dish photos
app/globals.css            colours (dark, with green and gold accents) and styling
components/                the menu interface
```

## Run it

```
npm install
npm run dev
```

## Change the menu

Edit `data/menu.ts`. To add a photo, put it in `public/images/menu/` and set
`image: "/images/menu/your-photo.jpg"` on the dish. Photos about 1600px wide look
best; they are resized automatically. A dish without a photo shows the VPD logo.
Category cards use drawn icons (`icon` in `data/menu.ts`), not photos.

When you replace a photo, give the new file a new name. Phones that already opened
the menu keep the old photo for a while if the name stays the same.

The main photo is `public/images/restaurant-tables.webp`, set in `components/MenuView.tsx`.

## Pages

`/` shows the whole menu. The side menu filters it to one category, which has its
own address from its `id` in `data/menu.ts` (e.g. `/pije`), so a QR code can also
link straight to one.

## Deploy on Vercel

Push to GitHub, import the repo in Vercel and keep the default settings.
Create the QR codes only after you have the final address.

## Placeholder photos

The dish photos are CC0 (free for commercial use) from rawpixel, StockSnap,
WordPress Photos and Wikimedia Commons. Replace them with photos of the real dishes.
