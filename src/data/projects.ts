/**
 * ──────────────────────────────────────────────────────────────────────────
 *  PROJECT CONTENT, case-study-first structure
 * ──────────────────────────────────────────────────────────────────────────
 *
 *  Each project follows the required 6-part structure:
 *    1. intro       meta: category, tools, status
 *    2. problem     business problem in plain language + why it matters
 *    3. solution    what was built; what's automated vs human
 *    4. workflow    steps of the process (drives the visual diagram)
 *    5. result      demonstrated outcomes + verified tests
 *    6. technical   expandable: tools, data flow, decisions, validation,
 *                   exceptions, testing, limitations
 *
 *  Media policy: at most one strong visual (diagram/screenshot) per case
 *  study. No long screenshot galleries.
 *
 *  Project case studies with explicit implementation status; no invented completed builds.
 * ──────────────────────────────────────────────────────────────────────────
 */

export type StatusKey = 'done' | 'progress' | 'planned'
export type ProjectCategory =
  | 'ecommerce-ops'
  | 'customer-experience'
  | 'lead-management'
  | 'ai-data'
  | 'python-automation'

export type WorkflowStep = {
  id: string
  label: string
  title: string
  detail: string
  tone?: 'default' | 'trigger' | 'decision' | 'escalation' | 'output' | 'record'
}

export type ResultPoint = {
  text: string
  state: 'verified' | 'partial' | 'planned'
}

export type TechDetail = {
  summary: string
  dataFlow?: string[]
  decisionLogic?: string[]
  validation?: string[]
  exceptions?: string[]
  testing?: string[]
  limitations?: string[]
  /** Example payload shown in the technical section. */
  examplePayload?: string
}

export type Project = {
  slug: string
  name: string
  /** Short label for cards and listings; falls back to name when absent. */
  cardTitle?: string
  /** One-line business description (card + case-study intro). */
  tagline: string
  /** Short card copy: the business problem and what the system does. */
  cardProblem?: string
  cardSolution?: string
  /** Business-layer closing: what an owner can take from the system. */
  businessTakeaway?: string
  /** Plain-language honesty note at the top of the case study.
   *  Replaces the old status badges and verification chips. */
  statusNote?: string
  status: StatusKey
  statusLabel: string
  statusDetail: string
  tools: string[] // tool ids from tools.ts
  timeline: string
  categories: ProjectCategory[]
  /** Optional single hero visual (diagram or screenshot). */
  heroVisual?: {
    image?: string
    caption?: string
    /** If true, use the interactive simulator on the case-study page instead of a static image. */
    useSimulator?: boolean
  }
  /**
   * Cover workflow diagram: shown at the top of the project card and at the
   * start of the case study, opening in the zoomable ImageLightbox. Source
   * artwork supplied by the owner (December 2026); files live in
   * public/covers/. Distinct from heroVisual/workflowScreenshot, which remain
   * the n8n canvas evidence in the technical layer.
   */
  cover?: { image: string; alt: string }
  hasSimulator?: boolean
  /** Original n8n canvas screenshot, when available. */
  workflowScreenshot?: string
  workflowScreenshotAlt?: string
  /** Shown when evidence exists but is not yet cleared for publication. */
  evidencePlaceholder?: { title: string; body: string; items: string[] }
  /** Optional supporting evidence, shown separately from workflow diagrams. */
  evidenceIntro?: string
  evidence?: { image: string; title: string; description: string; alt: string }[]
  // 6-part body
  problem: {
    summary: string
    whyItMatters: string
    bullets: string[]
  }
  solution: {
    summary: string
    automated: string[]
    humanControl: string[]
  }
  workflow: WorkflowStep[]
  result: {
    summary: string
    points: ResultPoint[]
    disclaimer?: string
  }
  technical: TechDetail
  /** Public repository URL, when one is available. */
  repoUrl?: string
  /** Public live-demo URL (browser demo of the prototype), when one exists. */
  liveDemoUrl?: string
  /**
   * Mentor assessment feedback for this project, when one was formally
   * assessed. Rendered in an expandable block on the card and as a section
   * on the case study, always labelled "Assessment feedback" — it is a
   * record of an internship assessment, not a testimonial or endorsement.
   */
  assessmentFeedback?: {
    quote: string
    attribution: string
    rating: string
    date: string
  }
  /** Closing engineering lessons, rendered as a standalone section. */
  takeaways?: { title: string; body: string }[]
}

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory | 'all', string> = {
  all: 'All projects',
  'ecommerce-ops': 'E-commerce operations',
  'customer-experience': 'Customer experience',
  'lead-management': 'Lead management',
  'ai-data': 'AI & data processing',
  'python-automation': 'Python automation',
}

// Plain, honest labels. The redesign removed status badges from every card and
// case study; these remain only because `statusLabel` is part of the data model.
// Each project also carries `statusNote` / `statusDetail` prose that says the
// same thing in full sentences.
export const STATUS_LABELS: Record<StatusKey, string> = {
  done: 'Built',
  progress: 'Ongoing prototype',
  planned: 'Designed · not built',
}

export const STATUS_DETAIL_DEFAULT: Record<StatusKey, string> = {
  done:
    'The core path is built and has been run against test scenarios. Partial or unbuilt behaviours are labelled.',
  progress:
    'A working prototype that demonstrates the architecture. Not connected to live data or customer-facing channels.',
  planned: 'Design documented; nothing implemented yet.',
}

