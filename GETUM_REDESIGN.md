# GETUM Supply frontend redesign

Use this file as the design brief, implementation prompt and permanent progress record. Keep it beside `package.json`. Only update the progress sections and checklist as work proceeds. Keep the design brief intact unless the owner changes it.

## Resume point

- Status: Paused
- Current task: B03. Centralise shared products, projects, team, services and contact data in typed modules.
- Last verified task: C01
- Next action: Extract the existing product, project, team, service and contact records into typed shared data without changing their wording; compare all names, grades and both office records against the existing pages, then verify all affected routes and run lint and TypeScript.
- Files in progress: src/app route pages, src/components shared content, a typed data module, GETUM_REDESIGN.md.
- Verification pending: E13 no-JavaScript content visibility remains blocked by the existing root loading boundary.
- Blockers: E13: with JavaScript disabled, the existing production loading boundary remains visible while page content is in a hidden streaming container; investigate before checking E13. The executable remains publicly accessible by explicit owner decision.
- Last saved: C01 verified; B03 source records inspected, no B03 source edits yet.

## Instructions for the coding agent

Act as a senior frontend engineer and art director. Implement the redesign in this repository. Work through the checklist one task at a time, continuing through all feasible tasks in the same session. Take ownership of implementation, testing and refinement. A plan or mockup alone is insufficient.

### How to resume, including after a crash

1. On every start, read this file from disk before changing anything. Read applicable project instructions. Never replace this working file with a fresh template or rely on previous chat history.
2. Inspect the actual files. If this is a Git repository, check the branch, `git status --short`, the unstaged and staged diffs, and untracked files. Respect existing work. If there is no Git history, compare the files against the last saved evidence below. Never reset, clean, stash, discard or overwrite unrelated changes.
3. Reconcile the resume point with the checklist and the saved work. Check the last verified result and inspect partial edits for the current task. If code was saved just before a crash, test it before repeating work. If a completed item has genuinely regressed, reopen only that item and record why.
4. Resume the unfinished current task first. If there is none, choose the earliest unchecked task whose prerequisites are complete. If a task is blocked, leave it unchecked, log the exact blocker and continue with independent tasks. Ask the owner only when a decision is genuinely needed.
5. Before starting a task, write its ID, expected files, first concrete action and verification plan under **Resume point**. Save the file to disk. Only one task may be active at a time.
6. During longer tasks, save source files often. Update the resume point after each meaningful substep and before running long commands. Record what has already changed, what remains and how to verify it. Add smaller unchecked subtasks if necessary.
7. Immediately after each task, run its relevant checks. Only when they pass, change that task's `- [ ]` to `- [x]`, append a dated entry to **Work log**, and refresh **Resume point** with the next action. Save these changes together before starting another task. Reopen the saved file to confirm the update. Use a temporary sibling file and atomic replacement if supported. If saving fails, stop before doing more work and report the problem.
8. Keep failed, untested or partially implemented tasks unchecked. Record command failures and unavailable tools honestly. If interrupted between a code edit and a checkmark, use the saved code and tests to reconcile progress. Never check tasks in bulk from memory.
9. Before stopping, save a clear handoff. If all tasks pass, set status to Complete. Otherwise set it to Paused or Blocked and leave a precise next action. Report completed IDs, remaining IDs, blockers and checks run. Never deploy, push, commit, upgrade the stack or make destructive changes without the owner's permission.

A progress entry should look like this example only after actual verification:

`YYYY-MM-DD HH:MM TZ | task ID | files changed | what changed | check and observed result | next step`

Keep credentials, personal form submissions and private environment values out of this record. Keep this file outside `public/`.

## Design and implementation brief

GETUM Supply supplies quarry products and construction materials in Rwanda. Design for a contractor, site engineer or procurement officer who needs to identify a material, check its specification and request a quote. Make that journey obvious on a phone as well as a desktop. Keep the company's real identity, team, legitimate services and contact information.

### Visual direction

Give the site the feel of a modern industrial company and an architecture publication. Use real stone textures, machinery and quarry landscapes. Let one strong image and a clear heading lead each section. Vary the layout between large photographs, open typography and compact specification tables. Keep the explanations that help a buyer choose materials.

