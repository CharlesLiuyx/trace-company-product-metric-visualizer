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
      key: 'qualtrics',
      name: 'Qualtrics',
      legalName: 'Qualtrics International Inc.',
      ticker: 'XM',
      exchange: 'NASDAQ',
      sector: 'Information Technology',
      industry: 'Experience management (XM) software',
      founded: '2002',
      headquarters: 'Provo, Utah, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.qualtrics.com/',
      description:
        'Qualtrics provides experience management software that measures and analyzes customer, employee, product and brand experience through surveys, feedback analytics and AI; it has been privately owned by Silver Lake and CPP Investments since 2023.',
      sourceUrls: [
        'https://www.qualtrics.com/news/silver-lake-and-cpp-investments-complete-acquisition-of-qualtrics/',
        'https://news.sap.com/2023/06/sap-completes-sale-of-its-stake-in-qualtrics-as-silver-lake-and-cpp-investments-complete-qualtrics-acquisition/',
        'https://en.wikipedia.org/wiki/Qualtrics',
      ],
      listing: {
        status: 'acquired',
        date: '2023-06-28',
        acquirer: 'Silver Lake and CPP Investments',
        sourceUrl:
          'https://www.qualtrics.com/news/silver-lake-and-cpp-investments-complete-acquisition-of-qualtrics/',
      },
      i18n: {
        zh: {
          displayName: 'Qualtrics',
          sector: '信息技术',
          industry: '体验管理（XM）软件',
          headquarters: '美国犹他州普罗沃',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Qualtrics 提供体验管理软件，通过问卷、反馈分析和 AI 衡量与分析客户、员工、产品和品牌体验；公司自 2023 年起由 Silver Lake 和加拿大养老基金投资公司（CPP Investments）私有化持有。',
        },
      },
    }
  );
})(window);
