export interface IndustryData {
    slug: string;
    icon: string;
    translationKey: string;
    keywords: string[];
    metaTitle: string;
    metaDescription: string;
    h1: string;
    description: string;
    painPoints: string[];
    solutions: string[];
    modules: string[];
    stats: { value: string; label: string }[];
}

export const industries: IndustryData[] = [
    {
        slug: 'commercial-real-estate',
        icon: 'building',
        translationKey: 'realEstate',
        keywords: ['cafm software commercial real estate', 'property management CAFM', 'multi-property facility management', 'real estate maintenance software UAE', 'building operations software'],
        metaTitle: 'CAFM Software for Commercial Real Estate — Multi-Property Management | FusionEco',
        metaDescription: 'Multi-property dashboard, automated PPM, energy monitoring & vendor management for commercial real estate portfolios in UAE, KSA & GCC. Book a free demo.',
        h1: 'CAFM Software for Commercial Real Estate',
        description: 'Manage multiple properties, track assets, optimize energy, and coordinate vendors — all from one unified dashboard built for commercial real estate portfolios in the Middle East.',
        painPoints: ['Managing maintenance across multiple properties', 'Lack of real-time visibility into building operations', 'High energy costs without monitoring or optimization', 'Manual vendor coordination and SLA tracking'],
        solutions: ['Unified multi-property dashboard with portfolio-wide analytics', 'Real-time IoT monitoring for energy, HVAC, and occupancy', 'Automated PPM with mobile technician dispatch', 'Vendor performance scorecards and digital SLA management'],
        modules: ['CAFM & PPM', 'IoT Energy Monitoring', 'Asset Management', 'Vendor Management'],
        stats: [{ value: '35%', label: 'Reduction in maintenance costs' }, { value: '40%', label: 'Energy savings' }, { value: '98%', label: 'PPM compliance rate' }],
    },
    {
        slug: 'shopping-malls',
        icon: 'shopping-bag',
        translationKey: 'malls',
        keywords: ['cafm software shopping malls', 'mall management system', 'mall maintenance software', 'shopping center facility management', 'tenant complaint management'],
        metaTitle: 'CAFM Software for Shopping Malls — Vendor & Tenant Management | FusionEco',
        metaDescription: 'Automate vendor management, PPM scheduling & tenant complaint tracking for shopping malls. Achieve 100% camera uptime & 30% energy savings. UAE, KSA, GCC.',
        h1: 'CAFM Software for Shopping Malls in the Middle East',
        description: 'Streamline mall operations with automated vendor management, PPM scheduling, tenant complaint handling, and energy optimization — serving malls across UAE, Saudi Arabia, and GCC.',
        painPoints: ['Complex vendor ecosystem with dozens of contractors', 'Tenant complaints requiring rapid response', 'Energy-intensive operations with high HVAC costs', 'Critical security and CCTV compliance requirements'],
        solutions: ['Centralized vendor portal with automated work order dispatch', 'Digital complaint management with SLA-driven escalation', 'IoT energy monitoring with smart AC scheduling', 'Camera health monitoring with uptime SLA reports'],
        modules: ['Vendor Management', 'CAFM & PPM', 'IoT Energy', 'Camera Monitoring', 'Complaint Management'],
        stats: [{ value: '60%', label: 'Faster complaint resolution' }, { value: '30%', label: 'Reduction in energy costs' }, { value: '100%', label: 'Camera uptime achieved' }],
    },
    {
        slug: 'hospitals-healthcare',
        icon: 'heart',
        translationKey: 'healthcare',
        keywords: ['cafm software hospitals', 'healthcare facility management', 'hospital maintenance software', 'medical equipment management', 'healthcare compliance software'],
        metaTitle: 'CAFM Software for Hospitals & Healthcare — Critical Asset Management | FusionEco',
        metaDescription: 'Ensure critical medical equipment uptime, regulatory compliance & rapid reactive maintenance for hospitals. 99.5% asset uptime guaranteed. UAE, KSA, GCC.',
        h1: 'CAFM Software for Hospitals & Healthcare Facilities',
        description: 'Ensure critical asset uptime, regulatory compliance, and rapid reactive maintenance for healthcare facilities — where equipment reliability directly impacts patient safety.',
        painPoints: ['Critical equipment downtime affecting patient care', 'Strict regulatory and compliance requirements', 'Reactive maintenance overload from aging infrastructure', 'Complex scheduling around patient care operations'],
        solutions: ['Priority-based PPM for critical medical equipment', 'Automated compliance tracking and audit-ready reports', 'Real-time asset health monitoring with predictive alerts', 'Non-disruptive maintenance scheduling for clinical areas'],
        modules: ['CAFM & PPM', 'Asset Management', 'Compliance Tracking', 'Reactive Maintenance'],
        stats: [{ value: '99.5%', label: 'Critical asset uptime' }, { value: '50%', label: 'Reduction in reactive maintenance' }, { value: '100%', label: 'Compliance audit pass rate' }],
    },
    {
        slug: 'hotels-hospitality',
        icon: 'hotel',
        translationKey: 'hospitality',
        keywords: ['cafm software hotels', 'hotel maintenance management', 'hospitality facility management', 'hotel energy management', 'guest experience operations'],
        metaTitle: 'CAFM Software for Hotels & Hospitality — Guest Experience & Energy | FusionEco',
        metaDescription: 'Predictive maintenance, energy optimization & rapid issue resolution for hotels. 45% fewer guest complaints, 35% energy savings. UAE, KSA, GCC hospitality.',
        h1: 'CAFM Software for Hotels & Hospitality',
        description: 'Deliver exceptional guest experiences with predictive maintenance, energy optimization, and rapid issue resolution — purpose-built for hotels and hospitality across the GCC.',
        painPoints: ['Guest complaints from maintenance issues affecting experience', 'High energy costs across large hotel properties', 'Seasonal demand fluctuations in maintenance workload', 'Multiple systems for housekeeping, engineering, and management'],
        solutions: ['Predictive maintenance to prevent guest-impacting failures', 'IoT-driven energy optimization for rooms and common areas', 'Dynamic scheduling that scales with occupancy levels', 'Unified platform replacing fragmented hotel operations tools'],
        modules: ['CAFM & PPM', 'IoT Energy', 'Complaint Management', 'Asset Management'],
        stats: [{ value: '45%', label: 'Fewer guest complaints' }, { value: '35%', label: 'Energy cost reduction' }, { value: '98%', label: 'First-time fix rate' }],
    },
    {
        slug: 'government-facilities',
        icon: 'landmark',
        translationKey: 'government',
        keywords: ['cafm software government', 'government facility management', 'public building maintenance', 'Vision 2030 compliance', 'government building management UAE'],
        metaTitle: 'CAFM Software for Government Facilities — Compliance & Scale | FusionEco',
        metaDescription: 'Compliance-ready, secure CAFM for government buildings & public infrastructure. Aligned with Vision 2030 & Smart City initiatives. On-premise deployment available.',
        h1: 'CAFM Software for Government Facilities',
        description: 'Compliance-ready, secure, and scalable facility management for government buildings and public infrastructure — aligned with Vision 2030 and Smart City initiatives.',
        painPoints: ['Strict government compliance and audit requirements', 'Large-scale building portfolios with aging infrastructure', 'Budget constraints requiring proven ROI', 'Data security and sovereignty requirements'],
        solutions: ['Automated compliance tracking with government-standard reporting', 'Portfolio-wide PPM and asset management at scale', 'ROI dashboards demonstrating cost savings and efficiency', 'On-premise deployment option for data sovereignty'],
        modules: ['CAFM & PPM', 'Asset Management', 'Compliance', 'Reporting & Analytics'],
        stats: [{ value: '100%', label: 'Audit compliance' }, { value: '40%', label: 'Operational cost reduction' }, { value: '500+', label: 'Buildings managed' }],
    },
    {
        slug: 'fm-companies',
        icon: 'wrench',
        translationKey: 'fmCompanies',
        keywords: ['cafm software FM companies', 'facility management company software', 'FM service provider platform', 'multi-client CAFM', 'FM company management system'],
        metaTitle: 'CAFM Software for FM Companies — Multi-Client Portfolio Management | FusionEco',
        metaDescription: 'Multi-client management, intelligent technician dispatch & white-label reporting for FM service providers. Scale operations 3x. UAE, KSA, GCC.',
        h1: 'CAFM Software for FM Companies & Service Providers',
        description: 'Manage multiple client portfolios, dispatch technicians efficiently, track SLAs, and generate branded reports — purpose-built for FM companies and service providers in the GCC.',
        painPoints: ['Managing multiple client portfolios simultaneously', 'Technician scheduling and dispatch inefficiency', 'Client SLA tracking and reporting burden', 'Scaling operations without proportional cost increase'],
        solutions: ['Multi-tenant architecture with client-specific dashboards', 'Intelligent technician dispatch based on skills and proximity', 'Automated SLA tracking with white-label client reports', 'Scalable platform that grows with your client base'],
        modules: ['CAFM & PPM', 'Vendor & Technician Management', 'SLA Tracking', 'Client Reporting'],
        stats: [{ value: '3x', label: 'More clients per manager' }, { value: '70%', label: 'Faster report generation' }, { value: '95%', label: 'SLA compliance' }],
    },
    {
        slug: 'banks',
        icon: 'vault',
        translationKey: 'banks',
        keywords: ['cafm software banks', 'bank branch facility management', 'bank maintenance software', 'ATM site maintenance', 'financial institution facility management'],
        metaTitle: 'CAFM Software for Banks — Branch, Security & Critical Systems | FusionEco',
        metaDescription: 'One view of every branch, ATM site and office: security and CCTV health, UPS and IT room monitoring, audit-ready PPM and energy control for banks in UAE, KSA & GCC.',
        h1: 'CAFM Software for Banks & Financial Institutions',
        description: 'Keep every branch, ATM site and head office secure, powered and audit-ready — with security health, critical power and planned maintenance managed from one platform across the GCC.',
        painPoints: ['Branches and ATM sites spread across many cities', 'Security systems and CCTV that must never be offline', 'Critical IT rooms, UPS and generators behind banking services', 'Strict audit, regulatory and business-continuity requirements'],
        solutions: ['One portfolio view of every branch, ATM site and office, attention first', 'Camera health and security panel monitoring with SLA-tracked fixes', 'Live UPS, generator and IT rack readings with alarms before an outage', 'Audit-ready PPM records, documents and compliance reports per site'],
        modules: ['CAFM & PPM', 'Camera Monitoring', 'IoT Energy Monitoring', 'Compliance Tracking'],
        stats: [{ value: '24/7', label: 'Security and critical power monitoring' }, { value: '1', label: 'View across every branch' }, { value: 'Audit-ready', label: 'PPM and compliance records' }],
    },
    {
        slug: 'residential-communities',
        icon: 'home',
        translationKey: 'residential',
        keywords: ['cafm software residential communities', 'housing complex maintenance software', 'community facility management', 'residential building maintenance UAE', 'gated community management system'],
        metaTitle: 'CAFM Software for Residential Communities & Housing Complexes | FusionEco',
        metaDescription: 'Resident requests, shared plant monitoring, common-area energy and water, and vendor SLAs for residential communities and housing complexes in UAE, KSA & GCC.',
        h1: 'CAFM Software for Residential Communities & Housing Complexes',
        description: 'Run residential communities and housing complexes from one record — resident requests, lifts, pumps and tanks, common-area energy and water, and every contractor on site.',
        painPoints: ['High volumes of resident maintenance requests across many units', 'Shared plant — lifts, pumps, tanks and chillers — with no live visibility', 'Common-area energy and water costs that keep rising', 'Many contractors for security, cleaning, landscaping and MEP'],
        solutions: ['Resident request links that become tracked work orders with SLAs', 'Live pump, tank and plant readings with alarms before residents notice', 'Common-area energy and water metered block by block and floor by floor', 'Vendor work orders, SLAs and performance in one place'],
        modules: ['CAFM & PPM', 'IoT Energy Monitoring', 'Asset Management', 'Vendor Management'],
        stats: [{ value: '24/7', label: 'Resident request intake' }, { value: '1', label: 'Record for every block, unit and asset' }, { value: 'Live', label: 'Pump, tank and plant status' }],
    },
    {
        slug: 'educational-institutions',
        icon: 'graduation-cap',
        translationKey: 'education',
        keywords: ['cafm software schools', 'university facility management', 'campus maintenance software', 'school building management UAE', 'education facility management'],
        metaTitle: 'CAFM Software for Schools, Universities & Campuses | FusionEco',
        metaDescription: 'Classroom air quality and comfort, HVAC checked against occupancy, campus-wide PPM and safety inspections for schools, colleges and universities in UAE, KSA & GCC.',
        h1: 'CAFM Software for Educational Institutions',
        description: 'Healthy, safe and efficient campuses for schools, colleges and universities — classroom comfort and CO₂, energy matched to occupancy, and every inspection on schedule.',
        painPoints: ['Large campuses with classrooms, labs, halls and sports facilities', 'Poor air quality and comfort affecting learning', 'Energy wasted in empty classrooms after hours and during holidays', 'Safety inspections and statutory checks across many buildings'],
        solutions: ['One hierarchy for every campus, building, floor and room', 'CO₂ and comfort readings per classroom, checked against their limits', 'HVAC and lighting checked against room occupancy', 'Planned inspections, fire safety checks and compliance documents tracked'],
        modules: ['CAFM & PPM', 'IoT Energy Monitoring', 'Asset Management', 'Compliance Tracking'],
        stats: [{ value: 'Per room', label: 'CO₂ and comfort readings' }, { value: '1', label: 'Hierarchy from campus to room' }, { value: 'Live', label: 'HVAC occupancy checks' }],
    },
];

