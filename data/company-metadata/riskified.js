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
      key: 'riskified',
      name: 'Riskified',
      legalName: 'Riskified Ltd.',
      ticker: 'RSKD',
      exchange: 'NYSE',
      marketCap: {
        valueUsd: 707000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry: 'Ecommerce fraud prevention and risk intelligence software',
      founded: '2012',
      headquarters: 'Tel Aviv, Israel',
      fiscalYearEnd: 'December 31',
      website: 'https://www.riskified.com/',
      description:
        'Riskified provides an AI-based ecommerce fraud and risk management platform that helps online merchants approve legitimate orders and block fraud, policy abuse, and chargebacks.',
      sourceUrls: [
        'https://www.riskified.com/',
        'https://ir.riskified.com/',
        'https://ir.riskified.com/ir-resources/faqs',
        'https://en.wikipedia.org/wiki/Riskified',
      ],
      listing: {
        status: 'public',
        sourceUrl: 'https://ir.riskified.com/',
      },
      i18n: {
        zh: {
          displayName: 'Riskified',
          sector: '信息技术',
          industry: '电子商务反欺诈和风险情报软件',
          headquarters: '以色列特拉维夫',
          fiscalYearEnd: '12 月 31 日',
          description: 'Riskified 提供基于 AI 的电子商务欺诈与风险管理平台，帮助线上商家放行正常订单，并拦截欺诈、政策滥用和拒付。',
        },
      },
    }
  );
})(window);
