# BrightSun Solar Lead Qualification

An n8n workflow prototype that captures solar enquiries, checks for duplicate records, uses an LLM to classify lead fit from supplied evidence, and notifies the sales team.

## Project status

**Workflow prototype.** The repository contains an exported workflow with intake, qualification, Airtable updates, notifications, a scheduled follow-up digest, and an error-alert path. The export alone does not establish successful end-to-end testing, production deployment, or business results.

## Problem

A solar sales team needs to distinguish high-intent enquiries from early-stage or unsuitable requests without treating missing information as proof of poor fit. The workflow is designed to make lead triage more consistent and give the team a suggested next action.

## Architecture

- **Orchestration:** n8n
- **Lead records:** Airtable trigger and Airtable database
- **LLM qualification:** Anthropic chat model connected to an n8n LangChain chain
- **Output validation:** Structured Output Parser
- **Notifications:** Gmail
- **Custom logic:** n8n Set and Code nodes

## Workflow

### 1. Lead intake and duplicate handling

1. The Airtable trigger detects a new lead record.
2. `Normalize` prepares the lead fields for downstream processing.
3. `Check Duplicate` searches Airtable for a matching record.
4. `Is Duplicate?` routes duplicates to a record update; non-duplicates continue to qualification.

### 2. Evidence-based AI qualification

The LLM receives the lead's stated property/business, property type, location, ownership or decision-making status, energy spend, reason for considering solar, budget, and timeline.

The prompt explicitly instructs the model to:
- Use only the supplied information.
- Treat missing information as unknown rather than assuming a negative.
- Avoid claiming a property, roof, or lead has been independently inspected or verified.
- Explain the evidence behind its classification.
- Draft a short, non-pressuring reply and one next step for the team.
- Avoid invented prices, savings, payback periods, financing, incentives, booking links, or installation promises.

The intended classifications are:

- **Hot:** decision-maker for a relevant property, a specific energy problem or goal, stated budget of at least $5,000, and a timeline of this month or 1–3 months.
- **Warm:** relevant enquiry with a stated energy problem, but one or more hot criteria are missing or unclear.
- **Cold:** vague or exploratory enquiry without a clear energy problem or goal.
- **Not a fit:** clear evidence of an unrelated request, spam, job-seeking/vendor enquiry, or another stated disqualifier.

The workflow also includes a structured output parser and a fallback path that records a review outcome if the AI chain cannot produce its expected result.

### 3. Record update and notifications

The result is saved to Airtable with fields for score, reason, next step, draft reply, and status. The workflow includes:
- A hot-lead alert.
- A needs-review alert.
- An acknowledgement email path.
- A further warm-lead/review notification and record update.
- A scheduled follow-up digest.
- An error-triggered email alert.

### 4. Follow-up digest and error handling

A schedule trigger runs daily at 8:00 a.m. and searches for leads whose follow-up date is due. A Code node builds a compact digest for email delivery.

An Error Trigger sends an alert when the workflow encounters an execution error.

## Important implementation review

The exported workflow contains a routing detail that should be checked before production use:

- The LLM prompt describes `hot`, `warm`, `cold`, and `not_a_fit` classifications, while the Switch node has explicit rules for `hot` and `needs_review`.
- The acknowledgement path is connected separately from the score-routing path and continues to the warm-lead/review notification and record update. As currently wired, that path is not visibly gated by a warm classification.

These paths should be tested and aligned so each score receives only the intended notifications and status updates. The parser schema and fallback mapping should also be checked against the classification values used by the prompt and Switch node.

## Testing and verification

The exported JSON documents the configured workflow but does not prove that each branch has been executed successfully. Before calling this production-ready, test at least one example for each classification, a duplicate lead, malformed or incomplete model output, an LLM failure, an email failure, and a due follow-up digest.

## Limitations

- Classification quality depends on the completeness and accuracy of the submitted lead information.
- The workflow does not independently verify property ownership, energy spend, roof suitability, budget, or service-area eligibility.
- Suggested replies are drafts/automated messages configured in the workflow; they should be reviewed for suitability and compliance before live use.
- No conversion rate, revenue impact, or deployment outcome is claimed.

## Files

The public workflow export is stored at the repository root as `BrightSun_Solar_Lead_System.json`. Credential references, webhook IDs, personal email addresses, instance metadata, and live Airtable identifiers have been removed or replaced with placeholders. Import it only after configuring your own credentials and Airtable IDs.

Evidence capture guide: [`evidence/README.md`](evidence/README.md). Real execution screenshots and test records still need to be added.
