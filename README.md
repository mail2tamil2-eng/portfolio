# Tamilarasan portfolio (Next.js)

## Run on your computer
```
npm install
npm run dev
```
Open http://localhost:3000

## Images
All screenshots live in `public/images/` (including the 4 AI screenshots: `ai-course-1.jpg`, `ai-course-2.jpg`, `ai-quiz-1.jpg`, `ai-quiz-2.jpg`).

## Deploy to Vercel
Push this folder to a GitHub repo, then import it in Vercel (framework: Next.js).
Or from this folder: `npx vercel` and later `npx vercel --prod`.

## Where to edit
- Text on the homepage: `app/page.jsx`
- Case study text and numbers: `app/work/axle-korp/page.jsx` (arrays at the top)
- Colours and layout: `app/globals.css`
- Kolam drawing: `lib/kolam.js`
