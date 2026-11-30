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
      key: 'sprinklr',
      name: 'Sprinklr',
      legalName: 'Sprinklr, Inc.',
      ticker: 'CXM',
      exchange: 'NYSE',
      marketCap: {
        valueUsd: 1254000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry: 'Unified customer experience management software',
      founded: '2009',
      headquarters: 'New York, New York, United States',
      fiscalYearEnd: 'January 31',
      website: 'https://www.sprinklr.com/',
      description:
        'Sprinklr provides an AI-native unified customer experience management platform covering customer service, social media management, marketing, and customer insights across digital channels.',
      sourceUrls: [
        'https://www.sprinklr.com/',
        'https://investors.sprinklr.com/',
        'https://www.sprinklr.com/newsroom/sprinklr-announces-second-quarter-fiscal-2027-results/',
      ],
      listing: {
        status: 'public',
        sourceUrl: 'https://investors.sprinklr.com/',
      },
      i18n: {
        zh: {
          displayName: 'Sprinklr',
          sector: '信息技术',
          industry: '统一客户体验管理软件',
          headquarters: '美国纽约州纽约',
          fiscalYearEnd: '1 月 31 日',
          description: 'Sprinklr 提供 AI 原生的统一客户体验管理平台，覆盖各数字渠道上的客户服务、社交媒体管理、营销和客户洞察。',
        },
      },
    }
  );
})(window);
