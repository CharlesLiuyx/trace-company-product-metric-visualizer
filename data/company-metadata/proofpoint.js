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
      key: 'proofpoint',
      name: 'Proofpoint',
      legalName: 'Proofpoint, Inc.',
      ticker: 'PFPT',
      exchange: 'NASDAQ',
      sector: 'Information Technology',
      industry: 'Email security, data protection, and compliance cybersecurity software',
      founded: '2002',
      headquarters: 'Sunnyvale, California, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.proofpoint.com/',
      description:
        'Proofpoint provides people-centric cybersecurity and compliance software that protects organizations against email threats, data loss, and account compromise; it has been owned by Thoma Bravo since August 2021.',
      sourceUrls: [
        'https://www.proofpoint.com/',
        'https://www.proofpoint.com/us/newsroom/press-releases/thoma-bravo-completes-acquisition-proofpoint',
        'https://www.sec.gov/Archives/edgar/data/1212458/000119312521261338/d219408dex991.htm',
      ],
      listing: {
        status: 'acquired',
        date: '2021-08-31',
        acquirer: 'Thoma Bravo',
        sourceUrl: 'https://www.proofpoint.com/us/newsroom/press-releases/thoma-bravo-completes-acquisition-proofpoint',
      },
      i18n: {
        zh: {
          displayName: 'Proofpoint',
          sector: '信息技术',
          industry: '电子邮件安全、数据保护和合规网络安全软件',
          headquarters: '美国加利福尼亚州森尼韦尔',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Proofpoint 提供以人为中心的网络安全与合规软件，帮助组织防范电子邮件威胁、数据泄露和账户入侵；自 2021 年 8 月起由 Thoma Bravo 持有。',
        },
      },
    }
  );
})(window);
