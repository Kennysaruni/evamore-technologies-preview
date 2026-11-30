export interface ServiceItem {
    title: string;
    description: string;
    tag?: string;
    imageUrl?: string;
}

export interface ProjectHighlight {
    title: string;
    area: string;
    system: string;
    imageUrl: string;
}

export interface ProspectDemo {
    slug: string;
    isFlagship?: boolean;
    businessName: string;
    city: string;
    serviceAreas: string[];
    phoneDisplay: string;
    phoneHref: string;
    rating: string;
    reviewCount: number;
    currentSpeedScore?: number;
    currentLcp?: string;
    headline: string;
    subheadline: string;
    warrantyNote: string;
    accentHex: string;
    secondaryAccentHex?: string;
    logoUrl?: string;
    heroImage?: string;
    secondaryImage?: string;
    stats?: { value: string; label: string }[];
    services: ServiceItem[];
    projects?: ProjectHighlight[];
}

export const PROSPECTS: Record<string, ProspectDemo> = {
    'northline-roofing': {
        slug: 'northline-roofing',
        isFlagship: true,
        businessName: 'Northline Roofing & Sheet Metal',
        city: 'Mississauga',
        serviceAreas: ['Mississauga', 'Brampton', 'Etobicoke', 'Oakville', 'Toronto'],
        phoneDisplay: '(905) 555-0194',
        phoneHref: '+19055550194',
        rating: '4.9',
        reviewCount: 118,
        headline: 'Ontario Winter-Ready Roofs.',
        subheadline: 'Local Peel crews on your roof. Get an instant price below or call for same-day roof checks.',
        warrantyNote: '10-Year Workmanship Guarantee · WSIB Insured',
        // Matched directly to Northline Roofing's forest-to-lime green logo (#2E8B22 / #7AC125)
        accentHex: '#2E8B22',
        secondaryAccentHex: '#7AC125',
        logoUrl: '/logos/northline-roofing.png',
        heroImage:
            'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=1400&q=85',
        secondaryImage:
            'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=900&q=80',
        stats: [
            { value: '10-Yr', label: 'Roof Warranty' },
            { value: 'Same-Day', label: 'Leak Dispatch' },
            { value: '100%', label: 'WSIB Insured' },
        ],
        services: [
            {
                title: 'Asphalt Shingle Roofs',
                description: 'Full tear-off, ice-and-water shield & 130mph architectural shingles.',
                tag: '25-Yr Roof',
                imageUrl:
                    'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Standing Seam Metal',
                description: 'Concealed-fastener steel roof panels with zero exposed screws.',
                tag: '50-Yr Lifespan',
                imageUrl:
                    'https://images.unsplash.com/photo-1779941674155-429b26d214c4?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Emergency Roof Repair',
                description: 'Active roofers on-site for tarping, flashing & blown shingles.',
                tag: 'Same-Day Crew',
                imageUrl:
                    'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Eavestroughs & Flashing',
                description: 'Seamless aluminum gutters, leaf guards & waterproof roof flashing.',
                tag: 'Zero Leaks',
                imageUrl:
                    'https://images.unsplash.com/photo-1634853982486-c06f0e17940f?auto=format&fit=crop&w=900&q=80',
            },
        ],
        projects: [
            {
                title: 'Port Credit Shingle Tear-Off',
                area: 'Mississauga',
                system: 'Architectural Shingles · Crew Installation',
                imageUrl:
                    'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Lorne Park Metal Dormer Roof',
                area: 'Mississauga',
                system: 'Standing Seam Steel · Matte Charcoal',
                imageUrl:
                    'https://images.unsplash.com/photo-1779941674155-429b26d214c4?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Peel Region Flashing & Ridge Rebuild',
                area: 'Brampton',
                system: 'Two-Man Crew · Chimney & Valley Seal',
                imageUrl:
                    'https://images.unsplash.com/photo-1635424709870-cdc6e64f0e20?auto=format&fit=crop&w=900&q=80',
            },
        ],
    },

    'frank-merci': {
        slug: 'frank-merci',
        businessName: 'Frank Merci Roofing',
        city: 'Brampton',
        serviceAreas: ['Brampton', 'Mississauga', 'Caledon', 'Vaughan', 'Etobicoke'],
        phoneDisplay: '(905) 555-0142',
        phoneHref: '+19055550142',
        rating: '5.0',
        reviewCount: 30,
        headline: 'Owner-Led Brampton Roofers.',
        subheadline: '30 five-star reviews. Check your roof price in 30 seconds or call Frank directly.',
        warrantyNote: 'Full Yard Cleanup & Magnetic Nail Sweep Included',
        // Matched directly to Frank Merci Roofing's monochrome Jet Black & White emblem (#141414)
        accentHex: '#141414',
        secondaryAccentHex: '#404040',
        logoUrl: '/logos/frank-merci.jpg',
        heroImage:
            'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=1400&q=85',
        secondaryImage:
            'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=900&q=80',
        stats: [
            { value: '5.0 ★', label: '30 Google Reviews' },
            { value: 'Owner', label: 'On Every Roof' },
            { value: '1-Day', label: 'Clean Turnaround' },
        ],
        services: [
            {
                title: 'Shingle Roof Replacement',
                description: 'Complete shingle tear-off, deck check & ice-shield protection.',
                tag: 'Most Popular',
                imageUrl:
                    'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Fast Roof Leak Repair',
                description: 'Skylights, vents, valleys & flashing fixed right the first time.',
                tag: 'Targeted Fix',
                imageUrl:
                    'https://images.unsplash.com/photo-1786295866839-d17f879c65cd?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Gutters, Soffit & Fascia',
                description: 'Vented aluminum soffits & heavy-gauge seamless eavestroughs.',
                tag: 'Roofline Trim',
                imageUrl:
                    'https://images.unsplash.com/photo-1634853982486-c06f0e17940f?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Ridge & Shingle Tune-Ups',
                description: 'Wind-damaged shingle replacement, ridge vents & roof sealing.',
                tag: 'Preventative',
                imageUrl:
                    'https://images.unsplash.com/photo-1605450098589-d2586aafa386?auto=format&fit=crop&w=900&q=80',
            },
        ],
        projects: [
            {
                title: 'Bramalea Full Roof Tear-Off',
                area: 'Brampton',
                system: 'Architectural Shingles + Ice Barrier',
                imageUrl:
                    'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Mount Pleasant Shingle Install',
                area: 'Brampton',
                system: 'High-Wind Timberline Shingles',
                imageUrl:
                    'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Caledon Flashing & Gutter Upgrade',
                area: 'Caledon',
                system: 'Window Flashing & Seamless Eaves',
                imageUrl:
                    'https://images.unsplash.com/photo-1786295866839-d17f879c65cd?auto=format&fit=crop&w=900&q=80',
            },
        ],
    },

    'trio-roofing': {
        slug: 'trio-roofing',
        businessName: 'Trio Roofing Systems',
        city: 'Brampton',
        serviceAreas: ['Brampton', 'Mississauga', 'Georgetown', 'Oakville', 'Toronto'],
        phoneDisplay: '(905) 555-0168',
        phoneHref: '+19055550168',
        rating: '4.4',
        reviewCount: 14,
        currentSpeedScore: 38,
        currentLcp: '7.4s',
        headline: 'Trusted Brampton Roofing Crews.',
        subheadline: 'No waiting on callbacks. Estimate your roof cost right here or call our crew line.',
        warrantyNote: 'Licensed, Insured & Serving Peel Region Homeowners',
        // Matched directly to Trio Roofing Systems' Cobalt Blue & Steel Grey logo (#0767AE / #47484C)
        accentHex: '#0767AE',
        secondaryAccentHex: '#47484C',
        logoUrl: '/logos/trio-roofing.jpg',
        heroImage:
            'https://images.unsplash.com/photo-1635424709870-cdc6e64f0e20?auto=format&fit=crop&w=1400&q=85',
        secondaryImage:
            'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=900&q=80',
        stats: [
            { value: '24/7', label: 'Leak Dispatch' },
            { value: '15-Min', label: 'On-Roof Check' },
            { value: '10-Yr', label: 'Labor Warranty' },
        ],
        services: [
            {
                title: 'Residential Re-Roofing',
                description: 'Complete shingle systems, ice barrier & balanced roof vents.',
                tag: 'Full Roof',
                imageUrl:
                    'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Metal & Commercial Roofs',
                description: 'Standing seam steel & low-slope membranes built to last.',
                tag: 'Heavy-Duty',
                imageUrl:
                    'https://images.unsplash.com/photo-1537902681360-cee1e4f5206b?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Emergency Roof Dispatch',
                description: 'Two-man crew dispatched fast for wind damage & active leaks.',
                tag: 'Rapid Crew',
                imageUrl:
                    'https://images.unsplash.com/photo-1635424709870-cdc6e64f0e20?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Flashing & Roof Tune-Ups',
                description: 'Chimney flashing, skylight seals & full photo roof inspections.',
                tag: 'Certified Check',
                imageUrl:
                    'https://images.unsplash.com/photo-1786295866839-d17f879c65cd?auto=format&fit=crop&w=900&q=80',
            },
        ],
        projects: [
            {
                title: 'Creditview Crew Roof Rebuild',
                area: 'Brampton',
                system: 'Two-Man Crew · Full Deck & Shingle Upgrade',
                imageUrl:
                    'https://images.unsplash.com/photo-1635424709870-cdc6e64f0e20?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Heart Lake Shingle Replacement',
                area: 'Brampton',
                system: 'Architectural Shingles · Charcoal Black',
                imageUrl:
                    'https://images.unsplash.com/photo-1605450098589-d2586aafa386?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Erin Mills Storm Roof Repair',
                area: 'Mississauga',
                system: 'Same-Day Shingle & Flashing Restoration',
                imageUrl:
                    'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=900&q=80',
            },
        ],
    },
};

export function getProspect(slug: string): ProspectDemo | undefined {
    return PROSPECTS[slug.toLowerCase()];
}
