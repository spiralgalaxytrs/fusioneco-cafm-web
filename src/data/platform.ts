/**
 * Platform content sourced from the "Fusion Eco platform overview" deck. Product screens are NOT
 * published on the website: each SHOTS entry describes an original visual (components/site/
 * ProductVisual.tsx) built from the screen's purpose and its real features, so visitors see what
 * a page does without the dashboard layout itself.
 *
 * Keep copy here factual to the deck — no figures or claims that the deck does not make.
 */

export type Tone = 'teal' | 'sky' | 'indigo' | 'amber' | 'emerald' | 'violet' | 'rose';

/** Visual archetype: live monitoring, a workflow, an asset record, analytics, the 3D twin, planning or the building tree. */
export type VisualKind = 'live' | 'flow' | 'asset' | 'insight' | 'twin' | 'plan' | 'tree';

export interface Shot {
    kind: VisualKind;
    icon: string;
    caption: string;
    /** Three real features of the screen. For `flow` and `tree` they are read as ordered steps. */
    features: [string, string, string];
}

const shot = (kind: VisualKind, icon: string, caption: string, features: [string, string, string]): Shot => ({ kind, icon, caption, features });

/** Product visuals, one per platform screen. All render at 16:9. */
export const SHOTS = {
    estateDashboard: shot('insight', 'building', 'Estate dashboard — the first screen after login', ['Building totals', 'Live alerts by floor and room', 'Asset health summaries']),
    hierarchy: shot('tree', 'layers', 'One structure: building, floor, zone, space, asset', ['Building', 'Floor and zone', 'Space and asset']),
    utilitiesHome: shot('live', 'activity', 'Utilities home — every building system at a glance', ['Main meter readings', 'One card per building system', 'Attention status']),
    utilityExplorer: shot('live', 'server', 'Utility Explorer — find any device', ['BMS devices by building', 'Floor by floor', 'Online or offline status']),
    energy: shot('live', 'zap', 'Energy — every meter, floor by floor', ['Meters floor by floor', 'Active power', 'Monthly kWh']),
    generator: shot('live', 'zap', 'Backup power — generator', ['Fuel level', 'Run hours', 'Fuel history forecast']),
    waterPump: shot('live', 'refresh-cw', 'Water — pumps and meters', ['Run state and mode', 'Trip status', 'Discharge pressure']),
    tankLevel: shot('live', 'database', 'Tank level and refill patterns', ['Fill level', 'Stored litres', 'Level history']),
    comfort: shot('live', 'thermometer', 'Indoor comfort by sensor', ['Feel temperature', 'Comfortable, too warm or too cold', 'Label per sensor']),
    airQuality: shot('live', 'wind', 'CO₂ and air quality', ['CO₂ per room', 'Checked against its limit', 'Air quality']),
    itRack: shot('live', 'server', 'IT rack monitoring', ['Inlet and exhaust temperature', 'Power feeds A and B', 'Rack status']),
    firePanel: shot('live', 'bell', 'Life safety — fire panel', ['Alarms', 'Device faults', 'Event timeline']),
    intrusionPanel: shot('live', 'lock', 'Life safety — intrusion panel', ['Status per zone', 'Latest event', 'Intrusion panel']),
    cctv: shot('live', 'camera', 'CCTV — is every camera online?', ['Recent picture per camera', 'Online check', 'Camera health']),
    solar: shot('live', 'leaf', 'Solar generation and battery', ['Generation now', 'Battery charge', 'Inverter efficiency']),
    hvacAc: shot('live', 'wind', 'HVAC — units that run when nobody is there', ['Room temperature', 'AC units', 'Hours run in empty rooms']),
    hvacAhu: shot('live', 'wind', 'Air handling units', ['Supply and return air', 'Valve positions', 'Filter status']),
    integrations: shot('live', 'link', 'Connections — where the data comes from', ['BACnet and other sources', 'Connection health', 'Device counts']),
    carbon: shot('insight', 'leaf', 'Carbon analytics by scope', ['Total emissions', 'Scope 1, 2 and 3', 'Compared with last year']),
    portfolio: shot('insight', 'globe', 'Portfolio view — attention first', ['Buildings needing attention', 'Overdue work', 'Map view']),
    assetRegister: shot('asset', 'box', 'The asset register', ['Book value', 'Condition and warranty', 'PM status']),
    asset360: shot('asset', 'cpu', 'Asset 360 — one page per asset', ['Health score', 'Remaining useful life', 'Failure risk']),
    assetMaintenance: shot('asset', 'wrench', 'Asset 360 — maintenance tab', ['Planned work', 'Repair requests', 'Service history']),
    serviceRequests: shot('flow', 'message', 'Service requests', ['Request', 'Response time', 'Compliance by building']),
    workOrders: shot('flow', 'clipboard', 'Work orders — keep work on track', ['Work order', 'Assign', 'Close and learn']),
    createWorkOrderAi: shot('flow', 'sparkles', 'Create a work order by describing it', ['Describe it in plain words', 'The form is filled for you', 'Review and confirm']),
    preventive: shot('plan', 'calendar', 'Preventive maintenance plans', ['Active plans', 'Overdue plans', 'On-time rate']),
    inspections: shot('plan', 'check-circle', 'Inspection templates', ['Fire safety checklist', 'HVAC checklist', 'Assigned to staff']),
    schedule: shot('plan', 'calendar', 'One schedule for every task', ['Preventive tasks', 'Reactive tickets', 'Work orders by month']),
    documents: shot('plan', 'file-text', 'Documents and compliance', ['Documents by category', 'Expiring compliance documents', 'One library']),
    permitToWork: shot('flow', 'key', 'Permit to work board', ['Draft', 'Approval', 'Live and close-out']),
    isolations: shot('flow', 'lock', 'Isolation register', ['Locked-off point', 'Verification', 'Linked permit']),
    snags: shot('flow', 'target', 'Snags tracked to close', ['Severity, location and trade', 'AI triage suggestion', 'Tracked to close']),
    inventory: shot('asset', 'package', 'Inventory and warehouse', ['Materials catalogue', 'Quantity', 'Stock status']),
    purchaseOrders: shot('flow', 'shopping-cart', 'Purchase orders', ['Vendor', 'Status and value', 'Waiting on']),
    invoices: shot('insight', 'dollar-sign', 'Invoices and the Invoice Agent', ['Billed', 'Collected', 'Outstanding and overdue']),
    fmReports: shot('insight', 'bar-chart', 'FM reports', ['Work order cycle time', 'PM schedule adherence', 'Ready to share']),
    benchmarking: shot('insight', 'trending-up', 'Benchmarking across periods', ['SLA compliance', 'PM completion', 'Backlog']),
    customReports: shot('insight', 'sparkles', 'Custom reports in plain words', ['Ask in plain words', 'Ready-made report packs', 'Custom reports']),
    digitalTwin: shot('twin', 'box', '3D model with live markers', ['3D model from BIM files', 'Live asset markers', 'Layer controls']),
    twinModels: shot('twin', 'layers', 'Several models, one view', ['Discipline models together', 'Floor sections', 'One view']),
    guidedTour: shot('twin', 'map-pin', 'Guided tour planned from live data', ['Open work orders', 'Alarms', 'One planned route']),
    modelCompare: shot('twin', 'refresh-cw', 'Compare model versions', ['Two BIM versions', 'Side by side', 'Version compare']),
    arMarkers: shot('twin', 'map-pin', 'AR markers for site use', ['Positioning boards', 'Per building level', 'For site use']),
    deviceDiscovery: shot('flow', 'cpu', 'Device mapping — discover', ['Choose a protocol', 'Scan', 'Select devices']),
    pointMapping: shot('flow', 'link', 'Device mapping — map points', ['Device points', 'Standard asset parameters', 'Bound to the asset']),
    assetLiveState: shot('live', 'activity', 'Live state inside Asset 360', ['Live BMS status', 'Maintenance data', 'One asset page']),
    qrLabels: shot('asset', 'target', 'QR labels for physical assets', ['Filter assets', 'Generate QR labels', 'Print label sheets']),
    c2oOverview: shot('flow', 'hard-hat', 'Handover project overview', ['Set-up checklist', 'Stage strip', 'Gates']),
    c2oReadiness: shot('insight', 'award', 'Is the building ready to operate?', ['Readiness score out of 100', 'Weighted dimensions', 'Reasons behind the score']),
    c2oValidation: shot('flow', 'file-check', 'Validation report', ['Gate result', 'Blockers and warnings', 'Gate analysis']),
    c2oFindings: shot('flow', 'clipboard', 'Findings drive the fixes', ['Findings grouped by rule', 'Owner', 'Target date']),
    fieldVerification: shot('flow', 'smartphone', 'Field verification on site', ['QR scan on site', 'Confirmed', 'Mismatched']),
    handover: shot('flow', 'award', 'Handover gate and certificate', ['Acceptance criteria', 'Checked against live data', 'Certificate issued']),
} satisfies Record<string, Shot>;

