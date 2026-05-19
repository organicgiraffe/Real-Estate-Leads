# Real Estate Lead Finder

This app fetches Florida leads from an approved Stellar MLS data feed through a local Node server.

## Stellar setup

Stellar MLS offers API access through MLS Grid and Bridge API. Ask Stellar/Data Services, MLS Grid, or Bridge for:

- API base URL
- API token
- Provider/auth mode: bearer header or `access_token` query parameter
- Confirmation that your license permits the lead types you want: expired, auction, foreclosure/pre-foreclosure
- Field names available for auction and foreclosure signals

## Run locally

1. Copy `.env.example` to `.env`.
2. Fill in `STELLAR_API_BASE_URL`, `STELLAR_API_TOKEN`, and auth mode.
3. Start the local server:

```bash
node server.js
```

4. Open:

```text
http://localhost:4173
```

Opening `index.html` directly will show demo data only because browsers should not contain MLS credentials.

## Notes

The server uses RESO-style fields such as `PostalCode`, `StandardStatus`, `ExpirationDate`, `CloseDate`, `ClosePrice`, `MlsStatus`, and `SpecialListingConditions`. Some Stellar feeds may expose auction or foreclosure details through different fields or permissions. If your feed docs show different field names, update `buildODataFilter` and `mapResoListing` in `server.js`.
