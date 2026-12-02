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
    logoDarkBg?: boolean;
    logoRounded?: boolean;
    currency?: 'CAD' | 'USD';
    regionLabel?: string;
    postalPlaceholder?: string;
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

    'armor-all-roofing': {
        slug: 'armor-all-roofing',
        businessName: 'Armor All Roofing',
        city: 'Riverview',
        serviceAreas: ['Riverview', 'Tampa', 'Apollo Beach', 'Brandon', 'Gibsonton'],
        phoneDisplay: '(813) 416-7362',
        phoneHref: '+18134167362',
        rating: '4.8',
        reviewCount: 94,
        headline: 'Storm-Proof Tampa Bay Roofs.',
        subheadline: 'Hurricane-rated replacements & storm claim experts. Price your roof below or call our crew now.',
        warrantyNote: 'Licensed Florida Roofers · Hurricane & Storm Claim Specialists',
        // Matched directly to Armor All Roofing's Storm Blue & Gold Shield logo (#2A61A3 / #C89C5B)
        accentHex: '#2A61A3',
        secondaryAccentHex: '#C89C5B',
        logoUrl: '/logos/armour%20all.jpg',
        currency: 'USD',
        regionLabel: 'Tampa Bay',
        postalPlaceholder: 'ZIP Code (e.g. 33568)',
        heroImage:
            'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=1400&q=85',
        secondaryImage:
            'https://images.unsplash.com/photo-1635424709870-cdc6e64f0e20?auto=format&fit=crop&w=900&q=80',
        stats: [
            { value: '4.8 ★', label: 'Tampa Bay Reviews' },
            { value: 'Same-Day', label: 'Storm Inspections' },
            { value: '0%', label: 'Financing Options' },
        ],
        services: [
            {
                title: 'Hurricane-Rated Shingles',
                description: 'Full tear-off, peel-and-stick underlayment & high-wind architectural shingles.',
                tag: 'Storm-Rated',
                imageUrl:
                    'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Storm & Insurance Claims',
                description: 'Photo-documented wind & hail roof inspections built for Florida insurers.',
                tag: 'Claim Support',
                imageUrl:
                    'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Standing Seam Metal',
                description: 'Coastal-grade metal roof panels engineered for Florida heat & uplift.',
                tag: '50-Yr Lifespan',
                imageUrl:
                    'https://images.unsplash.com/photo-1779941674155-429b26d214c4?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Fast Leak & Flashing Repair',
                description: 'Rapid crew dispatch for active leaks, boots, valleys & ridge vents.',
                tag: 'Same-Day Crew',
                imageUrl:
                    'https://images.unsplash.com/photo-1786295866839-d17f879c65cd?auto=format&fit=crop&w=900&q=80',
            },
        ],
        projects: [
            {
                title: 'Riverview Hurricane Re-Roof',
                area: 'Riverview, FL',
                system: 'High-Wind Architectural Shingles + Peel & Stick',
                imageUrl:
                    'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Apollo Beach Coastal Metal Roof',
                area: 'Apollo Beach, FL',
                system: 'Standing Seam Steel · Wind-Mitigation Certified',
                imageUrl:
                    'https://images.unsplash.com/photo-1779941674155-429b26d214c4?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'SouthShore Storm Restoration',
                area: 'Tampa Bay, FL',
                system: 'Two-Man Crew · Decking & Flashing Rebuild',
                imageUrl:
                    'https://images.unsplash.com/photo-1635424709870-cdc6e64f0e20?auto=format&fit=crop&w=900&q=80',
            },
        ],
    },

    'brandon-roofing': {
        slug: 'brandon-roofing',
        businessName: 'Brandon Roofing',
        city: 'Brandon',
        serviceAreas: ['Brandon', 'Riverview', 'Tampa', 'Plant City', 'Wesley Chapel'],
        phoneDisplay: '(813) 538-8200',
        phoneHref: '+18135388200',
        rating: '5.0',
        reviewCount: 64,
        headline: 'Family Keeping Families Dry.',
        subheadline: '3rd-generation Tampa Bay roofers since 1986. Check your roof price in 30 seconds or call us.',
        warrantyNote: 'FL State Certified Lic #CCC1332837 · Family-Owned Since 1986',
        // Matched directly to Brandon Roofing's Deep Coastal Blue & Florida Sun Gold logo (#125789 / #F4B41A)
        accentHex: '#125789',
        secondaryAccentHex: '#F4B41A',
        logoUrl: '/logos/brandon%20roofing.jpg',
        logoRounded: true,
        currency: 'USD',
        regionLabel: 'Tampa Bay',
        postalPlaceholder: 'ZIP Code (e.g. 33511)',
        heroImage:
            'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=1400&q=85',
        secondaryImage:
            'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=900&q=80',
        stats: [
            { value: 'Since 1986', label: '3rd-Gen Family' },
            { value: '5.0 ★', label: 'Verified Rating' },
            { value: '1-Day', label: 'Clean Installs' },
        ],
        services: [
            {
                title: 'Full Roof Replacements',
                description: 'Complete tear-offs, decking inspection & wind-mitigation ready systems.',
                tag: 'Most Popular',
                imageUrl:
                    'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Honest Roof Repairs',
                description: 'Straightforward repair-vs-replace inspections for leaks, tiles & flashing.',
                tag: 'No Upsells',
                imageUrl:
                    'https://images.unsplash.com/photo-1786295866839-d17f879c65cd?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Metal & Tile Roof Systems',
                description: 'Durable coastal metal and concrete/clay tile roofing built for Florida sun.',
                tag: 'Long-Life',
                imageUrl:
                    'https://images.unsplash.com/photo-1605450098589-d2586aafa386?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Flat & Commercial Roofs',
                description: 'Low-slope membranes for patios, additions & multi-tenant offices.',
                tag: 'Commercial',
                imageUrl:
                    'https://images.unsplash.com/photo-1537902681360-cee1e4f5206b?auto=format&fit=crop&w=900&q=80',
            },
        ],
        projects: [
            {
                title: 'Brandon Single-Day Tear-Off',
                area: 'Brandon, FL',
                system: 'Architectural Shingles + Full Magnetic Cleanup',
                imageUrl:
                    'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Valrico Tile & Valley Restoration',
                area: 'Valrico, FL',
                system: 'Underlayment Upgrade + Flashing Seal',
                imageUrl:
                    'https://images.unsplash.com/photo-1605450098589-d2586aafa386?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Wesley Chapel Crew Install',
                area: 'Wesley Chapel, FL',
                system: 'Wind-Mitigation Certified Roof Replacement',
                imageUrl:
                    'https://images.unsplash.com/photo-1635424709870-cdc6e64f0e20?auto=format&fit=crop&w=900&q=80',
            },
        ],
    },

    'southern-pro-restoration': {
        slug: 'southern-pro-restoration',
        businessName: 'Southern Pro Restoration',
        city: 'Tampa',
        serviceAreas: ['Tampa', 'Brandon', 'Riverview', 'St. Petersburg', 'Sarasota'],
        phoneDisplay: '(813) 720-7663',
        phoneHref: '+18137207663',
        rating: '4.8',
        reviewCount: 215,
        headline: 'GAF Master Elite Tampa Roofs.',
        subheadline: 'Top 2% certified roofing crews. Get an instant USD ballpark below or book a free inspection.',
        warrantyNote: 'GAF Master Elite® Contractor · BBB A+ Accredited',
        // Matched to Southern Pro's bold monochrome white-on-black emblem & GAF Master Elite palette (#141923)
        accentHex: '#141923',
        secondaryAccentHex: '#B91C1C',
        logoUrl: '/logos/southern%20pro.png',
        logoDarkBg: true,
        currency: 'USD',
        regionLabel: 'Tampa Bay',
        postalPlaceholder: 'ZIP Code (e.g. 33619)',
        heroImage:
            'https://images.unsplash.com/photo-1635424709870-cdc6e64f0e20?auto=format&fit=crop&w=1400&q=85',
        secondaryImage:
            'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=900&q=80',
        stats: [
            { value: 'Top 2%', label: 'GAF Master Elite' },
            { value: 'A+ BBB', label: 'Accredited Rating' },
            { value: '1-Day', label: 'Roof Turnaround' },
        ],
        services: [
            {
                title: 'GAF Shingle Systems',
                description: 'Master Elite installations backed by Golden Pledge® manufacturer warranties.',
                tag: 'Master Elite',
                imageUrl:
                    'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Hurricane & Storm Restoration',
                description: 'Emergency tarping, wind/hail documentation & full insurance restoration.',
                tag: 'Rapid Response',
                imageUrl:
                    'https://images.unsplash.com/photo-1635424709870-cdc6e64f0e20?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Metal & Tile Roofing',
                description: 'Energy-efficient standing seam steel and coastal Florida tile roofs.',
                tag: '50-Yr System',
                imageUrl:
                    'https://images.unsplash.com/photo-1779941674155-429b26d214c4?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Skylights, Flashing & Repairs',
                description: 'Precision leak diagnostics, skylight replacements & commercial flat roofs.',
                tag: 'Zero Leaks',
                imageUrl:
                    'https://images.unsplash.com/photo-1786295866839-d17f879c65cd?auto=format&fit=crop&w=900&q=80',
            },
        ],
        projects: [
            {
                title: 'South Tampa Master Elite Re-Roof',
                area: 'Tampa, FL',
                system: 'GAF Timberline HDZ® · 1-Day Crew Completion',
                imageUrl:
                    'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'St. Petersburg Coastal Metal Upgrade',
                area: 'St. Petersburg, FL',
                system: 'Standing Seam Metal · High-Velocity Wind Rated',
                imageUrl:
                    'https://images.unsplash.com/photo-1537902681360-cee1e4f5206b?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Sarasota Storm Damage Restoration',
                area: 'Sarasota, FL',
                system: 'Full Decking Rebuild + Peel-and-Stick Shield',
                imageUrl:
                    'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=900&q=80',
            },
        ],
    },

    'albritton-roofing': {
        slug: 'albritton-roofing',
        businessName: 'Albritton Roofing Industries',
        city: 'St. Petersburg',
        serviceAreas: ['St. Petersburg', 'Clearwater', 'Pinellas Park', 'Largo', 'Tampa Bay'],
        phoneDisplay: '(727) 822-1722',
        phoneHref: '+17278221722',
        rating: '4.6',
        reviewCount: 78,
        headline: 'Pinellas Roofing Heritage Since 1949.',
        subheadline: 'Steep-slope shingles, clay tile, metal & flat roofs across St. Pete. Price your roof below or call ARI.',
        warrantyNote: 'Serving Pinellas County Since 1949 · Clean BBB Record',
        // Matched directly to ARI Albritton Roofing's Royal Blue & Crimson Red logo (#1E32C8 / #DC1418)
        accentHex: '#1E32C8',
        secondaryAccentHex: '#DC1418',
        logoUrl: '/logos/albritton-roofing.png',
        currency: 'USD',
        regionLabel: 'Pinellas County',
        postalPlaceholder: 'ZIP Code (e.g. 33713)',
        heroImage:
            'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=1400&q=85',
        secondaryImage:
            'https://images.unsplash.com/photo-1605450098589-d2586aafa386?auto=format&fit=crop&w=900&q=80',
        stats: [
            { value: '1949', label: 'Florida Roots' },
            { value: '4.6 ★', label: 'Verified Rating' },
            { value: 'Free', label: 'On-Site Estimates' },
        ],
        services: [
            {
                title: 'Steep-Slope Shingle Roofs',
                description: 'Full tear-offs, custom roof lines & wind-rated architectural shingles.',
                tag: 'Residential',
                imageUrl:
                    'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Clay Tile & Custom Roofs',
                description: 'Precision clay tile installations & complex historic St. Pete roof builds.',
                tag: 'Historic & Custom',
                imageUrl:
                    'https://images.unsplash.com/photo-1605450098589-d2586aafa386?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Coastal Metal Roofing',
                description: 'Standing seam steel & aluminum roofs built for Pinellas salt air & wind.',
                tag: '50-Yr System',
                imageUrl:
                    'https://images.unsplash.com/photo-1779941674155-429b26d214c4?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Modified Flat & Coatings',
                description: 'Modified bitumen flat systems & Hydro-Sheen protective roof coatings.',
                tag: 'Commercial / Flat',
                imageUrl:
                    'https://images.unsplash.com/photo-1537902681360-cee1e4f5206b?auto=format&fit=crop&w=900&q=80',
            },
        ],
        projects: [
            {
                title: 'Old Northeast Historic Clay Tile',
                area: 'St. Petersburg, FL',
                system: 'Custom Clay Tile · Full Underlayment Rebuild',
                imageUrl:
                    'https://images.unsplash.com/photo-1605450098589-d2586aafa386?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Snell Isle Coastal Metal Re-Roof',
                area: 'St. Petersburg, FL',
                system: 'Standing Seam Metal · Hurricane-Rated',
                imageUrl:
                    'https://images.unsplash.com/photo-1779941674155-429b26d214c4?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: 'Clearwater Shingle & Flat System',
                area: 'Clearwater, FL',
                system: 'Architectural Shingles + Modified Bitumen Flat',
                imageUrl:
                    'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=900&q=80',
            },
        ],
    },
};

export function getProspect(slug: string): ProspectDemo | undefined {
    return PROSPECTS[slug.toLowerCase()];
}
