# Humanitarians AI: static site migration

The goal is to serve public information without waking Neon for a visitor. Keep
the existing Vercel project and domains for the first release. Do not turn on
a full Next.js static export until the remaining backend features have been
separated or explicitly retired.

## What already works without the database

- The homepage and the video article, playlist, and search pages use files from
  `data/youtube/` and `content/videos/`. The homepage and the Videos page show
  the latest public uploads from that catalog. The video browser runs in the
  visitor's browser. The player still loads from YouTube when a visitor opens it.
- The Videos landing page is the exception: its Featured collection also
  queries Neon. The public videos API is a separate read path.
- The sitemap is prebuilt, but it still reads Neon during the build.
- The main public Fellows program guide is separate from the retired ledger.

## Release order

1. **Finish the video section.** Take a read-only export of public featured
   videos, tags, and pin order into a reviewed file. Build `/videos` from that
   file. Keep `/api/videos` on the same file until usage confirms that it can
   be retired. Add a maintainer-run sync of the official YouTube uploads catalog
   after publication, with a reviewable diff. Publish only videos that are
   public, processed, and not future-dated; keep the previous catalog if the
   refresh fails. Backfill series and captions from their sources, not from
   inferred titles or generated transcripts.
2. **Prerender public pages that already use repository files.** Remove
   unnecessary request-time rendering from the public Fellows guide and the
   file-backed Books, Dev, Reports, Talks, and AI+1 pages. Enumerate the existing
   slug and catch-all paths so old URLs keep working. Keep their redirects,
   canonical URLs, analytics and Ad Grants tracking.
3. **Move public editorial content to reviewed snapshots.** Export only the
   fields already intended for public display from Blog, Substack, Tools and
   AI+1 Tools. Preserve public URLs and timestamps, cards, legacy embeds, and
   published-only rules. Build the sitemap and public feeds from those same
   files. Use a deliberate publish workflow: save or edit the source, approve
   the public snapshot, and deploy it. A Vercel preview must not connect to
   production Neon. Use checked snapshots or isolated synthetic fixtures.
4. **Handle people and records separately.** Build `/people` from approved
   directory fields. Audit `/fellows/[slug]` before exporting anything: private
   contact details, sign-in-dependent panels, unreviewed reports, and internal
   identifiers must not enter the build or a public JSON file. Keep authorized
   views server-side until their replacement is agreed.
5. **Remove the retired ledger from the live site after archival.** Inventory
   `/ledger`, `/api/ledger/*`, dashboard links, and callers. Make a restricted
   backup of ledger records and required references; test restoration. Replace
   the old page with a noindex retirement notice and return a documented
   retired response from its APIs. Remove stale navigation. Retiring the
   ledger does not retire the whole Fellows system. Check sign-in/reset,
   reports, video submissions, Blob assets, administration, developer access,
   and scheduled publishing separately before touching shared tables or Neon.
   No backfill, record deletion, database removal, or billing change is part
   of the video release.

## Release checks

- Verify the preview builds with no production database credentials. Check
  that public page and feed routes are prerendered or explicitly DB-free.
- Compare preview and production for the homepage, video detail, playlist,
  search, blog, newsletter, sitemap, a legacy redirect, and a missing slug.
  Check mobile layouts and old bookmarked URLs. Ensure public output contains
  no draft or permission-protected records.
- Verify any retained account, upload, admin and publishing flows in isolated
  staging before removing runtime dependencies. Keep the previous deployment
  available for rollback.
- Compare seven complete, comparable days before and after release of
  Neon compute and Vercel Function usage. Annotate builds, publishing jobs and
  admin use. Confirm database ownership/usage before considering a downgrade
  or shutdown. Static public traffic does not, by itself, eliminate the bill.

References: [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports),
[YouTube Data API](https://developers.google.com/youtube/v3/docs),
[Neon consumption metrics](https://neon.com/docs/guides/consumption-metrics).
