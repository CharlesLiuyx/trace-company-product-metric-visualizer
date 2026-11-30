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
      key: 'zoominfo',
      name: 'ZoomInfo',
      aliases: ['ZoomInfo Technologies'],
      legalName: 'ZoomInfo Technologies Inc.',
      ticker: 'GTM',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 946000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry:
        'Go-to-market intelligence: B2B company and contact data with sales and marketing software',
      founded: '2007',
      headquarters: 'Vancouver, Washington, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.zoominfo.com/',
      description:
        'ZoomInfo provides a go-to-market intelligence platform that combines business company and contact data with software for sales, marketing and recruiting teams; it changed its Nasdaq ticker from ZI to GTM in 2025.',
      sourceUrls: [
        'https://www.zoominfo.com/',
        'https://www.businesswire.com/news/home/20250512038027/en/ZoomInfo-Cements-Go-To-Market-Leadership-with-New-Nasdaq-Trading-Symbol-GTM-and-Launch-of-GTM-Studio',
        'https://pipeline.zoominfo.com/sales/zoominfo-ticker-change-from-zi-to-gtm',
      ],
      listing: {
        status: 'public',
        sourceUrl:
          'https://www.businesswire.com/news/home/20250512038027/en/ZoomInfo-Cements-Go-To-Market-Leadership-with-New-Nasdaq-Trading-Symbol-GTM-and-Launch-of-GTM-Studio',
      },
      i18n: {
        zh: {
          displayName: 'ZoomInfo',
          sector: '信息技术',
          industry: '市场进入（GTM）情报：B2B 企业与联系人数据及销售营销软件',
          headquarters: '美国华盛顿州温哥华',
          fiscalYearEnd: '12 月 31 日',
          description:
            'ZoomInfo 提供市场进入（GTM）情报平台，将企业与联系人数据和面向销售、营销及招聘团队的软件结合；公司于 2025 年将纳斯达克股票代码由 ZI 改为 GTM。',
        },
      },
    }
  );
})(window);
