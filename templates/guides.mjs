import { UI, SCREENSHOTS } from '../content/site.mjs';
import { COUNTRIES, countryPath, localizedCountryName } from '../content/countries.mjs';
import { COVERAGE_MATRIX, GUIDES, guidePath, guideAlternatePaths } from '../content/guides.mjs';
import {
    esc,
    renderPage,
    renderBreadcrumbs,
    renderStoreActions,
    renderScreenshotsCarousel,
    breadcrumbJsonLd,
    organizationJsonLd,
    softwareAppJsonLd,
    faqJsonLd,
} from './layout.mjs';

const COUNTRY_BY_SLUG = new Map(COUNTRIES.map(c => [c.slug, c]));

export function renderCoverageMatrixTable(lang = 'en') {
    const headers = lang === 'bg'
        ? ['Държава', 'Покритие', 'Офлайн маршрути', 'Карта на живо', 'Тръгвания и закъснения', 'Известия']
        : lang === 'de'
            ? ['Land', 'Abdeckung', 'Offline-Routing', 'Fahrzeuge auf Karte', 'Abfahrten & Verspätungen', 'Meldungen']
            : ['Country', 'Coverage', 'Offline Routing', 'Vehicles on Map', 'Departures & Delays', 'Alerts'];

    const yesLabel = lang === 'bg' ? 'Да' : lang === 'de' ? 'Ja' : 'Yes';
    const key = lang === 'bg' ? 'bg' : lang === 'de' ? 'de' : 'en';

    const rowsHtml = COVERAGE_MATRIX.map(row => {
        const country = COUNTRY_BY_SLUG.get(row.slug);
        const name = country ? localizedCountryName(country, lang) : row.slug;
        const href = country ? countryPath(country, lang) : `/${row.slug}/`;
        return `<tr>
            <td data-label="${esc(headers[0])}"><a href="${esc(href)}"><strong>${esc(name)}</strong></a></td>
            <td data-label="${esc(headers[1])}">${esc(row.areas[key])}</td>
            <td data-label="${esc(headers[2])}"><span class="badge live">${esc(yesLabel)}</span></td>
            <td data-label="${esc(headers[3])}">${esc(row.liveMap[key])}</td>
            <td data-label="${esc(headers[4])}">${esc(row.liveBoards[key])}</td>
            <td data-label="${esc(headers[5])}">${esc(row.alerts[key])}</td>
        </tr>`;
    }).join('\n');

    return `<div class="table-wrap coverage-matrix">
        <table>
            <thead>
                <tr>${headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr>
            </thead>
            <tbody>
                ${rowsHtml}
            </tbody>
        </table>
    </div>`;
}

function renderFaqBlock(faqs, lang) {
    const t = UI[lang] || UI.en;
    return `<section class="place-section" aria-labelledby="faq-title">
        <div class="page-wrap">
            <h2 id="faq-title" class="section-heading">${esc(t.labels.faqTitle)}</h2>
            <div class="faq-list">
                ${faqs.map((item, idx) => `<details class="faq-item"${idx === 0 ? ' open' : ''}>
                    <summary>${esc(item.q)}</summary>
                    <p>${esc(item.a)}</p>
                </details>`).join('\n                ')}
            </div>
        </div>
    </section>`;
}