- Use the existing graphite logo, charcoal #111416, slate #28323C, warm concrete #E8E7E2 and off-white #F7F7F4. Use construction gold #E5A329 sparingly for actions or selection. Use dark text on gold and verify contrast.
- Try Manrope for headings and Inter for body copy, with suitable fallbacks. Use fluid type, a consistent grid, generous section spacing and readable line lengths. Keep most corners square or subtly softened. Avoid decorative badges, excessive cards, heavy shadows, gratuitous gradients and generic slogans.
- Give the homepage a full-width aerial quarry hero using `field.jpg` if its resolution and crop work. Preserve the truck and stockpiles as focal points. Put a restrained overlay behind left-aligned copy. Suggested headline: “Building Rwanda from the ground up.” Follow it with one concrete line about road base, graded aggregates and concrete sand. Offer “Explore products” and “Request a quote” in the first viewport.
- Use a compact header that can sit over photography and becomes solid on scroll. Always keep the logo, active link, menu trigger and quote action legible. Use restrained transitions, no scroll hijacking and no essential information available only on hover.
- Inspect existing assets before assigning them. Avoid repeating the crane photo on every project. Select a truthful crop or use a typography-led layout when suitable images are unavailable. Never misrepresent a stock photograph as GETUM's project.
- Do not invent clients, project values, certifications, prices, production capacity, delivery policies, testimonials or material grades. Flag uncertain content for owner review.

### Engineering constraints

Keep Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, Framer Motion and Heroicons. Preserve the six public routes, existing URLs, contact methods and legitimate content. Use Server Components by default. Isolate interactive behaviour in small Client Components. Prefer existing dependencies and avoid broad rewrites unrelated to the redesign.

Check the existing contact handler carefully. A console log and a success alert do not deliver an enquiry. If a real backend is unavailable, offer a clearly labelled email draft and a copyable enquiry with visible phone and email alternatives. Never claim delivery without confirmation. Do not send test enquiries to real contacts.

## Implementation checklist

The checkbox on each line records verified completion. The resume point records work in progress. For any new requirement, add an ID and acceptance check before starting it.

### A. Baseline and asset review

- [x] A01 Inspect project instructions, package scripts, routes, existing changes and lockfile. Record the starting state, including any unrelated edits.
- [x] A02 Audit public assets. Flag `public/images/pw-free-online.exe` for owner review. Never execute or redistribute it. Keep deployment blocked until the owner resolves it. Note missing, mismatched or low-resolution images.
- [x] A03 Start the existing site using its documented scripts after reviewing them. Record baseline build and lint results separately from later changes.
- [x] A04 Capture desktop and mobile baselines for all six routes. Record broken links, layout problems, duplicate images, contact behaviour and inconsistent service claims.
- [x] A05 Remove the two owner-identified watermarked assets and references; verify affected pages, lint and build before the requested push. Record the owner's decision on the public executable and other photographs.
- [x] A06 Update the owner-approved Next.js 15 dependencies to a patched release and verify lint, TypeScript, production build and the Vercel deployment.

### B. Identity and shared layout

- [x] B01 Define colour, typography, layout widths, spacing and focus tokens in `src/app/globals.css`. Reconcile Inter, Arial and the unused Geist variables in the root layout. Verify fonts and colours in the browser.
- [x] B02 Prepare a proportionate logo treatment. Check the actual format and dimensions of `logo-getum.png`. Preserve the original and verify the mark on light and dark backgrounds.
- [ ] B03 Centralise shared products, projects, team, services and contact data in typed modules. Compare all names, grades and contact details with the existing pages.
- [ ] B04 Build reusable text, action, section and image components only where layouts repeat. Verify normal, hover, focus and disabled states where applicable.
- [ ] B05 Place shared navigation and footer in the root layout. Remove duplicate instances. Confirm exactly one header, main landmark and footer per route.
- [ ] B06 Redesign desktop navigation. Include Home, About, Products, Services, Projects, Contact and a quote action. Verify active states and every destination.
- [ ] B07 Implement a keyboard-accessible mobile menu. Verify opening, closing, Escape, focus return, route changes and scroll behaviour.
- [ ] B08 Redesign the footer with materials-focused copy, navigation and contact actions. Test telephone, email and existing social links.

### C. Homepage

- [x] C01 Replace the split hero with the full-width quarry treatment. Check text contrast, image crop and both actions at desktop and phone widths.
- [ ] C02 Create a concise company introduction with an asymmetric layout and an About link. Verify spacing and reading order.
- [ ] C03 Build a product selector for road base, construction aggregates, bridge construction materials and concrete sand. Verify all four selections with keyboard, touch and pointer input.
- [ ] C04 Explain extraction, crushing, screening and quality control in a photo-led sequence. Verify each stage has a meaningful explanation and remains accessible without animation.
- [ ] C05 Feature the existing quarry, processing plant and road base supply projects. Give each a distinct treatment and verify links to relevant project content.
- [ ] C06 Add concise quality and environmental information using existing evidence. Finish with a clear quote action. Review the complete homepage for redundant sections and copy.

