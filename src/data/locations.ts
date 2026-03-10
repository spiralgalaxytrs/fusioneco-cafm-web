export interface LocationData {
    slug: string;
    metaTitle: string;
    metaDescription: string;
    h1: string;
    description: string;
    flag: string;
    geoRegion: string;
    highlights: string[];
}

export const locations: LocationData[] = [
    {
        slug: 'uae',
        metaTitle: 'CAFM & Smart Building Software — UAE | FusionEco',
        metaDescription: 'FusionEco CAFM platform for UAE facility managers — Smart Dubai aligned, Estidama compatible, ISO certified. Serving Dubai, Abu Dhabi, Sharjah and all Emirates.',
        h1: 'CAFM & Smart Building Software — UAE',
        description: 'FusionEco is the leading CAFM and IoT platform for facility management in the United Arab Emirates. Trusted by facility managers across Dubai, Abu Dhabi, Sharjah, and all seven Emirates.',
        flag: '🇦🇪',
        geoRegion: 'AE',
        highlights: ['Smart Dubai & Vision 2031 aligned', 'Estidama sustainability compliance', 'Local UAE support team', 'VAT-compliant invoicing', 'Arabic & English bilingual platform'],
    },
    {
        slug: 'saudi-arabia',
        metaTitle: 'Facility Management Software Saudi Arabia — Vision 2030 Ready | FusionEco',
        metaDescription: 'FusionEco CAFM for Saudi Arabia — Vision 2030 ready, NEOM compatible, supporting giga-projects. Smart facility management for Riyadh, Jeddah, and KSA.',
        h1: 'Facility Management Software Saudi Arabia — Vision 2030 Ready',
        description: 'FusionEco supports Saudi Arabia\'s Vision 2030 with intelligent facility management — serving NEOM, giga-projects, and enterprise facilities across Riyadh, Jeddah, and the Kingdom.',
        flag: '🇸🇦',
        geoRegion: 'SA',
        highlights: ['Vision 2030 & NEOM aligned', 'Giga-project scale ready', 'KSA regulatory compliance', 'Arabic-first platform experience', 'Local KSA implementation support'],
    },
    {
        slug: 'qatar',
        metaTitle: 'CAFM Platform Qatar — Facility & Building Management Solutions | FusionEco',
        metaDescription: 'FusionEco CAFM for Qatar — post-World Cup facility modernization, smart building management, and enterprise FM. Serving Doha and all of Qatar.',
        h1: 'CAFM Platform Qatar — Facility & Building Management Solutions',
        description: 'FusionEco powers Qatar\'s facility management transformation — serving post-World Cup infrastructure, smart buildings, and enterprise facilities across Doha and the nation.',
        flag: '🇶🇦',
        geoRegion: 'QA',
        highlights: ['Post-World Cup infrastructure FM', 'Qatar National Vision 2030 aligned', 'Smart building integration ready', 'Arabic & English support', 'Doha-based client success team'],
    },
    {
        slug: 'gcc-middle-east',
        metaTitle: 'CAFM Software for GCC & Middle East | FusionEco',
        metaDescription: 'FusionEco CAFM serves the entire GCC — UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman. Enterprise facility management platform for the Middle East market.',
        h1: 'CAFM Software for GCC & Middle East',
        description: 'FusionEco serves enterprise facility management across the entire GCC — UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, and Oman — with region-specific compliance and bilingual support.',
        flag: '🌍',
        geoRegion: 'GCC',
        highlights: ['Serving all 6 GCC nations', 'Region-wide compliance support', 'Multi-country portfolio management', 'Arabic & English bilingual', 'Regional implementation partners'],
    },
];

export function getLocationBySlug(slug: string): LocationData | undefined {
    return locations.find((l) => l.slug === slug);
}

export function getAllLocationSlugs(): string[] {
    return locations.map((l) => l.slug);
}
