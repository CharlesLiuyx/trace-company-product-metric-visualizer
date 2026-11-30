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
      key: 'pluralsight',
      name: 'Pluralsight',
      legalName: 'Pluralsight, Inc.',
      ticker: 'PS',
      exchange: 'NASDAQ',
      sector: 'Information Technology',
      industry: 'Technology skills development and online learning platform',
      founded: '2004',
      headquarters: 'Westlake, Texas, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.pluralsight.com/',
      description:
        'Pluralsight provides an online technology skills platform with courses, hands-on labs and skill assessments in software development, cloud, data and security; taken private by Vista Equity Partners in 2021, it has been owned by a lender group led by Blue Owl Capital since 2024.',
      sourceUrls: [
        'https://trainingindustry.com/press-release/it-and-technical-training/vista-equity-partners-completes-acquisition-of-pluralsight/',
        'https://www.bloomberg.com/news/articles/2024-08-22/blue-owl-led-private-debt-group-takes-ownership-of-pluralsight',
        'https://www.pluralsight.com/newsroom/press-releases/pluralsight-relocates-corporate-headquarters-to-westlake--texas',
        'https://en.wikipedia.org/wiki/Pluralsight',
      ],
      listing: {
        status: 'acquired',
        date: '2021-04-06',
        acquirer: 'Vista Equity Partners',
        sourceUrl:
          'https://trainingindustry.com/press-release/it-and-technical-training/vista-equity-partners-completes-acquisition-of-pluralsight/',
      },
      i18n: {
        zh: {
          displayName: 'Pluralsight',
          sector: '信息技术',
          industry: '技术技能培养与在线学习平台',
          headquarters: '美国得克萨斯州韦斯特莱克',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Pluralsight 提供在线技术技能平台，涵盖软件开发、云、数据和安全领域的课程、实操实验和技能测评；公司 2021 年被 Vista Equity Partners 私有化，2024 年起由 Blue Owl Capital 牵头的贷款方集团持有。',
        },
      },
    }
  );
})(window);
