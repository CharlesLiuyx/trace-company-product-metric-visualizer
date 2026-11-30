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
      key: 'ping-identity',
      name: 'Ping Identity',
      legalName: 'Ping Identity Holding Corp.',
      ticker: 'PING',
      exchange: 'NYSE',
      listing: {
        status: 'acquired',
        date: '2022-10-18',
        acquirer: 'Thoma Bravo',
        sourceUrl:
          'https://press.pingidentity.com/2022-10-18-Thoma-Bravo-Completes-Acquisition-of-Ping-Identity',
      },
      sector: 'Information Technology',
      industry: 'Identity and access management software',
      founded: '2002',
      headquarters: 'Denver, Colorado, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.pingidentity.com/',
      description:
        'Ping Identity provides identity and access management software for enterprises, including single sign-on, multi-factor authentication, identity governance, and customer identity; it is privately owned by Thoma Bravo, which combined ForgeRock into it in 2023.',
      sourceUrls: [
        'https://www.pingidentity.com/',
        'https://press.pingidentity.com/2022-10-18-Thoma-Bravo-Completes-Acquisition-of-Ping-Identity',
        'https://www.sec.gov/Archives/edgar/data/1679826/000110465922109533/tm2228280d2_ex99-1.htm',
        'https://www.thomabravo.com/press-releases/thoma-bravo-completes-acquisition-of-forgerock-combines-forgerock-into-ping-identity',
        'https://en.wikipedia.org/wiki/Ping_Identity',
      ],
      i18n: {
        zh: {
          displayName: 'Ping Identity',
          sector: '信息技术',
          industry: '身份与访问管理软件',
          headquarters: '美国科罗拉多州丹佛',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Ping Identity 为企业提供身份与访问管理软件，覆盖单点登录、多因素认证、身份治理和客户身份管理；公司由 Thoma Bravo 私有化持有，后者于 2023 年将 ForgeRock 并入 Ping Identity。',
        },
      },
    }
  );
})(window);
