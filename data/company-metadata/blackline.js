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
      key: 'blackline',
      name: 'BlackLine',
      legalName: 'BlackLine, Inc.',
      ticker: 'BL',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 1590000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry:
        'Financial close, accounting automation, intercompany and invoice-to-cash software',
      founded: '2001',
      headquarters: 'Woodland Hills, California, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.blackline.com/',
      description:
        'BlackLine provides cloud software that automates the financial close, account reconciliation, intercompany accounting and invoice-to-cash processes for corporate finance and accounting teams.',
      sourceUrls: [
        'https://www.blackline.com/',
        'https://investors.blackline.com/shareholder-services/investor-faqs',
        'https://www.sec.gov/Archives/edgar/data/0001666134/000162828026071672/bl-20260930.htm',
      ],
      listing: {
        status: 'public',
        sourceUrl:
          'https://www.sec.gov/Archives/edgar/data/0001666134/000162828026071672/bl-20260930.htm',
      },
      i18n: {
        zh: {
          displayName: 'BlackLine',
          sector: '信息技术',
          industry: '财务结账、会计自动化、集团内部往来与发票到收款软件',
          headquarters: '美国加利福尼亚州伍德兰希尔斯',
          fiscalYearEnd: '12 月 31 日',
          description:
            'BlackLine 为企业财务和会计团队提供云软件，自动化财务结账、科目对账、集团内部往来会计和发票到收款流程。',
        },
      },
    }
  );
})(window);