export type ShotKey = keyof typeof SHOTS;

/* ---------- The five connected parts (deck slides 2–3) ---------- */

export interface PlatformPart {
    key: 'bms' | 'fm' | 'dt' | 'tagging' | 'c2o';
    label: string;
    title: string;
    summary: string;
    icon: string;
    tone: Tone;
    shot: ShotKey;
    points: string[];
    href: string;
}

export const PLATFORM_PARTS: PlatformPart[] = [
    {
        key: 'bms',
        label: 'Part 1 · BMS',
        title: 'Facility utilities',
        summary: 'Live readings from building equipment — power, water, HVAC, fire, security and indoor air — with alarms and history.',
        icon: 'activity',
        tone: 'sky',
        shot: 'utilitiesHome',
        points: ['Energy, generator, UPS and solar', 'Water meters, tanks and pumps', 'HVAC, comfort and air quality', 'Fire, intrusion, CCTV, lifts and IT racks'],
        href: '/solutions/smart-building-management',
    },
    {
        key: 'fm',
        label: 'Part 2 · FM',
        title: 'Facility management',
        summary: 'The asset register and everything done to it: requests, work orders, planned maintenance, permits, stock, buying and reports.',
        icon: 'wrench',
        tone: 'teal',
        shot: 'workOrders',
        points: ['Assets and the Asset 360 page', 'Requests, work orders and preventive maintenance', 'Permits, isolations and snags', 'Stock, purchasing, invoices and reports'],
        href: '/solutions/cafm-software',
    },
    /* Hidden module — uncomment to restore
    {
        key: 'dt',
        label: 'Part 3 · DT',
        title: 'Digital twin',
        summary: 'The building as a 3D model made from its BIM files. Live status, work orders and faults are shown on the asset they belong to.',
        icon: 'box',
        tone: 'indigo',
        shot: 'digitalTwin',
        points: ['3D model with live layers', 'Guided tours built from live data', 'Model version compare', 'AR markers for site use'],
        href: '/solutions/digital-twin',
    },
    */
    {
        key: 'tagging',
        label: 'Part 4 · Asset tagging',
        title: 'Linking assets to devices',
        summary: 'Connects each asset in the register to the BMS device points that measure it, so readings follow the asset.',
        icon: 'link',
        tone: 'amber',
        shot: 'pointMapping',
        points: ['A three-step device mapping wizard', 'Standard parameters for each asset type', 'One permanent binding code per asset', 'QR labels for the physical asset'],
        href: '/solutions/asset-management',
    },
    /* Hidden module — uncomment to restore
    {
        key: 'c2o',
        label: 'Part 5 · C2O',
        title: 'Construction to operations',
        summary: 'Checks the contractor’s model data against agreed rules and hands the building to operations only when it is ready.',
        icon: 'hard-hat',
        tone: 'emerald',
        shot: 'c2oReadiness',
        points: ['Plan, deliver, validate, register, verify, hand over', 'Rule packs from the asset information strategy', 'Readiness score with the reasons behind it', 'COBie export and a handover certificate'],
        href: '/solutions/construction-to-operations',
    },
    */
];

