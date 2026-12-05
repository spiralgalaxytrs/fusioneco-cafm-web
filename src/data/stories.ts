/**
 * Problem → solution story for each solution and industry page.
 *
 * Copy is taken from the existing page data (solutions.ts / industries.ts / en.json) and the
 * platform deck (platform.ts). Each entry only re-arranges those sources; it adds no new claims.
 */
import type { ShotKey, Tone } from './platform';

export type PartKey = 'bms' | 'fm' | 'dt' | 'tagging' | 'c2o' | 'ai';

export const PART_META: Record<PartKey, { label: string; tone: Tone }> = {
    bms: { label: 'Facility utilities · BMS', tone: 'sky' },
    fm: { label: 'Facility management · FM', tone: 'teal' },
    dt: { label: 'Digital twin · DT', tone: 'indigo' },
    tagging: { label: 'Asset tagging', tone: 'amber' },
    c2o: { label: 'Construction to operations · C2O', tone: 'emerald' },
    ai: { label: 'AI · suggests, people decide', tone: 'violet' },
};

export interface SolutionStory {
    part: PartKey;
    tone: Tone;
    /** Short name used in breadcrumbs, cards and anchors. */
    name: string;
    /** One-line value statement for cards. */
    summary: string;
    /** What goes wrong without it. */
    challenge: string;
    challengePoints: string[];
    /** How the platform handles it — deck facts. */
    approach: string[];
    inPractice: string;
    shots: ShotKey[];
    /** Short outcomes, each drawn from the deck or existing copy. */
    outcomes: { title: string; desc: string }[];
}

