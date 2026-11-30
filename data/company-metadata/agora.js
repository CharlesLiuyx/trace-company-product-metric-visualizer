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
      key: 'agora',
      name: 'Agora',
      legalName: 'Agora, Inc.',
      ticker: 'API',
      exchange: 'NASDAQ',
      sector: 'Information Technology',
      industry:
        'Real-time engagement platform-as-a-service: voice, video, live streaming and messaging APIs',
      founded: '2014',
      headquarters: 'Santa Clara, California, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.agora.io/',
      description:
        'Agora provides a real-time engagement platform-as-a-service whose APIs and SDKs let developers add voice and video calling, interactive live streaming and messaging to their apps; it serves international customers under the Agora brand and the China market under the Shengwang brand.',
      sourceUrls: [
        'https://www.agora.io/',
        'https://investor.agora.io/news-releases/news-release-details/agora-inc-reports-fourth-quarter-and-fiscal-year-2025-financial',
        'https://www.sec.gov/Archives/edgar/data/1802883/000095017024047234/api-20231231.htm',
        'https://www.agora.io/en/blog/celebrating-agoras-first-ipo-anniversary/',
      ],
      listing: {
        status: 'public',
        sourceUrl:
          'https://investor.agora.io/news-releases/news-release-details/agora-inc-reports-fourth-quarter-and-fiscal-year-2025-financial',
      },
      i18n: {
        zh: {
          displayName: '声网 Agora',
          sector: '信息技术',
          industry: '实时互动平台即服务（语音、视频、互动直播和消息 API）',
          headquarters: '美国加利福尼亚州圣克拉拉',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Agora 提供实时互动平台即服务，开发者可通过其 API 和 SDK 在应用中加入语音视频通话、互动直播和消息功能；公司以 Agora 品牌服务海外客户，以声网品牌服务中国市场。',
        },
      },
    }
  );
})(window);
