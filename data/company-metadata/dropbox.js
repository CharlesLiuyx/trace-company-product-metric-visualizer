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
      key: 'dropbox',
      name: 'Dropbox',
      legalName: 'Dropbox, Inc.',
      ticker: 'DBX',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 6110000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      listing: {
        status: 'public',
        sourceUrl: 'https://investors.dropbox.com/',
      },
      sector: 'Information Technology',
      industry: 'Cloud file storage, file sharing, e-signature, and content collaboration software',
      founded: '2007',
      headquarters: 'San Francisco, California, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.dropbox.com/',
      description:
        'Dropbox provides cloud storage and content collaboration software for individuals and businesses, including file sync and sharing, AI-powered search, document workflows, and e-signature through Dropbox Sign.',
      sourceUrls: [
        'https://www.dropbox.com/',
        'https://investors.dropbox.com/',
        'https://investors.dropbox.com/static-files/21fb91a5-d1ec-462b-84c8-5b9142d86d54',
      ],
      i18n: {
        zh: {
          displayName: 'Dropbox',
          sector: '信息技术',
          industry: '云文件存储、文件共享、电子签名和内容协作软件',
          headquarters: '美国加利福尼亚州旧金山',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Dropbox 为个人和企业提供云存储与内容协作软件，包括文件同步与共享、AI 搜索、文档工作流，以及通过 Dropbox Sign 提供的电子签名。',
        },
      },
    }
  );
})(window);
