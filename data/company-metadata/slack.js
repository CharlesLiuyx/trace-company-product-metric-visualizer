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
      key: 'slack',
      name: 'Slack',
      legalName: 'Slack Technologies, Inc.',
      aliases: [
        'Slack Technologies',
      ],
      ticker: 'WORK',
      exchange: 'NYSE',
      sector: 'Information Technology',
      industry: 'Workplace messaging and collaboration software',
      founded: '2009',
      headquarters: 'San Francisco, California, United States',
      fiscalYearEnd: 'January 31',
      website: 'https://slack.com/',
      description:
        'Slack provides a channel-based messaging and collaboration platform that connects people, tools, and workflows at work; it has been owned by Salesforce since July 2021.',
      sourceUrls: [
        'https://slack.com/',
        'https://investor.salesforce.com/news/news-details/2021/Salesforce-Completes-Acquisition-of-Slack/default.aspx',
        'https://www.salesforce.com/news/press-releases/2021/07/21/salesforce-slack-deal-close/',
      ],
      listing: {
        status: 'acquired',
        date: '2021-07-21',
        acquirer: 'Salesforce',
        sourceUrl: 'https://investor.salesforce.com/news/news-details/2021/Salesforce-Completes-Acquisition-of-Slack/default.aspx',
      },
      i18n: {
        zh: {
          displayName: 'Slack',
          sector: '信息技术',
          industry: '办公消息和协作软件',
          headquarters: '美国加利福尼亚州旧金山',
          fiscalYearEnd: '1 月 31 日',
          description: 'Slack 提供以频道为核心的消息与协作平台，将工作中的人员、工具和工作流连接起来；自 2021 年 7 月起归 Salesforce 所有。',
        },
      },
    }
  );
})(window);
