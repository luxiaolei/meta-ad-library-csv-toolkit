#!/usr/bin/env node
/**
 * Offline Meta Ad Library CSV Landing-URL Unwrapper & Ad Copy Dedup CLI (MIT, zero deps).
 * Converts wrapped l.facebook.com/l.php?u=... links into clean canonical landing domains.
 *
 * Usage:
 *   node scripts/unwrap-ad-csv.mjs --file ./examples/sample-meta-ads.csv
 */
import fs from "node:fs";

function parseCsvRows(text) {
  const cleaned = text.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (inQuotes) {
      if (ch === '"') {
        if (cleaned[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += ch;
      continue;
    }
    if (ch === '"') inQuotes = true;
    else if (ch === ",") { row.push(field); field = ""; }
    else if (ch === "\r" || ch === "\n") {
      if (ch === "\r" && cleaned[i + 1] === "\n") i++;
      row.push(field);
      if (row.some((c) => c.length > 0)) rows.push(row);
      row = []; field = "";
    } else field += ch;
  }
  row.push(field);
  if (row.some((c) => c.length > 0)) rows.push(row);
  return rows;
}

const STRIP_PARAMS = new Set(["fbclid", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "mc_cid", "mc_eid"]);

export function unwrapMetaLandingUrl(rawUrl) {
  if (!rawUrl || !rawUrl.trim()) return { cleanUrl: "", rootDomain: "" };
  let current = rawUrl.trim();
  for (let hop = 0; hop < 3; hop++) {
    let parsed;
    try {
      parsed = new URL(current);
    } catch {
      return { cleanUrl: current, rootDomain: "" };
    }
    if ((parsed.hostname === "l.facebook.com" || parsed.hostname === "lm.facebook.com") && parsed.searchParams.has("u")) {
      current = parsed.searchParams.get("u") || current;
      continue;
    }
    for (const key of [...parsed.searchParams.keys()]) {
      if (STRIP_PARAMS.has(key.toLowerCase())) parsed.searchParams.delete(key);
    }
    return {
      cleanUrl: parsed.toString(),
      rootDomain: parsed.hostname.replace(/^www\./, "").toLowerCase(),
    };
  }
  return { cleanUrl: current, rootDomain: "" };
}

const fileIdx = process.argv.indexOf("--file");
if (fileIdx === -1 || !process.argv[fileIdx + 1]) {
  console.error("Usage: node scripts/unwrap-ad-csv.mjs --file <meta-ads.csv>");
  process.exit(1);
}

const rows = parseCsvRows(fs.readFileSync(process.argv[fileIdx + 1], "utf8"));
if (rows.length < 2) process.exit(1);
const headers = rows[0].map((h) => h.trim().toLowerCase());
const domainCounts = new Map();
const seenCopy = new Set();
const cleaned = [];

for (let i = 1; i < rows.length; i++) {
  const rec = {};
  headers.forEach((h, idx) => { rec[h] = (rows[i][idx] ?? "").trim(); });
  const rawLink = rec.landing_url || rec.link_url || rec.cta_url || "";
  const { cleanUrl, rootDomain } = unwrapMetaLandingUrl(rawLink);
  const copyKey = `${rec.advertiser || rec.page_name || ""}::${(rec.ad_copy || rec.body || "").slice(0, 120)}`;
  const duplicateCopy = seenCopy.has(copyKey);
  seenCopy.add(copyKey);
  if (rootDomain) domainCounts.set(rootDomain, (domainCounts.get(rootDomain) || 0) + 1);
  cleaned.push({ advertiser: rec.advertiser || rec.page_name || "", rootDomain, cleanUrl, duplicateCopy });
}

console.log(JSON.stringify({
  totalRows: cleaned.length,
  uniqueCopyCount: seenCopy.size,
  topDestinationDomains: [...domainCounts.entries()].sort((a, b) => b[1] - a[1]),
  sample: cleaned.slice(0, 5),
}, null, 2));
