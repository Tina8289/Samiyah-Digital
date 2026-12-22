# Samiyah Digital · Blog & Organic Traffic Publishing Contract V1

## Objective
Use the independent /blog/ hub to publish verified editorial content that can earn organic search traffic for Samiyah Digital's international enterprise technology services. Primary regions: Southeast Asia and South Asia excluding India. No affiliation with sanitaryware or other Samiyah business lines.

## Current delivery
- Main nav and mobile nav link to /blog/ on home and About.
- /blog/index.html is an indexable category/filter hub with Blog structured data, title, description and canonical.
- /blog/posts.json is empty until the first reviewed article is actually published. Do not show fabricated posts or article dates.
- This is an integration-ready **contract**, not a running content automation.

## Future automated publication process
1. Create draft in an approved content source/CMS. Suggested workflow fields below.
2. AI drafts content from a verified brief and references; editorial checks claims, originality, commercial positioning, prohibited fabricated credentials, image rights, citations and SEO.
3. Explicit publication approval gate; do not automatically publish unreviewed or AI-only articles.
4. Render full, unique HTML article to `blog/<slug>/index.html` and update `blog/posts.json` in the same reviewed release. Do not publish index entries until article URL returns HTTP 200.
5. Supply unique title, meta description, canonical, OG image/ALT, article dates, author, citations, internal links, Article JSON-LD, and updated XML sitemap; avoid duplicate canonical URLs.
6. Deploy via connected GitHub → Vercel preview. Verify live HTTP 200 and article/schema/links/images, then request indexing as appropriate. Google indexing is not guaranteed.
7. Track GSC + GA4 performance; update existing content carefully. Add hreflang only after human-reviewed, crawlable language-specific article pages exist.

## Post index JSON schema
```json
{
  "version": 1,
  "posts": [{
    "slug": "enterprise-ai-transformation-guide",
    "title": "Example only — do not publish",
    "excerpt": "Example only",
    "category": "ai",
    "publishedAt": "YYYY-MM-DD",
    "updatedAt": "YYYY-MM-DD",
    "status": "published",
    "coverImage": "https://example.com/example-image.webp",
    "coverAlt": "Example image"
  }]
}
```
Allowed `category`: `ai`, `software`, `security`, `transformation`, `industries`. Status must be `published` for display, and URL must be live. This schema is documentation; repository currently has no published posts.

## Intended future editorial topics
- Enterprise AI adoption and business process automation.
- Custom ERP/CRM and integration.
- Enterprise IT infrastructure and cybersecurity.
- Digital transformation case methods and procurement decision guidance.
- Southeast Asian enterprise digital adoption, localized with evidence.
- South Asian market technology guides excluding India.

## Security and accuracy controls
Do not embed private customer data, invented clients, unverified claims, speculative project results or unauthorized brand marks. Never confuse machine translation with a fully localized SEO page. Automatic posting, CMS integration, GSC/GA4 connection and approvals require separate implementation and authorization.
