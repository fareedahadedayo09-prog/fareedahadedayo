# COD Order Confirmation & Delivery Availability

An n8n workflow prototype for handling cash-on-delivery orders from intake through customer response and delivery-date collection.

## Project status

**MVP / prototype.** The exported workflow contains the main automation paths. One successful order-confirmation scenario was previously tested; the remaining branches and edge cases should be re-tested before describing the entire workflow as verified or production-ready.

## Problem

Cash-on-delivery stores can lose time following up on incomplete orders, checking order details, identifying risky requests, and coordinating a delivery date. This workflow centralises those steps and gives the customer a clear way to confirm or cancel.

## Architecture

- **Orchestration:** n8n
- **Order database:** Airtable
- **Customer and seller notifications:** Gmail
- **Intake source:** HTTP webhook (designed to accept a form/Tally-style payload)
- **Customer interaction:** webhook-backed confirmation/cancellation links and an HTML delivery-availability form
- **Business logic:** JavaScript Code nodes and n8n conditional/switch nodes

## Workflow

### 1. Order intake and validation

1. The `Order Intake` webhook receives an order.
2. `Validate and Score` normalises the incoming fields and validates the order ID, customer name, email, phone number, delivery address, product, quantity, and unit price.
3. Invalid orders are routed to a seller alert.
4. Valid orders are checked against Airtable by order ID. Existing orders are stopped by the duplicate guard.
5. New orders are saved with their calculated total, risk score, risk level, initial status, and a generated confirmation token.

### 2. Rule-based risk assessment

The risk score is calculated in JavaScript rather than delegated to an LLM:

| Signal | Points |
|---|---:|
| Order total at or above ₦100,000 | +2 |
| Order total from ₦50,000 to below ₦100,000 | +1 |
| Quantity of 5 or more | +1 |
| Delivery address shorter than 10 characters | +2 |
| Phone number not matching the expected Nigerian format | +1 |

The resulting level is **High** at 3 or more points, **Medium** at 2 points, and **Low** otherwise. These are configurable prototype thresholds, not a statistically validated fraud model.

High-risk orders are marked **Call Required** and trigger a seller alert. Other valid orders enter **Confirmation Pending** and receive a customer confirmation email.

### 3. Confirmation and cancellation

The customer-facing webhook looks up the order and checks the supplied token and requested action. It rejects invalid tokens, unsupported actions, and orders already confirmed or cancelled.

- Choosing **cancel** updates the order to **Cancelled** and records the response time.
- Choosing **confirm** opens the delivery-availability form; it does not immediately mark the order confirmed.

### 4. Delivery availability

The customer selects a preferred delivery date and confirms they will be available to receive and pay for the order.

The workflow validates:
- The order token and current order status.
- A date from tomorrow through 14 days ahead, using the Africa/Lagos timezone.
- The date format and calendar validity.
- The customer's availability checkbox.

Valid submissions are saved and the order is marked confirmed. Invalid submissions return a retry page; invalid or ineligible links return a final response page.

### 5. Reminders and escalation

A schedule trigger runs every six minutes and checks Airtable for:
- Confirmation-pending orders that have not received a reminder and are at least 60 minutes old.
- Unanswered orders that have reached the escalation threshold (180 minutes), which are marked for a seller call and trigger an alert.

## Data model

The Airtable Orders table is designed around fields including order ID, customer contact details, delivery address, product, quantity, unit price, order total, risk score/level/reasons, order status, confirmation token, reminder state, response timestamp, requested delivery date, availability confirmation, scheduled delivery date, and dispatch status.

## Important implementation notes

- The score is deterministic and explainable; it should be tuned against the store's own order history before operational use.
- The confirmation token is checked before customer actions are accepted. Review token generation and webhook security before production deployment.
- The requested date is not the same as a final scheduled delivery date. The workflow notes that the business sets the final scheduled date.
- Dispatch notifications and live rider tracking are **not implemented** in this workflow.
- The exported workflow requires the correct Airtable/Gmail credentials and environment-specific IDs and webhook configuration after import.

## Testing and verification

The workflow export proves the node structure and configured logic, not successful execution of every branch. The previously tested confirmation scenario should be supplemented with tests for invalid input, duplicate order, each risk level, high-risk seller escalation, invalid/expired token, cancellation, already-processed order, valid/invalid delivery date, reminder timing, and escalation timing.

## Limitations

- The risk score is heuristic and not a fraud prediction model.
- Delivery availability is a customer preference; final dispatch scheduling remains a business operation.
- The prototype is not evidence of a live store deployment or measured reduction in failed deliveries.

## Files

The public workflow export is stored at the repository root as `COD_Order_Confirmation_Availability_v2.json`. Credential references, webhook IDs, personal email addresses, instance metadata, and live Airtable identifiers have been removed or replaced with placeholders. Import it only after configuring your own credentials, Airtable IDs, and webhook URLs.

Evidence capture guide: [`evidence/README.md`](evidence/README.md). Real execution screenshots and test records still need to be added.
