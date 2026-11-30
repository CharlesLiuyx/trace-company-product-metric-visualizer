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
      key: 'sumo-logic',
      name: 'Sumo Logic',
      legalName: 'Sumo Logic, Inc.',
      ticker: 'SUMO',
      exchange: 'NASDAQ',
      sector: 'Information Technology',
      industry: 'Cloud log analytics, observability, and security analytics software',
      founded: '2010',
      headquarters: 'Redwood City, California, United States',
      fiscalYearEnd: 'January 31',
      website: 'https://www.sumologic.com/',
      description:
        'Sumo Logic provides a cloud-native log analytics platform for observability and security operations; it has been owned by Francisco Partners since May 2023.',
      sourceUrls: [
        'https://www.sumologic.com/',
        'https://www.globenewswire.com/news-release/2023/05/12/2667897/0/en/Francisco-Partners-Completes-Acquisition-of-Sumo-Logic.html',
        'https://www.sec.gov/Archives/edgar/data/1643269/000114036123024758/brhc20052953_8k.htm',
      ],
      listing: {
        status: 'acquired',
        date: '2023-05-12',
        acquirer: 'Francisco Partners',
        sourceUrl: 'https://www.globenewswire.com/news-release/2023/05/12/2667897/0/en/Francisco-Partners-Completes-Acquisition-of-Sumo-Logic.html',
      },
      i18n: {
        zh: {
          displayName: 'Sumo Logic',
          sector: '信息技术',
          industry: '云日志分析、可观测性和安全分析软件',
          headquarters: '美国加利福尼亚州红木城',
          fiscalYearEnd: '1 月 31 日',
          description: 'Sumo Logic 提供云原生日志分析平台，用于可观测性和安全运营；自 2023 年 5 月起由 Francisco Partners 持有。',
        },
      },
    }
  );
})(window);
