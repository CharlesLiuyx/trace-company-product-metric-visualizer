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
      key: 'jfrog',
      name: 'JFrog',
      legalName: 'JFrog Ltd.',
      ticker: 'FROG',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 8814000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry:
        'Software supply chain platform: artifact management, DevSecOps and MLOps',
      founded: '2008',
      headquarters: 'Sunnyvale, California, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://jfrog.com/',
      description:
        'JFrog provides a software supply chain platform, built around its Artifactory binary repository, for managing, securing and distributing software packages, containers and machine-learning models; it is co-headquartered in Sunnyvale, California and Netanya, Israel.',
      sourceUrls: [
        'https://jfrog.com/about/management/',
        'https://www.sec.gov/Archives/edgar/data/1800667/000119312526051382/frog-20251231.htm',
        'https://finviz.com/news/417784/jfrog-announces-third-quarter-2026-results',
      ],
      listing: {
        status: 'public',
        sourceUrl:
          'https://finviz.com/news/417784/jfrog-announces-third-quarter-2026-results',
      },
      i18n: {
        zh: {
          displayName: 'JFrog',
          sector: '信息技术',
          industry: '软件供应链平台：制品管理、DevSecOps 与 MLOps',
          headquarters: '美国加利福尼亚州森尼韦尔',
          fiscalYearEnd: '12 月 31 日',
          description:
            'JFrog 提供以 Artifactory 二进制制品库为核心的软件供应链平台，用于管理、保护和分发软件包、容器和机器学习模型；公司在美国加利福尼亚州森尼韦尔和以色列内坦亚设有双总部。',
        },
      },
    }
  );
})(window);
