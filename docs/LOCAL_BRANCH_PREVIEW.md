# Test the toolkit-led portfolio upgrade on a Windows PC

**Review branch:** `feature/toolkit-led-portfolio-upgrade` in `Dylsonator/Dylan-Fliski-Portfolio`  
**Main branch and production website:** unchanged until Dylan approves a merge.

This is the existing dual React/Vite portfolio. It is **not** the private DFW Web Starter Kit, and no internal starter-kit source or assets are copied to this public repository.

## Option A — separate local checkout (recommended)

Open **PowerShell** or **Windows Terminal**. Install Git for Windows and Node.js 22 or later first. In a location where you want the test copy, run:

```powershell
git clone --branch feature/toolkit-led-portfolio-upgrade --single-branch https://github.com/Dylsonator/Dylan-Fliski-Portfolio.git dylan-portfolio-preview
cd .\dylan-portfolio-preview
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\preview-local.ps1
```

The script installs dependencies with `npm ci`, runs `npm run test:routes`, builds the release version and starts Vite preview, **bound only to 127.0.0.1**:

- Games Programming: http://127.0.0.1:4173/
- Web Development: http://127.0.0.1:4173/web
- Demos: http://127.0.0.1:4173/web/demos
- Web project examples: http://127.0.0.1:4173/web/projects
- Enquiries: http://127.0.0.1:4173/web/contact

Open a browser on the **same PC**. Stop hosting with Ctrl+C in the terminal.

**For an existing working copy:** Use `git fetch origin`, check for local changes with `git status`, then use `git worktree add ..\dylan-portfolio-preview origin/feature/toolkit-led-portfolio-upgrade` from your existing repository. This creates an isolated folder without touching your current branch. Run the PowerShell script there. Never force-switch away from uncommitted work.

## Faster iterative testing

After the first install, run a hot-reloading developer server:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\preview-local.ps1 -Mode dev -Port 5173 -SkipInstall
```

Open http://127.0.0.1:5173/web. The production-like preview mode is recommended for final acceptance. Both modes remain local only.

## What to check yourself

1. **Desktop, tablet, phone:** Games and Web homepages, header/menu, pricing grids, portfolio cards and captions at widths around 320, 375, 768 and 1440px.
2. **Keyboard:** Press Tab immediately after opening a page. The "Skip to content" link should appear; press Enter. Check menus and visibly outlined links without a mouse.
3. **Demonstrations:** Visit /web/demos and open a responsive preview. Select Phone (390), Tablet (768), Desktop (1024). On narrow screens scroll **inside the preview**, not the whole page. Confirm the demonstrations are labelled fictional.
4. **Customer enquiry:** Visit /web/contact?service=starter. Confirm the correct package is selected. With fictional details, prepare the email and review it, **but do not send a test message to the real business inbox** unless you deliberately choose to do so. No hosted delivery is claimed.
5. **Case studies:** Check the two real portfolio website projects and their six actual screenshots. Their source-code links must remain hidden.
6. **Games portfolio:** All eleven game project routes and existing real media remain available. No price, business-policy or game-record changes have been made.
7. **Browser tools:** DevTools → Console and Network: no errors or failed first-party resources, no horizontal page overflow. Compare against the live site and the PR preview.

## Technical QA

GitHub Actions runs a branch-only QA workflow with:
- Locked install and existing route/content contract checks
- TypeScript production build
- Chromium at 320, 375, 768 and 1440 pixels across both portfolio sections
- axe accessibility scans and checks for serious/critical WCAG-tagged findings
- Demo iframe viewport, keyboard skip link and offline enquiry checks

GitHub Actions is a test result, not proof of full WCAG compliance. Manual screen-reader review and Netlify production-header verification remain separate acceptance checks.

Optional local browser QA requires Playwright and axe in your test copy:

```powershell
npm.cmd install --no-save --package-lock=false playwright@1.65.2 @axe-core/playwright@4.14.1
npx.cmd playwright install chromium
```

In one terminal run the preview script with `-SkipInstall`; in a **second terminal** from the same folder run:

```powershell
node scripts/qa-portfolio.mjs
```

Note that a later `npm ci` removes the temporarily installed QA packages. The browser tools are not production runtime dependencies.

## Important limitations

- The local preview never publishes a site to the internet; it binds to **127.0.0.1** only. Do not open a router port or use a public tunnel without reviewing the security implications.
- The branch Netlify preview is a **public review URL**, not the password-protected customer-preview infrastructure described in the Business Hub. Do not place client information or secrets in it.
- GitHub repository visibility is currently public. Hiding GitHub links on the web portfolio does not make its repository private.
- The private DFW toolkit remains separate and its incomplete booking, email, consent and customer-preview modules are not activated.
- No `main` merge or production deployment is part of this task. Approval is required after preview review.
