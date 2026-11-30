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
      key: 'ringcentral',
      name: 'RingCentral',
      legalName: 'RingCentral, Inc.',
      ticker: 'RNG',
      exchange: 'NYSE',
      marketCap: {
        valueUsd: 3511000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry:
        'Cloud business communications: phone, video, contact center and AI communication software',
      founded: '1999',
      headquarters: 'Belmont, California, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.ringcentral.com/',
      description:
        'RingCentral provides cloud-based business communications software, including business phone, messaging, video meetings, contact center and AI-powered communication tools.',
      sourceUrls: [
        'https://www.ringcentral.com/whyringcentral/company/pressreleases/ringcentral-announces-third-quarter-2026-financial-results.html',
        'https://www.sec.gov/Archives/edgar/data/0001384905/000138490526000058/rng-20260930x8kxex991.htm',
        'https://en.wikipedia.org/wiki/RingCentral',
      ],
      listing: {
        status: 'public',
        sourceUrl:
          'https://www.ringcentral.com/whyringcentral/company/pressreleases/ringcentral-announces-third-quarter-2026-financial-results.html',
      },
      i18n: {
        zh: {
          displayName: 'RingCentral',
          sector: '信息技术',
          industry: '云端企业通信：电话、视频、联络中心与 AI 通信软件',
          headquarters: '美国加利福尼亚州贝尔蒙特',
          fiscalYearEnd: '12 月 31 日',
          description:
            'RingCentral 提供云端企业通信软件，包括企业电话、消息、视频会议、联络中心和 AI 驱动的通信工具。',
        },
      },
    }
  );
})(window);
