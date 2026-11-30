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
      key: '2u',
      name: '2U',
      legalName: '2U, Inc.',
      ticker: 'TWOU',
      exchange: 'NASDAQ',
      sector: 'Consumer Discretionary',
      industry:
        'Online education platform, digital degree programs, executive education, and boot camps',
      founded: '2008',
      headquarters: 'Lanham, Maryland, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://2u.com/',
      description:
        '2U operates an online education platform, including edX, that offers degree programs, executive education, boot camps, and courses in partnership with universities and other institutions; it became a private company after completing a Chapter 11 restructuring in September 2024.',
      sourceUrls: [
        'https://2u.com/',
        'https://www.sec.gov/Archives/edgar/data/1459417/000119312524191570/d877954d8k.htm',
        'https://www.sec.gov/Archives/edgar/data/1459417/000119312524219689/d820461d8k.htm',
        'https://2u.com/newsroom/2u-successfully-completes-transaction/',
      ],
      listing: {
        status: 'delisted',
        date: '2024-08-07',
        sourceUrl: 'https://www.sec.gov/Archives/edgar/data/1459417/000119312524191570/d877954d8k.htm',
      },
      i18n: {
        zh: {
          displayName: '2U',
          sector: '非必需消费品',
          industry: '在线教育平台、数字学位项目、高管教育和训练营',
          headquarters: '美国马里兰州兰哈姆',
          fiscalYearEnd: '12 月 31 日',
          description:
            '2U 运营包括 edX 在内的在线教育平台，与大学及其他机构合作提供学位项目、高管教育、训练营和课程；2024 年 9 月完成第 11 章破产重组后转为私营公司。',
        },
      },
    }
  );
})(window);