export const SOLUTION_STORIES: Record<string, SolutionStory> = {
    'cafm-software': {
        part: 'fm',
        tone: 'teal',
        name: 'CAFM Software',
        summary: 'Assets, requests, work orders, planned maintenance, permits, stock and reports in one facility management platform.',
        challenge: 'Most facility teams still run buildings on disconnected tools, so nobody sees the same version of a building, an asset or a job.',
        challengePoints: ['Spreadsheets and manual logs everywhere', 'WhatsApp groups for maintenance requests', 'No real-time visibility into operations', 'Manual vendor coordination and tracking'],
        approach: [
            'Every record hangs off one tree — building, floor, zone, space and asset — so data is shared, not copied.',
            'Work moves through the same steps whether it starts as a tenant request, an alarm or a planned task.',
            'Closing a work order updates the asset’s history, cost and health score, and feeds the reports.',
            'Ready-made reports and benchmarking compare SLA compliance, PM completion and backlog across periods.',
        ],
        inPractice: 'A supervisor checks the unassigned and overdue counts at the start of each shift and rebalances work between technicians using the per-technician chart.',
        shots: ['workOrders', 'portfolio', 'benchmarking'],
        outcomes: [
            { title: 'One building record', desc: 'Data is entered once and used everywhere.' },
            { title: 'Work tracked end to end', desc: 'From request to closed work order, with cost and history on the asset.' },
            { title: 'Attention first', desc: 'Portfolio views put the buildings with overdue work and critical alerts at the top.' },
            { title: 'Every change recorded', desc: 'Approvals and controls are logged with who made them and when.' },
        ],
    },
    'preventive-maintenance': {
        part: 'fm',
        tone: 'teal',
        name: 'Preventive Maintenance',
        summary: 'Planned maintenance on a schedule, so equipment is serviced before it fails — with work orders, checklists and on-time tracking.',
        challenge: 'When maintenance is only reactive, equipment fails before anyone looks at it and statutory tasks slip without notice.',
        challengePoints: ['Delayed response to equipment failures', 'No view of what is due this week', 'Statutory and critical tasks missed', 'Repair-or-replace decisions made without history'],
        approach: [
            'Plans show active and overdue tasks, and what is due this week and in the next seven days.',
            'The on-time rate shows the share of planned tasks done by their due date, this month and over all time.',
            'Inspection templates — such as a monthly fire safety check — are assigned to staff and kept as responses.',
            'One schedule shows preventive tasks, reactive tickets, work orders and annual maintenance by month, week or day.',
        ],
        inPractice: 'Plans can be drafted with AI and viewed as a calendar or board. Statutory and critical tasks can be filtered so they are never missed.',
        shots: ['preventive', 'schedule', 'assetMaintenance'],
        outcomes: [
            { title: 'Serviced before failure', desc: 'Planned work runs on a schedule instead of waiting for a breakdown.' },
            { title: 'On-time rate visible', desc: 'Due-versus-done is tracked monthly and over all time.' },
            { title: 'Nothing statutory missed', desc: 'Critical and statutory tasks can be filtered out on their own.' },
            { title: 'History per asset', desc: 'Each asset shows planned work, repair requests and full service history.' },
        ],
    },
    'iot-energy-management': {
        part: 'bms',
        tone: 'sky',
        name: 'IoT Energy Management',
        summary: 'Every meter floor by floor, HVAC occupancy checks, solar, backup power and carbon by scope — from live BMS readings.',
        challenge: 'Without metering by floor and equipment, energy waste — like AC running in empty rooms — stays invisible until the bill arrives.',
        challengePoints: ['High energy costs without monitoring or optimization', 'AC units running when nobody is there', 'Sub-meters double-counted in building totals', 'Emissions figures assembled by hand'],
        approach: [
            'All energy meters for a building in one place, placed on the floor where they are installed, with trends over any window.',
            'A one-time meter setup marks the main meter and sub-meters, so totals add up and “Unmetered” use is visible.',
            'The HVAC occupancy check compares run time with room occupancy: hours run in an empty room and the energy that cost.',
            'Carbon analytics turns energy and fuel use into Scope 1, 2 and 3 emissions, with a CSRD/ESRS-format report.',
        ],
        inPractice: 'The AI note on the HVAC page gives a concrete suggestion — for example switching a unit off or setting it back to 27 °C after 15 minutes of no occupancy.',
        shots: ['energy', 'hvacAc', 'carbon'],
        outcomes: [
            { title: 'Waste made visible', desc: 'Compare floors, then check whether use happens at night or in working hours.' },
            { title: 'Totals you can trust', desc: 'Main and sub-meters are set up once, so nothing is double-counted.' },
            { title: 'Comfort kept in view', desc: 'Feel temperature and CO₂ per room sit next to the energy pages.' },
            { title: 'Emissions by scope', desc: 'Annual figures per scope, compared with the year before.' },
        ],
    },
    'asset-management': {
        part: 'tagging',
        tone: 'amber',
        name: 'Asset Management',
        summary: 'The asset register, an Asset 360 page per asset, QR labels and device mapping so live readings follow each asset.',
        challenge: 'An asset in the register and a device in the BMS are two separate records — so condition, history and live readings rarely meet on one page.',
        challengePoints: ['Asset data spread across files and systems', 'Warranties expiring unnoticed', 'Technicians searching for equipment by name', 'Live readings not tied to the asset'],
        approach: [
            'The register shows total, in-use and retired assets, purchase and book value, and what needs a look.',
            'Asset 360 gives a health score out of 100 with its reasons, remaining useful life and chance of failure in 30 days.',
            'A three-step device mapping wizard — discover, map, validate and publish — links device points to standard parameters.',
            'Print-ready QR label sheets let technicians scan equipment on site to open its record.',
        ],
        inPractice: 'Before a budget review, the team filters for poor-condition assets with expired warranties to build a replacement list.',
        shots: ['asset360', 'assetRegister', 'pointMapping'],
        outcomes: [
            { title: 'One page per asset', desc: 'Faults, last service and warranty in one place.' },
            { title: 'Readings follow the asset', desc: 'One permanent binding code keeps history with the right equipment.' },
            { title: 'Scan, don’t search', desc: 'QR labels open the asset record on a phone.' },
            { title: 'Replacement lists from data', desc: 'Filter by condition, criticality, warranty or PM status and export.' },
        ],
    },
    'vendor-management': {
        part: 'fm',
        tone: 'teal',
        name: 'Vendor Management',
        summary: 'Assign work to vendors and technicians, track SLAs and keep purchase orders, quotes and invoices tied to the work.',
        challenge: 'When vendor coordination is manual, SLAs, costs and who has to act next are tracked in people’s inboxes.',
        challengePoints: ['Manual vendor coordination and SLA tracking', 'Costs not traced back to work orders', 'Unclear who has to act next', 'Invoices checked line by line'],
        approach: [
            'Work orders carry a category, priority, due date and response time target, with SLA breaches counted.',
            'Purchase orders show status, value and a “Waiting on” column that names who has to act next.',
            'Purchasing lives in the same platform, so costs trace back to work orders and assets.',
            'The Invoice Agent checks invoices against quotes and price lists and flags odd pricing before payment.',
        ],
        inPractice: 'Finance reviews only the invoices the agent flags, with expected and actual figures side by side, instead of checking every line by hand.',
        shots: ['workOrders', 'purchaseOrders', 'invoices'],
        outcomes: [
            { title: 'SLAs in plain view', desc: 'Response-time breaches and overdue work counted per building.' },
            { title: 'Costs traced', desc: 'Purchase orders and invoices tie back to work orders and assets.' },
            { title: 'Next action named', desc: 'Every order shows who it is waiting on.' },
            { title: 'Exceptions only', desc: 'The Invoice Agent flags odd pricing; clean invoices are not listed.' },
        ],
    },
    'camera-health-monitoring': {
        part: 'bms',
        tone: 'sky',
        name: 'Camera Health Monitoring',
        summary: 'A health view of every camera: a recent picture, an online check and a count of cameras that have stopped updating.',
        challenge: 'A camera that has gone dark is usually noticed only when footage is needed — and checking coverage means opening the video system.',
        challengePoints: ['Cameras going offline unnoticed', 'Coverage checked by opening the video system', 'Late or frozen pictures missed', 'Security compliance hard to evidence'],
        approach: [
            'A recent picture from each camera, refreshed about every 30 seconds, labelled with the camera name and last check time.',
            'Each camera shows whether it answered at the last check, so a camera that has gone dark is noticed straight away.',
            'Cameras whose pictures fall more than 30 minutes behind the others are counted at the top of the page.',
            'CCTV sits next to fire, intrusion, lifts and IT racks in the same utilities view.',
        ],
        inPractice: 'Security does not have to open the video system to check coverage. One look shows which cameras are online and whether any have stopped updating.',
        shots: ['cctv', 'utilitiesHome', 'intrusionPanel'],
        outcomes: [
            { title: 'Dark cameras spotted', desc: 'The online check flags a camera as soon as it stops answering.' },
            { title: 'Late pictures counted', desc: 'Stale feeds are surfaced at the top of the page.' },
            { title: 'No extra system to open', desc: 'Coverage is checked from the facility platform.' },
            { title: 'Security in context', desc: 'CCTV status sits with the other life-safety systems.' },
        ],
    },
    'smart-building-management': {
        part: 'bms',
        tone: 'sky',
        name: 'Smart Building Management',
        summary: 'Live readings from every building system through BACnet and other connections, with alarms, history and safe controls.',
        challenge: 'Building systems report into separate panels, so nobody can tell in seconds whether anything in the building needs a closer look.',
        challengePoints: ['No real-time visibility into operations', 'Dead sensors that nobody notices', 'Each system checked in its own tool', 'Readings not linked to assets or rooms'],
        approach: [
            'The utilities home shows one card per system — AHU, water tank, fire panel, generator, UPS, CCTV, comfort and lifts.',
            'The Utility Explorer lists every device the BMS knows, with its latest readings and whether it is online.',
            'Connections to BACnet systems and other data sources are tested with one click and linked to buildings.',
            'Where a device allows it, admins switch equipment on or off; every change is recorded with who and when.',
        ],
        inPractice: 'When a building is added, IT adds its BMS connection, tests it and links it to the building. The utility pages then fill in on their own.',
        shots: ['utilitiesHome', 'utilityExplorer', 'integrations'],
        outcomes: [
            { title: 'Status in seconds', desc: 'A card turning to “Attention” is the cue to open that system.' },
            { title: 'Dead sensors found', desc: 'Offline or zero-reporting devices are easy to spot before sending someone to site.' },
            { title: 'Plain-language notes', desc: 'A short AI note says what is normal and what needs attention.' },
            { title: 'Safe controls', desc: 'Only on/off points can be controlled, and every change is logged.' },
        ],
    },
    /* Hidden module — uncomment to restore
    'digital-twin': {
        part: 'dt',
        tone: 'indigo',
        name: '3D Digital Twin',
        summary: 'The building as a 3D model from its BIM files, with live status, work orders and faults shown at each asset’s real place.',
        challenge: '“AHU-3 is in alarm” means little until you can see where it sits and what is around it — and hidden services are only found by opening ceilings.',
        challengePoints: ['Faults reported without location context', 'Technician routes planned by guesswork', 'Revised contractor models checked by eye', 'Hidden services unknown on site'],
        approach: [
            'Each linked asset shows a marker at its real position; layers switch live status, work orders, faults and health on and off.',
            'Several discipline models — architecture, structure, HVAC and plumbing — load together, with sections and measurements.',
            'Guided tours plan a walking route from open work orders, alarms and maintenance status, weighted by criticality.',
            'Model compare lists elements added, removed or changed between two uploads, side by side in 3D.',
        ],
        inPractice: 'A technician can point a phone at a ceiling and see the pipes and ducts behind it, taken from the model, before opening anything up.',
        shots: ['digitalTwin', 'guidedTour', 'twinModels'],
        outcomes: [
            { title: 'Faults in place', desc: 'Status and open work appear at the asset’s real position.' },
            { title: 'Routes from real work', desc: 'Each stop says why it is on the route.' },
            { title: 'Changes confirmed', desc: 'Model diffs show only the agreed changes were made.' },
            { title: 'AR on site', desc: 'Positioning boards line the model up with the real room.' },
        ],
    },
    */
    'ai-agents': {
        part: 'ai',
        tone: 'violet',
        name: 'AI Agents & Intelligence',
        summary: 'AI that drafts, ranks and explains — work orders from a sentence, plain-language notes, invoice checks and snag triage — while people decide.',
        challenge: 'Routine admin — filling forms, checking invoices, triaging defects — takes time away from the work itself, but nobody wants AI changing records unchecked.',
        challengePoints: ['Forms that need exact asset codes', 'Every invoice line checked by hand', 'Long defect lists with no priority', 'Readings that need an expert to interpret'],
        approach: [
            'Describe a problem, record a voice note or add a photo — the work order form fills itself from your own records.',
            'A short AI note on each utility page says what is normal and what needs attention; violet marks AI text.',
            'The Invoice Agent flags odd pricing; snag triage groups defects by area and trade and suggests what to fix first.',
            'Nothing is saved until a person checks it. AI suggests; it never changes data on its own.',
        ],
        inPractice: 'A technician on site can raise a complete work order in under a minute, without knowing the exact asset code or how the form is laid out.',
        shots: ['createWorkOrderAi', 'guidedTour', 'snags'],
        outcomes: [
            { title: 'Faster data entry', desc: 'Forms are filled from a sentence, a voice note or a photo.' },
            { title: 'Exceptions surfaced', desc: 'Only flagged invoices and prioritised snags need attention.' },
            { title: 'Clear AI labelling', desc: 'Violet is used only for AI, so it is always clear what AI wrote.' },
            { title: 'People decide', desc: 'AI drafts, ranks and explains; it does not change records on its own.' },
        ],
    },
    'permit-to-work': {
        part: 'fm',
        tone: 'rose',
        name: 'Permit to Work',
        summary: 'Digital permits for risky work, an isolation register and a “four eyes” rule enforced by the system.',
        challenge: 'Risky work — hot work, electrical, confined space, work at height — must only start when the right checks and approvals are in place.',
        challengePoints: ['Paper permits that are hard to track', 'Expired permits still open on site', 'Isolations not verified before work', 'Approvals that depend on habit'],
        approach: [
            'Each permit moves through draft, awaiting approval, ready to issue, live, suspended and close-out on a board.',
            'Expired permits that are still open are flagged in red; an emergency stop suspends live work at once.',
            'The isolation register records each locked-off point, who made it, who verified it dead, and the permit it protects.',
            'The person who asks for a permit cannot approve it, and the approver cannot issue it.',
        ],
        inPractice: 'Before signing off a permit, the supervisor checks that every isolation on it is locked and verified, and nothing is left “awaiting verification”.',
        shots: ['permitToWork', 'isolations', 'snags'],
        outcomes: [
            { title: 'Four eyes, enforced', desc: 'Separation of request, approval and issue is built in.' },
            { title: 'Live work stoppable', desc: 'One emergency stop suspends live permits at once.' },
            { title: 'Isolations proven', desc: 'Every lock is verified and tied to its permit.' },
            { title: 'Full record', desc: 'Each step is recorded with who and when.' },
        ],
    },
    'procurement-management': {
        part: 'fm',
        tone: 'amber',
        name: 'Procurement & Inventory',
        summary: 'Spare parts, purchase orders, quotes and invoices tracked in the same platform, so costs trace back to work orders and assets.',
        challenge: 'When stock and buying live outside the maintenance system, nobody can trust stock levels or trace what a repair really cost.',
        challengePoints: ['Stock levels that cannot be trusted', 'Parts reordered too late', 'Purchase costs disconnected from work', 'Invoices checked line by line'],
        approach: [
            'Each spare part shows category, quantity on hand, minimum level and stock status.',
            'Stock is never overwritten — every change is a recorded transaction, like a bank statement.',
            'Purchase orders and quotes move through clear statuses, with emergency orders marked.',
            'The Invoice Agent checks invoices against quotes and price lists and flags odd pricing.',
        ],
        inPractice: 'When a part drops below its minimum level, the store keeper raises a purchase request, and the goods receipt adds the stock back when it arrives.',
        shots: ['inventory', 'purchaseOrders', 'invoices'],
        outcomes: [
            { title: 'Stock you can trust', desc: 'Levels are the total of recorded transactions.' },
            { title: 'Reorder on time', desc: 'Minimum levels trigger purchase requests.' },
            { title: 'Costs traced', desc: 'Buying links back to work orders and assets.' },
            { title: 'Money in view', desc: 'Billed, collected, outstanding and overdue at the top of invoices.' },
        ],
    },
    /* Hidden module — uncomment to restore
    'construction-to-operations': {
        part: 'c2o',
        tone: 'emerald',
        name: 'Construction-to-Operations',
        summary: 'Validate the contractor’s model against rule packs, score readiness from data, and hand over only when the criteria are met.',
        challenge: 'New buildings often reach operations with missing serial numbers, lost warranties and arguments about whether the building is “nearly ready”.',
        challengePoints: ['Handover data with missing fields', 'Readiness judged by opinion', 'Work-in-progress data leaking into operations', 'Deliverables tracked in spreadsheets'],
        approach: [
            'Six stages — plan, deliver, validate, register, verify, hand over — give every screen a clear place in the process.',
            'Rule packs are data, not code: teams change what is checked without waiting for a software release.',
            'One readiness score out of 100, built from six weighted parts and calculated from live data, never typed in.',
            'The certificate is issued when criteria are met; on issue, data is frozen and maintenance is set up from warranty dates.',
        ],
        inPractice: 'Instead of arguing about whether the building is “nearly ready”, the team works on the gap that adds the most points to the readiness score.',
        shots: ['c2oReadiness', 'c2oValidation', 'handover'],
        outcomes: [
            { title: 'Clean register on day one', desc: 'Elements that pass the rules become the asset register.' },
            { title: 'Readiness from data', desc: 'Gaps are ranked by how many points closing them would add.' },
            { title: 'Verified on site', desc: 'QR scans confirm assets are installed and match the register.' },
            { title: 'Honest handover', desc: 'Any waived exception is printed on the certificate.' },
        ],
    },
    */
    'access-control': {
        part: 'bms',
        tone: 'rose',
        name: 'Access Control',
        summary: 'Doors, grants, entry events and alarms, plus an emergency muster headcount — alongside the other building security systems.',
        challenge: 'Access, intrusion and CCTV usually sit in separate systems, so in an emergency it is hard to know who is still inside.',
        challengePoints: ['Door alarms handled in isolation', 'Forced or held-open doors missed', 'No live headcount in an emergency', 'Mixed vendors across sites'],
        approach: [
            'Control which person or card may open which door, and at what times.',
            'A log of every door entry, plus alarms for forced doors or doors held open.',
            'Live headcount of who is in the building and who has reached the assembly point.',
            'Intrusion panels show every zone with its status and latest event in the same security view.',
        ],
        inPractice: 'In an emergency, muster shows exactly who is still in the building and who has reached the assembly point.',
        shots: ['intrusionPanel', 'cctv', 'firePanel'],
        outcomes: [
            { title: 'Who is inside', desc: 'Live headcount during an emergency.' },
            { title: 'Alarms in context', desc: 'Door events sit with intrusion, fire and CCTV.' },
            { title: 'Mixed estates', desc: 'More than one access-control vendor in one place.' },
            { title: 'No rip-and-replace', desc: 'Existing access-control systems are connected, not replaced.' },
        ],
    },
};

