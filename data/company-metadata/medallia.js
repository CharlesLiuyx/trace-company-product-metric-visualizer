/* Company-profile SSOT record. Profile fields only — period financials stay
 * in data/income-statements/. Format: data/schema.md. */
(function (global) {
  'use strict';

  const metadata = (global.COMPANY_METADATA = global.COMPANY_METADATA || {
    schemaVersion: 1,
    companies: [],
  });

  metadata.companies.push(
    {
      key: 'medallia',
      name: 'Medallia',
      legalName: 'Medallia, Inc.',
      ticker: 'MDLA',
      exchange: 'NYSE',
      listing: {
        status: 'acquired',
        date: '2021-10-29',
        acquirer: 'Thoma Bravo',
        sourceUrl:
          'https://www.thomabravo.com/press-releases/thoma-bravo-completes-acquisition-of-medallia',
      },
      sector: 'Information Technology',
      industry: 'Customer and employee experience management software',
      founded: '2001',
      headquarters: 'Pleasanton, California, United States',
      fiscalYearEnd: 'January 31',
      website: 'https://www.medallia.com/',
      description:
        'Medallia provides experience management software that captures and analyzes customer and employee feedback across surveys, digital channels, contact centers, and social media; Thoma Bravo took it private in 2021, and a lender group led by Blackstone and Apollo took ownership in a 2026 recapitalization.',
      sourceUrls: [
        'https://www.medallia.com/',
        'https://www.thomabravo.com/press-releases/thoma-bravo-completes-acquisition-of-medallia',
        'https://www.sec.gov/Archives/edgar/data/1540184/000154018421000004/mdla-20210131.htm',
        'https://www.medallia.com/press-release/medallia-expands-with-new-east-coast-headquarters/',
        'https://www.medallia.com/press-release/medallia-closes-150-million-capital-deal/',
        'https://en.wikipedia.org/wiki/Medallia',
      ],
      i18n: {
        zh: {
          displayName: 'Medallia',
          sector: '信息技术',
          industry: '客户与员工体验管理软件',
          headquarters: '美国加利福尼亚州普莱森顿',
          fiscalYearEnd: '1 月 31 日',
          description:
            'Medallia 提供体验管理软件，从调研、数字渠道、联络中心和社交媒体收集并分析客户与员工反馈；2021 年被 Thoma Bravo 私有化，2026 年通过债务重组由 Blackstone 和 Apollo 牵头的贷款方集团接手所有权。',
        },
      },
    }
  );
})(window);
