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
      key: 'fastly',
      name: 'Fastly',
      legalName: 'Fastly, Inc.',
      ticker: 'FSLY',
      exchange: 'NYSE',
      marketCap: {
        valueUsd: 2651000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry:
        'Edge cloud platform: content delivery, application security, edge compute and observability',
      founded: '2011',
      headquarters: 'San Francisco, California, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.fastly.com/',
      description:
        'Fastly operates an edge cloud platform that provides content delivery, application and API security, edge computing and observability services for websites and applications.',
      sourceUrls: [
        'https://www.fastly.com/',
        'https://investors.fastly.com/news-releases/news-release-details/fastly-and-skyfire-partner-enable-trusted-agentic-commerce',
      ],
      listing: {
        status: 'public',
        sourceUrl:
          'https://investors.fastly.com/news-releases/news-release-details/fastly-and-skyfire-partner-enable-trusted-agentic-commerce',
      },
      i18n: {
        zh: {
          displayName: 'Fastly',
          sector: '信息技术',
          industry: '边缘云平台：内容分发、应用安全、边缘计算与可观测性',
          headquarters: '美国加利福尼亚州旧金山',
          fiscalYearEnd: '12 月 31 日',
          description: 'Fastly 运营边缘云平台，为网站和应用提供内容分发、应用与 API 安全、边缘计算和可观测性服务。',
        },
      },
    }
  );
})(window);
