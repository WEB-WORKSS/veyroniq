# Pre-deployment checklist

## Every deploy
- [ ] `npm run build` succeeds and prints `prerendered` for `/`, `/product`, `/how-it-works`, `/solutions`, `/technology`, `/security`, `/pricing`, `/about`, `/contact`, `/privacy`, `/terms`
- [ ] `npm run preview` → every page above, `/demo` and a 404 load; nav, footer and CTA links resolve
- [ ] `/demo`: changing a record updates the overview; changes survive a refresh; Settings → Reset restores the sample
- [ ] Contact form: empty submit shows every error; a valid submit opens a pre-filled email (or POSTs to `VITE_LEAD_ENDPOINT` if set)
- [ ] No secrets in `VITE_*` variables

## Before taking payments or opening accounts
- [ ] Confirm pricing, entitlements and billing terms
- [ ] Build sign-in (Amazon Cognito) and the workspace API before storing real customer data
- [ ] Legal review of Privacy Policy and Terms (governing law, legal entity, hosting region)