export function renderGuidePage(slug, lang = 'en') {
    const guide = GUIDES[slug];
    if (!guide) throw new Error(`Unknown guide slug: ${slug}`);

    const t = UI[lang] || UI.en;
    const copy = guide.content[lang] || guide.content.en;
    const pageHref = guidePath(slug, lang);
    const firstShot = SCREENSHOTS[guide.screenshots?.[0]];
    const ogImage = firstShot ? firstShot.fallback : '/screen1.png';

    const breadcrumbs = [
        { label: t.labels.home, href: t.homeHref },
        { label: copy.breadcrumb, href: pageHref },
    ];

    const badgesHtml = copy.badges.map((b, i) =>
        `<span class="badge${i < 2 ? ' live' : ''}">${esc(b)}</span>`
    ).join('');

    let mainSections = '';

    if (slug === 'offline-europe') {
        const worksRows = copy.worksRows.map(([feat, offline, detail]) => {
            const isYes = /^(Yes|Да|Ja)/i.test(offline);
            return `<tr>
                <td><strong>${esc(feat)}</strong></td>
                <td><span class="badge${isYes ? ' live' : ''}">${esc(offline)}</span></td>
                <td>${esc(detail)}</td>
            </tr>`;
        }).join('\n');

        mainSections = `
<section class="place-section">
    <div class="page-wrap">
        <div class="editorial-block">
            <h2 class="section-heading">${esc(copy.directAnswerHeading)}</h2>
            <p>${esc(copy.directAnswerBody)}</p>
        </div>
    </div>
</section>
<section class="place-section">
    <div class="page-wrap">
        <h2 class="section-heading">${esc(copy.worksTableHeading)}</h2>
        <div class="table-wrap">
            <table>
                <thead>
                    <tr>${copy.worksHeaders.map(h => `<th>${esc(h)}</th>`).join('')}</tr>
                </thead>
                <tbody>
                    ${worksRows}
                </tbody>
            </table>
        </div>
    </div>
</section>
<section class="place-section">
    <div class="page-wrap">
        <h2 class="section-heading">${esc(copy.scenariosHeading)}</h2>
        <div class="info-grid">
            ${copy.scenarios.map(s => `<div class="info-card"><h3>${esc(s.h)}</h3><p>${esc(s.p)}</p></div>`).join('\n            ')}
        </div>
    </div>
</section>
<section class="place-section" id="offline-matrix">
    <div class="page-wrap">
        <h2 class="section-heading">${esc(copy.matrixHeading)}</h2>
        <p class="section-sub">${esc(copy.matrixSub)}</p>
        ${renderCoverageMatrixTable(lang)}
        <p><a class="coverage-docs-link" href="${esc(t.dataSourcesHref)}">${esc(t.labels.dataSourcesLink)}</a></p>
    </div>
</section>`;
    } else if (slug === 'compare') {
        const tableRows = copy.tableRows.map(cols =>
            `<tr>${cols.map((cell, idx) => idx === 0
                ? `<td><strong>${esc(cell)}</strong></td>`
                : idx === 1
                    ? `<td class="compare-spt"><strong>${esc(cell)}</strong></td>`
                    : `<td>${esc(cell)}</td>`
            ).join('')}</tr>`
        ).join('\n');

        mainSections = `
<section class="place-section">
    <div class="page-wrap">
        <div class="editorial-block">
            <h2 class="section-heading">${esc(copy.directAnswerHeading)}</h2>
            <p>${esc(copy.directAnswerBody)}</p>
        </div>
    </div>
</section>
<section class="place-section">
    <div class="page-wrap">
        <h2 class="section-heading">${esc(copy.tableHeading)}</h2>
        <div class="table-wrap">
            <table class="compare-table">
                <thead>
                    <tr>${copy.tableHeaders.map((h, i) => `<th${i === 1 ? ' class="compare-spt"' : ''}>${esc(h)}</th>`).join('')}</tr>
                </thead>
                <tbody>
                    ${tableRows}
                </tbody>
            </table>
        </div>
    </div>
</section>
<section class="place-section">
    <div class="page-wrap">
        <h2 class="section-heading">${esc(copy.tradeoffsHeading)}</h2>
        <div class="info-grid">
            <div class="info-card">
                <h3>${esc(copy.goodFitTitle)}</h3>
                <ul>${copy.goodFitItems.map(item => `<li>${esc(item)}</li>`).join('')}</ul>
            </div>
            <div class="info-card">
                <h3>${esc(copy.otherAppTitle)}</h3>
                <ul>${copy.otherAppItems.map(item => `<li>${esc(item)}</li>`).join('')}</ul>
            </div>
        </div>
    </div>
</section>`;
    }

    const shotsSection = guide.screenshots?.length
        ? renderScreenshotsCarousel({
            shotKeys: guide.screenshots,
            lang,
            heading: t.labels.screenshotsTitle,
            subtitle: '',
            linkCaptions: true,
            bandClass: 'place-shots-band',
        })
        : '';

    const bodyHtml = `
${renderBreadcrumbs(breadcrumbs)}
<section class="place-hero">
    <div class="page-wrap">
        <div class="place-hero-card">
            <div class="place-eyebrow">
                <span class="code-badge" aria-hidden="true">SPT</span>
                <span>${esc(copy.eyebrow)}</span>
            </div>
            <h1>${esc(copy.h1)}</h1>
            <p class="place-lead">${esc(copy.lead)}</p>
            <div class="badge-row">${badgesHtml}</div>
            ${renderStoreActions(lang)}
        </div>
    </div>
</section>
${mainSections}
${shotsSection}
${renderFaqBlock(copy.faqs, lang)}
`;

    return renderPage({
        lang,
        title: copy.title,
        description: copy.description,
        canonicalPath: pageHref,
        alternatePaths: guideAlternatePaths(slug),
        activeNav: '',
        ogImage,
        jsonLd: [
            organizationJsonLd(),
            softwareAppJsonLd({
                lang,
                description: copy.description,
                areaServed: COUNTRIES.map(c => c.name.en),
                screenshots: guide.screenshots || [],
            }),
            breadcrumbJsonLd(breadcrumbs),
            faqJsonLd(copy.faqs),
        ],
        bodyHtml,
    });
}
