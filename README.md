# 🍲 NextBites

A little recipe site built with **Next.js + TypeScript** — Part 1 of the Kalvium "Build a Project: NextBites" assignment (repo setup + home page).

## What's here

- A typed, reusable [`RecipeCard`](app/components/RecipeCard.tsx) component (its `recipe` prop is typed with the [`Recipe`](app/data/recipes.ts) type — no `any`)
- Recipe data + the `Recipe` type in one source of truth: [`app/data/recipes.ts`](app/data/recipes.ts)
- A data-driven home page ([`app/page.tsx`](app/page.tsx)) that `.map()`s the recipes into cards with stable `key`s, laid out in a responsive CSS grid (`repeat(auto-fill, minmax(230px, 1fr))`)
- A shared nav bar in [`app/layout.tsx`](app/layout.tsx) that appears on every page

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the recipe grid.

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
