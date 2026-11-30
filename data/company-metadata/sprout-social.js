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
      key: 'sprout-social',
      name: 'Sprout Social',
      legalName: 'Sprout Social, Inc.',
      ticker: 'SPT',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 420000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      listing: {
        status: 'public',
        sourceUrl: 'https://investors.sproutsocial.com/',
      },
      sector: 'Information Technology',
      industry: 'Social media management, social listening, and influencer marketing software',
      founded: '2010',
      headquarters: 'Chicago, Illinois, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://sproutsocial.com/',
      description:
        'Sprout Social provides social media management software for publishing, customer engagement, social listening, analytics, employee advocacy, and influencer marketing.',
      sourceUrls: [
        'https://sproutsocial.com/',
        'https://investors.sproutsocial.com/',
        'https://sproutsocial.com/insights/press/sprout-social-acquires-newswhip/',
      ],
      i18n: {
        zh: {
          displayName: 'Sprout Social',
          sector: '信息技术',
          industry: '社交媒体管理、社交聆听与网红营销软件',
          headquarters: '美国伊利诺伊州芝加哥',
          fiscalYearEnd: '12 月 31 日',
          description: 'Sprout Social 提供社交媒体管理软件，覆盖内容发布、客户互动、社交聆听、数据分析、员工倡导和网红营销。',
        },
      },
    }
  );
})(window);
