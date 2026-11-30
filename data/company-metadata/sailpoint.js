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
      key: 'sailpoint',
      name: 'SailPoint',
      legalName: 'SailPoint, Inc.',
      aliases: ['SailPoint Technologies'],
      ticker: 'SAIL',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 9388000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      listing: {
        status: 'public',
        sourceUrl: 'https://investor.sailpoint.com/',
      },
      sector: 'Information Technology',
      industry:
        'Identity security software: identity governance and administration, privileged access, and machine identity',
      founded: '2005',
      headquarters: 'Austin, Texas, United States',
      fiscalYearEnd: 'January 31',
      website: 'https://www.sailpoint.com/',
      description:
        'SailPoint provides identity security software that governs access for employees, contractors, machine identities, and AI agents, built around its Identity Security Cloud; Thoma Bravo took the company private in 2022 and relisted it on Nasdaq in February 2025.',
      sourceUrls: [
        'https://www.sailpoint.com/',
        'https://investor.sailpoint.com/',
        'https://www.sec.gov/Archives/edgar/data/2030781/000203078126000003/sail-20260131.htm',
        'https://investor.sailpoint.com/news-releases/news-release-details/sailpoint-announces-fiscal-fourth-quarter-and-full-year-2026',
        'https://stockanalysis.com/stocks/SAIL',
      ],
      i18n: {
        zh: {
          displayName: 'SailPoint',
          sector: '信息技术',
          industry: '身份安全软件：身份治理与管理、特权访问和机器身份',
          headquarters: '美国得克萨斯州奥斯汀',
          fiscalYearEnd: '1 月 31 日',
          description:
            'SailPoint 提供身份安全软件，以 Identity Security Cloud 为核心，管理员工、承包商、机器身份和 AI 代理的访问权限；公司于 2022 年被 Thoma Bravo 私有化，并于 2025 年 2 月重新在 Nasdaq 上市。',
        },
      },
    }
  );
})(window);