export function getIndustryBySlug(slug: string): IndustryData | undefined {
    return industries.find((i) => i.slug === slug);
}

export function getAllIndustrySlugs(): string[] {
    return industries.map((i) => i.slug);
}

/** Photo per industry (CC0 stock from StockSnap, 960×600 WebP in public/images/industries/). */
export const INDUSTRY_PHOTOS: Record<string, { src: string; alt: string }> = {
    'commercial-real-estate': { src: '/images/industries/commercial-real-estate.webp', alt: 'Glass office towers seen from street level' },
    'shopping-malls': { src: '/images/industries/shopping-malls.webp', alt: 'Busy multi-level shopping mall atrium with escalators' },
    'hospitals-healthcare': { src: '/images/industries/hospitals-healthcare.webp', alt: 'Bright hospital corridor with medical staff' },
    'hotels-hospitality': { src: '/images/industries/hotels-hospitality.webp', alt: 'Resort hotel pool lined with palm trees' },
    'government-facilities': { src: '/images/industries/government-facilities.webp', alt: 'Historic government building courtyard' },
    'fm-companies': { src: '/images/industries/fm-companies.webp', alt: 'Technician servicing network equipment in a server rack' },
    banks: { src: '/images/industries/banks.webp', alt: 'Classical bank building with stone columns' },
    'residential-communities': { src: '/images/industries/residential-communities.webp', alt: 'Modern residential apartment tower' },
    'educational-institutions': { src: '/images/industries/educational-institutions.webp', alt: 'University campus buildings among trees' },
};