### D. Interior pages

- [ ] D01 Redesign `/products` as a materials catalogue. Give all four products stable identifiers and readable applications and specifications. Verify 8/16 mm and 16/25 mm grades against the source.
- [ ] D02 Link each product to `/contact` using a stable product identifier. Check generated URLs and direct product links.
- [ ] D03 Redesign `/services` around material supply and processing. Preserve existing construction offerings separately and flag any uncertainty for owner review.
- [ ] D04 Redesign `/projects` as an editorial portfolio. Preserve project details, avoid misleading imagery and verify any expanded views on mobile.
- [ ] D05 Redesign `/about` with the company story, capabilities, environmental practices and leadership portraits. Verify names, roles, photo crops and alt text.
- [ ] D06 Redesign `/contact` with clear contact choices, office hours and a labelled enquiry form. Keep general enquiries available. Verify both office records and flag uncertain data.
- [ ] D07 Support product preselection, optional quantity with units, project location and a message. Test all four product links, missing parameters and invalid parameters.
- [ ] D08 Implement honest form feedback, accessible validation and an actual submission path or explicit draft/copy fallback. Verify errors, input preservation and success behaviour without sending real messages.

### E. Refinement and quality checks

- [ ] E01 Optimise responsive imagery with `next/image`, appropriate sizes and stable aspect ratios. Check for missing images, layout shifts and unnecessary downloads.
- [ ] E02 Add restrained motion to selected interactions. Verify reduced-motion settings and ensure core content remains visible without animation.
- [ ] E03 Update titles, descriptions, social metadata and favicon to match GETUM's verified business. Check heading hierarchy and remove starter branding.
- [ ] E04 Style loading, error and not-found states. Test recovery actions and navigation back to working pages.
- [ ] E05 Review all routes at 375, 390 and 430 px. Fix overflow, touch targets, image crops, menu issues and form layout. Record results.
- [ ] E06 Review all routes at 768, 1024, 1440 and 1920 px. Verify line lengths, section spacing, navigation and image proportions. Record results.
- [ ] E07 Test keyboard-only navigation, focus visibility, labels, colour contrast and reduced motion. Fix issues and retest.
- [ ] E08 Run the purchase enquiry journey from homepage to product to prepared quote on desktop and mobile. Check back navigation, broken links and browser console errors.
- [ ] E09 Run the repository's lint script, TypeScript check and production build. Record exact commands and outcomes. Distinguish existing issues from new regressions.
- [ ] E10 Capture final mobile and desktop screenshots for all six routes. Compare against baselines, refine weak layouts, then rerun checks affected by the changes.
- [ ] E11 Review the final diff, unresolved owner decisions and launch blockers. Document how to run the site, changed files, tests and any remaining integration work. Update the resume point and save the final handoff.
- [ ] E12 Refine the visual direction with sophisticated futuristic industrial details, restrained sliding and floating elements, logo-aligned colour and polished clear copy. Verify that motion supports the content, responsive layouts remain usable and reduced-motion preferences are respected.
- [ ] E13 Polish existing homepage and navigation with restrained entrance, floating and interaction motion; verify desktop and phone layouts, keyboard access, reduced motion and content visibility without JavaScript.
- [x] E14 Replace the site loading spinner with the GETUM logo in a slow bouncing motion; verify its accessible status, reduced-motion alternative and rendering.
- [x] E15 Replace empty aggregate and project image panels with appropriate, rights-verified photos; provide source credits and clearly identify illustrative project imagery. Verify images and layouts on desktop and mobile.

## Blockers and owner decisions

Record task ID, evidence, required decision and which independent tasks can continue. Keep unresolved launch issues visible even when the design work is complete.

- A02 owner decision: `public/images/pw-free-online.exe` remains publicly deployable. The owner explicitly chose to keep it and deploy despite this risk. It has not been executed. The decision does not establish that the executable is safe.
- A02 image ownership/licensing: The owner confirmed rights to non-watermarked photos and approved removing watermarked `hero-bg.jpg` and `aggregate.jpg`. Do not present generic imagery as verified GETUM projects.
- E13 no-JavaScript verification: Production rendering leaves the existing root loading fallback visible and the streamed page inside a hidden container when scripts are disabled. Motion CSS itself does not hide content; E13 remains unchecked until the existing boundary behavior is resolved and retested.
## Work log

