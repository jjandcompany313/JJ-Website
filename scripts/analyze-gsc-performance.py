import json
from datetime import date
from google.oauth2 import service_account
from googleapiclient.discovery import build

creds = service_account.Credentials.from_service_account_file(
    'service_account.json',
    scopes=['https://www.googleapis.com/auth/webmasters.readonly']
)
service = build('searchconsole', 'v1', credentials=creds)
today = date.today().isoformat()

resp_pages = service.searchanalytics().query(
    siteUrl='https://jjandcompany.net/',
    body={
        'startDate': '2026-10-01',
        'endDate': today,
        'dimensions': ['page'],
        'rowLimit': 50
    }
).execute()

print(f'=== Performance by Page (2026-10-01 to {today}) ===', flush=True)
for row in resp_pages.get('rows', []):
    print(f"Page: {row['keys'][0]} | Clicks: {row['clicks']} | Imp: {row['impressions']} | CTR: {row['ctr']*100:.1f}% | Pos: {row['position']:.1f}", flush=True)

resp_daily = service.searchanalytics().query(
    siteUrl='https://jjandcompany.net/',
    body={
        'startDate': '2026-11-01',
        'endDate': today,
        'dimensions': ['date'],
        'rowLimit': 50
    }
).execute()

print(f'\n=== Daily Impressions & Clicks ===', flush=True)
for row in resp_daily.get('rows', []):
    print(f"Date: {row['keys'][0]} | Clicks: {row['clicks']} | Imp: {row['impressions']}", flush=True)

resp_qp = service.searchanalytics().query(
    siteUrl='https://jjandcompany.net/',
    body={
        'startDate': '2026-10-01',
        'endDate': today,
        'dimensions': ['query', 'page'],
        'rowLimit': 50
    }
).execute()

print('\n=== Performance by Query + Page ===', flush=True)
for row in resp_qp.get('rows', []):
    print(f"Query: '{row['keys'][0]}' -> Page: {row['keys'][1]} | Clicks: {row['clicks']} | Imp: {row['impressions']} | Pos: {row['position']:.1f}", flush=True)
