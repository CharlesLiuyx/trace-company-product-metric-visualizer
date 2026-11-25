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
      key: 'lenovo-q2-fy26',
      company: 'Lenovo',
      period: 'Q2 FY26',
      periodNote: 'Ending Oct. 2025',
      currency: '$',
      unit: 'B',
      decimals: 1,
      sourceImage: 'input/processed/lenovo-q2-fy26.png',
      // The publisher rounds the $2.5B operating-expense total and its four
      // displayed components independently: $1.1B + $0.8B + $0.6B + $0.2B.
      roundingTolerance: 0.25,
      revenue: {
        total: 20.5,
        notes: ['+15% Y/Y'],
        items: [
          { id: 'idg', label: 'IDG Intelligent Devices Group', value: 15.1, notes: ['+12% Y/Y', '7% operating margin'] },
          { id: 'isg', label: 'ISG Infrastructure Solutions Group', value: 4.1, notes: ['+24% Y/Y', '(1%) operating margin'] },
          { id: 'ssg', label: 'SSG Solutions & Services Group', value: 2.6, notes: ['+18% Y/Y', '22% operating margin'] },
          {
            id: 'eliminations',
            label: 'Eliminations',
            value: -1.3,
            notes: ['Shown as an eliminations outflow before consolidated revenue in the source chart.'],
          },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 17.3 },
        operatingExpenses: {
          total: 2.5,
          items: [
            { id: 'selling_distribution', label: 'Selling & Distribution', value: 1.1, notes: ['5% of revenue', '(0pp) Y/Y'] },
            { id: 'administrative', label: 'Administrative', value: 0.8, notes: ['4% of revenue', '(0pp) Y/Y'] },
            { id: 'rnd', label: 'R&D', value: 0.6, notes: ['3% of revenue', '(0pp) Y/Y'] },
            { id: 'other', label: 'Other', value: 0.2 },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 0.1 },
      },
      otherIncome: {
        total: 0,
        items: [],
      },
      otherExpenses: {
        total: 0.1,
        items: [{ id: 'financial', label: 'Financial', value: 0.1 }],
      },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 3.1, notes: ['15% margin', '(0pp) Y/Y'] },
        operating: {
          id: 'operating_profit',
          label: 'Operating profit',
          value: 0.6,
          notes: ['3% margin', '(1pp) Y/Y'],
        },
        net: { id: 'net_profit', label: 'Net profit', value: 0.4, notes: ['2% margin', '(0pp) Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2026 财年第二季度',
          periodNote: '截至 2025 年 10 月',
          revenue: {
            notes: ['同比 +15%'],
            items: [
              { id: 'idg', label: 'IDG 智能设备集团', notes: ['同比 +12%', '营业利润率 7%'] },
              { id: 'isg', label: 'ISG 基础设施方案集团', notes: ['同比 +24%', '营业利润率 (1%)'] },
              { id: 'ssg', label: 'SSG 方案与服务集团', notes: ['同比 +18%', '营业利润率 22%'] },
              { id: 'eliminations', label: '抵销', notes: ['来源图显示为合并收入前的抵销流出。'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { id: 'selling_distribution', label: '销售与分销', notes: ['占收入 5%', '同比 (0 个百分点)'] },
                { id: 'administrative', label: '行政', notes: ['占收入 4%', '同比 (0 个百分点)'] },
                { id: 'rnd', label: '研发', notes: ['占收入 3%', '同比 (0 个百分点)'] },
                { id: 'other', label: '其他' },
              ],
            },
            tax: { label: '税费' },
          },
          otherExpenses: {
            items: [{ id: 'financial', label: '财务' }],
          },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 15%', '同比 (0 个百分点)'] },
            operating: { label: '营业利润', notes: ['利润率 3%', '同比 (1 个百分点)'] },
            net: { label: '净利润', notes: ['利润率 2%', '同比 (0 个百分点)'] },
          },
        },
      },
    },
    {
      key: 'lenovo-q3-fy26',
      company: 'Lenovo',
      period: 'Q3 FY26',
      periodNote: 'Ending Jan. 2026',
      currency: '$',
      unit: 'B',
      decimals: 1,
      sourceImage: 'input/processed/lenovo-q3-fy26.png',
      roundingTolerance: 0.2,
      revenue: {
        total: 22.2,
        notes: ['+18% Y/Y'],
        items: [
          { id: 'idg', label: 'IDG Intelligent Devices Group', value: 15.8, notes: ['+14% Y/Y', '7% operating margin'] },
          { id: 'isg', label: 'ISG Infrastructure Solutions Group', value: 5.2, notes: ['+31% Y/Y', '(0%) operating margin'] },
          { id: 'ssg', label: 'SSG Solutions & Services Group', value: 2.7, notes: ['+18% Y/Y', '22% operating margin'] },
          {
            id: 'eliminations',
            label: 'Eliminations',
            value: -1.4,
            notes: ['Shown as an eliminations outflow before consolidated revenue in the source chart.'],
          },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 18.9 },
        operatingExpenses: {
          total: 2.4,
          items: [
            { id: 'selling_distribution', label: 'Selling/Distribution', value: 1.1, notes: ['5% of revenue', '(0pp) Y/Y'] },
            { id: 'administrative', label: 'Administrative', value: 0.7, notes: ['3% of revenue', '(0pp) Y/Y'] },
            { id: 'rnd', label: 'R&D', value: 0.6, notes: ['3% of revenue', '(0pp) Y/Y'] },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 0.2 },
      },
      otherIncome: {
        total: 0,
        items: [],
      },
      otherExpenses: {
        total: 0.1,
        items: [{ id: 'financial', label: 'Financial', value: 0.1 }],
      },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 3.3, notes: ['15% margin', '(1pp) Y/Y'] },
        operating: {
          id: 'operating_profit',
          label: 'Operating profit',
          value: 0.9,
          notes: ['4% margin', '+1pp Y/Y', 'Source chart rounds operating profit, financial, tax, and net profit to one decimal.'],
        },
        net: { id: 'net_profit', label: 'Net profit', value: 0.5, notes: ['3% margin', '(1pp) Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2026 财年第三季度',
          periodNote: '截至 2026 年 1 月',
          revenue: {
            notes: ['同比 +18%'],
            items: [
              { id: 'idg', label: 'IDG 智能设备集团', notes: ['同比 +14%', '营业利润率 7%'] },
              { id: 'isg', label: 'ISG 基础设施方案集团', notes: ['同比 +31%', '营业利润率 (0%)'] },
              { id: 'ssg', label: 'SSG 方案与服务集团', notes: ['同比 +18%', '营业利润率 22%'] },
              { id: 'eliminations', label: '抵销', notes: ['来源图显示为合并收入前的抵销流出。'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { id: 'selling_distribution', label: '销售/分销', notes: ['占收入 5%', '同比 (0 个百分点)'] },
                { id: 'administrative', label: '行政', notes: ['占收入 3%', '同比 (0 个百分点)'] },
                { id: 'rnd', label: '研发', notes: ['占收入 3%', '同比 (0 个百分点)'] },
              ],
            },
            tax: { label: '税费' },
          },
          otherExpenses: {
            items: [
              { id: 'financial', label: '财务' },
            ],
          },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 15%', '同比 (1 个百分点)'] },
            operating: { label: '营业利润', notes: ['利润率 4%', '同比 +1 个百分点', '来源图将营业利润、财务、税费和净利润四舍五入到一位小数。'] },
            net: { label: '净利润', notes: ['利润率 3%', '同比 (1 个百分点)'] },
          },
        },
      },
    },
    {
      key: 'lenovo-q4-fy26',
      company: 'Lenovo',
      period: 'Q4 FY26',
      periodNote: 'Ending Apr. 2026',
      currency: '$',
      unit: 'B',
      decimals: 1,
      sourceImage: 'input/processed/lenovo-q4-fy26.png',
      roundingTolerance: 0.15,
      revenue: {
        total: 21.6,
        notes: ['+27% Y/Y'],
        items: [
          { id: 'idg', label: 'IDG Intelligent Devices Group', value: 14.6, notes: ['+24% Y/Y', '7% operating margin'] },
          { id: 'isg', label: 'ISG Infrastructure Solutions Group', value: 5.6, notes: ['+37% Y/Y', '4% operating margin'] },
          { id: 'ssg', label: 'SSG Solutions & Services Group', value: 2.6, notes: ['+19% Y/Y', '22% operating margin'] },
          {
            id: 'eliminations',
            label: 'Eliminations',
            value: -1.2,
            notes: ['Shown as an eliminations outflow before consolidated revenue in the source chart.'],
          },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 18.0 },
        operatingExpenses: {
          total: 2.7,
          items: [
            { id: 'selling_distribution', label: 'Selling & Distribution', value: 1.1, notes: ['5% of revenue', '(0pp) Y/Y'] },
            { id: 'administrative', label: 'Administrative', value: 0.9, notes: ['4% of revenue', '(0pp) Y/Y'] },
            { id: 'rnd', label: 'R&D', value: 0.7, notes: ['3% of revenue', '(0pp) Y/Y'] },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 0.1 },
      },
      otherIncome: {
        total: 0,
        items: [],
      },
      otherExpenses: {
        total: 0.2,
        items: [{ id: 'financial', label: 'Financial', value: 0.2 }],
      },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 3.5, notes: ['16% margin', '+0pp Y/Y'] },
        operating: {
          id: 'operating_profit',
          label: 'Operating profit',
          value: 0.9,
          notes: ['4% margin', '+2pp Y/Y', 'Source chart also shows a $0.1B Other rounding bridge.'],
        },
        net: { id: 'net_profit', label: 'Net profit', value: 0.6, notes: ['3% margin', '+2pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2026 财年第四季度',
          periodNote: '截至 2026 年 4 月',
          revenue: {
            notes: ['同比 +27%'],
            items: [
              { id: 'idg', label: 'IDG 智能设备集团', notes: ['同比 +24%', '营业利润率 7%'] },
              { id: 'isg', label: 'ISG 基础设施方案集团', notes: ['同比 +37%', '营业利润率 4%'] },
              { id: 'ssg', label: 'SSG 方案与服务集团', notes: ['同比 +19%', '营业利润率 22%'] },
              { id: 'eliminations', label: '抵销', notes: ['来源图显示为合并收入前的抵销流出。'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本' },
            operatingExpenses: {
              items: [
                { id: 'selling_distribution', label: '销售与分销', notes: ['占收入 5%', '同比 (0 个百分点)'] },
                { id: 'administrative', label: '行政', notes: ['占收入 4%', '同比 (0 个百分点)'] },
                { id: 'rnd', label: '研发', notes: ['占收入 3%', '同比 (0 个百分点)'] },
              ],
            },
            tax: { label: '税费' },
          },
          otherExpenses: {
            items: [
              { id: 'financial', label: '财务' },
            ],
          },
          profit: {
            gross: { label: '毛利润', notes: ['利润率 16%', '同比 +0 个百分点'] },
            operating: { label: '营业利润', notes: ['利润率 4%', '同比 +2 个百分点', '来源图还显示 $0.1B 其他四舍五入桥接项。'] },
            net: { label: '净利润', notes: ['利润率 3%', '同比 +2 个百分点'] },
          },
        },
      },
    }
  );
})(window);

