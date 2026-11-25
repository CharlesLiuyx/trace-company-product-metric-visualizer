/* Pure income-statement SSOT records. Financial data only — Sankey view
 * geometry stays in data/datasets/tempus-ai-q4-fy25.js. Format: data/schema.md. */
(function (global) {
  'use strict';

  const ssot = (global.INCOME_STATEMENT_SSOT = global.INCOME_STATEMENT_SSOT || {
    schemaVersion: 1,
    records: [],
  });

  ssot.records.push(
    {
      key: 'tempus-ai-q3-fy25',
      company: 'Tempus AI',
      period: 'Q3 FY25',
      periodNote: 'Ending Sep. 2025',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/tempus-ai-q3-fy25.png',
      roundingTolerance: 1.1,
      revenue: {
        total: 334,
        notes: ['+85% Y/Y'],
        items: [
          {
            id: 'genomics_revenue',
            label: 'Genomics',
            value: 253,
            notes: ['Oncology & Hereditary', '61% gross margin', '+13pp Y/Y'],
          },
          {
            id: 'data_services',
            label: 'Data & Services',
            value: 81,
            notes: ['68% gross margin', '(8pp) Y/Y'],
          },
        ],
      },
      costs: {
        costOfRevenue: {
          id: 'cost_of_revenue',
          label: 'Cost of revenue',
          value: 124,
          notes: ['The displayed Genomics and Data & Services detail rounds to $125M.'],
          items: [
            { id: 'genomics_cost', label: 'Genomics', value: 99 },
            { id: 'data_services_cost', label: 'Data & Services', value: 26 },
          ],
        },
        operatingExpenses: {
          total: 271,
          items: [
            { id: 'rnd', label: 'R&D', value: 45, notes: ['15% of revenue', '(1pp) Y/Y'] },
            { id: 'technology_rnd', label: 'Technology R&D', value: 38, notes: ['12% of revenue', '(5pp) Y/Y'] },
            { id: 'sga', label: 'SG&A', value: 188, notes: ['61% of revenue', '+5pp Y/Y'] },
          ],
        },
        tax: { label: 'Tax', value: 0, notes: ['No separate tax line is shown in the source chart.'] },
      },
      otherIncome: { total: 0, items: [] },
      otherExpenses: { total: 0, items: [] },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 210, notes: ['68% margin', '+9pp Y/Y'] },
        operating: { id: 'operating_loss', label: 'Operating loss', value: -61, notes: ['(20%) margin', '+10pp Y/Y'] },
        net: {
          id: 'operating_loss',
          label: 'Operating loss',
          value: -61,
          notes: ['No separate net income or net loss line is shown in the source chart.'],
        },
      },
      i18n: {
        zh: {
          period: '2025 财年第三季度',
          periodNote: '截至 2025 年 9 月',
          revenue: {
            notes: ['同比 +85%'],
            items: [
              { id: 'genomics_revenue', label: '基因组学', notes: ['肿瘤与遗传病', '毛利率 61%', '同比 +13 个百分点'] },
              { id: 'data_services', label: '数据与服务', notes: ['毛利率 68%', '同比 (8 个百分点)'] },
            ],
          },
          costs: {
            costOfRevenue: {
              label: '收入成本',
              notes: ['来源图的基因组学与数据和服务明细经四舍五入合计为 1.25 亿美元。'],
              items: [
                { id: 'genomics_cost', label: '基因组学' },
                { id: 'data_services_cost', label: '数据与服务' },
              ],
            },
            operatingExpenses: {
              items: [
                { id: 'rnd', label: '研发', notes: ['占收入 15%', '同比 (1 个百分点)'] },
                { id: 'technology_rnd', label: '技术研发', notes: ['占收入 12%', '同比 (5 个百分点)'] },
                { id: 'sga', label: '销售、一般及行政费用', notes: ['占收入 61%', '同比 +5 个百分点'] },
              ],
            },
            tax: { label: '税费', notes: ['来源图未单独显示税费。'] },
          },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 68%', '同比 +9 个百分点'] },
            operating: { label: '营业亏损', notes: ['利润率 (20%)', '同比 +10 个百分点'] },
            net: { label: '营业亏损', notes: ['来源图未单独显示净利润或净亏损项目。'] },
          },
        },
      },
    },
    {
      key: 'tempus-ai-q1-fy26',
      company: 'Tempus AI',
      period: 'Q1 FY26',
      periodNote: 'Ending Mar. 2026',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/tempus-ai-q1-fy26.png',
      roundingTolerance: 0.15,
      revenue: {
        total: 348,
        notes: ['+36% Y/Y'],
        items: [
          {
            id: 'genomics_revenue',
            label: 'Genomics',
            value: 261,
            notes: ['Oncology & Hereditary', '61% gross margin', '+5pp Y/Y'],
          },
          {
            id: 'data_services',
            label: 'Data & Services',
            value: 87,
            notes: ['71% gross margin', '(3pp) Y/Y'],
          },
        ],
      },
      costs: {
        costOfRevenue: {
          id: 'cost_of_revenue',
          label: 'Cost of revenue',
          value: 126,
          items: [
            { id: 'genomics_cost', label: 'Genomics', value: 101 },
            { id: 'data_services_cost', label: 'Data & Services', value: 25 },
          ],
        },
        operatingExpenses: {
          total: 307,
          items: [
            { id: 'rnd', label: 'R&D', value: 48, notes: ['14% of revenue', '+0pp Y/Y'] },
            { id: 'technology_rnd', label: 'Technology R&D', value: 46, notes: ['13% of revenue', '+0pp) Y/Y'] },
            { id: 'sga', label: 'SG&A', value: 213, notes: ['61% of revenue', '+1pp Y/Y'] },
          ],
        },
        tax: { label: 'Tax', value: 0, notes: ['No separate tax line is shown in the source chart.'] },
      },
      otherIncome: { total: 0, items: [] },
      otherExpenses: { total: 0, items: [] },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 222, notes: ['64% margin', '+3pp Y/Y'] },
        operating: { id: 'operating_loss', label: 'Operating loss', value: -85, notes: ['(24%) margin', '+3pp Y/Y'] },
        net: {
          id: 'operating_loss',
          label: 'Operating loss',
          value: -85,
          notes: ['No separate net income or net loss line is shown in the source chart.'],
        },
      },
      i18n: {
        zh: {
          period: '2026 财年第一季度',
          periodNote: '截至 2026 年 3 月',
          revenue: {
            notes: ['同比 +36%'],
            items: [
              { id: 'genomics_revenue', label: '基因组学', notes: ['肿瘤与遗传病', '毛利率 61%', '同比 +5 个百分点'] },
              { id: 'data_services', label: '数据与服务', notes: ['毛利率 71%', '同比 (3 个百分点)'] },
            ],
          },
          costs: {
            costOfRevenue: {
              label: '收入成本',
              items: [
                { id: 'genomics_cost', label: '基因组学' },
                { id: 'data_services_cost', label: '数据与服务' },
              ],
            },
            operatingExpenses: {
              items: [
                { id: 'rnd', label: '研发', notes: ['占收入 14%', '同比 +0 个百分点'] },
                { id: 'technology_rnd', label: '技术研发', notes: ['占收入 13%', '同比 +0 个百分点'] },
                { id: 'sga', label: '销售、一般及行政费用', notes: ['占收入 61%', '同比 +1 个百分点'] },
              ],
            },
            tax: { label: '税费', notes: ['来源图未单独显示税费。'] },
          },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 64%', '同比 +3 个百分点'] },
            operating: { label: '营业亏损', notes: ['利润率 (24%)', '同比 +3 个百分点'] },
            net: { label: '营业亏损', notes: ['来源图未单独显示净利润或净亏损项目。'] },
          },
        },
      },
    },
    {
      key: 'tempus-ai-q2-fy26',
      company: 'Tempus AI',
      period: 'Q2 FY26',
      periodNote: 'Ending Jun. 2026',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/tempus-ai-q2-fy26.png',
      roundingTolerance: 1.1,
      revenue: {
        total: 382,
        notes: ['+22% Y/Y'],
        items: [
          {
            id: 'diagnostics',
            label: 'Diagnostics',
            value: 289,
            notes: ['Oncology & Hereditary', '63% gross margin', '+4pp Y/Y'],
          },
          {
            id: 'data_applications',
            label: 'Data & Applications',
            value: 93,
            notes: ['70% gross margin', '(3pp) Y/Y'],
          },
        ],
      },
      costs: {
        costOfRevenue: {
          id: 'cost_of_revenue',
          label: 'Cost of revenue',
          value: 136,
          items: [
            { id: 'diagnostics_cost', label: 'Diagnostics', value: 108 },
            { id: 'data_services_cost', label: 'Data & Services', value: 28 },
          ],
        },
        operatingExpenses: {
          total: 322,
          notes: ['The displayed R&D, Technology R&D, and SG&A detail rounds to $323M.'],
          items: [
            { id: 'rnd', label: 'R&D', value: 53, notes: ['14% of revenue', '+1pp Y/Y'] },
            { id: 'technology_rnd', label: 'Technology R&D', value: 44, notes: ['11% of revenue', '+1pp Y/Y'] },
            { id: 'sga', label: 'SG&A', value: 226, notes: ['59% of revenue', '+2pp Y/Y'] },
          ],
        },
        tax: { label: 'Tax', value: 0, notes: ['No separate tax line is shown in the source chart.'] },
      },
      otherIncome: { total: 0, items: [] },
      otherExpenses: { total: 0, items: [] },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 247, notes: ['64% margin', '+2pp Y/Y'] },
        operating: { id: 'operating_loss', label: 'Operating loss', value: -76, notes: ['(20%) margin', '(0pp) Y/Y'] },
        net: {
          id: 'operating_loss',
          label: 'Operating loss',
          value: -76,
          notes: ['No separate net income or net loss line is shown in the source chart.'],
        },
      },
      i18n: {
        zh: {
          period: '2026 财年第二季度',
          periodNote: '截至 2026 年 6 月',
          revenue: {
            notes: ['同比 +22%'],
            items: [
              { id: 'diagnostics', label: '诊断业务', notes: ['肿瘤与遗传病', '毛利率 63%', '同比 +4 个百分点'] },
              { id: 'data_applications', label: '数据与应用', notes: ['毛利率 70%', '同比 (3 个百分点)'] },
            ],
          },
          costs: {
            costOfRevenue: {
              label: '收入成本',
              items: [
                { id: 'diagnostics_cost', label: '诊断业务' },
                { id: 'data_services_cost', label: '数据与服务' },
              ],
            },
            operatingExpenses: {
              notes: ['来源图的研发、技术研发与销售、一般及行政费用明细经四舍五入合计为 3.23 亿美元。'],
              items: [
                { id: 'rnd', label: '研发', notes: ['占收入 14%', '同比 +1 个百分点'] },
                { id: 'technology_rnd', label: '技术研发', notes: ['占收入 11%', '同比 +1 个百分点'] },
                { id: 'sga', label: '销售、一般及行政费用', notes: ['占收入 59%', '同比 +2 个百分点'] },
              ],
            },
            tax: { label: '税费', notes: ['来源图未单独显示税费。'] },
          },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 64%', '同比 +2 个百分点'] },
            operating: { label: '营业亏损', notes: ['利润率 (20%)', '同比 (0 个百分点)'] },
            net: { label: '营业亏损', notes: ['来源图未单独显示净利润或净亏损项目。'] },
          },
        },
      },
    },
    {
      key: 'tempus-ai-q4-fy25',
      company: 'Tempus AI',
      period: 'Q4 FY25',
      periodNote: 'Ending Dec. 2025',
      currency: '$',
      unit: 'M',
      decimals: 0,
      sourceImage: 'input/processed/tempus-ai-q4-fy25.png',
      roundingTolerance: 1.1,
      revenue: {
        total: 367,
        notes: ['+83% Y/Y'],
        items: [
          {
            id: 'diagnostics',
            label: 'Diagnostics',
            value: 267,
            notes: ['Oncology & Hereditary', '61% gross margin', '+13pp Y/Y'],
          },
          {
            id: 'data_services',
            label: 'Data & Services',
            value: 100,
            notes: ['74% gross margin', '(6pp) Y/Y'],
          },
        ],
      },
      costs: {
        costOfRevenue: {
          id: 'cost_of_revenue',
          label: 'Cost of revenue',
          value: 129,
          notes: ['The displayed Genomics and Data & Services detail rounds to $130M.'],
          items: [
            { id: 'genomics', label: 'Genomics', value: 103 },
            { id: 'data_services_cost', label: 'Data & Services', value: 27 },
          ],
        },
        operatingExpenses: {
          total: 299,
          items: [
            { id: 'sga', label: 'SG&A', value: 209, notes: ['57% of revenue', '+1pp Y/Y'] },
            { id: 'rnd', label: 'R&D', value: 50, notes: ['14% of revenue', '(1pp) Y/Y'] },
            { id: 'technology_rnd', label: 'Technology R&D', value: 40, notes: ['11% of revenue', '(5pp) Y/Y'] },
          ],
        },
        tax: { label: 'Tax', value: 0, notes: ['No separate tax line is shown in the source chart.'] },
      },
      otherIncome: { total: 0, items: [] },
      otherExpenses: { total: 0, items: [] },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 238, notes: ['65% margin', '+4pp Y/Y'] },
        operating: { id: 'operating_loss', label: 'Operating loss', value: -61, notes: ['(17%) margin', '+9pp Y/Y'] },
        net: {
          id: 'operating_loss',
          label: 'Operating loss',
          value: -61,
          notes: ['No separate net income or net loss line is shown in the source chart.'],
        },
      },
      i18n: {
        zh: {
          period: '2025 财年第四季度',
          periodNote: '截至 2025 年 12 月',
          revenue: {
            notes: ['同比 +83%'],
            items: [
              { id: 'diagnostics', label: '诊断业务', notes: ['肿瘤和遗传病检测', '毛利率 61%', '同比 +13 个百分点'] },
              { id: 'data_services', label: '数据与服务', notes: ['毛利率 74%', '同比 (6 个百分点)'] },
            ],
          },
          costs: {
            costOfRevenue: {
              label: '收入成本',
              notes: ['来源图的基因组学与数据和服务明细经四舍五入合计为 1.30 亿美元。'],
              items: [
                { id: 'genomics', label: '基因组学' },
                { id: 'data_services_cost', label: '数据与服务' },
              ],
            },
            operatingExpenses: {
              items: [
                { id: 'sga', label: '销售、一般及行政费用', notes: ['占收入 57%', '同比 +1 个百分点'] },
                { id: 'rnd', label: '研发', notes: ['占收入 14%', '同比 (1 个百分点)'] },
                { id: 'technology_rnd', label: '技术研发', notes: ['占收入 11%', '同比 (5 个百分点)'] },
              ],
            },
            tax: { label: '税费', notes: ['来源图未单独显示税费。'] },
          },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 65%', '同比 +4 个百分点'] },
            operating: { label: '营业亏损', notes: ['利润率 (17%)', '同比 +9 个百分点'] },
            net: { label: '营业亏损', notes: ['来源图未单独显示净利润或净亏损项目。'] },
          },
        },
      },
    },
    {
      "key": "tempus-ai-q3-fy26",
      "company": "Tempus AI",
      "period": "Q3 FY26",
      "periodNote": "Ending Sep. 2026",
      "currency": "$",
      "unit": "M",
      "decimals": 0,
      "sourceImage": "input/processed/tempus-ai-q3-fy26.png",
      "roundingTolerance": 0.001,
      "revenue": {
        "total": 411.537,
        "notes": [
          "+23% Y/Y"
        ],
        "items": [
          {
            "id": "diagnostics",
            "label": "Diagnostics",
            "value": 303.47,
            "notes": [
              "+20% Y/Y",
              "Oncology & Hereditary",
              "62% gross margin",
              "+1pp Y/Y"
            ]
          },
          {
            "id": "data_applications",
            "label": "Data & Applications",
            "value": 108.067,
            "notes": [
              "+33% Y/Y",
              "72% gross margin",
              "+3pp Y/Y"
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "id": "cost_of_revenue",
          "label": "Cost of revenue",
          "value": 144.836,
          "items": [
            {
              "id": "diagnostics_cost",
              "label": "Diagnostics",
              "value": 114.042
            },
            {
              "id": "data_services_cost",
              "label": "Data & Services",
              "value": 30.794
            }
          ]
        },
        "operatingExpenses": {
          "total": 323.565,
          "items": [
            {
              "id": "rnd",
              "label": "R&D",
              "value": 46,
              "notes": [
                "11% of revenue",
                "(0pp) Y/Y"
              ]
            },
            {
              "id": "technology_rnd",
              "label": "Technology R&D",
              "value": 45.708,
              "notes": [
                "11% of revenue",
                "(2pp) Y/Y"
              ]
            },
            {
              "id": "sga",
              "label": "SG&A",
              "value": 231.857,
              "notes": [
                "56% of revenue",
                "+0pp Y/Y"
              ]
            }
          ]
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
          "value": 266.701,
          "notes": [
            "65% margin",
            "+2pp Y/Y"
          ]
        },
        "operating": {
          "id": "operating_loss",
          "label": "Operating loss",
          "value": -56.864,
          "notes": [
            "(14%) margin",
            "+4pp Y/Y"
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
          "id": "oncology_tests",
          "label": "Oncology tests",
          "literal": "101,500",
          "value": "101500",
          "unit": "count",
          "currency": null,
          "comparison": "eq",
          "basis": "unspecified",
          "notes": [
            "+32% Y/Y"
          ],
          "quote": "Oncology tests\n101,500\n+32% Y/Y",
          "anchor": {
            "type": "image-box",
            "box": [
              38,
              1192,
              420,
              158
            ]
          }
        },
        {
          "id": "hereditary_tests",
          "label": "Hereditary tests",
          "literal": "143,000",
          "value": "143000",
          "unit": "count",
          "currency": null,
          "comparison": "eq",
          "basis": "unspecified",
          "notes": [
            "+3% Y/Y"
          ],
          "quote": "Hereditary tests\n143,000\n+3% Y/Y",
          "anchor": {
            "type": "image-box",
            "box": [
              466,
              1190,
              380,
              163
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
              "同比 +23%"
            ],
            "items": [
              {
                "id": "diagnostics",
                "label": "诊断业务",
                "notes": [
                  "同比 +20%",
                  "肿瘤与遗传病",
                  "毛利率 62%",
                  "同比 +1 个百分点"
                ]
              },
              {
                "id": "data_applications",
                "label": "数据与应用",
                "notes": [
                  "同比 +33%",
                  "毛利率 72%",
                  "同比 +3 个百分点"
                ]
              }
            ]
          },
          "costs": {
            "costOfRevenue": {
              "id": "cost_of_revenue",
              "label": "收入成本",
              "items": [
                {
                  "id": "diagnostics_cost",
                  "label": "诊断业务"
                },
                {
                  "id": "data_services_cost",
                  "label": "数据与服务"
                }
              ]
            },
            "operatingExpenses": {
              "items": [
                {
                  "id": "rnd",
                  "label": "研发",
                  "notes": [
                    "占收入 11%",
                    "同比 (0 个百分点)"
                  ]
                },
                {
                  "id": "technology_rnd",
                  "label": "技术研发",
                  "notes": [
                    "占收入 11%",
                    "同比 (2 个百分点)"
                  ]
                },
                {
                  "id": "sga",
                  "label": "销售、一般及行政费用",
                  "notes": [
                    "占收入 56%",
                    "同比 +0 个百分点"
                  ]
                }
              ]
            }
          },
          "profit": {
            "gross": {
              "id": "gross_profit",
              "label": "毛利润",
              "notes": [
                "利润率 65%",
                "同比 +2 个百分点"
              ]
            },
            "operating": {
              "id": "operating_loss",
              "label": "营业亏损",
              "notes": [
                "利润率 (14%)",
                "同比 +4 个百分点"
              ]
            },
            "net": {
              "label": "原图未披露净损益",
              "notes": [
                "原图仅列至营业亏损。"
              ]
            }
          },
          "operatingMetrics": [
            {
              "id": "oncology_tests",
              "label": "肿瘤检测",
              "notes": [
                "同比 +32%"
              ]
            },
            {
              "id": "hereditary_tests",
              "label": "遗传病检测",
              "notes": [
                "同比 +3%"
              ]
            }
          ]
        }
      }
    },
  );
})(window);
