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
      key: 'yext',
      name: 'Yext',
      legalName: 'Yext, Inc.',
      ticker: 'YEXT',
      exchange: 'NYSE',
      marketCap: {
        valueUsd: 402000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry: 'Brand visibility, listings management, and AI search software',
      founded: '2006',
      headquarters: 'New York, New York, United States',
      fiscalYearEnd: 'January 31',
      website: 'https://www.yext.com/',
      description:
        'Yext provides a digital presence platform that helps brands manage listings, reviews, pages, and social content and keep business information accurate across search engines, maps, and AI assistants.',
      sourceUrls: [
        'https://www.yext.com/',
        'https://investors.yext.com/',
        'https://www.businesswire.com/news/home/20260202956818/en/Yext-CEO-Withdraws-Non-Binding-Acquisition-Proposal-Company-Intends-to-Repurchase-150-Million-of-Common-Stock-Through-Self-Tender-Offer',
      ],
      listing: {
        status: 'public',
        sourceUrl: 'https://investors.yext.com/',
      },
      i18n: {
        zh: {
          displayName: 'Yext',
          sector: '信息技术',
          industry: '品牌可见度、商家信息管理和 AI 搜索软件',
          headquarters: '美国纽约州纽约',
          fiscalYearEnd: '1 月 31 日',
          description: 'Yext 提供数字形象管理平台，帮助品牌管理商家信息、评价、页面和社交内容，并在搜索引擎、地图和 AI 助手中保持业务信息准确。',
        },
      },
    }
  );
})(window);
