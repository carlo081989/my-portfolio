# Carlo Pontillas Portfolio

Personal portfolio website built with Next.js, TypeScript, Tailwind CSS, and Motion.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production check

```bash
npm run build
npm run start
```

## Important assets

Make sure these files exist before deploying:

- `public/images/sungay-device.jpg`
- `public/images/projects/sungay-preview.jpg`
- `public/images/projects/haven-preview.jpg`
- `public/resume/cpontill_resume.pdf`

## GitHub setup

Initialize git and create the first commit:

```bash
git init
git add .
git commit -m "Initial portfolio site"
```

Create a GitHub repository, then connect it:

```bash
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

## Vercel deploy

### Option 1: Vercel dashboard

1. Go to <https://vercel.com>
2. Import the GitHub repository
3. Let Vercel detect Next.js automatically
4. Deploy

### Option 2: Vercel CLI

```bash
npm install -g vercel
vercel
vercel --prod
```

## Notes

- The project uses `next/font/google`, so network access is required during production builds.
- Every push to the connected branch on GitHub can trigger a new Vercel deployment.
