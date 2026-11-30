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
      key: 'guidewire',
      name: 'Guidewire',
      legalName: 'Guidewire Software, Inc.',
      ticker: 'GWRE',
      exchange: 'NYSE',
      marketCap: {
        valueUsd: 12032000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry:
        'Property and casualty insurance core systems, data and analytics software',
      founded: '2001',
      headquarters: 'San Mateo, California, United States',
      fiscalYearEnd: 'July 31',
      website: 'https://www.guidewire.com/',
      description:
        'Guidewire provides cloud-based core systems for property and casualty insurers, covering policy administration, billing and claims, together with data, analytics and digital engagement tools.',
      sourceUrls: [
        'https://www.guidewire.com/',
        'https://www.guidewire.com/about/press-center/press-releases/20260903/guidewire-announces-fourth-quarter-and-fiscal-year-2026-financial-results',
        'https://en.wikipedia.org/wiki/Guidewire_Software',
      ],
      listing: {
        status: 'public',
        sourceUrl:
          'https://www.guidewire.com/about/press-center/press-releases/20260903/guidewire-announces-fourth-quarter-and-fiscal-year-2026-financial-results',
      },
      i18n: {
        zh: {
          displayName: 'Guidewire',
          sector: '信息技术',
          industry: '财产与意外险核心系统、数据与分析软件',
          headquarters: '美国加利福尼亚州圣马特奥',
          fiscalYearEnd: '7 月 31 日',
          description:
            'Guidewire 为财产与意外险公司提供云端核心系统，覆盖保单管理、计费和理赔，并提供数据、分析和数字化互动工具。',
        },
      },
    }
  );
})(window);
