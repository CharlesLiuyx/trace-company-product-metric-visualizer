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
      key: 'pagerduty',
      name: 'PagerDuty',
      legalName: 'PagerDuty, Inc.',
      ticker: 'PD',
      exchange: 'NYSE',
      marketCap: {
        valueUsd: 574000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry:
        'Digital operations management: incident response, AIOps and automation software',
      founded: '2009',
      headquarters: 'San Francisco, California, United States',
      fiscalYearEnd: 'January 31',
      website: 'https://www.pagerduty.com/',
      description:
        'PagerDuty provides a digital operations management platform for incident response, on-call management, AIOps, process automation and customer service operations.',
      sourceUrls: [
        'https://www.pagerduty.com/',
        'https://www.pagerduty.com/newsroom/pagerduty-announces-second-quarter-fiscal-2027-financial-results/',
        'https://s206.q4cdn.com/635206389/files/doc_financials/2026/ar/FY26-Annual-Report-ProxyStatement.pdf',
      ],
      listing: {
        status: 'public',
        sourceUrl:
          'https://www.pagerduty.com/newsroom/pagerduty-announces-second-quarter-fiscal-2027-financial-results/',
      },
      i18n: {
        zh: {
          displayName: 'PagerDuty',
          sector: '信息技术',
          industry: '数字运维管理：事件响应、AIOps 与自动化软件',
          headquarters: '美国加利福尼亚州旧金山',
          fiscalYearEnd: '1 月 31 日',
          description: 'PagerDuty 提供数字运维管理平台，覆盖事件响应、值班管理、AIOps、流程自动化和客户服务运营。',
        },
      },
    }
  );
})(window);