/** How the five parts connect (deck slide 3). */
export const CONNECT_FLOW = [
    // { title: 'C2O', desc: 'The contractor’s model is checked against the rules, and the elements that pass become the asset register.' },
    { title: 'FM', desc: 'Each asset gets maintenance plans, work orders, documents, warranty dates and a running cost history.' },
    { title: 'Asset tagging', desc: 'Each asset is linked to the BMS device points that measure it, with one permanent binding code.' },
    { title: 'BMS', desc: 'Live readings and alarms now arrive for those assets and the rooms they serve.' },
    // { title: 'Digital twin', desc: 'Status, faults and open work orders appear on the 3D model, at the asset’s real place.' },
];

/** The maintenance loop (deck slide 29). */
export const MAINTENANCE_LOOP = [
    { title: 'Request', desc: 'A tenant, staff member or alarm raises a service request, with the place and a short description.' },
    { title: 'Work order', desc: 'The request becomes a work order with a category, priority, due date and response time target.' },
    { title: 'Assign', desc: 'A technician is assigned, taking skills and current workload into account.' },
    { title: 'Do and record', desc: 'Time, parts, photos, checklist answers and notes are recorded on the order.' },
    { title: 'Close and learn', desc: 'Closing updates the asset’s history, cost and health score, and feeds the reports.' },
];

