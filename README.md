# Meda Venkata Sai Sravan Kumar — Portfolio

Personal portfolio website built with React, TypeScript, and Vite, designed with a crisp white editorial layout and ready for GitHub and Vercel deployment.

## Customization

Edit `src/data/portfolio.ts` to update profile links (such as your LinkedIn, GitHub, and project certificate URLs) or add new projects, skills, and achievements.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Push to GitHub

```bash
git add .
git commit -m "Update portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Sign in to [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository. Vercel automatically detects **Vite** (`npm run build` / output directory `dist`).
4. Click **Deploy**.
