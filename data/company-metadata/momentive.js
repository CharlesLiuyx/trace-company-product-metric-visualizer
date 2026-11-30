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
      key: 'momentive',
      name: 'Momentive',
      aliases: ['SurveyMonkey', 'SVMK'],
      legalName: 'Momentive Global Inc.',
      ticker: 'MNTV',
      exchange: 'NASDAQ',
      sector: 'Information Technology',
      industry: 'Online survey, feedback and market research software',
      founded: '1999',
      headquarters: 'San Mateo, California, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.surveymonkey.com/',
      description:
        'Momentive, the company behind SurveyMonkey, provides online survey, feedback and market research software; known as SVMK Inc. until its 2021 rename, it was taken private in 2023 by a consortium led by Symphony Technology Group and now operates under the SurveyMonkey name.',
      sourceUrls: [
        'https://www.surveymonkey.com/newsroom/stg-completes-acquisition-of-momentive-global/',
        'https://www.sec.gov/Archives/edgar/data/0001739936/000114036123027469/ny20009286x2_ex99-1.htm',
        'https://en.wikipedia.org/wiki/SurveyMonkey',
      ],
      listing: {
        status: 'acquired',
        date: '2023-05-31',
        acquirer: 'Symphony Technology Group (STG)-led consortium',
        sourceUrl:
          'https://www.surveymonkey.com/newsroom/stg-completes-acquisition-of-momentive-global/',
      },
      i18n: {
        zh: {
          displayName: 'Momentive（SurveyMonkey）',
          sector: '信息技术',
          industry: '在线问卷、反馈与市场调研软件',
          headquarters: '美国加利福尼亚州圣马特奥',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Momentive 是 SurveyMonkey 的母公司，提供在线问卷、反馈和市场调研软件；公司在 2021 年更名前称为 SVMK Inc.，2023 年被 Symphony Technology Group 牵头的财团私有化，目前以 SurveyMonkey 名称运营。',
        },
      },
    }
  );
})(window);
