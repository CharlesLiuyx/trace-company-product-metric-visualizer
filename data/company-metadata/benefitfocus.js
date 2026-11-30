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
      key: 'benefitfocus',
      name: 'Benefitfocus',
      legalName: 'Benefitfocus, Inc.',
      ticker: 'BNFT',
      exchange: 'NASDAQ',
      sector: 'Information Technology',
      industry: 'Cloud benefits administration software and services',
      founded: '2000',
      headquarters: 'Charleston, South Carolina, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.benefitfocus.com/',
      description:
        'Benefitfocus provides cloud-based benefits administration software and services for employers, health plans and benefits brokers; it has been a subsidiary of Voya Financial since 2023.',
      sourceUrls: [
        'https://www.benefitfocus.com/',
        'https://www.voya.com/news/2023/01/voya-financial-completes-acquisition-benefitfocus',
        'https://www.sec.gov/Archives/edgar/data/1535929/000153592923000004/exhibit991voya-benefitfocu.htm',
      ],
      listing: {
        status: 'acquired',
        date: '2023-01-24',
        acquirer: 'Voya Financial',
        sourceUrl:
          'https://www.voya.com/news/2023/01/voya-financial-completes-acquisition-benefitfocus',
      },
      i18n: {
        zh: {
          displayName: 'Benefitfocus',
          sector: '信息技术',
          industry: '云端员工福利管理软件与服务',
          headquarters: '美国南卡罗来纳州查尔斯顿',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Benefitfocus 为雇主、健康保险计划和福利经纪人提供云端员工福利管理软件与服务；公司自 2023 年起成为 Voya Financial 的子公司。',
        },
      },
    }
  );
})(window);
