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
];

export function getIndustryBySlug(slug: string): IndustryData | undefined {
    return industries.find((i) => i.slug === slug);
}

export function getAllIndustrySlugs(): string[] {
    return industries.map((i) => i.slug);
}
