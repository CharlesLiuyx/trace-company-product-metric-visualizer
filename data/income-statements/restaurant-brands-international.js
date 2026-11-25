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
      key: 'rbi-q3-fy25',
      company: 'Restaurant Brands International',
      period: 'Q3 FY25',
      periodNote: 'Ending Sep. 2025',
      currency: '$',
      unit: 'B',
      decimals: 1,
      sourceImage: 'input/processed/rbi-q3-fy25.png',
      roundingTolerance: 0.25,
      revenue: {
        total: 2.4,
        notes: [
          '+7% Y/Y',
          'Source chart attributes revenue by brand segment; rounded segment items sum to $2.6B.',
        ],
        items: [
          { id: 'tim_hortons', label: 'Tim Hortons', value: 1.1, notes: ['+8% Y/Y'] },
          { id: 'burger_king', label: 'Burger King', value: 0.4, notes: ['+7% Y/Y'] },
          { id: 'popeyes', label: 'Popeyes', value: 0.2, notes: ['+3% Y/Y'] },
          { id: 'firehouse_subs', label: 'Firehouse Subs', value: 0.1, notes: ['+13% Y/Y'] },
          { id: 'international', label: 'International', value: 0.3, notes: ['+10% Y/Y'] },
          { id: 'restaurant_holdings', label: 'Restaurant Holdings', value: 0.5, notes: ['+4% Y/Y'] },
        ],
        breakdowns: [
          {
            id: 'revenue_type',
            label: 'Revenue by type',
            total: 2.4,
            notes: ['Rounded revenue-type items sum to $2.5B.'],
            items: [
              { id: 'supply_chain_sales', label: 'Supply chain sales', value: 0.8, notes: ['+10% Y/Y'] },
              { id: 'company_restaurant', label: 'Company restaurant', value: 0.6, notes: ['+4% Y/Y'] },
              { id: 'franchise_property_rev', label: 'Franchise & property', value: 0.8, notes: ['+6% Y/Y'] },
              { id: 'advertising', label: 'Advertising revenue', value: 0.3, notes: ['+8% Y/Y'] },
            ],
          },
        ],
      },
      costs: {
        costOfRevenue: {
          id: 'cost_of_revenue',
          label: 'Cost of revenue',
          value: 0,
          notes: ['The source chart does not break out cost of revenue or gross profit.'],
        },
        operatingExpenses: {
          total: 1.8,
          notes: ['Source chart splits revenue directly into operating profit and operating expenses.'],
          items: [
            { id: 'supply_chain_costs', label: 'Supply chain costs', value: 0.6 },
            { id: 'company_restaurants', label: 'Company restaurants', value: 0.5 },
            { id: 'franchise_expenses', label: 'Franchise expenses', value: 0.5 },
            { id: 'ga', label: 'G&A', value: 0.2 },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 0.1 },
      },
      otherIncome: { total: 0, items: [] },
      otherExpenses: {
        total: 0.1,
        items: [{ id: 'other', label: 'Other', value: 0.1 }],
      },
      profit: {
        gross: {
          id: 'gross_profit',
          label: 'Gross profit',
          value: 2.4,
          notes: ['Bookkeeping value for SSOT parity; gross profit is not shown in the source chart.'],
        },
        operating: {
          id: 'operating_profit',
          label: 'Operating profit',
          value: 0.7,
          notes: [
            '27% margin',
            '+2pp Y/Y',
            'Rounded revenue and operating-expense values do not reproduce the displayed operating profit exactly.',
          ],
        },
        net: { id: 'net_profit', label: 'Net profit', value: 0.4, notes: ['18% margin', '+2pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2025 财年第三季度',
          periodNote: '截至 2025 年 9 月',
          revenue: {
            notes: ['同比 +7%', '来源图表按品牌分部归因收入；四舍五入后的分部项目合计为 $2.6B。'],
            items: [
              { id: 'tim_hortons', label: 'Tim Hortons', notes: ['同比 +8%'] },
              { id: 'burger_king', label: '汉堡王', notes: ['同比 +7%'] },
              { id: 'popeyes', label: 'Popeyes', notes: ['同比 +3%'] },
              { id: 'firehouse_subs', label: 'Firehouse Subs', notes: ['同比 +13%'] },
              { id: 'international', label: '国际', notes: ['同比 +10%'] },
              { id: 'restaurant_holdings', label: '餐厅控股', notes: ['同比 +4%'] },
            ],
            breakdowns: [
              {
                id: 'revenue_type',
                label: '按类型划分的收入',
                notes: ['四舍五入后的收入类型项目合计为 $2.5B。'],
                items: [
                  { id: 'supply_chain_sales', label: '供应链销售', notes: ['同比 +10%'] },
                  { id: 'company_restaurant', label: '自营餐厅', notes: ['同比 +4%'] },
                  { id: 'franchise_property_rev', label: '特许经营及物业', notes: ['同比 +6%'] },
                  { id: 'advertising', label: '广告收入', notes: ['同比 +8%'] },
                ],
              },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本', notes: ['来源图表未拆分收入成本或毛利润。'] },
            operatingExpenses: {
              notes: ['来源图表将收入直接拆分为营业利润和运营费用。'],
              items: [
                { id: 'supply_chain_costs', label: '供应链成本' },
                { id: 'company_restaurants', label: '公司自营餐厅' },
                { id: 'franchise_expenses', label: '特许经营费用' },
                { id: 'ga', label: '管理费用' },
              ],
            },
            tax: { label: '税费' },
          },
          otherExpenses: { items: [{ id: 'other', label: '其他' }] },
          profit: {
            gross: { label: '毛利润', notes: ['用于 SSOT 对齐的账面值；来源图表未显示毛利润。'] },
            operating: {
              label: '营业利润',
              notes: [
                '利润率 27%',
                '同比 +2 个百分点',
                '四舍五入后的收入和运营费用无法精确复算图中营业利润。',
              ],
            },
            net: { label: '净利润', notes: ['利润率 18%', '同比 +2 个百分点'] },
          },
        },
      },
    },
    {
      key: 'rbi-q4-fy25',
      company: 'Restaurant Brands International',
      period: 'Q4 FY25',
      periodNote: 'Ending Dec. 2025',
      currency: '$',
      unit: 'B',
      decimals: 1,
      sourceImage: 'input/processed/rbi-q4-fy25.png',
      roundingTolerance: 0.2,
      revenue: {
        total: 2.5,
        notes: [
          '+7% Y/Y',
          'Source chart attributes revenue by brand segment; rounded segment items sum to $2.6B.',
        ],
        items: [
          { id: 'tim_hortons', label: 'Tim Hortons', value: 1.1, notes: ['+11% Y/Y'] },
          { id: 'burger_king', label: 'Burger King', value: 0.4, notes: ['+2% Y/Y'] },
          { id: 'popeyes', label: 'Popeyes', value: 0.2, notes: ['(2%) Y/Y'] },
          { id: 'firehouse_subs', label: 'Firehouse Subs', value: 0.1, notes: ['+3% Y/Y'] },
          { id: 'international', label: 'International', value: 0.3, notes: ['+11% Y/Y'] },
          { id: 'restaurant_holdings', label: 'Restaurant Holdings', value: 0.5, notes: ['+8% Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: {
          id: 'cost_of_revenue',
          label: 'Cost of revenue',
          value: 0,
          notes: ['The source chart does not break out cost of revenue or gross profit.'],
        },
        operatingExpenses: {
          total: 1.8,
          notes: ['Source chart splits revenue directly into operating profit and operating expenses.'],
          items: [
            { id: 'supply_chain_costs', label: 'Supply chain costs', value: 0.7 },
            { id: 'company_restaurants', label: 'Company restaurants', value: 0.5 },
            { id: 'franchise_expenses', label: 'Franchise expenses', value: 0.5 },
            { id: 'ga', label: 'G&A', value: 0.2 },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 0.2 },
      },
      otherIncome: { total: 0, items: [] },
      otherExpenses: {
        total: 0.1,
        items: [{ id: 'other', label: 'Other', value: 0.1 }],
      },
      profit: {
        gross: {
          id: 'gross_profit',
          label: 'Gross profit',
          value: 2.5,
          notes: ['Bookkeeping value for SSOT parity; gross profit is not shown in the source chart.'],
        },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 0.6, notes: ['25% margin', '(2pp) Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 0.3, notes: ['11% margin', '(5pp) Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2025 财年第四季度',
          periodNote: '截至 2025 年 12 月',
          revenue: {
            notes: ['同比 +7%', '来源图表按品牌分部归因收入；四舍五入后的分部项目合计为 $2.6B。'],
            items: [
              { id: 'tim_hortons', label: 'Tim Hortons', notes: ['同比 +11%'] },
              { id: 'burger_king', label: '汉堡王', notes: ['同比 +2%'] },
              { id: 'popeyes', label: 'Popeyes', notes: ['同比 -2%'] },
              { id: 'firehouse_subs', label: 'Firehouse Subs', notes: ['同比 +3%'] },
              { id: 'international', label: '国际', notes: ['同比 +11%'] },
              { id: 'restaurant_holdings', label: '餐厅控股', notes: ['同比 +8%'] },
            ],
          },
          costs: {
            costOfRevenue: { label: '收入成本', notes: ['来源图表未拆分收入成本或毛利润。'] },
            operatingExpenses: {
              notes: ['来源图表将收入直接拆分为营业利润和运营费用。'],
              items: [
                { id: 'supply_chain_costs', label: '供应链成本' },
                { id: 'company_restaurants', label: '公司自营餐厅' },
                { id: 'franchise_expenses', label: '特许经营费用' },
                { id: 'ga', label: '管理费用' },
              ],
            },
            tax: { label: '税费' },
          },
          otherExpenses: { items: [{ id: 'other', label: '其他' }] },
          profit: {
            gross: { label: '毛利润', notes: ['用于 SSOT 对齐的账面值；来源图表未显示毛利润。'] },
            operating: { label: '营业利润', notes: ['利润率 25%', '同比 -2 个百分点'] },
            net: { label: '净利润', notes: ['利润率 11%', '同比 -5 个百分点'] },
          },
        },
      },
    },
    {
      key: 'rbi-q1-fy26',
      company: 'Restaurant Brands International',
      period: 'Q1 FY26',
      periodNote: 'Ending Mar. 2026',
      currency: '$',
      unit: 'B',
      decimals: 1,
      sourceImage: 'input/processed/rbi-q1-fy26.png',
      roundingTolerance: 0.2,
      revenue: {
        total: 2.3,
        notes: [
          '+7% Y/Y',
          'Source chart attributes revenue by brand segment; rounded segment items sum to $2.4B.',
        ],
        items: [
          { id: 'tim_hortons', label: 'Tim Hortons', value: 1.0, notes: ['+10% Y/Y'] },
          { id: 'burger_king', label: 'Burger King', value: 0.4, notes: ['+3% Y/Y'] },
          { id: 'popeyes', label: 'Popeyes', value: 0.2, notes: ['(2%) Y/Y'] },
          { id: 'firehouse_subs', label: 'Firehouse Subs', value: 0.1, notes: ['+11% Y/Y'] },
          { id: 'international', label: 'International', value: 0.3, notes: ['+17% Y/Y'] },
          { id: 'restaurant_holdings', label: 'Restaurant Holdings', value: 0.4, notes: ['+4% Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: {
          id: 'cost_of_revenue',
          label: 'Cost of revenue',
          value: 0,
          notes: ['The source chart does not break out cost of revenue or gross profit.'],
        },
        operatingExpenses: {
          total: 1.8,
          notes: ['Source chart splits revenue directly into operating profit and operating expenses.'],
          items: [
            { id: 'supply_chain_costs', label: 'Supply chain costs', value: 0.6 },
            { id: 'company_restaurants', label: 'Company restaurants', value: 0.5 },
            { id: 'franchise_expenses', label: 'Franchise expenses', value: 0.5 },
            { id: 'ga', label: 'G&A', value: 0.2 },
          ],
        },
        tax: { id: 'tax_other', label: 'Tax & other', value: 0.2 },
      },
      otherIncome: {
        total: 0.023,
        items: [{ id: 'other_income', label: 'Other income', value: 0.023 }],
      },
      otherExpenses: {
        total: 0,
        items: [],
      },
      profit: {
        gross: {
          id: 'gross_profit',
          label: 'Gross profit',
          value: 2.3,
          notes: ['Bookkeeping value for SSOT parity; gross profit is not shown in the source chart.'],
        },
        operating: {
          id: 'operating_profit',
          label: 'Operating profit',
          value: 0.6,
          notes: [
            '27% margin',
            '+6pp Y/Y',
            'Rounded operating-expense items sum to $1.8B while revenue less operating expenses rounds to $0.6B.',
          ],
        },
        net: { id: 'net_profit', label: 'Net profit', value: 0.4, notes: ['20% margin', '+9pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2026 财年第一季度',
          periodNote: '截至 2026 年 3 月',
          revenue: {
            notes: [
              '同比 +7%',
              '来源图表按品牌分部归因收入；四舍五入后的分部项目合计为 $2.4B。',
            ],
            items: [
              { id: 'tim_hortons', label: 'Tim Hortons', notes: ['同比 +10%'] },
              { id: 'burger_king', label: '汉堡王', notes: ['同比 +3%'] },
              { id: 'popeyes', label: 'Popeyes', notes: ['同比 -2%'] },
              { id: 'firehouse_subs', label: 'Firehouse Subs', notes: ['同比 +11%'] },
              { id: 'international', label: '国际', notes: ['同比 +17%'] },
              { id: 'restaurant_holdings', label: '餐厅控股', notes: ['同比 +4%'] },
            ],
          },
          costs: {
            costOfRevenue: {
              label: '收入成本',
              notes: ['来源图表未拆分收入成本或毛利润。'],
            },
            operatingExpenses: {
              notes: ['来源图表将收入直接拆分为营业利润和运营费用。'],
              items: [
                { id: 'supply_chain_costs', label: '供应链成本' },
                { id: 'company_restaurants', label: '公司自营餐厅' },
                { id: 'franchise_expenses', label: '特许经营费用' },
                { id: 'ga', label: '管理费用' },
              ],
            },
            tax: { label: '税费及其他' },
          },
          otherIncome: {
            items: [{ id: 'other_income', label: '其他收入' }],
          },
          profit: {
            gross: {
              label: '毛利润',
              notes: ['用于 SSOT 对齐的账面值；来源图表未显示毛利润。'],
            },
            operating: {
              label: '营业利润',
              notes: [
                '利润率 27%',
                '同比 +6 个百分点',
                '四舍五入后的运营费用项目合计为 $1.8B，而收入减去运营费用四舍五入为 $0.6B。',
              ],
            },
            net: { label: '净利润', notes: ['利润率 20%', '同比 +9 个百分点'] },
          },
        },
      },
    }
  );
})(window);

(function(global){ global.INCOME_STATEMENT_SSOT.records.push({
  "key": "rbi-q2-fy26",
  "company": "Restaurant Brands International",
  "period": "Q2 FY26",
  "periodNote": "",
  "currency": "$",
  "unit": "B",
  "decimals": 3,
  "sourceImage": "input/processed/rbi-q2-fy26.png",
  "roundingTolerance": 0.15,
  "revenue": {
    "total": 2.5,
    "notes": [
      "+5% Y/Y",
      "Source rounded brand segments sum to $2.6B."
    ],
    "items": [
      {
        "id": "tim_hortons",
        "label": "Tim Hortons",
        "value": 1.1,
        "notes": [
          "+5% Y/Y"
        ]
      },
      {
        "id": "burger_king",
        "label": "Burger King",
        "value": 0.4,
        "notes": [
          "+2% Y/Y"
        ]
      },
      {
        "id": "popeyes",
        "label": "Popeyes",
        "value": 0.2,
        "notes": [
          "(5%) Y/Y"
        ]
      },
      {
        "id": "firehouse_subs",
        "label": "Firehouse Subs",
        "value": 0.1,
        "notes": [
          "+5% Y/Y"
        ]
      },
      {
        "id": "international",
        "label": "International",
        "value": 0.3,
        "notes": [
          "+10% Y/Y"
        ]
      },
      {
        "id": "restaurant_holdings",
        "label": "Restaurant Holdings",
        "value": 0.5,
        "notes": [
          "+8% Y/Y"
        ]
      }
    ],
    "breakdowns": [
      {
        "id": "revenue_type",
        "label": "Revenue by type",
        "total": 2.5,
        "items": [
          {
            "id": "supply_chain_sales",
            "label": "Supply chain sales",
            "value": 0.8,
            "notes": [
              "+8% Y/Y"
            ]
          },
          {
            "id": "company_restaurant",
            "label": "Company restaurant",
            "value": 0.6,
            "notes": [
              "+3% Y/Y"
            ]
          },
          {
            "id": "franchise_property_rev",
            "label": "Franchise & property",
            "value": 0.8,
            "notes": [
              "+4% Y/Y"
            ]
          },
          {
            "id": "advertising",
            "label": "Advertising revenue",
            "value": 0.3,
            "notes": [
              "+1% Y/Y"
            ]
          }
        ]
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 0,
      "notes": [
        "Not separately reported in Source; schema bookkeeping only."
      ]
    },
    "operatingExpenses": {
      "total": 1.8,
      "items": [
        {
          "id": "supply_chain_costs",
          "label": "Supply chain costs",
          "value": 0.6
        },
        {
          "id": "company_restaurants",
          "label": "Company restaurants",
          "value": 0.5
        },
        {
          "id": "franchise_expenses",
          "label": "Franchise expenses",
          "value": 0.5
        },
        {
          "id": "ga",
          "label": "G&A",
          "value": 0.2
        }
      ]
    },
    "tax": {
      "id": "tax",
      "label": "Tax expense",
      "value": 0,
      "notes": [
        "Tax benefit is separately reported under other income."
      ]
    }
  },
  "operatingOtherIncome": {
    "total": 0.028,
    "items": [
      {
        "id": "other_income",
        "label": "Other income",
        "value": 0.028
      }
    ]
  },
  "otherIncome": {
    "total": 0.1,
    "items": [
      {
        "id": "tax_benefit",
        "label": "Tax benefit",
        "value": 0.1
      }
    ]
  },
  "otherExpenses": {
    "total": 0.1,
    "items": [
      {
        "id": "other",
        "label": "Other",
        "value": 0.1
      }
    ]
  },
  "profit": {
    "gross": {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 2.5,
      "notes": [
        "Not separately reported in Source; schema bookkeeping only."
      ]
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 0.7,
      "notes": [
        "28% margin",
        "+8pp Y/Y"
      ]
    },
    "net": {
      "id": "net_profit",
      "label": "Net profit",
      "value": 0.7,
      "notes": [
        "26% margin",
        "+15pp Y/Y"
      ]
    }
  },
  "i18n": {
    "zh": {
      "period": "2026 财年第二季度",
      "periodNote": "",
      "revenue": {
        "notes": [
          "同比 +5%",
          "来源中按品牌显示的舍入分项合计为 $2.6B。"
        ],
        "items": [
          {
            "id": "tim_hortons",
            "label": "Tim Hortons",
            "notes": [
              "同比 +5%"
            ]
          },
          {
            "id": "burger_king",
            "label": "汉堡王",
            "notes": [
              "同比 +2%"
            ]
          },
          {
            "id": "popeyes",
            "label": "Popeyes",
            "notes": [
              "同比 (5%)"
            ]
          },
          {
            "id": "firehouse_subs",
            "label": "Firehouse Subs",
            "notes": [
              "同比 +5%"
            ]
          },
          {
            "id": "international",
            "label": "国际",
            "notes": [
              "同比 +10%"
            ]
          },
          {
            "id": "restaurant_holdings",
            "label": "餐厅控股",
            "notes": [
              "同比 +8%"
            ]
          }
        ],
        "breakdowns": [
          {
            "id": "revenue_type",
            "label": "按类型划分的收入",
            "items": [
              {
                "id": "supply_chain_sales",
                "label": "供应链销售",
                "notes": [
                  "同比 +8%"
                ]
              },
              {
                "id": "company_restaurant",
                "label": "自营餐厅",
                "notes": [
                  "同比 +3%"
                ]
              },
              {
                "id": "franchise_property_rev",
                "label": "特许经营及物业",
                "notes": [
                  "同比 +4%"
                ]
              },
              {
                "id": "advertising",
                "label": "广告收入",
                "notes": [
                  "同比 +1%"
                ]
              }
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "label": "收入成本",
          "notes": [
            "原图未单列，仅用于数据结构记账。"
          ]
        },
        "operatingExpenses": {
          "items": [
            {
              "id": "supply_chain_costs",
              "label": "供应链成本"
            },
            {
              "id": "company_restaurants",
              "label": "公司自营餐厅"
            },
            {
              "id": "franchise_expenses",
              "label": "特许经营费用"
            },
            {
              "id": "ga",
              "label": "管理费用"
            }
          ]
        },
        "tax": {
          "label": "税费",
          "notes": [
            "税收收益单独列入其他收入。"
          ]
        }
      },
      "operatingOtherIncome": {
        "items": [
          {
            "id": "other_income",
            "label": "其他收入"
          }
        ]
      },
      "otherIncome": {
        "items": [
          {
            "id": "tax_benefit",
            "label": "税收收益"
          }
        ]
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
          "label": "毛利润",
          "notes": [
            "原图未单列，仅用于数据结构记账。"
          ]
        },
        "operating": {
          "label": "营业利润",
          "notes": [
            "利润率 28%",
            "同比 +8 个百分点"
          ]
        },
        "net": {
          "label": "净利润",
          "notes": [
            "利润率 26%",
            "同比 +15 个百分点"
          ]
        }
      }
    }
  }
}); })(window);

(function (global) {
  global.INCOME_STATEMENT_SSOT.records.push({
  "key": "rbi-q3-fy26",
  "company": "Restaurant Brands International",
  "period": "Q3 FY26",
  "periodNote": "",
  "currency": "$",
  "unit": "B",
  "decimals": 3,
  "sourceImage": "input/processed/rbi-q3-fy26.png",
  "roundingTolerance": 0.053,
  "revenue": {
    "total": 2.525,
    "notes": [
      "+3% Y/Y",
      "The six displayed reportable segments include $52M of intersegment revenues eliminated in the consolidated total. The Source has no elimination node."
    ],
    "items": [
      {
        "id": "tim_hortons",
        "label": "Tim Hortons",
        "value": 1.136,
        "notes": [
          "+1% Y/Y"
        ]
      },
      {
        "id": "burger_king",
        "label": "Burger King",
        "value": 0.396,
        "notes": [
          "+2% Y/Y"
        ]
      },
      {
        "id": "popeyes",
        "label": "Popeyes",
        "value": 0.204,
        "notes": [
          "+1% Y/Y"
        ]
      },
      {
        "id": "firehouse_subs",
        "label": "Firehouse Subs",
        "value": 0.065,
        "notes": [
          "+8% Y/Y"
        ]
      },
      {
        "id": "international",
        "label": "International",
        "value": 0.289,
        "notes": [
          "+8% Y/Y"
        ]
      },
      {
        "id": "restaurant_holdings",
        "label": "Restaurant Holdings",
        "value": 0.487,
        "notes": [
          "+6% Y/Y"
        ]
      }
    ],
    "breakdowns": [
      {
        "id": "revenue_type",
        "label": "Revenue by type",
        "total": 2.525,
        "items": [
          {
            "id": "supply_chain_sales",
            "label": "Supply chain sales",
            "value": 0.78,
            "notes": [
              "+8% Y/Y"
            ]
          },
          {
            "id": "company_restaurant",
            "label": "Company restaurant",
            "value": 0.608,
            "notes": [
              "+3% Y/Y"
            ]
          },
          {
            "id": "franchise_property_rev",
            "label": "Franchise & property",
            "value": 0.814,
            "notes": [
              "+4% Y/Y"
            ]
          },
          {
            "id": "advertising",
            "label": "Advertising revenue",
            "value": 0.323,
            "notes": [
              "+1% Y/Y"
            ]
          }
        ]
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 0,
      "notes": [
        "Not separately shown in the Source. Schema bookkeeping only."
      ]
    },
    "operatingExpenses": {
      "total": 1.829,
      "items": [
        {
          "id": "supply_chain_costs",
          "label": "Supply chain costs",
          "value": 0.618
        },
        {
          "id": "company_restaurants",
          "label": "Company restaurants",
          "value": 0.509
        },
        {
          "id": "franchise_expenses",
          "label": "Franchise expenses",
          "value": 0.505
        },
        {
          "id": "ga",
          "label": "G&A",
          "value": 0.183
        },
        {
          "id": "other",
          "label": "Other",
          "value": 0.014,
          "notes": [
            "Source prints ($0.1B). RBI reports $20M of other operating expenses net of $6M of equity-method income in this chart grouping, yielding $14M."
          ]
        }
      ]
    },
    "tax": {
      "id": "tax",
      "label": "Tax",
      "value": 0.1,
      "notes": [
        "The chart shows a tax outflow. RBI reported a $133M income tax benefit."
      ]
    }
  },
  "otherIncome": {
    "total": 0.1,
    "items": [
      {
        "id": "other_nonoperating",
        "label": "Other",
        "value": 0.1,
        "notes": [
          "The chart shows a positive Other inflow. RBI reported $125M of net interest expense for the corresponding non-operating line."
        ]
      }
    ]
  },
  "profit": {
    "gross": {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 2.525,
      "notes": [
        "Not separately shown in the Source. Schema bookkeeping only."
      ]
    },
    "operating": {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 0.696,
      "notes": [
        "28% margin",
        "+0pp Y/Y"
      ]
    },
    "net": {
      "id": "net_profit",
      "label": "Net profit",
      "value": 0.704,
      "notes": [
        "28% margin",
        "+10pp Y/Y"
      ]
    }
  },
  "i18n": {
    "zh": {
      "revenue": {
        "notes": [
          "同比 +3%",
          "图中六个分部包含 5200 万美元的分部间收入，合并收入已抵销这部分收入。原图没有单列抵销节点。"
        ],
        "items": [
          {
            "id": "tim_hortons",
            "label": "Tim Hortons",
            "notes": [
              "同比 +1%"
            ]
          },
          {
            "id": "burger_king",
            "label": "汉堡王",
            "notes": [
              "同比 +2%"
            ]
          },
          {
            "id": "popeyes",
            "label": "Popeyes",
            "notes": [
              "同比 +1%"
            ]
          },
          {
            "id": "firehouse_subs",
            "label": "Firehouse Subs",
            "notes": [
              "同比 +8%"
            ]
          },
          {
            "id": "international",
            "label": "国际业务",
            "notes": [
              "同比 +8%"
            ]
          },
          {
            "id": "restaurant_holdings",
            "label": "餐厅控股",
            "notes": [
              "同比 +6%"
            ]
          }
        ],
        "breakdowns": [
          {
            "id": "revenue_type",
            "label": "按类型划分的收入",
            "items": [
              {
                "id": "supply_chain_sales",
                "label": "供应链销售",
                "notes": [
                  "同比 +8%"
                ]
              },
              {
                "id": "company_restaurant",
                "label": "自营餐厅",
                "notes": [
                  "同比 +3%"
                ]
              },
              {
                "id": "franchise_property_rev",
                "label": "特许经营与物业",
                "notes": [
                  "同比 +4%"
                ]
              },
              {
                "id": "advertising",
                "label": "广告收入",
                "notes": [
                  "同比 +1%"
                ]
              }
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "label": "收入成本",
          "notes": [
            "原图未单列此项，此值仅用于结构对账。"
          ]
        },
        "operatingExpenses": {
          "items": [
            {
              "id": "supply_chain_costs",
              "label": "供应链成本"
            },
            {
              "id": "company_restaurants",
              "label": "自营餐厅"
            },
            {
              "id": "franchise_expenses",
              "label": "特许经营费用"
            },
            {
              "id": "ga",
              "label": "管理费用"
            },
            {
              "id": "other",
              "label": "其他",
              "notes": [
                "原图印为 ($0.1B)。RBI 财报的 2000 万美元其他营业费用扣除 600 万美元权益法投资收益，净额为 1400 万美元。"
              ]
            }
          ]
        },
        "tax": {
          "id": "tax",
          "label": "税费",
          "notes": [
            "原图把税费画为流出，RBI 财报列示 1.33 亿美元所得税收益。"
          ]
        }
      },
      "otherIncome": {
        "items": [
          {
            "id": "other_nonoperating",
            "label": "其他",
            "notes": [
              "原图把其他项目画为流入，对应的财报非营业项目为 1.25 亿美元净利息费用。"
            ]
          }
        ]
      },
      "profit": {
        "gross": {
          "label": "毛利润",
          "notes": [
            "原图未单列此项，此值仅用于结构对账。"
          ]
        },
        "operating": {
          "id": "operating_profit",
          "label": "营业利润",
          "notes": [
            "利润率 28%",
            "同比 +0 个百分点"
          ]
        },
        "net": {
          "id": "net_profit",
          "label": "净利润",
          "notes": [
            "利润率 28%",
            "同比 +10 个百分点"
          ]
        }
      }
    }
  }
});
})(window);
