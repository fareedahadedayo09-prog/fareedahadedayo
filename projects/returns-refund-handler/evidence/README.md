# Returns workflow evidence

This folder is reserved for genuine screenshots and test records from the n8n workflow. No screenshots or execution results are included yet.

## Screenshots to capture

1. Full workflow canvas showing intake, order lookup, policy check, AI reply drafting, finalisation, save, and human escalation.
2. Approved request within the 30-day window and below the auto-approval threshold.
3. Denied request outside the return window with a verified matching order.
4. Human-review request in the 7-day grace period.
5. Human-review request with an email mismatch, missing order/delivery data, or value above $100.
6. Final-sale item decision.
7. Angry customer message and prompt-manipulation attempt resulting in human review.
8. Missing/invalid AI output resulting in the holding message.
9. Error-triggered alert.

## Test record

For each test, record the date, synthetic input, expected policy decision, actual decision, final status, and pass/fail. Redact customer data, order identifiers, credentials, and any live account identifiers.

**Current evidence status:** Workflow JSON inspected; execution screenshots and end-to-end test records are not attached. The 30-day window, 7-day grace period, and $100 ceiling are demo settings, not a verified retailer policy.
