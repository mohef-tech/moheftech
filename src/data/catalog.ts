import { SOLUTIONS, type SolutionSlug } from './solutions';

export interface CatalogItem {
    readonly id: string;
    readonly solutionSlug: SolutionSlug;
    readonly name: string;
    readonly summary: string;
}

export interface CatalogGroupSection {
    readonly number: '01' | '02' | '03';
    readonly slug: SolutionSlug;
    readonly name: string;
    readonly modelLabel: string;
    readonly items: readonly CatalogItem[];
}

// Daftar contoh item indeks /katalog sengaja dikosongkan pada v1
// sampai daftar contoh item final diserahkan sebelum tahap desain halaman /katalog.
export const CATALOG_ITEMS: readonly CatalogItem[] = [];

export function getCatalogGroups(
    items: readonly CatalogItem[] = CATALOG_ITEMS,
): readonly CatalogGroupSection[] {
    return SOLUTIONS.map((solution) => ({
        number: solution.number,
        slug: solution.slug,
        name: solution.name,
        modelLabel: solution.modelLabel,
        items: items.filter((item) => item.solutionSlug === solution.slug),
    }));
}