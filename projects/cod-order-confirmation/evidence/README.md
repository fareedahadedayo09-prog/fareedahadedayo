# COD workflow evidence

This folder is reserved for genuine screenshots and test records from the n8n workflow. No screenshots or execution results are included yet.

## Screenshots to capture

1. Full workflow canvas showing the intake, validation, risk routing, confirmation/cancellation, availability, and reminder/escalation paths.
2. A successful valid-order execution with customer details and tokens redacted.
3. An invalid-order execution showing validation failure and seller alert.
4. A duplicate-order execution showing the duplicate guard.
5. A high-risk order showing the call-required route.
6. A valid customer confirmation and delivery-date submission.
7. An invalid/expired token or invalid delivery-date retry.
8. A reminder and unanswered-order escalation execution.

## Test record

For each test, record the date, test input category (use synthetic data), expected result, actual result, and pass/fail. Do not include real customer information, confirmation tokens, webhook URLs, credentials, or live Airtable identifiers.

**Current evidence status:** Workflow JSON inspected; end-to-end evidence is not attached here. The README describes one previously tested confirmation scenario, but the other branches still require re-testing.
