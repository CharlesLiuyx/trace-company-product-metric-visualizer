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
      key: 'freshworks',
      name: 'Freshworks',
      legalName: 'Freshworks Inc.',
      ticker: 'FRSH',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 2587000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      listing: {
        status: 'public',
        sourceUrl: 'https://ir.freshworks.com/',
      },
      sector: 'Information Technology',
      industry: 'IT service management and customer service software',
      founded: '2010',
      headquarters: 'San Mateo, California, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.freshworks.com/',
      description:
        'Freshworks provides AI-powered business software, led by Freshservice for IT service and operations management and Freshdesk for customer service; the company was founded in Chennai, India, as Freshdesk.',
      sourceUrls: [
        'https://www.freshworks.com/',
        'https://ir.freshworks.com/',
        'https://www.sec.gov/Archives/edgar/data/1544522/000154452226000036/frsh-20251231.htm',
        'https://en.wikipedia.org/wiki/Freshworks',
      ],
      i18n: {
        zh: {
          displayName: 'Freshworks',
          sector: '信息技术',
          industry: 'IT 服务管理与客户服务软件',
          headquarters: '美国加利福尼亚州圣马特奥',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Freshworks 提供 AI 驱动的企业软件，核心产品为面向 IT 服务与运营管理的 Freshservice 和面向客户服务的 Freshdesk；公司以 Freshdesk 之名创立于印度金奈。',
        },
      },
    }
  );
})(window);
