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
      key: 'confluent',
      name: 'Confluent',
      legalName: 'Confluent, Inc.',
      ticker: 'CFLT',
      exchange: 'NASDAQ',
      listing: {
        status: 'acquired',
        date: '2026-03-17',
        acquirer: 'IBM',
        sourceUrl:
          'https://newsroom.ibm.com/2026-03-17-ibm-completes-acquisition-of-confluent,-making-real-time-data-the-engine-of-enterprise-ai-and-agents',
      },
      sector: 'Information Technology',
      industry: 'Data streaming platform software built on Apache Kafka and Apache Flink',
      founded: '2014',
      headquarters: 'Mountain View, California, United States',
      fiscalYearEnd: 'December 31',
      website: 'https://www.confluent.io/',
      description:
        'Confluent provides a data streaming platform, built by the original creators of Apache Kafka, for moving and processing real-time data across cloud and on-premises systems; it has been part of IBM since 2026.',
      sourceUrls: [
        'https://www.confluent.io/',
        'https://newsroom.ibm.com/2026-03-17-ibm-completes-acquisition-of-confluent,-making-real-time-data-the-engine-of-enterprise-ai-and-agents',
        'https://confluent.io/press-release/ibm-completes-acquisition-of-confluent/',
        'https://finance.yahoo.com/news/ibm-completes-11bn-confluent-acquisition-101728540.html',
      ],
      i18n: {
        zh: {
          displayName: 'Confluent',
          sector: '信息技术',
          industry: '基于 Apache Kafka 和 Apache Flink 的数据流平台软件',
          headquarters: '美国加利福尼亚州山景城',
          fiscalYearEnd: '12 月 31 日',
          description:
            'Confluent 由 Apache Kafka 的原创者创立，提供数据流平台，用于在云端和本地系统之间传输和处理实时数据；自 2026 年起归属 IBM。',
        },
      },
    }
  );
})(window);
