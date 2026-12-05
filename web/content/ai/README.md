# AI-native site content

Source of the AI-native page content (home, ERP, Müşavir, Güvenlik and the block-driven inner pages:
about, service, CRM, LMS, Mobil Barkod, Kurumsal Website) and the FAQ collection, in five languages.

- `tr.mjs`, `en.mjs`, `ru.mjs`, `uz.mjs`, `tk.mjs`: home_ai, erp_ai, musavir, guvenlik.
- `pages.<locale>.mjs`: inner pages as block lists (rendered by `components/ai/AiBlocks.jsx`), the FAQ, page metadata.
- `merge.mjs`: writes this content into `web/lib/cms/defaults*.json` and the DB-backed fixes
  (SEO records, FAQ, settings, page headlines) into every `site*.json` copy. Idempotent.

Run from the repository root after editing a file here:

    node web/content/ai/merge.mjs .

TR keys that come from the database (FAQ, SEO, pages, settings) also need the SQL in
`database/migrations/2026-12-ai-native-site.sql`, or the next "JSON yayınla" brings back the old texts.
Page metadata in `meta` is copied into each route's `layout.jsx`/`page.jsx` by hand.
