export interface VerifiedAnonymousCase {
    readonly summary: string;
    readonly solutionSlug: 'it-terurus' | 'software-ai' | 'infrastruktur-perangkat';
}

export interface BusinessSegment {
    readonly order: 1 | 2 | 3 | 4 | 5;
    readonly slug: string;
    readonly name: string;
    readonly verifiedCases: readonly VerifiedAnonymousCase[];
}

export const SEGMENTS: readonly BusinessSegment[] = [
    {
        order: 1,
        slug: 'pemerintahan',
        name: 'Pemerintahan',
        verifiedCases: [],
    },
    {
        order: 2,
        slug: 'pendidikan',
        name: 'Pendidikan',
        verifiedCases: [],
    },
    {
        order: 3,
        slug: 'kesehatan',
        name: 'Kesehatan',
        verifiedCases: [],
    },
    {
        order: 4,
        slug: 'kecantikan',
        name: 'Kecantikan',
        verifiedCases: [],
    },
    {
        order: 5,
        slug: 'umkm-startup',
        name: 'UMKM/Startup',
        verifiedCases: [],
    },
] as const;