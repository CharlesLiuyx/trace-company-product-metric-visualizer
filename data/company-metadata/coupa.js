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
      key: 'coupa',
      name: 'Coupa',
      legalName: 'Coupa Software Incorporated',
      aliases: ['Coupa Software'],
      ticker: 'COUP',
      exchange: 'NASDAQ',
      listing: {
        status: 'acquired',
        date: '2023-02-28',
        acquirer: 'Thoma Bravo',
        sourceUrl:
          'https://www.coupa.com/newsroom/thoma-bravo-completes-acquisition-coupa-software/',
      },
      sector: 'Information Technology',
      industry:
        'Business spend management software: procurement, invoicing, expenses, payments, and supply chain',
      founded: '2006',
      headquarters: 'San Mateo, California, United States',
      fiscalYearEnd: 'January 31',
      website: 'https://www.coupa.com/',
      description:
        'Coupa provides a cloud business spend management platform covering procurement, invoicing, expense management, payments, and supply chain design; it has been privately owned by Thoma Bravo since 2023.',
      sourceUrls: [
        'https://www.coupa.com/',
        'https://www.coupa.com/newsroom/thoma-bravo-completes-acquisition-coupa-software/',
        'https://www.thomabravo.com/press-releases/thoma-bravo-completes-acquisition-of-coupa-software',
        'https://www.sec.gov/Archives/edgar/data/1385867/000119312523054081/d455192dex991.htm',
      ],
      i18n: {
        zh: {
          displayName: 'Coupa',
          sector: '信息技术',
          industry: '企业支出管理软件：采购、发票、费用、支付与供应链',
          headquarters: '美国加利福尼亚州圣马特奥',
          fiscalYearEnd: '1 月 31 日',
          description: 'Coupa 提供云端企业支出管理平台，覆盖采购、发票处理、费用管理、支付和供应链设计；自 2023 年起由 Thoma Bravo 私有化持有。',
        },
      },
    }
  );
})(window);
