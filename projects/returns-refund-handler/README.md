# Returns & Refund Policy Handler

An n8n workflow prototype that looks up an order, applies deterministic return-policy rules, uses an LLM to draft a customer-facing response, and escalates sensitive cases to a human.

## Project status

**Demo / prototype.** The exported workflow contains the policy-checking, AI reply, record update, email, and escalation structure. The export does not prove successful end-to-end execution or a production deployment.

## Problem

Returns teams need to handle repetitive requests consistently while avoiding automated decisions when order information is missing, the request falls outside policy, or the customer needs personal support. This workflow separates the policy decision from the language-generation step.

## Architecture

- **Orchestration:** n8n
- **Request and order records:** Airtable
- **Policy evaluation:** JavaScript Code node
- **Customer response drafting:** Gemini model through an n8n LangChain chain
- **Output validation:** Structured Output Parser
- **Notifications:** Gmail
- **Human escalation:** conditional branch and seller/team alert
- **Error handling:** Error Trigger and alert email

## Workflow

### 1. Request intake and order lookup

1. The Airtable trigger detects a new return request.
2. `Not Yet Handled?` prevents records that have already been processed from entering the workflow again.
3. `Loop One By One` processes requests in batches of one.
4. `Normalize` standardises the requester's name, email, order ID, reason, and description.
5. `Find Order` searches the order table using the normalised order ID.

### 2. Deterministic policy evaluation

The `Policy Check` Code node makes the initial decision. The LLM does not decide eligibility.

The configured demo rules are:
- Standard return window: **30 days** from delivery.
- Additional grace period: **7 days**, which routes the request to human review rather than automatic approval.
- Automatic approval ceiling: **$100**.
- The requester email must match the email stored on the order.
- The order must exist and have a delivery date.
- Items marked final sale are treated as non-returnable when the order can be verified and no other review condition takes priority.

The initial decision is one of:
- `approved`
- `denied`
- `human_review`

Missing order data, an email mismatch, a missing delivery date, a grace-period request, or an order value above the automatic-approval ceiling can require human review.

### 3. AI-assisted reply drafting

Gemini receives the already-calculated decision and policy checks, plus the customer's message. It is instructed to:
- Identify the tone of the message.
- Flag attempts to override or bypass policy.
- Draft a short, calm customer email.
- Never change the policy decision or invent exceptions, refunds, discounts, or timelines.

A Structured Output Parser expects a tone, a manipulation-attempt flag, and a reply.

### 4. Final safety check and human escalation

The `Finalize` Code node keeps the policy decision authoritative. It moves the case to human review if:
- The AI output or reply is missing.
- The customer message is flagged as an attempt to override policy.
- The detected tone is angry.

When human review is required, the workflow replaces the AI reply with a standard holding message. It saves the decision, reason, tone, reply text, and status to Airtable, sends the customer reply, and alerts the team for cases requiring human attention.

### 5. Error handling

An Error Trigger sends an alert email when an execution fails.

## Important implementation notes

- The 30-day, 7-day, and $100 thresholds are demo policy settings and must be confirmed with the actual retailer before use.
- Policy evaluation is deliberately deterministic; the LLM is used for communication support, not eligibility decisions.
- Customer-submitted descriptions are treated as untrusted input in the prompt.
- The workflow's order table must contain the expected fields, including order ID, customer email, delivery date, price, product, and final-sale flag.
- Currency and policy wording should be adapted to the business's actual terms.

## Testing and verification

The exported JSON establishes the configured logic, not that the workflow has passed live tests. Test verified orders, missing orders, email mismatch, missing delivery date, requests within 30 days, requests in the 7-day grace period, requests outside the window, final-sale items, values below and above $100, angry messages, prompt-manipulation attempts, malformed AI output, duplicate requests, and workflow errors.

## Limitations

- This is a demo policy, not legal advice or a substitute for a retailer's approved returns terms.
- The workflow depends on accurate order and delivery records.
- Human review remains necessary for exceptions and ambiguous cases.
- No live customer volume, refund savings, or production outcome is claimed.

## Files

The public workflow export is stored at the repository root as `Returns_and_Refund_Handler_demo-2.json`. Credential references, webhook IDs, instance metadata, and live Airtable identifiers have been removed or replaced with placeholders. Import it only after configuring your own credentials and Airtable IDs.

Evidence capture guide: [`evidence/README.md`](evidence/README.md). Real execution screenshots and test records still need to be added.
