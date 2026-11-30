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
      key: 'domo',
      name: 'Domo',
      legalName: 'Domo, Inc.',
      ticker: 'DOMO',
      exchange: 'NASDAQ',
      sector: 'Information Technology',
      industry: 'Business intelligence, data integration, and AI analytics platform software',
      founded: '2010',
      headquarters: 'American Fork, Utah, United States',
      fiscalYearEnd: 'January 31',
      website: 'https://www.domo.com/',
      description:
        'Domo built a cloud business intelligence and data platform for connecting, visualizing, and acting on business data; Progress Software acquired substantially all of the business in September 2026, and the remaining listed company was renamed Huckleberry.ai, Inc.',
      sourceUrls: [
        'https://www.domo.com/',
        'https://investors.progress.com/news-releases/news-release-details/progress-software-completes-acquisition-domos-ai-and-data',
        'https://www.businesswire.com/news/home/20260922057952/en/Domo-Completes-Sale-to-Progress-Software-Huckleberry-Begins-the-Next-Chapter',
        'https://www.sec.gov/Archives/edgar/data/1505952/000110465926109635/tm2625825d1_8k.htm',
        'https://en.wikipedia.org/wiki/Domo,_Inc.',
      ],
      listing: {
        status: 'acquired',
        date: '2026-09-22',
        acquirer: 'Progress Software',
        sourceUrl: 'https://investors.progress.com/news-releases/news-release-details/progress-software-completes-acquisition-domos-ai-and-data',
      },
      i18n: {
        zh: {
          displayName: 'Domo',
          sector: '信息技术',
          industry: '商业智能、数据集成和 AI 分析平台软件',
          headquarters: '美国犹他州美国福克',
          fiscalYearEnd: '1 月 31 日',
          description:
            'Domo 打造了用于连接、可视化业务数据并据此行动的云商业智能和数据平台；Progress Software 于 2026 年 9 月收购其几乎全部业务，剩余上市公司更名为 Huckleberry.ai, Inc.。',
        },
      },
    }
  );
})(window);
