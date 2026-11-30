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
      key: 'avalara',
      name: 'Avalara',
      legalName: 'Avalara, Inc.',
      ticker: 'AVLR',
      exchange: 'NYSE',
      listing: {
        status: 'acquired',
        date: '2022-10-19',
        acquirer: 'Vista Equity Partners',
        sourceUrl:
          'https://www.vistaequitypartners.com/news/vista-equity-partners-completes-acquisition-of-avalara/',
      },
      sector: 'Information Technology',
      industry:
        'Tax compliance automation software: sales tax, VAT, e-invoicing, and returns filing',
      founded: '2004',
      headquarters: 'Seattle, Washington, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.avalara.com/',
      description:
        'Avalara provides cloud software that automates indirect tax compliance, including tax calculation, exemption certificate management, e-invoicing, and returns filing; it has been privately owned by Vista Equity Partners since 2022.',
      sourceUrls: [
        'https://www.avalara.com/',
        'https://www.vistaequitypartners.com/news/vista-equity-partners-completes-acquisition-of-avalara/',
        'https://www.businesswire.com/news/home/20221019005402/en/Vista-Equity-Partners-Completes-Acquisition-of-Avalara',
        'https://www.geekwire.com/2022/avalara-officially-goes-private-as-vista-equity-partners-completes-acquisition/',
        'https://www.geekwire.com/2015/avalara-to-set-sail-from-bainbridge-island-establishing-new-hq-in-downtown-seattle/',
      ],
      i18n: {
        zh: {
          displayName: 'Avalara',
          sector: '信息技术',
          industry: '税务合规自动化软件：销售税、增值税、电子发票和申报',
          headquarters: '美国华盛顿州西雅图',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Avalara 提供自动化间接税合规的云软件，覆盖税额计算、免税证书管理、电子发票和纳税申报；自 2022 年起由 Vista Equity Partners 私有化持有。',
        },
      },
    }
  );
})(window);
