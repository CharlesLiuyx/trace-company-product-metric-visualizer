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
      key: 'servicetitan',
      name: 'ServiceTitan',
      legalName: 'ServiceTitan, Inc.',
      ticker: 'TTAN',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 6276000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry: 'Field service management software for the trades',
      founded: '2012',
      headquarters: 'Glendale, California, United States',
      fiscalYearEnd: 'January 31',
      website: 'https://www.servicetitan.com/',
      description:
        'ServiceTitan provides cloud software for residential and commercial trades businesses such as HVAC, plumbing and electrical contractors, covering scheduling, dispatch, invoicing, payments, marketing and customer management.',
      sourceUrls: [
        'https://www.servicetitan.com/',
        'https://investors.servicetitan.com/news-releases/news-release-details/servicetitan-announces-fiscal-third-quarter-financial-results',
        'https://www.sec.gov/Archives/edgar/data/1638826/000119312524260611/d577298ds1.htm',
        'https://news.crunchbase.com/public/ipo/servicetitan-files-for-ipo/',
      ],
      listing: {
        status: 'public',
        sourceUrl:
          'https://finviz.com/news/417046/servicetitan-to-announce-fiscal-third-quarter-2027-financial-results-on-december-3-2026',
      },
      i18n: {
        zh: {
          displayName: 'ServiceTitan',
          sector: '信息技术',
          industry: '面向技工行业的现场服务管理软件',
          headquarters: '美国加利福尼亚州格伦代尔',
          fiscalYearEnd: '1 月 31 日',
          description:
            'ServiceTitan 为暖通空调、管道和电气承包商等住宅与商业技工企业提供云软件，覆盖排程、派工、开票、支付、营销和客户管理。',
        },
      },
    }
  );
})(window);
