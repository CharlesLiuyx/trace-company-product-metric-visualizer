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
      key: 'splunk',
      name: 'Splunk',
      legalName: 'Splunk Inc.',
      ticker: 'SPLK',
      exchange: 'NASDAQ',
      sector: 'Information Technology',
      industry: 'Security, observability and machine-data analytics software',
      founded: '2003',
      headquarters: 'San Francisco, California, United States',
      fiscalYearEnd: 'January 31',
      website: 'https://www.splunk.com/',
      description:
        'Splunk provides software for searching, monitoring and analyzing machine-generated data, used for security information and event management, observability and IT operations; it has been part of Cisco since 2024.',
      sourceUrls: [
        'https://www.splunk.com/',
        'https://investor.cisco.com/news/news-details/2024/Cisco-Completes-Acquisition-of-Splunk/default.aspx',
        'https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2024/m03/cisco-completes-acquisition-of-splunk.html',
      ],
      listing: {
        status: 'acquired',
        date: '2024-03-18',
        acquirer: 'Cisco',
        sourceUrl:
          'https://investor.cisco.com/news/news-details/2024/Cisco-Completes-Acquisition-of-Splunk/default.aspx',
      },
      i18n: {
        zh: {
          displayName: 'Splunk',
          sector: '信息技术',
          industry: '安全、可观测性与机器数据分析软件',
          headquarters: '美国加利福尼亚州旧金山',
          fiscalYearEnd: '1 月 31 日',
          description:
            'Splunk 提供搜索、监控和分析机器生成数据的软件，用于安全信息与事件管理、可观测性和 IT 运维；公司自 2024 年起成为思科（Cisco）旗下业务。',
        },
      },
    }
  );
})(window);
