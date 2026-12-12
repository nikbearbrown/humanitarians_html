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
- The Videos landing page prerenders the published Featured snapshot in
  `data/youtube/featured.json`. It does not connect to Neon at build time or
  when visitors browse, search, or filter. The compatibility endpoint
  `/api/videos` reads the same file and applies query parameters in memory.
- The sitemap is prebuilt, but it still reads Neon during the build.
- The main public Fellows program guide is separate from the retired ledger.

## Release order

1. **Video listing cutover.** The public video catalog and the Featured
   collection are now file-backed. Keep `/api/videos` for existing callers.
   Maintain the two inputs separately; see the publishing workflow below.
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

## Updating the video section

**New YouTube uploads:** Pass a reviewed YouTube Data API `videos.list` export to
`scripts/youtube/import-public-uploads.py` (see its `--help`). It imports only
new, processed, public uploads that have already been published. Existing
article files, video IDs and slugs do not change. If no new uploads qualify,
do not deploy anything. Preserve the existing calendar dates, playlists, and
caption provenance.

**Featured changes:** Admin edits stay in Neon as an editorial source. They
become visible in Featured only after the next reviewed snapshot deployment.
From an authorized, production-linked checkout, use a read-only connection to
capture only the seven public fields, excluding unpublished rows:

```sh
node scripts/youtube/snapshot-featured.mjs /path/to/new-featured.json
```

Review the file against the previous snapshot (pins, tags, counts, removals)
before replacing `data/youtube/featured.json`. Never attach a production DB to
a preview or publish DB credentials. Public builds use the committed snapshot,
not a live DB export. Capturing Featured is unnecessary for an ordinary
YouTube upload. Run the compatibility tests with
`node --import tsx --test tests/videos/featured.test.ts`.

### Video-only publishing, without rebuilding old pages

The current importer is incremental at the source, but `next build` still
renders every watch route returned by `generateStaticParams`. This release
does not change that build behavior. Do not mistake caching or an append-only
catalog diff for an incremental static deployment.

To make frequent releases truly incremental, use a separately published static
video artifact store behind the existing URLs. Bootstrap once from the current
watch pages; subsequent jobs write HTML and metadata only for newly published
slugs, explicit corrections, or removals. Refresh the latest list, search index,
affected series, and video sitemap from the same manifest. Treat existing
articles and their embedded links as stable; do not inject a fresh catalog-wide
recommendation list into every old file. Publish a new version of the manifest
only after the new artifacts pass checks; keep the previous manifest for
rollback. No database credentials are needed to serve these files. Turn this
on only after verifying that a one-video release writes one new watch page,
updates its indexes, preserves every old URL, and never exposes a private or
scheduled upload.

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
