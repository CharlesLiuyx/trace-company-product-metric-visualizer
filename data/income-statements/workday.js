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
      key: 'workday-q3-fy26',
      company: 'Workday',
      period: 'Q3 FY26',
      periodNote: 'Ending Oct. 2025',
      currency: '$',
      unit: 'B',
      decimals: 3,
      sourceImage: 'input/processed/workday-q3-fy26.png',
      roundingTolerance: 0.015,
      revenue: {
        total: 2.432,
        notes: ['+13% Y/Y'],
        items: [
          { id: 'subscription', label: 'Subscription', value: 2.244, notes: ['+15% Y/Y', '82% gross margin'] },
          { id: 'professional_services', label: 'Professional services', value: 0.188, notes: ['(6%) Y/Y', '(4%) gross margin'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 0.591 },
        operatingExpenses: {
          total: 1.582,
          items: [
            { id: 'sm', label: 'S&M', value: 0.677, notes: ['28% of revenue', '(1pp) Y/Y'] },
            { id: 'product_development', label: 'Product development', value: 0.666, notes: ['27% of revenue', '(3pp) Y/Y'] },
            { id: 'ga', label: 'G&A', value: 0.234, notes: ['10% of revenue', '+0pp Y/Y'] },
            { id: 'restructuring', label: 'Restructuring', value: 0.005 },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 0.086 },
      },
      otherIncome: {
        total: 0.079,
        items: [{ id: 'other', label: 'Other', value: 0.079, valueText: '$79M' }],
      },
      otherExpenses: { total: 0, items: [] },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 1.841, notes: ['76% margin', '+0pp Y/Y'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 0.259, notes: ['11% margin', '+3pp Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 0.252, notes: ['10% margin', '+1pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2026 财年第三季度',
          periodNote: '截至 2025 年 10 月',
          revenue: {
            notes: ['同比 +13%'],
            items: [
              { id: 'subscription', label: '订阅', notes: ['同比 +15%', '毛利率 82%'] },
              { id: 'professional_services', label: '专业服务', notes: ['同比 (6%)', '毛利率 (4%)'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { id: 'sm', label: 'S&M 费用', notes: ['占收入 28%', '同比 (1 个百分点)'] },
                { id: 'product_development', label: '产品开发', notes: ['占收入 27%', '同比 (3 个百分点)'] },
                { id: 'ga', label: 'G&A 费用', notes: ['占收入 10%', '同比 +0 个百分点'] },
                { id: 'restructuring', label: '重组' },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: { items: [{ id: 'other', label: '其他' }] },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 76%', '同比 +0 个百分点'] },
            operating: { label: '营业利润', notes: ['利润率 11%', '同比 +3 个百分点'] },
            net: { label: '净利润', notes: ['利润率 10%', '同比 +1 个百分点'] },
          },
        },
      },
    },
    {
      key: 'workday-q4-fy26',
      company: 'Workday',
      period: 'Q4 FY26',
      periodNote: 'Ending Jan. 2026',
      currency: '$',
      unit: 'B',
      decimals: 1,
      sourceImage: 'input/processed/workday-q4-fy26.png',
      roundingTolerance: 0.015,
      revenue: {
        total: 2.532,
        notes: ['+15% Y/Y'],
        items: [
          { id: 'subscription', label: 'Subscription', value: 2.360, notes: ['+16% Y/Y', '82% gross margin'] },
          { id: 'professional_services', label: 'Professional services', value: 0.172, notes: ['+1% Y/Y', '(13%) gross margin'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 0.611 },
        operatingExpenses: {
          total: 1.747,
          items: [
            { id: 'product_development', label: 'Product development', value: 0.691, notes: ['27% of revenue', '(3pp) Y/Y'] },
            { id: 'sm', label: 'S&M', value: 0.675, notes: ['27% of revenue', '(2pp) Y/Y'] },
            { id: 'ga', label: 'G&A', value: 0.251, notes: ['10% of revenue', '+0pp Y/Y'] },
            { id: 'restructuring', label: 'Restructuring', value: 0.130, notes: ['5% of revenue', '+2pp Y/Y'] },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 0.119 },
      },
      otherIncome: {
        total: 0.090,
        items: [{ id: 'other', label: 'Other', value: 0.090, valueText: '$90M' }],
      },
      otherExpenses: { total: 0, items: [] },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 1.921, notes: ['76% margin', '+0pp Y/Y'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 0.174, notes: ['7% margin', '+3pp Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 0.145, notes: ['6% margin', '+1pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2026 财年第四季度',
          periodNote: '截至 2026 年 1 月',
          revenue: {
            notes: ['同比 +15%'],
            items: [
              { id: 'subscription', label: '订阅', notes: ['同比 +16%', '毛利率 82%'] },
              { id: 'professional_services', label: '专业服务', notes: ['同比 +1%', '毛利率 (13%)'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { id: 'product_development', label: '产品开发', notes: ['占收入 27%', '同比 (3 个百分点)'] },
                { id: 'sm', label: 'S&M 费用', notes: ['占收入 27%', '同比 (2 个百分点)'] },
                { id: 'ga', label: 'G&A 费用', notes: ['占收入 10%', '同比 +0 个百分点'] },
                { id: 'restructuring', label: '重组', notes: ['占收入 5%', '同比 +2 个百分点'] },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: { items: [{ id: 'other', label: '其他' }] },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 76%', '同比 +0 个百分点'] },
            operating: { label: '营业利润', notes: ['利润率 7%', '同比 +3 个百分点'] },
            net: { label: '净利润', notes: ['利润率 6%', '同比 +1 个百分点'] },
          },
        },
      },
    },
    {
      key: 'workday-q1-fy27',
      company: 'Workday',
      period: 'Q1 FY27',
      periodNote: 'Ending Apr. 2026',
      currency: '$',
      unit: 'B',
      decimals: 1,
      sourceImage: 'input/processed/workday-q1-fy27.png',
      roundingTolerance: 0.15,
      revenue: {
        total: 2.5,
        notes: ['+13% Y/Y'],
        items: [
          { id: 'subscription', label: 'Subscription', value: 2.4, notes: ['+14% Y/Y', '82% gross margin'] },
          { id: 'professional_services', label: 'Professional services', value: 0.2, notes: ['+4% Y/Y', '(2%) gross margin'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 0.6 },
        operatingExpenses: {
          total: 1.6,
          items: [
            { id: 'product_development', label: 'Product development', value: 0.7, notes: ['28% of revenue', '(2pp) Y/Y'] },
            { id: 'sm', label: 'S&M', value: 0.7, notes: ['27% of revenue', '(1pp) Y/Y'] },
            { id: 'ga', label: 'G&A', value: 0.2, notes: ['8% of revenue', '(1pp) Y/Y'] },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 0.1 },
      },
      otherIncome: {
        total: 0.017,
        items: [{ id: 'other', label: 'Other', value: 0.017, valueText: '$17M' }],
      },
      otherExpenses: {
        total: 0,
        items: [],
      },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 1.9, notes: ['76% margin', '+0pp Y/Y'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 0.3, notes: ['13% margin', '+12pp Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 0.2, notes: ['9% margin', '+6pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2027 财年第一季度',
          periodNote: '截至 2026 年 4 月',
          revenue: {
            notes: ['同比 +13%'],
            items: [
              { id: 'subscription', label: '订阅', notes: ['同比 +14%', '毛利率 82%'] },
              { id: 'professional_services', label: '专业服务', notes: ['同比 +4%', '毛利率 (2%)'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { id: 'product_development', label: '产品开发', notes: ['占收入 28%', '同比 (2 个百分点)'] },
                { id: 'sm', label: 'S&M 费用', notes: ['占收入 27%', '同比 (1 个百分点)'] },
                { id: 'ga', label: 'G&A 费用', notes: ['占收入 8%', '同比 (1 个百分点)'] },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: {
            items: [{ id: 'other', label: '其他' }],
          },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 76%', '同比 +0 个百分点'] },
            operating: { label: '营业利润', notes: ['利润率 13%', '同比 +12 个百分点'] },
            net: { label: '净利润', notes: ['利润率 9%', '同比 +6 个百分点'] },
          },
        },
      },
    }
  );
})(window);

(function(global){ global.INCOME_STATEMENT_SSOT.records.push({
  "key": "workday-q2-fy27",
  "company": "Workday",
  "period": "Q2 FY27",
  "periodNote": "Ending July. 2026",
  "currency": "$",
  "unit": "B",
  "decimals": 3,
  "sourceImage": "input/processed/workday-q2-fy27.png",
  "roundingTolerance": 0.15,
  "revenue": {
    "total": 2.6,
    "notes": [
      "+13% Y/Y"
    ],
    "items": [
      {
        "id": "subscription",
        "label": "Subscription",
        "value": 2.5,
        "notes": [
          "+14% Y/Y",
          "82% gross margin"
        ]
      },
      {
        "id": "professional_services",
        "label": "Professional services",
        "value": 0.2,
        "notes": [
          "(1%) Y/Y",
          "(21%) gross margin"
        ]
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 0.7
    },
    "operatingExpenses": {
      "total": 1.7,
      "items": [
        {
          "id": "product_development",
          "label": "Product development",
          "value": 0.7,
          "notes": [
            "27% of revenue",
            "(1pp) Y/Y"
          ]
        },
        {
          "id": "sm",
          "label": "S&M",
          "value": 0.7,
          "notes": [
            "28% of revenue",
            "+0pp Y/Y"
          ]
        },
        {
          "id": "ga",
          "label": "G&A",
          "value": 0.2,
          "notes": [
            "9% of revenue",
            "(0pp) Y/Y"
          ]
        }
      ]
    },
    "tax": {
      "id": "tax",
      "label": "Tax",
      "value": 0
    }
  },
  "otherIncome": {
    "total": 0.314,
    "items": [
      {
        "id": "tax_benefit",
        "label": "Tax benefit",
        "value": 0.3
      },
      {
        "id": "other",
        "label": "Other",
        "value": 0.014,
        "valueText": "$14M"
      }
    ]
  },
  "otherExpenses": {
    "total": 0,
    "items": []
  },
  "profit": {
    "gross": {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 2,
      "notes": [
        "75% margin",
        "+0pp Y/Y"
      ]
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 0.3,
      "notes": [
        "12% margin",
        "+1pp Y/Y"
      ]
    },
    "net": {
      "id": "net_profit",
      "label": "Net profit",
      "value": 0.6,
      "notes": [
        "24% margin",
        "+14pp Y/Y"
      ]
    }
  },
  "i18n": {
    "zh": {
      "period": "2027 财年第二季度",
      "periodNote": "截至 2026 年 7 月",
      "revenue": {
        "notes": [
          "同比 +13%"
        ],
        "items": [
          {
            "id": "subscription",
            "label": "订阅",
            "notes": [
              "同比 +14%",
              "毛利率 82%"
            ]
          },
          {
            "id": "professional_services",
            "label": "专业服务",
            "notes": [
              "同比 (1%)",
              "毛利率 (21%)"
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "label": "收入成本"
        },
        "operatingExpenses": {
          "items": [
            {
              "id": "product_development",
              "label": "产品开发",
              "notes": [
                "占收入 27%",
                "同比 (1 个百分点)"
              ]
            },
            {
              "id": "sm",
              "label": "销售及营销",
              "notes": [
                "占收入 28%",
                "同比 +0 个百分点"
              ]
            },
            {
              "id": "ga",
              "label": "一般及行政",
              "notes": [
                "占收入 9%",
                "同比 (0 个百分点)"
              ]
            }
          ]
        },
        "tax": {
          "label": "税费"
        }
      },
      "otherIncome": {
        "items": [
          {
            "id": "tax_benefit",
            "label": "税收收益"
          },
          {
            "id": "other",
            "label": "其他"
          }
        ]
      },
      "profit": {
        "gross": {
          "label": "毛利润",
          "notes": [
            "利润率 75%",
            "同比 +0 个百分点"
          ]
        },
        "operating": {
          "label": "营业利润",
          "notes": [
            "利润率 12%",
            "同比 +1 个百分点"
          ]
        },
        "net": {
          "label": "净利润",
          "notes": [
            "利润率 24%",
            "同比 +14 个百分点"
          ]
        }
      }
    }
  }
}); global.INCOME_STATEMENT_SSOT.records.push({
  "key": "workday-q3-fy27",
  "company": "Workday",
  "period": "Q3 FY27",
  "periodNote": "Ending Oct. 2026",
  "currency": "$",
  "unit": "B",
  "decimals": 3,
  "sourceImage": "input/processed/workday-q3-fy27.png",
  "roundingTolerance": 0.001,
  "revenue": {
    "notes": [
      "+11% Y/Y"
    ],
    "items": [
      {
        "id": "subscription",
        "label": "Subscription",
        "value": 2.532,
        "valueText": "$2.5B",
        "notes": [
          "+13% Y/Y",
          "82% gross margin"
        ]
      },
      {
        "id": "professional_services",
        "label": "Professional services",
        "value": 0.173,
        "valueText": "$0.2B",
        "notes": [
          "(8%) Y/Y",
          "(12%) gross margin"
        ]
      }
    ],
    "total": 2.705
  },
  "costs": {
    "costOfRevenue": {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 0.644,
      "valueText": "($0.6B)"
    },
    "operatingExpenses": {
      "items": [
        {
          "id": "sm",
          "label": "S&M",
          "value": 0.737,
          "valueText": "($0.7B)",
          "notes": [
            "27% of revenue",
            "(1pp) Y/Y"
          ]
        },
        {
          "id": "product_development",
          "label": "Product development",
          "value": 0.714,
          "valueText": "($0.7B)",
          "notes": [
            "26% of revenue",
            "(1pp) Y/Y"
          ]
        },
        {
          "id": "ga",
          "label": "G&A",
          "value": 0.23,
          "valueText": "($0.2B)",
          "notes": [
            "9% of revenue",
            "(1pp) Y/Y"
          ]
        },
        {
          "id": "restructuring",
          "label": "Restructuring",
          "value": 0.051,
          "valueText": "($0.1B)",
          "notes": [
            "2% of revenue"
          ]
        }
      ],
      "total": 1.732
    }
  },
  "otherIncome": {
    "items": [
      {
        "id": "tax_benefit",
        "label": "Tax benefit",
        "value": 0.093,
        "valueText": "$0.1B"
      }
    ],
    "total": 0.093
  },
  "profit": {
    "gross": {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 2.061,
      "valueText": "$2.1B",
      "notes": [
        "76% margin",
        "+0pp Y/Y"
      ]
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 0.329,
      "valueText": "$0.3B",
      "notes": [
        "12% margin",
        "+2pp Y/Y"
      ]
    },
    "net": {
      "id": "net_profit",
      "label": "Net profit",
      "value": 0.422,
      "valueText": "$0.4B",
      "notes": [
        "16% margin",
        "+5pp Y/Y"
      ]
    }
  },
  "otherExpenses": {
    "total": 0,
    "items": []
  },
  "operatingMetrics": [
    {
      "id": "subscription_backlog",
      "label": "Subscription Backlog",
      "value": "28",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$28B",
      "basis": "unspecified",
      "notes": [
        "+6% Y/Y"
      ],
      "quote": "Subscription Backlog\n$28B\n+6% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          38,
          1178,
          435,
          168
        ]
      }
    },
    {
      "id": "gross_revenue_retention",
      "label": "Gross Revenue Retention",
      "value": "97",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "97%",
      "basis": "unspecified",
      "notes": [],
      "quote": "Gross Revenue Retention\n97%",
      "anchor": {
        "type": "image-box",
        "box": [
          482,
          1178,
          319,
          168
        ]
      }
    }
  ],
  "i18n": {
    "zh": {
      "periodNote": "截至 2026 年 10 月",
      "revenue": {
        "notes": [
          "同比 +11%"
        ],
        "items": [
          {
            "id": "subscription",
            "label": "订阅",
            "notes": [
              "同比 +13%",
              "毛利率 82%"
            ]
          },
          {
            "id": "professional_services",
            "label": "专业服务",
            "notes": [
              "同比 (8%)",
              "毛利率 (12%)"
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "id": "cost_of_revenue",
          "label": "营收成本"
        },
        "operatingExpenses": {
          "items": [
            {
              "id": "sm",
              "label": "销售与营销",
              "notes": [
                "占收入 27%",
                "同比 (1 个百分点)"
              ]
            },
            {
              "id": "product_development",
              "label": "产品开发",
              "notes": [
                "占收入 26%",
                "同比 (1 个百分点)"
              ]
            },
            {
              "id": "ga",
              "label": "管理费用",
              "notes": [
                "占收入 9%",
                "同比 (1 个百分点)"
              ]
            },
            {
              "id": "restructuring",
              "label": "重组费用",
              "notes": [
                "占收入 2%"
              ]
            }
          ]
        }
      },
      "otherIncome": {
        "items": [
          {
            "id": "tax_benefit",
            "label": "税收收益"
          }
        ]
      },
      "profit": {
        "gross": {
          "id": "gross_profit",
          "label": "毛利润",
          "notes": [
            "利润率 76%",
            "同比 +0 个百分点"
          ]
        },
        "operating": {
          "id": "operating_profit",
          "label": "营业利润",
          "notes": [
            "利润率 12%",
            "同比 +2 个百分点"
          ]
        },
        "net": {
          "id": "net_profit",
          "label": "净利润",
          "notes": [
            "利润率 16%",
            "同比 +5 个百分点"
          ]
        }
      },
      "operatingMetrics": [
        {
          "id": "subscription_backlog",
          "label": "订阅积压金额",
          "notes": [
            "同比 +6%"
          ]
        },
        {
          "id": "gross_revenue_retention",
          "label": "总收入留存率"
        }
      ]
    }
  }
}); })(window);
