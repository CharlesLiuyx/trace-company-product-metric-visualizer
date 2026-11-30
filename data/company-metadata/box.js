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
      key: 'box',
      name: 'Box',
      legalName: 'Box, Inc.',
      ticker: 'BOX',
      exchange: 'NYSE',
      marketCap: {
        valueUsd: 3498000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry:
        'Cloud content management, intelligent content management, and AI document workflow software',
      founded: '2005',
      headquarters: 'Redwood City, California, United States',
      fiscalYearEnd: 'January 31',
      website: 'https://www.box.com/',
      description:
        'Box provides a cloud content management platform that lets organizations store, share, secure, and collaborate on files and apply AI and workflow automation to their content.',
      sourceUrls: [
        'https://www.box.com/',
        'https://www.boxinvestorrelations.com/',
        'https://en.wikipedia.org/wiki/Box,_Inc.',
      ],
      listing: {
        status: 'public',
        sourceUrl: 'https://www.boxinvestorrelations.com/',
      },
      i18n: {
        zh: {
          displayName: 'Box',
          sector: '信息技术',
          industry: '云内容管理、智能内容管理和 AI 文档工作流软件',
          headquarters: '美国加利福尼亚州红木城',
          fiscalYearEnd: '1 月 31 日',
          description: 'Box 提供云内容管理平台，帮助组织存储、共享、保护文件并围绕文件协作，同时对内容应用 AI 和工作流自动化。',
        },
      },
    }
  );
})(window);
