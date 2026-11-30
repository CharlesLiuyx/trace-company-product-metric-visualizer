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
      key: 'walkme',
      name: 'WalkMe',
      legalName: 'WalkMe Ltd.',
      ticker: 'WKME',
      exchange: 'NASDAQ',
      sector: 'Information Technology',
      industry: 'Digital adoption platform software',
      founded: '2011',
      headquarters: 'Tel Aviv, Israel',
      fiscalYearEnd: 'December 31',
      website: 'https://www.walkme.com/',
      description:
        'WalkMe provides a digital adoption platform that adds in-app guidance, automation, and analytics to enterprise software so employees and customers can complete tasks; it has been owned by SAP since September 2024.',
      sourceUrls: [
        'https://www.walkme.com/',
        'https://news.sap.com/2024/09/sap-completes-walkme-acquisition/',
        'https://www.walkme.com/news-releases/sap-completes-acquisition-of-walkme/',
        'https://www.sec.gov/Archives/edgar/data/1847584/000095012321004899/filename1.htm',
      ],
      listing: {
        status: 'acquired',
        date: '2024-09-12',
        acquirer: 'SAP',
        sourceUrl: 'https://news.sap.com/2024/09/sap-completes-walkme-acquisition/',
      },
      i18n: {
        zh: {
          displayName: 'WalkMe',
          sector: '信息技术',
          industry: '数字化采用平台软件',
          headquarters: '以色列特拉维夫',
          fiscalYearEnd: '12 月 31 日',
          description: 'WalkMe 提供数字化采用平台，在企业软件中叠加应用内引导、自动化和分析，帮助员工和客户完成任务；自 2024 年 9 月起归 SAP 所有。',
        },
      },
    }
  );
})(window);
