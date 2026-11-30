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
      key: 'cs-disco',
      name: 'CS Disco',
      aliases: ['DISCO'],
      legalName: 'CS Disco, Inc.',
      ticker: 'LAW',
      exchange: 'NYSE',
      marketCap: {
        valueUsd: 254000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry:
        'Legal technology: AI-enabled ediscovery, legal hold, review and case management software',
      founded: '2013',
      headquarters: 'Austin, Texas, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://csdisco.com/',
      description:
        'CS Disco (DISCO) provides cloud, AI-enabled legal technology for ediscovery, legal hold, document review and case management, used by law firms, corporate legal departments and government agencies.',
      sourceUrls: [
        'https://csdisco.com/',
        'https://ir.csdisco.com/news-events/news/news-details/2026/DISCO-Announces-Fourth-Quarter-and-Fiscal-Year-2025-Financial-Results/default.aspx',
        'https://stockanalysis.com/stocks/law/company',
      ],
      listing: {
        status: 'public',
        sourceUrl:
          'https://ir.csdisco.com/news-events/news/news-details/2026/DISCO-Announces-Fourth-Quarter-and-Fiscal-Year-2025-Financial-Results/default.aspx',
      },
      i18n: {
        zh: {
          displayName: 'CS Disco',
          sector: '信息技术',
          industry: '法律科技：AI 电子取证、诉讼保全、文档审阅与案件管理软件',
          headquarters: '美国得克萨斯州奥斯汀',
          fiscalYearEnd: '12 月 31 日',
          description:
            'CS Disco（DISCO）提供云端、AI 驱动的法律科技产品，覆盖电子取证、诉讼保全、文档审阅和案件管理，客户包括律师事务所、企业法务部门和政府机构。',
        },
      },
    }
  );
})(window);
