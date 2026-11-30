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
      key: 'qualys',
      name: 'Qualys',
      legalName: 'Qualys, Inc.',
      ticker: 'QLYS',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 3535000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry:
        'Cloud vulnerability management, cyber risk, and IT security and compliance software',
      founded: '1999',
      headquarters: 'Foster City, California, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.qualys.com/',
      description:
        'Qualys provides a cloud platform for IT, security, and compliance that covers asset inventory, vulnerability management, patching, cloud security, and cyber risk management.',
      sourceUrls: [
        'https://www.qualys.com/',
        'https://investor.qualys.com/',
        'https://www.sec.gov/Archives/edgar/data/0001107843/000110784326000043/qlys-20261109xex991.htm',
      ],
      listing: {
        status: 'public',
        sourceUrl: 'https://investor.qualys.com/',
      },
      i18n: {
        zh: {
          displayName: 'Qualys',
          sector: '信息技术',
          industry: '云漏洞管理、网络风险以及 IT 安全与合规软件',
          headquarters: '美国加利福尼亚州福斯特城',
          fiscalYearEnd: '12 月 31 日',
          description: 'Qualys 提供面向 IT、安全与合规的云平台，覆盖资产清点、漏洞管理、补丁修复、云安全和网络风险管理。',
        },
      },
    }
  );
})(window);
