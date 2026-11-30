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
      key: 'appian',
      name: 'Appian',
      legalName: 'Appian Corporation',
      ticker: 'APPN',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 1618000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry: 'Low-code process automation and enterprise application platform software',
      founded: '1999',
      headquarters: 'McLean, Virginia, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://appian.com/',
      description:
        'Appian provides a low-code platform for process automation that combines workflow, data fabric, process mining, and AI capabilities for building and running enterprise applications.',
      sourceUrls: [
        'https://appian.com/',
        'https://investors.appian.com/',
        'https://www.sec.gov/Archives/edgar/data/1441683/0001441683-26-000013-index.html',
        'https://www.sec.gov/Archives/edgar/data/0001441683/000144168326000056/appnex991earningsrelease-9.htm',
      ],
      listing: {
        status: 'public',
        sourceUrl: 'https://investors.appian.com/',
      },
      i18n: {
        zh: {
          displayName: 'Appian',
          sector: '信息技术',
          industry: '低代码流程自动化和企业应用平台软件',
          headquarters: '美国弗吉尼亚州麦克林',
          fiscalYearEnd: '12 月 31 日',
          description: 'Appian 提供低代码流程自动化平台，整合工作流、数据编织、流程挖掘和 AI 能力，用于构建和运行企业应用。',
        },
      },
    }
  );
})(window);
