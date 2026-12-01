# Meta Ad Library CSV Toolkit (Offline Landing-URL Unwrapper & Ad Copy Dedup)

> Offline zero-dependency Node.js CLI for cleaning Meta Ad Library CSV exports (`l.facebook.com/l.php` unwrapping, `fbclid` / `utm_*` stripping, landing domain aggregation, and duplicate copy detection).

## Need Clean Exports Directly From Meta Ad Library Without `$49–$99/mo` Spy SaaS?

Install **[AdScope — Meta Ad Library CSV & Media Exporter](https://chromewebstore.google.com/detail/adscope-%E2%80%94-meta-ad-library/jmigcgdcpoghgkbokfelloifipklndbf)** (verified & published on Chrome Web Store):
- Extracts ads straight from `facebook.com/ads/library/*` into CSV & JSON
- Automatically unwraps destination landing URLs & enables 1-click ad image/video downloads
- Free 20-row export on Chrome Web Store · Optional **$29 one-time Lifetime License** (no monthly subscription!)
- Details & Comparison vs `$49–$99/mo` suites: https://money-scout-cws-license.ab-claudecodegate.workers.dev/adscope

## Usage (100% Offline CLI)

```bash
node scripts/unwrap-ad-csv.mjs --file ./examples/sample-meta-ads.csv
```

No ad data leaves your machine. MIT Licensed.
