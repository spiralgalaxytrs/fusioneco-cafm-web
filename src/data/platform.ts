/**
 * Platform content sourced from the "Fusion Eco platform overview" deck
 * (public/Fusion-Eco-Platform-Overview.pptx). Screens are real captures of the running
 * system with its demo data, re-encoded to WebP in public/images/platform/.
 *
 * Keep copy here factual to the deck — no figures or claims that the deck does not make.
 */

export type Tone = 'teal' | 'sky' | 'indigo' | 'amber' | 'emerald' | 'violet' | 'rose';

export interface Shot {
    src: string;
    alt: string;
    caption: string;
}

const shot = (file: string, alt: string, caption: string): Shot => ({
    src: `/images/platform/${file}.webp`,
    alt,
    caption,
});

/** Product screens. All are 1600×900 (16:9). */
export const SHOTS = {
    estateDashboard: shot('estate-dashboard', 'FusionEco estate dashboard showing building totals, live alerts by floor and room, and asset health summaries', 'Estate dashboard — the first screen after login'),
    hierarchy: shot('facility-hierarchy', 'FusionEco facility hierarchy tree listing buildings with online status and condition', 'One structure: building, floor, zone, space, asset'),
    utilitiesHome: shot('utilities-home', 'FusionEco utilities home with main meter readings and one status card per building system', 'Utilities home — every building system at a glance'),
    utilityExplorer: shot('utility-explorer', 'FusionEco Utility Explorer listing BMS devices by building and floor with online or offline status', 'Utility Explorer — find any device'),
    energy: shot('energy-meters', 'FusionEco energy page showing meters placed floor by floor with active power and monthly kWh', 'Energy — every meter, floor by floor'),
    generator: shot('generator', 'FusionEco diesel generator page with fuel level, run hours and fuel history forecast', 'Backup power — generator'),
    waterPump: shot('water-pump', 'FusionEco pump management page showing run state, mode, trip status and discharge pressure', 'Water — pumps and meters'),
    tankLevel: shot('tank-level', 'FusionEco water tank level page with fill percentage, stored litres and level history', 'Tank level and refill patterns'),
    comfort: shot('comfort', 'FusionEco feel-temperature page labelling each sensor comfortable, too warm or too cold', 'Indoor comfort by sensor'),
    airQuality: shot('air-quality', 'FusionEco CO2 and air quality page showing ppm per room against its limit', 'CO₂ and air quality'),
    itRack: shot('it-rack', 'FusionEco IT rack monitoring with inlet and exhaust temperature and power feeds A and B', 'IT rack monitoring'),
    firePanel: shot('fire-panel', 'FusionEco fire panel page with alarms, device faults and a timeline of events', 'Life safety — fire panel'),
    intrusionPanel: shot('intrusion-panel', 'FusionEco intrusion panel page listing each zone with its status and latest event', 'Life safety — intrusion panel'),
    cctv: shot('cctv', 'FusionEco CCTV health view with a recent picture from each camera and its online check', 'CCTV — is every camera online?'),
    solar: shot('solar', 'FusionEco solar page with generation now, battery charge and inverter efficiency', 'Solar generation and battery'),
    hvacAc: shot('hvac-ac', 'FusionEco HVAC page listing AC units with room temperature and an occupancy check of hours run in empty rooms', 'HVAC — units that run when nobody is there'),
    hvacAhu: shot('hvac-ahu', 'FusionEco air handling unit page with supply and return air temperatures, valve positions and filter status', 'Air handling units'),
    integrations: shot('integrations', 'FusionEco Integrations and Connections page listing BACnet and other data sources with health and device counts', 'Connections — where the data comes from'),
    carbon: shot('carbon', 'FusionEco carbon analytics with total emissions and Scope 1, 2 and 3 compared with the previous year', 'Carbon analytics by scope'),
    portfolio: shot('portfolio', 'FusionEco building systems portfolio view with buildings needing attention, overdue work and a map', 'Portfolio view — attention first'),
    assetRegister: shot('asset-register', 'FusionEco asset register with total and book value, condition, warranty and PM status filters', 'The asset register'),
    asset360: shot('asset-360', 'FusionEco Asset 360 page with a health score, remaining useful life, failure risk and lifecycle dates', 'Asset 360 — one page per asset'),
    assetMaintenance: shot('asset-maintenance', 'FusionEco Asset 360 maintenance tab with planned work, repair requests and service history', 'Asset 360 — maintenance tab'),
    serviceRequests: shot('service-requests', 'FusionEco service requests page with request totals, response times and compliance by building', 'Service requests'),
    workOrders: shot('work-orders', 'FusionEco work orders page with status counts, work per technician and a filterable list', 'Work orders — keep work on track'),
    createWorkOrderAi: shot('create-work-order-ai', 'FusionEco create work order form filled from a plain-language description, with a review panel', 'Create a work order by describing it'),
    preventive: shot('preventive-maintenance', 'FusionEco preventive maintenance page with active and overdue plans and on-time rate', 'Preventive maintenance plans'),
    inspections: shot('inspections', 'FusionEco inspection templates such as fire safety and HVAC checklists assigned to staff', 'Inspection templates'),
    schedule: shot('schedule', 'FusionEco schedule calendar showing preventive tasks, reactive tickets and work orders by month', 'One schedule for every task'),
    documents: shot('documents', 'FusionEco document management with documents by category and expiring compliance documents', 'Documents and compliance'),
    permitToWork: shot('permit-to-work', 'FusionEco permit to work board with permits moving from draft to approval, live and close-out', 'Permit to work board'),
    isolations: shot('isolation-register', 'FusionEco isolation register listing locked-off points with verification and linked permit', 'Isolation register'),
    snags: shot('snags', 'FusionEco snag list with severity, location, trade and AI triage suggestions', 'Snags tracked to close'),
    inventory: shot('inventory', 'FusionEco inventory and warehouse materials catalogue with quantity and stock status', 'Inventory and warehouse'),
    purchaseOrders: shot('purchase-orders', 'FusionEco purchase orders list with vendor, status, value and a waiting-on column', 'Purchase orders'),
    invoices: shot('invoices', 'FusionEco invoices page with billed, collected, outstanding and overdue totals', 'Invoices and the Invoice Agent'),
    fmReports: shot('fm-reports', 'FusionEco facility management reports with work order cycle time and PM schedule adherence charts', 'FM reports'),
    benchmarking: shot('benchmarking', 'FusionEco benchmarking page comparing SLA compliance, PM completion and backlog across periods', 'Benchmarking across periods'),
    customReports: shot('custom-reports', 'FusionEco custom reports with a plain-language report request and ready-made report packs', 'Custom reports in plain words'),
    digitalTwin: shot('digital-twin', 'FusionEco 3D digital twin of a building with live asset markers and layer controls', '3D model with live markers'),
    twinModels: shot('digital-twin-models', 'FusionEco digital twin loading several discipline models together with floor sections', 'Several models, one view'),
    guidedTour: shot('guided-tour', 'FusionEco AI-generated guided tour route planned from open work orders and alarms', 'Guided tour planned from live data'),
    modelCompare: shot('model-compare', 'FusionEco BIM model version comparison showing two versions side by side', 'Compare model versions'),
    arMarkers: shot('ar-markers', 'FusionEco AR markers page planning positioning boards per building level', 'AR markers for site use'),
    deviceDiscovery: shot('device-discovery', 'FusionEco device mapping wizard step one: choose a protocol, scan and select devices', 'Device mapping — discover'),
    pointMapping: shot('point-mapping', 'FusionEco device mapping wizard step two: map device points to standard asset parameters', 'Device mapping — map points'),
    assetLiveState: shot('asset-live-state', 'FusionEco Asset 360 overview showing live system status from the BMS next to maintenance data', 'Live state inside Asset 360'),
    qrLabels: shot('qr-labels', 'FusionEco print asset labels page for filtering assets and generating QR label sheets', 'QR labels for physical assets'),
    c2oOverview: shot('c2o-overview', 'FusionEco construction handover project overview with set-up checklist, stage strip and gates', 'Handover project overview'),
    c2oReadiness: shot('c2o-readiness', 'FusionEco handover readiness score out of 100 with weighted readiness dimensions', 'Is the building ready to operate?'),
    c2oValidation: shot('c2o-validation', 'FusionEco validation report with gate result, blockers, warnings and gate analysis', 'Validation report'),
    c2oFindings: shot('c2o-findings', 'FusionEco findings list grouped by rule with owner and target date', 'Findings drive the fixes'),
    fieldVerification: shot('field-verification', 'FusionEco field verification of registered assets by QR scan with confirmed and mismatched counts', 'Field verification on site'),
    handover: shot('handover-certificate', 'FusionEco handover gate with acceptance criteria checked against live data before the certificate is issued', 'Handover gate and certificate'),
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
];