(function(global) { global.INCOME_STATEMENT_SSOT.records.push({
  "key": "lenovo-q1-fy27",
  "company": "Lenovo",
  "period": "Q1 FY27",
  "periodNote": "Ending June 2026",
  "currency": "$",
  "unit": "B",
  "decimals": 3,
  "sourceImage": "input/processed/lenovo-q1-fy27.png",
  "roundingTolerance": 0.15,
  "revenue": {
    "total": 26.9,
    "notes": [
      "+43% Y/Y"
    ],
    "items": [
      {
        "id": "idg",
        "label": "IDG Intelligent Devices Group",
        "value": 17.1,
        "notes": [
          "+27% Y/Y",
          "7% operating margin"
        ]
      },
      {
        "id": "isg",
        "label": "ISG Infrastructure Solutions Group",
        "value": 8.5,
        "notes": [
          "+98% Y/Y",
          "9% operating margin"
        ]
      },
      {
        "id": "ssg",
        "label": "SSG Solutions & Services Group",
        "value": 2.9,
        "notes": [
          "+28% Y/Y",
          "24% operating margin"
        ]
      },
      {
        "id": "eliminations",
        "label": "Eliminations",
        "value": -1.6
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 22.5
    },
    "operatingExpenses": {
      "total": 4.4,
      "items": [
        {
          "id": "selling_distribution",
          "label": "Selling & Distribution",
          "value": 1.3,
          "notes": [
            "5% of revenue",
            "(0pp) Y/Y"
          ]
        },
        {
          "id": "rnd",
          "label": "R&D",
          "value": 0.7,
          "notes": [
            "3% of revenue",
            "(0pp) Y/Y"
          ]
        },
        {
          "id": "administrative",
          "label": "Administrative",
          "value": 0.6,
          "notes": [
            "2% of revenue",
            "(1pp) Y/Y"
          ]
        },
        {
          "id": "other_operating",
          "label": "Other",
          "value": 1.8
        }
      ]
    }
  },
  "otherIncome": {
    "total": 0,
    "items": []
  },
  "otherExpenses": {
    "total": 0.5,
    "items": [
      {
        "id": "other_nonoperating",
        "label": "Other",
        "value": 0.5
      }
    ]
  },
  "profit": {
    "gross": {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 4.5,
      "notes": [
        "17% margin",
        "+2pp Y/Y"
      ]
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 0.019,
      "notes": [
        "0% margin",
        "(4pp) Y/Y"
      ]
    },
    "net": {
      "id": "net_loss",
      "label": "Net loss",
      "value": -0.5
    }
  },
  "i18n": {
    "zh": {
      "period": "2027 财年第一季度",
      "periodNote": "截至 2026 年 6 月",
      "revenue": {
        "notes": [
          "同比 +43%"
        ],
        "items": [
          {
            "id": "idg",
            "label": "IDG 智能设备集团",
            "notes": [
              "同比 +27%",
              "营业利润率 7%"
            ]
          },
          {
            "id": "isg",
            "label": "ISG 基础设施方案集团",
            "notes": [
              "同比 +98%",
              "营业利润率 9%"
            ]
          },
          {
            "id": "ssg",
            "label": "SSG 方案与服务集团",
            "notes": [
              "同比 +28%",
              "营业利润率 24%"
            ]
          },
          {
            "id": "eliminations",
            "label": "抵销"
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
              "id": "selling_distribution",
              "label": "销售与分销",
              "notes": [
                "占收入 5%",
                "同比 (0 个百分点)"
              ]
            },
            {
              "id": "rnd",
              "label": "研发",
              "notes": [
                "占收入 3%",
                "同比 (0 个百分点)"
              ]
            },
            {
              "id": "administrative",
              "label": "行政",
              "notes": [
                "占收入 2%",
                "同比 (1 个百分点)"
              ]
            },
            {
              "id": "other_operating",
              "label": "其他"
            }
          ]
        }
      },
      "otherExpenses": {
        "items": [
          {
            "id": "other_nonoperating",
            "label": "其他"
          }
        ]
      },
      "profit": {
        "gross": {
          "label": "毛利润",
          "notes": [
            "利润率 17%",
            "同比 +2 个百分点"
          ]
        },
        "operating": {
          "label": "营业利润",
          "notes": [
            "利润率 0%",
            "同比 (4 个百分点)"
          ]
        },
        "net": {
          "label": "净亏损"
        }
      }
    }
  }
},
{
  "key": "lenovo-q2-fy27",
  "company": "Lenovo",
  "period": "Q2 FY27",
  "periodNote": "Ending Sept. 2026",
  "currency": "$",
  "unit": "B",
  "decimals": 1,
  "sourceImage": "input/processed/lenovo-q2-fy27.png",
  "roundingTolerance": 0.15,
  "revenue": {
    "total": 30.237557,
    "notes": [
      "+48% Y/Y"
    ],
    "items": [
      {
        "id": "idg",
        "label": "IDG Intelligent Devices Group",
        "value": 17.365018,
        "notes": [
          "+15% Y/Y",
          "7% operating margin"
        ]
      },
      {
        "id": "isg",
        "label": "ISG Infrastructure Solutions Group",
        "value": 11.344809,
        "notes": [
          "+178% Y/Y",
          "10% operating margin"
        ]
      },
      {
        "id": "ssg",
        "label": "SSG Solutions & Services Group",
        "value": 3.076623,
        "notes": [
          "+20% Y/Y",
          "26% operating margin"
        ]
      },
      {
        "id": "eliminations",
        "label": "Eliminations",
        "value": -1.548893
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 25.396684
    },
    "operatingExpenses": {
      "total": 4.957952,
      "items": [
        {
          "id": "selling_distribution",
          "label": "Selling & Distribution",
          "value": 1.134294,
          "notes": [
            "4% of revenue",
            "(1pp) Y/Y"
          ]
        },
        {
          "id": "rnd",
          "label": "R&D",
          "value": 0.793993,
          "notes": [
            "3% of revenue",
            "(0pp) Y/Y"
          ]
        },
        {
          "id": "administrative",
          "label": "Administrative",
          "value": 0.861223,
          "notes": [
            "3% of revenue",
            "(1pp) Y/Y"
          ]
        },
        {
          "id": "other_operating",
          "label": "Other",
          "value": 2.168442,
          "notes": [
            "7% of revenue",
            "+6pp Y/Y"
          ]
        }
      ]
    }
  },
  "profit": {
    "gross": {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 4.840873,
      "notes": [
        "16% margin",
        "+1pp Y/Y"
      ]
    },
    "operating": {
      "id": "operating_loss",
      "label": "Operating loss",
      "value": -0.117079,
      "notes": [
        "0% margin",
        "(4pp) Y/Y"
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
  "i18n": {
    "zh": {
      "period": "2027 财年第二季度",
      "periodNote": "截至 2026 年 9 月",
      "revenue": {
        "notes": [
          "同比 +48%"
        ],
        "items": [
          {
            "id": "idg",
            "label": "IDG 智能设备集团",
            "notes": [
              "同比 +15%",
              "营业利润率 7%"
            ]
          },
          {
            "id": "isg",
            "label": "ISG 基础设施方案集团",
            "notes": [
              "同比 +178%",
              "营业利润率 10%"
            ]
          },
          {
            "id": "ssg",
            "label": "SSG 方案与服务集团",
            "notes": [
              "同比 +20%",
              "营业利润率 26%"
            ]
          },
          {
            "id": "eliminations",
            "label": "抵销"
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
              "id": "selling_distribution",
              "label": "销售与分销",
              "notes": [
                "占收入 4%",
                "同比 (1 个百分点)"
              ]
            },
            {
              "id": "rnd",
              "label": "研发",
              "notes": [
                "占收入 3%",
                "同比 (0 个百分点)"
              ]
            },
            {
              "id": "administrative",
              "label": "行政",
              "notes": [
                "占收入 3%",
                "同比 (1 个百分点)"
              ]
            },
            {
              "id": "other_operating",
              "label": "其他",
              "notes": [
                "占收入 7%",
                "同比 +6 个百分点"
              ]
            }
          ]
        }
      },
      "profit": {
        "gross": {
          "label": "毛利润",
          "notes": [
            "利润率 16%",
            "同比 +1 个百分点"
          ]
        },
        "operating": {
          "label": "营业亏损",
          "notes": [
            "利润率 0%",
            "同比 (4 个百分点)"
          ]
        },
        "net": {
          "label": "原图未列净损益",
          "notes": [
            "原图止于营业亏损。"
          ]
        }
      }
    }
  }
}); })(window);
