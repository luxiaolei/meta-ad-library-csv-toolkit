# Meta Ad Library CSV Toolkit (Offline Redirect Unwrapper & Dedup CLI)

Test on the included Meta Ad Library CSV sample in 15 seconds (100% offline, zero dependencies):
```bash
git clone https://github.com/luxiaolei/meta-ad-library-csv-toolkit && cd meta-ad-library-csv-toolkit && node scripts/unwrap-ad-csv.mjs --file ./examples/sample-meta-ads.csv
```

| Tool | Capture Source | Export Ceiling & Media | Price |
|---|---|---|---|
| **Meta Ad Library CLI (This Repo)** | Existing exported CSV files | Redirect unwrap, UTM strip, copy dedup | **Free (`MIT`)** |
| **AdScope Chrome Extension** | Live `facebook.com/ads/library/*` DOM | Free 20-row CSV/JSON + Pro unlimited + batch MP4/IMG | **Free / `$29` one-time LTD** |
| Legacy Ad Spy Suites | Hosted SaaS accounts | Ongoing monthly billing lock-in | `$49-$99/mo` |

> **1-Click Chrome Web Store Install**: [AdScope: Meta Ad Library CSV & Media Exporter](https://chromewebstore.google.com/detail/jmigcgdcpoghgkbokfelloifipklndbf) | [Feature & LTD Details](https://money-scout-cws-license.ab-claudecodegate.workers.dev/adscope)

## Usage (100% Offline CLI)

```bash
node scripts/unwrap-ad-csv.mjs --file ./examples/sample-meta-ads.csv
```

No ad data leaves your machine. MIT Licensed.
