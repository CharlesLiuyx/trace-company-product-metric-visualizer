/* Pure income-statement SSOT records. Financial data only — Sankey view
 * geometry stays in data/datasets/chime-q4-fy25.js. Format: data/schema.md. */
(function (global) {
  'use strict';

  const ssot = (global.INCOME_STATEMENT_SSOT = global.INCOME_STATEMENT_SSOT || {
    schemaVersion: 1,
    records: [],
  });

  ssot.records.push(
    {
      key: 'chime-q1-fy26',
      company: 'Chime',
      period: 'Q1 FY26',
      periodNote: 'Quarter ended Mar. 31, 2026',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/chime-q1-fy26.png',
      roundingTolerance: 1.1,
      revenue: {
        total: 647,
        notes: ['+25% Y/Y', 'Reported revenue was $647.387M; source chart rounds to $647M.'],
        items: [
          { id: 'payment_revenue', label: 'Payment revenue', value: 433, notes: ['+16% Y/Y in the source chart; SEC reporting gives +15% Y/Y from unrounded revenue.', 'Interchange-based fees'] },
          { id: 'platform_related_revenue', label: 'Platform-related revenue', value: 215, notes: ['+50% Y/Y', 'Credit Builder, MyPay, SpotMe'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 67 },
        operatingExpenses: {
          total: 534,
          items: [
            { id: 'marketing', label: 'Marketing', value: 165, notes: ['26% of revenue', '(0pp) Y/Y'] },
            { id: 'technology', label: 'Technology', value: 110, notes: ['17% of revenue', '+2pp Y/Y'] },
            { id: 'operations', label: 'Operations', value: 95, notes: ['15% of revenue', '(0pp) Y/Y'] },
            { id: 'transaction_risk_losses', label: 'Transaction and risk losses', value: 89, notes: ['14% of revenue', '(7pp) Y/Y'] },
            { id: 'ga', label: 'G&A', value: 71, notes: ['11% of revenue', '+2pp Y/Y'] },
            { id: 'da', label: 'D&A', value: 4, notes: ['1% of revenue', '(0pp) Y/Y'] },
          ],
        },
        tax: { label: 'Tax', value: 0, notes: ['The $0.455M tax provision rounds to $0M and has no separate source-chart node.'] },
      },
      otherIncome: {
        total: 8,
        items: [{ id: 'interest', label: 'Interest', value: 8, notes: ['Source chart label; SEC reports $7.748M of other income, net, primarily interest income.'] }],
      },
      otherExpenses: {
        total: 0,
        items: [],
      },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 580, notes: ['90% margin', '+1pp Y/Y'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 46, notes: ['7% margin', '+9pp Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 53, notes: ['8% margin', '+6pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2026 财年第一季度',
          periodNote: '截至 2026 年 3 月 31 日的季度',
          revenue: {
            notes: ['同比 +25%', '报告收入为 $647.387M；来源图四舍五入为 $647M。'],
            items: [
              { id: 'payment_revenue', label: '支付收入', notes: ['来源图为同比 +16%；SEC 按未四舍五入收入披露为同比 +15%。', '基于交换费'] },
              { id: 'platform_related_revenue', label: '平台相关收入', notes: ['同比 +50%', 'Credit Builder、MyPay、SpotMe'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { id: 'marketing', label: '营销', notes: ['占收入 26%', '同比 (0 个百分点)'] },
                { id: 'technology', label: '技术', notes: ['占收入 17%', '同比 +2 个百分点'] },
                { id: 'operations', label: '运营', notes: ['占收入 15%', '同比 (0 个百分点)'] },
                { id: 'transaction_risk_losses', label: '交易与风险损失', notes: ['占收入 14%', '同比 (7 个百分点)'] },
                { id: 'ga', label: '一般及行政', notes: ['占收入 11%', '同比 +2 个百分点'] },
                { id: 'da', label: '折旧与摊销', notes: ['占收入 1%', '同比 (0 个百分点)'] },
              ],
            },
            tax: { label: '税费', notes: ['$0.455M 税费四舍五入为 $0M，来源图未显示单独节点。'] },
          },
          otherIncome: {
            items: [{ id: 'interest', label: '利息', notes: ['来源图标签；SEC 披露其他收入净额为 $7.748M，主要为利息收入。'] }],
          },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 90%', '同比 +1 个百分点'] },
            operating: { label: '营业利润', notes: ['利润率 7%', '同比 +9 个百分点'] },
            net: { label: '净利润', notes: ['利润率 8%', '同比 +6 个百分点'] },
          },
        },
      },
    },
    {
      key: 'chime-q4-fy25',
      company: 'Chime',
      period: 'Q4 FY25',
      periodNote: 'Quarter ended Dec. 31, 2025',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/chime-q4-fy25.png',
      roundingTolerance: 1.1,
      revenue: {
        total: 596,
        notes: ['+26% Y/Y', 'Reported revenue was $596.358M; source chart rounds to $596M.'],
        items: [
          { id: 'payment_revenue', label: 'Payment revenue', value: 396, notes: ['+17% Y/Y', 'Interchange-based fees'] },
          { id: 'platform_related_revenue', label: 'Platform-related revenue', value: 200, notes: ['+47% Y/Y', 'Credit Builder, MyPay, SpotMe'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 66 },
        operatingExpenses: {
          total: 584,
          items: [
            { id: 'marketing', label: 'Marketing', value: 164, notes: ['28% of revenue', '(2pp) Y/Y'] },
            { id: 'technology', label: 'Technology', value: 111, notes: ['19% of revenue', '+2pp Y/Y'] },
            { id: 'ga', label: 'G&A', value: 109, notes: ['18% of revenue', '+8pp Y/Y'] },
            { id: 'transaction_risk_losses', label: 'Transaction and risk losses', value: 103, notes: ['17% of revenue', '(2pp) Y/Y'] },
            { id: 'operations', label: 'Operations', value: 93, notes: ['16% of revenue', '(1pp) Y/Y'] },
            { id: 'da', label: 'D&A', value: 4, notes: ['1% of revenue', '(0pp) Y/Y'] },
          ],
        },
        tax: { label: 'Tax', value: 0 },
      },
      otherIncome: {
        total: 0,
        items: [],
      },
      otherExpenses: {
        total: 0,
        items: [],
      },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 530, notes: ['89% margin', '+1pp Y/Y'] },
        operating: { id: 'operating_loss', label: 'Operating loss', value: -54, notes: ['(9%) margin', '(3pp) Y/Y'] },
        net: {
          id: 'operating_loss',
          label: 'Operating loss',
          value: -54,
          notes: ['No separate net income line is shown in the source chart.'],
        },
      },
      i18n: {
        zh: {
          period: '2025 财年第四季度',
          periodNote: '截至 2025 年 12 月 31 日的季度',
          revenue: {
            notes: ['同比 +26%', '报告收入为 $596.358M；来源图四舍五入为 $596M。'],
            items: [
              { id: 'payment_revenue', label: '支付收入', notes: ['同比 +17%', '基于交换费'] },
              { id: 'platform_related_revenue', label: '平台相关收入', notes: ['同比 +47%', 'Credit Builder、MyPay、SpotMe'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { id: 'marketing', label: '营销', notes: ['占收入 28%', '同比 (2 个百分点)'] },
                { id: 'technology', label: '技术', notes: ['占收入 19%', '同比 +2 个百分点'] },
                { id: 'ga', label: '一般及行政', notes: ['占收入 18%', '同比 +8 个百分点'] },
                { id: 'transaction_risk_losses', label: '交易与风险损失', notes: ['占收入 17%', '同比 (2 个百分点)'] },
                { id: 'operations', label: '运营', notes: ['占收入 16%', '同比 (1 个百分点)'] },
                { id: 'da', label: '折旧与摊销', notes: ['占收入 1%', '同比 (0 个百分点)'] },
              ],
            },
            tax: { label: '税费' },
          },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 89%', '同比 +1 个百分点'] },
            operating: { label: '营业亏损', notes: ['利润率 (9%)', '同比 (3 个百分点)'] },
            net: { label: '营业亏损', notes: ['来源图未单独显示净利润项目。'] },
          },
        },
      },
    },
    {
      key: 'chime-q3-fy25',
      company: 'Chime',
      period: 'Q3 FY25',
      periodNote: 'Quarter ended Sep. 30, 2025',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/chime-q3-fy25.png',
      roundingTolerance: 1.1,
      revenue: {
        total: 544,
        notes: ['+29% Y/Y'],
        items: [
          { id: 'payment_revenue', label: 'Payment revenue', value: 363, notes: ['+16% Y/Y', 'Interchange-based fees'] },
          { id: 'platform_related_revenue', label: 'Platform-related revenue', value: 180, notes: ['+65% Y/Y', 'Credit Builder, MyPay, SpotMe'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 69 },
        operatingExpenses: {
          total: 539,
          items: [
            { id: 'marketing', label: 'Marketing', value: 154, notes: ['28% of revenue', '(6pp) Y/Y'] },
            { id: 'technology', label: 'Technology', value: 124, notes: ['23% of revenue', '+4pp Y/Y'] },
            { id: 'transaction_risk_losses', label: 'Transaction and risk losses', value: 97, notes: ['18% of revenue', '+5pp Y/Y'] },
            { id: 'operations', label: 'Operations', value: 84, notes: ['15% of revenue', '(1pp) Y/Y'] },
            { id: 'ga', label: 'G&A', value: 77, notes: ['14% of revenue', '+3pp Y/Y'] },
            { id: 'da', label: 'D&A', value: 4, notes: ['1% of revenue', '(0pp) Y/Y'] },
          ],
        },
        tax: { label: 'Tax', value: 0 },
      },
      otherIncome: {
        total: 0,
        items: [],
      },
      otherExpenses: {
        total: 0,
        items: [],
      },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 474, notes: ['87% margin', '(0pp) Y/Y'] },
        operating: { id: 'operating_loss', label: 'Operating loss', value: -65, notes: ['(12%) margin', '(5pp) Y/Y'] },
        net: {
          id: 'operating_loss',
          label: 'Operating loss',
          value: -65,
          notes: ['No separate net income line is shown in the source chart.'],
        },
      },
      i18n: {
        zh: {
          period: '2025 财年第三季度',
          periodNote: '截至 2025 年 9 月 30 日的季度',
          revenue: {
            notes: ['同比 +29%'],
            items: [
              { id: 'payment_revenue', label: '支付收入', notes: ['同比 +16%', '基于交换费'] },
              { id: 'platform_related_revenue', label: '平台相关收入', notes: ['同比 +65%', 'Credit Builder、MyPay、SpotMe'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { id: 'marketing', label: '营销', notes: ['占收入 28%', '同比 (6 个百分点)'] },
                { id: 'technology', label: '技术', notes: ['占收入 23%', '同比 +4 个百分点'] },
                { id: 'transaction_risk_losses', label: '交易与风险损失', notes: ['占收入 18%', '同比 +5 个百分点'] },
                { id: 'operations', label: '运营', notes: ['占收入 15%', '同比 (1 个百分点)'] },
                { id: 'ga', label: '一般及行政', notes: ['占收入 14%', '同比 +3 个百分点'] },
                { id: 'da', label: '折旧与摊销', notes: ['占收入 1%', '同比 (0 个百分点)'] },
              ],
            },
            tax: { label: '税费' },
          },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 87%', '同比 (0 个百分点)'] },
            operating: { label: '营业亏损', notes: ['利润率 (12%)', '同比 (5 个百分点)'] },
            net: { label: '营业亏损', notes: ['来源图未单独显示净利润项目。'] },
          },
        },
      },
    }
  );
})(window);

/* Source contribution: chime-q2-fy26. */
(function(global){global.INCOME_STATEMENT_SSOT.records.push({
  "key": "chime-q2-fy26",
  "company": "Chime",
  "period": "Q2 FY26",
  "currency": "$",
  "unit": "M",
  "decimals": 0,
  "sourceImage": "input/processed/chime-q2-fy26.png",
  "roundingTolerance": 1.5,
  "notes": [
    "Amounts and captions are transcribed from the source infographic; displayed totals may differ from sums because each amount is independently rounded.",
    "Transaction Margin",
    "73%",
    "+4pp Y/Y",
    "Active Members",
    "10.4M",
    "+20% Y/Y",
    "ARPAM",
    "$260",
    "+6% Y/Y",
    "ARPAM = Average Revenue per Active Member"
  ],
  "revenue": {
    "total": 670,
    "notes": [
      "+27% Y/Y"
    ],
    "items": [
      {
        "id": "payment_revenue",
        "label": "Payment revenue",
        "value": 430,
        "notes": [
          "+21% Y/Y"
        ]
      },
      {
        "id": "platform_related_revenue",
        "label": "Platform-related revenue",
        "value": 240,
        "notes": [
          "+48% Y/Y"
        ]
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 75,
      "notes": []
    },
    "operatingExpenses": {
      "total": 573,
      "items": [
        {
          "id": "marketing",
          "label": "Marketing",
          "value": 164,
          "notes": [
            "Marketing ($164M)",
            "25% of revenue",
            "(11pp) Y/Y"
          ]
        },
        {
          "id": "technology",
          "label": "Technology",
          "value": 112,
          "notes": [
            "Technology ($112M)",
            "17% of revenue",
            "(101pp) Y/Y"
          ]
        },
        {
          "id": "operations",
          "label": "Operations",
          "value": 110,
          "notes": [
            "Operations ($110M)",
            "16% of revenue",
            "(22pp) Y/Y"
          ]
        },
        {
          "id": "transaction_risk_losses",
          "label": "Transaction and risk losses",
          "value": 103,
          "notes": [
            "15% of revenue",
            "(3pp) Y/Y"
          ]
        },
        {
          "id": "ga",
          "label": "G&A",
          "value": 80,
          "notes": [
            "G&A ($80M)",
            "12% of revenue",
            "(41pp) Y/Y"
          ]
        },
        {
          "id": "da",
          "label": "D&A",
          "value": 4,
          "notes": [
            "D&A ($4M)",
            "1% of revenue",
            "(0pp) Y/Y"
          ]
        }
      ]
    }
  },
  "profit": {
    "gross": {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 595,
      "notes": [
        "89% margin",
        "+2pp Y/Y"
      ]
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 22,
      "notes": [
        "3% margin",
        "+179pp Y/Y"
      ]
    },
    "net": {
      "id": "net_profit",
      "label": "Net profit",
      "value": 28,
      "notes": [
        "4% margin",
        "+179pp Y/Y"
      ]
    }
  },
  "otherIncome": {
    "total": 7,
    "items": [
      {
        "id": "interest",
        "label": "Interest",
        "value": 7,
        "notes": []
      }
    ]
  },
  "otherExpenses": {
    "total": 0,
    "items": []
  },
  "i18n": {
    "zh": {
      "period": "2026 财年第二季度",
      "notes": [
        "Amounts和captions are transcribed from the source infographic；displayed totals may differ from sums because each amount is independently rounded.",
        "交易利润率",
        "73%",
        "同比 +4 个百分点",
        "活跃会员",
        "10.4M",
        "同比 +20%",
        "ARPAM",
        "$260",
        "同比 +6%",
        "ARPAM = 每名活跃会员平均收入"
      ],
      "revenue": {
        "notes": [
          "同比 +27%"
        ],
        "items": [
          {
            "label": "Payment 收入",
            "notes": [
              "同比 +21%"
            ]
          },
          {
            "label": "Platform-related 收入",
            "notes": [
              "同比 +48%"
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "label": "收入成本",
          "notes": []
        },
        "operatingExpenses": {
          "items": [
            {
              "label": "市场营销",
              "notes": [
                "市场营销 ($164M)",
                "占收入 25%",
                "同比 (11 个百分点)"
              ]
            },
            {
              "label": "技术",
              "notes": [
                "技术 ($112M)",
                "占收入 17%",
                "同比 (101 个百分点)"
              ]
            },
            {
              "label": "运营",
              "notes": [
                "运营 ($110M)",
                "占收入 16%",
                "同比 (22 个百分点)"
              ]
            },
            {
              "label": "Transaction和risk losses",
              "notes": [
                "占收入 15%",
                "同比 (3 个百分点)"
              ]
            },
            {
              "label": "管理费用",
              "notes": [
                "管理费用 ($80M)",
                "占收入 12%",
                "同比 (41 个百分点)"
              ]
            },
            {
              "label": "折旧与摊销",
              "notes": [
                "折旧与摊销 ($4M)",
                "占收入 1%",
                "同比 (0 个百分点)"
              ]
            }
          ]
        }
      },
      "profit": {
        "gross": {
          "label": "毛利润",
          "notes": [
            "利润率 89%",
            "同比 +2 个百分点"
          ]
        },
        "operating": {
          "label": "营业利润",
          "notes": [
            "利润率 3%",
            "同比 +179 个百分点"
          ]
        },
        "net": {
          "label": "净利润",
          "notes": [
            "利润率 4%",
            "同比 +179 个百分点"
          ]
        }
      },
      "otherIncome": {
        "items": [
          {
            "label": "利息",
            "notes": []
          }
        ]
      },
      "otherExpenses": {
        "items": []
      }
    }
  }
});
/* Source contribution: chime-q3-fy26. */
global.INCOME_STATEMENT_SSOT.records.push({
  "key": "chime-q3-fy26",
  "company": "Chime",
  "period": "Q3 FY26",
  "currency": "$",
  "unit": "M",
  "decimals": 0,
  "sourceImage": "input/processed/chime-q3-fy26.png",
  "notes": [
    "Payment revenue growth follows the infographic. Chime reports a different growth rate in its quarterly filing.",
    "Other is the inflow shown in the infographic. Chime presents other income and tax expense separately."
  ],
  "revenue": {
    "items": [
      {
        "id": "payment_revenue",
        "label": "Payment revenue",
        "notes": [
          "+21% Y/Y",
          "Interchange-based fees"
        ],
        "value": 444
      },
      {
        "id": "platform_related_revenue",
        "label": "Platform-related revenue",
        "notes": [
          "+52% Y/Y",
          "Credit Builder, MyPay, SpotMe"
        ],
        "value": 274
      }
    ],
    "notes": [
      "+32% Y/Y"
    ],
    "total": 718
  },
  "costs": {
    "costOfRevenue": {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "notes": [],
      "value": 72
    },
    "operatingExpenses": {
      "items": [
        {
          "id": "marketing",
          "label": "Marketing",
          "notes": [
            "23% of revenue",
            "(5pp) Y/Y"
          ],
          "value": 168
        },
        {
          "id": "technology",
          "label": "Technology",
          "notes": [
            "17% of revenue",
            "(6pp) Y/Y"
          ],
          "value": 119
        },
        {
          "id": "operations",
          "label": "Operations",
          "notes": [
            "15% of revenue",
            "(1pp) Y/Y"
          ],
          "value": 105
        },
        {
          "id": "transaction_risk_losses",
          "label": "Transaction and risk losses",
          "notes": [
            "16% of revenue",
            "(2pp) Y/Y"
          ],
          "value": 116
        },
        {
          "id": "ga",
          "label": "G&A",
          "notes": [
            "14% of revenue",
            "(0pp) Y/Y"
          ],
          "value": 99
        },
        {
          "id": "da",
          "label": "D&A",
          "notes": [
            "1% of revenue",
            "(0pp) Y/Y"
          ],
          "value": 5
        }
      ],
      "total": 612
    }
  },
  "otherIncome": {
    "items": [
      {
        "id": "other",
        "label": "Other",
        "notes": [],
        "value": 10
      }
    ],
    "total": 10
  },
  "profit": {
    "gross": {
      "id": "gross_profit",
      "label": "Gross profit",
      "notes": [
        "90% margin",
        "+3pp Y/Y"
      ],
      "value": 646
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "notes": [
        "5% margin",
        "+17pp Y/Y"
      ],
      "value": 34
    },
    "net": {
      "id": "net_profit",
      "label": "Net profit",
      "notes": [
        "6% margin",
        "+16pp Y/Y"
      ],
      "value": 44
    }
  },
  "operatingMetrics": [
    {
      "id": "transaction_margin",
      "label": "Transaction Margin",
      "value": "74",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "74%",
      "basis": "unspecified",
      "notes": [
        "+5pp Y/Y"
      ],
      "quote": "Transaction Margin\n74%\n+5pp Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          36,
          1164,
          379,
          149
        ]
      }
    },
    {
      "id": "active_members",
      "label": "Active Members",
      "value": "10900000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "10.9M",
      "basis": "unspecified",
      "notes": [
        "+20% Y/Y"
      ],
      "quote": "Active Members\n10.9M\n+20% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          428,
          1164,
          346,
          149
        ]
      }
    },
    {
      "id": "arpam",
      "label": "ARPAM",
      "value": "0.270",
      "unit": "K",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$270",
      "basis": "unspecified",
      "notes": [
        "+10% Y/Y"
      ],
      "quote": "ARPAM\n$270\n+10% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          786,
          1164,
          148,
          149
        ]
      }
    }
  ],
  "i18n": {
    "zh": {
      "period": "2026 财年第三季度",
      "notes": [
        "支付收入同比增速按原图录入。Chime 的季度报告披露了不同的增速。",
        "“其他”沿用原图的流入画法。Chime 将其他收入和所得税费用分开披露。"
      ],
      "revenue": {
        "items": [
          {
            "id": "payment_revenue",
            "label": "支付收入",
            "notes": [
              "同比 +21%",
              "交换手续费"
            ]
          },
          {
            "id": "platform_related_revenue",
            "label": "平台相关收入",
            "notes": [
              "同比 +52%",
              "信用建设服务、MyPay、SpotMe"
            ]
          }
        ],
        "notes": [
          "同比 +32%"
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
              "id": "marketing",
              "label": "市场营销",
              "notes": [
                "占收入 23%",
                "同比下降 5 个百分点"
              ]
            },
            {
              "id": "technology",
              "label": "技术",
              "notes": [
                "占收入 17%",
                "同比下降 6 个百分点"
              ]
            },
            {
              "id": "operations",
              "label": "运营",
              "notes": [
                "占收入 15%",
                "同比下降 1 个百分点"
              ]
            },
            {
              "id": "transaction_risk_losses",
              "label": "交易和风险损失",
              "notes": [
                "占收入 16%",
                "同比下降 2 个百分点"
              ]
            },
            {
              "id": "ga",
              "label": "一般及行政费用",
              "notes": [
                "占收入 14%",
                "同比下降 0 个百分点"
              ]
            },
            {
              "id": "da",
              "label": "折旧及摊销",
              "notes": [
                "占收入 1%",
                "同比下降 0 个百分点"
              ]
            }
          ]
        }
      },
      "otherIncome": {
        "items": [
          {
            "id": "other",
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
            "毛利率 90%",
            "同比 +3 个百分点"
          ]
        },
        "operating": {
          "id": "operating_profit",
          "label": "营业利润",
          "notes": [
            "营业利润率 5%",
            "同比 +17 个百分点"
          ]
        },
        "net": {
          "id": "net_profit",
          "label": "净利润",
          "notes": [
            "净利率 6%",
            "同比 +16 个百分点"
          ]
        }
      },
      "operatingMetrics": [
        {
          "id": "transaction_margin",
          "label": "交易利润率",
          "notes": [
            "同比 +5 个百分点"
          ]
        },
        {
          "id": "active_members",
          "label": "活跃会员",
          "notes": [
            "同比 +20%"
          ]
        },
        {
          "id": "arpam",
          "label": "ARPAM",
          "notes": [
            "同比 +10%"
          ]
        }
      ]
    }
  }
});
})(window);
