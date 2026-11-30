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
      key: 'tenable',
      name: 'Tenable',
      legalName: 'Tenable Holdings, Inc.',
      ticker: 'TENB',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 2862000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry:
        'Exposure management and vulnerability management cybersecurity software',
      founded: '2002',
      headquarters: 'Columbia, Maryland, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.tenable.com/',
      description:
        'Tenable provides exposure management software, including the Tenable One platform and the Nessus vulnerability scanner, that identifies and prioritizes security weaknesses across IT, cloud, identity and operational technology assets.',
      sourceUrls: [
        'https://www.tenable.com/',
        'https://www.sec.gov/Archives/edgar/data/0001660280/000166028026000050/q32026financialresults-ear.htm',
      ],
      listing: {
        status: 'public',
        sourceUrl:
          'https://www.sec.gov/Archives/edgar/data/0001660280/000166028026000050/q32026financialresults-ear.htm',
      },
      i18n: {
        zh: {
          displayName: 'Tenable',
          sector: '信息技术',
          industry: '暴露面管理与漏洞管理网络安全软件',
          headquarters: '美国马里兰州哥伦比亚',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Tenable 提供暴露面管理软件，包括 Tenable One 平台和 Nessus 漏洞扫描器，用于识别并优先排序 IT、云、身份和运营技术资产中的安全弱点。',
        },
      },
    }
  );
})(window);
