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
      key: 'alteryx',
      name: 'Alteryx',
      legalName: 'Alteryx, Inc.',
      ticker: 'AYX',
      exchange: 'NYSE',
      sector: 'Information Technology',
      industry: 'Analytics automation, data preparation, and AI analytics software',
      founded: '1997',
      headquarters: 'Irvine, California, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.alteryx.com/',
      description:
        'Alteryx provides an analytics automation platform that lets business users prepare, blend, and analyze data and build analytic and AI workflows; it has been owned by Clearlake Capital Group and Insight Partners since March 2024.',
      sourceUrls: [
        'https://www.alteryx.com/',
        'https://clearlake.com/news/clearlake-capitalgroup-and-insight-partners-complete-acquisition-of-alteryx/',
        'https://www.sec.gov/Archives/edgar/data/1689923/000119312524070837/d784352dex991.htm',
      ],
      listing: {
        status: 'acquired',
        date: '2024-03-19',
        acquirer: 'Clearlake Capital Group and Insight Partners',
        sourceUrl: 'https://clearlake.com/news/clearlake-capitalgroup-and-insight-partners-complete-acquisition-of-alteryx/',
      },
      i18n: {
        zh: {
          displayName: 'Alteryx',
          sector: '信息技术',
          industry: '分析自动化、数据准备和 AI 分析软件',
          headquarters: '美国加利福尼亚州尔湾',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Alteryx 提供分析自动化平台，帮助业务人员准备、整合和分析数据，并构建分析与 AI 工作流；自 2024 年 3 月起由 Clearlake Capital Group 和 Insight Partners 持有。',
        },
      },
    }
  );
})(window);
