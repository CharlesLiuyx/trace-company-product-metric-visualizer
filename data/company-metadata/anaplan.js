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
      key: 'anaplan',
      name: 'Anaplan',
      legalName: 'Anaplan, Inc.',
      ticker: 'PLAN',
      exchange: 'NYSE',
      sector: 'Information Technology',
      industry:
        'Connected business planning and performance management software',
      founded: '2006',
      headquarters: 'San Francisco, California, United States',
      fiscalYearEnd: 'January 31',
      website: 'https://www.anaplan.com/',
      description:
        'Anaplan provides a cloud platform for connected business planning across finance, sales, supply chain and workforce functions; it has been privately owned by Thoma Bravo since 2022.',
      sourceUrls: [
        'https://www.anaplan.com/',
        'https://www.thomabravo.com/press-releases/thoma-bravo-completes-acquisition-of-anaplan',
        'https://en.wikipedia.org/wiki/Anaplan',
      ],
      listing: {
        status: 'acquired',
        date: '2022-06-22',
        acquirer: 'Thoma Bravo',
        sourceUrl:
          'https://www.thomabravo.com/press-releases/thoma-bravo-completes-acquisition-of-anaplan',
      },
      i18n: {
        zh: {
          displayName: 'Anaplan',
          sector: '信息技术',
          industry: '互联业务规划与绩效管理软件',
          headquarters: '美国加利福尼亚州旧金山',
          fiscalYearEnd: '1 月 31 日',
          description:
            'Anaplan 提供云端互联业务规划平台，覆盖财务、销售、供应链和人力规划；公司自 2022 年起由 Thoma Bravo 私有化持有。',
        },
      },
    }
  );
})(window);
