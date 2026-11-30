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
      key: 'onestream',
      name: 'OneStream',
      legalName: 'OneStream, Inc.',
      ticker: 'OS',
      exchange: 'NASDAQ',
      listing: {
        status: 'acquired',
        date: '2026-04-01',
        acquirer: 'Hg',
        sourceUrl:
          'https://www.onestream.com/news/onestream-announces-completion-of-acquisition-by-hg-for-usd6-4-billion/',
      },
      sector: 'Information Technology',
      industry:
        'Corporate performance management software: financial close, consolidation, planning, and reporting',
      founded: '2010',
      headquarters: 'Birmingham, Michigan, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.onestream.com/',
      description:
        'OneStream provides a unified finance platform for the office of the CFO, covering financial close and consolidation, planning and forecasting, reporting, and analytics; it has been privately owned by Hg since 2026.',
      sourceUrls: [
        'https://www.onestream.com/',
        'https://www.onestream.com/news/onestream-announces-completion-of-acquisition-by-hg-for-usd6-4-billion/',
        'https://www.cfodive.com/news/onestream-closes-64b-go-private-deal-hg/816799/',
        'https://onestreaminc.gcs-web.com/ir-resources/investor-faqs',
      ],
      i18n: {
        zh: {
          displayName: 'OneStream',
          sector: '信息技术',
          industry: '企业绩效管理软件：财务结账、合并、计划与报告',
          headquarters: '美国密歇根州伯明翰',
          fiscalYearEnd: '12 月 31 日',
          description: 'OneStream 为 CFO 办公室提供统一的财务平台，覆盖财务结账与合并、计划与预测、报告和分析；自 2026 年起由 Hg 私有化持有。',
        },
      },
    }
  );
})(window);
