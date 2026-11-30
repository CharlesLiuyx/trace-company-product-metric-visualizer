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
      key: 'ncino',
      name: 'nCino',
      legalName: 'nCino, Inc.',
      ticker: 'NCNO',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 1736000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry:
        'Cloud banking software for loan origination, account opening, and financial institution operations',
      founded: '2011',
      headquarters: 'Wilmington, North Carolina, United States',
      fiscalYearEnd: 'January 31',
      website: 'https://www.ncino.com/',
      description:
        'nCino provides a cloud banking platform that financial institutions use for loan origination, deposit account opening, mortgage processing, and portfolio analytics.',
      sourceUrls: [
        'https://www.ncino.com/',
        'https://investor.ncino.com/',
        'https://investor.ncino.com/news-releases/news-release-details/ncino-reports-third-quarter-fiscal-year-2026-financial-results',
      ],
      listing: {
        status: 'public',
        sourceUrl: 'https://investor.ncino.com/',
      },
      i18n: {
        zh: {
          displayName: 'nCino',
          sector: '信息技术',
          industry: '面向贷款发放、开户和金融机构运营的云银行软件',
          headquarters: '美国北卡罗来纳州威尔明顿',
          fiscalYearEnd: '1 月 31 日',
          description: 'nCino 提供云银行平台，金融机构用它处理贷款发放、存款开户、按揭业务和资产组合分析。',
        },
      },
    }
  );
})(window);
