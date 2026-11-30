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
      key: 'hashicorp',
      name: 'HashiCorp',
      legalName: 'HashiCorp, Inc.',
      ticker: 'HCP',
      exchange: 'NASDAQ',
      sector: 'Information Technology',
      industry: 'Cloud infrastructure automation and security lifecycle management software',
      founded: '2012',
      headquarters: 'San Francisco, California, United States',
      fiscalYearEnd: 'January 31',
      website: 'https://www.hashicorp.com/',
      description:
        'HashiCorp develops infrastructure and security lifecycle management software, including Terraform for infrastructure provisioning and Vault for secrets management; it has operated as a division of IBM Software since February 2025.',
      sourceUrls: [
        'https://www.hashicorp.com/',
        'https://newsroom.ibm.com/2025-02-27-ibm-completes-acquisition-of-hashicorp,-creates-comprehensive,-end-to-end-hybrid-cloud-platform',
        'https://techcrunch.com/?p=2972557',
      ],
      listing: {
        status: 'acquired',
        date: '2025-02-27',
        acquirer: 'IBM',
        sourceUrl: 'https://newsroom.ibm.com/2025-02-27-ibm-completes-acquisition-of-hashicorp,-creates-comprehensive,-end-to-end-hybrid-cloud-platform',
      },
      i18n: {
        zh: {
          displayName: 'HashiCorp',
          sector: '信息技术',
          industry: '云基础设施自动化和安全生命周期管理软件',
          headquarters: '美国加利福尼亚州旧金山',
          fiscalYearEnd: '1 月 31 日',
          description:
            'HashiCorp 开发基础设施和安全生命周期管理软件，包括用于基础设施编排的 Terraform 和用于密钥管理的 Vault；自 2025 年 2 月起作为 IBM Software 的一个部门运营。',
        },
      },
    }
  );
})(window);
