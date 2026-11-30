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
      key: 'amplitude',
      name: 'Amplitude',
      legalName: 'Amplitude, Inc.',
      ticker: 'AMPL',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 913000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      listing: {
        status: 'public',
        sourceUrl: 'https://investors.amplitude.com/',
      },
      sector: 'Information Technology',
      industry:
        'Digital analytics, product analytics, experimentation, and session replay software',
      founded: '2012',
      headquarters: 'San Francisco, California, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://amplitude.com/',
      description:
        'Amplitude provides a digital analytics platform that helps companies measure user behavior across websites and apps, with product analytics, experimentation, session replay, and customer data tools.',
      sourceUrls: [
        'https://amplitude.com/',
        'https://investors.amplitude.com/',
        'https://www.amplitude.com/press/amplitude-announces-fourth-quarter-and-fiscal-year-2025-financial-results.md',
        'https://amplitude.com/press/amplitude-acquires-infinigrow',
      ],
      i18n: {
        zh: {
          displayName: 'Amplitude',
          sector: '信息技术',
          industry: '数字分析、产品分析、实验和会话回放软件',
          headquarters: '美国加利福尼亚州旧金山',
          fiscalYearEnd: '12 月 31 日',
          description: 'Amplitude 提供数字分析平台，帮助企业衡量网站和应用中的用户行为，覆盖产品分析、实验、会话回放和客户数据工具。',
        },
      },
    }
  );
})(window);
