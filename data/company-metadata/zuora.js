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
      key: 'zuora',
      name: 'Zuora',
      legalName: 'Zuora, Inc.',
      ticker: 'ZUO',
      exchange: 'NYSE',
      sector: 'Information Technology',
      industry: 'Subscription billing, revenue recognition, and monetization software',
      founded: '2007',
      headquarters: 'Redwood City, California, United States',
      fiscalYearEnd: 'January 31',
      website: 'https://www.zuora.com/',
      description:
        'Zuora provides monetization software for subscription and usage-based businesses, covering billing, revenue recognition, payments, and pricing; it has been owned by Silver Lake and GIC since February 2025.',
      sourceUrls: [
        'https://www.zuora.com/',
        'https://www.zuora.com/press-release/silver-lake-gic-zuora',
        'https://www.businesswire.com/news/home/20250213299888/en/Silver-Lake-and-GIC-Complete-Acquisition-of-Zuora',
        'https://en.wikipedia.org/wiki/Zuora',
      ],
      listing: {
        status: 'acquired',
        date: '2025-02-14',
        acquirer: 'Silver Lake and GIC',
        sourceUrl: 'https://www.zuora.com/press-release/silver-lake-gic-zuora',
      },
      i18n: {
        zh: {
          displayName: 'Zuora',
          sector: '信息技术',
          industry: '订阅计费、收入确认和变现软件',
          headquarters: '美国加利福尼亚州红木城',
          fiscalYearEnd: '1 月 31 日',
          description: 'Zuora 为订阅制和按量计费企业提供变现软件，覆盖计费、收入确认、支付和定价；自 2025 年 2 月起由 Silver Lake 和 GIC 持有。',
        },
      },
    }
  );
})(window);