/** Key points (deck slide 75). */
export const KEY_POINTS: { title: string; desc: string; icon: string; tone: Tone }[] = [
    { title: 'One building record', desc: 'All five parts read the same buildings, spaces and assets, so data is entered once and used everywhere.', icon: 'layers', tone: 'teal' },
    { title: 'Live where it matters', desc: 'Once tagged, BMS readings reach the asset page, the utility pages and the 3D model.', icon: 'activity', tone: 'sky' },
    { title: 'Work tracked end to end', desc: 'From request to closed work order, with cost and history kept on the asset.', icon: 'clipboard', tone: 'indigo' },
    // { title: 'Handover is checked', desc: 'C2O scores readiness from data and holds the handover until the criteria are met.', icon: 'check-circle', tone: 'emerald' },
    { title: 'AI suggests, people decide', desc: 'AI features draft, rank and explain. They do not change records on their own.', icon: 'sparkles', tone: 'violet' },
    { title: 'Every change is recorded', desc: 'Controls, binding codes and approvals are logged with who made them and when.', icon: 'shield', tone: 'amber' },
    { title: 'Energy performance insights', desc: 'Track electricity, water and energy consumption to identify inefficiencies and reduce operating costs.', icon: 'zap', tone: 'amber' },
    { title: 'Preventive maintenance', desc: 'Schedule maintenance based on time, asset condition and sensor readings to reduce unexpected equipment failures.', icon: 'calendar-check', tone: 'teal' },
    { title: 'Unified operational view', desc: 'Bring building operations, maintenance activities, energy metrics and asset performance together in one workspace.', icon: 'layout-dashboard', tone: 'sky' },
    { title: 'Secure role-based access', desc: 'Give teams access to the right buildings, assets and controls based on their roles and permissions.', icon: 'lock-keyhole', tone: 'rose' },

];

/* ---------- Home: problem → approach ---------- */

export const HOME_CHALLENGES: { title: string; desc: string; icon: string; tone: Tone }[] = [
    { title: 'Records scattered everywhere', desc: 'Spreadsheets, manual logs and WhatsApp groups for maintenance requests — nothing shares one version of the building.', icon: 'file-text', tone: 'rose' },
    { title: 'No live view of the building', desc: 'An asset in the register and a device in the BMS are two separate records, so readings never reach the equipment they describe.', icon: 'monitor', tone: 'amber' },
    { title: 'Maintenance stays reactive', desc: 'Delayed response to equipment failures, and work that is lost between people when it is not recorded step by step.', icon: 'bell', tone: 'indigo' },
    // { title: 'Handover starts with gaps', desc: 'New buildings reach operations with missing serial numbers and lost warranties instead of a clean asset register.', icon: 'hard-hat', tone: 'sky' },
];

export const HOME_APPROACH: { problem: string; capability: string; result: string; href: string; tone: Tone }[] = [
    {
        problem: 'Scattered records and spreadsheets',
        capability: 'One structure for every record — building, floor, zone, space, asset — read by every part of the platform.',
        result: 'A renamed room changes everywhere; reports roll up by floor or building.',
        href: '/solutions/cafm-software',
        tone: 'teal',
    },
    {
        problem: 'No real-time visibility',
        capability: 'BMS connections plus asset tagging link each asset to the device points that measure it.',
        result: 'The asset page, utility pages and 3D twin all show the same live readings.',
        href: '/solutions/smart-building-management',
        tone: 'sky',
    },
    {
        problem: 'Delayed response to failures',
        capability: 'The maintenance loop: request, work order, assign, do and record, close and learn — with preventive plans on a schedule.',
        result: 'Equipment is serviced before it fails, and nothing is lost between people.',
        href: '/solutions/preventive-maintenance',
        tone: 'indigo',
    },
    /* Hidden module — uncomment to restore
    {
        problem: 'Incomplete construction handover',
        capability: 'C2O validates the contractor’s model against rule packs and scores readiness from live data.',
        result: 'The building is handed to operations only when the agreed criteria are met.',
        href: '/solutions/construction-to-operations',
        tone: 'emerald',
    },
    */
];

/** "In practice" scenarios quoted from the deck, used as use cases. */
export const USE_CASES: { role: string; title: string; text: string; shot: ShotKey; href: string; tone: Tone }[] = [
    {
        role: 'Duty engineer · Utilities',
        title: 'One screen for every building system',
        text: 'The duty engineer keeps the utilities home open on a screen. A card turning to “Attention” is the cue to open that system’s full page.',
        shot: 'utilitiesHome',
        href: '/solutions/smart-building-management',
        tone: 'sky',
    },
    /* Hidden module — uncomment to restore
    {
        role: 'Supervisor · Digital twin',
        title: 'Plan one route that covers every open job',
        text: 'Before sending a technician, the supervisor turns on the work order layer in the 3D model to see where open jobs are and plan one route.',
        shot: 'digitalTwin',
        href: '/solutions/digital-twin',
        tone: 'indigo',
    },
    */
    /* Hidden module — uncomment to restore
    {
        role: 'BIM manager · Handover',
        title: 'Work on the gap that adds the most',
        text: 'Instead of arguing whether the building is “nearly ready”, the team closes the gap that adds the most points to the readiness score.',
        shot: 'c2oReadiness',
        href: '/solutions/construction-to-operations',
        tone: 'emerald',
    },
    */
];
