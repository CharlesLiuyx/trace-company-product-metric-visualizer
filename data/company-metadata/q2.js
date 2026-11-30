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
      key: 'q2',
      name: 'Q2',
      legalName: 'Q2 Holdings, Inc.',
      aliases: ['Q2 Holdings'],
      ticker: 'QTWO',
      exchange: 'NYSE',
      marketCap: {
        valueUsd: 2826000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      listing: {
        status: 'public',
        sourceUrl: 'https://investors.q2.com/',
      },
      sector: 'Information Technology',
      industry:
        'Digital banking and lending software for banks, credit unions, and fintech companies',
      founded: '2004',
      headquarters: 'Austin, Texas, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.q2.com/',
      description:
        'Q2 provides digital banking, lending, and relationship pricing software for banks, credit unions, alternative finance companies, and fintechs, along with banking-as-a-service and partner platforms.',
      sourceUrls: [
        'https://www.q2.com/',
        'https://investors.q2.com/',
        'https://investors.q2.com/news/investor-news/news-details/2026/Q2-Holdings-Inc--Announces-Fourth-Quarter-and-Full-Year-2025-Financial-Results/default.aspx',
      ],
      i18n: {
        zh: {
          displayName: 'Q2',
          sector: '信息技术',
          industry: '面向银行、信用合作社和金融科技公司的数字银行与贷款软件',
          headquarters: '美国得克萨斯州奥斯汀',
          fiscalYearEnd: '12 月 31 日',
          description: 'Q2 为银行、信用合作社、另类金融公司和金融科技公司提供数字银行、贷款和关系定价软件，并提供银行即服务与合作伙伴平台。',
        },
      },
    }
  );
})(window);