export function getSolutionStory(slug: string): SolutionStory {
    return SOLUTION_STORIES[slug];
}

/* ---------- Industries ---------- */

export interface IndustryStory {
    name: string;
    tone: Tone;
    shot: ShotKey;
    /** Solution slug for each pain point / solution pair, in the same order as industries.ts. */
    pairLinks: string[];
    inPractice: { role: string; text: string };
    /** Systems chain for the "connect existing infrastructure" strip. */
    flow: { title: string; desc: string }[];
}

export const INDUSTRY_STORIES: Record<string, IndustryStory> = {
    'commercial-real-estate': {
        name: 'Commercial Real Estate',
        tone: 'teal',
        shot: 'portfolio',
        pairLinks: ['cafm-software', 'smart-building-management', 'preventive-maintenance', 'vendor-management'],
        inPractice: { role: 'Portfolio manager', text: 'A portfolio manager uses the building systems page to decide which building to visit or call first, based on overdue work and critical alerts rather than guesswork.' },
        flow: [
            { title: 'Buildings', desc: 'Every property in one hierarchy' },
            { title: 'BMS', desc: 'Energy, HVAC and occupancy readings' },
            { title: 'CAFM', desc: 'Work orders and PPM' },
            { title: 'Vendors', desc: 'SLAs and purchasing' },
            { title: 'Portfolio view', desc: 'Attention-first dashboard' },
        ],
    },
    'shopping-malls': {
        name: 'Shopping Malls',
        tone: 'rose',
        shot: 'serviceRequests',
        pairLinks: ['vendor-management', 'cafm-software', 'iot-energy-management', 'camera-health-monitoring'],
        inPractice: { role: 'Helpdesk', text: 'Tenants raise requests through a shared link without logging in. The helpdesk works down the “Needs triage” list each morning and converts each valid request into a work order.' },
        flow: [
            { title: 'Tenants', desc: 'Public request link' },
            { title: 'Helpdesk', desc: 'Triage and priority' },
            { title: 'Vendors', desc: 'Work orders with SLAs' },
            { title: 'Utilities', desc: 'HVAC and energy' },
            { title: 'CCTV', desc: 'Camera health' },
        ],
    },
    'hospitals-healthcare': {
        name: 'Hospitals & Healthcare',
        tone: 'sky',
        shot: 'asset360',
        pairLinks: ['preventive-maintenance', 'cafm-software', 'asset-management', 'preventive-maintenance'],
        inPractice: { role: 'Technician', text: 'A technician opening Asset 360 before a job sees the asset’s past faults, last service and warranty in one place, without searching through files.' },
        flow: [
            { title: 'Critical assets', desc: 'Criticality and condition' },
            { title: 'Asset 360', desc: 'Health score and history' },
            { title: 'PPM', desc: 'Statutory tasks filtered' },
            { title: 'Utilities', desc: 'Comfort, air and IT racks' },
            { title: 'Reports', desc: 'Compliance packs' },
        ],
    },
    'hotels-hospitality': {
        name: 'Hotels & Hospitality',
        tone: 'amber',
        shot: 'hvacAc',
        pairLinks: ['preventive-maintenance', 'iot-energy-management', 'preventive-maintenance', 'cafm-software'],
        inPractice: { role: 'Engineering', text: 'The HVAC page compares run time with room occupancy, and its AI note suggests switching a unit off or setting it back after a period of no occupancy.' },
        flow: [
            { title: 'Rooms', desc: 'Spaces in one hierarchy' },
            { title: 'HVAC', desc: 'Occupancy check per unit' },
            { title: 'Requests', desc: 'Guest issues to work orders' },
            { title: 'PPM', desc: 'Planned maintenance' },
            { title: 'Energy', desc: 'Floor-by-floor meters' },
        ],
    },
    'government-facilities': {
        name: 'Government Facilities',
        tone: 'indigo',
        shot: 'benchmarking',
        pairLinks: ['cafm-software', 'preventive-maintenance', 'cafm-software', 'cafm-software'],
        inPractice: { role: 'Facilities manager', text: 'A manager who needs a monthly summary sets it up once as a scheduled report, and it is delivered on that schedule without anyone building it again.' },
        flow: [
            { title: 'Portfolio', desc: 'Buildings and sites' },
            { title: 'Assets', desc: 'Register and lifecycle' },
            { title: 'PPM', desc: 'Planned and statutory work' },
            { title: 'Documents', desc: 'Expiring compliance flagged' },
            { title: 'Reports', desc: 'Benchmarking and packs' },
        ],
    },
    'fm-companies': {
        name: 'FM Companies',
        tone: 'emerald',
        shot: 'workOrders',
        pairLinks: ['cafm-software', 'vendor-management', 'vendor-management', 'cafm-software'],
        inPractice: { role: 'Supervisor', text: 'A supervisor checks the unassigned and overdue counts at the start of each shift and rebalances work between technicians using the per-technician chart.' },
        flow: [
            { title: 'Clients', desc: 'Buildings per portfolio' },
            { title: 'Requests', desc: 'Public links and helpdesk' },
            { title: 'Dispatch', desc: 'Skills and workload' },
            { title: 'SLA', desc: 'Breaches and backlog' },
            { title: 'Reports', desc: 'Scheduled client reports' },
        ],
    },
    'banks': {
        name: 'Banks',
        tone: 'violet',
        shot: 'cctv',
        pairLinks: ['cafm-software', 'camera-health-monitoring', 'smart-building-management', 'preventive-maintenance'],
        inPractice: { role: 'Branch operations', text: 'The branch operations team opens the CCTV page each morning to confirm every camera is online, and any camera that has dropped out becomes a work order for the security contractor.' },
        flow: [
            { title: 'Branches', desc: 'Every branch and ATM site' },
            { title: 'Security', desc: 'CCTV and intrusion panels' },
            { title: 'Critical power', desc: 'UPS, generator, IT racks' },
            { title: 'PPM', desc: 'Planned and statutory work' },
            { title: 'Reports', desc: 'Audit-ready packs' },
        ],
    },
    'residential-communities': {
        name: 'Residential Communities & Housing Complexes',
        tone: 'emerald',
        shot: 'waterPump',
        pairLinks: ['cafm-software', 'smart-building-management', 'iot-energy-management', 'vendor-management'],
        inPractice: { role: 'Community manager', text: 'Residents report a leak or a lift fault through a shared link. The community manager sees it as a request, converts it to a work order for the right contractor and tracks it to close.' },
        flow: [
            { title: 'Blocks & units', desc: 'Every building in one hierarchy' },
            { title: 'Residents', desc: 'Public request link' },
            { title: 'Shared plant', desc: 'Pumps, tanks and lifts' },
            { title: 'Utilities', desc: 'Common-area energy and water' },
            { title: 'Vendors', desc: 'Work orders with SLAs' },
        ],
    },
    'educational-institutions': {
        name: 'Educational Institutions',
        tone: 'amber',
        shot: 'airQuality',
        pairLinks: ['cafm-software', 'smart-building-management', 'iot-energy-management', 'preventive-maintenance'],
        inPractice: { role: 'Campus facilities', text: 'The campus facilities team checks the CO₂ page during the school day and sends a technician to any classroom whose air quality has gone past its limit.' },
        flow: [
            { title: 'Campuses', desc: 'Buildings, floors and rooms' },
            { title: 'Classrooms', desc: 'CO₂ and comfort per room' },
            { title: 'HVAC', desc: 'Occupancy check per unit' },
            { title: 'Inspections', desc: 'Fire safety and statutory' },
            { title: 'Reports', desc: 'Energy and compliance' },
        ],
    },
};

