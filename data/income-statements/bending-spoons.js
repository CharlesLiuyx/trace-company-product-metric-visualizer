(function (global) {
  'use strict';

  const ssot = (global.INCOME_STATEMENT_SSOT = global.INCOME_STATEMENT_SSOT || {
    schemaVersion: 1,
    records: [],
  });

  ssot.records.push({
    "key": "bending-spoons-q3-fy26",
    "company": "Bending Spoons",
    "period": "Q3 FY26",
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "sourceImage": "input/processed/bending-spoons-q3-fy26.png",
    "roundingTolerance": 1.1,
    "notes": [
      "The rounded gross profit and cost of revenue differ from revenue by one display unit.",
      "The Source combines interest expense and other expense under Interest.",
      "The tax benefit shown in the Source differs from the amount in the company filing."
    ],
    "revenue": {
      "total": 780,
      "notes": [
        "+125% Y/Y"
      ],
      "items": [
        {
          "id": "subscription",
          "label": "Subscription",
          "value": 620,
          "notes": [
            "+93% Y/Y"
          ]
        },
        {
          "id": "advertising",
          "label": "Advertising",
          "value": 79,
          "notes": [
            "+401% Y/Y"
          ]
        },
        {
          "id": "other",
          "label": "Other",
          "value": 81,
          "notes": [
            "+799% Y/Y"
          ]
        }
      ]
    },
    "costs": {
      "costOfRevenue": {
        "id": "cost_of_revenue",
        "label": "Cost of revenue",
        "value": 367
      },
      "operatingExpenses": {
        "total": 242,
        "items": [
          {
            "id": "ga",
            "label": "G&A",
            "value": 139,
            "notes": [
              "18% of revenue",
              "+2pp Y/Y"
            ]
          },
          {
            "id": "sm",
            "label": "S&M",
            "value": 60,
            "notes": [
              "8% of revenue",
              "(0pp) Y/Y"
            ]
          },
          {
            "id": "rnd",
            "label": "R&D",
            "value": 43,
            "notes": [
              "6% of revenue",
              "(1pp) Y/Y"
            ]
          }
        ]
      },
      "tax": {
        "value": 0,
        "label": "Tax expense"
      }
    },
    "otherIncome": {
      "total": 42,
      "items": [
        {
          "id": "tax_benefit",
          "label": "Tax benefit",
          "value": 42
        }
      ]
    },
    "otherExpenses": {
      "total": 124,
      "items": [
        {
          "id": "interest",
          "label": "Interest",
          "value": 124
        }
      ]
    },
    "profit": {
      "gross": {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 414,
        "notes": [
          "53% margin",
          "(14pp) Y/Y"
        ]
      },
      "operating": {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 172,
        "notes": [
          "22% margin",
          "(15pp) Y/Y"
        ]
      },
      "net": {
        "id": "net_profit",
        "label": "Net profit",
        "value": 90,
        "notes": [
          "12% margin",
          "(13pp) Y/Y"
        ]
      }
    },
    "i18n": {
      "zh": {
        "revenue": {
          "notes": [
            "同比 +125%"
          ],
          "items": [
            {
              "id": "subscription",
              "label": "订阅",
              "notes": [
                "同比 +93%"
              ]
            },
            {
              "id": "advertising",
              "label": "广告",
              "notes": [
                "同比 +401%"
              ]
            },
            {
              "id": "other",
              "label": "其他",
              "notes": [
                "同比 +799%"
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
                "id": "ga",
                "label": "管理费用",
                "notes": [
                  "占收入 18%",
                  "同比 +2 个百分点"
                ]
              },
              {
                "id": "sm",
                "label": "销售与市场",
                "notes": [
                  "占收入 8%",
                  "同比 (0 个百分点)"
                ]
              },
              {
                "id": "rnd",
                "label": "研发",
                "notes": [
                  "占收入 6%",
                  "同比 (1 个百分点)"
                ]
              }
            ]
          }
        },
        "otherIncome": {
          "items": [
            {
              "id": "tax_benefit",
              "label": "所得税收益"
            }
          ]
        },
        "otherExpenses": {
          "items": [
            {
              "id": "interest",
              "label": "利息"
            }
          ]
        },
        "profit": {
          "gross": {
            "id": "gross_profit",
            "label": "毛利润",
            "notes": [
              "毛利率 53%",
              "同比 (14 个百分点)"
            ]
          },
          "operating": {
            "id": "operating_profit",
            "label": "营业利润",
            "notes": [
              "利润率 22%",
              "同比 (15 个百分点)"
            ]
          },
          "net": {
            "id": "net_profit",
            "label": "净利润",
            "notes": [
              "利润率 12%",
              "同比 (13 个百分点)"
            ]
          }
        },
        "notes": [
          "原图取整后，毛利润和收入成本的合计与收入相差一个显示单位。",
          "原图将利息支出和其他支出合并标为利息。",
          "原图标示的所得税收益与公司财报披露的金额有差异。"
        ]
      }
    }
  });
})(window);
