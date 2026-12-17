# Veora — mandatory launch gates

Status: a test-mode prototype; **not independently security audited, not legal advice, not cleared for real money**. Operators below the age of majority must involve a parent or guardian and appropriate qualified professionals before entering binding commercial arrangements or opening regulated financial accounts.

## Implemented protections in this release
- No mainnet, monetary custody, withdrawals, private keys, seed phrases, payment signing, exchange, routing or transfers.
- Simulated credits and orders clearly distinguished from funds. Local browser records; no personal-data collection forms or user accounts. Read-only optional public chain check.
- Enforce integer bounded satoshi amounts, status transitions, local replay protection, order payload match, policy cap, allowlist and manual approval.
- User-controlled state is not a security boundary. Never repurpose this ledger for actual money.
- Fixed HTTPS explorer endpoint, no user-controlled URLs, input checks, bounded response and timeout. Fail closed on mismatches and unavailable explorer.
- CSP, no external scripts, no inline scripts, clickjacking protection, referrer and permissions protections, noindex. No third-party analytics.
- Automated core and API validation tests. Tests do not certify security.

## Block all live funds until independently reviewed
1. Legal entity, operator/contact details, adult authorized representative and relevant jurisdiction-specific counsel. Confirm current India and every targeted jurisdiction's virtual digital asset (VDA), anti-money laundering, sanctions, payments, consumer protection, tax, and data protection obligations. Determine if registration with FIU-IND or other authorities, licenses, AML/KYC, suspicious transaction reporting, travel rule, or payment-provider agreements apply. Noncustodial design does not automatically exempt a business.
2. Formal product classification: no holding customer assets, no private keys, no off-chain money balances presented as claims on Veora. Do not assume no-document or no-bank-account services are lawful. Regulated services must meet applicable onboarding and documentation requirements.
3. Authenticated merchant accounts with MFA/passkeys, recovery, session rotation, organization roles, isolation tests; verified operator and support/privacy channels.
4. Durable authoritative server-side invoice and ledger database with atomic transactions, idempotency, immutable audit controls, encrypted backups, least-privilege access, managed secrets, retention/deletion policies and independent reconciliation. No browser-based financial balances.
5. Merchant-controlled wallet proof of ownership and per-invoice unique destination addresses; validate network, amount, outputs, confirmation depth, chain reorgs and transaction reuse. No relying on a single third-party explorer for financial settlement.
6. Signed webhook delivery with replay protection, durable retries, background reconciliation and monitoring. API scoped keys and rate limits; abuse controls, secrets rotation, alerting, incident response, vulnerability disclosure and independent code audit.
7. Agent spending authorization, explicit user consent, transaction policy enforcement at signing layer, caps, revocation, and human confirmation. No autonomous real-money spending until separately reviewed.
8. Complete verified terms, privacy policy, disclaimers, complaint procedure, consumer disclosures, fee model, records and supported jurisdictions. Qualified counsel must review all claims before publication of real-money features.
9. Security testing: dependency review, code review, penetration test, threat modeling, operational exercises, accessibility and production monitoring. Document findings and close material issues. No "most secure" or "fully compliant" claims without evidence.
10. Separate Signet and live systems, feature flags disabled by default; no automatic promotion. Independent release approval for any real-money mode.

## Risk summary
Highest concerns: client-state tampering (intentional demo only), payment-address substitution, transaction reuse, chain reorganizations, stolen API credentials, agent over-spending, unauthorized money transmission, deceptive payment confirmation, privacy leaks, service denial and phishing. The preview removes real funds, avoids secret input, and does not represent simulated receipts as settlement.
