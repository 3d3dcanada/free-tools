# 3D3D Free Tools

Free design, file and 3D-printing tools and a 40-lesson academy that run entirely in the browser tab, in English and French. **This repository is public.**

```bash
npm ci
npm run dev
npm run typecheck && npm test && npm run scan && npm run licenses:check && npm run build
```

- **`app/growth-lab/` is copied from the 3d3d.ca website** (`SYNC.json` says which commit). The maintainer fixes a tool there first, then syncs; a fix
  made only here is lost at the next copy. Contributors: `CONTRIBUTING.md` says how a pull request gets there.
- Nothing a visitor types or opens leaves the tab. No account, watermark, trial or upload.
- A tool is a full working app, not a demo: real style choices, both sides when the printed thing has two, usable at phone width.
- Every dependency has its licence in `THIRD-PARTY-LICENSES.md`. No new one without a reason.
- `npm run scan` looks for secrets and private text. It must pass before every push.