/** Map the module names used in industries.ts to solution pages. */
export const MODULE_LINKS: Record<string, string> = {
    'CAFM & PPM': '/solutions/cafm-software',
    'IoT Energy Monitoring': '/solutions/iot-energy-management',
    'IoT Energy': '/solutions/iot-energy-management',
    'Asset Management': '/solutions/asset-management',
    'Vendor Management': '/solutions/vendor-management',
    'Vendor & Technician Management': '/solutions/vendor-management',
    'Camera Monitoring': '/solutions/camera-health-monitoring',
    'Complaint Management': '/solutions/cafm-software',
    'Compliance Tracking': '/solutions/preventive-maintenance',
    'Compliance': '/solutions/preventive-maintenance',
    'Reactive Maintenance': '/solutions/preventive-maintenance',
    'Reporting & Analytics': '/solutions/cafm-software',
    'SLA Tracking': '/solutions/vendor-management',
    'Client Reporting': '/solutions/cafm-software',
};

/** Industries whose pages link to a given solution (inverse of pairLinks). */
export function industriesForSolution(slug: string): string[] {
    return Object.entries(INDUSTRY_STORIES)
        .filter(([, s]) => s.pairLinks.includes(slug))
        .map(([k]) => k);
}

/** Solution groups for the solutions index, following the deck's five parts. */
export const SOLUTION_GROUPS: { part: PartKey; title: string; desc: string; slugs: string[] }[] = [
    { part: 'fm', title: 'Facility management', desc: 'The asset register and everything done to it — requests, work orders, planned maintenance, permits, stock, buying and reports.', slugs: ['cafm-software', 'preventive-maintenance', 'asset-management', 'vendor-management', 'permit-to-work', 'procurement-management'] },
    { part: 'bms', title: 'Facility utilities & security', desc: 'Live readings from building equipment through BMS connections, with alarms, history and safe controls.', slugs: ['smart-building-management', 'iot-energy-management', 'camera-health-monitoring', 'access-control'] },
    { part: 'dt', title: 'Digital twin & AI', desc: 'The building as a 3D model with live layers, and AI that drafts, ranks and explains while people decide.', slugs: [/* 'digital-twin', */ 'ai-agents'] },
    // { part: 'c2o', title: 'Construction to operations', desc: 'Checks contractor data against agreed rules and hands the building to operations only when it is ready.', slugs: ['construction-to-operations'] },
];
