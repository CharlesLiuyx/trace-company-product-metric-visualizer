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
      key: 'kaltura',
      name: 'Kaltura',
      legalName: 'Kaltura, Inc.',
      ticker: 'KLTR',
      exchange: 'NASDAQ',
      marketCap: {
        valueUsd: 229000000,
        asOf: '2026-05-29',
        source: 'Clouded Judgement',
        sourceUrl: 'https://cloudedjudgement.substack.com/',
      },
      sector: 'Information Technology',
      industry: 'Cloud video platform, virtual events, and AI video experience software',
      founded: '2006',
      headquarters: 'New York, New York, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://corp.kaltura.com/',
      description:
        'Kaltura provides a cloud video platform and applications for enterprise video, virtual events, online learning, and media and telecom TV services, including AI agents and avatars for video experiences.',
      sourceUrls: [
        'https://corp.kaltura.com/',
        'https://investors.kaltura.com/',
        'https://www.sec.gov/Archives/edgar/data/0001432133/000162828026072135/kaltura-q3x2026earningsrel.htm',
      ],
      listing: {
        status: 'public',
        sourceUrl: 'https://investors.kaltura.com/',
      },
      i18n: {
        zh: {
          displayName: 'Kaltura',
          sector: '信息技术',
          industry: '云视频平台、虚拟活动和 AI 视频体验软件',
          headquarters: '美国纽约州纽约',
          fiscalYearEnd: '12 月 31 日',
          description: 'Kaltura 提供云视频平台及应用，覆盖企业视频、虚拟活动、在线学习以及媒体和电信电视服务，并为视频体验提供 AI 代理和虚拟形象。',
        },
      },
    }
  );
})(window);
