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
      key: 'smartsheet',
      name: 'Smartsheet',
      legalName: 'Smartsheet Inc.',
      ticker: 'SMAR',
      exchange: 'NYSE',
      listing: {
        status: 'acquired',
        date: '2025-01-22',
        acquirer: 'Blackstone and Vista Equity Partners',
        sourceUrl:
          'https://www.sec.gov/Archives/edgar/data/1366561/000162828025002101/exhibit991-closing8xk.htm',
      },
      sector: 'Information Technology',
      industry: 'Collaborative work management software',
      founded: '2005',
      headquarters: 'Bellevue, Washington, United States',
      fiscalYearEnd: 'January 31',
      website: 'https://www.smartsheet.com/',
      description:
        'Smartsheet provides a collaborative work management platform built on a spreadsheet-style interface for planning projects, automating workflows, and reporting across teams; it has been privately owned by Blackstone and Vista Equity Partners since 2025.',
      sourceUrls: [
        'https://www.smartsheet.com/',
        'https://www.smartsheet.com/content-center/news/blackstone-and-vista-equity-partners-complete-acquisition-smartsheet',
        'https://www.sec.gov/Archives/edgar/data/1366561/000162828025002101/exhibit991-closing8xk.htm',
        'https://www.vistaequitypartners.com/news/blackstone-and-vista-equity-partners-complete-acquisition-of-smartsheet/',
        'https://en.wikipedia.org/wiki/Smartsheet_Inc.',
      ],
      i18n: {
        zh: {
          displayName: 'Smartsheet',
          sector: '信息技术',
          industry: '协作工作管理软件',
          headquarters: '美国华盛顿州贝尔维尤',
          fiscalYearEnd: '1 月 31 日',
          description:
            'Smartsheet 提供基于电子表格式界面的协作工作管理平台，用于跨团队规划项目、自动化工作流和汇总报告；自 2025 年起由 Blackstone 和 Vista Equity Partners 私有化持有。',
        },
      },
    }
  );
})(window);
