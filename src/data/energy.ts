/**
 * Smart-energy story for the homepage and the energy-led detail sections.
 *
 * Every line is grounded in the platform deck (slide numbers in comments) or in copy that already
 * exists on the site. Control is described only as the deck describes it: on/off points, where the
 * device allows it, by admins, with every change recorded (slide 23). No new statistics.
 */
import type { Tone } from './platform';

export interface Pict { title: string; desc: string; pictogram: string; tone?: Tone }

/** Hero slider — four original illustrations (public/images/hero), each full-bleed behind the hero. */
export const HERO_SLIDES: { src: string; label: string; alt: string }[] = [
    {
        src: '/images/hero/hero-facility.svg',
        label: 'Every building system streaming into one FusionEco record',
        alt: 'Illustration of a facility — office tower, plant building with HVAC units and rooftop solar, water tanks, lighting and energy meters — each streaming live data into the FusionEco platform',
    },
    {
        src: '/images/hero/hero-hvac-lighting.svg',
        label: 'HVAC and lighting checked against room occupancy',
        alt: 'Illustration of an office floor cut away: occupied rooms with cooling and lights on, an empty room with the AC still running flagged, and CO2 and comfort readings sent to FusionEco',
    },
    {
        src: '/images/hero/hero-energy.svg',
        label: 'Main incomer, solar, generator and UPS on one energy view',
        alt: 'Illustration of a site energy system — main incomer, solar field, diesel generator, UPS and battery — feeding a building with meters floor by floor, all monitored in FusionEco',
    },
    {
        src: '/images/hero/hero-twin-carbon.svg',
        label: 'A 3D digital twin with live faults and carbon by scope',
        alt: 'Illustration of a 3D digital twin wireframe building with asset markers and a fault shown at its real place, surrounded by trees, with carbon tracked by Scope 1, 2 and 3',
    },
];

export const HERO_POINTS: { label: string; pictogram: string }[] = [
    { label: 'HVAC optimisation', pictogram: 'fan' },
    { label: 'Lighting control', pictogram: 'bulb' },
    { label: 'Smart metering', pictogram: 'gauge' },
    { label: 'Energy analytics', pictogram: 'chart' },
    { label: 'Carbon insight', pictogram: 'leaf' },
    { label: 'Existing infrastructure', pictogram: 'plug' },
];

/** What FusionEco covers on the energy side (deck part 1 · BMS). */
export const WHAT_HIGHLIGHTS = [
    'HVAC & air handlers', 'Lighting panels', 'Smart meters & sub-meters', 'Energy consumption',
    'Comfort & CO₂', 'Water, tanks & pumps', 'Generator, UPS & solar', 'Building systems',
    'Existing BACnet / Modbus / KNX / MQTT', 'Analytics & AI notes', 'Alarms & alerts', 'Reports & carbon',
];

/** The energy problem — existing site copy + deck "in practice" situations. */
export const ENERGY_PROBLEMS: Pict[] = [
    { title: 'Rising energy costs', desc: 'High energy costs without monitoring or optimisation — the bill arrives before anyone sees where the energy went.', pictogram: 'coins', tone: 'rose' },
    { title: 'HVAC inefficiency', desc: 'Air-conditioning units keep running in rooms nobody is using, and nobody can see the hours or the cost.', pictogram: 'fan', tone: 'sky' },
    { title: 'Lighting waste', desc: 'Lighting loads run on fixed habits rather than on what each floor actually needs.', pictogram: 'bulb', tone: 'amber' },
    { title: 'Limited visibility', desc: 'No real-time view of operations: readings sit in separate panels, and dead sensors go unnoticed.', pictogram: 'eyeoff', tone: 'indigo' },
    { title: 'Manual monitoring', desc: 'Spreadsheets and manual logs everywhere, so problems are found late and by chance.', pictogram: 'clipboard', tone: 'amber' },
    { title: 'Disconnected systems', desc: 'An asset in the register and a device in the BMS are two separate records, so data never meets the equipment it describes.', pictogram: 'unlink', tone: 'sky' },
    { title: 'Hard to measure savings', desc: 'Without a proper meter set-up, building totals double-count sub-meters and gaps in readings stay hidden.', pictogram: 'ruler', tone: 'teal' },
    { title: 'Sustainability pressure', desc: 'Annual emissions figures by scope are expected, but energy and fuel data are not turned into carbon.', pictogram: 'globe', tone: 'emerald' },
];

