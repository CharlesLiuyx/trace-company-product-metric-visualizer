/* Pure income-statement SSOT records. Financial data only - Sankey view
 * geometry stays in data/datasets/<dataset-key>.js. Format: data/schema.md. */
(function (global) {
  'use strict';

  const ssot = (global.INCOME_STATEMENT_SSOT = global.INCOME_STATEMENT_SSOT || {
    schemaVersion: 1,
    records: [],
  });

  ssot.records.push(
    {
      key: 'grab-q3-fy25',
      company: 'Grab',
      period: 'Q3 FY25',
      periodNote: 'Ending Sep. 2025',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/grab-q3-fy25.png',
      roundingTolerance: 2,
      revenue: {
        total: 873,
        notes: [
          '+22% Y/Y',
          'Segment revenue sums to $872M because the source chart rounds Deliveries, Mobility, and Financial Services separately.',
          'On-Demand GMV: $5.8B, +24% Y/Y. Group MTUs: 47.7M, +14% Y/Y.',
        ],
        items: [
          { id: 'deliveries', label: 'Deliveries', value: 465, notes: ['+23% Y/Y', '17% adjusted margin', '+2pp Y/Y'] },
          { id: 'mobility', label: 'Mobility', value: 317, notes: ['+17% Y/Y', '57% adjusted margin', '+2pp Y/Y'] },
          { id: 'financial_services', label: 'Financial Services', value: 90, notes: ['+39% Y/Y', '(31%) adjusted margin', '+9pp Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 491 },
        operatingExpenses: {
          total: 355,
          items: [
            { id: 'ga', label: 'G&A', value: 120, notes: ['14% of revenue', '(2pp) Y/Y'] },
            { id: 'rnd', label: 'R&D', value: 103, notes: ['12% of revenue', '(2pp) Y/Y'] },
            { id: 'sm', label: 'S&M', value: 92, notes: ['11% of revenue', '(1pp) Y/Y'] },
            { id: 'other_opex', label: 'Other', value: 40, notes: ['5% of revenue', '(3pp) Y/Y'] },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 21 },
      },
      otherIncome: {
        total: 11,
        items: [{ id: 'other_income', label: 'Other', value: 11 }],
      },
      otherExpenses: { total: 0, items: [] },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 382, notes: ['44% margin', '+1pp Y/Y'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 27, notes: ['3% margin', '+8pp Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 17 },
      },
      i18n: {
        zh: {
          period: '2025 财年第三季度',
          periodNote: '截至 2025 年 9 月',
          revenue: {
            notes: [
              '同比 +22%',
              '由于源图分别四舍五入 Deliveries、Mobility 和 Financial Services，分项收入合计为 $872M。',
              '按需 GMV：$5.8B，同比 +24%。集团月交易用户数：47.7M，同比 +14%。',
            ],
            items: [
              { id: 'deliveries', label: '配送', notes: ['同比 +23%', '经调整利润率 17%', '同比 +2 个百分点'] },
              { id: 'mobility', label: '出行', notes: ['同比 +17%', '经调整利润率 57%', '同比 +2 个百分点'] },
              { id: 'financial_services', label: '金融服务', notes: ['同比 +39%', '经调整利润率 (31%)', '同比 +9 个百分点'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { id: 'ga', label: '一般及行政', notes: ['占收入 14%', '同比 (2 个百分点)'] },
                { id: 'rnd', label: '研发', notes: ['占收入 12%', '同比 (2 个百分点)'] },
                { id: 'sm', label: '销售与营销', notes: ['占收入 11%', '同比 (1 个百分点)'] },
                { id: 'other_opex', label: '其他', notes: ['占收入 5%', '同比 (3 个百分点)'] },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: { items: [{ id: 'other_income', label: '其他' }] },
          profit: {
            gross: { label: '毛利润', notes: ['毛利率 44%', '同比 +1 个百分点'] },
            operating: { label: '营业利润', notes: ['利润率 3%', '同比 +8 个百分点'] },
            net: { label: '净利润' },
          },
        },
      },
    },
    {
      key: 'grab-q4-fy25',
      company: 'Grab',
      period: 'Q4 FY25',
      periodNote: 'Ending Dec. 2025',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/grab-q4-fy25.png',
      roundingTolerance: 2,
      revenue: {
        total: 906,
        notes: [
          '+19% Y/Y',
          'Segment revenue sums to $905M because the source chart rounds Deliveries, Mobility, and Financial Services separately.',
          'On-Demand GMV: $6.1B, +21% Y/Y. Group MTUs: 50.5M, +15% Y/Y.',
        ],
        items: [
          { id: 'deliveries', label: 'Deliveries', value: 481, notes: ['+18% Y/Y', '17% adjusted margin', '+3pp Y/Y'] },
          { id: 'mobility', label: 'Mobility', value: 325, notes: ['+15% Y/Y', '57% adjusted margin', '+3pp Y/Y'] },
          {
            id: 'financial_services',
            label: 'Financial Services',
            value: 99,
            notes: ['+34% Y/Y', '(36%) adjusted margin', '+11pp Y/Y'],
          },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 509 },
        operatingExpenses: {
          total: 345,
          items: [
            { id: 'ga', label: 'G&A', value: 107, notes: ['12% of revenue', '(7pp) Y/Y'] },
            { id: 'sm', label: 'S&M', value: 104, notes: ['11% of revenue', '(1pp) Y/Y'] },
            { id: 'rnd', label: 'R&D', value: 91, notes: ['10% of revenue', '(2pp) Y/Y'] },
            { id: 'other_opex', label: 'Other', value: 43, notes: ['5% of revenue', '+4pp Y/Y'] },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 12 },
      },
      otherIncome: {
        total: 113,
        items: [{ id: 'other_income', label: 'Other', value: 113 }],
      },
      otherExpenses: {
        total: 0,
        items: [],
      },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 397, notes: ['44% margin', '+0pp Y/Y'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 52, notes: ['6% margin', '+6pp Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 153 },
      },
      i18n: {
        zh: {
          period: '2025 财年第四季度',
          periodNote: '截至 2025 年 12 月',
          revenue: {
            notes: [
              '同比 +19%',
              '由于源图分别四舍五入 Deliveries、Mobility 和 Financial Services，分项收入合计为 $905M。',
              '按需 GMV：$6.1B，同比 +21%。集团月交易用户数：50.5M，同比 +15%。',
            ],
            items: [
              { id: 'deliveries', label: '配送', notes: ['同比 +18%', '经调整利润率 17%', '同比 +3 个百分点'] },
              { id: 'mobility', label: '出行', notes: ['同比 +15%', '经调整利润率 57%', '同比 +3 个百分点'] },
              {
                id: 'financial_services',
                label: '金融服务',
                notes: ['同比 +34%', '经调整利润率 (36%)', '同比 +11 个百分点'],
              },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { id: 'ga', label: '一般及行政', notes: ['占收入 12%', '同比 (7 个百分点)'] },
                { id: 'sm', label: '销售与营销', notes: ['占收入 11%', '同比 (1 个百分点)'] },
                { id: 'rnd', label: '研发', notes: ['占收入 10%', '同比 (2 个百分点)'] },
                { id: 'other_opex', label: '其他', notes: ['占收入 5%', '同比 +4 个百分点'] },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: {
            items: [{ id: 'other_income', label: '其他' }],
          },
          profit: {
            gross: { label: '毛利润', notes: ['毛利率 44%', '同比 +0 个百分点'] },
            operating: { label: '营业利润', notes: ['利润率 6%', '同比 +6 个百分点'] },
            net: { label: '净利润' },
          },
        },
      },
    },
    {
      key: 'grab-q1-fy26',
      company: 'Grab',
      period: 'Q1 FY26',
      periodNote: 'Ending Mar. 2026',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/grab-q1-fy26.png',
      roundingTolerance: 2,
      revenue: {
        total: 955,
        notes: [
          '+24% Y/Y',
          'Segment revenue sums to $954M because the source chart rounds Deliveries, Mobility, and Financial Services separately.',
          'On-Demand GMV: $6.1B, +24% Y/Y. Group MTUs: 52M, +16% Y/Y.',
        ],
        items: [
          { id: 'deliveries', label: 'Deliveries', value: 510, notes: ['+23% Y/Y', '17% adjusted margin', '+2pp Y/Y'] },
          { id: 'mobility', label: 'Mobility', value: 337, notes: ['+19% Y/Y', '59% adjusted margin', '+2pp Y/Y'] },
          { id: 'financial_services', label: 'Financial Services', value: 107, notes: ['+43% Y/Y', '(16%) adjusted margin', '+24pp Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 541 },
        operatingExpenses: {
          total: 392,
          items: [
            { id: 'ga', label: 'G&A', value: 125, notes: ['13% of revenue', '(2pp) Y/Y'] },
            { id: 'rnd', label: 'R&D', value: 120, notes: ['13% of revenue', '(3pp) Y/Y'] },
            { id: 'sm', label: 'S&M', value: 94, notes: ['10% of revenue', '(1pp) Y/Y'] },
            { id: 'other_opex', label: 'Other', value: 53, notes: ['6% of revenue', '+2pp Y/Y'] },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 4 },
      },
      otherIncome: {
        total: 102,
        items: [{ id: 'other_income', label: 'Other', value: 102 }],
      },
      otherExpenses: { total: 0, items: [] },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 414, notes: ['43% margin', '+1pp Y/Y'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 22, notes: ['2% margin', '+5pp Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 120 },
      },
      i18n: {
        zh: {
          period: '2026 财年第一季度',
          periodNote: '截至 2026 年 3 月',
          revenue: {
            notes: [
              '同比 +24%',
              '由于源图分别四舍五入 Deliveries、Mobility 和 Financial Services，分项收入合计为 $954M。',
              '按需 GMV：$6.1B，同比 +24%。集团月交易用户数：52M，同比 +16%。',
            ],
            items: [
              { id: 'deliveries', label: '配送', notes: ['同比 +23%', '经调整利润率 17%', '同比 +2 个百分点'] },
              { id: 'mobility', label: '出行', notes: ['同比 +19%', '经调整利润率 59%', '同比 +2 个百分点'] },
              { id: 'financial_services', label: '金融服务', notes: ['同比 +43%', '经调整利润率 (16%)', '同比 +24 个百分点'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { id: 'ga', label: '一般及行政', notes: ['占收入 13%', '同比 (2 个百分点)'] },
                { id: 'rnd', label: '研发', notes: ['占收入 13%', '同比 (3 个百分点)'] },
                { id: 'sm', label: '销售与营销', notes: ['占收入 10%', '同比 (1 个百分点)'] },
                { id: 'other_opex', label: '其他', notes: ['占收入 6%', '同比 +2 个百分点'] },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: { items: [{ id: 'other_income', label: '其他' }] },
          profit: {
            gross: { label: '毛利润', notes: ['毛利率 43%', '同比 +1 个百分点'] },
            operating: { label: '营业利润', notes: ['利润率 2%', '同比 +5 个百分点'] },
            net: { label: '净利润' },
          },
        },
      },
    }
,
{
  "key": "grab-q2-fy26",
  "company": "Grab",
  "period": "Q2 FY26",
  "periodNote": "",
  "currency": "$",
  "unit": "M",
  "decimals": 0,
  "sourceImage": "input/processed/grab-q2-fy26.png",
  "roundingTolerance": 2,
  "revenue": {
    "total": 997,
    "notes": [
      "+22% Y/Y",
      "Source rounding: segments sum to $996M; revenue less cost of revenue is $435M vs displayed gross profit $434M; gross profit less operating expenses is $18M vs displayed operating profit $19M; operating profit plus Other and Tax benefit is $235M vs displayed net profit $234M."
    ],
    "items": [
      {
        "id": "deliveries",
        "label": "Deliveries",
        "value": 531,
        "notes": [
          "+21% Y/Y",
          "18% adjusted margin",
          "+4pp Y/Y"
        ]
      },
      {
        "id": "mobility",
        "label": "Mobility",
        "value": 331,
        "notes": [
          "+12% Y/Y",
          "58% adjusted margin",
          "+2pp Y/Y"
        ]
      },
      {
        "id": "financial_services",
        "label": "Financial Services",
        "value": 134,
        "notes": [
          "+59% Y/Y",
          "(11%) adjusted margin",
          "+20pp Y/Y"
        ]
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 562,
      "notes": []
    },
    "operatingExpenses": {
      "total": 416,
      "items": [
        {
          "id": "ga",
          "label": "G&A",
          "value": 139,
          "notes": [
            "14% of revenue",
            "(0pp) Y/Y"
          ]
        },
        {
          "id": "rnd",
          "label": "R&D",
          "value": 103,
          "notes": [
            "10% of revenue",
            "(3pp) Y/Y"
          ]
        },
        {
          "id": "sm",
          "label": "S&M",
          "value": 102,
          "notes": [
            "10% of revenue",
            "(1pp) Y/Y"
          ]
        },
        {
          "id": "other_opex",
          "label": "Other",
          "value": 72,
          "notes": [
            "7% of revenue",
            "+4pp Y/Y"
          ]
        }
      ]
    }
  },
  "otherIncome": {
    "total": 216,
    "items": [
      {
        "id": "other_income",
        "label": "Other",
        "value": 173,
        "notes": []
      },
      {
        "id": "tax_benefit",
        "label": "Tax benefit",
        "value": 43,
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
      "value": 434,
      "notes": [
        "44% margin",
        "+0pp Y/Y"
      ]
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 19,
      "notes": [
        "2% margin",
        "+1pp Y/Y"
      ]
    },
    "net": {
      "id": "net_profit",
      "label": "Net profit",
      "value": 234,
      "notes": []
    }
  },
  "operatingMetrics": [
    {
      "id": "on_demand_gmv",
      "label": "On-Demand GMV",
      "value": "6.4",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$6.4B",
      "quote": "On-Demand GMV\n$6.4B\n+21% Y/Y",
      "basis": "unspecified",
      "notes": [
        "+21% Y/Y"
      ],
      "anchor": {
        "type": "image-box",
        "box": [
          65,
          1125,
          380,
          164
        ]
      }
    },
    {
      "id": "group_mtus",
      "label": "Group MTUs",
      "value": "54000000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "54M",
      "quote": "Group MTUs\n54M\n+17% Y/Y",
      "basis": "unspecified",
      "notes": [
        "+17% Y/Y"
      ],
      "anchor": {
        "type": "image-box",
        "box": [
          454,
          1125,
          333,
          164
        ]
      }
    }
  ],
  "i18n": {
    "zh": {
      "period": "2026 财年第二季度",
      "revenue": {
        "items": [
          {
            "id": "deliveries",
            "label": "配送",
            "notes": [
              "同比 +21%",
              "经调整利润率 18%",
              "同比 +4 个百分点"
            ]
          },
          {
            "id": "mobility",
            "label": "出行",
            "notes": [
              "同比 +12%",
              "经调整利润率 58%",
              "同比 +2 个百分点"
            ]
          },
          {
            "id": "financial_services",
            "label": "金融服务",
            "notes": [
              "同比 +59%",
              "经调整利润率 (11%)",
              "同比 +20 个百分点"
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
              "id": "ga",
              "label": "一般及行政",
              "notes": [
                "占收入 14%",
                "同比 (0 个百分点)"
              ]
            },
            {
              "id": "rnd",
              "label": "研发",
              "notes": [
                "占收入 10%",
                "同比 (3 个百分点)"
              ]
            },
            {
              "id": "sm",
              "label": "销售与营销",
              "notes": [
                "占收入 10%",
                "同比 (1 个百分点)"
              ]
            },
            {
              "id": "other_opex",
              "label": "其他",
              "notes": [
                "占收入 7%",
                "同比 +4 个百分点"
              ]
            }
          ]
        }
      },
      "otherIncome": {
        "items": [
          {
            "id": "other_income",
            "label": "其他",
            "notes": []
          },
          {
            "id": "tax_benefit",
            "label": "税收收益",
            "notes": []
          }
        ]
      },
      "profit": {
        "gross": {
          "label": "毛利润",
          "notes": [
            "毛利率 44%",
            "同比 +0 个百分点"
          ]
        },
        "operating": {
          "label": "营业利润",
          "notes": [
            "利润率 2%",
            "同比 +1 个百分点"
          ]
        },
        "net": {
          "label": "净利润",
          "notes": []
        }
      },
      "operatingMetrics": [
        {
          "id": "on_demand_gmv",
          "label": "按需 GMV",
          "notes": [
            "同比 +21%"
          ]
        },
        {
          "id": "group_mtus",
          "label": "集团 MTUs",
          "notes": [
            "同比 +17%"
          ]
        }
      ]
    }
  }
},
{
  "key": "grab-q3-fy26",
  "company": "Grab",
  "period": "Q3 FY26",
  "periodNote": "",
  "currency": "$",
  "unit": "M",
  "decimals": 0,
  "sourceImage": "input/processed/grab-q3-fy26.png",
  "roundingTolerance": 1,
  "revenue": {
    "total": 1112,
    "notes": [
      "+27% Y/Y",
      "Group revenue includes the separately reported Others segment, which is absent from the source chart."
    ],
    "items": [
      {
        "id": "deliveries",
        "label": "Deliveries",
        "value": 561,
        "notes": [
          "+21% Y/Y",
          "22% adjusted margin",
          "+5pp Y/Y"
        ]
      },
      {
        "id": "mobility",
        "label": "Mobility",
        "value": 349,
        "notes": [
          "+10% Y/Y",
          "59% adjusted margin",
          "+2pp Y/Y"
        ]
      },
      {
        "id": "financial_services",
        "label": "Financial Services",
        "value": 201,
        "notes": [
          "+124% Y/Y",
          "6% adjusted margin",
          "+37pp Y/Y"
        ]
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 595,
      "notes": []
    },
    "tax": {
      "id": "tax",
      "label": "Tax",
      "value": 26,
      "notes": []
    },
    "operatingExpenses": {
      "total": 409,
      "items": [
        {
          "id": "ga",
          "label": "G&A",
          "value": 147,
          "notes": [
            "13% of revenue",
            "(1pp) Y/Y"
          ]
        },
        {
          "id": "sm",
          "label": "S&M",
          "value": 107,
          "notes": [
            "10% of revenue",
            "(1pp) Y/Y"
          ]
        },
        {
          "id": "rnd",
          "label": "R&D",
          "value": 98,
          "notes": [
            "9% of revenue",
            "(3pp) Y/Y"
          ]
        },
        {
          "id": "other_opex",
          "label": "Other",
          "value": 57,
          "notes": [
            "5% of revenue",
            "+1pp Y/Y"
          ]
        }
      ]
    }
  },
  "otherExpenses": {
    "total": 64,
    "items": [
      {
        "id": "other_expense",
        "label": "Other",
        "value": 64,
        "notes": []
      }
    ]
  },
  "profit": {
    "gross": {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 517,
      "notes": [
        "46% margin",
        "+3pp Y/Y"
      ]
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 108,
      "notes": [
        "10% margin",
        "+7pp Y/Y"
      ]
    },
    "net": {
      "id": "net_profit",
      "label": "Net profit",
      "value": 18,
      "notes": []
    }
  },
  "operatingMetrics": [
    {
      "id": "on_demand_gmv",
      "label": "On-Demand GMV",
      "value": "6.8",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$6.8B",
      "basis": "unspecified",
      "notes": [
        "+18% Y/Y"
      ],
      "quote": "On-Demand GMV\n$6.8B\n+18% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          65,
          1125,
          380,
          164
        ]
      }
    },
    {
      "id": "group_mtus",
      "label": "Group MTUs",
      "value": "57000000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "57M",
      "basis": "unspecified",
      "notes": [
        "+20% Y/Y"
      ],
      "quote": "Group MTUs\n57M\n+20% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          454,
          1125,
          333,
          164
        ]
      }
    }
  ],
  "i18n": {
    "zh": {
      "period": "2026 财年第三季度",
      "revenue": {
        "notes": [
          "同比 +27%",
          "集团收入还包含财报单列的其他分部收入，原图未画出该分部。"
        ],
        "items": [
          {
            "id": "deliveries",
            "label": "配送",
            "notes": [
              "同比 +21%",
              "经调整利润率 22%",
              "同比 +5 个百分点"
            ]
          },
          {
            "id": "mobility",
            "label": "出行",
            "notes": [
              "同比 +10%",
              "经调整利润率 59%",
              "同比 +2 个百分点"
            ]
          },
          {
            "id": "financial_services",
            "label": "金融服务",
            "notes": [
              "同比 +124%",
              "经调整利润率 6%",
              "同比 +37 个百分点"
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
        "tax": {
          "id": "tax",
          "label": "所得税",
          "notes": []
        },
        "operatingExpenses": {
          "items": [
            {
              "id": "ga",
              "label": "一般及行政",
              "notes": [
                "占收入 13%",
                "同比 (1 个百分点)"
              ]
            },
            {
              "id": "sm",
              "label": "销售与营销",
              "notes": [
                "占收入 10%",
                "同比 (1 个百分点)"
              ]
            },
            {
              "id": "rnd",
              "label": "研发",
              "notes": [
                "占收入 9%",
                "同比 (3 个百分点)"
              ]
            },
            {
              "id": "other_opex",
              "label": "其他",
              "notes": [
                "占收入 5%",
                "同比 +1 个百分点"
              ]
            }
          ]
        }
      },
      "otherExpenses": {
        "items": [
          {
            "id": "other_expense",
            "label": "其他",
            "notes": []
          }
        ]
      },
      "profit": {
        "gross": {
          "id": "gross_profit",
          "label": "毛利润",
          "notes": [
            "毛利率 46%",
            "同比 +3 个百分点"
          ]
        },
        "operating": {
          "id": "operating_profit",
          "label": "营业利润",
          "notes": [
            "利润率 10%",
            "同比 +7 个百分点"
          ]
        },
        "net": {
          "id": "net_profit",
          "label": "净利润",
          "notes": []
        }
      },
      "operatingMetrics": [
        {
          "id": "on_demand_gmv",
          "label": "按需 GMV",
          "notes": [
            "同比 +18%"
          ]
        },
        {
          "id": "group_mtus",
          "label": "集团月交易用户数",
          "notes": [
            "同比 +20%"
          ]
        }
      ]
    }
  }
}
  );
})(window);
