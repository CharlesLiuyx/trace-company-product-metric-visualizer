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
      key: 'global-payments-q3-fy25',
      company: 'Global Payments',
      period: 'Q3 FY25',
      periodNote: 'Ending Sep. 2025',
      currency: '$',
      unit: 'B',
      decimals: 1,
      sourceImage: 'input/processed/global-payments-q3-fy25.png',
      roundingTolerance: 0.002,
      revenue: {
        total: 2.007637,
        notes: ['+0% Y/Y in the source infographic'],
        items: [
          { id: 'americas', label: 'Americas', value: 1.583629, notes: ['(2%) Y/Y'] },
          { id: 'europe', label: 'Europe', value: 0.351147, notes: ['+9% Y/Y'] },
          { id: 'asia_pacific', label: 'Asia Pacific', value: 0.072861, notes: ['+9% Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: {
          label: 'Cost of revenue not separately shown',
          value: 0,
          notes: ['The source flows revenue directly to operating profit and operating expenses.'],
        },
        operatingExpenses: {
          total: 1.573514,
          items: [
            {
              id: 'sga',
              label: 'SG&A',
              value: 1.016832,
              notes: ['51% of revenue', '(2pp) Y/Y'],
            },
            {
              id: 'cost_of_service',
              label: 'Cost of service',
              value: 0.556682,
              notes: ['28% of revenue', '+2pp Y/Y'],
            },
          ],
        },
        tax: {
          id: 'tax',
          label: 'Tax',
          value: 0.199309,
        },
      },
      operatingOtherIncome: {
        total: 0.343891,
        items: [
          {
            id: 'business_dispositions',
            label: 'Business dispositions',
            value: 0.343891,
            notes: ['Gain on business dispositions represented as $0.3B in the source infographic.'],
          },
        ],
      },
      otherIncome: {
        total: 0.225663,
        items: [
          {
            id: 'other',
            label: 'Other',
            value: 0.225663,
            notes: [
              'Balancing aggregation of interest and other income, equity-method income, and discontinued operations represented as $0.2B in the source infographic.',
            ],
          },
        ],
      },
      otherExpenses: {
        total: 0.143773,
        items: [
          {
            id: 'interest',
            label: 'Interest',
            value: 0.143773,
            notes: ['Interest and other expense represented as ($0.1B) in the source infographic.'],
          },
        ],
      },
      profit: {
        gross: {
          label: 'Gross profit not separately shown',
          value: 2.007637,
          notes: ['No separate gross-profit stage appears in the source infographic.'],
        },
        operating: {
          id: 'operating_profit',
          label: 'Operating profit',
          value: 0.778014,
          notes: ['39% margin', '+17pp Y/Y'],
        },
        net: {
          id: 'net_profit',
          label: 'Net profit',
          value: 0.660595,
          notes: ['33% margin', '+16pp Y/Y'],
        },
      },
      i18n: {
        zh: {
          period: '2025 财年第三季度',
          periodNote: '截至 2025 年 9 月',
          revenue: {
            notes: ['源图标注同比持平'],
            items: [
              { label: '美洲', notes: ['同比下降 2%'] },
              { label: '欧洲', notes: ['同比 +9%'] },
              { label: '亚太地区', notes: ['同比 +9%'] },
            ],
          },
          costs: {
            costOfRevenue: {
              label: '未单列收入成本',
              notes: ['源图将收入直接分流至营业利润和运营费用。'],
            },
            operatingExpenses: {
              items: [
                { label: '销售、一般及行政费用', notes: ['占收入 51%', '同比下降 2 个百分点'] },
                { label: '服务成本', notes: ['占收入 28%', '同比 +2 个百分点'] },
              ],
            },
            tax: { label: '所得税' },
          },
          operatingOtherIncome: {
            items: [
              { label: '业务处置', notes: ['源图以 3 亿美元展示业务处置收益。'] },
            ],
          },
          otherIncome: {
            items: [
              {
                label: '其他',
                notes: ['源图将利息及其他收入、权益法收益和终止经营影响汇总为 2 亿美元的桥接项。'],
              },
            ],
          },
          otherExpenses: {
            items: [
              { label: '利息', notes: ['利息及其他费用在源图中显示为（1 亿美元）。'] },
            ],
          },
          profit: {
            gross: { label: '未单列毛利润', notes: ['源图未显示单独的毛利润阶段。'] },
            operating: { label: '营业利润', notes: ['利润率 39%', '同比 +17 个百分点'] },
            net: { label: '净利润', notes: ['利润率 33%', '同比 +16 个百分点'] },
          },
        },
      },
    },
    {
      key: 'global-payments-q4-fy25',
      company: 'Global Payments',
      period: 'Q4 FY25',
      periodNote: 'Ending Dec. 2025',
      currency: '$',
      unit: 'B',
      decimals: 1,
      sourceImage: 'input/processed/global-payments-q4-fy25.png',
      roundingTolerance: 0.002,
      revenue: {
        total: 1.896765,
        notes: ['+6% Y/Y in the source infographic'],
        items: [
          {
            id: 'merchants_solutions',
            label: 'Merchants Solutions',
            value: 1.896765,
            notes: ['+6% Y/Y'],
          },
        ],
      },
      costs: {
        costOfRevenue: {
          label: 'Cost of revenue not separately shown',
          value: 0,
          notes: ['The source flows revenue directly to operating profit and operating expenses.'],
        },
        operatingExpenses: {
          total: 1.681435,
          items: [
            {
              id: 'sga',
              label: 'SG&A',
              value: 1.091918,
              notes: ['58% of revenue', '+14pp Y/Y'],
            },
            {
              id: 'cost_of_service',
              label: 'Cost of service',
              value: 0.557343,
              notes: ['29% of revenue', '(12pp) Y/Y'],
            },
            {
              id: 'other_operating_expense',
              label: 'Other operating expense',
              value: 0.032174,
              notes: ['Net loss on business dispositions; displayed as $32M in the source.'],
            },
          ],
        },
        tax: {
          label: 'Tax expense',
          value: 0,
          notes: ['The source shows a tax benefit rather than tax expense.'],
        },
      },
      otherIncome: {
        total: 0.146602,
        notes: [
          'The source infographic aggregates non-operating, equity-method, discontinued-operations, and noncontrolling-interest effects into its Other bridge so the displayed flow reconciles to attributable net income.',
        ],
        items: [
          {
            id: 'other',
            label: 'Other',
            value: 0.113977,
            notes: ['Balancing aggregation represented as $0.1B in the source infographic.'],
          },
          {
            id: 'tax_benefit',
            label: 'Tax benefit',
            value: 0.032625,
            notes: ['Displayed as $32M in the source infographic.'],
          },
        ],
      },
      otherExpenses: {
        total: 0.144408,
        items: [
          {
            id: 'interest',
            label: 'Interest',
            value: 0.144408,
            notes: ['Net interest and other expense represented as ($0.1B) in the source infographic.'],
          },
        ],
      },
      profit: {
        gross: {
          label: 'Gross profit not separately shown',
          value: 1.896765,
          notes: ['No separate gross-profit stage appears in the source infographic.'],
        },
        operating: {
          id: 'operating_profit',
          label: 'Operating profit',
          value: 0.21533,
          notes: ['11% margin', '(11pp) Y/Y'],
        },
        net: {
          id: 'net_profit',
          label: 'Net profit',
          value: 0.217524,
          notes: ['12% margin', '(5pp) Y/Y'],
        },
      },
      i18n: {
        zh: {
          period: '2025 财年第四季度',
          periodNote: '截至 2025 年 12 月',
          revenue: {
            notes: ['源图标注同比 +6%'],
            items: [
              { label: '商户解决方案', notes: ['同比 +6%'] },
            ],
          },
          costs: {
            costOfRevenue: {
              label: '未单列收入成本',
              notes: ['源图将收入直接分流至营业利润和运营费用。'],
            },
            operatingExpenses: {
              items: [
                { label: '销售、一般及行政费用', notes: ['占收入 58%', '同比 +14 个百分点'] },
                { label: '服务成本', notes: ['占收入 29%', '同比 (12 个百分点)'] },
                { label: '其他运营费用', notes: ['业务处置净损失；源图显示为 3,200 万美元。'] },
              ],
            },
            tax: {
              label: '所得税费用',
              notes: ['源图显示所得税收益，而非所得税费用。'],
            },
          },
          otherIncome: {
            notes: ['源图将非经营项目、权益法收益、终止经营及非控股权益影响合并进“其他”桥接项，以勾稽归属于 Global Payments 的净利润。'],
            items: [
              { label: '其他', notes: ['源图以 1 亿美元展示的平衡聚合项。'] },
              { label: '所得税收益', notes: ['源图显示为 3,200 万美元。'] },
            ],
          },
          otherExpenses: {
            items: [
              { label: '利息', notes: ['净利息及其他费用在源图中显示为（1 亿美元）。'] },
            ],
          },
          profit: {
            gross: { label: '未单列毛利润', notes: ['源图未显示单独的毛利润阶段。'] },
            operating: { label: '营业利润', notes: ['利润率 11%', '同比 (11 个百分点)'] },
            net: { label: '净利润', notes: ['利润率 12%', '同比 (5 个百分点)'] },
          },
        },
      },
    },
    {
      "key": "global-payments-q3-fy26",
      "company": "Global Payments",
      "period": "Q3 FY26",
      "periodNote": "Ending Sep. 2026",
      "currency": "$",
      "unit": "B",
      "decimals": 1,
      "sourceImage": "input/processed/global-payments-q3-fy26.png",
      "roundingTolerance": 2e-06,
      "revenue": {
        "total": 3.306284,
        "notes": [
          "+64% Y/Y"
        ],
        "items": [
          {
            "id": "enterprise",
            "label": "Enterprise",
            "value": 0.836277,
            "notes": [
              "+435% Y/Y"
            ]
          },
          {
            "id": "platforms",
            "label": "Platforms",
            "value": 0.633566,
            "notes": [
              "+123% Y/Y"
            ]
          },
          {
            "id": "smb",
            "label": "SBM",
            "value": 1.663924,
            "notes": [
              "+21% Y/Y",
              "The infographic prints SBM. The 10-Q segment name is SMB."
            ]
          },
          {
            "id": "other",
            "label": "Other",
            "value": 0.172517,
            "notes": [
              "(17%) Y/Y"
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
          "total": 3.060053,
          "items": [
            {
              "id": "sga",
              "label": "SG&A",
              "value": 1.763352,
              "notes": [
                "53% of revenue",
                "+2pp Y/Y"
              ]
            },
            {
              "id": "cost_of_service",
              "label": "Cost of service",
              "value": 1.296701,
              "notes": [
                "39% of revenue",
                "+12pp Y/Y"
              ]
            }
          ]
        },
        "tax": {
          "label": "Income tax expense",
          "value": 0
        }
      },
      "otherIncome": {
        "total": 0.066749,
        "items": [
          {
            "id": "tax_benefit",
            "label": "Tax",
            "value": 0.066749,
            "notes": [
              "The source depicts the income tax benefit as an inflow."
            ]
          }
        ]
      },
      "otherExpenses": {
        "total": 0.242168,
        "items": [
          {
            "id": "interest",
            "label": "Interest",
            "value": 0.242168,
            "notes": [
              "The amount matches total nonoperating expense, net of interest and other income."
            ]
          }
        ]
      },
      "profit": {
        "gross": {
          "label": "Gross profit not separately shown",
          "value": 3.306284
        },
        "operating": {
          "id": "operating_profit",
          "label": "Operating profit",
          "value": 0.246231,
          "notes": [
            "7% margin",
            "(31pp) Y/Y"
          ]
        },
        "net": {
          "id": "net_profit",
          "label": "Net profit",
          "value": 0.070812,
          "notes": [
            "2% margin",
            "(20pp) Y/Y",
            "This amount matches income from continuing operations after tax and before equity-method income."
          ]
        }
      },
      "i18n": {
        "zh": {
          "period": "2026 财年第三季度",
          "periodNote": "截至 2026 年 9 月",
          "revenue": {
            "notes": [
              "同比 +64%"
            ],
            "items": [
              {
                "id": "enterprise",
                "label": "企业客户",
                "notes": [
                  "同比 +435%"
                ]
              },
              {
                "id": "platforms",
                "label": "平台",
                "notes": [
                  "同比 +123%"
                ]
              },
              {
                "id": "smb",
                "label": "中小企业",
                "notes": [
                  "同比 +21%",
                  "原图写作 SBM，10-Q 的分部名称为 SMB。"
                ]
              },
              {
                "id": "other",
                "label": "其他",
                "notes": [
                  "同比下降 17%"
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
                  "id": "sga",
                  "label": "销售、一般及行政费用",
                  "notes": [
                    "占收入 53%",
                    "同比 +2 个百分点"
                  ]
                },
                {
                  "id": "cost_of_service",
                  "label": "服务成本",
                  "notes": [
                    "占收入 39%",
                    "同比 +12 个百分点"
                  ]
                }
              ]
            },
            "tax": {
              "label": "所得税费用"
            }
          },
          "otherIncome": {
            "items": [
              {
                "id": "tax_benefit",
                "label": "所得税收益",
                "notes": [
                  "原图将所得税收益画作流入。"
                ]
              }
            ]
          },
          "otherExpenses": {
            "items": [
              {
                "id": "interest",
                "label": "利息",
                "notes": [
                  "该金额对应扣除利息及其他收入后的非经营净费用。"
                ]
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
                "利润率 7%",
                "同比下降 31 个百分点"
              ]
            },
            "net": {
              "id": "net_profit",
              "label": "净利润",
              "notes": [
                "利润率 2%",
                "同比下降 20 个百分点",
                "该金额对应扣税后、计入权益法收益前的持续经营利润。"
              ]
            }
          }
        }
      }
    }
  );
})(window);
