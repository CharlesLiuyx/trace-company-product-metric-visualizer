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
      key: 'five9',
      name: 'Five9',
      legalName: 'Five9, Inc.',
      ticker: 'FIVN',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 1748000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry: 'Cloud contact center and AI customer experience software',
      founded: '2001',
      headquarters: 'San Ramon, California, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.five9.com/',
      description:
        'Five9 provides a cloud contact center platform that combines omnichannel routing, workforce engagement, and AI agents to help businesses handle customer service and sales interactions.',
      sourceUrls: [
        'https://www.five9.com/',
        'https://investors.five9.com/',
        'https://www.sec.gov/Archives/edgar/data/1288847/000128884726000023/fivn-20251231.htm',
      ],
      listing: {
        status: 'public',
        sourceUrl: 'https://investors.five9.com/',
      },
      i18n: {
        zh: {
          displayName: 'Five9',
          sector: '信息技术',
          industry: '云联络中心和 AI 客户体验软件',
          headquarters: '美国加利福尼亚州圣拉蒙',
          fiscalYearEnd: '12 月 31 日',
          description: 'Five9 提供云联络中心平台，整合全渠道路由、员工互动管理和 AI 代理，帮助企业处理客户服务和销售互动。',
        },
      },
    }
  );
})(window);
