import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { allBlogPosts } from '../src/data/blog_regional.ts';
import { legalPolicies } from '../src/data/legalPolicies.ts';
import { knowledgeHub } from '../src/data/knowledgeHub.ts';
import { comparisons } from '../src/data/comparisons.ts';
import { resources } from '../src/data/resources.ts';
import { useCases } from '../src/data/useCases.ts';
import { modules, solutions } from '../src/data/solutions_modules.ts';
import { getIndexableLocations } from './build-locations-sitemap.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, '../public');
const distDir = path.join(__dirname, '../dist');

const domain = 'https://www.sidqly.com';

// Helper to normalize and clean routes (clean URLs only, no language prefixes)
const cleanRoutes = (routes) => {
    const set = new Set();
    routes.forEach(r => {
        if (!r) return;
        let norm = r === '/' ? '/' : (r.startsWith('/') ? r : '/' + r);
        if (norm.length > 1 && norm.endsWith('/')) {
            norm = norm.slice(0, -1);
        }
        set.add(norm);
    });
    return Array.from(set).sort();
};

// Off-topic AI-SEO/LLMO meta posts excluded from XML sitemap (kept accessible with noindex,follow)
const offTopicBlogSlugs = new Set([
    'what-is-geo-generative-engine-optimization',
    'what-is-llmo-for-saas-websites',
    'how-ai-search-changes-saas-websites',
    'how-startups-can-prepare-for-ai-search',
    'how-to-write-faqs-for-ai-search',
    'how-to-make-saas-content-easy-for-ai-assistants',
    'how-to-use-schema-for-saas-seo',
    'how-to-create-an-llms-txt-file',
    'how-to-balance-ai-crawling-and-security',
    'how-sidqly-prepares-public-content-for-ai-search'
]);

// 1. Blog Routes (Core + Regional, excluding off-topic SEO/LLMO filler)
const baseBlogRoutes = [
    '/blog',
    ...allBlogPosts
        .filter(p => !offTopicBlogSlugs.has(p.slug))
        .map(p => `/blog/${p.slug}`)
];
const blogRoutes = cleanRoutes(baseBlogRoutes);

// 2. Location Routes (Regions + Countries + Tier 1 Cities)
const baseLocationsRoutes = ['/regions', '/locations', ...getIndexableLocations()];
const locationsRoutes = cleanRoutes(baseLocationsRoutes);

// 3. Module Routes
const baseModulesRoutes = ['/modules', ...modules.map(m => `/modules/${m.slug}`)];
const modulesRoutes = cleanRoutes(baseModulesRoutes);

// 4. Use Case Routes
const baseUseCasesRoutes = ['/use-cases', ...useCases.map(u => `/use-cases/${u.slug}`)];
const useCasesRoutes = cleanRoutes(baseUseCasesRoutes);

// 5. Resource Routes
const baseResourcesRoutes = ['/resources', ...resources.map(r => `/resources/${r.slug}`)];
const resourcesRoutes = cleanRoutes(baseResourcesRoutes);

// 6. Core Product, Islamic Utilities & Comparison HTML Routes
// Note: /llms.txt and /*.md files are intentionally excluded from XML sitemaps
// (Google & Bing expect canonical HTML pages in XML sitemaps; LLMs still access /llms.txt & *.md directly via robots.txt).
const baseAeoWebRoutes = [
    '/what-is-sidqly',
    '/why-sidqly',
    '/how-it-works',
    '/faqs',
    '/islamic-charity-software',
    '/islamic-giving-operations-platform',
    '/zakat-management-software',
    '/knowledge-hub',
    ...knowledgeHub.map(k => `/knowledge-hub/${k.slug}`),
    '/islamic-utilities',
    '/islamic-calendar',
    '/namaz-timings',
    '/namaz-translator',
    '/qibla-direction',
    '/zakat-calculator',
    '/moon-phase-islamic-calendar',
    '/weather-charity-distribution',
    '/hajj-countdown',
    '/ramadan-planner',
    '/eid-qurbani-planner',
    '/sadqa-zakat-planner',
    '/islamic-glossary',
    '/islamic-dashboard',
    '/islamic-daily-dashboard',
    '/quran-reader',
    '/duas-azkar',
    '/tasbih-counter',
    '/salah-tracker',
    '/hijri-gregorian-converter',
    '/fasting-planner',
    '/sadaqah-giving-planner',
    ...comparisons.map(c => {
        if (c.slug.endsWith('-alternatives')) return `/alternatives/${c.slug}`;
        return `/compare/${c.slug}`;
    })
];

const aiRoutes = cleanRoutes([
    ...baseAeoWebRoutes
]);

// 7. Core Pages Routes (Discovered from App.tsx + Data Models)
const excludeSet = new Set([
    // Redirects
    '/demo', '/how-sidqly-works', '/trust',
    '/ar', '/ur', '/fr', '/de',
    '/regions/united-kingdom', '/regions/united-states', '/regions/canada',
    // Vanity aliases (redirects to modules/solutions/use-cases)
    '/trust-and-dignity', '/proof-trust-engine', '/verified-giving', '/manual-payment-review',
    '/donor-safe-impact', '/corporate-reporting', '/zakat-fund-separation',
    '/qurbani-management-software', '/ramadan-donation-management', '/charity-request-management',
    '/vendor-fulfillment-platform', '/mosque-donation-management',
    // Internal conversion completion & non-core meta pages
    '/ai-search-readiness',
    '/thank-you', '/thank-you/demo', '/thank-you/contact', '/thank-you/pricing',
    'not-found', '*', '/:lang'
]);

