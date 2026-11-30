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
      key: 'bigcommerce',
      name: 'BigCommerce',
      legalName: 'Commerce.com, Inc.',
      aliases: [
        'Commerce.com',
        'BigCommerce Holdings',
      ],
      ticker: 'CMRC',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 254000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry: 'Ecommerce platform, product feed management, and storefront software',
      founded: '2009',
      headquarters: 'Austin, Texas, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.commerce.com/',
      description:
        'BigCommerce provides a software-as-a-service ecommerce platform for B2C and B2B merchants; its parent company renamed itself Commerce.com, Inc. in July 2025, bringing BigCommerce, Feedonomics, and Makeswift under one brand.',
      sourceUrls: [
        'https://www.bigcommerce.com/',
        'https://www.sec.gov/Archives/edgar/data/0001626450/000095017025100556/bigc-20250731.htm',
        'https://www.bigcommerce.com/press/releases/pr-commerce-launch-press-release-2025/',
        'https://www.nasdaq.com/market-activity/stocks/cmrc',
      ],
      listing: {
        status: 'public',
        sourceUrl: 'https://www.nasdaq.com/market-activity/stocks/cmrc',
      },
      i18n: {
        zh: {
          displayName: 'BigCommerce',
          sector: '信息技术',
          industry: '电子商务平台、商品数据源管理和店面软件',
          headquarters: '美国得克萨斯州奥斯汀',
          fiscalYearEnd: '12 月 31 日',
          description:
            'BigCommerce 为 B2C 和 B2B 商家提供 SaaS 电子商务平台；其母公司于 2025 年 7 月更名为 Commerce.com, Inc.，将 BigCommerce、Feedonomics 和 Makeswift 统一到同一品牌下。',
        },
      },
    }
  );
})(window);
