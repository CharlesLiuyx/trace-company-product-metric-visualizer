/* Pure income-statement SSOT records. Financial data only — Sankey view
 * geometry stays in data/datasets/<dataset-key>.js. Format: data/schema.md. */
(function (global) {
  'use strict';

  const ssot = (global.INCOME_STATEMENT_SSOT = global.INCOME_STATEMENT_SSOT || {
    schemaVersion: 1,
    records: [],
  });

  ssot.records.push({
    key: 'nutanix-q1-fy26',
    company: 'Nutanix',
    period: 'Q1 FY26',
    periodNote: 'Ending Oct. 2025',
    currency: '$',
    unit: 'M',
    decimals: 0,
    sourceImage: 'input/processed/nutanix-q1-fy26.png',
    roundingTolerance: 1.5,
    revenue: {
      total: 671,
      notes: ['+13% Y/Y'],
      items: [
        { id: 'subscription', label: 'Subscription revenue', value: 637, notes: ['+14% Y/Y'] },
        { id: 'professional_services', label: 'Professional services and other revenue', value: 33, notes: ['+8% Y/Y'] },
      ],
    },
    costs: {
      costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 87 },
      operatingExpenses: {
        total: 534,
        items: [
          { id: 'sm', label: 'Sales and marketing', value: 285, notes: ['43% of revenue', '+0pp Y/Y'] },
          { id: 'rnd', label: 'Research and development', value: 187, notes: ['28% of revenue', '(1pp) Y/Y'] },
          { id: 'ga', label: 'General and administrative', value: 61, notes: ['9% of revenue', '+0pp Y/Y'] },
        ],
      },
      tax: { id: 'tax', label: 'Income tax expense', value: 3 },
    },
    otherIncome: {
      total: 16,
      items: [{ id: 'interest', label: 'Interest and other income, net', value: 16 }],
    },
    otherExpenses: { total: 0, items: [] },
    profit: {
      gross: { id: 'gross_profit', label: 'Gross profit', value: 583, notes: ['87% margin', '+1pp Y/Y'] },
      operating: { id: 'operating_profit', label: 'Operating profit', value: 49, notes: ['7% margin', '+3pp Y/Y'] },
      net: { id: 'net_profit', label: 'Net profit', value: 62, notes: ['9% margin', '+4pp Y/Y'] },
    },
    i18n: {
      zh: {
        period: '2026 财年第一季度',
        periodNote: '截至 2025 年 10 月',
        revenue: {
          notes: ['同比 +13%'],
          items: [
            { id: 'subscription', label: '订阅收入', notes: ['同比 +14%'] },
            { id: 'professional_services', label: '专业服务及其他收入', notes: ['同比 +8%'] },
          ],
        },
        costs: {
          costOfRevenue: { label: '收入成本' },
          operatingExpenses: {
            items: [
              { id: 'sm', label: '销售与营销', notes: ['占收入 43%', '同比 +0 个百分点'] },
              { id: 'rnd', label: '研发', notes: ['占收入 28%', '同比 (1 个百分点)'] },
              { id: 'ga', label: '一般及行政', notes: ['占收入 9%', '同比 +0 个百分点'] },
            ],
          },
          tax: { label: '所得税费用' },
        },
        otherIncome: { items: [{ id: 'interest', label: '利息及其他净收益' }] },
        profit: {
          gross: { label: '毛利润', notes: ['利润率 87%', '同比 +1 个百分点'] },
          operating: { label: '营业利润', notes: ['利润率 7%', '同比 +3 个百分点'] },
          net: { label: '净利润', notes: ['利润率 9%', '同比 +4 个百分点'] },
        },
      },
    },
  });

  ssot.records.push({
    key: 'nutanix-q3-fy26',
    company: 'Nutanix',
    period: 'Q3 FY26',
    periodNote: 'Ending Apr. 2026',
    currency: '$',
    unit: 'M',
    decimals: 0,
    sourceImage: 'input/processed/nutanix-q3-fy26.png',
    roundingTolerance: 1.5,
    revenue: {
      total: 703,
      notes: ['+10% Y/Y'],
      items: [
        { id: 'subscription', label: 'Subscription revenue', value: 665, notes: ['+9% Y/Y'] },
        { id: 'professional_services', label: 'Professional services and other revenue', value: 38, notes: ['+31% Y/Y'] },
      ],
    },
    costs: {
      costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 92 },
      operatingExpenses: {
        total: 540,
        items: [
          { id: 'sm', label: 'Sales and marketing', value: 284, notes: ['40% of revenue', '(0pp) Y/Y'] },
          { id: 'rnd', label: 'Research and development', value: 196, notes: ['28% of revenue', '(1pp) Y/Y'] },
          { id: 'ga', label: 'General and administrative', value: 61, notes: ['9% of revenue', '(1pp) Y/Y'] },
        ],
      },
      tax: { id: 'tax', label: 'Income tax expense', value: 9 },
    },
    otherIncome: {
      total: 11,
      items: [{ id: 'interest', label: 'Interest income', value: 11 }],
    },
    otherExpenses: { total: 0, items: [] },
    profit: {
      gross: { id: 'gross_profit', label: 'Gross profit', value: 611, notes: ['87% margin', '(0pp) Y/Y'] },
      operating: { id: 'operating_profit', label: 'Operating profit', value: 71, notes: ['10% margin', '+2pp Y/Y'] },
      net: { id: 'net_profit', label: 'Net profit', value: 72, notes: ['10% margin', '+0pp Y/Y'] },
    },
    i18n: {
      zh: {
        period: '2026 财年第三季度',
        periodNote: '截至 2026 年 4 月',
        revenue: { notes: ['同比 +10%'], items: [{ id: 'subscription', label: '订阅收入', notes: ['同比 +9%'] }, { id: 'professional_services', label: '专业服务及其他收入', notes: ['同比 +31%'] }] },
        costs: { costOfRevenue: { label: '收入成本' }, operatingExpenses: { items: [{ id: 'sm', label: '销售与营销', notes: ['占收入 40%', '同比 (0 个百分点)'] }, { id: 'rnd', label: '研发', notes: ['占收入 28%', '同比 (1 个百分点)'] }, { id: 'ga', label: '一般及行政', notes: ['占收入 9%', '同比 (1 个百分点)'] }] }, tax: { label: '所得税费用' } },
        otherIncome: { items: [{ id: 'interest', label: '利息收入' }] },
        profit: { gross: { label: '毛利润', notes: ['利润率 87%', '同比 (0 个百分点)'] }, operating: { label: '营业利润', notes: ['利润率 10%', '同比 +2 个百分点'] }, net: { label: '净利润', notes: ['利润率 10%', '同比 +0 个百分点'] } },
      },
    },
  });

  ssot.records.push({
    key: 'nutanix-q2-fy26',
    company: 'Nutanix',
    period: 'Q2 FY26',
    periodNote: 'Ending Jan. 2026',
    currency: '$',
    unit: 'M',
    decimals: 0,
    sourceImage: 'input/processed/nutanix-q2-fy26.png',
    roundingTolerance: 0.6,
    revenue: {
      total: 722.825,
      notes: ['+10% Y/Y'],
      items: [
        { id: 'subscription', label: 'Subscription revenue', value: 690.531, notes: ['+11% Y/Y'] },
        { id: 'professional_services', label: 'Professional services and other revenue', value: 32.294, notes: ['+15% Y/Y'] },
      ],
    },
    costs: {
      costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 91.273 },
      operatingExpenses: {
        total: 547.415,
        items: [
          { id: 'sm', label: 'Sales and marketing', value: 277.543, notes: ['38% of revenue', '(2pp) Y/Y'] },
          { id: 'rnd', label: 'Research and development', value: 202.259, notes: ['28% of revenue', '+0pp Y/Y'] },
          { id: 'ga', label: 'General and administrative', value: 67.613, notes: ['9% of revenue', '+0pp Y/Y'] },
        ],
      },
      // A benefit is represented as a negative tax cost, preserving the
      // reported operating-profit-to-net-profit arithmetic.
      tax: { id: 'tax', label: 'Income tax benefit', value: -5.517 },
    },
    otherIncome: {
      total: 13.368,
      items: [{ id: 'interest', label: 'Other income, net', value: 13.368 }],
    },
    otherExpenses: { total: 0, items: [] },
    profit: {
      gross: { id: 'gross_profit', label: 'Gross profit', value: 631.552, notes: ['87% margin', '+0pp Y/Y'] },
      operating: { id: 'operating_profit', label: 'Operating profit', value: 84.137, notes: ['12% margin', '+2pp Y/Y'] },
      net: { id: 'net_profit', label: 'Net profit', value: 103.022, notes: ['14% margin', '+6pp Y/Y'] },
    },
    i18n: {
      zh: {
        period: '2026 财年第二季度',
        periodNote: '截至 2026 年 1 月',
        revenue: {
          notes: ['同比 +10%'],
          items: [
            { id: 'subscription', label: '订阅收入', notes: ['同比 +11%'] },
            { id: 'professional_services', label: '专业服务及其他收入', notes: ['同比 +15%'] },
          ],
        },
        costs: {
          costOfRevenue: { label: '收入成本' },
          operatingExpenses: {
            items: [
              { id: 'sm', label: '销售与营销', notes: ['占收入 38%', '同比 (2 个百分点)'] },
              { id: 'rnd', label: '研发', notes: ['占收入 28%', '同比 +0 个百分点'] },
              { id: 'ga', label: '一般及行政', notes: ['占收入 9%', '同比 +0 个百分点'] },
            ],
          },
          tax: { label: '所得税收益' },
        },
        otherIncome: { items: [{ id: 'interest', label: '其他净收益' }] },
        profit: {
          gross: { label: '毛利润', notes: ['利润率 87%', '同比 +0 个百分点'] },
          operating: { label: '营业利润', notes: ['利润率 12%', '同比 +2 个百分点'] },
          net: { label: '净利润', notes: ['利润率 14%', '同比 +6 个百分点'] },
        },
      },
    },
  });
  ssot.records.push({
  "key": "nutanix-q4-fy26",
  "company": "Nutanix",
  "period": "Q4 FY26",
  "periodNote": "Ending July 2026",
  "currency": "$",
  "unit": "M",
  "decimals": 0,
  "sourceImage": "input/processed/nutanix-q4-fy26.png",
  "roundingTolerance": 0.1,
  "revenue": {
    "total": 757,
    "notes": [
      "+16% Y/Y"
    ],
    "items": [
      {
        "id": "subscription",
        "label": "Subscription",
        "value": 719,
        "notes": [
          "+17% Y/Y"
        ]
      },
      {
        "id": "professional_services",
        "label": "Professional services & Other",
        "value": 38,
        "notes": [
          "+2% Y/Y"
        ]
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 106,
      "notes": []
    },
    "operatingExpenses": {
      "total": 581,
      "items": [
        {
          "id": "sm",
          "label": "S&M",
          "value": 304,
          "notes": [
            "40% of revenue",
            "(3pp) Y/Y"
          ]
        },
        {
          "id": "rnd",
          "label": "R&D",
          "value": 205,
          "notes": [
            "27% of revenue",
            "(3pp) Y/Y"
          ]
        },
        {
          "id": "ga",
          "label": "G&A",
          "value": 72,
          "notes": [
            "10% of revenue",
            "(0pp) Y/Y"
          ]
        }
      ]
    },
    "tax": {
      "id": "tax",
      "label": "Tax benefit",
      "value": -1187,
      "notes": []
    }
  },
  "otherIncome": {
    "total": 13,
    "items": [
      {
        "id": "interest",
        "label": "Interest",
        "value": 13,
        "notes": []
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
      "value": 651,
      "notes": [
        "86% margin",
        "(1pp) Y/Y"
      ]
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 70,
      "notes": [
        "9% margin",
        "+4pp Y/Y"
      ]
    },
    "net": {
      "id": "net_profit",
      "label": "Net profit",
      "value": 1270,
      "notes": [
        "168% margin",
        "+162pp Y/Y"
      ]
    }
  },
  "i18n": {
    "zh": {
      "period": "2026 财年第四季度",
      "periodNote": "截至 2026 年 7 月",
      "revenue": {
        "notes": [
          "同比 +16%"
        ],
        "items": [
          {
            "id": "subscription",
            "label": "订阅收入",
            "notes": [
              "同比 +17%"
            ]
          },
          {
            "id": "professional_services",
            "label": "专业服务及其他收入",
            "notes": [
              "同比 +2%"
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
              "id": "sm",
              "label": "销售与营销",
              "notes": [
                "占收入 40%",
                "同比 (3 个百分点)"
              ]
            },
            {
              "id": "rnd",
              "label": "研发",
              "notes": [
                "占收入 27%",
                "同比 (3 个百分点)"
              ]
            },
            {
              "id": "ga",
              "label": "一般及行政",
              "notes": [
                "占收入 10%",
                "同比 (0 个百分点)"
              ]
            }
          ]
        },
        "tax": {
          "label": "所得税收益"
        }
      },
      "otherIncome": {
        "items": [
          {
            "id": "interest",
            "label": "利息收入"
          }
        ]
      },
      "profit": {
        "gross": {
          "label": "毛利润",
          "notes": [
            "利润率 86%",
            "同比 (1 个百分点)"
          ]
        },
        "operating": {
          "label": "营业利润",
          "notes": [
            "利润率 9%",
            "同比 +4 个百分点"
          ]
        },
        "net": {
          "label": "净利润",
          "notes": [
            "利润率 168%",
            "同比 +162 个百分点"
          ]
        }
      },
      "operatingMetrics": [
        {
          "id": "arr",
          "label": "年度经常性收入",
          "notes": [
            "同比 +16%"
          ]
        }
      ]
    }
  },
  "operatingMetrics": [
    {
      "id": "arr",
      "label": "ARR",
      "value": "2.54",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$2.54B",
      "basis": "unspecified",
      "quote": "ARR $2.54B +16% Y/Y",
      "notes": [
        "+16% Y/Y"
      ],
      "anchor": {
        "type": "image-box",
        "box": [
          202,
          1129,
          165,
          165
        ]
      }
    }
  ]
});
ssot.records.push({
  "key": "nutanix-q1-fy27",
  "company": "Nutanix",
  "period": "Q1 FY27",
  "periodNote": "Ending Oct. 2026",
  "currency": "$",
  "unit": "M",
  "decimals": 0,
  "sourceImage": "input/processed/nutanix-q1-fy27.png",
  "roundingTolerance": 1,
  "revenue": {
    "notes": [
      "+15% Y/Y"
    ],
    "items": [
      {
        "id": "subscription",
        "label": "Subscription",
        "value": 735,
        "notes": [
          "+15% Y/Y"
        ]
      },
      {
        "id": "professional_services",
        "label": "Professional services & Other",
        "value": 37,
        "notes": [
          "+13% Y/Y"
        ]
      }
    ],
    "total": 772
  },
  "costs": {
    "costOfRevenue": {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 96,
      "notes": []
    },
    "operatingExpenses": {
      "items": [
        {
          "id": "sm",
          "label": "S&M",
          "value": 278,
          "notes": [
            "36% of revenue",
            "(7pp) Y/Y"
          ]
        },
        {
          "id": "rnd",
          "label": "R&D",
          "value": 180,
          "notes": [
            "23% of revenue",
            "(5pp) Y/Y"
          ]
        },
        {
          "id": "ga",
          "label": "G&A",
          "value": 76,
          "notes": [
            "10% of revenue",
            "+1pp Y/Y"
          ]
        }
      ],
      "total": 533
    },
    "tax": {
      "id": "tax",
      "label": "Tax",
      "value": 18,
      "notes": []
    }
  },
  "otherIncome": {
    "items": [
      {
        "id": "interest",
        "label": "Interest",
        "value": 19,
        "notes": []
      }
    ],
    "total": 19
  },
  "profit": {
    "gross": {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 676,
      "notes": [
        "88% margin",
        "+1pp Y/Y"
      ]
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 143,
      "notes": [
        "18% margin",
        "+11pp Y/Y"
      ]
    },
    "net": {
      "id": "net_profit",
      "label": "Net profit",
      "value": 144,
      "notes": [
        "19% margin",
        "+9pp Y/Y"
      ]
    }
  },
  "otherExpenses": {
    "total": 0,
    "items": []
  },
  "operatingMetrics": [
    {
      "id": "arr",
      "label": "ARR",
      "value": "2.54",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$2.54B",
      "basis": "unspecified",
      "quote": "ARR $2.54B +16% Y/Y",
      "notes": [
        "+16% Y/Y"
      ],
      "anchor": {
        "type": "image-box",
        "box": [
          194,
          1169,
          164,
          164
        ]
      }
    }
  ],
  "i18n": {
    "zh": {
      "period": "2027 财年第一季度",
      "periodNote": "截至 2026 年 10 月",
      "revenue": {
        "notes": [
          "同比 +15%"
        ],
        "items": [
          {
            "id": "subscription",
            "label": "订阅",
            "notes": [
              "同比 +15%"
            ]
          },
          {
            "id": "professional_services",
            "label": "专业服务及其他",
            "notes": [
              "同比 +13%"
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "id": "cost_of_revenue",
          "label": "收入成本",
          "notes": []
        },
        "operatingExpenses": {
          "items": [
            {
              "id": "sm",
              "label": "销售与营销",
              "notes": [
                "占收入 36%",
                "同比 (7 个百分点)"
              ]
            },
            {
              "id": "rnd",
              "label": "研发",
              "notes": [
                "占收入 23%",
                "同比 (5 个百分点)"
              ]
            },
            {
              "id": "ga",
              "label": "一般及行政",
              "notes": [
                "占收入 10%",
                "同比 +1 个百分点"
              ]
            }
          ]
        },
        "tax": {
          "id": "tax",
          "label": "所得税",
          "notes": []
        }
      },
      "otherIncome": {
        "items": [
          {
            "id": "interest",
            "label": "利息",
            "notes": []
          }
        ]
      },
      "profit": {
        "gross": {
          "id": "gross_profit",
          "label": "毛利润",
          "notes": [
            "毛利率 88%",
            "同比 +1 个百分点"
          ]
        },
        "operating": {
          "id": "operating_profit",
          "label": "营业利润",
          "notes": [
            "营业利润率 18%",
            "同比 +11 个百分点"
          ]
        },
        "net": {
          "id": "net_profit",
          "label": "净利润",
          "notes": [
            "净利率 19%",
            "同比 +9 个百分点"
          ]
        }
      }
    }
  }
});
})(window);
