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
      key: 'on24',
      name: 'ON24',
      legalName: 'ON24, Inc.',
      ticker: 'ONTF',
      exchange: 'NYSE',
      sector: 'Information Technology',
      industry: 'Digital engagement, webinar, and virtual event platform software',
      founded: '1998',
      headquarters: 'San Francisco, California, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.on24.com/',
      description:
        'ON24 provides a digital engagement platform for webinars, virtual events, and content experiences that helps businesses capture audience data for marketing and sales; it has been owned by Cvent since April 2026.',
      sourceUrls: [
        'https://www.on24.com/',
        'https://www.cvent.com/en/press-release/cvent-closes-acquisition-on24',
        'https://www.sec.gov/Archives/edgar/data/1110611/000119312526137923/d108017d8k.htm',
        'https://stockanalysis.com/stocks/ontf/company',
      ],
      listing: {
        status: 'acquired',
        date: '2026-04-01',
        acquirer: 'Cvent',
        sourceUrl: 'https://www.cvent.com/en/press-release/cvent-closes-acquisition-on24',
      },
      i18n: {
        zh: {
          displayName: 'ON24',
          sector: '信息技术',
          industry: '数字互动、网络研讨会和虚拟活动平台软件',
          headquarters: '美国加利福尼亚州旧金山',
          fiscalYearEnd: '12 月 31 日',
          description: 'ON24 提供面向网络研讨会、虚拟活动和内容体验的数字互动平台，帮助企业为营销和销售获取受众数据；自 2026 年 4 月起由 Cvent 持有。',
        },
      },
    }
  );
})(window);
