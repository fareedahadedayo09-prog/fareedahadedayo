# BrightSun workflow evidence

This folder is reserved for genuine screenshots and test records from the n8n workflow. No screenshots or execution results are included yet.

## Screenshots to capture

1. Full workflow canvas showing intake, duplicate handling, qualification, score routing, notifications, digest, and error handling.
2. A synthetic hot-lead execution with the evidence supporting each criterion.
3. A warm-lead execution where at least one hot criterion is missing or unclear.
4. Cold and not-a-fit examples showing the distinction between low intent and explicit disqualification.
5. A duplicate-lead execution.
6. Structured-output parser or fallback behaviour.
7. Scheduled follow-up digest execution.
8. Error-triggered alert execution.

## Test record

For each test, record the date, synthetic input, expected score, actual score, reason, next step, and pass/fail. Redact all personal data and credentials.

**Important review item:** The current export's prompt classifications and Switch routing values do not fully align. Capture a corrected and tested routing run only after that inconsistency is fixed. Do not present the current routing as fully verified.

**Current evidence status:** Workflow JSON inspected; execution screenshots and end-to-end test records are not attached.
