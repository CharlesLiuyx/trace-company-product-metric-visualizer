/* Pure income-statement SSOT records. Financial data only — Sankey view
 * geometry stays in data/datasets/<dataset-key>.js. Format: data/schema.md. */
(function (global) {
  'use strict';

  const ssot = (global.INCOME_STATEMENT_SSOT = global.INCOME_STATEMENT_SSOT || {
    schemaVersion: 1,
    records: [],
  });

  ssot.records.push({
    key: 'amc-q1-fy26',
    company: 'AMC Entertainment',
    period: 'Q1 FY26',
    periodNote: 'Three months ended Mar. 31, 2026',
    currency: '$',
    unit: 'M',
    decimals: 0,
    sourceImage: 'input/processed/amc-q1-fy26.png',
    roundingTolerance: 1.5,
    revenue: {
      total: 1045,
      notes: ['+21% Y/Y'],
      items: [
        { id: 'admissions', label: 'Admissions', value: 578, notes: ['+22% Y/Y'] },
        { id: 'food_beverage', label: 'Food & Beverage', value: 347, notes: ['+23% Y/Y'] },
        {
          id: 'other_theatre',
          label: 'Other theatre',
          value: 120,
          notes: ['+13% Y/Y', 'Gift Cards, Package tickets, Advertising, Retail, Rentals.'],
        },
      ],
    },
    costs: {
      costOfRevenue: {
        label: 'Cost of revenue',
        value: 322,
        notes: ['Film exhibition costs and Food & Beverage costs are shown as separate source terminals.'],
      },
      operatingExpenses: {
        total: 769,
        items: [
          { id: 'operating', label: 'Operating', value: 407, notes: ['39% of revenue', '(7pp) Y/Y'] },
          { id: 'rent', label: 'Rent', value: 224, notes: ['21% of revenue', '(4pp) Y/Y'] },
          { id: 'depreciation_amortization', label: 'Depreciation & Amortization', value: 76, notes: ['7% of revenue', '(2pp) Y/Y'] },
          { id: 'ga', label: 'G&A', value: 62, notes: ['6% of revenue', '(1pp) Y/Y'] },
        ],
      },
      tax: { label: 'Tax', value: 0, notes: ['No separate tax terminal is shown in the source chart.'] },
    },
    otherIncome: { total: 0, items: [] },
    otherExpenses: { total: 0, items: [] },
    profit: {
      gross: { id: 'gross_profit', label: 'Gross profit', value: 723, notes: ['69% margin', '(0pp) Y/Y'] },
      operating: { id: 'operating_loss', label: 'Operating loss', value: -46, notes: ['(4%) margin', '+13pp Y/Y'] },
      net: {
        id: 'operating_loss',
        label: 'Operating loss',
        value: -46,
        notes: ['No separate net income or net loss line is shown in the source chart.'],
      },
    },
    i18n: {
      zh: {
        period: '2026 财年第一季度',
        periodNote: '截至 2026 年 3 月 31 日的三个月',
        revenue: {
          notes: ['同比 +21%'],
          items: [
            { id: 'admissions', label: '影院票务', notes: ['同比 +22%'] },
            { id: 'food_beverage', label: '餐饮', notes: ['同比 +23%'] },
            { id: 'other_theatre', label: '其他影院', notes: ['同比 +13%', '礼品卡、套餐票、广告、零售、场地租赁。'] },
          ],
        },
        costs: {
          costOfRevenue: { label: '收入成本', notes: ['来源图将电影放映成本和餐饮成本分列为终端项目。'] },
          operatingExpenses: {
            items: [
              { id: 'operating', label: '运营', notes: ['占收入 39%', '同比 (7 个百分点)'] },
              { id: 'rent', label: '租金', notes: ['占收入 21%', '同比 (4 个百分点)'] },
              { id: 'depreciation_amortization', label: '折旧及摊销', notes: ['占收入 7%', '同比 (2 个百分点)'] },
              { id: 'ga', label: '管理费用', notes: ['占收入 6%', '同比 (1 个百分点)'] },
            ],
          },
          tax: { label: '税费', notes: ['来源图未单列税费终端项目。'] },
        },
        profit: {
          gross: { label: '毛利润', notes: ['利润率 69%', '同比 (0 个百分点)'] },
          operating: { label: '营业亏损', notes: ['利润率 (4%)', '同比 +13 个百分点'] },
          net: { label: '营业亏损', notes: ['来源图未单列净利润或净亏损。'] },
        },
      },
    },
  });

  ssot.records.push({
    key: 'amc-q2-fy26',
    company: 'AMC Entertainment',
    period: 'Q2 FY26',
    periodNote: 'Three months ended Jun. 30, 2026',
    currency: '$',
    unit: 'M',
    decimals: 0,
    sourceImage: 'input/processed/amc-q2-fy26.png',
    roundingTolerance: 1.5,
    revenue: {
      total: 1597,
      notes: ['+14% Y/Y'],
      items: [
        { id: 'admissions', label: 'Admissions', value: 863, notes: ['+13% Y/Y'] },
        { id: 'food_beverage', label: 'Food & Beverage', value: 576, notes: ['+15% Y/Y'] },
        {
          id: 'other_theatre',
          label: 'Other theatre',
          value: 158,
          notes: ['+16% Y/Y', 'Gift Cards, Package tickets, Advertising, Retail, Rentals.'],
        },
      ],
    },
    costs: {
      costOfRevenue: {
        label: 'Cost of revenue',
        value: 548,
        items: [
          { id: 'film_exhibition_costs', label: 'Film exhibition costs', value: 440 },
          { id: 'food_beverage_costs', label: 'Food & Beverage costs', value: 108 },
        ],
      },
      operatingExpenses: {
        total: 810,
        items: [
          { id: 'operating', label: 'Operating', value: 458, notes: ['29% of revenue', '(4pp) Y/Y'] },
          { id: 'rent', label: 'Rent', value: 224, notes: ['14% of revenue', '(2pp) Y/Y'] },
          { id: 'depreciation_amortization', label: 'Depreciation & Amortization', value: 76, notes: ['5% of revenue', '(1pp) Y/Y'] },
          { id: 'ga', label: 'G&A', value: 52, notes: ['3% of revenue', '(1pp) Y/Y'] },
        ],
      },
      tax: { label: 'Tax', value: 0, notes: ['No separate tax terminal is shown in the source chart.'] },
    },
    otherIncome: { total: 0, items: [] },
    otherExpenses: {
      total: 249,
      items: [
        {
          id: 'other',
          label: 'Other',
          value: 249,
          notes: ['Terminal non-operating expense combining $238M of operating profit and the $10M net loss; the $1M difference is source rounding.'],
        },
      ],
    },
    profit: {
      gross: { id: 'gross_profit', label: 'Gross profit', value: 1049, notes: ['66% margin', '+1pp Y/Y'] },
      operating: { id: 'operating_profit', label: 'Operating profit', value: 238, notes: ['15% margin', '+8pp Y/Y'] },
      net: { id: 'net_loss', label: 'Net loss', value: -10, notes: ['(1%) margin', '(0pp) Y/Y'] },
    },
    i18n: {
      zh: {
        period: '2026 财年第二季度',
        periodNote: '截至 2026 年 6 月 30 日的三个月',
        revenue: {
          notes: ['同比 +14%'],
          items: [
            { id: 'admissions', label: '影院票务', notes: ['同比 +13%'] },
            { id: 'food_beverage', label: '餐饮', notes: ['同比 +15%'] },
            { id: 'other_theatre', label: '其他影院', notes: ['同比 +16%', '礼品卡、套餐票、广告、零售、场地租赁。'] },
          ],
        },
        costs: {
          costOfRevenue: {
            label: '收入成本',
            items: [
              { id: 'film_exhibition_costs', label: '电影放映成本' },
              { id: 'food_beverage_costs', label: '餐饮成本' },
            ],
          },
          operatingExpenses: {
            items: [
              { id: 'operating', label: '运营', notes: ['占收入 29%', '同比 (4 个百分点)'] },
              { id: 'rent', label: '租金', notes: ['占收入 14%', '同比 (2 个百分点)'] },
              { id: 'depreciation_amortization', label: '折旧及摊销', notes: ['占收入 5%', '同比 (1 个百分点)'] },
              { id: 'ga', label: '管理费用', notes: ['占收入 3%', '同比 (1 个百分点)'] },
            ],
          },
          tax: { label: '税费', notes: ['来源图未单列税费终端项目。'] },
        },
        otherExpenses: {
          items: [{ id: 'other', label: '其他', notes: ['汇总 2.38 亿美元营业利润与 1,000 万美元净亏损的非经营性终端费用；100 万美元差异来自来源图四舍五入。'] }],
        },
        profit: {
          gross: { label: '毛利润', notes: ['利润率 66%', '同比 +1 个百分点'] },
          operating: { label: '营业利润', notes: ['利润率 15%', '同比 +8 个百分点'] },
          net: { label: '净亏损', notes: ['利润率 (1%)', '同比 (0 个百分点)'] },
        },
      },
    },
  });

  ssot.records.push({
    key: 'amc-q3-fy25',
    company: 'AMC Entertainment',
    period: 'Q3 FY25',
    periodNote: 'Three months ended Sep. 30, 2025',
    currency: '$',
    unit: 'M',
    decimals: 0,
    sourceImage: 'input/processed/amc-q3-fy25.png',
    roundingTolerance: 1.5,
    revenue: {
      total: 1300,
      notes: ['(4%) Y/Y'],
      items: [
        { id: 'admissions', label: 'Admissions', value: 715, notes: ['(4%) Y/Y'] },
        { id: 'food_beverage', label: 'Food & Beverage', value: 452, notes: ['(8%) Y/Y'] },
        {
          id: 'other_theatre',
          label: 'Other theatre',
          value: 133,
          notes: ['+17% Y/Y', 'Gift Cards, Package tickets, Advertising, Retail, Rentals.'],
        },
      ],
    },
    costs: {
      costOfRevenue: {
        label: 'Cost of revenue',
        value: 441,
        items: [
          { id: 'film_exhibition_costs', label: 'Film exhibition costs', value: 352 },
          { id: 'food_beverage_costs', label: 'Food & Beverage costs', value: 89 },
        ],
      },
      operatingExpenses: {
        total: 823,
        items: [
          { id: 'operating', label: 'Operating', value: 465, notes: ['36% of revenue', '+2pp Y/Y'] },
          { id: 'rent', label: 'Rent', value: 224, notes: ['17% of revenue', '+1pp Y/Y'] },
          { id: 'depreciation_amortization', label: 'Depreciation & Amortization', value: 79, notes: ['6% of revenue', '+0pp Y/Y'] },
          { id: 'ga', label: 'G&A', value: 55, notes: ['4% of revenue', '+0pp Y/Y'] },
        ],
      },
      tax: { label: 'Tax', value: 0, notes: ['No separate tax terminal is shown in the source chart.'] },
    },
    otherIncome: { total: 0, items: [] },
    otherExpenses: {
      total: 334,
      items: [
        {
          id: 'other',
          label: 'Other',
          value: 334,
          notes: ['Terminal non-operating expense combining $36M of operating profit and the $298M net loss.'],
        },
      ],
    },
    profit: {
      gross: { id: 'gross_profit', label: 'Gross profit', value: 859, notes: ['66% margin', '+1pp Y/Y'] },
      operating: { id: 'operating_profit', label: 'Operating profit', value: 36, notes: ['3% margin', '(3pp) Y/Y'] },
      net: { id: 'net_loss', label: 'Net loss', value: -298, notes: ['(23%) margin', '(21pp) Y/Y'] },
    },
    i18n: {
      zh: {
        period: '2025 财年第三季度',
        periodNote: '截至 2025 年 9 月 30 日的三个月',
        revenue: {
          notes: ['同比 (4%)'],
          items: [
            { id: 'admissions', label: '影院票务', notes: ['同比 (4%)'] },
            { id: 'food_beverage', label: '餐饮', notes: ['同比 (8%)'] },
            { id: 'other_theatre', label: '其他影院', notes: ['同比 +17%', '礼品卡、套餐票、广告、零售、场地租赁。'] },
          ],
        },
        costs: {
          costOfRevenue: {
            label: '收入成本',
            items: [
              { id: 'film_exhibition_costs', label: '电影放映成本' },
              { id: 'food_beverage_costs', label: '餐饮成本' },
            ],
          },
          operatingExpenses: {
            items: [
              { id: 'operating', label: '运营', notes: ['占收入 36%', '同比 +2 个百分点'] },
              { id: 'rent', label: '租金', notes: ['占收入 17%', '同比 +1 个百分点'] },
              { id: 'depreciation_amortization', label: '折旧及摊销', notes: ['占收入 6%', '同比 +0 个百分点'] },
              { id: 'ga', label: '管理费用', notes: ['占收入 4%', '同比 +0 个百分点'] },
            ],
          },
          tax: { label: '税费', notes: ['来源图未单列税费终端项目。'] },
        },
        otherExpenses: {
          items: [{ id: 'other', label: '其他', notes: ['汇总 3,600 万美元营业利润与 2.98 亿美元净亏损的非经营性终端费用。'] }],
        },
        profit: {
          gross: { label: '毛利润', notes: ['利润率 66%', '同比 +1 个百分点'] },
          operating: { label: '营业利润', notes: ['利润率 3%', '同比 (3 个百分点)'] },
          net: { label: '净亏损', notes: ['利润率 (23%)', '同比 (21 个百分点)'] },
        },
      },
    },
  });

  ssot.records.push({
    key: 'amc-q4-fy25',
    company: 'AMC Entertainment',
    period: 'Q4 FY25',
    periodNote: 'Three months ended Dec. 31, 2025',
    currency: '$',
    unit: 'M',
    decimals: 0,
    sourceImage: 'input/processed/amc-q4-fy25.png',
    roundingTolerance: 1.5,
    revenue: {
      total: 1288,
      notes: ['(1%) Y/Y', 'Source revenue items sum to $1,289M because each item is rounded.'],
      items: [
        { id: 'admissions', label: 'Admissions', value: 702, notes: ['(3%) Y/Y'] },
        { id: 'food_beverage', label: 'Food & Beverage', value: 437, notes: ['(2%) Y/Y'] },
        {
          id: 'other_theatre',
          label: 'Other theatre',
          value: 150,
          notes: ['+8% Y/Y', 'Gift Cards, Package tickets, Advertising, Retail, Rentals.'],
        },
      ],
    },
    costs: {
      costOfRevenue: {
        label: 'Cost of revenue',
        value: 411,
        notes: ['Film exhibition costs and Food & Beverage costs are shown as separate source terminals.'],
      },
      operatingExpenses: {
        total: 877,
        items: [
          { id: 'operating', label: 'Operating', value: 470, notes: ['36% of revenue', '+3pp Y/Y'] },
          { id: 'rent', label: 'Rent', value: 223, notes: ['17% of revenue', '+1pp Y/Y'] },
          { id: 'depreciation_amortization', label: 'Depreciation & Amortization', value: 80, notes: ['6% of revenue', '+0pp Y/Y'] },
          { id: 'ga', label: 'G&A', value: 61, notes: ['5% of revenue', '(0pp) Y/Y'] },
          { id: 'impairment', label: 'Impairment', value: 44 },
        ],
      },
      tax: { label: 'Tax', value: 0, notes: ['No separate tax terminal is shown in the source chart.'] },
    },
    otherIncome: { total: 0, items: [] },
    otherExpenses: {
      total: 128,
      items: [
        {
          id: 'other',
          label: 'Other',
          value: 128,
          notes: ['Terminal non-operating expense that turns break-even operating profit into a $127M net loss.'],
        },
      ],
    },
    profit: {
      gross: { id: 'gross_profit', label: 'Gross profit', value: 877, notes: ['68% margin', '+1pp Y/Y'] },
      operating: { id: 'operating_profit', label: 'Operating profit', value: 0, notes: ['0% margin', '(0pp) Y/Y'] },
      net: {
        id: 'net_loss',
        label: 'Net loss',
        value: -127,
        notes: ['(10%) margin', '+1pp Y/Y'],
      },
    },
    i18n: {
      zh: {
        period: '2025 财年第四季度',
        periodNote: '截至 2025 年 12 月 31 日的三个月',
        revenue: {
          notes: ['同比 (1%)', '由于来源图逐项四舍五入，收入分项合计为 12.89 亿美元。'],
          items: [
            { id: 'admissions', label: '影院票务', notes: ['同比 (3%)'] },
            { id: 'food_beverage', label: '餐饮', notes: ['同比 (2%)'] },
            { id: 'other_theatre', label: '其他影院', notes: ['同比 +8%', '礼品卡、套餐票、广告、零售、场地租赁。'] },
          ],
        },
        costs: {
          costOfRevenue: { label: '收入成本', notes: ['来源图将电影放映成本和餐饮成本分列为终端项目。'] },
          operatingExpenses: {
            items: [
              { id: 'operating', label: '运营', notes: ['占收入 36%', '同比 +3 个百分点'] },
              { id: 'rent', label: '租金', notes: ['占收入 17%', '同比 +1 个百分点'] },
              { id: 'depreciation_amortization', label: '折旧及摊销', notes: ['占收入 6%', '同比 +0 个百分点'] },
              { id: 'ga', label: '管理费用', notes: ['占收入 5%', '同比 (0 个百分点)'] },
              { id: 'impairment', label: '减值' },
            ],
          },
          tax: { label: '税费', notes: ['来源图未单列税费终端项目。'] },
        },
        otherExpenses: {
          items: [{ id: 'other', label: '其他', notes: ['使盈亏平衡的营业利润转为 1.27 亿美元净亏损的非经营性终端费用。'] }],
        },
        profit: {
          gross: { label: '毛利润', notes: ['利润率 68%', '同比 +1 个百分点'] },
          operating: { label: '营业利润', notes: ['利润率 0%', '同比 (0 个百分点)'] },
          net: { label: '净亏损', notes: ['利润率 (10%)', '同比 +1 个百分点'] },
        },
      },
    },
  });
  ssot.records.push({
    "key": "amc-q3-fy26",
    "company": "AMC Entertainment",
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "sourceImage": "input/processed/amc-q3-fy26.png",
    "roundingTolerance": 1.5,
    "period": "Q3 FY26",
    "periodNote": "Three months ended Sep. 30, 2026",
    "revenue": {
      "notes": [
        "+32% Y/Y"
      ],
      "items": [
        {
          "id": "admissions",
          "label": "Admissions",
          "value": 954,
          "notes": [
            "+33% Y/Y"
          ]
        },
        {
          "id": "food_beverage",
          "label": "Food & Beverage",
          "value": 589,
          "notes": [
            "+30% Y/Y"
          ]
        },
        {
          "id": "other_theatre",
          "label": "Other theatre",
          "value": 168,
          "notes": [
            "+26% Y/Y",
            "Gift Cards, Package tickets, Advertising, Retail, Rentals"
          ]
        }
      ],
      "total": 1711
    },
    "costs": {
      "costOfRevenue": {
        "label": "Cost of revenue",
        "items": [
          {
            "id": "film_exhibition_costs",
            "label": "Film exhibition costs",
            "value": 477
          },
          {
            "id": "food_beverage_costs",
            "label": "Food & Beverage costs",
            "value": 107
          }
        ],
        "value": 584
      },
      "operatingExpenses": {
        "items": [
          {
            "id": "operating",
            "label": "Operating",
            "value": 502,
            "notes": [
              "29% of revenue",
              "(6pp) Y/Y"
            ]
          },
          {
            "id": "rent",
            "label": "Rent",
            "value": 221,
            "notes": [
              "13% of revenue",
              "(4pp) Y/Y"
            ]
          },
          {
            "id": "ga",
            "label": "G&A",
            "value": 80,
            "notes": [
              "5% of revenue",
              "+0pp Y/Y"
            ]
          },
          {
            "id": "depreciation_amortization",
            "label": "D&A",
            "value": 76,
            "notes": [
              "4% of revenue",
              "(2pp) Y/Y"
            ]
          }
        ],
        "total": 879
      }
    },
    "otherExpenses": {
      "items": [
        {
          "id": "tax_other",
          "label": "Tax & other",
          "value": 140,
          "notes": [
            "Source combines income tax and other net expense in one terminal; $140M equals the difference between the two rounded profit amounts."
          ]
        }
      ],
      "total": 140
    },
    "profit": {
      "gross": {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 1128,
        "notes": [
          "66% margin",
          "(0pp) Y/Y"
        ]
      },
      "operating": {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 249,
        "notes": [
          "15% margin",
          "+12pp Y/Y"
        ]
      },
      "net": {
        "id": "net_profit",
        "label": "Net profit",
        "value": 109,
        "notes": [
          "6% margin",
          "+29pp Y/Y"
        ]
      }
    },
    "operatingMetrics": [
      {
        "id": "attendance",
        "label": "Attendance",
        "value": "75000000",
        "unit": "count",
        "currency": null,
        "literal": "75M",
        "comparison": "eq",
        "basis": "unspecified",
        "notes": [
          "+28% Y/Y"
        ],
        "quote": "Attendance 75M  +28% Y/Y",
        "anchor": {
          "type": "image-box",
          "box": [
            220,
            1245,
            398,
            31
          ]
        }
      },
      {
        "id": "food_beverage_per_patron",
        "label": "Food & Beverage per patron",
        "value": "0.00787",
        "unit": "K",
        "currency": "USD",
        "literal": "$7.87",
        "comparison": "eq",
        "basis": "unspecified",
        "notes": [
          "+2% Y/Y"
        ],
        "quote": "Food & Beverage per patron $7.87 +2% Y/Y",
        "anchor": {
          "type": "image-box",
          "box": [
            103,
            1285,
            635,
            31
          ]
        }
      }
    ],
    "i18n": {
      "zh": {
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月 30 日的三个月",
        "revenue": {
          "notes": [
            "同比 +32%"
          ],
          "items": [
            {
              "id": "admissions",
              "label": "影院票务",
              "notes": [
                "同比 +33%"
              ]
            },
            {
              "id": "food_beverage",
              "label": "餐饮",
              "notes": [
                "同比 +30%"
              ]
            },
            {
              "id": "other_theatre",
              "label": "影院其他收入",
              "notes": [
                "同比 +26%",
                "礼品卡、套餐票、广告、零售、场地租赁"
              ]
            }
          ]
        },
        "costs": {
          "costOfRevenue": {
            "label": "收入成本",
            "items": [
              {
                "id": "film_exhibition_costs",
                "label": "电影放映成本"
              },
              {
                "id": "food_beverage_costs",
                "label": "餐饮成本"
              }
            ]
          },
          "operatingExpenses": {
            "items": [
              {
                "id": "operating",
                "label": "影院运营",
                "notes": [
                  "占收入 29%",
                  "同比 (6 个百分点)"
                ]
              },
              {
                "id": "rent",
                "label": "租金",
                "notes": [
                  "占收入 13%",
                  "同比 (4 个百分点)"
                ]
              },
              {
                "id": "ga",
                "label": "一般及行政费用",
                "notes": [
                  "占收入 5%",
                  "同比 +0 个百分点"
                ]
              },
              {
                "id": "depreciation_amortization",
                "label": "折旧及摊销",
                "notes": [
                  "占收入 4%",
                  "同比 (2 个百分点)"
                ]
              }
            ]
          }
        },
        "otherExpenses": {
          "items": [
            {
              "id": "tax_other",
              "label": "税费及其他",
              "notes": [
                "原图将所得税与其他净费用合并，1.40 亿美元为图中两个舍入后利润数字之差。"
              ]
            }
          ]
        },
        "profit": {
          "gross": {
            "id": "gross_profit",
            "label": "毛利润",
            "notes": [
              "利润率 66%",
              "同比 (0 个百分点)"
            ]
          },
          "operating": {
            "id": "operating_profit",
            "label": "营业利润",
            "notes": [
              "利润率 15%",
              "同比 +12 个百分点"
            ]
          },
          "net": {
            "id": "net_profit",
            "label": "净利润",
            "notes": [
              "利润率 6%",
              "同比 +29 个百分点"
            ]
          }
        },
        "operatingMetrics": [
          {
            "id": "attendance",
            "label": "观影人次",
            "notes": [
              "同比 +28%"
            ]
          },
          {
            "id": "food_beverage_per_patron",
            "label": "人均餐饮消费",
            "notes": [
              "同比 +2%"
            ]
          }
        ]
      }
    }
  });
})(window);
