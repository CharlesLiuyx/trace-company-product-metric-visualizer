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
      key: 'squarespace',
      name: 'Squarespace',
      legalName: 'Squarespace, Inc.',
      ticker: 'SQSP',
      exchange: 'NYSE',
      sector: 'Information Technology',
      industry:
        'Website building, domains, e-commerce and online presence software',
      founded: '2003',
      headquarters: 'New York, New York, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.squarespace.com/',
      description:
        'Squarespace provides software for building websites, registering domains, running online stores and managing bookings and marketing for small businesses and individuals; it has been privately owned by Permira since 2024.',
      sourceUrls: [
        'https://www.squarespace.com/',
        'https://www.permira.com/news-and-insights/announcements/permira-completes-acquisition-of-squarespace',
        'https://www.sec.gov/Archives/edgar/data/1496963/000114036124043631/ny20030653x27_ex99-1.htm',
        'https://en.wikipedia.org/wiki/Squarespace',
      ],
      listing: {
        status: 'acquired',
        date: '2024-10-17',
        acquirer: 'Permira',
        sourceUrl:
          'https://www.permira.com/news-and-insights/announcements/permira-completes-acquisition-of-squarespace',
      },
      i18n: {
        zh: {
          displayName: 'Squarespace',
          sector: '信息技术',
          industry: '建站、域名、电商与线上展示软件',
          headquarters: '美国纽约州纽约',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Squarespace 为小企业和个人提供建站、域名注册、网店运营以及预约和营销管理软件；公司自 2024 年起由 Permira 私有化持有。',
        },
      },
    }
  );
})(window);
