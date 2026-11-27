# OpenRound — Quick-Start Landing Page (`openround-web`)

Beginner-friendly one-page website for **[OpenRound](https://github.com/DhananjaySarathe/openround)** — shareable in YouTube descriptions, social posts, and student communities so anyone on macOS, Windows, or Linux can copy-paste a single command and launch OpenRound locally at **$0 API cost**.

## Live URL (GitHub Pages)

- **Website:** `https://dhananjaysarathe.github.io/openround-web/`
- **Main Application Repo:** [`https://github.com/DhananjaySarathe/openround`](https://github.com/DhananjaySarathe/openround)

## One-Line Launch Commands Hosted Here

### macOS & Linux (Terminal)
```bash
curl -fsSL https://dhananjaysarathe.github.io/openround-web/install.sh | bash
```

### Windows (PowerShell)
```powershell
irm https://dhananjaysarathe.github.io/openround-web/install.ps1 | iex
```

### Direct `npx` (Any OS with Node.js 18+ & Git)
```bash
npx --yes github:DhananjaySarathe/openround
```

## Project Structure

- `index.html` — Accessible daylight single-page guide with OS-aware copy-paste launcher, interactive 3-stage screenshot tour, lightbox viewer, requirements checklist, and FAQ.
- `styles.css` — Warm-paper daylight design system with smooth `cubic-bezier(0.16, 1, 0.3, 1)` motion and `prefers-reduced-motion` support.
- `app.js` — OS auto-detection, one-click clipboard copy with simulated terminal feedback, interactive screenshot switcher, lightbox modal, and FAQ accordion.
- `install.sh` / `install.ps1` — Zero-friction bootstrap scripts for macOS/Linux and Windows PowerShell.
- `.github/workflows/deploy-pages.yml` — Automatic GitHub Pages deployment on push to `main`.
