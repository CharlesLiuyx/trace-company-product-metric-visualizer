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
      key: 'new-relic',
      name: 'New Relic',
      legalName: 'New Relic, Inc.',
      ticker: 'NEWR',
      exchange: 'NYSE',
      listing: {
        status: 'acquired',
        date: '2023-11-08',
        acquirer: 'Francisco Partners and TPG',
        sourceUrl: 'https://newrelic.com/press-release/20231108',
      },
      sector: 'Information Technology',
      industry:
        'Observability software: application performance monitoring, infrastructure monitoring, and log management',
      founded: '2008',
      headquarters: 'San Francisco, California, United States',
      fiscalYearEnd: 'March 31',
      website: 'https://newrelic.com/',
      description:
        'New Relic provides an observability platform for monitoring and troubleshooting software, including application performance monitoring, infrastructure monitoring, log management, and digital experience monitoring; it has been privately owned by Francisco Partners and TPG since 2023.',
      sourceUrls: [
        'https://newrelic.com/',
        'https://newrelic.com/press-release/20231108',
        'https://www.businesswire.com/news/home/20231107859219/en/Francisco-Partners-and-TPG-Complete-Acquisition-of-New-Relic',
        'https://en.wikipedia.org/wiki/New_Relic',
      ],
      i18n: {
        zh: {
          displayName: 'New Relic',
          sector: '信息技术',
          industry: '可观测性软件：应用性能监控、基础设施监控与日志管理',
          headquarters: '美国加利福尼亚州旧金山',
          fiscalYearEnd: '3 月 31 日',
          description:
            'New Relic 提供用于监控和排查软件问题的可观测性平台，覆盖应用性能监控、基础设施监控、日志管理和数字体验监控；自 2023 年起由 Francisco Partners 和 TPG 私有化持有。',
        },
      },
    }
  );
})(window);
