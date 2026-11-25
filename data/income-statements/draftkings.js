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
      key: 'draftkings-q1-fy26',
      company: 'DraftKings',
      period: 'Q1 FY26',
      periodNote: 'Three months ended Mar. 31, 2026',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/draftkings-q1-fy26.png',
      roundingTolerance: 1.5,
      revenue: {
        total: 1646,
        notes: ['+17% Y/Y'],
        items: [
          { id: 'online_gaming', label: 'Online Gaming', value: 1095, notes: ['+24% Y/Y'] },
          { id: 'gaming_software', label: 'Gaming Software', value: 461, notes: ['+9% Y/Y'] },
          { id: 'other_revenue', label: 'Other', value: 90, notes: ['(13%) Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 949 },
        operatingExpenses: {
          total: 691,
          items: [
            { id: 'sm', label: 'S&M', value: 402, notes: ['24% of revenue', '+0pp Y/Y'] },
            { id: 'ga', label: 'G&A', value: 166, notes: ['10% of revenue', '(2pp) Y/Y'] },
            { id: 'rnd', label: 'R&D', value: 123, notes: ['7% of revenue', '+0pp Y/Y'] },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 0 },
      },
      otherIncome: {
        total: 15,
        items: [{ id: 'other_income', label: 'Other', value: 15 }],
      },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 697, notes: ['42% margin', '+2pp Y/Y'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 6, notes: ['0% margin', '+4pp Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 21, notes: ['1% margin', '+4pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2026 财年第一季度',
          periodNote: '截至 2026 年 3 月 31 日的三个月',
          revenue: {
            notes: ['同比 +17%'],
            items: [
              { id: 'online_gaming', label: '在线博彩', notes: ['同比 +24%'] },
              { id: 'gaming_software', label: '游戏软件', notes: ['同比 +9%'] },
              { id: 'other_revenue', label: '其他', notes: ['同比 (13%)'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { id: 'sm', label: '销售与市场', notes: ['占收入 24%', '同比 +0 个百分点'] },
                { id: 'ga', label: '管理费用', notes: ['占收入 10%', '同比 (2 个百分点)'] },
                { id: 'rnd', label: '研发', notes: ['占收入 7%', '同比 +0 个百分点'] },
              ],
            },
            tax: { label: '税费' },
          },
          otherIncome: { items: [{ id: 'other_income', label: '其他' }] },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 42%', '同比 +2 个百分点'] },
            operating: { label: '营业利润', notes: ['利润率 0%', '同比 +4 个百分点'] },
            net: { label: '净利润', notes: ['利润率 1%', '同比 +4 个百分点'] },
          },
        },
      },
    },
    {
      key: 'draftkings-q4-fy25',
      company: 'DraftKings',
      period: 'Q4 FY25',
      periodNote: 'Three months ended Dec. 31, 2025',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/draftkings-q4-fy25.png',
      roundingTolerance: 1.5,
      revenue: {
        total: 1989,
        notes: ['+43% Y/Y'],
        items: [
          { id: 'online_gaming', label: 'Online Gaming', value: 1351, notes: ['+64% Y/Y'] },
          { id: 'gaming_software', label: 'Gaming Software', value: 500, notes: ['+17% Y/Y'] },
          { id: 'other_revenue', label: 'Other', value: 138, notes: ['(3%) Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 1075 },
        operatingExpenses: {
          total: 763,
          items: [
            { id: 'sm', label: 'S&M', value: 443, notes: ['22% of revenue', '(4pp) Y/Y'] },
            { id: 'ga', label: 'G&A', value: 187, notes: ['9% of revenue', '(6pp) Y/Y'] },
            { id: 'rnd', label: 'R&D', value: 134, notes: ['7% of revenue', '(1pp) Y/Y'] },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 10 },
      },
      otherIncome: { total: 0, items: [] },
      otherExpenses: {
        total: 5,
        items: [{ id: 'other_expense', label: 'Other', value: 5 }],
      },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 915, notes: ['46% margin', '+6pp Y/Y'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 152, notes: ['8% of revenue', '+18pp Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 136, notes: ['7% of revenue', '+17pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2025 财年第四季度',
          periodNote: '截至 2025 年 12 月 31 日的三个月',
          revenue: {
            notes: ['同比 +43%'],
            items: [
              { id: 'online_gaming', label: '在线博彩', notes: ['同比 +64%'] },
              { id: 'gaming_software', label: '游戏软件', notes: ['同比 +17%'] },
              { id: 'other_revenue', label: '其他', notes: ['同比 (3%)'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { id: 'sm', label: '销售与市场', notes: ['占收入 22%', '同比 (4 个百分点)'] },
                { id: 'ga', label: '管理费用', notes: ['占收入 9%', '同比 (6 个百分点)'] },
                { id: 'rnd', label: '研发', notes: ['占收入 7%', '同比 (1 个百分点)'] },
              ],
            },
            tax: { label: '税费' },
          },
          otherExpenses: { items: [{ id: 'other_expense', label: '其他' }] },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 46%', '同比 +6 个百分点'] },
            operating: { label: '营业利润', notes: ['占收入 8%', '同比 +18 个百分点'] },
            net: { label: '净利润', notes: ['占收入 7%', '同比 +17 个百分点'] },
          },
        },
      },
    },
    {
      key: 'draftkings-q3-fy25',
      company: 'DraftKings',
      period: 'Q3 FY25',
      periodNote: 'Three months ended Sep. 30, 2025',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/draftkings-q3-fy25.png',
      roundingTolerance: 1.5,
      revenue: {
        total: 1144,
        notes: ['+4% Y/Y'],
        items: [
          { id: 'online_gaming', label: 'Online Gaming', value: 596, notes: ['(9%) Y/Y'] },
          { id: 'gaming_software', label: 'Gaming Software', value: 451, notes: ['+25% Y/Y'] },
          { id: 'other_revenue', label: 'Other', value: 97, notes: ['+25% Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 784 },
        operatingExpenses: {
          total: 632,
          items: [
            { id: 'sm', label: 'S&M', value: 360, notes: ['32% of revenue', '+0pp Y/Y'] },
            { id: 'ga', label: 'G&A', value: 157, notes: ['14% of revenue', '(5pp) Y/Y'] },
            { id: 'rnd', label: 'R&D', value: 115, notes: ['10% of revenue', '+1pp Y/Y'] },
          ],
        },
        tax: { label: 'Tax', value: 0 },
      },
      otherIncome: { total: 0, items: [] },
      otherExpenses: { total: 0, items: [] },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 360, notes: ['31% margin', '(1pp) Y/Y'] },
        operating: { id: 'operating_loss', label: 'Operating loss', value: -272, notes: ['(24%) margin', '+3pp Y/Y'] },
        net: {
          id: 'operating_loss',
          label: 'Operating loss',
          value: -272,
          notes: ['No separate net income line is shown in the source chart.'],
        },
      },
      i18n: {
        zh: {
          period: '2025 财年第三季度',
          periodNote: '截至 2025 年 9 月 30 日的三个月',
          revenue: {
            notes: ['同比 +4%'],
            items: [
              { id: 'online_gaming', label: '在线博彩', notes: ['同比 (9%)'] },
              { id: 'gaming_software', label: '游戏软件', notes: ['同比 +25%'] },
              { id: 'other_revenue', label: '其他', notes: ['同比 +25%'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { id: 'sm', label: '销售与市场', notes: ['占收入 32%', '同比 +0 个百分点'] },
                { id: 'ga', label: '管理费用', notes: ['占收入 14%', '同比 (5 个百分点)'] },
                { id: 'rnd', label: '研发', notes: ['占收入 10%', '同比 +1 个百分点'] },
              ],
            },
            tax: { label: '税费' },
          },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 31%', '同比 (1 个百分点)'] },
            operating: { label: '营业亏损', notes: ['利润率 (24%)', '同比 +3 个百分点'] },
            net: { label: '营业亏损', notes: ['来源图未单独显示净利润项目。'] },
          },
        },
      },
    },
    {
      "key": "draftkings-q2-fy26",
      "company": "DraftKings",
      "period": "Q2 FY26",
      "periodNote": "",
      "currency": "$",
      "unit": "M",
      "decimals": 0,
      "sourceImage": "input/processed/draftkings-q2-fy26.png",
      "roundingTolerance": 1.5,
      "revenue": {
        "total": 1443,
        "notes": [
          "(5%) Y/Y"
        ],
        "items": [
          {
            "id": "online_gaming",
            "label": "Online Gaming",
            "value": 892,
            "notes": [
              "(11%) Y/Y"
            ]
          },
          {
            "id": "gaming_software",
            "label": "Gaming Software",
            "value": 462,
            "notes": [
              "+8% Y/Y"
            ]
          },
          {
            "id": "other_revenue",
            "label": "Other",
            "value": 89,
            "notes": [
              "+5% Y/Y"
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "id": "cost_of_revenue",
          "label": "Cost of revenue",
          "value": 892
        },
        "operatingExpenses": {
          "total": 620,
          "items": [
            {
              "id": "sm",
              "label": "S&M",
              "value": 323,
              "notes": [
                "22% of revenue",
                "+7pp Y/Y"
              ]
            },
            {
              "id": "ga",
              "label": "G&A",
              "value": 169,
              "notes": [
                "12% of revenue",
                "+1pp Y/Y"
              ]
            },
            {
              "id": "rnd",
              "label": "R&D",
              "value": 128,
              "notes": [
                "9% of revenue",
                "+2pp Y/Y"
              ]
            }
          ]
        },
        "tax": {
          "label": "Tax",
          "value": 0
        }
      },
      "otherIncome": {
        "total": 0,
        "items": []
      },
      "otherExpenses": {
        "total": 0,
        "items": []
      },
      "profit": {
        "gross": {
          "id": "gross_profit",
          "label": "Gross profit",
          "value": 551,
          "notes": [
            "38% margin",
            "(5pp) Y/Y"
          ]
        },
        "operating": {
          "id": "operating_loss",
          "label": "Operating loss",
          "value": -68,
          "notes": [
            "(5%) margin",
            "(15pp) Y/Y"
          ]
        },
        "net": {
          "id": "operating_loss",
          "label": "Operating loss",
          "value": -68,
          "notes": [
            "No separate net income line is shown in the source chart."
          ]
        }
      },
      "i18n": {
        "zh": {
          "period": "2026 财年第二季度",
          "periodNote": "",
          "revenue": {
            "notes": [
              "同比 (5%)"
            ],
            "items": [
              {
                "id": "online_gaming",
                "label": "在线博彩",
                "notes": [
                  "同比 (11%)"
                ]
              },
              {
                "id": "gaming_software",
                "label": "游戏软件",
                "notes": [
                  "同比 +8%"
                ]
              },
              {
                "id": "other_revenue",
                "label": "其他",
                "notes": [
                  "同比 +5%"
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
                  "label": "销售与市场",
                  "notes": [
                    "占收入 22%",
                    "同比 +7 个百分点"
                  ]
                },
                {
                  "id": "ga",
                  "label": "管理费用",
                  "notes": [
                    "占收入 12%",
                    "同比 +1 个百分点"
                  ]
                },
                {
                  "id": "rnd",
                  "label": "研发",
                  "notes": [
                    "占收入 9%",
                    "同比 +2 个百分点"
                  ]
                }
              ]
            },
            "tax": {
              "label": "税费"
            }
          },
          "profit": {
            "gross": {
              "label": "毛利润",
              "notes": [
                "利润率 38%",
                "同比 (5 个百分点)"
              ]
            },
            "operating": {
              "label": "营业亏损",
              "notes": [
                "利润率 (5%)",
                "同比 (15 个百分点)"
              ]
            },
            "net": {
              "label": "营业亏损",
              "notes": [
                "来源图未单独显示净利润项目。"
              ]
            }
          }
        }
      },
      "sourceNotes": [
        "The source ends at operating loss; no separate net income or tax line is reported.",
        "Displayed financial amounts have a 1M rounding residual between gross profit, operating loss and operating expenses.",
        "MUPs: 3.6M; +9% Y/Y. ARPMUP: $132; (13%) Y/Y. MUP = Monthly Unique Players; ARPMUP = Average Revenue per MUP."
      ]
    },
    {
      "key": "draftkings-q3-fy26",
      "company": "DraftKings",
      "period": "Q3 FY26",
      "periodNote": "",
      "currency": "$",
      "unit": "M",
      "decimals": 0,
      "sourceImage": "input/processed/draftkings-q3-fy26.png",
      "roundingTolerance": 1.5,
      "revenue": {
        "total": 1329,
        "notes": [
          "+16% Y/Y"
        ],
        "items": [
          {
            "id": "online_gaming",
            "label": "Online Gaming",
            "value": 784,
            "notes": [
              "+31% Y/Y"
            ]
          },
          {
            "id": "gaming_software",
            "label": "Gaming Software",
            "value": 461,
            "notes": [
              "+2% Y/Y"
            ]
          },
          {
            "id": "other_revenue",
            "label": "Other",
            "value": 85,
            "notes": [
              "(13%) Y/Y"
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "id": "cost_of_revenue",
          "label": "Cost of revenue",
          "value": 900
        },
        "operatingExpenses": {
          "total": 922,
          "items": [
            {
              "id": "sm",
              "label": "S&M",
              "value": 606,
              "notes": [
                "46% of revenue",
                "+14pp Y/Y"
              ]
            },
            {
              "id": "ga",
              "label": "G&A",
              "value": 179,
              "notes": [
                "13% of revenue",
                "(0pp) Y/Y"
              ]
            },
            {
              "id": "rnd",
              "label": "R&D",
              "value": 137,
              "notes": [
                "10% of revenue",
                "+0pp Y/Y"
              ]
            }
          ]
        },
        "tax": {
          "label": "Tax",
          "value": 0
        }
      },
      "otherIncome": {
        "total": 0,
        "items": []
      },
      "otherExpenses": {
        "total": 0,
        "items": []
      },
      "profit": {
        "gross": {
          "id": "gross_profit",
          "label": "Gross profit",
          "value": 429,
          "notes": [
            "32% margin",
            "+1pp Y/Y"
          ]
        },
        "operating": {
          "id": "operating_loss",
          "label": "Operating loss",
          "value": -493,
          "notes": [
            "(37%) margin",
            "(13pp) Y/Y"
          ]
        },
        "net": {
          "availability": "not-reported",
          "value": null,
          "label": "Net result not reported",
          "notes": [
            "Source ends at operating loss."
          ]
        }
      },
      "operatingMetrics": [
        {
          "id": "mups",
          "label": "MUPs",
          "value": "4100000",
          "unit": "count",
          "currency": null,
          "comparison": "eq",
          "literal": "4.1M",
          "basis": "unspecified",
          "notes": [
            "+13% Y/Y"
          ],
          "quote": "MUPs\n4.1M\n+13% Y/Y",
          "anchor": {
            "type": "image-box",
            "box": [
              193,
              1119,
              160,
              159
            ]
          }
        },
        {
          "id": "arpmup",
          "label": "ARPMUP",
          "value": "0.109",
          "unit": "K",
          "currency": "USD",
          "comparison": "eq",
          "literal": "$109",
          "basis": "unspecified",
          "notes": [
            "+3% Y/Y"
          ],
          "quote": "ARPMUP\n$109\n+3% Y/Y",
          "anchor": {
            "type": "image-box",
            "box": [
              358,
              1116,
              312,
              165
            ]
          }
        }
      ],
      "sourceNotes": [
        "Displayed revenue components sum to $1,330M versus the displayed total of $1,329M, consistent with rounding.",
        "MUP = Monthly Unique Players",
        "ARPMUP = Average Revenue per MUP"
      ],
      "i18n": {
        "zh": {
          "period": "2026 财年第三季度",
          "periodNote": "",
          "revenue": {
            "notes": [
              "同比 +16%"
            ],
            "items": [
              {
                "id": "online_gaming",
                "label": "在线博彩",
                "notes": [
                  "同比 +31%"
                ]
              },
              {
                "id": "gaming_software",
                "label": "游戏软件",
                "notes": [
                  "同比 +2%"
                ]
              },
              {
                "id": "other_revenue",
                "label": "其他",
                "notes": [
                  "同比 (13%)"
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
                    "占收入 46%",
                    "同比 +14 个百分点"
                  ]
                },
                {
                  "id": "ga",
                  "label": "管理费用",
                  "notes": [
                    "占收入 13%",
                    "同比 (0 个百分点)"
                  ]
                },
                {
                  "id": "rnd",
                  "label": "研发",
                  "notes": [
                    "占收入 10%",
                    "同比 +0 个百分点"
                  ]
                }
              ]
            },
            "tax": {
              "label": "税费"
            }
          },
          "profit": {
            "gross": {
              "id": "gross_profit",
              "label": "毛利润",
              "notes": [
                "利润率 32%",
                "同比 +1 个百分点"
              ]
            },
            "operating": {
              "id": "operating_loss",
              "label": "营业亏损",
              "notes": [
                "利润率 (37%)",
                "同比 (13 个百分点)"
              ]
            },
            "net": {
              "label": "未披露净损益",
              "notes": [
                "原图仅列至营业亏损。"
              ]
            }
          },
          "operatingMetrics": [
            {
              "id": "mups",
              "label": "月独立玩家",
              "notes": [
                "同比 +13%"
              ]
            },
            {
              "id": "arpmup",
              "label": "每位玩家平均收入",
              "notes": [
                "同比 +3%"
              ]
            }
          ]
        }
      }
    }
  );
})(window);