// Dynamic sub-routes to include in Pages category
const dynamicPagesRoutes = [
    '/knowledge-hub',
    ...knowledgeHub.map(k => `/knowledge-hub/${k.slug}`),
    '/legal',
    ...legalPolicies.map(l => `/legal/${l.slug}`),
    '/solutions',
    ...solutions.map(s => `/solutions/${s.slug}`),
    '/compare',
    '/alternatives',
    ...comparisons.map(c => {
        if (c.slug.endsWith('-alternatives')) return `/alternatives/${c.slug}`;
        return `/compare/${c.slug}`;
    })
];

const appTsxPath = path.join(__dirname, '../src/App.tsx');
const appTsx = fs.readFileSync(appTsxPath, 'utf8');
const rawAppRoutes = [...appTsx.matchAll(/path=["']([^"']+)["']/g)].map(m => m[1]);

const staticPagesSet = new Set();
rawAppRoutes.forEach(p => {
    if (p.includes(':') || p.includes('*') || excludeSet.has(p) || excludeSet.has('/' + p)) return;
    if (p.startsWith('blog') || p.startsWith('locations') || p.startsWith('regions') || p.startsWith('modules') || p.startsWith('use-cases') || p.startsWith('resources')) return;
    const pathStr = p === '' ? '/' : (p.startsWith('/') ? p : '/' + p);
    staticPagesSet.add(pathStr);
});

dynamicPagesRoutes.forEach(p => staticPagesSet.add(p));

const basePagesRoutes = Array.from(staticPagesSet).sort();
const pagesRoutes = cleanRoutes(basePagesRoutes);

// XML Generation Utilities
const today = new Date().toISOString().split('T')[0];

const normalizeUrl = (route) => {
    if (route.startsWith('http://') || route.startsWith('https://')) {
        return route;
    }
    const cleanRoute = route.startsWith('/') ? route : `/${route}`;
    if (cleanRoute === '/') {
        return `${domain}/`;
    }
    const noTrailing = cleanRoute.endsWith('/') ? cleanRoute.slice(0, -1) : cleanRoute;
    return `${domain}${noTrailing}`.replace(/([^:]\/)\/+/g, "$1");
};

const generateUrlset = (routesList) => {
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    routesList.forEach(route => {
        const fullUrl = normalizeUrl(route);
        xml += `  <url>\n`;
        xml += `    <loc>${fullUrl}</loc>\n`;
        xml += `    <lastmod>${today}</lastmod>\n`;
        xml += `  </url>\n`;
    });

    xml += `</urlset>\n`;
    return xml;
};

const generateIndex = (sitemapsList) => {
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    sitemapsList.forEach(sitemapName => {
        xml += `  <sitemap>\n`;
        xml += `    <loc>${domain}/${sitemapName}</loc>\n`;
        xml += `    <lastmod>${today}</lastmod>\n`;
        xml += `  </sitemap>\n`;
    });

    xml += `</sitemapindex>\n`;
    return xml;
};

// Collect ALL unique URLs for master sitemap
const allMasterRoutes = Array.from(new Set([
    ...pagesRoutes,
    ...modulesRoutes,
    ...useCasesRoutes,
    ...resourcesRoutes,
    ...blogRoutes,
    ...aiRoutes,
    ...locationsRoutes
])).sort();

// Write a single clean master sitemap.xml (no duplicate/overlapping child sitemaps)
const masterSitemapXml = generateUrlset(allMasterRoutes);
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), masterSitemapXml);
if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), masterSitemapXml);
}

// Clean up legacy redundant/overlapping sitemap files to comply with Google & Bing best practices
const legacySitemaps = [
    'sitemap-index.xml',
    'sitemap-pages.xml',
    'sitemap-modules.xml',
    'sitemap-use-cases.xml',
    'sitemap-resources.xml',
    'sitemap-blog.xml',
    'sitemap-ai.xml',
    'sitemap-aeo.xml',
    'sitemap-locations.xml',
    'sitemap-geo.xml'
];
for (const legacy of legacySitemaps) {
    const pubFile = path.join(publicDir, legacy);
    if (fs.existsSync(pubFile)) fs.unlinkSync(pubFile);
    const distFile = path.join(distDir, legacy);
    if (fs.existsSync(distFile)) fs.unlinkSync(distFile);
}

// Print statistics
const totalUniqueUrls = allMasterRoutes.length;

console.log(`Successfully generated single clean sitemap.xml in ${publicDir}`);
console.log(`Pages: ${pagesRoutes.length}`);
console.log(`Modules: ${modulesRoutes.length}`);
console.log(`Use Cases: ${useCasesRoutes.length}`);
console.log(`Resources: ${resourcesRoutes.length}`);
console.log(`Blog: ${blogRoutes.length}`);
console.log(`Core & Utility Routes: ${aiRoutes.length}`);
console.log(`Locations (Regions & Countries only): ${locationsRoutes.length}`);
console.log(`Total clean unique HTML URLs in sitemap.xml: ${totalUniqueUrls}`);
