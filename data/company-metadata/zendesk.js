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
      key: 'zendesk',
      name: 'Zendesk',
      legalName: 'Zendesk, Inc.',
      ticker: 'ZEN',
      exchange: 'NYSE',
      listing: {
        status: 'acquired',
        date: '2022-11-22',
        acquirer: 'Hellman & Friedman and Permira',
        sourceUrl:
          'https://www.zendesk.com/newsroom/press-releases/consortium-led-by-hellman-friedman-and-permira-completes-acquisition-of-zendesk',
      },
      sector: 'Information Technology',
      industry: 'Customer service and employee service software',
      founded: '2007',
      headquarters: 'San Francisco, California, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.zendesk.com/',
      description:
        'Zendesk provides customer service software, including ticketing, messaging, voice, help centers, AI agents, and workforce management, and extends the same tools to internal employee service; it has been privately owned by a consortium led by Hellman & Friedman and Permira since 2022.',
      sourceUrls: [
        'https://www.zendesk.com/',
        'https://www.zendesk.com/newsroom/press-releases/consortium-led-by-hellman-friedman-and-permira-completes-acquisition-of-zendesk',
        'https://www.permira.com/news-and-insights/news/consortium-led-by-hellman-friedman-and-permira-completes-acquisition-of-zendesk',
        'https://www.sec.gov/Archives/edgar/data/1463172/000114036122033819/brhc10041988_ex99-1.htm',
      ],
      i18n: {
        zh: {
          displayName: 'Zendesk',
          sector: '信息技术',
          industry: '客户服务与员工服务软件',
          headquarters: '美国加利福尼亚州旧金山',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Zendesk 提供客户服务软件，覆盖工单、消息、语音、帮助中心、AI 代理和人员管理，并将同一套工具延伸到企业内部员工服务；自 2022 年起由 Hellman & Friedman 和 Permira 牵头的财团私有化持有。',
        },
      },
    }
  );
})(window);
