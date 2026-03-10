export interface SolutionData {
    slug: string;
    translationKey: string;
    icon: string;
    gradient: string;
    keywords: string[];
    metaTitle: string;
    metaDescription: string;
    h1: string;
    description: string;
    features: {
        icon: string;
        title: string;
        desc: string;
    }[];
    howItWorks: {
        step: string;
        title: string;
        desc: string;
    }[];
    faqs: {
        q: string;
        a: string;
    }[];
    relatedSolutions: string[];
}

export const solutions: SolutionData[] = [
    {
        slug: 'cafm-software',
        translationKey: 'cafm',
        icon: 'wrench',
        gradient: 'linear-gradient(135deg, #0d9488, #14b8a6)',
        keywords: ['cafm software', 'cafm software UAE', 'cafm system', 'computer aided facility management', 'facility management software dubai', 'cafm platform middle east', 'cafm software KSA', 'building maintenance software', 'facility management system GCC', 'cafm solution'],
        metaTitle: 'CAFM Software UAE & Middle East — #1 Facility Management Platform | FusionEco',
        metaDescription: 'FusionEco CAFM software automates PPM scheduling, asset tracking, vendor management & IoT monitoring for enterprise facilities in UAE, KSA & GCC. Book a free demo.',
        h1: 'CAFM Software for Enterprise Facility Management in the Middle East',
        description: 'FusionEco CAFM software centralizes your entire facility operations — from preventive maintenance scheduling and asset tracking to vendor coordination and real-time dashboards. Purpose-built for enterprise facility management across UAE, Saudi Arabia, Qatar, and the GCC.',
        features: [
            { icon: 'calendar', title: 'PPM Scheduling & Automation', desc: 'Create, assign, and track preventive maintenance tasks with automated scheduling, recurring work orders, and compliance tracking.' },
            { icon: 'bar-chart', title: 'Real-Time Dashboards', desc: 'Live visibility into all facility operations — work order status, asset health, technician locations, and compliance metrics.' },
            { icon: 'smartphone', title: 'Mobile-First Access', desc: 'Technicians and managers access work orders, checklists, and updates from any device — even offline in the field.' },
            { icon: 'link', title: 'BMS & IoT Integration', desc: 'Connect with existing BMS systems, IoT sensors, and CCTV infrastructure for unified building intelligence.' },
            { icon: 'trending-up', title: 'SLA & Compliance Tracking', desc: 'Monitor SLA adherence, regulatory compliance, and audit trails with automated reporting and alerts.' },
            { icon: 'globe', title: 'Multi-Site Management', desc: 'Manage multiple buildings, campuses, or entire portfolios from a single dashboard with role-based access controls.' },
        ],
        howItWorks: [
            { step: '01', title: 'Onboard Your Portfolio', desc: 'Import your buildings, assets, and team into FusionEco. Our team handles data migration.' },
            { step: '02', title: 'Configure PPM Schedules', desc: 'Set up preventive maintenance calendars, work order templates, and SLA rules.' },
            { step: '03', title: 'Connect IoT & BMS', desc: 'Integrate sensors, BMS, and CCTV systems for real-time monitoring and automated alerts.' },
            { step: '04', title: 'Go Live & Optimize', desc: 'Launch with your team and use AI-powered insights to continuously optimize operations.' },
        ],
        faqs: [
            { q: 'What is CAFM software?', a: 'CAFM (Computer-Aided Facility Management) software is a digital platform that centralizes building operations — maintenance scheduling, asset tracking, vendor coordination, and energy monitoring — into one unified system.' },
            { q: 'What modules should a CAFM system include?', a: 'A comprehensive CAFM system includes PPM scheduling, asset lifecycle management, vendor management, energy monitoring, complaint management, space management, and reporting dashboards.' },
            { q: 'How much does CAFM software cost in UAE?', a: 'CAFM software pricing typically ranges from AED 2,000 to AED 15,000+ per month depending on portfolio size and modules required. FusionEco offers customized pricing.' },
            { q: 'What is the difference between CAFM and CMMS?', a: 'CAFM covers broader facility operations including space and vendor management, while CMMS focuses primarily on maintenance. FusionEco combines both in one platform.' },
            { q: 'Is CAFM software suitable for small facilities?', a: 'Yes, FusionEco is scalable for facilities of all sizes — from a single building to 100+ properties — with modular pricing.' },
        ],
        relatedSolutions: ['preventive-maintenance', 'asset-management', 'vendor-management'],
    },
    {
        slug: 'preventive-maintenance',
        translationKey: 'maintenance',
        icon: 'calendar',
        gradient: 'linear-gradient(135deg, #10b981, #34d399)',
        keywords: ['preventive maintenance software', 'PPM scheduling software', 'maintenance scheduling system', 'planned preventive maintenance', 'work order management software', 'maintenance compliance tracking', 'PPM software UAE', 'CMMS software middle east'],
        metaTitle: 'Preventive Maintenance Software UAE — PPM Scheduling & Work Orders | FusionEco',
        metaDescription: 'Automate PPM scheduling, work order management & compliance tracking. Achieve 98% PPM compliance, reduce reactive maintenance by 60%. Free demo for UAE, KSA, GCC.',
        h1: 'Preventive Maintenance Management Software — PPM Scheduling & Compliance',
        description: 'FusionEco\'s preventive maintenance module automates PPM scheduling, technician dispatch, work order management, and compliance tracking — ensuring 98% PPM compliance and reducing reactive maintenance by up to 60%.',
        features: [
            { icon: 'calendar', title: 'Automated PPM Scheduling', desc: 'Create recurring maintenance schedules with flexible frequency, priority levels, and automatic work order generation.' },
            { icon: 'user-check', title: 'Technician Dispatch', desc: 'Auto-assign work orders to technicians based on skills, location, and availability with mobile notifications.' },
            { icon: 'check-circle', title: 'Digital Checklists', desc: 'Customizable inspection checklists with photo attachments, signatures, and automated completion tracking.' },
            { icon: 'bar-chart', title: 'SLA & Compliance Tracking', desc: 'Monitor SLA adherence, PPM completion rates, and generate compliance reports for audits.' },
            { icon: 'smartphone', title: 'Mobile Work Orders', desc: 'Technicians manage work orders, update status, and capture photos from any mobile device — online or offline.' },
            { icon: 'trending-up', title: 'Analytics & Reporting', desc: 'PPM completion trends, overdue alerts, cost analysis, and predictive maintenance insights.' },
        ],
        howItWorks: [
            { step: '01', title: 'Define PPM Schedules', desc: 'Set up maintenance calendars for each asset category with frequency, checklists, and SLA rules.' },
            { step: '02', title: 'Auto-Generate Work Orders', desc: 'System automatically creates and assigns work orders based on your PPM schedule.' },
            { step: '03', title: 'Track & Complete', desc: 'Technicians complete tasks via mobile app with digital checklists and photo evidence.' },
            { step: '04', title: 'Report & Optimize', desc: 'Real-time dashboards show PPM compliance, costs, and opportunities for optimization.' },
        ],
        faqs: [
            { q: 'What is preventive maintenance in facility management?', a: 'Preventive maintenance (PPM) is scheduled maintenance performed at regular intervals to prevent equipment breakdowns, extend asset life, and ensure compliance with safety standards.' },
            { q: 'How do you schedule PPM for a commercial building?', a: 'PPM schedules are based on asset type, manufacturer recommendations, regulatory requirements, and usage patterns. FusionEco automates this with configurable templates.' },
            { q: 'What is the difference between PPM and reactive maintenance?', a: 'PPM is planned maintenance done on a schedule to prevent failures. Reactive maintenance is unplanned repair after a breakdown. PPM reduces reactive maintenance by 50-60%.' },
            { q: 'How does PPM software reduce maintenance costs?', a: 'PPM software reduces costs by preventing costly breakdowns (40% cheaper than reactive), extending asset life by 25%, optimizing technician utilization, and reducing energy waste.' },
        ],
        relatedSolutions: ['cafm-software', 'asset-management', 'vendor-management'],
    },
    {
        slug: 'iot-energy-management',
        translationKey: 'energy',
        icon: 'zap',
        gradient: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
        keywords: ['iot energy monitoring', 'smart building energy management', 'AC automation UAE', 'energy monitoring system', 'HVAC monitoring software', 'building energy optimization', 'temperature monitoring IoT', 'energy management system GCC'],
        metaTitle: 'IoT Energy Monitoring & AC Automation — Save 30-40% on Energy | FusionEco',
        metaDescription: 'Real-time energy dashboards, temperature monitoring & smart AC scheduling that cut building energy costs by 30-40%. IoT energy platform for UAE, KSA, GCC facilities.',
        h1: 'IoT Energy Monitoring & AC Automation for Smart Buildings',
        description: 'FusionEco\'s IoT energy management module provides real-time energy dashboards, temperature monitoring, AC automation, and HVAC control — enabling facility managers to cut building energy costs by 30-40%.',
        features: [
            { icon: 'bar-chart', title: 'Real-Time Energy Dashboards', desc: 'Monitor energy consumption across all meters, circuits, and zones with live dashboards and trend analysis.' },
            { icon: 'thermometer', title: 'Temperature & Humidity Monitoring', desc: 'IoT sensors track temperature and humidity across zones with automated alerts for deviations.' },
            { icon: 'wind', title: 'AC Scheduling & Automation', desc: 'Smart AC scheduling based on occupancy, time, and weather — with override controls for facility managers.' },
            { icon: 'trending-up', title: 'Energy Analytics & Benchmarking', desc: 'Compare energy performance across buildings, floors, and time periods with AI-driven recommendations.' },
            { icon: 'bell', title: 'Anomaly Detection & Alerts', desc: 'Automated alerts for unusual energy consumption patterns, equipment faults, and efficiency drops.' },
            { icon: 'clipboard', title: 'Compliance & Reporting', desc: 'LEED, Estidama, and WELL compliance reporting with exportable energy performance certificates.' },
        ],
        howItWorks: [
            { step: '01', title: 'Install IoT Sensors', desc: 'Deploy energy meters, temperature sensors, and occupancy detectors across your facility.' },
            { step: '02', title: 'Connect to Platform', desc: 'Sensors connect via LoRaWAN, WiFi, or BMS integration to the FusionEco cloud platform.' },
            { step: '03', title: 'Monitor & Automate', desc: 'View real-time dashboards, set automation rules, and configure alerts for anomalies.' },
            { step: '04', title: 'Optimize & Save', desc: 'Use AI recommendations to optimize schedules, reduce waste, and achieve 30-40% energy savings.' },
        ],
        faqs: [
            { q: 'How does IoT help in smart building management?', a: 'IoT sensors provide real-time data on energy, temperature, equipment status, and occupancy — enabling predictive maintenance, automated controls, and cost optimization.' },
            { q: 'How much can IoT energy monitoring save?', a: 'Clients typically report 30-40% reduction in energy costs through optimized AC schedules, anomaly detection, and usage-based automation.' },
            { q: 'What IoT sensors does FusionEco support?', a: 'FusionEco supports energy meters, temperature/humidity sensors, occupancy detectors, water flow meters, and air quality sensors via LoRaWAN, WiFi, and BMS protocols.' },
            { q: 'How to automate AC scheduling in commercial buildings?', a: 'FusionEco enables time-based, occupancy-based, and weather-based AC automation with zone-level control and manual override capabilities.' },
        ],
        relatedSolutions: ['cafm-software', 'smart-building-management', 'asset-management'],
    },
    {
        slug: 'asset-management',
        translationKey: 'asset',
        icon: 'package',
        gradient: 'linear-gradient(135deg, #6366f1, #818cf8)',
        keywords: ['asset management software', 'asset lifecycle management', 'asset tracking system', 'QR code asset management', 'AMC tracking software', 'fixed asset register', 'equipment tracking software', 'asset depreciation tracking UAE'],
        metaTitle: 'Asset Lifecycle Management Software — QR Tagging & AMC Tracking | FusionEco',
        metaDescription: 'Track every asset from acquisition to disposal. QR code tagging, AMC contract tracking, depreciation & maintenance history. Built for UAE & Middle East enterprise.',
        h1: 'Asset Lifecycle Management Software — Track, Maintain, Optimize',
        description: 'FusionEco\'s asset management module enables complete lifecycle tracking — from procurement and commissioning to maintenance, depreciation, and disposal. Every asset tagged, tracked, and optimized.',
        features: [
            { icon: 'clipboard', title: 'Asset Register & Database', desc: 'Centralized register for all assets with specifications, locations, warranty info, and maintenance history.' },
            { icon: 'smartphone', title: 'QR Code Tagging', desc: 'Generate and scan QR codes for instant asset identification, history lookup, and work order creation.' },
            { icon: 'bar-chart', title: 'Depreciation Tracking', desc: 'Automatic depreciation calculations with multiple methods — straight-line, reducing balance, and custom schedules.' },
            { icon: 'file-text', title: 'AMC Contract Management', desc: 'Track annual maintenance contracts, warranty expirations, vendor SLAs, and renewal reminders.' },
            { icon: 'refresh-cw', title: 'Lifecycle Analytics', desc: 'Total cost of ownership analysis, replacement forecasting, and ROI tracking for every asset category.' },
            { icon: 'trending-up', title: 'Audit & Compliance', desc: 'Complete audit trail for every asset action, regulatory compliance tracking, and exportable reports.' },
        ],
        howItWorks: [
            { step: '01', title: 'Import Asset Data', desc: 'Bulk import your asset register from Excel/CSV or manual entry with our guided onboarding.' },
            { step: '02', title: 'Tag & Categorize', desc: 'Generate QR labels, categorize by type/location, and set up maintenance schedules per asset.' },
            { step: '03', title: 'Track & Maintain', desc: 'Automated work orders, AMC alerts, and warranty tracking keep every asset in peak condition.' },
            { step: '04', title: 'Analyze & Optimize', desc: 'Lifecycle cost analytics, replacement forecasting, and depreciation reports for informed decisions.' },
        ],
        faqs: [
            { q: 'What is asset lifecycle management?', a: 'Asset lifecycle management tracks every phase of an asset — acquisition, installation, maintenance, depreciation, and disposal — to optimize performance and reduce total cost of ownership.' },
            { q: 'What is AMC tracking in facility management?', a: 'AMC (Annual Maintenance Contract) tracking manages vendor service agreements, warranty periods, renewal dates, and SLA compliance for outsourced maintenance services.' },
            { q: 'How does QR tagging work for facility assets?', a: 'Each asset gets a unique QR label. Scanning it with a mobile device instantly shows asset details, maintenance history, and lets you create work orders or log inspections.' },
        ],
        relatedSolutions: ['cafm-software', 'preventive-maintenance', 'vendor-management'],
    },
    {
        slug: 'vendor-management',
        translationKey: 'vendor',
        icon: 'users',
        gradient: 'linear-gradient(135deg, #ec4899, #f472b6)',
        keywords: ['vendor management software', 'contractor management system', 'technician dispatch software', 'SLA tracking system', 'vendor performance management', 'FM vendor portal', 'subcontractor management', 'vendor management UAE'],
        metaTitle: 'Vendor & Technician Management Software — SLA Tracking & Dispatch | FusionEco',
        metaDescription: 'Onboard vendors, dispatch work orders, track SLAs & manage invoices. Streamline contractor management for FM companies in UAE, KSA, GCC. Free demo available.',
        h1: 'Vendor & Technician Management for Facility Operations',
        description: 'FusionEco\'s vendor management module streamlines contractor onboarding, work order assignment, SLA tracking, performance monitoring, and invoice management — all from one platform.',
        features: [
            { icon: 'user-check', title: 'Vendor Onboarding Portal', desc: 'Digital onboarding with document uploads, certifications, insurance verification, and approval workflows.' },
            { icon: 'clipboard', title: 'Work Order Assignment', desc: 'Auto-assign or manually dispatch work orders to vendors based on skill, location, SLA, and availability.' },
            { icon: 'bar-chart', title: 'SLA Performance Tracking', desc: 'Monitor response times, completion rates, quality scores, and SLA compliance for every vendor.' },
            { icon: 'dollar-sign', title: 'Invoice & Payment Tracking', desc: 'Link invoices to completed work orders, track costs per vendor, and generate spend analytics.' },
            { icon: 'star', title: 'Performance Scorecards', desc: 'Rate vendors on quality, timeliness, and compliance with automated performance trend reports.' },
            { icon: 'smartphone', title: 'Vendor Mobile App', desc: 'Vendors receive and update work orders, upload completion photos, and track payments via mobile.' },
        ],
        howItWorks: [
            { step: '01', title: 'Onboard Vendors', desc: 'Invite vendors to the portal, collect certifications, and set up SLA agreements digitally.' },
            { step: '02', title: 'Assign & Dispatch', desc: 'Create work orders and assign to vendors with SLA targets, checklists, and priority levels.' },
            { step: '03', title: 'Track Performance', desc: 'Monitor real-time completion status, SLA adherence, and quality metrics for every vendor.' },
            { step: '04', title: 'Review & Optimize', desc: 'Use scorecards and analytics to optimize vendor mix, renegotiate SLAs, and reduce costs.' },
        ],
        faqs: [
            { q: 'How to choose a vendor management system for FM companies?', a: 'Look for work order integration, SLA tracking, mobile access for vendors, performance scorecards, and invoice management. FusionEco includes all these in one platform.' },
            { q: 'How does vendor SLA tracking work?', a: 'Set response time and completion targets per work order type. The system automatically tracks performance against SLAs and alerts when deadlines approach.' },
        ],
        relatedSolutions: ['cafm-software', 'preventive-maintenance', 'asset-management'],
    },
    {
        slug: 'camera-health-monitoring',
        translationKey: 'camera',
        icon: 'camera',
        gradient: 'linear-gradient(135deg, #8b5cf6, #a78bfa)',
        keywords: ['camera health monitoring', 'NVR DVR monitoring', 'CCTV monitoring software', 'camera uptime dashboard', 'security camera management', 'CCTV health alerts', 'camera monitoring system UAE', 'video surveillance management'],
        metaTitle: 'Camera Health & NVR/DVR Monitoring — 100% Uptime Dashboard | FusionEco',
        metaDescription: 'Real-time camera health alerts, NVR/DVR storage monitoring & CCTV integration for security compliance. Achieve 100% camera uptime. FusionEco for UAE & GCC.',
        h1: 'Camera Health & NVR/DVR Monitoring Dashboard for Security Teams',
        description: 'FusionEco\'s camera health monitoring module provides real-time status alerts, storage monitoring, and integration with your CCTV infrastructure — ensuring 100% camera uptime and security compliance.',
        features: [
            { icon: 'activity', title: 'Live Camera Status', desc: 'Real-time monitoring of all cameras with instant alerts for offline, degraded, or tampered devices.' },
            { icon: 'database', title: 'NVR/DVR Storage Monitoring', desc: 'Track recording storage capacity, retention periods, and auto-alerts when storage reaches thresholds.' },
            { icon: 'bell', title: 'Automated Health Alerts', desc: 'Instant notifications via email, SMS, or WhatsApp when cameras go offline or experience issues.' },
            { icon: 'bar-chart', title: 'Uptime & SLA Reports', desc: 'Camera uptime dashboards, SLA compliance reports, and historical performance analytics.' },
            { icon: 'link', title: 'CCTV System Integration', desc: 'Integration with major NVR/DVR brands — Hikvision, Dahua, Axis, and more.' },
            { icon: 'calendar', title: 'Maintenance Scheduling', desc: 'Automated PPM schedules for camera cleaning, lens checks, and firmware updates.' },
        ],
        howItWorks: [
            { step: '01', title: 'Connect NVR/DVR Systems', desc: 'Integrate your existing CCTV infrastructure with FusionEco via API or ONVIF protocol.' },
            { step: '02', title: 'Configure Alerts', desc: 'Set up alert rules for offline cameras, storage warnings, and quality degradation.' },
            { step: '03', title: 'Monitor Dashboard', desc: 'View real-time camera status, storage levels, and uptime metrics across all sites.' },
            { step: '04', title: 'Maintain & Comply', desc: 'Schedule camera maintenance, generate compliance reports, and track security SLAs.' },
        ],
        faqs: [
            { q: 'How does camera health monitoring work in CAFM?', a: 'The system continuously pings cameras and NVRs, monitoring status, storage, and quality. Any issues trigger instant alerts to security teams and generate maintenance work orders.' },
            { q: 'Why is CCTV uptime important for facility management?', a: 'Camera downtime creates security blind spots. Monitoring ensures compliance with security SLAs, insurance requirements, and regulatory standards — critical for malls, hospitals, and government facilities.' },
        ],
        relatedSolutions: ['cafm-software', 'preventive-maintenance', 'smart-building-management'],
    },
    {
        slug: 'smart-building-management',
        translationKey: 'smartBuilding',
        icon: 'cpu',
        gradient: 'linear-gradient(135deg, #0ea5e9, #38bdf8)',
        keywords: ['smart building management', 'building management system', 'BMS integration', 'smart building software', 'intelligent building automation', 'building automation system UAE', 'smart building platform GCC', 'BMS software middle east'],
        metaTitle: 'Smart Building Management Software — IoT, BMS & Automation | FusionEco',
        metaDescription: 'Unified smart building platform combining IoT, BMS integration, energy optimization & intelligent automation. Operate buildings at peak efficiency. UAE, KSA, GCC.',
        h1: 'Smart Building Management Software — IoT, BMS & Intelligent Automation',
        description: 'FusionEco brings together CAFM, IoT, BMS, and intelligent automation into one unified smart building platform — enabling facility managers to operate buildings at peak efficiency with real-time intelligence.',
        features: [
            { icon: 'monitor', title: 'Unified Building Dashboard', desc: 'Single-pane-of-glass view for all building systems — HVAC, lighting, access control, fire safety, and energy.' },
            { icon: 'settings', title: 'Intelligent Automation', desc: 'Rule-based and AI-driven automation for HVAC scheduling, lighting controls, and occupancy management.' },
            { icon: 'bar-chart', title: 'Building Performance Analytics', desc: 'KPIs for energy efficiency, occupancy utilization, maintenance costs, and environmental compliance.' },
            { icon: 'link', title: 'BMS & Protocol Integration', desc: 'Connect with BACnet, Modbus, KNX, and OPC-UA protocols for seamless BMS integration.' },
            { icon: 'shield', title: 'Sustainability & Green Building', desc: 'LEED, Estidama, and WELL compliance tracking with automated environmental performance reporting.' },
            { icon: 'smartphone', title: 'Occupant Experience', desc: 'Tenant portals, complaint management, room booking, and visitor management for premium occupant experience.' },
        ],
        howItWorks: [
            { step: '01', title: 'Assess & Plan', desc: 'Our team audits your building systems and creates a smart building transformation roadmap.' },
            { step: '02', title: 'Integrate Systems', desc: 'Connect BMS, IoT sensors, access control, and fire safety systems into the FusionEco platform.' },
            { step: '03', title: 'Automate & Optimize', desc: 'Configure automation rules, energy schedules, and AI-driven optimization for all building systems.' },
            { step: '04', title: 'Monitor & Scale', desc: 'Real-time monitoring, continuous optimization, and expand to additional buildings in your portfolio.' },
        ],
        faqs: [
            { q: 'What is smart building management?', a: 'Smart building management uses IoT sensors, BMS integration, and AI to automate and optimize building operations — from HVAC and lighting to security and maintenance — for maximum efficiency and occupant comfort.' },
            { q: 'How does FusionEco integrate with existing BMS?', a: 'FusionEco connects via BACnet, Modbus, KNX, and OPC-UA protocols, providing a unified dashboard on top of your existing building management systems without replacing them.' },
            { q: 'What is the ROI of smart building technology?', a: 'Smart buildings typically achieve 30-40% energy savings, 50% reduction in maintenance costs, 25% improvement in space utilization, and significantly improved occupant satisfaction.' },
        ],
        relatedSolutions: ['cafm-software', 'iot-energy-management', 'asset-management'],
    },
];

export function getSolutionBySlug(slug: string): SolutionData | undefined {
    return solutions.find((s) => s.slug === slug);
}

export function getAllSolutionSlugs(): string[] {
    return solutions.map((s) => s.slug);
}
