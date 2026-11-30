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
      key: 'cornerstone',
      name: 'Cornerstone',
      aliases: ['Cornerstone OnDemand'],
      legalName: 'Cornerstone OnDemand, Inc.',
      ticker: 'CSOD',
      exchange: 'NASDAQ',
      sector: 'Information Technology',
      industry: 'Learning, talent management and skills software',
      founded: '1999',
      headquarters: 'Santa Monica, California, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.cornerstoneondemand.com/',
      description:
        'Cornerstone provides cloud software for employee learning, talent management and skills development; it has been privately owned by Clearlake Capital since 2021.',
      sourceUrls: [
        'https://www.cornerstoneondemand.com/',
        'https://www.cornerstoneondemand.com/company/news-room/press-releases/clearlake-capital-completes-acquisition-of-cornerstone-ondemand/',
        'https://www.businesswire.com/news/home/20211015005359/en/Clearlake-Capital-Completes-Acquisition-of-Cornerstone-OnDemand',
      ],
      listing: {
        status: 'acquired',
        date: '2021-10-15',
        acquirer: 'Clearlake Capital',
        sourceUrl:
          'https://www.businesswire.com/news/home/20211015005359/en/Clearlake-Capital-Completes-Acquisition-of-Cornerstone-OnDemand',
      },
      i18n: {
        zh: {
          displayName: 'Cornerstone',
          sector: '信息技术',
          industry: '学习、人才管理与技能软件',
          headquarters: '美国加利福尼亚州圣莫尼卡',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Cornerstone 提供面向员工学习、人才管理和技能发展的云软件；公司自 2021 年起由 Clearlake Capital 私有化持有。',
        },
      },
    }
  );
})(window);
