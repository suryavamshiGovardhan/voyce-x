# I Full first-visit website audit

## What I’ll do

- Inventory every declared route and public navigation destination, then check page loads, headings, broken internal links, console errors, and mobile overflow.
- Walk the first-time path without an existing session: homepage, start-here, stories/resources, sign-up, sign-in, password recovery, and public pages that normally ask for an account.
- Exercise safe visible controls and record each route/control that fails. Avoid sending real messages, deleting data, or creating an unapproved permanent account.
- Fix confirmed defects without removing pages or content, then repeat the affected checks at desktop and 390px mobile widths.
- Report findings and clearly identify checks that require a signed-in account.

## Limitation found

The app uses a user-managed Supabase backend; Lovable cannot mint the temporary first-time-user session. I’ll test signed-out flows and mark session-only actions unverified rather than use anyone’s credentials or create a permanent account.

## Technical details

- Use the routes declared in `src/App.tsx` plus routes discovered from in-site links and the sitemap.
- Use browser-based smoke checks and safe, non-destructive interaction testing; do not submit forms that send or persist personal data.
- Also do one thing that law you personally like think like you are visiting this website for the first time and just think like a normal user like user from Hyderabad his who doesn't help me or knowledge and one more user who is from Delhi is from USA Europe behaviour I want to understand think like this someone have report this website and their weaving this website so we have to catch their attention so just tell me what will act and where we lack when they user comes and views website