/** How the five parts connect (deck slide 3). */
export const CONNECT_FLOW = [
    { title: 'C2O', desc: 'The contractor’s model is checked against the rules, and the elements that pass become the asset register.' },
    { title: 'FM', desc: 'Each asset gets maintenance plans, work orders, documents, warranty dates and a running cost history.' },
    { title: 'Asset tagging', desc: 'Each asset is linked to the BMS device points that measure it, with one permanent binding code.' },
    { title: 'BMS', desc: 'Live readings and alarms now arrive for those assets and the rooms they serve.' },
    { title: 'Digital twin', desc: 'Status, faults and open work orders appear on the 3D model, at the asset’s real place.' },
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
    { title: 'Handover is checked', desc: 'C2O scores readiness from data and holds the handover until the criteria are met.', icon: 'check-circle', tone: 'emerald' },
    { title: 'AI suggests, people decide', desc: 'AI features draft, rank and explain. They do not change records on their own.', icon: 'sparkles', tone: 'violet' },
    { title: 'Every change is recorded', desc: 'Controls, binding codes and approvals are logged with who made them and when.', icon: 'shield', tone: 'amber' },
];

/* ---------- Home: problem → approach ---------- */

export const HOME_CHALLENGES: { title: string; desc: string; icon: string; tone: Tone }[] = [
    { title: 'Records scattered everywhere', desc: 'Spreadsheets, manual logs and WhatsApp groups for maintenance requests — nothing shares one version of the building.', icon: 'file-text', tone: 'rose' },
    { title: 'No live view of the building', desc: 'An asset in the register and a device in the BMS are two separate records, so readings never reach the equipment they describe.', icon: 'monitor', tone: 'amber' },
    { title: 'Maintenance stays reactive', desc: 'Delayed response to equipment failures, and work that is lost between people when it is not recorded step by step.', icon: 'bell', tone: 'indigo' },
    { title: 'Handover starts with gaps', desc: 'New buildings reach operations with missing serial numbers and lost warranties instead of a clean asset register.', icon: 'hard-hat', tone: 'sky' },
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
    {
        problem: 'Incomplete construction handover',
        capability: 'C2O validates the contractor’s model against rule packs and scores readiness from live data.',
        result: 'The building is handed to operations only when the agreed criteria are met.',
        href: '/solutions/construction-to-operations',
        tone: 'emerald',
    },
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
    {
        role: 'Supervisor · Digital twin',
        title: 'Plan one route that covers every open job',
        text: 'Before sending a technician, the supervisor turns on the work order layer in the 3D model to see where open jobs are and plan one route.',
        shot: 'digitalTwin',
        href: '/solutions/digital-twin',
        tone: 'indigo',
    },
    {
        role: 'BIM manager · Handover',
        title: 'Work on the gap that adds the most',
        text: 'Instead of arguing whether the building is “nearly ready”, the team closes the gap that adds the most points to the readiness score.',
        shot: 'c2oReadiness',
        href: '/solutions/construction-to-operations',
        tone: 'emerald',
    },
];
