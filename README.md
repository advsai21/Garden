# 🌷 Romantic Garden — Deploy Guide

A dreamy, mobile-first tulip garden under moonlight.

---

## Option A — Netlify (easiest, free, drag & drop)

1. Go to https://app.netlify.com → Sign up free
2. Run locally first: npm install && npm run build
3. Drag the generated **dist/** folder onto Netlify's deploy page
4. Done — live URL in seconds ✨

Or via CLI:
  npm install -g netlify-cli
  npm install && npm run build
  netlify deploy --prod --dir=dist

---

## Option B — Vercel (free, fastest)

  npm install -g vercel
  npm install
  vercel

Follow prompts → get a live URL instantly.

---

## Option C — GitHub Pages (free, permanent)

1. Push this folder to a GitHub repo
2. Settings → Pages → Source: GitHub Actions
3. Add .github/workflows/deploy.yml (see full guide online)

---

## Local Preview

  npm install
  npm run dev

Open http://localhost:5173

---

## Customise

- Romantic messages → src/App.jsx → ROMANTIC_LINES array
- Colors → search hex codes like #ff6eb4
- Page title → index.html <title> tag
