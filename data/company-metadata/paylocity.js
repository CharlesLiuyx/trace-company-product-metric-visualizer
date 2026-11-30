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
      key: 'paylocity',
      name: 'Paylocity',
      legalName: 'Paylocity Holding Corporation',
      ticker: 'PCTY',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 5937000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry: 'Cloud payroll, human capital management, and workforce software',
      founded: '1997',
      headquarters: 'Schaumburg, Illinois, United States',
      fiscalYearEnd: 'June 30',
      website: 'https://www.paylocity.com/',
      description:
        'Paylocity provides cloud-based payroll and human capital management software for businesses, covering payroll, benefits, time and labor, talent management, and employee engagement.',
      sourceUrls: [
        'https://www.paylocity.com/',
        'https://investors.paylocity.com/',
        'https://www.morningstar.com/news/globe-newswire/9870772/paylocity-announces-first-quarter-fiscal-2027-financial-results',
      ],
      listing: {
        status: 'public',
        sourceUrl: 'https://investors.paylocity.com/',
      },
      i18n: {
        zh: {
          displayName: 'Paylocity',
          sector: '信息技术',
          industry: '云薪资、人力资本管理和员工管理软件',
          headquarters: '美国伊利诺伊州绍姆堡',
          fiscalYearEnd: '6 月 30 日',
          description: 'Paylocity 为企业提供云端薪资和人力资本管理软件，覆盖薪资、福利、工时与考勤、人才管理和员工互动。',
        },
      },
    }
  );
})(window);
