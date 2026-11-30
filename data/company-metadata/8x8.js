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
      key: '8x8',
      name: '8x8',
      legalName: '8x8, Inc.',
      ticker: 'EGHT',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 295000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      listing: {
        status: 'public',
        sourceUrl: 'https://investors.8x8.com/',
      },
      sector: 'Information Technology',
      industry:
        'Cloud communications software: unified communications, contact center, and communications APIs',
      founded: '1987',
      headquarters: 'Campbell, California, United States',
      fiscalYearEnd: 'March 31',
      website: 'https://www.8x8.com/',
      description:
        '8x8 provides a cloud communications platform that combines business phone, video meetings, team messaging, contact center, and communications APIs for customer engagement.',
      sourceUrls: [
        'https://www.8x8.com/',
        'https://investors.8x8.com/',
        'https://www.sec.gov/Archives/edgar/data/1023731/000102373125000039/0001023731-25-000039-index.html',
        'https://www.businesswire.com/news/home/20260106861138/en',
      ],
      i18n: {
        zh: {
          displayName: '8x8',
          sector: '信息技术',
          industry: '云通信软件：统一通信、联络中心与通信 API',
          headquarters: '美国加利福尼亚州坎贝尔',
          fiscalYearEnd: '3 月 31 日',
          description: '8x8 提供云通信平台，整合企业电话、视频会议、团队消息、联络中心和通信 API，用于客户互动。',
        },
      },
    }
  );
})(window);
