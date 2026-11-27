# Wilson Ezebuiro — Professional Portfolio

Next.js 16 / React 19 / TypeScript portfolio focused on software development, backend engineering, enterprise applications and cloud-native technologies.

## Local development

Use a Node.js version compatible with the existing Next.js 14 dependency (Node 20 recommended for this baseline).

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Verify with `npm run lint`, `npx tsc --noEmit` and `npm run build`.

## Personalization and deployment

- Update professional content and links in `data/brand.ts`.
- Review all skills and project descriptions before publishing; the projects are portfolio work, not claims of commercial deployment.
- Set `NEXT_PUBLIC_SITE_URL` to the actual HTTPS portfolio origin in the deployment environment to enable canonical and Open Graph URLs.
- Next.js generates social preview images from `app/opengraph-image.tsx` and `app/twitter-image.tsx`.
- The original template components and data are retained but the home page no longer renders repeated testimonials or unattributed employment claims. Verify those details before reintroducing them.
- Review dependency security updates separately; this branding change intentionally does not change the lockfile.

## Verification

Check the desktop and mobile layouts, keyboard navigation, skip link, project links, LinkedIn link, favicon, and generated social images. Verify metadata and canonical URL in the deployed HTML.
