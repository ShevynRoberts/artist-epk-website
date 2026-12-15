# Shevyn Roberts — approved production release

This package is an update to the existing Next.js repository. Keep the same Vercel project and domain. The root URL is internally rewritten to `public/artist-home.html`, which is byte-identical to the approved teal/pink production HTML. The original React source remains in place for future development; it is not the active homepage. Edit `public/artist-home.html` for changes to the current live experience. Assets are in `public/`; the supplied EPK is unchanged. No Netlify migration is required. `app/robots.ts` and `app/sitemap.ts` retain existing SEO endpoints. Remote font fetching was removed from the retained React layout to avoid an unnecessary build dependency.

1. Clone the existing repository. Confirm Vercel's production branch (normally main).
2. Create a release branch. Copy this archive's contents into the clone root, replacing matching files; keep the .git folder. Review git diff. Do not force-push.
3. Run npm ci, npm run build and npm start locally if available. Commit and push the release branch. Verify the Vercel preview deployment, including root homepage, six gallery photos, the PDF download, direct and form email, and media links.
4. Merge the pull request into the configured production branch. Confirm the Vercel production deployment reports Ready and check the existing domain. Keep the previous deployment available for rollback.

Validation here: approved HTML and media compared byte-for-byte, local referenced assets exist, ZIP integrity and JavaScript syntax checked. Next.js build could not run because npm registry access is unavailable in this environment. Verify actual Vercel routing and build before merging. Music/video playback and actual email delivery require live checks. The contact form opens an email draft rather than sending server-side mail.
