/* Simplified user guide. */
window.NLBGuide = [
  {
    "group": "Quick start",
    "title": "Budget, schedule and compare",
    "body": "<ol><li>Build your budget with accounts, sub-accounts and detail lines. Budgeted base is quantity × multiplier × rate; fringes are separate.</li><li>Open Setup → Payments, find a line, and choose Open line → Record / Schedule Payment. For today or earlier choose Schedule or Schedule and mark as paid. Dates alone do not send money or mark anything paid.</li><li>When money is actually paid, choose Mark paid, enter the amount and date, and confirm. Partial payments are supported. Shared historical payments are recorded for the whole installment and allocated across its lines.</li><li>Use Actuals mode on the budget toolbar to compare payment-based Actuals to the budget.</li><li>Keep an external full workspace backup. The app does not send payments, reconcile bank accounts or process payroll.</li></ol>"
  },
  {
    "group": "Quick start",
    "title": "Your existing records",
    "body": "<p>Existing scheduled and partially paid installments remain in Payments and on the calendar. Payment history, contacts, agreements, receipts and other documents remain stored, but contact and document management screens are hidden in the simplified workflow. A budget backup includes referenced contacts and documents; a workspace backup also includes unassigned contacts and their agreements. Protect both because they can contain sensitive information.</p>"
  },
  {
    "group": "How-to guides",
    "title": "Budgets, folders, duplication and the example",
    "body": "<p>Click <b>+ New Budget</b>, enter a title and save. New budgets start blank; the template picker is not enabled. Select a budget from the sidebar. Its title appears between Show Actuals and Export &amp; Share.</p><p>The three dots beside a budget opens Rename, Duplicate, Move to Folder and Delete. Folders organize the sidebar; they are not disk directories. Duplicate creates a separate version and clears its locked Original Total. It copies existing estimates, invoices, payment/refund history and documents—it is not a fresh unpaid budget or an external backup. Document originals get independent storage keys so removing one copy cannot break the other. Vendors remain shared contact-book entries.</p><p>Deleting a whole budget is different from deleting a financial row. Keep a full backup first. Load full example budget creates a fresh fictional sandbox; reopening the app preserves your edits to existing examples.</p>"
  },
  {
    "group": "How-to guides",
    "title": "Navigate Top Sheet → Account → Sub-account → detail line",
    "body": "<p>Top Sheet groups accounts under <b>ATL, BTL, BTL POST and OTHER</b>. An account is a numbered heading inside one of those categories; a sub-account sits inside an account; detail lines contain the individual costs. Click account/sub-account descriptions to open them.</p><p>Breadcrumbs and the back arrow go up a level. Up/down arrows beside the title move to the previous/next account or sub-account. Click number/name fields to edit them; use + Add account, + Add sub-account and + Add line at the relevant level. The footer shows category totals and Grand Total.</p>"
  },
  {
    "group": "How-to guides",
    "title": "Edit amounts, formulas, units and long text",
    "body": "<p>Base cost is <b>QTY × X × RATE</b>. UNIT labels the quantity; it does not multiply the amount. Numeric budget fields accept US-style thousands grouping such as <code>1,250.50</code> and expressions such as <code>1,000*3</code>. Payment forms accept formatted amounts, not arbitrary budget formulas. Currency changes the display symbol; it does not convert amounts.</p><p>Tab / Shift+Tab move right/left; Enter / Shift+Enter move down/up in the same editable field. Enter on the last regular detail row with nothing below adds a regular line and keeps the same column selected. A trailing subtotal is not ignored. QTY/X remove leading zeros on commit: 005 becomes 5; 0.5 stays 0.5.</p><p>Long text expands into an editor below the row while selected and collapses when you move away. Selecting a resolved global restores the original expression. UNIT adapts to its displayed value; a narrow window may need horizontal table scrolling. Setup → Units defines singular/plural labels: exactly 1 uses singular; other quantities use plural.</p>"
  },
  {
    "group": "How-to guides",
    "title": "Reorder, renumber, subtotals and notes",
    "body": "<p>Drag the left six-dot handle to reorder accounts, sub-accounts, lines or subtotals within their current parent. Accounts stay in their Top Sheet category; dragging does not move a row into a different account/sub-account.</p><p>Click the <b># heading → Renumber</b>. Accounts renumber by hundreds within the category, starting from the first account’s hundred or the category default. Sub-accounts start at their account number + 1. Review the proposed range; nested lists are not automatically renumbered.</p><p>+ Add subtotal sums the segment since the previous subtotal or list start, including applied fringes. The circular notes icon opens/collapses a note underneath a line without resizing the columns; it highlights when text exists. Undo/Redo applies to supported budget edits, not posted financial history.</p>"
  },
  {
    "group": "How-to guides",
    "title": "Fringes and groups without double-counting",
    "body": "<p>Setup → Fringes → + Add fringe defines Name, Type and Rate. <b>% of wages</b> applies to the line’s base amount: enter 21.5 for 21.5%, not 0.215. <b>Flat per line</b> adds the amount once per assigned detail line, not per unit. Apply from a row’s six-dot menu → Apply fringes, or the table header’s three-dot menu → Fringes for all/selected lines.</p><p>Applied fringes appear immediately as informational breakdown rows—even at zero rate—and roll up once into totals. Do not add those breakdown amounts again. The manager’s $ Total and Uses show budgeted costs and assigned-line count.</p><p>Setup → Groups creates colored tags. Apply groups from row/header menus; click the colored description bar to adjust a line’s tags. Group totals sum tagged base costs. A line may have several groups, so adding group totals can count it twice. Groups and fringes are assigned to detail lines, not directly to accounts.</p>"
  },
  {
    "group": "How-to guides",
    "title": "Calendar snapshots and date ranges",
    "body": "<p>The Timeline &amp; Calendar tab shows the production timeline above the payment calendar. Scroll the timeline sideways; the calendar displays scoped daily due totals. Select Week, Month, Year, Max or inclusive From / To dates (Max is the default); this same range and the selected history/filter settings control PDF, CSV and .ics downloads on this screen. Week, Month and Year use the current calendar period; Max spans the earliest to latest dated transaction, or the current month if none. Today returns to the current month. The outlined day is today. Scroll through months inside the selected range; select View details or + more to see all entries on crowded days. Outgoing and incoming arrows identify direction; green denotes paid/received and yellow denotes past-due unpaid amounts. Undated items cannot appear.</p><p>Contact dashboards show linked-line allocations without a separate calendar. Use the main calendar to see payment dates. Downloads also has its own calendar date controls. PDF ranges are limited to ten years; CSV and .ics can cover longer ranges.</p><p>.ics is an import-once snapshot, not synchronization. First create a new dedicated calendar in Apple Calendar (File → New Calendar) or Google Calendar (Settings → Add calendar → Create new calendar), then import the file into it. For a replacement snapshot, remove only the old dedicated calendar and import into another new one. The app does not create or delete external calendars; real-device imports need verification.</p>"
  },
  {
    "group": "How-to guides",
    "title": "Import CSV / Movie Magic XML and delete safely",
    "body": "<p>The sidebar <b>Import</b> panel accepts budget/workspace backups, CSV and Movie Magic XML. CSV uses the app’s layout and is not a full-fidelity financial/document backup. XML opens a review: confirm ATL/BTL/BTL POST/OTHER, contingency, fringe definitions, groups, globals and unit plurals/hour-equivalence where offered. Bare codes may lack full definitions; compare imported totals with the original.</p><p>A row’s six-dot menu → Delete this line deletes that row and, for a parent, its children. Header three-dot menu → Delete offers all/current-list or selected rows. Enter confirms; Escape cancels. Financial records or protected document links can block deletion: keep history and use payment corrections, cancellations or archival instead. Ordinary budget deletions can be undone; posted financial history cannot be erased by Undo. Back up before removing a whole budget or doing bulk edits.</p>"
  },
  {
    "group": "How-to guides",
    "title": "Contingency, locked baseline, Find and shortcuts",
    "body": "<p>Click the Top Sheet Contingency summary to set its percentage. Budget contingency includes fringes and is included in Grand Total; cash-flow reserve remains separate from dated payments. <b>Lock Budget</b> saves Grand Total as Original Total; it does not prevent editing or freeze each line. Its baseline variance is distinct from Expected − Budgeted. Re-lock Original replaces the baseline after confirmation; Unlock removes the comparison.</p><p>Find searches the selected budget’s account/sub-account names and detail descriptions. Cmd/Ctrl+N creates a budget; +F toggles Find; +E opens Export &amp; Share; +M opens Setup; +Z undoes supported edits; +Shift+Z redoes. Normal copy/paste works in text fields. Escape closes supported menus/dialogs or cancels confirmation.</p>"
  },
  {
    "group": "How-to guides",
    "title": "Version and manual Mac updates",
    "body": "<p>View version in <b>NO LONGER BUDGET → About</b>. Check for Updates… / How to Update… use guided manual installation, not automatic download/restart.</p><ol><li>Create external full backups of important budgets—or all budgets and contacts.</li><li>Download the release’s <b>arm64.dmg</b> for Apple Silicon Mac.</li><li>Quit with Cmd+Q, open the DMG, drag the app to Applications and choose Replace.</li><li>Reopen from Applications; check About, budgets, payment history and document previews.</li></ol><p>Replacing the application is intended to preserve local data. Do not clear app storage, use an uninstaller or disable macOS security. If blocked, use System Settings → Privacy &amp; Security → Open Anyway if offered. Native Mac installation still requires a real-device check.</p>"
  },
  {
    "group": "How-to guides",
    "title": "Setup, globals and live expressions",
    "body": "<p>Setup opens Globals, Units, Fringes, Groups, Payments, Timeline &amp; Calendar, Cash Flow, Downloads and Currency. Globals store named numbers or expressions; type a name in budget fields and autocomplete helps. Changes propagate to references. Close a manager with ×.</p>"
  },
  {
    "group": "How-to guides",
    "title": "Schedule, edit and pay",
    "body": "<p>In Payments open a line and select Record / Schedule Payment. For today or earlier choose Schedule or Schedule and mark as paid. Add multiple attachments when scheduling or from its row (up to 100 MB per file; storage capacity applies). Delete asks for confirmation; files used elsewhere remain there. Set an amount and due date; each installment is separate. Existing installments stay in place, so review them before scheduling another. An amount above the unscheduled balance requires explicitly confirming it is an additional cost. Existing partial and shared installments remain available. Choose Mark paid to record a full or partial payment; shared payments are allocated across all included lines. This records your confirmation, not an automatic bank transfer. Cancel unpaid preserves paid history. Edit scheduled and Edit paid change scheduled and recorded amounts separately; each requires a reason and preserves edit history. Changes to a shared payment affect all lines; changing an invoice-linked amount or date also updates the invoice. Changing a milestone date or formula amount converts it to a fixed value. Existing refunds and paid records are protected.</p><p>For a $0 line with no outstanding obligations or paid history, Mark $0 as paid records no money or recipient. Undo $0 paid reverses that status.</p>"
  },
  {
    "group": "How-to guides",
    "title": "Actuals mode",
    "body": "<p>Choose Show Actuals to reveal the payment-based Actual column or Hide Actuals to hide it. On each line in Payments, Remaining amount is yet to be paid is checked by default: Actual is the greater of budget including fringes or paid plus outstanding scheduled payments. Uncheck it when no more payments are expected: Actual is paid plus outstanding scheduled amounts, net of refunds and reversals. Partly paid schedules are counted only once. Actual may include money not yet paid. Manual Actuals from prior versions are no longer displayed. The Total is green below budget including fringes, yellow at budget and red above; contingency is excluded. The Total column itself shows base budget; fringes are listed separately. Toggling Actuals or the checkbox does not mark payments paid.</p>"
  },
  {
    "group": "How-to guides",
    "title": "Timeline, calendar and cash flow",
    "body": "<p>The production timeline shows phases, custom milestones and funding. Payment dates appear on the calendar. Existing milestone-relative payment dates still follow their milestones unless changed to a fixed date. Calendar filters and date ranges control its display and exports. Cash flow is a forecast, not bank reconciliation; expected funding is not money received.</p>"
  },
  {
    "group": "How-to guides",
    "title": "Downloads and backups",
    "body": "<p>In Export &amp; Share, check <b>Actuals column</b> to include payment-based Actuals at the right in budget PDF, CSV and Excel. This is independent of the on-screen Actuals toggle. Actuals include paid and scheduled payments and fringes, exclude contingency, and use a budget floor while more payments are expected. Color PDF and Excel retain comparison colors and group markers; CSV cannot store colors. Black &amp; white makes a monochrome PDF. Orientation and color have labeled icons; the three Aa choices set PDF text size.</p><p>Downloads offers payment reports and full budget or workspace backups. The Production report PDF covers the whole current budget, payment history, saved documents and referenced contact agreements, including sensitive and archived material. PDF, PNG, JPEG and text are rendered when possible; other files are listed and embedded as originals. Missing, unreadable or unrenderable files are identified. A compatible PDF viewer may be needed to open embedded files. Review before sharing; the PDF is not a restorable backup. Payment reports can include previously saved contact information. A budget backup includes its payment history, documents and referenced contacts. A workspace backup additionally includes all budgets, folders, and unassigned contacts and agreements. Both can contain sensitive data. Test restoration on a separate copy. Calendar PDF, CSV and .ics downloads are in Timeline &amp; Calendar. A calendar file is a snapshot, not live sync.</p>"
  },
  {
    "group": "FAQ & troubleshooting",
    "title": "What happened to vendors, crew, cast and files?",
    "body": "<p>Their management screens are hidden for now, not deleted. Existing contacts, agreements and payment documents remain stored and included in the applicable full backups. Payment attachments can be added and deleted in the payment view; full document and contact management is not available in this simplified view.</p>"
  },
  {
    "group": "FAQ & troubleshooting",
    "title": "Why does my amount exceed the unscheduled balance?",
    "body": "<p>Existing plans, including partially paid or shared installments, may already cover the line. Review them first. Only confirm an additional cost when it is genuinely separate, not the same bill twice.</p>"
  },
  {
    "group": "FAQ & troubleshooting",
    "title": "Does an Actual mark a payment as paid?",
    "body": "<p>No. Actual includes paid and outstanding scheduled amounts, but scheduled amounts are not automatically marked paid. Toggling Actuals or the checkbox does not mark payments paid; confirming payment is explicit.</p>"
  },
  {
    "group": "FAQ & troubleshooting",
    "title": "Can I record a new refund?",
    "body": "<p>Existing refunds and history are preserved. In payment history, choose Record refund for money actually received back. A correction/reversal is for a mistaken posting, not a real refund. Tracking a new expected refund and receipt management are not available in this simplified view.</p>"
  },
  {
    "group": "FAQ & troubleshooting",
    "title": "Where is my data?",
    "body": "<p>Data is stored locally on this computer. Export and test a full workspace backup to protect budgets, contacts, payment history and original files. If saving fails, do not quit before exporting a backup.</p>"
  },
  {
    "group": "FAQ & troubleshooting",
    "title": "Can I buy the developers a coffee?",
    "body": "<p>The support button is not active. No payment page opens.</p>"
  }
];
