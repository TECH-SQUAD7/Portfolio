# Veora — payment infrastructure preview

A responsive white-and-black landing site with animated square pixels and a working **test-only** browser dashboard, no real funds. Node 22+; no external npm dependencies.

## Run
`npm test`
`npm start`
Open http://localhost:3000. On Vercel, `public/` is the frontend and `api/verify.js` is the read-only serverless endpoint.

## Working features
- Create and cancel a simulated checkout, invoice, test receipt, downloadable order record.
- Complete a test checkout in its originating browser; reject altered, cancelled and already-paid orders. External links only demonstrate checkout and do not update merchants.
- Browser-local ledger, test credits faucet, export, reset and activity record.
- Watch-only checksummed lowercase Bitcoin Signet `tb1` address. No secret keys, no wallet integration, no actual Bitcoin transfer.
- Agent spending test policy: UTC daily cap, category allowlist, disabled-by-default, manual approval, recheck on approve, rejection, balance and replay guards.
- SDK for portable test links; read-only Signet transaction verifier with server-side validation, fixed endpoint, timeouts, amount matching, pending/confirmed distinction. A confirmed output is not proof of order payment, ownership, finality or exclusivity. Does not update the local ledger.
- Local terms/privacy drafts and no-index public preview headers.

## Boundaries
This is a test-mode public demo, not an account system or financial platform. Local storage is deliberately user-modifiable and non-authoritative; there is no cross-device sync, server-side ledger, wallet authentication, merchant identity, payment webhooks, live funds, fiat, exchange, payment processor, or production API authentication. The hosted verification route does not implement a distributed rate limit; use infrastructure protections before public scale. Explorer availability and real transaction integration require further verification.

## Deploy
Create an independent Vercel deployment using this directory; configure the intended domain in its own project without deleting other projects. Deploy on HTTPS only. Preserve prior deployments and their rollback path. Never place credentials in frontend code.