export const projects: Project[] = [
  // ─────────────────── 1. COD ORDER CONFIRMATION ───────────────────
  {
    slug: 'order-confirmation-risk-check',
    workflowScreenshot: '/screenshots/cod-order-confirmation.png',
    workflowScreenshotAlt: 'n8n canvas for the COD order confirmation system, showing order intake, duplicate checks, confirmation and cancellation, reminders, and availability handling',
    name: 'COD Order Confirmation & Risk Assessment',
    tagline:
      'Routine cash-on-delivery confirmations by email, with staff follow-up for high-value orders and exceptions.',
    status: 'done',
    statusLabel: STATUS_LABELS.done,
    // [CONFIRM] 'tally' removed from tools: the repo README describes intake as
    // an HTTP webhook "designed to accept a form/Tally-style payload". Add it
    // back only if the owner confirms a Tally form is connected (open item 2).
    statusDetail: 'A demonstration built with sample orders, not a live system.',
    statusNote: 'A demonstration built with sample orders, not a live system.',
    cardProblem: 'Every cash-on-delivery order needed a confirmation call, and staff had no easy way to see which orders were high-value, duplicated or risky.',
    cardSolution: 'A demonstration workflow that emails customers to confirm or cancel, records availability in Airtable, sends reminders, and flags high-value orders for a staff call.',
    businessTakeaway: 'Routine confirmations do not need a person on every call. The exceptions and the high-value orders do. That is the line this demonstration draws.',
    tools: ['n8n', 'airtable', 'gmail'],
    // Workflow export, tracked in the repo root (referenced by projects/cod-order-confirmation/README.md).
    repoUrl: 'https://github.com/fareedahadedayo09-prog/fareedahadedayo/blob/main/COD_Order_Confirmation_Availability_v2.json',
    timeline: 'Personal build',
    categories: ['ecommerce-ops', 'customer-experience'],
    heroVisual: { image: '/screenshots/cod-order-confirmation-workflow.png', caption: 'Cash-on-delivery order confirmation workflow overview' },
    cover: {
      image: '/covers/cod-order-confirmation.png',
      alt: 'Workflow diagram: a customer places a cash-on-delivery order, details are checked for duplicates and missing information, high-value orders go to staff review, and routine orders receive a confirmation message with confirmed, cancelled and reminder paths.',
    },
    hasSimulator: true,
    evidenceIntro: 'These screenshots show test orders, not real customer orders. Select an image to view it at full size.',
    evidence: [
      {
        image: '/screenshots/cod-evidence/staff-alert.png',
        title: 'High-value order alert',
        description: 'A staff email flags an order for a call before dispatch and shows why it was marked high risk. In this example, the alert lists the order value, quantity and short address as risk factors.',
        alt: 'Staff email alert showing why a test order was flagged as high risk and requesting a call before dispatch',
      },
      {
        image: '/screenshots/cod-evidence/order-records.png',
        title: 'Order records in Airtable',
        description: 'The order record view shows confirmed, cancelled and call-required statuses, giving staff a place to track outcomes and identify orders needing attention.',
        alt: 'Airtable test order records showing confirmed, cancelled and call required statuses',
      },
      {
        image: '/screenshots/cod-evidence/confirmation-email.png',
        title: 'Customer confirmation email',
        description: 'The customer receives an order email asking them to confirm their purchase.',
        alt: 'Customer order confirmation email for a test order',
      },
      {
        image: '/screenshots/cod-evidence/confirmation-options.png',
        title: 'Confirm or cancel',
        description: 'The email gives the customer a choice to confirm or cancel. On confirmation, they are directed to an n8n form to select their availability, which is recorded in Airtable.',
        alt: 'Test order email showing order details and confirm and cancel options',
      },
    ],
    problem: {
      summary:
        'This personal build is based on my observations and information supplied by a cash-on-delivery business owner. Every cash-on-delivery order required a staff member to call the customer, confirm they still wanted the product and check their availability for delivery. As orders increased, so did the workload. Some customers had changed their minds by the time staff called.',
      whyItMatters:
        'Calling every customer takes time the team could spend on high-value orders and cases that need personal attention. The business also needs a way to keep track of orders as it grows.',
      bullets: [
        'Every order needed an individual confirmation call.',
        'Staff spent time following up with customers who no longer wanted to buy.',
        'A growing number of orders meant more manual follow-up.',
      ],
    },
    solution: {
      summary:
        'I built this workflow to handle the routine part of confirming cash-on-delivery orders and to bring staff in when it matters. Every order is checked for duplicates and recorded in Airtable. Orders below the configured amount receive an email asking the customer to confirm or cancel, with a reminder if they do not respond. Customers who confirm choose a delivery availability in a form, and the response is recorded immediately. High-value orders are flagged for a staff call, while orders with missing or invalid details are alerted to staff instead of entering the confirmation flow, and invalid or expired confirmation links are rejected.',
      automated: [
        'Check incoming orders for duplicates and record order information in Airtable.',
        'Email customers with routine orders below the configured amount, with options to confirm or cancel.',
        'Record availability in Airtable as soon as a customer submits the n8n form after confirming.',
        'Send a reminder after the configured period when a customer has not responded.',
        'Flag high-value orders and email staff to prompt a follow-up call.',
      ],
      humanControl: [
        'Staff call customers about high-value orders.',
        'Orders with missing or invalid details are alerted to a staff member instead of entering the confirmation flow.',
        'Unanswered orders that reach the escalation threshold are marked for a staff call.',
      ],
    },
    workflow: [
      { id: 'trigger', label: 'Trigger', title: 'Order arrives', detail: 'A customer places a cash-on-delivery order online.', tone: 'trigger' },
      { id: 'check', label: 'Step 1', title: 'Check and record', detail: 'The workflow checks for duplicates and records order information in Airtable.', tone: 'record' },
      { id: 'risk', label: 'Decision', title: 'Route the order', detail: 'The order is assessed against the configured risk rules.', tone: 'decision' },
      { id: 'confirm', label: 'Path A', title: 'Email the customer', detail: 'Routine orders below the configured amount receive confirm or cancel options.', tone: 'output' },
      { id: 'availability', label: 'Confirmation', title: 'Capture availability', detail: 'Customers who confirm choose availability in an n8n form, which is logged immediately in Airtable.', tone: 'record' },
      { id: 'remind', label: 'Follow-up', title: 'Send a reminder', detail: 'Customers who have not responded receive a reminder after the configured period.', tone: 'output' },
      { id: 'escalate', label: 'Path B', title: 'Bring in staff', detail: 'High-value orders are flagged for a call, and unanswered orders are escalated to staff when the configured threshold is reached.', tone: 'escalation' },
    ],
    result: {
      summary:
        'Every feature has been tested with sample orders and works as described — duplicate detection, reminders, staff alerts and the escalation path.',
      points: [
        { text: 'Duplicate detection has been tested and works.', state: 'verified' },
        { text: 'Reminders go out after the configured period when a customer has not responded: tested and working.', state: 'verified' },
        { text: 'High-value orders trigger a staff alert, and unanswered orders escalate to a staff call at the configured threshold: tested and working.', state: 'verified' },
      ],
    },
    technical: {
      summary:
        'The n8n workflow connects order intake, duplicate checking, customer email, staff alerts and Airtable records. The workflow canvas also shows confirmation, cancellation, reminder and availability paths.',
      dataFlow: [
        'An online cash-on-delivery order enters the workflow.',
        'Orders are checked for duplicates and order information is recorded in Airtable.',
        'Routine orders below the configured amount receive a customer email with confirm or cancel options.',
        'Customers who confirm select availability in an n8n form; their response is recorded immediately in Airtable.',
        'Customers who have not responded receive a reminder after the configured period.',
        'High-value orders trigger a staff email prompting a call before dispatch.',
      ],
      decisionLogic: [
        'Order value, quantity and delivery details feed a rule-based risk score, calculated in JavaScript rather than by a model.',
        'High-risk orders are marked for a staff call before dispatch; the rest enter the confirmation flow.',
      ],
      exceptions: [
        'Orders with missing or invalid details are alerted to staff instead of entering the confirmation flow.',
        'Confirmation and cancellation links are checked against the order token and state; invalid or expired links are rejected.',
        'Orders that are already confirmed or cancelled are not processed twice.',
        'Duplicate order IDs are skipped at intake.',
      ],
      testing: [
        'Duplicate detection has been tested and works.',
        'Detailed path-by-path test coverage has not yet been documented here.',
      ],
      limitations: [
        'No measured business results are available yet.',
        'Detailed path-by-path test coverage is not documented yet.',
      ],
    },
  },

  // ─────────────────── 2. RETURNS & REFUNDS ───────────────────
  {
    slug: 'returns-refunds-handler',
    workflowScreenshot: '/screenshots/returns-refunds.png',
    workflowScreenshotAlt: 'n8n canvas for the returns and refunds workflow, showing order lookup, policy checks, reply drafting, and human alerts',
    name: 'Returns & Refunds Policy Handler',
    tagline:
      'Consistent policy evaluation for return requests, with explicit human escalation.',
    status: 'done',
    statusLabel: STATUS_LABELS.done,
    // [CONFIRM] 'tally' removed from tools and intake wording: the repo README
    // describes an Airtable-trigger intake. Confirm before re-adding 'tally'.
    statusDetail: 'A prototype. The validation and policy-evaluation paths are built and walkthrough-tested; conflict detection is designed but not built, and the escalation queue is not connected.',
    statusNote: 'A prototype. The validation and policy-evaluation paths are built and have been walkthrough-tested with sample requests.',
    cardProblem: 'Return requests were handled one message at a time, so similar requests got different answers, exceptions left no record and conflicting instructions were resolved ad hoc.',
    cardSolution: 'A prototype pipeline that validates return requests, applies policy rules in a fixed order, records the rule behind every decision and escalates uncertain cases to a person.',
    businessTakeaway: 'Consistent answers come from written rules, not memory. People still decide the cases that matter, with the reason recorded.',
    tools: ['n8n', 'airtable', 'gmail'],
    // Workflow export, tracked in the repo root (referenced by projects/returns-refund-handler/README.md).
    repoUrl: 'https://github.com/fareedahadedayo09-prog/fareedahadedayo/blob/main/Returns_and_Refund_Handler_demo-2.json',
    timeline: 'Prototype',
    categories: ['ecommerce-ops', 'customer-experience'],
    heroVisual: { image: '/screenshots/returns-refund-handler-workflow.png', caption: 'Returns and refund handler workflow overview' },
    cover: {
      image: '/covers/returns-refunds.png',
      alt: 'Workflow diagram: a customer requests a return, the request is checked against the 30-day policy window, eligible returns are approved and refunded, and ineligible requests are escalated for review.',
    },
    hasSimulator: true,
    problem: {
      summary:
        'Return decisions were made one message at a time by whoever was available. The same kind of request could get a different answer on different days, policy exceptions were granted conversationally with no record, and conflicting customer instructions were resolved by whoever read them first.',
      whyItMatters:
        'Returns are high-stakes customer moments - inconsistent answers erode trust, undocumented policy exceptions create precedent the business did not agree to, and conflicting instructions lead to customers receiving something they did not ask for.',
      bullets: [
        'Inconsistent eligibility decisions across similar requests.',
        'Policy exceptions granted conversationally with no audit trail.',
        'Conflicting customer instructions resolved ad hoc.',
        'No record of which rule produced a given decision.',
      ],
    },
    solution: {
      summary:
        'When a return request arrives, it is checked against the store\'s policy before anyone replies. The workflow validates the request, applies the policy rules in a fixed order, and records which rule produced the decision — or escalates to a person when the rules do not cover it.',
      automated: [
        'Intake validation: required fields and basic format checks before policy evaluation.',
        'Policy evaluation: rules applied in a fixed, deterministic order.',
        'Outcome recording: every decision writes the rule, outcome and timestamp to Airtable.',
      ],
      humanControl: [
        'Requests the rules do not cover go to a person instead of being defaulted.',
        'Unusual refund amounts and disputed payments are always routed to a person.',
      ],
    },
    workflow: [
      { id: 'trigger', label: 'Trigger', title: 'Return request', detail: 'Intake form or message.', tone: 'trigger' },
      { id: 'validate', label: 'Step 1', title: 'Validate', detail: 'Required fields present.', tone: 'default' },
      { id: 'policy', label: 'Step 2', title: 'Evaluate policy', detail: 'Apply rules in order.', tone: 'decision' },
      { id: 'conflict', label: 'Step 3', title: 'Conflict detection', detail: 'Self-contradictions (designed, not yet built).', tone: 'decision' },
      { id: 'decision', label: 'Output', title: 'Decision / Escalate', detail: 'Rule applied OR human queue.', tone: 'escalation' },
      { id: 'record', label: 'Record', title: 'Write to Airtable', detail: 'Outcome + rule + reason.', tone: 'record' },
    ],
    result: {
      summary:
        'The points below record what was walkthrough-verified, what is built but not yet verified end to end, and what has not been built.',
      points: [
        { text: 'Complete request passes validation and reaches policy evaluation: implemented, walkthrough-verified.', state: 'verified' },
        { text: 'Missing required field rejected and recorded: implemented, walkthrough-verified.', state: 'verified' },
        { text: 'Out-of-policy request escalated: implemented, not yet end-to-end verified.', state: 'partial' },
        { text: 'Self-contradicting instructions detected and escalated: not started (designed).', state: 'planned' },
        { text: 'Escalation notification reaches queue owner: not started.', state: 'planned' },
      ],
      disclaimer:
        'Results are walkthrough outcomes against the build, not live usage data.',
    },
    technical: {
      summary:
        'A staged n8n pipeline: validate the request, apply the policy rules in a fixed order, and write every outcome to Airtable with the rule that produced it. Cases the rules do not cover are routed to a person.',
      dataFlow: [
        'Return request captured via the intake form or an Airtable record.',
        'Validation node checks required fields (order reference, item, reason).',
        'Policy-rules node applies rules in a fixed sequence (window, item type, condition, reason).',
        'Branch: accept / deny / escalate; each writes to Airtable with rule id.',
      ],
      decisionLogic: [
        'Rules evaluated in fixed order so the outcome is deterministic.',
        'No AI calls in the decision path - policy rules are explicit.',
        'First-match semantics mean rule ordering is documented and testable.',
      ],
      validation: [
        'Required-field presence and basic format checks.',
        'Order-record lookup (not yet built) is a prerequisite before policy evaluation.',
      ],
      exceptions: [
        'Requests that match no rule are escalated, not defaulted.',
        'Disputed payments are designated human-only.',
      ],
      testing: [
        'Well-formed and missing-field requests were walkthrough-verified; out-of-policy escalation still needs end-to-end verification.',
        'Conflict detection and escalation notification not yet built.',
      ],
      limitations: [
        'Conflict detection between contradictory instructions is designed but not implemented.',
        'Order-record lookup during validation is not yet built.',
        'Human-escalation branch is not wired to a live queue.',
        'No end-to-end test run against a realistic returns dataset.',
        'No monitoring or failure alerting.',
      ],
      examplePayload: `{
  "order_number": "ORD-12345",
  "customer_name": "...",
  "items_requested": ["Cleanser"],
  "reason": "wrong_item",
  "condition": "unopened",
  "submitted_at": "ISO timestamp"
}`,
    },
  },

  // ─────────────────── 3. LEAD QUALIFICATION ───────────────────
  {
    slug: 'lead-qualification',
    workflowScreenshot: '/screenshots/brightsun-lead-system.png',
    workflowScreenshotAlt: 'n8n canvas for the BrightSun Solar lead system, showing lead intake, duplicate checks, scoring, routing, and follow-up',
    name: 'Solar Lead Qualification',
    cardTitle: 'Solar Lead Qualification',
    tagline:
      'Classifying solar enquiries as Hot, Warm, Cold or Not a fit, with staff alerts and follow-up windows decided by written rules.',
    status: 'done',
    statusLabel: STATUS_LABELS.done,
    // BrightSun Solar is the demo brand in the workflow evidence; no real
    // company relationship is claimed. The Hot / Warm / Cold / Not a fit
    // categories are confirmed (December 2026 implementation brief).
    statusDetail: 'A solar lead-qualification use case, demonstrated with test enquiries under the BrightSun Solar brand. The workflow is built; detailed path-by-path test coverage is still being confirmed.',
    statusNote: 'A solar lead-qualification use case, demonstrated with test enquiries under the BrightSun Solar brand. The workflow is built, including the acknowledgement and warm-lead alerts shown in the evidence; path-by-path test coverage is still being confirmed.',
    cardProblem: 'Solar enquiries arrive with very different intent. Triaging them from memory means hot leads can go cold, and routing decisions leave no record.',
    cardSolution: 'A lead-qualification workflow that captures web-form enquiries in Airtable, classifies each lead as Hot, Warm, Cold or Not a fit from the supplied evidence, and notifies staff with a suggested next action.',
    businessTakeaway: 'Written qualification criteria make follow-up consistent, and treating missing information as unknown protects leads that simply did not share every detail.',
    repoUrl: 'https://github.com/fareedahadedayo09-prog/fareedahadedayo/blob/main/BrightSun_Solar_Lead_System.json',
    tools: ['n8n', 'airtable', 'llm'],
    timeline: 'Use-case prototype',
    categories: ['lead-management', 'ai-data'],
    heroVisual: { image: '/screenshots/ai-lead-qualification-workflow.png', caption: 'BrightSun Solar AI lead qualification workflow overview' },
    cover: {
      image: '/covers/solar-lead-qualification.png',
      alt: 'Workflow diagram: a lead fills out a form, details are checked, the lead is scored, and qualified leads go to the sales team, unclear cases receive a follow-up message, and unsuitable leads move to a nurture list.',
    },
    hasSimulator: true,
    evidenceIntro: 'These screenshots show a test lead, not a real customer enquiry. Select an image to view it at full size.',
    evidence: [
      {
        image: '/screenshots/brightsun-evidence/acknowledgement-email.png',
        title: 'Lead acknowledgement email',
        description: 'A BrightSun Solar email acknowledges the enquiry, giving the lead a response after reaching out.',
        alt: 'BrightSun Solar acknowledgement email for a test lead',
      },
      {
        image: '/screenshots/brightsun-evidence/acknowledgement-detail.png',
        title: 'A response tailored to the enquiry',
        description: 'The message asks the lead to clarify their electricity cost after noting a possible mismatch with the information provided. This shows how the response can request details needed for follow-up.',
        alt: 'Acknowledgement email asking a test lead to clarify electricity costs',
      },
      {
        image: '/screenshots/brightsun-evidence/warm-lead-email.png',
        title: 'Warm lead notification',
        description: 'A staff email labels the enquiry as a warm lead and presents a qualification result, helping the sales team identify an enquiry to monitor.',
        alt: 'BrightSun Solar warm test lead notification and qualification result',
      },
      {
        image: '/screenshots/brightsun-evidence/warm-lead-details.png',
        title: 'Staff follow-up details',
        description: 'The alert states that a personalised AI response was sent and asks staff to monitor the conversation, review the qualification details and follow up when appropriate.',
        alt: 'Warm test lead staff alert with follow-up guidance and contact details',
      },
    ],
    problem: {
      summary:
        'Incoming enquiries need a consistent way to be captured and qualified so the team can decide how to follow up.',
      whyItMatters:
        'Inconsistent triage means hot leads can go cold while low-intent enquiries get immediate attention, and there is no record of why any given lead was routed the way it was.',
      bullets: [
        'Enquiries need a shared place to be captured and reviewed.',
        'Classification performed from memory.',
        'No durable record of next action or assignment.',
        'Follow-up depended on being remembered.',
      ],
    },
    solution: {
      summary:
        'A visitor submits the web enquiry form and the lead is captured in Airtable. A classification step reads the enquiry and sorts it into Hot, Warm, Cold or Not a fit, using only what the lead actually wrote. Fixed rules then decide what happens next: which staff alert goes out, and when follow-up is due.',
      automated: [
        'Enquiry intake through the web form, captured in the connected Airtable base.',
        'Duplicate check before classification, so a repeat enquiry updates the existing record.',
        'Classification into Hot, Warm, Cold or Not a fit, with a reason and a suggested next step.',
        'Acknowledgement email to the lead, and a staff alert carrying the qualification result.',
        'Daily digest of the leads that are due for follow-up.',
      ],
      humanControl: [
        'If the classification step fails or returns an unusable answer, the lead is queued for manual review instead of being guessed.',
        'Staff make the actual follow-up contact; the workflow prepares the information and the timing.',
      ],
    },
    workflow: [
      { id: 'trigger', label: 'Trigger', title: 'Enquiry arrives', detail: 'A visitor submits the web enquiry form.', tone: 'trigger' },
      { id: 'record', label: 'Record', title: 'Capture the lead', detail: 'The lead is captured in Airtable and checked for duplicates.', tone: 'record' },
      { id: 'qualify', label: 'Decision', title: 'Classify', detail: 'A classification step sorts the enquiry into Hot, Warm, Cold or Not a fit, with a reason and a draft reply.', tone: 'decision' },
      { id: 'route', label: 'Route', title: 'Alert and schedule', detail: 'Fixed rules decide which staff alert goes out and when follow-up is due.', tone: 'escalation' },
      { id: 'followup', label: 'Handoff', title: 'Follow up', detail: 'The lead receives an acknowledgement; a daily digest lists the follow-ups that are due.', tone: 'default' },
    ],
    result: {
      summary:
        'The workflow is built and has been exercised with test leads, including the acknowledgement email and warm-lead alert shown in the evidence. Detailed path-by-path coverage is still being confirmed.',
      points: [],
    },
    technical: {
      summary:
        'n8n plus an Airtable base, with an LLM step for classification. The classification prompt tells the model to assess only the supplied fields and never to assume budget, ownership or urgency; its output is parsed into a fixed structure (category, reason, next step, draft reply). When the model fails or returns unusable output, a fallback branch sends the lead to manual review. The routing after classification is plain switch logic — no model involvement.',
      dataFlow: [
        'A visitor submits the web enquiry form; the lead is captured in Airtable.',
        'The workflow normalises the fields and checks for duplicates by email address.',
        'The classification step returns a category, a reason, a suggested next step and a draft acknowledgement.',
        'The result is saved to the lead record with a follow-up date set by category.',
        'Routing sends a priority alert for hot leads and a manual-review alert when classification fails; every lead receives an acknowledgement.',
        'A daily digest lists the leads that are due for follow-up.',
      ],
      decisionLogic: [
        'Leads are classified as Hot, Warm, Cold or Not a fit using only the information supplied in the enquiry.',
        'Hot requires an owner or decision-maker, a specific energy problem, a stated budget of at least $5,000 and a timeline of this month or 1–3 months.',
        'Warm means a relevant enquiry with a specific problem where a hot criterion is unmet or unclear; a tenant without owner approval is never hot.',
        'Cold means a vague or exploratory enquiry with no clear problem stated; missing information alone never makes a lead cold.',
        'Not a fit is used only when the enquiry clearly states it is a student project, a vendor, spam, out of area, or not interested — never inferred from missing fields.',
        'The routing is ordinary code: the category decides which staff alert goes out and when follow-up is due (hot immediately, warm after three days, cold after fourteen, not a fit after thirty).',
        'A duplicate check runs before classification, so a repeat enquiry updates the existing record.',
      ],
      testing: [
        'Detailed path-by-path test coverage is being confirmed.',
      ],
      limitations: [
        'Classification quality depends on the details supplied in the enquiry; missing information is treated as unknown, not as a poor fit.',
        'Measured business results are not yet available.',
      ],
    },
  },

  // ─────────────────── 4. SKINCARE RETAILER LEAD GENERATION ───────────────────
  {
    slug: 'skincare-retailer-lead-generation',
    name: 'Lead Generation and Qualification for Skincare Retailers',
    tagline:
      'A prospect research pipeline that discovers potential skincare retailers, checks their own websites for evidence, and applies written qualification rules before writing to Airtable.',
    status: 'progress',
    statusLabel: 'Working prototype',
    statusDetail:
      'A technical-assessment prototype with Serper discovery, website enrichment, source-checked Gemini extraction, deterministic qualification and Airtable write-back. Discovery, deduplication, extraction, qualification and persistence were all exercised across runs; per-lead counts and business results are not published, and no production deployment is claimed.',
    // [CONFIRM] Who was the technical assessment submitted to? (open item 6).
    // Until confirmed, the assessment is described as independent and unnamed.
    statusNote: 'An independent technical assessment prototype, built with demonstration research criteria. It has been run end to end; there is no production deployment and no measured sales or conversion outcomes.',
    cardProblem: 'Finding independent skincare retailers meant repeated searches, manual website checks and copying business details into a prospect list by hand.',
    cardSolution: 'A prototype pipeline that discovers retailers through search, checks their own websites for evidence, extracts structured fields with Gemini, applies deterministic qualification rules and writes the results to Airtable.',
    businessTakeaway: 'A search result is not proof of fit. Evidence from the business\'s own website, checked by rules a person can audit, turns a prospect list into a defensible one.',
    tools: ['n8n', 'serper', 'gemini', 'javascript', 'airtable'],
    repoUrl: 'https://github.com/fareedahadedayo09-prog/fareedahadedayo/tree/main/projects/skincare-retailer-lead-generation',
    timeline: 'Independent technical assessment',
    categories: ['lead-management', 'ai-data'],
    cover: {
      image: '/covers/skincare-lead-generation.png',
      alt: 'Workflow diagram: targeted searches find candidate retailers, each website is checked, duplicates are removed, email and business details are gathered, AI qualification runs, and results are saved to Airtable as qualified, needs review or not a fit.',
    },
    problem: {
      summary:
        'Finding independent multi-brand skincare retailers across several markets requires repeated searches, manual website reviews and copying business details into a structured prospect list.',
      whyItMatters:
        'A search result or snippet does not prove that a business fits the target profile. Qualification needs evidence from the retailer’s own website, consistent rules and a record of why a prospect was accepted, rejected or sent for review.',
      bullets: [
        'Search results can include directories, marketplaces and businesses outside the target profile.',
        'Business models and product ranges need to be checked on the retailer’s own website.',
        'Contact details may be missing, outdated or incorrectly inferred.',
        'Repeated searches can surface the same domain more than once.',
      ],
    },
    solution: {
      summary:
        'An n8n pipeline that discovers candidate retailers through Serper, normalises and deduplicates domains, fetches relevant website pages, uses Gemini 2.5 Flash to structure evidence, validates the extracted fields and applies deterministic qualification rules before writing records to Airtable.',
      automated: [
        'Search for candidate retailers in four target markets (United Kingdom, United States, Canada, Australia), keeping the source of every result.',
        'Reduce website URLs to one standard form per domain and merge duplicates found in the same run.',
        'Check Airtable first, so an existing prospect is updated rather than copied.',
        'Fetch the retailer\'s homepage and up to four relevant pages from the same site.',
        'Ask the AI model to extract business, product, brand and contact fields from those pages only — every value it marks as found must cite the page it came from.',
        'Check the extracted fields against the fetched pages, and retry once when validation fails.',
        'Apply written qualification rules and write the result, the reasons and the contact fields back to Airtable.',
        'Record processing errors and summarise what the run touched.',
      ],
      humanControl: [
        'Prospects with missing or insufficient evidence go to Needs Review rather than being accepted automatically.',
        'The AI model supplies structured evidence; written rules make the final decision, and hard exclusions cannot be overridden by the model.',
        'Email addresses are syntax-checked only — an address is never described as deliverable or verified.',
      ],
    },
    workflow: [
      { id: 'input', label: 'Input', title: 'Build search queries', detail: 'Configurable skincare-retailer queries are prepared for four target markets.', tone: 'trigger' },
      { id: 'discover', label: 'Discovery', title: 'Search with Serper', detail: 'Google organic results become candidate business records with source URLs.', tone: 'default' },
      { id: 'normalise', label: 'Step 1', title: 'Normalise and deduplicate', detail: 'Website URLs are reduced to canonical domains and same-run duplicates are merged.', tone: 'record' },
      { id: 'persist', label: 'Step 2', title: 'Check Airtable', detail: 'Existing domains are matched so records can be updated or created.', tone: 'record' },
      { id: 'enrich', label: 'Enrichment', title: 'Fetch website evidence', detail: 'The homepage and up to four relevant same-site pages are retrieved where accessible.', tone: 'default' },
      { id: 'extract', label: 'AI extraction', title: 'Structure business data', detail: 'Gemini extracts fields from the supplied page text and attaches source URLs.', tone: 'default' },
      { id: 'validate', label: 'Validation', title: 'Check evidence', detail: 'JavaScript checks the output schema, allowed sources and literal evidence, with one retry.', tone: 'decision' },
      { id: 'qualify', label: 'Decision', title: 'Apply qualification rules', detail: 'Deterministic rules classify each candidate as Qualified, Rejected or Needs Review.', tone: 'decision' },
      { id: 'output', label: 'Output', title: 'Update Airtable and summarise', detail: 'Lead records, processing errors and execution counts are written or calculated.', tone: 'record' },
    ],
    result: {
      summary:
        'The workflow was run end to end: discovery, enrichment, evidence validation, deterministic qualification, Airtable persistence and execution summary all executed and produced records. What follows is what was exercised. Per-lead counts, accuracy percentages and business outcomes are not published.',
      points: [
        { text: 'Serper discovery was run across all four target markets and returned candidate businesses from each query set.', state: 'verified' },
        { text: 'Canonical-domain normalisation and same-run duplicate merging were exercised across the runs; no duplicate domains reached the table.', state: 'verified' },
        { text: 'Airtable create and update paths were exercised, and execution logging wrote records for the runs.', state: 'verified' },
        { text: 'Gemini extraction ran against fetched website text, and the validator accepted only output whose values and source URLs were supported by that text.', state: 'verified' },
        { text: 'Deterministic qualification produced all three outcomes — Qualified, Needs Review and Rejected — from the same ruleset.', state: 'verified' },
      ],
    },
    technical: {
      summary:
        'The workflow separates search discovery, domain handling, website evidence collection, AI-assisted extraction, deterministic qualification and Airtable persistence. Gemini 2.5 Flash is called at a low temperature setting (0.1), which keeps the output close to the source text, with Groq running Llama 3.3 70B as a fallback model when Gemini errors or is rate-limited. Gemini does not make the final eligibility decision.',
      dataFlow: [
        'A manual trigger starts four configurable Serper queries, one each for the United Kingdom, United States, Canada and Australia.',
        'Organic results are parsed into provisional company names, URLs, snippets, market labels and discovery sources.',
        'JavaScript normalises URLs, derives canonical domains (one standard form of the website address, so example.com and www.example.com count once) and merges same-batch duplicates while retaining source URLs and snippets.',
        'Airtable is searched for existing canonical domains; the workflow creates new records or updates existing ones.',
        'The workflow fetches each homepage and up to four relevant same-site About, Contact or Brands pages. Bot-protection pages are detected and skipped rather than bypassed.',
        'Page text is assembled with per-page and total character limits, then passed to Gemini as the only permitted evidence source.',
        'Gemini returns structured fields with a status and source URL. A validator checks required fields, allowed URLs, literal evidence for contact details and brands, allowed business models and email syntax; invalid output can be retried once.',
        'Deterministic JavaScript rules apply hard exclusions and require multi-brand retailer evidence, at least two third-party brands, e-commerce evidence, skincare/beauty categories and a target-market country for qualification.',
        'Airtable is updated with the result, contact status and evidence. Separate error records and an execution summary are produced.',
      ],
      decisionLogic: [
        'The target markets are the United Kingdom, United States, Canada and Australia.',
        'Large chains and marketplaces on a starter exclusion list are rejected.',
        'Manufacturers selling their own brand, marketplaces, service providers, businesses outside the target markets and non-skincare categories are rejected when the website evidence supports that classification.',
        'A Qualified result requires a multi-brand retailer model, at least two third-party brands, e-commerce evidence, skincare/beauty product categories and a target-market country.',
        'Missing evidence or invalid extraction produces Needs Review rather than an assumed positive result.',
        'The LLM extracts evidence; deterministic code owns the final decision.',
        'Gemini 2.5 Flash runs at temperature 0.1 to keep extraction close to the source text. Groq (Llama 3.3 70B) is configured as a fallback so a rate limit or model error does not abandon the lead.',
      ],
      validation: [
        'Website URLs are normalised and malformed or non-registrable domains are routed to an error path.',
        'Found fields must cite one of the pages actually fetched.',
        'Found contact names, email addresses, phone numbers and third-party brands are checked against the supplied page text.',
        'Email addresses receive a syntax check only; there is no SMTP, DNS or MX deliverability verification.',
        'Invalid structured extraction can be retried once with the validation errors included.',
      ],
      exceptions: [
        'Serper request failures and empty organic-result sets become explicit error items.',
        'Invalid website URLs are logged rather than silently discarded.',
        'Homepage failures, empty pages and detected bot-protection pages prevent unsupported enrichment.',
        'Insufficient evidence is routed to Needs Review.',
        'Enrichment and processing failures are written to an Airtable error log.',
      ],
      testing: [
        'The workflow export and node configuration were reviewed as part of the assignment handover.',
        'The five capabilities above were exercised end to end. Run-level counts and accuracy percentages are not published for public reporting.',
        'A repeat-run test against an existing Airtable dataset should be documented before claiming idempotent persistence at scale.',
      ],
      limitations: [
        'Search queries and target criteria are configured for independent multi-brand skincare retailers, not arbitrary industries.',
        'Qualification accuracy has not been benchmarked against a hand-reviewed set, so the false-positive and false-negative rate is unknown.',
        'Airtable existing-record lookup and large-dataset performance have not been benchmarked.',
        'Contact email validation is syntactic only and does not prove deliverability.',
        'The workflow works only from publicly accessible website information.',
        'Website fetching is limited to the homepage and up to four candidate pages; some sites may block automated requests or expose content through JavaScript.',
        'The scheduled trigger is disabled; the workflow is run manually.',
        'No outreach messages are sent and no CRM campaign is created.',
      ],
      examplePayload: `{
  "company_name": "Example Skincare Retailer",
  "website": "https://example.com",
  "canonical_domain": "example.com",
  "country": "United Kingdom",
  "qualification_status": "Needs Review",
  "qualification_reason": "Direct evidence for the multi-brand retailer criteria is incomplete."
}`,
    },
    takeaways: [
      {
        title: 'Separate extraction from judgement',
        body: 'The most consequential decision was refusing to let the model decide eligibility. Gemini is confined to reading fetched page text and returning structured fields with a source URL. A JavaScript scoring function owns the verdict. That split means a result can be re-run, argued with and audited — none of which is possible when a model simply returns a yes or no.',
      },
      {
        title: 'Validate the evidence, not just the shape',
        body: 'Schema validation alone would accept a well-formed hallucination. The validator additionally checks that every “found” value appears literally in the page text actually fetched, and that cited URLs are pages the workflow retrieved. Values that fail are dropped rather than stored.',
      },
      {
        title: 'Missing evidence must not become a rejection',
        body: 'Treating absent evidence as a negative signal quietly discards real prospects whose sites are thin or rendered with JavaScript. Routing unknown cases to Needs Review keeps the decision honest and hands the ambiguity to a person instead of guessing.',
      },
      {
        title: 'Design for the quota you actually have',
        body: 'Built on free tiers, the workflow had to survive rate limits rather than assume them away: a batch size of one, a wait between leads, a single retry with validation errors fed back, and a fallback model. Those constraints shaped the architecture more than any feature request did.',
      },
      {
        title: 'Log the failure, not only the success',
        body: 'A workflow that silently drops a lead looks identical to one that found nothing. Writing every stage outcome and error to a log table is the difference between a system you can operate and one you can only hope works.',
      },
    ],
  },

  // ─────────────────── 5. GLOWLAB LIFECYCLE ───────────────────
  {
    slug: 'glowlab-lifecycle',
    name: 'GlowLab — AI-Assisted E-commerce Platform',
    tagline:
      'A fictional skincare storefront with an AI shopping assistant, connected to an abandoned-cart automation prototype. Ongoing work.',
    status: 'progress',
    statusLabel: 'In Progress',
    statusDetail:
      'Ongoing project. The storefront and Lumi assistant are live as a demo; the automation is a prototype still being tested and reviewed.',
    // React storefront confirmed by the owner (December 2026 implementation
    // brief). Keep the case study, project docs and tools page consistent.
    statusNote: 'An ongoing project and a fictional brand. The storefront and assistant run as a public demo; the automation is a prototype still being tested and reviewed.',
    cardProblem: 'Follow-up after an abandoned cart depends on someone noticing, and the same product questions get answered from memory, so replies vary and timing is late.',
    cardSolution: 'A fictional skincare storefront with an AI shopping assistant, connected to a prototype lifecycle engine that stages reminders with consent and suppression checks instead of sending them blind.',
    businessTakeaway: 'Follow-up works only when consent, timing and suppression are decided before a message is prepared. The rules stay deterministic, and ambiguous cases go to a person.',
    tools: ['react', 'make', 'supabase', 'airtable', 'klaviyo', 'llm', 'webhooks'],
    timeline: 'Ongoing project',
    categories: ['ecommerce-ops', 'customer-experience', 'ai-data'],
    heroVisual: {
      image: '/screenshots/glowlab/glowlab-home-desktop.jpg',
      caption: 'The live GlowLab demo storefront',
    },
    hasSimulator: true,
    problem: {
      summary:
        'Follow-up after a customer places an order - or nearly places one - was manual. Abandoned-cart reminders went out late or not at all, post-purchase check-ins were skipped during busy weeks, and messages were sometimes sent to customers who had already bought or opted out.',
      whyItMatters:
        'Missed lifecycle moments are invisible until they show up in retention numbers. Sending an irrelevant reminder to a customer who already bought is worse than not sending anything at all.',
      bullets: [
        'Abandoned-cart follow-up depended on someone noticing.',
        'Post-purchase messages sent inconsistently.',
        'Customers segmented loosely rather than by behaviour.',
        'Opt-outs and recent-purchase suppressions not enforced.',
      ],
    },
    solution: {
      summary:
        'A prototype lifecycle engine in n8n that listens for simulated cart/order events, segments customers by behaviour and schedules messages with exit conditions that prevent embarrassing sends.',
      automated: [
        'Event intake from simulated storefront webhooks.',
        'Customer timeline merge and segmentation rules.',
        'Scheduling of messages with configured delays.',
        'Exit checks: opt-out, recent purchase, duplicate-send suppression.',
      ],
      humanControl: [
        'VIP or conflicting-signal customers are routed to a review queue.',
        'Opt-out immediately suppresses all future automated messages.',
        'Messages are staged to Airtable, not sent, in this prototype.',
      ],
    },
    workflow: [
      { id: 'trigger', label: 'Trigger', title: 'Cart / order event', detail: 'Simulated webhook.', tone: 'trigger' },
      { id: 'identify', label: 'Step 1', title: 'Identify customer', detail: 'Merge into timeline.', tone: 'default' },
      { id: 'segment', label: 'Decision', title: 'Segmentation', detail: 'Rule-based.', tone: 'decision' },
      { id: 'schedule', label: 'Step 2', title: 'Schedule message', detail: 'Wait nodes.', tone: 'default' },
      { id: 'exit', label: 'Exit checks', title: 'Opt-out / recent buy', detail: 'Suppress if needed.', tone: 'decision' },
      { id: 'review', label: 'Output', title: 'Review queue or queue', detail: 'VIP to human, else stage.', tone: 'escalation' },
      { id: 'record', label: 'Record', title: 'Airtable message queue', detail: 'Staged send.', tone: 'record' },
    ],
    result: {
      summary:
        'The prototype demonstrates that event-driven segmentation and exit-check suppression can be handled deterministically with explicit rules, without relying on AI to decide who gets what message.',
      points: [
        { text: 'Fresh abandoned cart schedules a reminder after the configured delay: walkthrough-verified.', state: 'verified' },
        { text: 'Customer who buys mid-sequence is suppressed: walkthrough-verified.', state: 'verified' },
        { text: 'Opt-out honoured before scheduling: walkthrough-verified.', state: 'verified' },
        { text: 'VIP customer routed to review queue: walkthrough-verified.', state: 'verified' },
        { text: 'Live Shopify webhook integration: not started.', state: 'planned' },
        { text: 'Real email (Gmail/ESP) delivery: not started (Airtable staging only).', state: 'planned' },
        { text: 'Timezone-aware scheduling: not started.', state: 'planned' },
      ],
      disclaimer:
        'GlowLab is a fictional brand. This is a working prototype built to demonstrate architecture; it is not connected to a live store and has not processed real customer data.',
    },
    technical: {
      summary:
        'n8n prototype with simulated events, wait nodes for timing, and explicit exit-condition nodes before any message is queued. Messages are staged to an Airtable queue rather than sent, so the prototype can be inspected without sending any customer email.',
      dataFlow: [
        'Simulated events (Tally form triggers standing in for Shopify webhooks) enter the workflow.',
        'Customer-timeline node merges the event against existing records in Airtable.',
        'Segmentation node applies deterministic rules based on order value, recency and tags.',
        'Wait node applies the configured delay (1h abandoned-cart reminder, 24h post-purchase, 7d win-back, etc.).',
        'Exit checks before send: opt-out flag, recent purchase, duplicate-send guard.',
        'Staging node writes the message to Airtable with status = staged.',
      ],
      decisionLogic: [
        'Cart abandoned < 1h does not trigger an immediate reminder (anti-pushiness guard).',
        'A customer who purchases between scheduling and send time is suppressed from the abandoned-cart sequence.',
        'VIP-tagged customers are routed to the review queue rather than receiving automated messages.',
      ],
      validation: [
        'Duplicate-send suppression keyed on customer_id + sequence_id + message_index.',
        'Opt-out flag checked immediately before every send-stage.',
      ],
      exceptions: [
        'Conflicting signals (e.g., cart abandoned + support ticket opened) route to review.',
        'Wait-node interruption on new events is handled via re-filtering at send time.',
      ],
      testing: [
        'Walkthroughs on four scenarios (see result points).',
        'No load testing, no real-store integration.',
      ],
      limitations: [
        'No live Shopify or storefront connection; events are simulated.',
        'Messages are staged in Airtable, not actually sent.',
        'Scheduling is fixed-delay only; no timezone optimisation.',
        'No unsubscribe-management integration.',
        'No analytics or deliverability tracking.',
      ],
      examplePayload: `{
  "event_type": "cart_abandoned",
  "customer_id": "cust_123",
  "event_timestamp": "ISO timestamp",
  "cart_total": 42000,
  "tags": ["first_time_visitor"]
}`,
    },
  },

  // ─────────────────── 6. BACKUP VERIFICATION WORKFLOW ───────────────────
  {
    slug: 'backup-verification-workflow',
    name: 'Backup Verification Workflow',
    tagline:
      'A Python prototype that checks backup records for a target date and flags systems with missing, failed, or unclear backups — synthetic data and mock connectors only.',
    status: 'progress',
    statusLabel: STATUS_LABELS.progress,
    statusDetail:
      'A Python prototype built for a Creare Mind internship assessment. It runs entirely on synthetic data with mock connectors; no real backup system, account or alert channel is connected.',
    statusNote:
      'A prototype built for an internship assessment on synthetic data with mock connectors. No real backup system was checked and no real alert was sent.',
    cardProblem: 'For a target date, a backup can be missing, failed or unclear — and without a check, those gaps stay invisible until someone goes looking.',
    cardSolution: 'A Python prototype that checks synthetic backup records for a target date, classifies each system as OK, FAILED, NEEDS_REVIEW or MISSING, and holds any alert for human approval. Synthetic data and mock connectors, with 9 automated tests.',
    businessTakeaway: 'A check that assumes nothing: every expected system gets a recorded result, unclear records go to a person for review, and no alert leaves without approval.',
    tools: ['python', 'csv', 'unittest', 'git', 'github', 'vercel'],
    repoUrl: 'https://github.com/fareedahadedayo09-prog/backup-verification',
    liveDemoUrl: 'https://backup-verification.vercel.app',
    timeline: 'Internship assessment · Python automation',
    categories: ['python-automation'],
    assessmentFeedback: {
      quote:
        'The sample run correctly classified successful, failed, missing, and review-needed backups. It skipped a duplicate, retried a simulated metadata failure, and held alerts for approval before moving them to the mock outbox. That covers the core simulation well. For the next iteration, include a reproducible local CLI example and keep any live connector test separate from the mock demo.',
      attribution: 'Gowthaman PR, Mentor, Creare Mind internship',
      rating: '5/5.0',
      date: '13 December 2026',
    },
    problem: {
      summary:
        'Backup records for a given date need checking before anyone can say a system is covered. A record can be missing entirely, marked failed, or present but unclear — and a manual look-through is slow and easy to get wrong.',
      whyItMatters:
        'If a missing or failed backup is noticed late, the gap is discovered when it is most expensive. A repeatable check for a target date turns that into a routine, logged decision per system — and reserves human judgement for the unclear cases and for approving any alert.',
      bullets: [
        'A system with no backup record for the target date (MISSING).',
        'A backup recorded as failed (FAILED).',
        'A record that is present but invalid or unclear, so it cannot be trusted (NEEDS_REVIEW).',
        'Duplicates and malformed rows that a manual check can easily miss or double-count.',
      ],
    },
    solution: {
      summary:
        'A Python command-line prototype that reads synthetic backup metadata (CSV) through a mock source, validates and deduplicates the rows, then gives each expected system one decision for the target date. Where a decision is not OK, it prepares an alert and holds it for human approval; approved alerts go only to a local mock outbox.',
      automated: [
        'Read synthetic backup records for one target date through a mock connector, with bounded retries (at most 3 attempts, each logged).',
        'Validate every row — required fields, a known status, a whole-number size and a YYYY-MM-DD date — and keep rejected rows with their reasons.',
        'Skip duplicates, keeping the first record for each system and date, and log the repeats skipped.',
        'Classify each expected system as OK, FAILED, NEEDS_REVIEW or MISSING, and write the decisions, invalid rows and a full run log.',
      ],
      humanControl: [
        'Any system that is not OK holds its alert as PENDING_APPROVAL — nothing is sent without an explicit approval step.',
        'NEEDS_REVIEW systems (present but invalid records) are routed to a person rather than treated as covered.',
        'Approval writes only to a local mock outbox in this prototype; no real alert is sent to anyone.',
      ],
    },
    workflow: [
      { id: 'trigger', label: 'Trigger', title: 'Run for a target date', detail: 'A command-line run checks one target date (2026-12-12 in the sample data).', tone: 'trigger' },
      { id: 'read', label: 'Step 1', title: 'Read through a mock source', detail: 'Backup metadata is read from a synthetic CSV through a mock connector, retrying a transient failure up to 3 times.', tone: 'record' },
      { id: 'validate', label: 'Step 2', title: 'Validate and deduplicate', detail: 'Rows are checked for required fields and a known status; duplicates are skipped, keeping the first record per system and date.', tone: 'decision' },
      { id: 'decide', label: 'Decision', title: 'Decide per system', detail: 'Each expected system gets OK, FAILED, NEEDS_REVIEW or MISSING for the target date.', tone: 'decision' },
      { id: 'approve', label: 'Approval gate', title: 'Hold alerts for approval', detail: 'Systems that are not OK prepare an alert held as PENDING_APPROVAL. Nothing is sent yet.', tone: 'escalation' },
      { id: 'outbox', label: 'Output', title: 'Approved alerts only', detail: 'With explicit approval, the alert is written to a local mock outbox file — no real message is sent.', tone: 'output' },
      { id: 'record', label: 'Record', title: 'Log everything', detail: 'Decisions, invalid rows and every event are written to output files (decisions.csv, invalid_rows.csv, run_log.jsonl).', tone: 'record' },
    ],
    result: {
      summary:
        'Nine automated tests pass (9 of 9), and the sample run on the synthetic data gives the expected decision for every system. The mentor assessment recorded under Assessment feedback independently describes the same sample run.',
      points: [
        { text: 'Validation: a normal row passes; a missing status, an unknown status and a badly formatted date are each rejected (tests T1–T4).', state: 'verified' },
        { text: 'Duplicate handling: a repeated backup is skipped and the first copy kept (T5) — in the sample run, B004 is skipped as a duplicate of crm-db.', state: 'verified' },
        { text: 'Per-system decisions: crm-db and billing-db OK, file-store FAILED, hr-db NEEDS_REVIEW, web-assets MISSING (T6, T9).', state: 'verified' },
        { text: 'Bounded retries: a simulated transient failure succeeds on attempt 2, and retries stop at 3 attempts instead of looping (T7, T8).', state: 'verified' },
        { text: 'Approval gate: alerts are held as PENDING_APPROVAL and reach only the mock outbox after explicit approval.', state: 'verified' },
      ],
      disclaimer:
        'Results are from synthetic data run locally and in the browser demo, against mock connectors. No real backup system was checked and no real alert was sent.',
    },
    technical: {
      summary:
        'One Python program (standard library only: csv, json, argparse, datetime, pathlib, unittest) running a linear pipeline: read through a mock source with retries, validate, deduplicate, decide per expected system, log, then hold for approval. The live demo page repeats the same rules in the browser so the prototype can be run from a link; the Python program remains the main prototype.',
      dataFlow: [
        'A command-line run starts the pipeline for one target date.',
        'Backup metadata is read from a synthetic CSV through a mock source; a retry wrapper makes at most 3 attempts and logs each one.',
        'Rows are validated (required fields, status completed or failed, whole-number size, YYYY-MM-DD date); invalid rows are kept with their reasons.',
        'Duplicates are removed by system and date, keeping the first record.',
        'Each expected system (from a fixed CSV list) receives OK, FAILED, NEEDS_REVIEW or MISSING for the target date.',
        'Decisions, invalid rows and a JSON-lines run log are written to output/.',
        'If any system is not OK, an alert is written as PENDING_APPROVAL; only an explicit approval run writes it to a local mock outbox file.',
      ],
      decisionLogic: [
        'OK only if a valid completed backup exists for the system on the target date.',
        'FAILED if a valid backup exists but its status is failed.',
        'NEEDS_REVIEW if there is no valid backup but an invalid row exists for that system and date — a bad record is routed to a person, not trusted.',
        'MISSING if no row exists for that system and date.',
      ],
      validation: [
        'Required fields: backup_id, system, backup_date, status and size_mb.',
        'Status must be completed or failed; size_mb must be a whole number; backup_date must be YYYY-MM-DD.',
        'Invalid rows are recorded with their problems in invalid_rows.csv rather than silently dropped.',
      ],
      exceptions: [
        'A simulated transient read failure is retried up to 3 attempts; if every attempt fails, the run stops, logs the failure and exits with an error.',
        'Duplicate rows (same system and date) are skipped and logged; the first copy is kept.',
        'Alerts for systems that are not OK are held for approval instead of being sent automatically.',
      ],
      testing: [
        '9 automated tests (unittest), all passing: validation (T1–T4), duplicate handling (T5), per-system decisions (T6), bounded retries (T7–T8) and an end-to-end run (T9).',
        'Scenario runs: the normal run, a simulated failure recovered on attempt 2, repeated runs giving identical decisions, and approval sending only to the mock outbox.',
        'The sample run was also assessed by the internship mentor — see Assessment feedback below.',
      ],
      limitations: [
        'Synthetic data only: the backup log and the expected-systems list are fixed CSV files, and no real backup catalogue is connected.',
        'Only one target date is checked per run.',
        'The approval step is a command-line flag, not an identity check; a real system would need proper authorization for the approver.',
        'Re-running with approval again resends the alert to the mock outbox — the prototype does not check whether an alert was already sent.',
        'The mock outbox is a local file; no real alert channel (email, chat or paging) is connected.',
        'The duplicate rule keys on system and date only; a real system might also need backup IDs or timestamps.',
      ],
      examplePayload: `backup_id,system,backup_date,status,size_mb
B001,crm-db,2026-12-12,completed,2048
B003,file-store,2026-12-12,failed,0
B005,hr-db,2026-12-12,,300`,
    },
  },
]

/* Filter helpers */
export const FILTER_CATEGORIES: Array<{ id: ProjectCategory | 'all'; label: string }> = [
  { id: 'all', label: PROJECT_CATEGORY_LABELS.all },
  { id: 'ecommerce-ops', label: PROJECT_CATEGORY_LABELS['ecommerce-ops'] },
  { id: 'customer-experience', label: PROJECT_CATEGORY_LABELS['customer-experience'] },
  { id: 'lead-management', label: PROJECT_CATEGORY_LABELS['lead-management'] },
  { id: 'ai-data', label: PROJECT_CATEGORY_LABELS['ai-data'] },
  { id: 'python-automation', label: PROJECT_CATEGORY_LABELS['python-automation'] },
]

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function relatedProjects(current: Project, count = 2): Project[] {
  return projects
    .filter((p) => p.slug !== current.slug)
    .map((p) => ({
      project: p,
      score: p.categories.filter((c) => current.categories.includes(c)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((r) => r.project)
}
