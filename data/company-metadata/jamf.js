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
      key: 'jamf',
      name: 'Jamf',
      legalName: 'Jamf Holding Corp.',
      aliases: ['Jamf Holding'],
      ticker: 'JAMF',
      exchange: 'NASDAQ',
      listing: {
        status: 'acquired',
        date: '2026-01-30',
        acquirer: 'Francisco Partners',
        sourceUrl: 'https://www.businesswire.com/news/home/20260130192806/en',
      },
      sector: 'Information Technology',
      industry: 'Apple device management and endpoint security software',
      founded: '2002',
      headquarters: 'Minneapolis, Minnesota, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.jamf.com/',
      description:
        'Jamf provides software for managing and securing Apple devices in businesses, schools, and other organizations, including device management, identity and access, and endpoint security; it has been privately owned by Francisco Partners since 2026.',
      sourceUrls: [
        'https://www.jamf.com/',
        'https://www.businesswire.com/news/home/20260130192806/en',
        'https://www.nasdaq.com/press-release/francisco-partners-completes-acquisition-jamf-2026-01-30',
        'https://en.wikipedia.org/wiki/Jamf',
      ],
      i18n: {
        zh: {
          displayName: 'Jamf',
          sector: '信息技术',
          industry: 'Apple 设备管理与终端安全软件',
          headquarters: '美国明尼苏达州明尼阿波利斯',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Jamf 为企业、学校和其他机构提供 Apple 设备管理与安全软件，覆盖设备管理、身份与访问以及终端安全；自 2026 年起由 Francisco Partners 私有化持有。',
        },
      },
    }
  );
})(window);
