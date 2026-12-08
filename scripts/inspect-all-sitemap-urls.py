import json
import re
import time
from google.oauth2 import service_account
from googleapiclient.discovery import build

KEY_FILE = "service_account.json"
SCOPES = ["https://www.googleapis.com/auth/webmasters.readonly"]

creds = service_account.Credentials.from_service_account_file(KEY_FILE, scopes=SCOPES)
service = build("searchconsole", "v1", credentials=creds)

site_url = "https://jjandcompany.net/"

with open("sitemap.xml", "r", encoding="utf-8") as f:
    sitemap = f.read()

urls = [u.strip() for u in re.findall(r"<loc>([^<]+)</loc>", sitemap)]
print(f"Inspecting all {len(urls)} URLs from sitemap.xml...\n", flush=True)

results = []
summary = {}

for i, u in enumerate(urls, 1):
    try:
        res = service.urlInspection().index().inspect(body={
            "inspectionUrl": u,
            "siteUrl": site_url
        }).execute()
        r = res.get("inspectionResult", {})
        idx = r.get("indexStatusResult", {})
        verdict = idx.get("verdict", "UNKNOWN")
        coverage = idx.get("coverageState", "Unknown")
        last_crawl = idx.get("lastCrawlTime", "Never")
        fetch = idx.get("pageFetchState", "Unknown")
        robots = idx.get("robotsTxtState", "Unknown")
        indexing = idx.get("indexingState", "Unknown")
        google_canon = idx.get("googleCanonical", "")
        user_canon = idx.get("userCanonical", "")
        referring = idx.get("referringUrls", [])

        summary[coverage] = summary.get(coverage, 0) + 1
        short_u = u.replace("https://jjandcompany.net", "") or "/"
        print(f"[{i}/{len(urls)}] {verdict} | {coverage} | Fetch: {fetch} | Crawl: {last_crawl} | {short_u}", flush=True)
        if google_canon and user_canon and google_canon != user_canon:
            print(f"   -> CANONICAL MISMATCH: user={user_canon} google={google_canon}", flush=True)

        results.append({
            "url": u,
            "verdict": verdict,
            "coverage": coverage,
            "lastCrawlTime": last_crawl,
            "pageFetchState": fetch,
            "robotsTxtState": robots,
            "indexingState": indexing,
            "userCanonical": user_canon,
            "googleCanonical": google_canon,
            "referringUrls": referring
        })
        time.sleep(0.35)
    except Exception as e:
        print(f"[{i}/{len(urls)}] ERROR {u}: {e}", flush=True)

print("\n=== SUMMARY BY COVERAGE STATE ===", flush=True)
for k, v in sorted(summary.items(), key=lambda x: -x[1]):
    print(f"  {k}: {v}", flush=True)

with open("scripts/full_inspection_results.json", "w", encoding="utf-8") as f:
    json.dump({"summary": summary, "results": results}, f, indent=2)
print("\nSaved to scripts/full_inspection_results.json", flush=True)
