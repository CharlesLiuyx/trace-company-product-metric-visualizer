/* Pure income-statement SSOT records. Financial data only — Sankey view
 * geometry stays in data/datasets/<dataset-key>.js. Format: data/schema.md. */
(function (global) {
  'use strict';

  const ssot = (global.INCOME_STATEMENT_SSOT = global.INCOME_STATEMENT_SSOT || {
    schemaVersion: 1,
    records: [],
  });

  ssot.records.push(
    {
      key: 'affirm-q1-fy26',
      company: 'Affirm',
      period: 'Q1 FY26',
      periodNote: 'Ending Sept. 2025',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/affirm-q1-fy26.png',
      roundingTolerance: 2,
      notes: [
        'The infographic reports $933M of revenue while displayed operating profit and operating expenses sum to $934M because of published rounding.',
        'The source flows revenue directly to operating profit and operating expenses; it does not show a separate gross-profit stage.',
      ],
      revenue: {
        total: 933,
        notes: ['+34% Y/Y'],
        items: [
          {
            id: 'total_network_revenue',
            label: 'Total network revenue',
            value: 320,
            notes: ['+38% Y/Y'],
            children: [
              { id: 'merchant_network_revenue', label: 'Merchant network revenue', value: 251, notes: ['+36% Y/Y'] },
              { id: 'card_network_revenue', label: 'Card network revenue', value: 69, notes: ['+46% Y/Y'] },
            ],
          },
          { id: 'interest_income', label: 'Interest income', value: 454, notes: ['+20% Y/Y'] },
          { id: 'gain_on_sale_of_loans', label: 'Gain on sale of loans', value: 119, notes: ['+87% Y/Y'] },
          { id: 'servicing_income', label: 'Servicing income', value: 40, notes: ['+53% Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: {
          label: 'Cost of revenue not separately shown',
          value: 0,
          notes: ['The source flows revenue directly to operating profit and operating expenses.'],
        },
        operatingExpenses: {
          total: 870,
          items: [
            { id: 'loss_on_loan_purchase_commitment', label: 'Loss on loan purchase commitment', value: 72 },
            { id: 'provision_for_credit_losses', label: 'Provision for credit losses', value: 163 },
            { id: 'funding_costs', label: 'Funding costs', value: 110 },
            { id: 'processing_servicing', label: 'Processing & Servicing', value: 134 },
            { id: 'technology_data_analytics', label: 'Technology & data analytics', value: 168 },
            { id: 'sales_marketing', label: 'S&M', value: 78 },
            { id: 'general_administrative', label: 'G&A', value: 145 },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 2 },
      },
      otherIncome: {
        total: 19,
        items: [{ id: 'other_income', label: 'Other', value: 19 }],
      },
      otherExpenses: {
        total: 0,
        items: [],
      },
      profit: {
        gross: {
          label: 'Gross profit not separately shown',
          value: 933,
          notes: ['No separate gross-profit stage appears in the source infographic.'],
        },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 64, notes: ['7% margin', '+26pp Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 81, notes: ['9% margin', '+23pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2026 财年第一季度',
          periodNote: '截至 2025 年 9 月',
          revenue: {
            notes: ['同比 +34%'],
            items: [
              {
                id: 'total_network_revenue',
                label: '网络总收入',
                notes: ['同比 +38%'],
                children: [
                  { id: 'merchant_network_revenue', label: '商户网络收入', notes: ['同比 +36%'] },
                  { id: 'card_network_revenue', label: '卡网络收入', notes: ['同比 +46%'] },
                ],
              },
              { id: 'interest_income', label: '利息收入', notes: ['同比 +20%'] },
              { id: 'gain_on_sale_of_loans', label: '贷款出售收益', notes: ['同比 +87%'] },
              { id: 'servicing_income', label: '服务收入', notes: ['同比 +53%'] },
            ],
          },
          costs: {
            costOfRevenue: {
              label: '未单列收入成本',
              notes: ['源图将收入直接分流至营业利润和运营费用。'],
            },
            operatingExpenses: {
              items: [
                { id: 'loss_on_loan_purchase_commitment', label: '贷款购买承诺损失' },
                { id: 'provision_for_credit_losses', label: '信贷损失准备' },
                { id: 'funding_costs', label: '融资成本' },
                { id: 'processing_servicing', label: '处理与服务' },
                { id: 'technology_data_analytics', label: '技术与数据分析' },
                { id: 'sales_marketing', label: '销售与营销' },
                { id: 'general_administrative', label: '一般及行政' },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: {
            items: [{ id: 'other_income', label: '其他' }],
          },
          profit: {
            gross: { label: '未单列毛利润', notes: ['源图未显示单独的毛利润阶段。'] },
            operating: { label: '营业利润', notes: ['利润率 7%', '同比 +26 个百分点'] },
            net: { label: '净利润', notes: ['利润率 9%', '同比 +23 个百分点'] },
          },
        },
      },
    },
    {
      key: 'affirm-q3-fy26',
      company: 'Affirm',
      period: 'Q3 FY26',
      periodNote: 'Ending Mar. 2026',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/affirm-q3-fy26.png',
      roundingTolerance: 2,
      notes: [
        'The infographic rounds total operating expenses to $950M while its seven displayed components sum to $951M.',
        'The source flows revenue directly to operating profit and operating expenses; it does not show a separate gross-profit stage.',
      ],
      revenue: {
        total: 1038,
        notes: ['+33% Y/Y'],
        items: [
          {
            id: 'total_network_revenue',
            label: 'Total network revenue',
            value: 334,
            notes: ['+23% Y/Y'],
            children: [
              { id: 'merchant_network_revenue', label: 'Merchant network revenue', value: 268, notes: ['+25% Y/Y'] },
              { id: 'card_network_revenue', label: 'Card network revenue', value: 66, notes: ['+13% Y/Y'] },
            ],
          },
          { id: 'interest_income', label: 'Interest income', value: 532, notes: ['+32% Y/Y'] },
          { id: 'gain_on_sale_of_loans', label: 'Gain on sale of loans', value: 127, notes: ['+68% Y/Y'] },
          { id: 'servicing_income', label: 'Servicing income', value: 45, notes: ['+39% Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: {
          label: 'Cost of revenue not separately shown',
          value: 0,
          notes: ['The source flows revenue directly to operating profit and operating expenses.'],
        },
        operatingExpenses: {
          total: 950,
          items: [
            { id: 'loss_on_loan_purchase_commitment', label: 'Loss on loan purchase commitment', value: 68 },
            { id: 'provision_for_credit_losses', label: 'Provision for credit losses', value: 197 },
            { id: 'funding_costs', label: 'Funding costs', value: 114 },
            { id: 'processing_servicing', label: 'Processing & Servicing', value: 162 },
            { id: 'technology_data_analytics', label: 'Technology & data analytics', value: 192 },
            { id: 'sales_marketing', label: 'S&M', value: 73 },
            { id: 'general_administrative', label: 'G&A', value: 145 },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 4 },
      },
      otherIncome: {
        total: 19,
        items: [{ id: 'other_income', label: 'Other', value: 19 }],
      },
      otherExpenses: {
        total: 0,
        items: [],
      },
      profit: {
        gross: {
          label: 'Gross profit not separately shown',
          value: 1038,
          notes: ['No separate gross-profit stage appears in the source infographic.'],
        },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 88, notes: ['9% margin', '+10pp Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 103, notes: ['10% margin', '+10pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2026 财年第三季度',
          periodNote: '截至 2026 年 3 月',
          revenue: {
            notes: ['同比 +33%'],
            items: [
              {
                id: 'total_network_revenue',
                label: '网络总收入',
                notes: ['同比 +23%'],
                children: [
                  { id: 'merchant_network_revenue', label: '商户网络收入', notes: ['同比 +25%'] },
                  { id: 'card_network_revenue', label: '卡网络收入', notes: ['同比 +13%'] },
                ],
              },
              { id: 'interest_income', label: '利息收入', notes: ['同比 +32%'] },
              { id: 'gain_on_sale_of_loans', label: '贷款出售收益', notes: ['同比 +68%'] },
              { id: 'servicing_income', label: '服务收入', notes: ['同比 +39%'] },
            ],
          },
          costs: {
            costOfRevenue: {
              label: '未单列收入成本',
              notes: ['源图将收入直接分流至营业利润和运营费用。'],
            },
            operatingExpenses: {
              items: [
                { id: 'loss_on_loan_purchase_commitment', label: '贷款购买承诺损失' },
                { id: 'provision_for_credit_losses', label: '信贷损失准备' },
                { id: 'funding_costs', label: '融资成本' },
                { id: 'processing_servicing', label: '处理与服务' },
                { id: 'technology_data_analytics', label: '技术与数据分析' },
                { id: 'sales_marketing', label: '销售与营销' },
                { id: 'general_administrative', label: '一般及行政' },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: {
            items: [{ id: 'other_income', label: '其他' }],
          },
          profit: {
            gross: { label: '未单列毛利润', notes: ['源图未显示单独的毛利润阶段。'] },
            operating: { label: '营业利润', notes: ['利润率 9%', '同比 +10 个百分点'] },
            net: { label: '净利润', notes: ['利润率 10%', '同比 +10 个百分点'] },
          },
        },
      },
    },
    {
      key: 'affirm-q2-fy26',
      company: 'Affirm',
      period: 'Q2 FY26',
      periodNote: 'Ending Dec. 2025',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/affirm-q2-fy26.png',
      roundingTolerance: 2,
      notes: [
        'The infographic rounds total operating expenses to $1,005M while its seven displayed components sum to $1,006M.',
        'The source flows revenue directly to operating profit and operating expenses; it does not show a separate gross-profit stage.',
      ],
      revenue: {
        total: 1123,
        notes: ['+30% Y/Y'],
        items: [
          {
            id: 'total_network_revenue',
            label: 'Total network revenue',
            value: 401,
            notes: ['+32% Y/Y'],
            children: [
              { id: 'merchant_network_revenue', label: 'Merchant network revenue', value: 328, notes: ['+34% Y/Y'] },
              { id: 'card_network_revenue', label: 'Card network revenue', value: 73, notes: ['+26% Y/Y'] },
            ],
          },
          { id: 'interest_income', label: 'Interest income', value: 494, notes: ['+21% Y/Y'] },
          { id: 'gain_on_sale_of_loans', label: 'Gain on sale of loans', value: 185, notes: ['+48% Y/Y'] },
          { id: 'servicing_income', label: 'Servicing income', value: 43, notes: ['+49% Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: {
          label: 'Cost of revenue not separately shown',
          value: 0,
          notes: ['The source flows revenue directly to operating profit and operating expenses.'],
        },
        operatingExpenses: {
          total: 1005,
          items: [
            { id: 'loss_on_loan_purchase_commitment', label: 'Loss on loan purchase commitment', value: 96 },
            { id: 'provision_for_credit_losses', label: 'Provision for credit losses', value: 214 },
            { id: 'funding_costs', label: 'Funding costs', value: 112 },
            { id: 'processing_servicing', label: 'Processing & Servicing', value: 159 },
            { id: 'technology_data_analytics', label: 'Technology & data analytics', value: 185 },
            { id: 'sales_marketing', label: 'S&M', value: 99 },
            { id: 'general_administrative', label: 'G&A', value: 141 },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 4 },
      },
      otherIncome: {
        total: 16,
        items: [{ id: 'other_income', label: 'Other', value: 16 }],
      },
      otherExpenses: {
        total: 0,
        items: [],
      },
      profit: {
        gross: {
          label: 'Gross profit not separately shown',
          value: 1123,
          notes: ['No separate gross-profit stage appears in the source infographic.'],
        },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 118, notes: ['10% margin', '+11pp Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 130, notes: ['12% margin', '+2pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2026 财年第二季度',
          periodNote: '截至 2025 年 12 月',
          revenue: {
            notes: ['同比 +30%'],
            items: [
              {
                id: 'total_network_revenue',
                label: '网络总收入',
                notes: ['同比 +32%'],
                children: [
                  { id: 'merchant_network_revenue', label: '商户网络收入', notes: ['同比 +34%'] },
                  { id: 'card_network_revenue', label: '卡网络收入', notes: ['同比 +26%'] },
                ],
              },
              { id: 'interest_income', label: '利息收入', notes: ['同比 +21%'] },
              { id: 'gain_on_sale_of_loans', label: '贷款出售收益', notes: ['同比 +48%'] },
              { id: 'servicing_income', label: '服务收入', notes: ['同比 +49%'] },
            ],
          },
          costs: {
            costOfRevenue: {
              label: '未单列收入成本',
              notes: ['源图将收入直接分流至营业利润和运营费用。'],
            },
            operatingExpenses: {
              items: [
                { id: 'loss_on_loan_purchase_commitment', label: '贷款购买承诺损失' },
                { id: 'provision_for_credit_losses', label: '信贷损失准备' },
                { id: 'funding_costs', label: '融资成本' },
                { id: 'processing_servicing', label: '处理与服务' },
                { id: 'technology_data_analytics', label: '技术与数据分析' },
                { id: 'sales_marketing', label: '销售与营销' },
                { id: 'general_administrative', label: '一般及行政' },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: {
            items: [{ id: 'other_income', label: '其他' }],
          },
          profit: {
            gross: { label: '未单列毛利润', notes: ['源图未显示单独的毛利润阶段。'] },
            operating: { label: '营业利润', notes: ['利润率 10%', '同比 +11 个百分点'] },
            net: { label: '净利润', notes: ['利润率 12%', '同比 +2 个百分点'] },
          },
        },
      },
    }
  );
})(window);

window.INCOME_STATEMENT_SSOT.records.push({
  "key": "affirm-q4-fy26",
  "company": "Affirm",
  "period": "Q4 FY26",
  "periodNote": "Ending June 2026",
  "currency": "$",
  "unit": "M",
  "decimals": 0,
  "sourceImage": "input/processed/affirm-q4-fy26.png",
  "roundingTolerance": 2,
  "notes": [
    "Source rounding: network components sum to $387M versus $388M shown; operating expense components sum to $1,019M; operating profit plus tax benefit and Other sum to $1,617M versus $1,616M net profit shown.",
    "The source flows revenue directly to operating profit and operating expenses; it does not show a separate gross-profit stage."
  ],
  "revenue": {
    "total": 1166,
    "notes": [
      "+33% Y/Y"
    ],
    "items": [
      {
        "id": "total_network_revenue",
        "label": "Total network revenue",
        "value": 388,
        "notes": [
          "+26% Y/Y"
        ],
        "children": [
          {
            "id": "merchant_network_revenue",
            "label": "Merchant network revenue",
            "value": 302,
            "notes": [
              "+26% Y/Y"
            ]
          },
          {
            "id": "card_network_revenue",
            "label": "Card network revenue",
            "value": 85,
            "notes": [
              "+27% Y/Y"
            ]
          }
        ]
      },
      {
        "id": "interest_income",
        "label": "Interest income",
        "value": 567,
        "notes": [
          "+35% Y/Y"
        ]
      },
      {
        "id": "gain_on_sale_of_loans",
        "label": "Gain on sale of loans",
        "value": 165,
        "notes": [
          "+41% Y/Y"
        ]
      },
      {
        "id": "servicing_income",
        "label": "Servicing income",
        "value": 46,
        "notes": [
          "+36% Y/Y"
        ]
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "label": "Cost of revenue not separately shown",
      "value": 0,
      "notes": [
        "The source flows revenue directly to operating profit and operating expenses."
      ]
    },
    "operatingExpenses": {
      "total": 1019,
      "items": [
        {
          "id": "loss_on_loan_purchase_commitment",
          "label": "Loss on loan purchase commitment",
          "value": 76
        },
        {
          "id": "provision_for_credit_losses",
          "label": "Provision for credit losses",
          "value": 223
        },
        {
          "id": "funding_costs",
          "label": "Funding costs",
          "value": 119
        },
        {
          "id": "processing_servicing",
          "label": "Processing & Servicing",
          "value": 159
        },
        {
          "id": "technology_data_analytics",
          "label": "Technology & data analytics",
          "value": 203
        },
        {
          "id": "sales_marketing",
          "label": "S&M",
          "value": 92
        },
        {
          "id": "general_administrative",
          "label": "G&A",
          "value": 147
        }
      ]
    },
    "tax": {
      "label": "Tax expense not shown separately",
      "value": 0
    }
  },
  "otherIncome": {
    "total": 1470,
    "items": [
      {
        "id": "tax_benefit",
        "label": "Tax benefit",
        "value": 1448
      },
      {
        "id": "other_income",
        "label": "Other",
        "value": 22
      }
    ]
  },
  "otherExpenses": {
    "total": 0,
    "items": []
  },
  "profit": {
    "gross": {
      "label": "Gross profit not separately shown",
      "value": 1166,
      "notes": [
        "No separate gross-profit stage appears in the source infographic."
      ]
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 147,
      "notes": [
        "13% margin",
        "+6pp Y/Y"
      ]
    },
    "net": {
      "id": "net_profit",
      "label": "Net profit",
      "value": 1616,
      "notes": [
        "139% margin",
        "+131pp Y/Y"
      ]
    }
  },
  "i18n": {
    "zh": {
      "period": "2026 财年第四季度",
      "periodNote": "截至 2026 年 6 月",
      "revenue": {
        "notes": [
          "同比 +33%"
        ],
        "items": [
          {
            "id": "total_network_revenue",
            "label": "网络总收入",
            "notes": [
              "同比 +26%"
            ],
            "children": [
              {
                "id": "merchant_network_revenue",
                "label": "商户网络收入",
                "notes": [
                  "同比 +26%"
                ]
              },
              {
                "id": "card_network_revenue",
                "label": "卡网络收入",
                "notes": [
                  "同比 +27%"
                ]
              }
            ]
          },
          {
            "id": "interest_income",
            "label": "利息收入",
            "notes": [
              "同比 +35%"
            ]
          },
          {
            "id": "gain_on_sale_of_loans",
            "label": "贷款出售收益",
            "notes": [
              "同比 +41%"
            ]
          },
          {
            "id": "servicing_income",
            "label": "服务收入",
            "notes": [
              "同比 +36%"
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "label": "未单列收入成本",
          "notes": [
            "源图将收入直接分流至营业利润和运营费用。"
          ]
        },
        "operatingExpenses": {
          "items": [
            {
              "id": "loss_on_loan_purchase_commitment",
              "label": "贷款购买承诺损失"
            },
            {
              "id": "provision_for_credit_losses",
              "label": "信贷损失准备"
            },
            {
              "id": "funding_costs",
              "label": "融资成本"
            },
            {
              "id": "processing_servicing",
              "label": "处理与服务"
            },
            {
              "id": "technology_data_analytics",
              "label": "技术与数据分析"
            },
            {
              "id": "sales_marketing",
              "label": "销售与营销"
            },
            {
              "id": "general_administrative",
              "label": "一般及行政"
            }
          ]
        },
        "tax": {
          "label": "未单列税费"
        }
      },
      "otherIncome": {
        "items": [
          {
            "id": "tax_benefit",
            "label": "税收收益"
          },
          {
            "id": "other_income",
            "label": "其他"
          }
        ]
      },
      "profit": {
        "gross": {
          "label": "未单列毛利润",
          "notes": [
            "源图未显示单独的毛利润阶段。"
          ]
        },
        "operating": {
          "label": "营业利润",
          "notes": [
            "利润率 13%",
            "同比 +6 个百分点"
          ]
        },
        "net": {
          "label": "净利润",
          "notes": [
            "利润率 139%",
            "同比 +131 个百分点"
          ]
        }
      },
      "operatingMetrics": [
        {
          "id": "gmv",
          "label": "GMV",
          "notes": [
            "同比 +36%"
          ]
        },
        {
          "id": "d2c_gmv",
          "label": "D2C GMV",
          "notes": [
            "同比 +49%"
          ]
        },
        {
          "id": "active_consumers",
          "label": "活跃消费者",
          "notes": [
            "同比 +21%"
          ]
        },
        {
          "id": "active_merchants",
          "label": "活跃商户",
          "notes": [
            "同比 +51%"
          ]
        }
      ]
    }
  },
  "operatingMetrics": [
    {
      "id": "gmv",
      "label": "GMV",
      "value": "14.1",
      "unit": "B",
      "currency": "USD",
      "literal": "$14.1B",
      "comparison": "eq",
      "basis": "unspecified",
      "notes": [
        "+36% Y/Y"
      ],
      "quote": "GMV\n$14.1B\n+36% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          102,
          821,
          147,
          160
        ]
      }
    },
    {
      "id": "d2c_gmv",
      "label": "D2C GMV",
      "value": "4.7",
      "unit": "B",
      "currency": "USD",
      "literal": "$4.7B",
      "comparison": "eq",
      "basis": "unspecified",
      "notes": [
        "+49% Y/Y"
      ],
      "quote": "D2C GMV\n$4.7B\n+49% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          255,
          821,
          240,
          160
        ]
      }
    },
    {
      "id": "active_consumers",
      "label": "Active consumers",
      "value": "27800000",
      "unit": "count",
      "currency": null,
      "literal": "27.8M",
      "comparison": "eq",
      "basis": "unspecified",
      "notes": [
        "+21% Y/Y"
      ],
      "quote": "Active consumers\n27.8M\n+21% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          103,
          990,
          391,
          159
        ]
      }
    },
    {
      "id": "active_merchants",
      "label": "Active merchants",
      "value": "571000",
      "unit": "count",
      "currency": null,
      "literal": "571K",
      "comparison": "eq",
      "basis": "unspecified",
      "notes": [
        "+51% Y/Y"
      ],
      "quote": "Active merchants\n571K\n+51% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          103,
          1159,
          391,
          159
        ]
      }
    }
  ]
});

window.INCOME_STATEMENT_SSOT.records.push({
  "key": "affirm-q1-fy27",
  "company": "Affirm",
  "period": "Q1 FY27",
  "periodNote": "Ending Sep. 2026",
  "currency": "$",
  "unit": "M",
  "decimals": 0,
  "sourceImage": "input/processed/affirm-q1-fy27.png",
  "roundingTolerance": 1,
  "notes": [
    "Source rounding: revenue components sum to $1,261M versus $1,262M shown. Operating expense components sum to $1,076M versus $1,075M shown."
  ],
  "revenue": {
    "total": 1262,
    "notes": [
      "+35% Y/Y"
    ],
    "items": [
      {
        "id": "total_network_revenue",
        "label": "Total network",
        "value": 393,
        "notes": [
          "+23% Y/Y"
        ],
        "children": [
          {
            "id": "merchant_network_revenue",
            "label": "Merchant network",
            "value": 297,
            "notes": [
              "+18% Y/Y"
            ]
          },
          {
            "id": "card_network_revenue",
            "label": "Card network",
            "value": 96,
            "notes": [
              "+39% Y/Y"
            ]
          }
        ]
      },
      {
        "id": "interest_income",
        "label": "Interest income",
        "value": 658,
        "notes": [
          "+45% Y/Y"
        ]
      },
      {
        "id": "gain_on_sale_of_loans",
        "label": "Gain on sale of loans",
        "value": 162,
        "notes": [
          "+36% Y/Y"
        ]
      },
      {
        "id": "servicing_income",
        "label": "Servicing income",
        "value": 48,
        "notes": [
          "+22% Y/Y"
        ]
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "label": "Cost of revenue not separately shown",
      "value": 0
    },
    "operatingExpenses": {
      "total": 1075,
      "items": [
        {
          "id": "loss_on_loan_purchase_commitment",
          "label": "Loss on loan purchase commitment",
          "value": 83
        },
        {
          "id": "provision_for_credit_losses",
          "label": "Provision for credit loss",
          "value": 259
        },
        {
          "id": "funding_costs",
          "label": "Funding costs",
          "value": 134
        },
        {
          "id": "processing_servicing",
          "label": "Processing & Servicing",
          "value": 169
        },
        {
          "id": "technology_data_analytics",
          "label": "Technology & data analytics",
          "value": 203
        },
        {
          "id": "sales_marketing",
          "label": "S&M",
          "value": 87
        },
        {
          "id": "general_administrative",
          "label": "G&A",
          "value": 141
        }
      ]
    },
    "tax": {
      "id": "tax",
      "label": "Tax",
      "value": 41
    }
  },
  "otherIncome": {
    "total": 18,
    "items": [
      {
        "id": "other_income",
        "label": "Other",
        "value": 18
      }
    ]
  },
  "profit": {
    "gross": {
      "label": "Gross profit not separately shown",
      "value": 1262
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 187,
      "notes": [
        "15% margin",
        "+8pp Y/Y"
      ]
    },
    "net": {
      "id": "net_profit",
      "label": "Net profit",
      "value": 164,
      "notes": [
        "13% margin",
        "+4pp Y/Y"
      ]
    }
  },
  "operatingMetrics": [
    {
      "id": "gmv",
      "label": "GMV",
      "value": "14.4",
      "unit": "B",
      "currency": "USD",
      "literal": "$14.4B",
      "comparison": "eq",
      "basis": "unspecified",
      "notes": [
        "+34% Y/Y"
      ],
      "quote": "GMV\n$14.4B\n+34% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          102,
          820,
          147,
          160
        ]
      }
    },
    {
      "id": "d2c_gmv",
      "label": "D2C GMV",
      "value": "5.1",
      "unit": "B",
      "currency": "USD",
      "literal": "$5.1B",
      "comparison": "eq",
      "basis": "unspecified",
      "notes": [
        "+55% Y/Y"
      ],
      "quote": "D2C GMV\n$5.1B\n+55% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          255,
          820,
          241,
          160
        ]
      }
    },
    {
      "id": "active_consumers",
      "label": "Active consumers",
      "value": "28700000",
      "unit": "count",
      "currency": null,
      "literal": "28.7M",
      "comparison": "eq",
      "basis": "unspecified",
      "notes": [
        "+19% Y/Y"
      ],
      "quote": "Active consumers\n28.7M\n+19% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          103,
          990,
          392,
          160
        ]
      }
    },
    {
      "id": "active_merchants",
      "label": "Active merchants",
      "value": "621000",
      "unit": "count",
      "currency": null,
      "literal": "621K",
      "comparison": "eq",
      "basis": "unspecified",
      "notes": [
        "+48% Y/Y"
      ],
      "quote": "Active merchants\n621K\n+48% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          103,
          1159,
          392,
          160
        ]
      }
    }
  ],
  "i18n": {
    "zh": {
      "period": "2027 财年第一季度",
      "periodNote": "截至 2026 年 9 月",
      "notes": [
        "原图的收入与运营费用分项合计和总额各有舍入差。"
      ],
      "revenue": {
        "notes": [
          "同比 +35%"
        ],
        "items": [
          {
            "id": "total_network_revenue",
            "label": "网络总收入",
            "notes": [
              "同比 +23%"
            ],
            "children": [
              {
                "id": "merchant_network_revenue",
                "label": "商户网络",
                "notes": [
                  "同比 +18%"
                ]
              },
              {
                "id": "card_network_revenue",
                "label": "卡网络",
                "notes": [
                  "同比 +39%"
                ]
              }
            ]
          },
          {
            "id": "interest_income",
            "label": "利息收入",
            "notes": [
              "同比 +45%"
            ]
          },
          {
            "id": "gain_on_sale_of_loans",
            "label": "贷款出售收益",
            "notes": [
              "同比 +36%"
            ]
          },
          {
            "id": "servicing_income",
            "label": "服务收入",
            "notes": [
              "同比 +22%"
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "label": "未单列收入成本"
        },
        "operatingExpenses": {
          "items": [
            {
              "id": "loss_on_loan_purchase_commitment",
              "label": "贷款购买承诺损失"
            },
            {
              "id": "provision_for_credit_losses",
              "label": "信贷损失准备"
            },
            {
              "id": "funding_costs",
              "label": "融资成本"
            },
            {
              "id": "processing_servicing",
              "label": "处理与服务"
            },
            {
              "id": "technology_data_analytics",
              "label": "技术与数据分析"
            },
            {
              "id": "sales_marketing",
              "label": "销售与营销"
            },
            {
              "id": "general_administrative",
              "label": "一般及行政"
            }
          ]
        },
        "tax": {
          "id": "tax",
          "label": "所得税"
        }
      },
      "otherIncome": {
        "items": [
          {
            "id": "other_income",
            "label": "其他"
          }
        ]
      },
      "profit": {
        "gross": {
          "label": "未单列毛利润"
        },
        "operating": {
          "id": "operating_profit",
          "label": "营业利润",
          "notes": [
            "利润率 15%",
            "同比 +8 个百分点"
          ]
        },
        "net": {
          "id": "net_profit",
          "label": "净利润",
          "notes": [
            "利润率 13%",
            "同比 +4 个百分点"
          ]
        }
      },
      "operatingMetrics": [
        {
          "id": "gmv",
          "label": "GMV",
          "notes": [
            "同比 +34%"
          ]
        },
        {
          "id": "d2c_gmv",
          "label": "D2C GMV",
          "notes": [
            "同比 +55%"
          ]
        },
        {
          "id": "active_consumers",
          "label": "活跃消费者",
          "notes": [
            "同比 +19%"
          ]
        },
        {
          "id": "active_merchants",
          "label": "活跃商户",
          "notes": [
            "同比 +48%"
          ]
        }
      ]
    }
  }
});
