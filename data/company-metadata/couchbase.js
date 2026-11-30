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
      key: 'couchbase',
      name: 'Couchbase',
      legalName: 'Couchbase, Inc.',
      ticker: 'BASE',
      exchange: 'NASDAQ',
      sector: 'Information Technology',
      industry: 'NoSQL cloud database platform software',
      founded: '2011',
      headquarters: 'Santa Clara, California, United States',
      fiscalYearEnd: 'January 31',
      website: 'https://www.couchbase.com/',
      description:
        'Couchbase provides a distributed NoSQL database platform, including the Capella database-as-a-service, for interactive, mobile, edge, and AI applications; it has been owned by Haveli Investments since September 2025.',
      sourceUrls: [
        'https://www.couchbase.com/',
        'https://www.couchbase.com/press-releases/haveli-investments-completes-acquisition-of-couchbase/',
        'https://www.sec.gov/Archives/edgar/data/1845022/000114036125035929/ef20055964_ex99-1.htm',
        'https://sec.gov/Archives/edgar/data/1845022/000184502224000051/base-20240131x10k.pdf',
      ],
      listing: {
        status: 'acquired',
        date: '2025-09-24',
        acquirer: 'Haveli Investments',
        sourceUrl: 'https://www.couchbase.com/press-releases/haveli-investments-completes-acquisition-of-couchbase/',
      },
      i18n: {
        zh: {
          displayName: 'Couchbase',
          sector: '信息技术',
          industry: 'NoSQL 云数据库平台软件',
          headquarters: '美国加利福尼亚州圣克拉拉',
          fiscalYearEnd: '1 月 31 日',
          description:
            'Couchbase 提供分布式 NoSQL 数据库平台（包括数据库即服务 Capella），面向交互式、移动、边缘和 AI 应用；自 2025 年 9 月起由 Haveli Investments 持有。',
        },
      },
    }
  );
})(window);
