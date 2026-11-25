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
      key: 'paycom-q3-fy25',
      company: 'Paycom',
      period: 'Q3 FY25',
      periodNote: 'Ending Sep. 2025',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/paycom-q3-fy25.png',
      roundingTolerance: 1.1,
      revenue: {
        total: 493.0,
        notes: ['+9% Y/Y'],
        items: [
          { id: 'recurring', label: 'Recurring', value: 466.0, notes: ['+11% Y/Y'] },
          {
            id: 'implementation_other',
            label: 'Implementation and other',
            value: 27.0,
            notes: ['(11%) Y/Y'],
          },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 85.0 },
        operatingExpenses: {
          total: 295.0,
          notes: ['Operating expense detail sums to $296M due to rounding.'],
          items: [
            { id: 'sm', label: 'S&M', value: 126.0, notes: ['25% of revenue', '+2pp Y/Y'] },
            { id: 'rnd', label: 'R&D', value: 74.0, notes: ['15% of revenue', '+1pp Y/Y'] },
            { id: 'ga', label: 'G&A', value: 72.0, notes: ['15% of revenue', '(1pp) Y/Y'] },
            { id: 'depreciation', label: 'Depreciation', value: 24.0 },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 42.0 },
      },
      otherIncome: {
        total: 40.0,
        items: [{ id: 'other', label: 'Other', value: 40.0 }],
      },
      otherExpenses: { total: 0, items: [] },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 408.0, notes: ['83% margin', '+2pp Y/Y'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 113.0, notes: ['23% margin', '(0pp) Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 111.0, notes: ['22% margin', '+6pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2025 财年第三季度',
          periodNote: '截至 2025 年 9 月',
          revenue: {
            notes: ['同比 +9%'],
            items: [
              { label: '经常性收入', notes: ['同比 +11%'] },
              { label: '实施及其他', notes: ['同比 (11%)'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              notes: ['由于四舍五入，营业费用明细合计为 296M 美元。'],
              items: [
                { label: '销售与市场', notes: ['占收入 25%', '同比 +2 个百分点'] },
                { label: '研发', notes: ['占收入 15%', '同比 +1 个百分点'] },
                { label: '一般及行政', notes: ['占收入 15%', '同比 (1 个百分点)'] },
                { label: '折旧摊销' },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: { items: [{ label: '其他' }] },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 83%', '同比 +2 个百分点'] },
            operating: { label: '营业利润', notes: ['利润率 23%', '同比 (0 个百分点)'] },
            net: { label: '净利润', notes: ['利润率 22%', '同比 +6 个百分点'] },
          },
        },
      },
    },
    {
      key: 'paycom-q4-fy25',
      company: 'Paycom',
      period: 'Q4 FY25',
      periodNote: 'Ending Dec. 2025',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/paycom-q4-fy25.png',
      roundingTolerance: 1.1,
      revenue: {
        total: 544.0,
        notes: ['+10% Y/Y'],
        items: [
          { id: 'recurring', label: 'Recurring', value: 517.0, notes: ['+11% Y/Y'] },
          { id: 'implementation_other', label: 'Implementation and other', value: 27.0, notes: ['(6%) Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 88.0 },
        operatingExpenses: {
          total: 299.0,
          items: [
            { id: 'sm', label: 'S&M', value: 130.0, notes: ['24% of revenue', '+2pp Y/Y'] },
            { id: 'rnd', label: 'R&D', value: 72.0, notes: ['13% of revenue', '(0pp) Y/Y'] },
            { id: 'ga', label: 'G&A', value: 71.0, notes: ['13% of revenue', '(0pp) Y/Y'] },
            { id: 'depreciation', label: 'Depreciation', value: 26.0 },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 45.0 },
      },
      otherIncome: {
        total: 2.0,
        items: [{ id: 'other', label: 'Other', value: 2.0 }],
      },
      otherExpenses: { total: 0, items: [] },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 457.0, notes: ['84% margin', '+1pp Y/Y'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 157.0, notes: ['29% margin', '(1pp) Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 114.0, notes: ['21% margin', '(2pp) Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2025 财年第四季度',
          periodNote: '截至 2025 年 12 月',
          revenue: {
            notes: ['同比 +10%'],
            items: [
              { label: '经常性收入', notes: ['同比 +11%'] },
              { label: '实施及其他', notes: ['同比 (6%)'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { label: '销售与市场', notes: ['占收入 24%', '同比 +2 个百分点'] },
                { label: '研发', notes: ['占收入 13%', '同比 (0 个百分点)'] },
                { label: '一般及行政', notes: ['占收入 13%', '同比 (0 个百分点)'] },
                { label: '折旧摊销' },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: { items: [{ label: '其他' }] },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 84%', '同比 +1 个百分点'] },
            operating: { label: '营业利润', notes: ['利润率 29%', '同比 (1 个百分点)'] },
            net: { label: '净利润', notes: ['利润率 21%', '同比 (2 个百分点)'] },
          },
        },
      },
    },
    {
      key: 'paycom-q1-fy26',
      company: 'Paycom',
      period: 'Q1 FY26',
      periodNote: 'Ending Mar. 2026',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/paycom-q1-fy26.png',
      roundingTolerance: 1.1,
      revenue: {
        total: 571.9,
        notes: ['+8% Y/Y'],
        items: [
          { id: 'recurring', label: 'Recurring', value: 544.0, notes: ['+9% Y/Y', 'Reported by Paycom as recurring and other revenues.'] },
          {
            id: 'implementation_other',
            label: 'Implementation and other',
            value: 27.8,
            notes: ['(9%) Y/Y', 'Reported by Paycom as interest on funds held for clients.'],
          },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 87.3 },
        operatingExpenses: {
          total: 274.3,
          notes: ['Operating expense detail sums to $274.4M due to rounding.'],
          items: [
            { id: 'sm', label: 'S&M', value: 117.6, notes: ['21% of revenue', '(0pp) Y/Y'] },
            { id: 'ga', label: 'G&A', value: 69.4, notes: ['12% of revenue', '(0pp) Y/Y'] },
            { id: 'rnd', label: 'R&D', value: 60.7, notes: ['11% of revenue', '(1pp) Y/Y'] },
            { id: 'depreciation', label: 'Depreciation', value: 26.7 },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 59.5 },
      },
      otherIncome: {
        total: 5.0,
        items: [
          {
            id: 'other',
            label: 'Other',
            value: 5.0,
            notes: ['Net of other income, net and interest expense; source chart displays the line as $4M.'],
          },
        ],
      },
      otherExpenses: {
        total: 0,
        items: [],
      },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 484.5, notes: ['85% margin', '+1pp Y/Y'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 210.2, notes: ['37% margin', '+2pp Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 155.7, notes: ['27% margin', '+1pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2026 财年第一季度',
          periodNote: '截至 2026 年 3 月',
          revenue: {
            notes: ['同比 +8%'],
            items: [
              { label: '经常性收入', notes: ['同比 +9%', 'Paycom 披露为经常性及其他收入。'] },
              { label: '实施及其他', notes: ['同比 (9%)', 'Paycom 披露为客户资金利息收入。'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              notes: ['由于四舍五入，营业费用明细合计为 274.4M 美元。'],
              items: [
                { label: '销售与市场', notes: ['占收入 21%', '同比 (0 个百分点)'] },
                { label: '一般及行政', notes: ['占收入 12%', '同比 (0 个百分点)'] },
                { label: '研发', notes: ['占收入 11%', '同比 (1 个百分点)'] },
                { label: '折旧摊销' },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: {
            items: [{ label: '其他', notes: ['其他收入净额扣除利息费用后的净额；来源图显示为 4M 美元。'] }],
          },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 85%', '同比 +1 个百分点'] },
            operating: { label: '营业利润', notes: ['利润率 37%', '同比 +2 个百分点'] },
            net: { label: '净利润', notes: ['利润率 27%', '同比 +1 个百分点'] },
          },
        },
      },
    }
  );
})(window);

(function (global) {
  global.INCOME_STATEMENT_SSOT.records.push({
  "key": "paycom-q2-fy26",
  "company": "Paycom",
  "period": "Q2 FY26",
  "periodNote": "Ending Jun. 2026",
  "currency": "$",
  "unit": "M",
  "decimals": 0,
  "sourceImage": "input/processed/paycom-q2-fy26.png",
  "roundingTolerance": 1.1,
  "revenue": {
    "total": 531,
    "notes": [
      "+10% Y/Y"
    ],
    "items": [
      {
        "id": "recurring",
        "label": "Recurring",
        "value": 505,
        "notes": [
          "+11% Y/Y"
        ]
      },
      {
        "id": "implementation_other",
        "label": "Implementation and other",
        "value": 26,
        "notes": [
          "(9%) Y/Y"
        ]
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 89
    },
    "operatingExpenses": {
      "total": 274,
      "items": [
        {
          "id": "sm",
          "label": "S&M",
          "value": 119,
          "notes": [
            "22% of revenue",
            "(2pp) Y/Y"
          ]
        },
        {
          "id": "ga",
          "label": "G&A",
          "value": 77,
          "notes": [
            "15% of revenue",
            "+0pp Y/Y"
          ]
        },
        {
          "id": "rnd",
          "label": "R&D",
          "value": 52,
          "notes": [
            "10% of revenue",
            "(6pp) Y/Y"
          ]
        },
        {
          "id": "depreciation",
          "label": "Depreciation",
          "value": 26
        }
      ]
    },
    "tax": {
      "id": "tax",
      "label": "Tax",
      "value": 50
    }
  },
  "otherIncome": {
    "total": 0,
    "items": []
  },
  "otherExpenses": {
    "total": 12,
    "items": [
      {
        "id": "other",
        "label": "Other",
        "value": 12
      }
    ]
  },
  "profit": {
    "gross": {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 442,
      "notes": [
        "83% margin",
        "+1pp Y/Y"
      ]
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 169,
      "notes": [
        "32% margin",
        "+8pp Y/Y"
      ]
    },
    "net": {
      "id": "net_profit",
      "label": "Net profit",
      "value": 107,
      "notes": [
        "20% margin",
        "+2pp Y/Y"
      ]
    }
  },
  "i18n": {
    "zh": {
      "revenue": {
        "notes": [
          "同比 +10%"
        ],
        "items": [
          {
            "label": "经常性收入",
            "notes": [
              "同比 +11%"
            ]
          },
          {
            "label": "实施及其他",
            "notes": [
              "同比 (9%)"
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
              "label": "销售与市场",
              "notes": [
                "占收入 22%",
                "同比 (2 个百分点)"
              ]
            },
            {
              "label": "一般及行政",
              "notes": [
                "占收入 15%",
                "同比 +0 个百分点"
              ]
            },
            {
              "label": "研发",
              "notes": [
                "占收入 10%",
                "同比 (6 个百分点)"
              ]
            },
            {
              "label": "折旧"
            }
          ]
        },
        "tax": {
          "label": "税费"
        }
      },
      "otherIncome": {
        "items": []
      },
      "otherExpenses": {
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
            "利润率 83%",
            "同比 +1 个百分点"
          ]
        },
        "operating": {
          "label": "营业利润",
          "notes": [
            "利润率 32%",
            "同比 +8 个百分点"
          ]
        },
        "net": {
          "label": "净利润",
          "notes": [
            "利润率 20%",
            "同比 +2 个百分点"
          ]
        }
      },
      "period": "2026 财年第二季度",
      "periodNote": "截至 2026 年 6 月"
    }
  }
},
{
  "key": "paycom-q3-fy26",
  "company": "Paycom",
  "period": "Q3 FY26",
  "periodNote": "Ending Sep. 2026",
  "currency": "$",
  "unit": "M",
  "decimals": 0,
  "sourceImage": "input/processed/paycom-q3-fy26.png",
  "roundingTolerance": 0.5,
  "revenue": {
    "total": 544,
    "notes": [
      "+10% Y/Y"
    ],
    "items": [
      {
        "id": "recurring",
        "label": "Recurring",
        "value": 519,
        "notes": [
          "+11% Y/Y"
        ]
      },
      {
        "id": "implementation_other",
        "label": "Implementation and other",
        "value": 25,
        "notes": [
          "(9%) Y/Y"
        ]
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 87
    },
    "operatingExpenses": {
      "total": 261,
      "items": [
        {
          "id": "sm",
          "label": "S&M",
          "value": 108,
          "notes": [
            "20% of revenue",
            "(6pp) Y/Y"
          ]
        },
        {
          "id": "ga",
          "label": "G&A",
          "value": 88,
          "notes": [
            "16% of revenue",
            "+2pp Y/Y"
          ]
        },
        {
          "id": "rnd",
          "label": "R&D",
          "value": 39,
          "notes": [
            "7% of revenue",
            "(8pp) Y/Y"
          ]
        },
        {
          "id": "depreciation",
          "label": "Depreciation",
          "value": 26
        }
      ]
    },
    "tax": {
      "id": "tax",
      "label": "Tax",
      "value": 52
    }
  },
  "otherIncome": {
    "total": 0,
    "items": []
  },
  "otherExpenses": {
    "total": 11,
    "items": [
      {
        "id": "other",
        "label": "Other",
        "value": 11
      }
    ]
  },
  "profit": {
    "gross": {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 457,
      "notes": [
        "84% margin",
        "+1pp Y/Y"
      ]
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 196,
      "notes": [
        "36% margin",
        "+13pp Y/Y"
      ]
    },
    "net": {
      "id": "net_profit",
      "label": "Net profit",
      "value": 133,
      "notes": [
        "24% margin",
        "+2pp Y/Y"
      ]
    }
  },
  "i18n": {
    "zh": {
      "revenue": {
        "notes": [
          "同比 +10%"
        ],
        "items": [
          {
            "id": "recurring",
            "label": "经常性收入",
            "notes": [
              "同比 +11%"
            ]
          },
          {
            "id": "implementation_other",
            "label": "实施及其他",
            "notes": [
              "同比下降 9%"
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "id": "cost_of_revenue",
          "label": "收入成本"
        },
        "operatingExpenses": {
          "items": [
            {
              "id": "sm",
              "label": "销售与市场",
              "notes": [
                "占收入 20%",
                "同比下降 6 个百分点"
              ]
            },
            {
              "id": "ga",
              "label": "一般及行政",
              "notes": [
                "占收入 16%",
                "同比 +2 个百分点"
              ]
            },
            {
              "id": "rnd",
              "label": "研发",
              "notes": [
                "占收入 7%",
                "同比下降 8 个百分点"
              ]
            },
            {
              "id": "depreciation",
              "label": "折旧"
            }
          ]
        },
        "tax": {
          "id": "tax",
          "label": "税费"
        }
      },
      "otherIncome": {
        "items": []
      },
      "otherExpenses": {
        "items": [
          {
            "id": "other",
            "label": "其他"
          }
        ]
      },
      "profit": {
        "gross": {
          "id": "gross_profit",
          "label": "毛利润",
          "notes": [
            "毛利率 84%",
            "同比 +1 个百分点"
          ]
        },
        "operating": {
          "id": "operating_profit",
          "label": "营业利润",
          "notes": [
            "营业利润率 36%",
            "同比 +13 个百分点"
          ]
        },
        "net": {
          "id": "net_profit",
          "label": "净利润",
          "notes": [
            "净利率 24%",
            "同比 +2 个百分点"
          ]
        }
      },
      "period": "2026 财年第三季度",
      "periodNote": "截至 2026 年 9 月"
    }
  }
});
})(window);
