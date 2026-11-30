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
      key: 'wix-com',
      name: 'Wix.com',
      legalName: 'Wix.com Ltd.',
      aliases: ['Wix'],
      ticker: 'WIX',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 2203000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      listing: {
        status: 'public',
        sourceUrl: 'https://investors.wix.com/',
      },
      sector: 'Information Technology',
      industry: 'Website building, web hosting, and AI app creation software',
      founded: '2006',
      headquarters: 'Tel Aviv, Israel',
      fiscalYearEnd: 'December 31',
      website: 'https://www.wix.com/',
      description:
        'Wix.com provides a cloud platform for creating and managing websites, online stores, and business applications, including drag-and-drop and AI website builders, Wix Studio for agencies, and the Base44 AI app builder.',
      sourceUrls: [
        'https://www.wix.com/',
        'https://investors.wix.com/',
        'https://www.wix.com/press-room/home/post/wix-announces-final-results-of-modified-dutch-auction-tender-offer',
        'https://www.nasdaq.com/articles/wixcom-ltd-acquires-base44-enhance-code-free-digital-creation-capabilities/',
      ],
      i18n: {
        zh: {
          displayName: 'Wix',
          sector: '信息技术',
          industry: '网站搭建、网站托管与 AI 应用创建软件',
          headquarters: '以色列特拉维夫',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Wix.com 提供用于创建和管理网站、网店和企业应用的云平台，包括拖拽式与 AI 建站工具、面向代理商的 Wix Studio，以及 Base44 AI 应用构建工具。',
        },
      },
    }
  );
})(window);