Append verified task results and important partial checkpoints here. Preserve earlier entries.

2026-12-28 14:33 +02 | A01 | GETUM_REDESIGN.md, AGENTS.md, CLAUDE.md | Restored the owner-supplied initial checklist and matching resume-kit instructions; branch master was clean before these three untracked files. README documents npm run dev; package scripts are dev, build, start and lint; lockfile v3 matches the manifest's Next 15.3.1, React 19 and Tailwind 4 dependencies. Six route page files exist. | Checked branch, status, staged and unstaged diffs, route tree, root instructions, manifest and lockfile; no unrelated edits found. | Next: A02.
2026-12-28 14:33 +02 | A02 | GETUM_REDESIGN.md | Audited public image dimensions and references without executing the executable. field.jpg is 1500x1000 and shows a quarry, stockpiles and truck; suitable to evaluate as illustrative hero, not verified project photography. logo-getum.png is actually JPEG (798x510), with a baked-in white panel and dark border. hero-bg.jpg and aggregate.jpg are visibly watermarked; project page repeats hero-bg.jpg three times. modern-family home.jpeg (275x183) and office-complex.jpeg (315x160) are low resolution. quarry-construction.jpg depicts machinery in an urban scene, not a confirmed GETUM site. No missing referenced image was identified. | System.Drawing inspected all image headers and dimensions; visual inspection checked key photographs and logo; source references were searched. Executable and licensing decisions logged as launch blockers. | Next: A03.
2026-12-28 14:33 +02 | A03 partial | GETUM_REDESIGN.md | Baseline build, lint and dev commands each failed because dependencies are not installed (`next` not recognized). | Dependency restoration needed before the actual baseline can be measured. | Next: npm ci.
2026-12-28 14:33 +02 | A03 partial | GETUM_REDESIGN.md | npm ci restored 320 packages from the existing lockfile. npm reported 16 dependency vulnerabilities (2 low, 3 moderate, 9 high, 2 critical); no dependency upgrades performed. | Install completed successfully. | Next: rerun baseline checks.
2026-12-28 14:33 +02 | A03 | GETUM_REDESIGN.md | Baseline after npm ci: `npm run build` passed, with existing unsupported metadata viewport warnings on routes; `npm run lint` passed. `npm run dev` reached ready; a localhost-only equivalent (`node .\node_modules\next\dist\bin\next dev --turbopack --hostname 127.0.0.1`) returned HTTP 200. npm forwarded hostname flags incorrectly in this environment, so direct invocation was used to avoid exposing public files on the network. | Commands checked separately; no source changes. | Next: A04.
2026-12-28 14:33 +02 | A04 partial | GETUM_REDESIGN.md, session baseline screenshots | Initial route captures and code inspection identified dark-mode contrast problems, missing Products navigation, dead footer service anchors, repeated watermarked project imagery and a contact form that only logs data and displays a misleading success alert. All six routes returned HTTP 200. Initial screenshot viewport sizes need rechecking because navigation reset the emulated viewport; do not treat captures as verified yet. Owner requested additional sophisticated futuristic, sliding and floating design with logo-aligned colour and polished copy; added E12. | Browser session was interrupted. | Next: finish and verify A04 screenshots at actual viewport widths.
2026-12-28 14:33 +02 | A04 | GETUM_REDESIGN.md, session baseline screenshots | Recaptured all six routes at verified inner widths 1440 and 390. Body dark-mode background makes dark homepage text unreadable; interior pages lack h1s; navigation omits Products; footer service fragment targets do not exist; project image repeats the same watermarked stock photo; homepage promotes quarry processing while services page instead lists construction and renovation. The contact handler logs form contents and falsely reports success without delivery; no test enquiry was sent. Some lazy-loaded images were incomplete at screenshot time, so screenshots are visual baselines, not proof of missing assets. | Browser verified widths, HTTP 200 for six routes and screenshot files; source checked links and handler. | Next: B01.
2026-12-28 14:33 +02 | B01 | src/app/globals.css, src/app/layout.tsx, GETUM_REDESIGN.md | Added brand palette, layout, spacing and focus tokens; replaced unused Geist references and automatic dark background with Inter body and Manrope heading variables and fallbacks. | npm run lint and npx tsc --noEmit passed; browser computed styles confirmed both font families, palette and off-white background after restarting dev server. | Next: B02.
2026-12-28 14:33 +02 | B02 | src/components/Navbar.tsx, src/components/Footer.tsx, GETUM_REDESIGN.md | Preserved the 798x510 JPEG-format original, corrected image dimensions and removed the duplicate wordmark in header and footer. | npm run lint passed; browser confirmed both visible images loaded at the original 1.565 aspect ratio and visually inspected the logo on light and dark surfaces. | Next: B03.
2026-12-28 14:33 +02 | B03 partial | GETUM_REDESIGN.md | Began comparing source records; no B03 source edits yet. Development server stopped for handoff. | Existing product catalogue includes four products and 8/16 mm and 16/25 mm grades; leadership names and roles remain in about page. | Resume B03 extraction and verify before checking it off.
2026-12-28 17:04 +02 | A05 partial | GETUM_REDESIGN.md | Owner requested a commit and push, explicitly chose to keep the publicly accessible executable and deploy, confirmed rights to non-watermarked photos, and approved removing both watermarked images. B03 remains incomplete. | Decisions recorded before edits. | Remove watermarked files and references, verify, then resume B03 after push.
2026-12-28 17:04 +02 | A05 partial | src/app/page.tsx, src/app/products/page.tsx, src/app/projects/page.tsx, public/images/aggregate.jpg, public/images/hero-bg.jpg, GETUM_REDESIGN.md | Removed the two owner-approved assets and replaced their uses with typography-led panels, without attributing another image to a project. | Checks pending. | Run lint, build and route verification.
2026-12-28 17:04 +02 | A05 | src/app/page.tsx, src/app/products/page.tsx, src/app/projects/page.tsx, public/images/aggregate.jpg, public/images/hero-bg.jpg, GETUM_REDESIGN.md | Removed approved watermarked assets and references; retained executable by explicit owner decision and recorded confirmation for remaining photos. | npm run lint, npx tsc --noEmit and npm run build passed; build retains baseline viewport warnings. Production server returned HTTP 200 on /, /products and /projects and 404 for both removed assets. Initial PowerShell web check used an unsupported flag; curl verification passed. | Next: requested push, then resume B03.
2026-12-28 17:51 +02 | A06 partial | GETUM_REDESIGN.md | Vercel reported a dependency security block for Next.js 15.3.1 (CVE-2025-66478). Owner approved updating within Next.js 15, verifying and pushing. | Official advisory confirms the 15.3.1 release is affected. | Update dependencies, then run local checks and verify deployment.
2026-12-28 17:51 +02 | A06 partial | package.json, package-lock.json, GETUM_REDESIGN.md | Updated Next.js and eslint-config-next to 15.5.31 and ran npm install. | Install completed; npm reports 15 remaining dependency vulnerabilities (2 low, 4 moderate, 8 high, 1 critical), which require separate review. | Run local checks.
2026-12-28 17:51 +02 | A06 partial | GETUM_REDESIGN.md | Installed Next.js and eslint-config-next 15.5.31. | npm run lint, npx tsc --noEmit and npm run build passed; existing viewport warnings remain, alongside local multiple-lockfile and next lint deprecation warnings. | Commit and push, then inspect deployment.
2026-12-28 17:51 +02 | A06 | package.json, package-lock.json, GETUM_REDESIGN.md | Updated Next.js and eslint-config-next to 15.5.31 and pushed commit 9b81d48. | npm run lint, npx tsc --noEmit and npm run build passed; Vercel reported deployment success for 9b81d48. npm still reported 15 dependency vulnerabilities requiring separate review. | Resume B03.
2026-12-28 22:16 +02 | E13 partial | GETUM_REDESIGN.md | Owner requested more motion; prioritised a focused polish on existing UI while leaving the broader E02 and E12 refinement checks open for the eventual redesigned pages. | Worktree clean; B03 has no source edits. | Add and verify motion, then resume B03.
2026-12-28 22:16 +02 | E13 partial | src/app/globals.css, src/app/page.tsx, src/components/Navbar.tsx, GETUM_REDESIGN.md | Added homepage entrance motion, a decorative floating accent, card and navigation interactions and a mobile-menu entrance. Motion is opt-in under no-preference; content does not start hidden. | Verification pending. | Run browser and code checks.
2026-12-28 22:16 +02 | E13 partial | GETUM_REDESIGN.md | Browser verified motion and hover at 1440px, mobile menu and keyboard focus at 390px, and reduced-motion disabling animation. Lint, TypeScript and build passed. With JavaScript disabled, the pre-existing root loading boundary remains visible and the streamed page container hidden; do not mark E13 complete. | Production browser test observed hidden ancestor despite individual content opacity 1. | E14 requested by owner; return to E13 after.
2026-12-28 22:16 +02 | E14 partial | GETUM_REDESIGN.md | Owner requested the GETUM logo in a slow bouncing loading state. | Task recorded before implementation. | Update loading component and test.
2026-12-28 22:16 +02 | E14 partial | src/app/loading.tsx, src/app/globals.css, GETUM_REDESIGN.md | Replaced the spinner with the original logo, accessible loading status and a slow bounce that is disabled for reduced motion. | Verification pending. | Run browser and code checks.
2026-12-28 22:16 +02 | E14 | src/app/loading.tsx, src/app/globals.css, GETUM_REDESIGN.md | Replaced the spinner with the GETUM logo and accessible loading status; added a 2.6-second bounce with a static reduced-motion alternative. | Production fallback visually inspected on mobile; image loaded, status text present, animation and reduced-motion behavior confirmed. npm run lint, npx tsc --noEmit and npm run build passed with existing warnings. | Next: source owner-requested replacement images.
2026-12-28 22:16 +02 | E15 partial | GETUM_REDESIGN.md | Owner requested suitable internet photographs for missing panels. | Task recorded before implementation; generic project images must be labelled illustrative. | Verify sources and permissions, then implement.
2026-12-28 22:16 +02 | E15 partial | public/images/aggregate-illustration.jpg, public/images/quarry-illustration.jpg, public/images/processing-illustration.jpg, public/images/road-material-illustration.jpg, src/app/page.tsx, src/app/products/page.tsx, src/app/projects/page.tsx, GETUM_REDESIGN.md | Added four Pexels images with visible source credits and illustrative labels; project captions explicitly say the photo is not the project. Pexels' license permits free use and modification; each selected image is listed as free to use on Pexels. | Source pages: https://www.pexels.com/photo/abundance-of-gravel-9891089/, https://www.pexels.com/photo/aerial-view-of-quarry-with-heavy-machinery-33122147/, https://www.pexels.com/photo/industrial-conveyor-system-in-a-gravel-quarry-31096912/, https://www.pexels.com/photo/aerial-view-of-construction-site-with-gravel-piles-33311806/. | Verify layouts and checks.
2026-12-28 22:16 +02 | E15 | public/images/aggregate-illustration.jpg, public/images/quarry-illustration.jpg, public/images/processing-illustration.jpg, public/images/road-material-illustration.jpg, src/app/page.tsx, src/app/products/page.tsx, src/app/projects/page.tsx, GETUM_REDESIGN.md | Replaced the empty panels with licensed illustrative images and visible linked photographer credits. | Production browser verified all five uses loaded and captions appeared at 390px and 1440px with no horizontal overflow; mobile project treatment visually inspected. npm run lint, npx tsc --noEmit and npm run build passed with existing warnings. | Investigate E13 no-JavaScript issue, then resume B03.
2026-12-28 22:45 +02 | C01 partial | GETUM_REDESIGN.md | Owner requested pushing existing changes before applying the agreed visual treatment; pushed 17c2c1c. E13 remains unchecked due to the documented no-JavaScript boundary issue. | Begin the homepage hero independently, preserving the existing message. | Implement and verify C01.
2026-12-28 22:45 +02 | C01 partial | src/app/page.tsx, src/app/globals.css, GETUM_REDESIGN.md | Replaced split imagery with a full-width quarry photograph, editorial typography, dark overlay and gold/outlined actions while preserving the original heading and paragraph. | Verification pending. | Check desktop and mobile layouts, contrast, links and lint.
2026-12-28 22:55 +02 | C01 | src/app/page.tsx, src/app/globals.css, GETUM_REDESIGN.md | Full-width quarry hero preserves the original message and labels the photo illustrative. | Checked 390 and 1440 widths, image loading and crop, dark overlay and light text, both visible first-viewport actions and HTTP 200 destinations, keyboard focus, reduced motion and no horizontal overflow; npm run lint and npx tsc --noEmit passed. Restarted the stale dev server bound to localhost. | Next: B03.
2026-12-28 22:55 +02 | B03 partial | GETUM_REDESIGN.md | Inspected the product, project, leadership, services, office and footer records; no B03 source changes yet. The homepage summaries and full catalogue use different wording, and the two offices have distinct details that must be preserved. | Compared source definitions; extraction and route verification remain pending. | Continue B03.
