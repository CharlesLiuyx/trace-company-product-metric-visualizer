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
      key: 'talend',
      name: 'Talend',
      legalName: 'Talend S.A.',
      ticker: 'TLND',
      exchange: 'NASDAQ',
      listing: {
        status: 'acquired',
        date: '2021-09-02',
        acquirer: 'Thoma Bravo',
        sourceUrl:
          'https://www.thomabravo.com/press-releases/thoma-bravo-completes-acquisition-of-talend',
      },
      sector: 'Information Technology',
      industry: 'Data integration, data quality, and data governance software',
      founded: '2005',
      headquarters: 'Redwood City, California, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.talend.com/',
      description:
        'Talend provides data integration, data quality, and data governance software, originating in open-source ETL tools; Thoma Bravo took it private in 2021, and it has been part of Qlik since 2023.',
      sourceUrls: [
        'https://www.thomabravo.com/press-releases/thoma-bravo-completes-acquisition-of-talend',
        'https://thomabravo.com/press-releases/thoma-bravo-completes-tender-offer-for-outstanding-shares-and-adss-of-talend-and-announces-commencement-of-subsequent-offering-period',
        'https://www.sec.gov/Archives/edgar/data/1668105/000166810521000016/tlnd-20201231.htm',
        'https://www.qlik.com/us/news/company/press-room/press-releases/qlik-acquires-talend',
      ],
      i18n: {
        zh: {
          displayName: 'Talend',
          sector: '信息技术',
          industry: '数据集成、数据质量与数据治理软件',
          headquarters: '美国加利福尼亚州红木城',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Talend 提供数据集成、数据质量和数据治理软件，起源于开源 ETL 工具；2021 年被 Thoma Bravo 私有化，自 2023 年起并入 Qlik。',
        },
      },
    }
  );
})(window);
