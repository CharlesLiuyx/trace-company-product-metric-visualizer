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
      key: 'realpage',
      name: 'RealPage',
      legalName: 'RealPage, Inc.',
      ticker: 'RP',
      exchange: 'NASDAQ',
      listing: {
        status: 'acquired',
        date: '2021-04-22',
        acquirer: 'Thoma Bravo',
        sourceUrl: 'https://www.realpage.com/news/thoma-bravo-completes-acquisition-of-realpage/',
      },
      sector: 'Information Technology',
      industry:
        'Property management software, data analytics, and resident services for the rental housing industry',
      founded: '1998',
      headquarters: 'Richardson, Texas, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.realpage.com/',
      description:
        'RealPage provides software, data analytics, and services for the rental housing industry, including property management, leasing and marketing, resident payments and screening, and revenue management; it has been privately owned by Thoma Bravo since 2021.',
      sourceUrls: [
        'https://www.realpage.com/',
        'https://www.realpage.com/news/thoma-bravo-completes-acquisition-of-realpage/',
        'https://www.thomabravo.com/press-releases/thoma-bravo-completes-acquisition-of-realpage',
        'https://www.sec.gov/Archives/edgar/data/1286225/000119312521125818/d177605dex991.htm',
      ],
      i18n: {
        zh: {
          displayName: 'RealPage',
          sector: '信息技术',
          industry: '面向租赁住房行业的物业管理软件、数据分析与租户服务',
          headquarters: '美国得克萨斯州理查森',
          fiscalYearEnd: '12 月 31 日',
          description:
            'RealPage 为租赁住房行业提供软件、数据分析和服务，覆盖物业管理、租赁与营销、租户支付与筛查以及收益管理；自 2021 年起由 Thoma Bravo 私有化持有。',
        },
      },
    }
  );
})(window);
