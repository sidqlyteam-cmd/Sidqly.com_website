import { regionsData } from '../src/data/locations/regions.js';
import { countriesData } from '../src/data/locations/countries.js';

// Only include high-level Regions and Country pages in the XML sitemap.
// Programmatic city doorway pages remain accessible to users & LLMs with noindex,follow
// to comply with Google's Doorway Abuse & Scaled Content Abuse policies and Bing Webmaster Guidelines.
export const getIndexableLocations = () => {
    const allRecords = [
        ...(regionsData || []),
        ...(countriesData || [])
    ];

    const slugs = [];
    for (const record of allRecords) {
        if (
            record.indexStatus === 'index' &&
            record.includeInSitemap === true &&
            record.contentQuality === 'strong' &&
            record.priorityTier === 1
        ) {
            slugs.push(`/locations/${record.slug}`);
        }
    }
    return slugs;
};
