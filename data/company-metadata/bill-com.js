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
      key: 'bill-com',
      name: 'Bill.com',
      legalName: 'BILL Holdings, Inc.',
      aliases: ['BILL', 'BILL Holdings', 'Bill.com Holdings'],
      ticker: 'BILL',
      exchange: 'NYSE',
      marketCap: {
        valueUsd: 3471000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      listing: {
        status: 'public',
        sourceUrl: 'https://investor.bill.com/',
      },
      sector: 'Information Technology',
      industry:
        'Financial operations software for small and midsize businesses: accounts payable, accounts receivable, spend management, and payments',
      founded: '2006',
      headquarters: 'San Jose, California, United States',
      fiscalYearEnd: 'June 30',
      website: 'https://www.bill.com/',
      description:
        'BILL provides a cloud financial operations platform for small and midsize businesses, covering accounts payable and receivable automation, spend and expense management, and business payments; in November 2026 it agreed to be acquired by TPG in partnership with Corpay, with closing expected in 2027.',
      sourceUrls: [
        'https://www.bill.com/',
        'https://investor.bill.com/',
        'https://www.sec.gov/Archives/edgar/data/0001786352/000119312526469396/d176726dex991.htm',
      ],
      i18n: {
        zh: {
          displayName: 'BILL',
          sector: '信息技术',
          industry: '面向中小企业的财务运营软件：应付账款、应收账款、支出管理与支付',
          headquarters: '美国加利福尼亚州圣何塞',
          fiscalYearEnd: '6 月 30 日',
          description:
            'BILL 为中小企业提供云端财务运营平台，覆盖应付与应收账款自动化、支出与费用管理以及企业支付；2026 年 11 月公司同意由 TPG 联合 Corpay 收购，预计于 2027 年完成交割。',
        },
      },
    }
  );
})(window);
