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
      key: 'yum-brands-q3-fy25',
      company: 'Yum! Brands',
      period: 'Q3 FY25',
      periodNote: 'Ending Sep. 2025',
      currency: '$',
      unit: 'B',
      decimals: 3,
      sourceImage: 'input/processed/yum-brands-q3-fy25.png',
      roundingTolerance: 0.2,
      revenue: {
        total: 2.0,
        notes: [
          '+8% Y/Y',
          'Source chart attributes revenue by brand sales; rounded brand items sum to $1.9B.',
        ],
        items: [
          { id: 'kfc', label: 'KFC', value: 0.9, notes: ['+12% Y/Y'] },
          { id: 'taco_bell', label: 'Taco Bell', value: 0.7, notes: ['+10% Y/Y'] },
          { id: 'pizza_hut', label: 'Pizza Hut', value: 0.2, notes: ['+1% Y/Y'] },
          { id: 'habit', label: 'The Habit Burger Grill', value: 0.1, notes: ['(2%) Y/Y'] },
        ],
        breakdowns: [
          {
            id: 'revenue_type',
            label: 'Revenue by type',
            total: 2.0,
            items: [
              { id: 'company_sales', label: 'Company sales', value: 0.7, notes: ['+12% Y/Y'] },
              { id: 'franchise_property', label: 'Franchise & property', value: 0.9, notes: ['+7% Y/Y'] },
              { id: 'franchise_contributions', label: 'Franchise contributions', value: 0.4, notes: ['+6% Y/Y'] },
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
          total: 1.3,
          notes: ['Source chart operating-expense detail sums to $1.4B due to rounding.'],
          items: [
            { id: 'company_restaurants', label: 'Company restaurants', value: 0.6 },
            { id: 'franchise_expenses', label: 'Franchise expenses', value: 0.5 },
            { id: 'ga', label: 'G&A', value: 0.3 },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 0.1 },
      },
      operatingOtherIncome: {
        total: 0.018,
        items: [{ id: 'other_income', label: 'Other', value: 0.018 }],
      },
      otherIncome: {
        total: 0,
        items: [],
      },
      otherExpenses: {
        total: 0.1,
        items: [{ id: 'other', label: 'Other', value: 0.1 }],
      },
      profit: {
        gross: {
          id: 'gross_profit',
          label: 'Gross profit',
          value: 2.0,
          notes: ['Bookkeeping value for SSOT parity; gross profit is not shown in the source chart.'],
        },
        operating: {
          id: 'operating_profit',
          label: 'Operating profit',
          value: 0.7,
          notes: ['34% margin', '(0pp) Y/Y', 'Source chart also shows $18M other operating income feeding operating profit.'],
        },
        net: { id: 'net_profit', label: 'Net profit', value: 0.4, notes: ['20% margin', '(1pp) Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2025 财年第三季度',
          periodNote: '截至 2025 年 9 月',
          revenue: {
            notes: [
              '同比 +8%',
              '来源图表按品牌销售额归因收入；四舍五入后的品牌项目合计为 $1.9B。',
            ],
            items: [
              { id: 'kfc', label: 'KFC', notes: ['同比 +12%'] },
              { id: 'taco_bell', label: '塔可钟', notes: ['同比 +10%'] },
              { id: 'pizza_hut', label: '必胜客', notes: ['同比 +1%'] },
              { id: 'habit', label: 'Habit 汉堡烤吧', notes: ['同比 -2%'] },
            ],
            breakdowns: [
              {
                id: 'revenue_type',
                label: '按收入类型',
                items: [
                  { id: 'company_sales', label: '公司销售额', notes: ['同比 +12%'] },
                  { id: 'franchise_property', label: '特许经营及物业', notes: ['同比 +7%'] },
                  { id: 'franchise_contributions', label: '特许经营贡献', notes: ['同比 +6%'] },
                ],
              },
            ],
          },
          costs: {
            costOfRevenue: {
              label: '收入成本',
              notes: ['来源图表未拆分收入成本或毛利润。'],
            },
            operatingExpenses: {
              notes: ['来源图表运营费用明细因四舍五入合计为 $1.4B。'],
              items: [
                { id: 'company_restaurants', label: '公司自营餐厅' },
                { id: 'franchise_expenses', label: '特许经营费用' },
                { id: 'ga', label: '管理费用' },
              ],
            },
            tax: { label: '税费' },
          },
          operatingOtherIncome: {
            items: [{ id: 'other_income', label: '其他' }],
          },
          otherExpenses: {
            items: [{ id: 'other', label: '其他' }],
          },
          profit: {
            gross: {
              label: '毛利润',
              notes: ['用于 SSOT 对齐的账面值；来源图表未显示毛利润。'],
            },
            operating: {
              label: '营业利润',
              notes: ['利润率 34%', '同比持平', '来源图表还显示 $18M 其他营业收入流入营业利润。'],
            },
            net: { label: '净利润', notes: ['利润率 20%', '同比 -1 个百分点'] },
          },
        },
      },
    },
    {
      key: 'yum-brands-q4-fy25',
      company: 'Yum! Brands',
      period: 'Q4 FY25',
      periodNote: 'Ending Dec. 2025',
      currency: '$',
      unit: 'B',
      decimals: 1,
      sourceImage: 'input/processed/yum-brands-q4-fy25.png',
      roundingTolerance: 0.2,
      revenue: {
        total: 2.5,
        notes: ['+6% Y/Y', 'Source chart attributes revenue by brand sales; rounded brand items sum to $2.5B.'],
        items: [
          { id: 'kfc', label: 'KFC', value: 1.0, notes: ['+8% Y/Y'] },
          { id: 'taco_bell', label: 'Taco Bell', value: 1.0, notes: ['+7% Y/Y'] },
          { id: 'pizza_hut', label: 'Pizza Hut', value: 0.3, notes: ['+3% Y/Y'] },
          { id: 'habit', label: 'The Habit Burger Grill', value: 0.2, notes: ['(9%) Y/Y'] },
        ],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 0, notes: ['The source chart does not break out cost of revenue or gross profit.'] },
        operatingExpenses: {
          total: 1.8,
          items: [
            { id: 'company_restaurants', label: 'Company restaurants', value: 0.8 },
            { id: 'franchise_expenses', label: 'Franchise expenses', value: 0.6 },
            { id: 'ga', label: 'G&A', value: 0.4 },
          ],
        },
        tax: { id: 'tax', label: 'Tax', value: 0.1 },
      },
      operatingOtherIncome: { total: 0.015, items: [{ id: 'other_income', label: 'Other', value: 0.015 }] },
      otherIncome: { total: 0, items: [] },
      otherExpenses: { total: 0.1, items: [{ id: 'other', label: 'Other', value: 0.1, notes: ['Source label rounds the reported $18M amount to ($0.1B).'] }] },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 2.5, notes: ['Bookkeeping value for SSOT parity; gross profit is not shown in the source chart.'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 0.7, notes: ['29% margin', '+2pp Y/Y', 'Source chart also shows $15M other operating income feeding operating profit.'] },
        net: { id: 'net_profit', label: 'Net profit', value: 0.5, notes: ['21% margin', '+3pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2025 财年第四季度', periodNote: '截至 2025 年 12 月',
          revenue: { notes: ['同比 +6%', '来源图表按品牌销售额归因收入；四舍五入后的品牌项目合计为 $2.5B。'], items: [
            { id: 'kfc', label: 'KFC', notes: ['同比 +8%'] }, { id: 'taco_bell', label: '塔可钟', notes: ['同比 +7%'] },
            { id: 'pizza_hut', label: '必胜客', notes: ['同比 +3%'] }, { id: 'habit', label: 'Habit 汉堡烤吧', notes: ['同比 -9%'] },
          ] },
          costs: { costOfRevenue: { label: '收入成本', notes: ['来源图表未拆分收入成本或毛利润。'] }, operatingExpenses: { items: [
            { id: 'company_restaurants', label: '公司自营餐厅' }, { id: 'franchise_expenses', label: '特许经营费用' }, { id: 'ga', label: '管理费用' },
          ] }, tax: { label: '税费' } },
          operatingOtherIncome: { items: [{ id: 'other_income', label: '其他' }] },
          otherExpenses: { items: [{ id: 'other', label: '其他', notes: ['来源标签将报告的 $18M 四舍五入为 ($0.1B)。'] }] },
          profit: { gross: { label: '毛利润', notes: ['用于 SSOT 对齐的账面值；来源图表未显示毛利润。'] }, operating: { label: '营业利润', notes: ['利润率 29%', '同比 +2 个百分点', '来源图表还显示 $15M 其他营业收入流入营业利润。'] }, net: { label: '净利润', notes: ['利润率 21%', '同比 +3 个百分点'] } },
        },
      },
    },
    {
      key: 'yum-brands-q2-fy26',
      company: 'Yum! Brands',
      period: 'Q2 FY26',
      periodNote: 'Ending Jun. 2026',
      currency: '$',
      unit: 'B',
      decimals: 1,
      sourceImage: 'input/processed/yum-brands-q2-fy26.png',
      roundingTolerance: 0.2,
      revenue: {
        total: 2.2,
        notes: ['+12% Y/Y'],
        items: [
          { id: 'kfc', label: 'KFC', value: 0.9, notes: ['+9% Y/Y'] },
          { id: 'taco_bell', label: 'Taco Bell', value: 0.9, notes: ['+20% Y/Y'] },
          { id: 'pizza_hut', label: 'Pizza Hut', value: 0.3, notes: ['+6% Y/Y'] },
          { id: 'habit', label: 'The Habit Burger Grill', value: 0.1, notes: ['+4% Y/Y'] },
        ],
        breakdowns: [{
          id: 'revenue_type',
          label: 'Revenue by type',
          total: 2.2,
          notes: ['Rounded component values sum to $2.1B.'],
          items: [
            { id: 'company_sales', label: 'Company sales', value: 0.8, notes: ['+25% Y/Y'] },
            { id: 'franchise_property', label: 'Franchise & property', value: 0.9, notes: ['+7% Y/Y'] },
            { id: 'franchise_contributions', label: 'Franchise contributions', value: 0.4, notes: ['+2% Y/Y'] },
          ],
        }, {
          id: 'reported_revenue_bridge',
          label: 'Reported revenue bridge',
          total: 2.2,
          items: [{ id: 'reported_revenue', label: 'Revenue', value: 2.2, notes: ['+12% Y/Y'] }],
        }],
      },
      costs: {
        costOfRevenue: { id: 'cost_of_revenue', label: 'Cost of revenue', value: 0, notes: ['The source chart does not break out cost of revenue or gross profit.'] },
        operatingExpenses: {
          total: 1.5,
          notes: ['Source chart operating-expense detail sums to $1.5B.'],
          items: [
            { id: 'company_restaurants', label: 'Company restaurants', value: 0.7 },
            { id: 'franchise_expenses', label: 'Franchise expenses', value: 0.5 },
            { id: 'ga', label: 'G&A', value: 0.3 },
          ],
        },
      },
      otherIncome: {
        total: 0.3,
        items: [{ id: 'tax_benefit', label: 'Tax benefit', value: 0.3, notes: ['Displayed as “Tax” in green in the source chart.'] }],
      },
      otherExpenses: {
        total: 0.1,
        items: [{ id: 'other', label: 'Other', value: 0.1 }],
      },
      profit: {
        gross: { id: 'gross_profit', label: 'Gross profit', value: 2.2, notes: ['Bookkeeping value for SSOT parity; gross profit is not shown in the source chart.'] },
        operating: { id: 'operating_profit', label: 'Operating profit', value: 0.7, notes: ['30% margin', '-2pp Y/Y'] },
        net: { id: 'net_profit', label: 'Net profit', value: 0.9, notes: ['39% margin', '+20pp Y/Y'] },
      },
      i18n: { zh: {
        period: '2026 财年第二季度', periodNote: '截至 2026 年 6 月',
        revenue: {
          notes: ['同比 +12%'],
          items: [
            { id: 'kfc', label: 'KFC', notes: ['同比 +9%'] }, { id: 'taco_bell', label: '塔可钟', notes: ['同比 +20%'] },
            { id: 'pizza_hut', label: '必胜客', notes: ['同比 +6%'] }, { id: 'habit', label: 'Habit 汉堡烤吧', notes: ['同比 +4%'] },
          ],
          breakdowns: [{ id: 'revenue_type', label: '按类型划分的收入', notes: ['四舍五入后的分项合计为 $2.1B。'], items: [
            { id: 'company_sales', label: '公司销售额', notes: ['同比 +25%'] },
            { id: 'franchise_property', label: '特许经营及物业', notes: ['同比 +7%'] },
            { id: 'franchise_contributions', label: '特许经营贡献', notes: ['同比 +2%'] },
          ] }, { id: 'reported_revenue_bridge', label: '报告收入桥接', items: [{ id: 'reported_revenue', label: '收入', notes: ['同比 +12%'] }] }],
        },
        costs: {
          costOfRevenue: { label: '收入成本', notes: ['来源图表未拆分收入成本或毛利润。'] },
          operatingExpenses: { notes: ['来源图表运营费用明细合计为 $1.5B。'], items: [
            { id: 'company_restaurants', label: '公司自营餐厅' }, { id: 'franchise_expenses', label: '特许经营费用' }, { id: 'ga', label: '管理费用' },
          ] },
        },
        otherIncome: { items: [{ id: 'tax_benefit', label: '税收收益', notes: ['来源图表以绿色“Tax”显示。'] }] },
        otherExpenses: { items: [{ id: 'other', label: '其他' }] },
        profit: {
          gross: { label: '毛利润', notes: ['用于 SSOT 对齐的账面值；来源图表未显示毛利润。'] },
          operating: { label: '营业利润', notes: ['利润率 30%', '同比 -2 个百分点'] },
          net: { label: '净利润', notes: ['利润率 39%', '同比 +20 个百分点'] },
        },
      } },
    },
    {
      key: 'yum-brands-q1-fy26',
      company: 'Yum! Brands',
      period: 'Q1 FY26',
      periodNote: 'Ending Mar. 2026',
      currency: '$',
      unit: 'B',
      decimals: 1,
      sourceImage: 'input/processed/yum-brands-q1-fy26.png',
      roundingTolerance: 0.2,
      revenue: {
        total: 2.1,
        notes: [
          '+15% Y/Y',
          'Source chart attributes revenue by brand sales; rounded brand items sum to $2.1B.',
        ],
        items: [
          { id: 'kfc', label: 'KFC', value: 0.9, notes: ['+14% Y/Y'] },
          { id: 'taco_bell', label: 'Taco Bell', value: 0.8, notes: ['+21% Y/Y'] },
          { id: 'pizza_hut', label: 'Pizza Hut', value: 0.3, notes: ['+10% Y/Y'] },
          { id: 'habit', label: 'The Habit Burger Grill', value: 0.1, notes: ['+2% Y/Y'] },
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
          total: 1.5,
          notes: ['Source chart operating-expense detail sums to $1.4B due to rounding.'],
          items: [
            { id: 'company_restaurants', label: 'Company restaurants', value: 0.7 },
            { id: 'franchise_expenses', label: 'Franchise expenses', value: 0.4 },
            { id: 'ga', label: 'G&A', value: 0.3 },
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
        items: [{ id: 'other', label: 'Other', value: 0.1 }],
      },
      profit: {
        gross: {
          id: 'gross_profit',
          label: 'Gross profit',
          value: 2.1,
          notes: ['Bookkeeping value for SSOT parity; gross profit is not shown in the source chart.'],
        },
        operating: {
          id: 'operating_profit',
          label: 'Operating profit',
          value: 0.6,
          notes: ['31% margin', '+1pp Y/Y', 'Source chart also shows $46M other operating income feeding operating profit.'],
        },
        net: { id: 'net_profit', label: 'Net profit', value: 0.4, notes: ['21% margin', '+7pp Y/Y'] },
      },
      i18n: {
        zh: {
          period: '2026 财年第一季度',
          periodNote: '截至 2026 年 3 月',
          revenue: {
            notes: [
              '同比 +15%',
              '来源图表按品牌销售额归因收入；四舍五入后的品牌项目合计为 $2.1B。',
            ],
            items: [
              { id: 'kfc', label: 'KFC', notes: ['同比 +14%'] },
              { id: 'taco_bell', label: '塔可钟', notes: ['同比 +21%'] },
              { id: 'pizza_hut', label: '必胜客', notes: ['同比 +10%'] },
              { id: 'habit', label: 'Habit 汉堡烤吧', notes: ['同比 +2%'] },
            ],
          },
          costs: {
            costOfRevenue: {
              label: '收入成本',
              notes: ['来源图表未拆分收入成本或毛利润。'],
            },
            operatingExpenses: {
              notes: ['来源图表运营费用明细因四舍五入合计为 $1.4B。'],
              items: [
                { id: 'company_restaurants', label: '公司自营餐厅' },
                { id: 'franchise_expenses', label: '特许经营费用' },
                { id: 'ga', label: '管理费用' },
              ],
            },
            tax: { label: '税费' },
          },
          otherExpenses: {
            items: [{ id: 'other', label: '其他' }],
          },
          profit: {
            gross: {
              label: '毛利润',
              notes: ['用于 SSOT 对齐的账面值；来源图表未显示毛利润。'],
            },
            operating: {
              label: '营业利润',
              notes: ['利润率 31%', '同比 +1 个百分点', '来源图表还显示 $46M 其他营业收入流入营业利润。'],
            },
            net: { label: '净利润', notes: ['利润率 21%', '同比 +7 个百分点'] },
          },
        },
      },
    },
    {
      "key": "yum-brands-q3-fy26",
      "company": "Yum! Brands",
      "currency": "$",
      "unit": "B",
      "decimals": 1,
      "sourceImage": "input/processed/yum-brands-q3-fy26.png",
      "roundingTolerance": 0.15,
      "period": "Q3 FY26",
      "periodNote": "Ending Sep. 2026",
      "revenue": {
        "notes": [
          "+4% Y/Y",
          "Displayed brand amounts sum to $2.0B after rounding."
        ],
        "items": [
          {
            "id": "kfc",
            "label": "KFC",
            "value": 0.9,
            "notes": [
              "+8% Y/Y"
            ]
          },
          {
            "id": "taco_bell",
            "label": "Taco Bell",
            "value": 0.8,
            "notes": [
              "+5% Y/Y"
            ]
          },
          {
            "id": "pizza_hut",
            "label": "Pizza Hut",
            "value": 0.2,
            "notes": [
              "(16%) Y/Y"
            ]
          },
          {
            "id": "habit",
            "label": "The Habit Burger Grill",
            "value": 0.1,
            "notes": [
              "Flat Y/Y"
            ]
          }
        ],
        "breakdowns": [
          {
            "id": "revenue_type",
            "label": "Revenue by type",
            "items": [
              {
                "id": "company_sales",
                "label": "Company sales",
                "value": 0.8,
                "notes": [
                  "+13% Y/Y"
                ]
              },
              {
                "id": "franchise_property",
                "label": "Franchise & property",
                "value": 0.9,
                "notes": [
                  "(0%) Y/Y"
                ]
              },
              {
                "id": "franchise_contributions",
                "label": "Franchise contributions",
                "value": 0.4,
                "notes": [
                  "(3%) Y/Y"
                ]
              }
            ],
            "total": 2.1
          },
          {
            "id": "reported_revenue_bridge",
            "label": "Reported revenue bridge",
            "items": [
              {
                "id": "reported_revenue",
                "label": "Revenue",
                "value": 2.1,
                "notes": [
                  "+4% Y/Y"
                ]
              }
            ],
            "total": 2.1
          }
        ],
        "total": 2.1
      },
      "costs": {
        "costOfRevenue": {
          "id": "cost_of_revenue",
          "label": "Cost of revenue",
          "notes": [
            "The Source groups expenses under operating expenses."
          ],
          "value": 0
        },
        "operatingExpenses": {
          "items": [
            {
              "id": "company_restaurants",
              "label": "Company restaurants",
              "value": 0.7
            },
            {
              "id": "franchise_expenses",
              "label": "Franchise expenses",
              "value": 0.5
            },
            {
              "id": "ga",
              "label": "G&A",
              "value": 0.3
            }
          ],
          "notes": [
            "The Source shows the sum of the displayed expense categories."
          ],
          "total": 1.5
        },
        "tax": {
          "id": "tax",
          "label": "Tax",
          "value": 0.6
        }
      },
      "operatingOtherIncome": {
        "items": [
          {
            "id": "other_gain",
            "label": "Other gain",
            "value": 1.7
          }
        ],
        "total": 1.7
      },
      "otherExpenses": {
        "items": [
          {
            "id": "other",
            "label": "Other",
            "value": 0.1
          }
        ],
        "total": 0.1
      },
      "profit": {
        "gross": {
          "id": "gross_profit",
          "label": "Gross profit",
          "notes": [
            "Bookkeeping value for the Source layout. Gross profit is not displayed."
          ],
          "value": 2.1
        },
        "operating": {
          "id": "operating_profit",
          "label": "Operating profit",
          "value": 2.3,
          "notes": [
            "113% margin",
            "+79pp Y/Y"
          ]
        },
        "net": {
          "id": "net_profit",
          "label": "Net profit",
          "value": 1.6,
          "notes": [
            "79% margin",
            "+59pp Y/Y"
          ]
        }
      },
      "i18n": {
        "zh": {
          "period": "2026 财年第三季度",
          "periodNote": "截至 2026 年 9 月",
          "revenue": {
            "notes": [
              "同比 +4%",
              "品牌分项按原图舍入后合计为 $2.0B。"
            ],
            "items": [
              {
                "id": "kfc",
                "label": "肯德基",
                "notes": [
                  "同比 +8%"
                ]
              },
              {
                "id": "taco_bell",
                "label": "塔可钟",
                "notes": [
                  "同比 +5%"
                ]
              },
              {
                "id": "pizza_hut",
                "label": "必胜客",
                "notes": [
                  "同比 -16%"
                ]
              },
              {
                "id": "habit",
                "label": "Habit 汉堡烤吧",
                "notes": [
                  "同比持平"
                ]
              }
            ],
            "breakdowns": [
              {
                "id": "revenue_type",
                "label": "按类型划分的收入",
                "items": [
                  {
                    "id": "company_sales",
                    "label": "公司销售额",
                    "notes": [
                      "同比 +13%"
                    ]
                  },
                  {
                    "id": "franchise_property",
                    "label": "特许经营及 物业",
                    "notes": [
                      "同比 -0%"
                    ]
                  },
                  {
                    "id": "franchise_contributions",
                    "label": "特许经营 贡献",
                    "notes": [
                      "同比 -3%"
                    ]
                  }
                ]
              },
              {
                "id": "reported_revenue_bridge",
                "label": "报告收入桥接",
                "items": [
                  {
                    "id": "reported_revenue",
                    "label": "收入",
                    "notes": [
                      "同比 +4%"
                    ]
                  }
                ]
              }
            ]
          },
          "costs": {
            "costOfRevenue": {
              "id": "cost_of_revenue",
              "label": "收入成本",
              "notes": [
                "原图将费用统一归入营业费用。"
              ]
            },
            "operatingExpenses": {
              "items": [
                {
                  "id": "company_restaurants",
                  "label": "公司自营 餐厅"
                },
                {
                  "id": "franchise_expenses",
                  "label": "特许经营 费用"
                },
                {
                  "id": "ga",
                  "label": "管理费用"
                }
              ],
              "notes": [
                "原图显示已舍入费用分项的合计。"
              ]
            },
            "tax": {
              "id": "tax",
              "label": "税费"
            }
          },
          "operatingOtherIncome": {
            "items": [
              {
                "id": "other_gain",
                "label": "其他收益"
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
              "id": "gross_profit",
              "label": "毛利润",
              "notes": [
                "用于原图口径的对账。原图未显示毛利润。"
              ]
            },
            "operating": {
              "id": "operating_profit",
              "label": "营业利润",
              "notes": [
                "利润率 113%",
                "同比 +79 个百分点"
              ]
            },
            "net": {
              "id": "net_profit",
              "label": "净利润",
              "notes": [
                "利润率 79%",
                "同比 +59 个百分点"
              ]
            }
          }
        }
      }
    }
  );
})(window);
