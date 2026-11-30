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
      key: 'olo',
      name: 'Olo',
      legalName: 'Olo Inc.',
      ticker: 'OLO',
      exchange: 'NYSE',
      sector: 'Information Technology',
      industry:
        'Restaurant digital ordering, payments and guest engagement software',
      founded: '2005',
      headquarters: 'New York, New York, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.olo.com/',
      description:
        'Olo provides a SaaS platform for restaurants covering digital ordering and delivery, payments, and guest data and engagement; it has been privately owned by Thoma Bravo since 2025.',
      sourceUrls: [
        'https://www.olo.com/thoma-bravo-completes-acquisition-of-olo',
        'https://www.thomabravo.com/press-releases/thoma-bravo-completes-acquisition-of-olo',
        'https://www.prnewswire.com/news-releases/thoma-bravo-completes-acquisition-of-olo-302555105.html',
      ],
      listing: {
        status: 'acquired',
        date: '2025-09-12',
        acquirer: 'Thoma Bravo',
        sourceUrl:
          'https://www.thomabravo.com/press-releases/thoma-bravo-completes-acquisition-of-olo',
      },
      i18n: {
        zh: {
          displayName: 'Olo',
          sector: '信息技术',
          industry: '餐厅数字点餐、支付与顾客互动软件',
          headquarters: '美国纽约州纽约',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Olo 为餐厅提供 SaaS 平台，覆盖数字点餐与外送、支付以及顾客数据与互动；公司自 2025 年起由 Thoma Bravo 私有化持有。',
        },
      },
    }
  );
})(window);