/** PROBLEM → DATA → INTELLIGENCE → CONTROL → SAVINGS */
export const VALUE_CHAIN: { title: string; desc: string; pictogram: string }[] = [
    { title: 'Problem', desc: 'Energy waste nobody can see', pictogram: 'eyeoff' },
    { title: 'Data', desc: 'Live readings from the meters and systems you already have', pictogram: 'gauge' },
    { title: 'Intelligence', desc: 'Trends, occupancy checks and plain-language AI notes', pictogram: 'brain' },
    { title: 'Control', desc: 'Safe on/off control where the device allows, plus work orders', pictogram: 'plug' },
    { title: 'Savings', desc: 'Waste found and fixed, with energy and carbon tracked', pictogram: 'leaf' },
];

/** How FusionEco solves each energy problem. */
export const ENERGY_APPROACH: { problem: string; capability: string; result: string; href: string; tone: Tone }[] = [
    { problem: 'AC running in empty rooms', capability: 'The HVAC occupancy check compares run time with room occupancy, and the AI note suggests switching off or setting back.', result: 'Hours run in empty rooms — and the energy that cost — become visible and actionable.', href: '/solutions/iot-energy-management', tone: 'sky' },
    { problem: 'No view of where energy goes', capability: 'Every meter is placed on the floor where it is installed, with this month’s kWh, power factor and trends over any window.', result: 'Floors are compared, and spikes are traced to a time of day.', href: '/solutions/iot-energy-management', tone: 'teal' },
    { problem: 'Separate systems, separate records', capability: 'BMS connections plus asset tagging link each asset to the device points that measure it.', result: 'The asset page, utility pages and 3D twin all show the same live readings.', href: '/solutions/smart-building-management', tone: 'indigo' },
    { problem: 'Emissions reporting by hand', capability: 'Carbon analytics turns energy and fuel use into Scope 1, 2 and 3 emissions, with a CSRD/ESRS-format report.', result: 'Annual figures per scope, compared with the year before.', href: '/solutions/iot-energy-management', tone: 'emerald' },
];

/** Smart energy capabilities — deck part 1 (BMS) slides 7–23. */
export const ENERGY_CAPABILITIES: Pict[] = [
    { title: 'HVAC optimisation', desc: 'Every AC unit with its live state; the occupancy check shows hours run in empty rooms and the saving from switching off sooner.', pictogram: 'fan', tone: 'sky' },
    { title: 'Lighting control', desc: 'Lighting panels and loads read live per floor; on/off control where the device allows it, with every change logged.', pictogram: 'bulb', tone: 'amber' },
    { title: 'Energy monitoring', desc: 'All meters floor by floor — active power now, this month’s kWh, power factor against target and today’s use.', pictogram: 'gauge', tone: 'teal' },
    { title: 'Real-time analytics', desc: 'Trends over one hour to 30 days, short forecasts, and a plain-language AI note on what needs attention.', pictogram: 'chart', tone: 'indigo' },
    { title: 'Sub-metering & consumption', desc: 'Mark the main meter once; sub-meters split its total and anything uncovered shows as “Unmetered”.', pictogram: 'ruler', tone: 'teal' },
    { title: 'Indoor comfort & air quality', desc: 'Feel temperature per sensor and CO₂ per room against its limit, so comfort is kept while energy is saved.', pictogram: 'thermo', tone: 'rose' },
    { title: 'Water, tanks & pumps', desc: 'Flow now, use per hour, day and month — use that keeps going at night is a common sign of a leak.', pictogram: 'drop', tone: 'sky' },
    { title: 'Backup power & solar', desc: 'Generator fuel and run hours, UPS backup time, solar generation, battery and inverter efficiency.', pictogram: 'battery', tone: 'emerald' },
    { title: 'Alarms & alerts', desc: 'Active alarms with severity next to the latest work orders; a card turning to “Attention” is the cue to act.', pictogram: 'bell', tone: 'amber' },
    { title: 'Energy reporting', desc: 'Ready-made energy report packs, or describe a report in plain words — then share or schedule it.', pictogram: 'report', tone: 'indigo' },
    { title: 'Carbon visibility', desc: 'Scope 1, 2 and 3 emissions, energy intensity and emission factors, with year-on-year comparison.', pictogram: 'leaf', tone: 'emerald' },
    { title: 'Building integration', desc: 'BACnet, Modbus, KNX, MQTT or API connections, tested with one click and linked to each building.', pictogram: 'nodes', tone: 'indigo' },
];

