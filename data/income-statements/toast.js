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
      key: 'toast-q3-fy25',
      company: 'Toast',
      period: 'Q3 FY25',
      periodNote: 'Ending Sep. 2025',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/toast-q3-fy25.png',
      roundingTolerance: 1.1,
      revenue: {
        total: 1633,
        notes: ['+25% Y/Y'],
        items: [
          { id: 'subscription_services', label: 'Subscription services', value: 244, notes: ['+29% Y/Y'] },
          { id: 'financial_technology_solutions', label: 'Financial technology solutions', value: 1345, notes: ['+26% Y/Y'] },
          { id: 'hardware_professional_services', label: 'Hardware and professional services', value: 44, notes: ['(10%) Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 1201 },
        operatingExpenses: {
          total: 348,
          items: [
            { id: 'sm', label: 'Sales & marketing', value: 144, notes: ['9% of revenue', '(0pp) Y/Y'] },
            { id: 'rnd', label: 'Research & development', value: 102, notes: ['6% of revenue', '(1pp) Y/Y'] },
            { id: 'ga', label: 'General & administrative', value: 102, notes: ['6% of revenue', '+0% Y/Y'] },
          ],
        },
        tax: { label: 'Tax', value: 0 },
      },
      otherIncome: {
        total: 21,
        items: [{ id: 'other', label: 'Other', value: 21 }],
      },
      otherExpenses: {
        total: 0,
        items: [],
      },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 432, notes: ['25% margin', '+2pp Y/Y'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 84, notes: ['5% margin', '+3pp Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 105, notes: ['6% margin', '+2pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2025 财年第三季度',
          periodNote: '截至 2025 年 9 月',
          revenue: {
            notes: ['同比 +25%'],
            items: [
              { id: 'subscription_services', label: '订阅服务', notes: ['同比 +29%'] },
              { id: 'financial_technology_solutions', label: '金融科技解决方案', notes: ['同比 +26%'] },
              { id: 'hardware_professional_services', label: '硬件与专业服务', notes: ['同比 (10%)'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { id: 'sm', label: '销售与营销', notes: ['占收入 9%', '同比 (0 个百分点)'] },
                { id: 'rnd', label: '研发', notes: ['占收入 6%', '同比 (1 个百分点)'] },
                { id: 'ga', label: '一般及行政', notes: ['占收入 6%', '同比 +0%'] },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: {
            items: [{ id: 'other', label: '其他' }],
          },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 25%', '同比 +2 个百分点'] },
            operating: { label: '营业利润', notes: ['利润率 5%', '同比 +3 个百分点'] },
            net: { label: '净利润', notes: ['利润率 6%', '同比 +2 个百分点'] },
          },
        },
      },
    },
    {
      key: 'toast-q1-fy26',
      company: 'Toast',
      period: 'Q1 FY26',
      periodNote: 'Ending Mar. 2026',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/toast-q1-fy26.png',
      roundingTolerance: 1.1,
      revenue: {
        total: 1630,
        notes: ['+22% Y/Y'],
        items: [
          { id: 'subscription_services', label: 'Subscription services', value: 268, notes: ['+28% Y/Y'] },
          { id: 'financial_technology_solutions', label: 'Financial technology solutions', value: 1323, notes: ['+22% Y/Y'] },
          { id: 'hardware_professional_services', label: 'Hardware and professional services', value: 39, notes: ['(15%) Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 1183 },
        operatingExpenses: {
          total: 337,
          items: [
            { id: 'sm', label: 'Sales & marketing', value: 156, notes: ['10% of revenue', '(0pp) Y/Y'] },
            { id: 'rnd', label: 'Research & development', value: 97, notes: ['6% of revenue', '(0pp) Y/Y'] },
            { id: 'ga', label: 'General & administrative', value: 84, notes: ['5% of revenue', '(1pp) Y/Y'] },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 5 },
      },
      otherIncome: {
        total: 21,
        items: [{ id: 'other', label: 'Other', value: 21 }],
      },
      otherExpenses: {
        total: 0,
        items: [],
      },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 447, notes: ['27% margin', '+2pp Y/Y'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 110, notes: ['7% margin', '+4pp Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 126, notes: ['6% margin', '+4pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2026 财年第一季度',
          periodNote: '截至 2026 年 3 月',
          revenue: {
            notes: ['同比 +22%'],
            items: [
              { id: 'subscription_services', label: '订阅服务', notes: ['同比 +28%'] },
              { id: 'financial_technology_solutions', label: '金融科技解决方案', notes: ['同比 +22%'] },
              { id: 'hardware_professional_services', label: '硬件与专业服务', notes: ['同比 (15%)'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { id: 'sm', label: '销售与营销', notes: ['占收入 10%', '同比 (0 个百分点)'] },
                { id: 'rnd', label: '研发', notes: ['占收入 6%', '同比 (0 个百分点)'] },
                { id: 'ga', label: '一般及行政', notes: ['占收入 5%', '同比 (1 个百分点)'] },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: {
            items: [{ id: 'other', label: '其他' }],
          },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 27%', '同比 +2 个百分点'] },
            operating: { label: '营业利润', notes: ['利润率 7%', '同比 +4 个百分点'] },
            net: { label: '净利润', notes: ['利润率 6%', '同比 +4 个百分点'] },
          },
        },
      },
    },
    {
      key: 'toast-q4-fy25',
      company: 'Toast',
      period: 'Q4 FY25',
      periodNote: 'Ending Dec. 2025',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/toast-q4-fy25.png',
      roundingTolerance: 1.1,
      revenue: {
        total: 1633,
        notes: ['+22% Y/Y'],
        items: [
          { id: 'subscription_services', label: 'Subscription services', value: 256, notes: ['+28% Y/Y'] },
          { id: 'financial_technology_solutions', label: 'Financial technology solutions', value: 1335, notes: ['+22% Y/Y'] },
          { id: 'hardware_professional_services', label: 'Hardware and professional services', value: 43, notes: ['(10%) Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 1210 },
        operatingExpenses: {
          total: 338,
          items: [
            { id: 'sm', label: 'Sales & marketing', value: 153, notes: ['9% of revenue', '(0pp) Y/Y'] },
            { id: 'rnd', label: 'Research & development', value: 97, notes: ['6% of revenue', '(1pp) Y/Y'] },
            { id: 'ga', label: 'General & administrative', value: 84, notes: ['5% of revenue', '(1%) Y/Y'] },
            { id: 'restructuring', label: 'Restructuring', value: 4, notes: ['0% of revenue', '+0% Y/Y'] },
          ],
        },
        tax: { label: 'Tax', value: 0 },
      },
      otherIncome: {
        total: 16,
        items: [{ id: 'other', label: 'Other', value: 16 }],
      },
      otherExpenses: {
        total: 0,
        items: [],
      },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 423, notes: ['26% margin', '+1pp Y/Y'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 85, notes: ['5% margin', '+3pp Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 101, notes: ['6% margin', '+4pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2025 财年第四季度',
          periodNote: '截至 2025 年 12 月',
          revenue: {
            notes: ['同比 +22%'],
            items: [
              { id: 'subscription_services', label: '订阅服务', notes: ['同比 +28%'] },
              { id: 'financial_technology_solutions', label: '金融科技解决方案', notes: ['同比 +22%'] },
              { id: 'hardware_professional_services', label: '硬件与专业服务', notes: ['同比 (10%)'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { id: 'sm', label: '销售与营销', notes: ['占收入 9%', '同比 (0 个百分点)'] },
                { id: 'rnd', label: '研发', notes: ['占收入 6%', '同比 (1 个百分点)'] },
                { id: 'ga', label: '一般及行政', notes: ['占收入 5%', '同比 (1%)'] },
                { id: 'restructuring', label: '重组', notes: ['占收入 0%', '同比 +0%'] },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: {
            items: [{ id: 'other', label: '其他' }],
          },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 26%', '同比 +1 个百分点'] },
            operating: { label: '营业利润', notes: ['利润率 5%', '同比 +3 个百分点'] },
            net: { label: '净利润', notes: ['利润率 6%', '同比 +4 个百分点'] },
          },
        },
      },
    }
  );
  ssot.records.push({
  "key": "toast-q2-fy26",
  "company": "Toast",
  "period": "Q2 FY26",
  "periodNote": "Ending Jun. 2026",
  "currency": "$",
  "unit": "M",
  "decimals": 0,
  "sourceImage": "input/processed/toast-q2-fy26.png",
  "roundingTolerance": 1.1,
  "revenue": {
    "total": 1908,
    "notes": [
      "+23% Y/Y"
    ],
    "items": [
      {
        "id": "subscription_services",
        "label": "Subscription services",
        "value": 290,
        "notes": [
          "+28% Y/Y"
        ]
      },
      {
        "id": "financial_technology_solutions",
        "label": "Financial technology solutions",
        "value": 1570,
        "notes": [
          "+22% Y/Y"
        ]
      },
      {
        "id": "hardware_professional_services",
        "label": "Hardware and professional services",
        "value": 48,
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
      "value": 1392
    },
    "operatingExpenses": {
      "total": 364,
      "items": [
        {
          "id": "sm",
          "label": "Sales & marketing",
          "value": 166,
          "notes": [
            "9% of revenue",
            "(0pp) Y/Y"
          ]
        },
        {
          "id": "rnd",
          "label": "Research & development",
          "value": 109,
          "notes": [
            "6% of revenue",
            "(0pp) Y/Y"
          ]
        },
        {
          "id": "ga",
          "label": "General & administrative",
          "value": 89,
          "notes": [
            "5% of revenue",
            "(1pp) Y/Y"
          ]
        }
      ]
    },
    "tax": {
      "id": "tax",
      "label": "Tax",
      "value": 8
    }
  },
  "otherIncome": {
    "total": 10,
    "items": [
      {
        "id": "other",
        "label": "Other",
        "value": 10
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
      "value": 516,
      "notes": [
        "27% margin",
        "+2pp Y/Y"
      ]
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 152,
      "notes": [
        "8% margin",
        "+3pp Y/Y"
      ]
    },
    "net": {
      "id": "net_profit",
      "label": "Net profit",
      "value": 154,
      "notes": [
        "8% margin",
        "+3pp Y/Y"
      ]
    }
  },
  "i18n": {
    "zh": {
      "period": "2026 财年第二季度",
      "periodNote": "截至 2026 年 6 月",
      "revenue": {
        "notes": [
          "同比 +23%"
        ],
        "items": [
          {
            "id": "subscription_services",
            "label": "订阅服务",
            "notes": [
              "同比 +28%"
            ]
          },
          {
            "id": "financial_technology_solutions",
            "label": "金融科技解决方案",
            "notes": [
              "同比 +22%"
            ]
          },
          {
            "id": "hardware_professional_services",
            "label": "硬件与专业服务",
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
                "占收入 9%",
                "同比 (0 个百分点)"
              ]
            },
            {
              "id": "rnd",
              "label": "研发",
              "notes": [
                "占收入 6%",
                "同比 (0 个百分点)"
              ]
            },
            {
              "id": "ga",
              "label": "一般及行政",
              "notes": [
                "占收入 5%",
                "同比 (1 个百分点)"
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
            "id": "other",
            "label": "其他"
          }
        ]
      },
      "profit": {
        "gross": {
          "label": "毛利润",
          "notes": [
            "利润率 27%",
            "同比 +2 个百分点"
          ]
        },
        "operating": {
          "label": "营业利润",
          "notes": [
            "利润率 8%",
            "同比 +3 个百分点"
          ]
        },
        "net": {
          "label": "净利润",
          "notes": [
            "利润率 8%",
            "同比 +3 个百分点"
          ]
        }
      },
      "operatingMetrics": [
        {
          "id": "arr",
          "label": "ARR",
          "notes": [
            "同比 +25%"
          ]
        },
        {
          "id": "locations",
          "label": "门店数",
          "notes": [
            "同比 +22%"
          ]
        }
      ]
    }
  },
  "operatingMetrics": [
    {
      "value": "2.4",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$2.4B",
      "id": "arr",
      "label": "ARR",
      "notes": [
        "+25% Y/Y"
      ],
      "quote": "ARR\n$2.4B\n+25% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          194,
          1157,
          220,
          150
        ]
      },
      "basis": "unspecified"
    },
    {
      "value": "180000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "180,000",
      "id": "locations",
      "label": "Locations",
      "notes": [
        "+22% Y/Y"
      ],
      "quote": "Locations\n180,000\n+22% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          437,
          1157,
          240,
          150
        ]
      },
      "basis": "unspecified"
    }
  ]
});
  ssot.records.push({
  "key": "toast-q3-fy26",
  "company": "Toast",
  "period": "Q3 FY26",
  "periodNote": "Ending Sep. 2026",
  "currency": "$",
  "unit": "M",
  "decimals": 0,
  "sourceImage": "input/processed/toast-q3-fy26.png",
  "roundingTolerance": 1.1,
  "revenue": {
    "total": 1981,
    "notes": [
      "+21% Y/Y"
    ],
    "items": [
      {
        "id": "subscription_services",
        "label": "Subscription services",
        "value": 317,
        "notes": [
          "+30% Y/Y"
        ]
      },
      {
        "id": "financial_technology_solutions",
        "label": "Financial technology solutions",
        "value": 1619,
        "notes": [
          "+20% Y/Y"
        ]
      },
      {
        "id": "hardware_professional_services",
        "label": "Hardware and professional services",
        "value": 45,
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
      "value": 1438
    },
    "operatingExpenses": {
      "total": 378,
      "items": [
        {
          "id": "sm",
          "label": "Sales & marketing",
          "value": 171,
          "notes": [
            "9% of revenue",
            "(0pp) Y/Y"
          ]
        },
        {
          "id": "rnd",
          "label": "Research & development",
          "value": 103,
          "notes": [
            "5% of revenue",
            "(1pp) Y/Y"
          ]
        },
        {
          "id": "ga",
          "label": "General & administrative",
          "value": 98,
          "notes": [
            "5% of revenue",
            "(1pp) Y/Y"
          ]
        },
        {
          "id": "restructuring",
          "label": "Restructuring",
          "value": 6,
          "notes": [
            "0% of revenue",
            "New"
          ]
        }
      ]
    },
    "tax": {
      "id": "tax",
      "label": "Tax",
      "value": 7
    }
  },
  "otherIncome": {
    "total": 11,
    "items": [
      {
        "id": "other",
        "label": "Other",
        "value": 11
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
      "value": 543,
      "notes": [
        "27% margin",
        "+1pp Y/Y"
      ]
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 165,
      "notes": [
        "8% margin",
        "+3pp Y/Y"
      ]
    },
    "net": {
      "id": "net_profit",
      "label": "Net profit",
      "value": 168,
      "notes": [
        "8% margin",
        "+2pp Y/Y"
      ]
    }
  },
  "operatingMetrics": [
    {
      "id": "arr",
      "label": "ARR",
      "value": "2.5",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$2.5B",
      "basis": "unspecified",
      "notes": [
        "+24% Y/Y"
      ],
      "quote": "ARR\n$2.5B\n+24% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          193,
          1157,
          221,
          151
        ]
      }
    },
    {
      "id": "locations",
      "label": "Locations",
      "value": "189000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "189,000",
      "basis": "unspecified",
      "notes": [
        "+21% Y/Y"
      ],
      "quote": "Locations\n189,000\n+21% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          436,
          1157,
          240,
          151
        ]
      }
    }
  ],
  "i18n": {
    "zh": {
      "period": "2026 财年第三季度",
      "periodNote": "截至 2026 年 9 月",
      "revenue": {
        "notes": [
          "同比 +21%"
        ],
        "items": [
          {
            "id": "subscription_services",
            "label": "订阅服务",
            "notes": [
              "同比 +30%"
            ]
          },
          {
            "id": "financial_technology_solutions",
            "label": "金融科技解决方案",
            "notes": [
              "同比 +20%"
            ]
          },
          {
            "id": "hardware_professional_services",
            "label": "硬件与专业服务",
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
                "占收入 9%",
                "同比 0 个百分点"
              ]
            },
            {
              "id": "rnd",
              "label": "研发",
              "notes": [
                "占收入 5%",
                "同比减少 1 个百分点"
              ]
            },
            {
              "id": "ga",
              "label": "一般及行政",
              "notes": [
                "占收入 5%",
                "同比减少 1 个百分点"
              ]
            },
            {
              "id": "restructuring",
              "label": "重组费用",
              "notes": [
                "占收入 0%",
                "新增"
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
            "id": "other",
            "label": "其他"
          }
        ]
      },
      "profit": {
        "gross": {
          "label": "毛利润",
          "notes": [
            "利润率 27%",
            "同比 +1 个百分点"
          ]
        },
        "operating": {
          "label": "营业利润",
          "notes": [
            "利润率 8%",
            "同比 +3 个百分点"
          ]
        },
        "net": {
          "label": "净利润",
          "notes": [
            "利润率 8%",
            "同比 +2 个百分点"
          ]
        }
      },
      "operatingMetrics": [
        {
          "id": "arr",
          "label": "ARR",
          "notes": [
            "同比 +24%"
          ]
        },
        {
          "id": "locations",
          "label": "门店数",
          "notes": [
            "同比 +21%"
          ]
        }
      ]
    }
  }
});
})(window);
