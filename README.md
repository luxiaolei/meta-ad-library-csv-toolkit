# Meta Ad Library CSV Toolkit (Offline Redirect Unwrapper & Dedup CLI)

> Prefer 1-click browser CSV/media export without a $59-$249/mo Foreplay subscription or credit-card trial? Free 20 ads/run on [Chrome Web Store](https://chromewebstore.google.com/detail/jmigcgdcpoghgkbokfelloifipklndbf), or $29 one-time LTD (3 devices) at https://tools.intellifin.org/adscope

<p align="center">
  <a href="https://chromewebstore.google.com/detail/jmigcgdcpoghgkbokfelloifipklndbf"><img src="./assets/adscope_preview.png" alt="AdScope Chrome Web Store Extension" width="760" /></a>
</p>

Don't want CLI setup? 1-click install on Chrome Web Store (first **20 ads free every sweep**, zero FB cookies): **[Install AdScope on Chrome Web Store](https://chromewebstore.google.com/detail/jmigcgdcpoghgkbokfelloifipklndbf)** | **[Features & `$29` Lifetime Deal](https://tools.intellifin.org/adscope)** | **[AdScope vs. $99/mo Spy Suites](https://notes.intellifin.org/alternatives/adscope-vs-adspy-foreplay/)**

Test on the included Meta Ad Library CSV sample in 15 seconds (100% offline, zero dependencies):
```bash
git clone https://github.com/luxiaolei/meta-ad-library-csv-toolkit && cd meta-ad-library-csv-toolkit && node scripts/unwrap-ad-csv.mjs --file ./examples/sample-meta-ads.csv
```

| Tool | Capture Source | Export Ceiling & Media | Price |
|---|---|---|---|
| **Meta Ad Library CLI (This Repo)** | Existing exported CSV files | Redirect unwrap, UTM strip, copy dedup | **Free (`MIT`)** |
| **[AdScope Chrome Extension](https://tools.intellifin.org/adscope)** | Live `facebook.com/ads/library/*` DOM | Free 20-row CSV/JSON + Pro (up to 500 ads/batch, unlimited runs) + batch MP4/IMG | **Free / `$29` one-time LTD** |
| Legacy Ad Spy Suites | Hosted SaaS accounts | Ongoing monthly billing lock-in | `$49-$99/mo` |

## Usage (100% Offline CLI)

```bash
node scripts/unwrap-ad-csv.mjs --file ./examples/sample-meta-ads.csv
```

No ad data leaves your machine. MIT Licensed.
