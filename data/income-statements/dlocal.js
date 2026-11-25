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
      key: 'dlocal-q3-fy25',
      company: 'dLocal',
      period: 'Q3 FY25',
      periodNote: 'Ending Sep. 2025',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/dlocal-q3-fy25.png',
      roundingTolerance: 1.5,
      revenue: {
        total: 283,
        notes: ['+52% Y/Y'],
        items: [
          { id: 'latam', label: 'LATAM', value: 234, notes: ['+61% Y/Y'] },
          { id: 'africa_asia', label: 'Africa & Asia', value: 48, notes: ['+19% Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_services', label: 'Cost of services', value: 179 },
        operatingExpenses: {
          total: 48,
          items: [
            { id: 'ga', label: 'G&A', value: 28 },
            { id: 'technology_development', label: 'Technology & development', value: 9 },
            { id: 'sm', label: 'S&M', value: 8 },
            { id: 'other_opex', label: 'Other', value: 2 },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 9 },
      },
      otherIncome: {
        total: 6,
        items: [{ id: 'other_income', label: 'Other', value: 6 }],
      },
      otherExpenses: {
        total: 0,
        items: [],
      },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 103, notes: ['37% margin', '(6pp) Y/Y'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 56, notes: ['20% margin', '(2pp) Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 52, notes: ['18% margin', '+4pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2025 财年第三季度',
          periodNote: '截至 2025 年 9 月',
          revenue: {
            notes: ['同比 +52%'],
            items: [
              { label: '拉丁美洲', notes: ['同比 +61%'] },
              { label: '非洲和亚洲', notes: ['同比 +19%'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '服务成本' },
            operatingExpenses: {
              items: [
                { label: '一般及行政' },
                { label: '技术与开发' },
                { label: '销售与营销' },
                { label: '其他' },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: { items: [{ label: '其他' }] },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 37%', '同比 (6 个百分点)'] },
            operating: { label: '营业利润', notes: ['利润率 20%', '同比 (2 个百分点)'] },
            net: { label: '净利润', notes: ['利润率 18%', '同比 +4 个百分点'] },
          },
        },
      },
    },
    {
      key: 'dlocal-q1-fy26',
      company: 'dLocal',
      period: 'Q1 FY26',
      periodNote: 'Ending Mar. 2026',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/dlocal-q1-fy26.png',
      roundingTolerance: 1.5,
      revenue: {
        total: 336,
        notes: ['+55% Y/Y'],
        items: [
          { id: 'latam', label: 'LATAM', value: 263, notes: ['+61% Y/Y'] },
          { id: 'africa_asia', label: 'Africa & Asia', value: 73, notes: ['+36% Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_services', label: 'Cost of services', value: 217 },
        operatingExpenses: {
          total: 66,
          items: [
            { id: 'ga', label: 'G&A', value: 43 },
            { id: 'technology_development', label: 'Technology & development', value: 12 },
            { id: 'sm', label: 'S&M', value: 10 },
            { id: 'other_opex', label: 'Other', value: 1 },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 15 },
      },
      otherIncome: {
        total: 4,
        items: [{ id: 'other_income', label: 'Other', value: 4 }],
      },
      otherExpenses: {
        total: 0,
        items: [],
      },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 119, notes: ['35% margin', '(4pp) Y/Y'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 53, notes: ['16% margin', '(5pp) Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 42, notes: ['12% margin', '(9pp) Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2026 财年第一季度',
          periodNote: '截至 2026 年 3 月',
          revenue: {
            notes: ['同比 +55%'],
            items: [
              { label: '拉丁美洲', notes: ['同比 +61%'] },
              { label: '非洲和亚洲', notes: ['同比 +36%'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '服务成本' },
            operatingExpenses: {
              items: [
                { label: '一般及行政' },
                { label: '技术与开发' },
                { label: '销售与营销' },
                { label: '其他' },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: { items: [{ label: '其他' }] },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 35%', '同比 (4 个百分点)'] },
            operating: { label: '营业利润', notes: ['利润率 16%', '同比 (5 个百分点)'] },
            net: { label: '净利润', notes: ['利润率 12%', '同比 (9 个百分点)'] },
          },
        },
      },
    }
    ,
    {
      key: 'dlocal-q4-fy25',
      company: 'dLocal',
      period: 'Q4 FY25',
      periodNote: 'Ending Dec. 2025',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/dlocal-q4-fy25.png',
      roundingTolerance: 1.5,
      revenue: {
        total: 338,
        notes: ['+65% Y/Y'],
        items: [
          { id: 'latam', label: 'LATAM', value: 274, notes: ['+79% Y/Y'] },
          { id: 'africa_asia', label: 'Africa & Asia', value: 64, notes: ['+23% Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_services', label: 'Cost of services', value: 222 },
        operatingExpenses: {
          total: 53,
          items: [
            { id: 'ga', label: 'G&A', value: 39 },
            { id: 'technology_development', label: 'Technology & development', value: 8 },
            { id: 'sm', label: 'S&M', value: 6 },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 9 },
      },
      otherIncome: {
        total: 2,
        items: [{ id: 'other_income', label: 'Other', value: 2 }],
      },
      otherExpenses: {
        total: 0,
        items: [],
      },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 116, notes: ['34% margin', '(7pp) Y/Y'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 63, notes: ['19% margin', '(2pp) Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 56, notes: ['16% margin', '+2pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2025 财年第四季度',
          periodNote: '截至 2025 年 12 月',
          revenue: {
            notes: ['同比 +65%'],
            items: [
              { label: '拉丁美洲', notes: ['同比 +79%'] },
              { label: '非洲和亚洲', notes: ['同比 +23%'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '服务成本' },
            operatingExpenses: {
              items: [
                { label: '一般及行政' },
                { label: '技术与开发' },
                { label: '销售与营销' },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: { items: [{ label: '其他' }] },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 34%', '同比 (7 个百分点)'] },
            operating: { label: '营业利润', notes: ['利润率 19%', '同比 (2 个百分点)'] },
            net: { label: '净利润', notes: ['利润率 16%', '同比 +2 个百分点'] },
          },
        },
      },
    }
  );
})(window);

(function (global) {
  global.INCOME_STATEMENT_SSOT.records.push({
  "key": "dlocal-q2-fy26",
  "company": "dLocal",
  "period": "Q2 FY26",
  "periodNote": "Ending Jun. 2026",
  "currency": "$",
  "unit": "M",
  "decimals": 0,
  "sourceImage": "input/processed/dlocal-q2-fy26.png",
  "roundingTolerance": 1.5,
  "revenue": {
    "total": 400,
    "notes": [
      "+56% Y/Y"
    ],
    "items": [
      {
        "id": "latam",
        "label": "LATAM",
        "value": 327,
        "notes": [
          "+61% Y/Y"
        ]
      },
      {
        "id": "africa_asia",
        "label": "Africa & Asia",
        "value": 73,
        "notes": [
          "+36% Y/Y"
        ]
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "id": "cost_of_services",
      "label": "Cost of services",
      "value": 273
    },
    "operatingExpenses": {
      "total": 63,
      "items": [
        {
          "id": "ga",
          "label": "G&A",
          "value": 37
        },
        {
          "id": "technology_development",
          "label": "Technology & development",
          "value": 13
        },
        {
          "id": "sm",
          "label": "S&M",
          "value": 10
        },
        {
          "id": "other_opex",
          "label": "Other",
          "value": 3
        }
      ]
    },
    "tax": {
      "id": "tax",
      "label": "Tax",
      "value": 10
    }
  },
  "otherIncome": {
    "total": 1,
    "items": [
      {
        "id": "other_income",
        "label": "Other",
        "value": 1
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
      "value": 127,
      "notes": [
        "32% margin",
        "(7pp) Y/Y"
      ]
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 64,
      "notes": [
        "16% margin",
        "(6pp) Y/Y"
      ]
    },
    "net": {
      "id": "net_profit",
      "label": "Net profit",
      "value": 55,
      "notes": [
        "14% margin",
        "(3pp) Y/Y"
      ]
    }
  },
  "i18n": {
    "zh": {
      "period": "2026 财年第二季度",
      "periodNote": "截至 2026 年 6 月",
      "revenue": {
        "notes": [
          "同比 +56%"
        ],
        "items": [
          {
            "label": "拉丁美洲",
            "notes": [
              "同比 +61%"
            ]
          },
          {
            "label": "非洲和亚洲",
            "notes": [
              "同比 +36%"
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "label": "服务成本"
        },
        "operatingExpenses": {
          "items": [
            {
              "label": "一般及行政"
            },
            {
              "label": "技术与开发"
            },
            {
              "label": "销售与营销"
            },
            {
              "label": "其他"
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
            "label": "其他"
          }
        ]
      },
      "profit": {
        "gross": {
          "label": "毛利润",
          "notes": [
            "利润率 32%",
            "同比 (7 个百分点)"
          ]
        },
        "operating": {
          "label": "营业利润",
          "notes": [
            "利润率 16%",
            "同比 (6 个百分点)"
          ]
        },
        "net": {
          "label": "净利润",
          "notes": [
            "利润率 14%",
            "同比 (3 个百分点)"
          ]
        }
      },
      "operatingMetrics": [
        {
          "label": "净收入留存率",
          "notes": [
            "环比 +1 个百分点"
          ]
        },
        {
          "label": "总支付额（TPV）",
          "notes": [
            "同比 +92%"
          ]
        }
      ]
    }
  },
  "operatingMetrics": [
    {
      "id": "net_revenue_retention",
      "label": "Net Revenue Retention",
      "value": "153",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "153%",
      "basis": "unspecified",
      "notes": [
        "+1p Q/Q"
      ],
      "quote": "Net Revenue Retention\n153% +1p Q/Q",
      "anchor": {
        "type": "image-box",
        "box": [
          88,
          1170,
          332,
          144
        ]
      }
    },
    {
      "id": "tpv",
      "label": "TPV",
      "value": "17.7",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$17.7B",
      "basis": "unspecified",
      "notes": [
        "+92% Y/Y"
      ],
      "quote": "TPV\n$17.7B\n+92% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          430,
          1170,
          333,
          144
        ]
      }
    }
  ]
});
  global.INCOME_STATEMENT_SSOT.records.push({
  "key": "dlocal-q3-fy26",
  "company": "dLocal",
  "period": "Q3 FY26",
  "currency": "$",
  "unit": "M",
  "decimals": 0,
  "sourceImage": "input/processed/dlocal-q3-fy26.png",
  "roundingTolerance": 1.5,
  "revenue": {
    "total": 398,
    "notes": [
      "+41% Y/Y"
    ],
    "items": [
      {
        "id": "latam",
        "label": "LATAM",
        "value": 324,
        "notes": [
          "+38% Y/Y"
        ]
      },
      {
        "id": "africa_asia",
        "label": "Africa & Asia",
        "value": 74,
        "notes": [
          "+53% Y/Y"
        ]
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "id": "cost_of_services",
      "label": "Cost of services",
      "value": 266
    },
    "operatingExpenses": {
      "total": 56,
      "items": [
        {
          "id": "ga",
          "label": "G&A",
          "value": 33
        },
        {
          "id": "technology_development",
          "label": "Technology & development",
          "value": 13
        },
        {
          "id": "sm",
          "label": "S&M",
          "value": 9
        },
        {
          "id": "other_opex",
          "label": "Other",
          "value": 1
        }
      ]
    },
    "tax": {
      "id": "tax",
      "label": "Tax",
      "value": 12
    }
  },
  "otherIncome": {
    "total": 4,
    "items": [
      {
        "id": "other_income",
        "label": "Other",
        "value": 4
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
      "value": 132,
      "notes": [
        "33% margin",
        "(3pp) Y/Y"
      ]
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 76,
      "notes": [
        "19% margin",
        "(1pp) Y/Y"
      ]
    },
    "net": {
      "id": "net_profit",
      "label": "Net profit",
      "value": 68,
      "notes": [
        "17% margin",
        "(1pp) Y/Y"
      ]
    }
  },
  "i18n": {
    "zh": {
      "period": "2026 财年第三季度",
      "revenue": {
        "notes": [
          "同比 +41%"
        ],
        "items": [
          {
            "label": "拉丁美洲",
            "notes": [
              "同比 +38%"
            ]
          },
          {
            "label": "非洲和亚洲",
            "notes": [
              "同比 +53%"
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "label": "服务成本"
        },
        "operatingExpenses": {
          "items": [
            {
              "label": "一般及行政"
            },
            {
              "label": "技术与开发"
            },
            {
              "label": "销售与营销"
            },
            {
              "label": "其他"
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
            "label": "其他"
          }
        ]
      },
      "profit": {
        "gross": {
          "label": "毛利润",
          "notes": [
            "利润率 33%",
            "同比 (3 个百分点)"
          ]
        },
        "operating": {
          "label": "营业利润",
          "notes": [
            "利润率 19%",
            "同比 (1 个百分点)"
          ]
        },
        "net": {
          "label": "净利润",
          "notes": [
            "利润率 17%",
            "同比 (1 个百分点)"
          ]
        }
      },
      "operatingMetrics": [
        {
          "label": "净收入留存率",
          "notes": [
            "环比 (13 个百分点)"
          ]
        },
        {
          "label": "总支付额（TPV）",
          "notes": [
            "同比 +77%"
          ]
        }
      ]
    }
  },
  "operatingMetrics": [
    {
      "id": "net_revenue_retention",
      "label": "Net Revenue Retention",
      "value": "140",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "140%",
      "basis": "unspecified",
      "notes": [
        "(13pp) Q/Q"
      ],
      "quote": "Net Revenue Retention\n140% (13pp) Q/Q",
      "anchor": {
        "type": "image-box",
        "box": [
          88,
          1169,
          333,
          146
        ]
      }
    },
    {
      "id": "tpv",
      "label": "TPV",
      "value": "18.3",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$18.3B",
      "basis": "unspecified",
      "notes": [
        "+77% Y/Y"
      ],
      "quote": "TPV\n$18.3B\n+77% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          430,
          1169,
          333,
          146
        ]
      }
    }
  ]
});
})(window);
