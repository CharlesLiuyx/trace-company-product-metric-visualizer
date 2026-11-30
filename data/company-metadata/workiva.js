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
      key: 'workiva',
      name: 'Workiva',
      legalName: 'Workiva Inc.',
      ticker: 'WK',
      exchange: 'NYSE',
      marketCap: {
        valueUsd: 2613000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry:
        'Financial reporting, sustainability reporting and governance, risk and compliance software',
      founded: '2008',
      headquarters: 'Ames, Iowa, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.workiva.com/',
      description:
        'Workiva provides a cloud platform for financial reporting, sustainability reporting and governance, risk and compliance work, including SEC and XBRL filings.',
      sourceUrls: [
        'https://www.workiva.com/',
        'https://workiva.gcs-web.com/news-releases/news-release-details/workiva-announces-first-quarter-2026-financial-results',
        'https://www.sec.gov/Archives/edgar/data/0001445305/000144530526000084/q32026exhibit991.htm',
      ],
      listing: {
        status: 'public',
        sourceUrl:
          'https://www.sec.gov/Archives/edgar/data/0001445305/000144530526000084/q32026exhibit991.htm',
      },
      i18n: {
        zh: {
          displayName: 'Workiva',
          sector: '信息技术',
          industry: '财务报告、可持续发展报告及治理、风险与合规软件',
          headquarters: '美国艾奥瓦州埃姆斯',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Workiva 提供云平台，用于财务报告、可持续发展报告以及治理、风险与合规工作，包括 SEC 申报和 XBRL 报送。',
        },
      },
    }
  );
})(window);