/** How it works — five steps; "optimise" limited to what the deck supports. */
export const ENERGY_STEPS: { title: string; desc: string; pictogram: string }[] = [
    { title: 'Connect', desc: 'Add the building’s BMS connection — BACnet, Modbus, KNX, MQTT or API — test it, and map device points to assets.', pictogram: 'plug' },
    { title: 'Monitor', desc: 'Live readings and alarms arrive for meters, HVAC, lighting, water and backup power, refreshed on their own.', pictogram: 'pulse' },
    { title: 'Analyse', desc: 'Trends, floor-by-floor comparisons, occupancy checks and AI notes show where energy is wasted.', pictogram: 'chart' },
    { title: 'Optimise', desc: 'Switch equipment on or off where the device allows, or raise a work order — every change is recorded.', pictogram: 'fan' },
    { title: 'Measure', desc: 'Track energy, comfort and carbon over time with reports and Scope 1, 2 and 3 analytics.', pictogram: 'report' },
];

/** Connected energy architecture — integration-first, nothing replaced. */
export const ARCHITECTURE: { title: string; items: string[]; pictogram: string; platform?: boolean }[] = [
    { title: 'Energy sources', items: ['Main incomer', 'Generator & UPS', 'Solar'], pictogram: 'bolt' },
    { title: 'Meters & sensors', items: ['Energy & water meters', 'Temperature & CO₂', 'Tank levels'], pictogram: 'gauge' },
    { title: 'Building systems', items: ['HVAC & AHUs', 'Lighting panels', 'Fire, CCTV, lifts'], pictogram: 'chip' },
    { title: 'FusionEco platform', items: ['BACnet · Modbus · KNX · MQTT · API', 'Asset tagging', 'One building record'], pictogram: 'nodes', platform: true },
    { title: 'Analytics & intelligence', items: ['Trends & forecasts', 'Occupancy checks', 'AI notes'], pictogram: 'brain' },
    { title: 'Action', items: ['Alarms', 'Work orders', 'Safe on/off control'], pictogram: 'bell' },
    { title: 'Outcomes', items: ['Less waste', 'Better comfort', 'Carbon reported'], pictogram: 'leaf' },
];

/** Business outcomes — results, not features. No figures. */
export const ENERGY_OUTCOMES: Pict[] = [
    { title: 'Lower energy consumption', desc: 'Waste such as AC running in empty rooms is found, and the saving from switching off sooner is shown.', pictogram: 'bolt', tone: 'teal' },
    { title: 'More efficient HVAC', desc: 'Run time, set points, fan speed and filter status are visible per unit and per air handler.', pictogram: 'fan', tone: 'sky' },
    { title: 'Less operational waste', desc: 'Night-time water use, pump trips and idle loads stand out before they become costs.', pictogram: 'drop', tone: 'sky' },
    { title: 'Full visibility', desc: 'Every building system on one page — you know in seconds whether anything needs a closer look.', pictogram: 'pulse', tone: 'indigo' },
    { title: 'Anomalies caught early', desc: 'Offline or zero-reporting devices and odd readings are spotted before someone is sent to site.', pictogram: 'bell', tone: 'amber' },
    { title: 'Sustainability goals supported', desc: 'Annual emissions by scope, compared with the previous year, ready for reporting.', pictogram: 'leaf', tone: 'emerald' },
    { title: 'Better facility performance', desc: 'Energy data sits next to maintenance, so faults become work orders with full history.', pictogram: 'building', tone: 'teal' },
    { title: 'Data-driven decisions', desc: 'Floors, buildings and periods are compared with reports and benchmarking, not guesswork.', pictogram: 'chart', tone: 'violet' },
];

/** Industry energy angle — each industry's own copy from industries.ts plus the deck. */
export const INDUSTRY_ENERGY: Record<string, string> = {
    'commercial-real-estate': 'Compare energy across every property and floor, and see which building needs attention first.',
    'shopping-malls': 'Tame energy-intensive HVAC with occupancy checks, while CCTV and tenant requests stay in the same view.',
    'hospitals-healthcare': 'Keep comfort, CO₂ and IT racks in range around the clock, with critical assets on planned maintenance.',
    'hotels-hospitality': 'Cut AC hours in unoccupied rooms and common areas without compromising guest comfort.',
    'government-facilities': 'Report energy and Scope 1, 2 and 3 emissions across large public portfolios with ready-made packs.',
    'fm-companies': 'Run energy monitoring and maintenance for many client buildings from one platform, with scheduled reports.',
};

/** Architecture chain for each platform part, used on solution pages. */
export const PART_ARCHITECTURE: Record<string, { title: string; desc: string }[]> = {
    bms: [
        { title: 'Equipment', desc: 'Meters, HVAC, lighting, fire, CCTV' },
        { title: 'BMS connection', desc: 'BACnet · Modbus · KNX · MQTT · API' },
        { title: 'Asset tagging', desc: 'Device points mapped to assets' },
        { title: 'FusionEco utilities', desc: 'Live pages, alarms, AI notes' },
        { title: 'Action', desc: 'Work orders and safe controls' },
    ],
    fm: [
        { title: 'Request or alarm', desc: 'Tenant link, staff, BMS alarm' },
        { title: 'Work order', desc: 'Priority, due date, SLA target' },
        { title: 'Technician', desc: 'Skills and workload' },
        { title: 'Asset record', desc: 'History, cost, health score' },
        { title: 'Reports', desc: 'Benchmarks and scheduled packs' },
    ],
    tagging: [
        { title: 'BMS device', desc: 'Controller or meter on the network' },
        { title: 'Discover', desc: 'Protocol scan, select devices' },
        { title: 'Map', desc: 'Points to standard parameters' },
        { title: 'Publish', desc: 'One permanent binding code' },
        { title: 'Live everywhere', desc: 'Asset page, utilities, 3D twin' },
    ],
    dt: [
        { title: 'BIM model', desc: 'Architecture, structure, MEP' },
        { title: 'Asset links', desc: 'Model objects ↔ register' },
        { title: 'Live layers', desc: 'Status, work orders, faults' },
        { title: 'Tours & AR', desc: 'Routes and on-site overlay' },
        { title: 'Action', desc: 'Work orders from the model' },
    ],
    c2o: [
        { title: 'Contractor model', desc: 'IFC submissions per package' },
        { title: 'Rule packs', desc: 'QA/QC validation runs' },
        { title: 'Register', desc: 'Passing elements become assets' },
        { title: 'Verify', desc: 'QR checks on site' },
        { title: 'Hand over', desc: 'Certificate, then operations' },
    ],
    ai: [
        { title: 'Your records', desc: 'Assets, readings, work orders' },
        { title: 'AI drafts', desc: 'Forms, notes, triage, checks' },
        { title: 'Review', desc: 'A person checks the suggestion' },
        { title: 'Approve', desc: 'Nothing saved without approval' },
        { title: 'Recorded', desc: 'Who changed what, and when' },
    ],
};
