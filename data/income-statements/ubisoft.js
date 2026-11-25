(function (global) {
  'use strict';
  const ssot = (global.INCOME_STATEMENT_SSOT = global.INCOME_STATEMENT_SSOT || { schemaVersion: 1, records: [] });
  ssot.records.push({
  "key": "ubisoft-h1-fy27",
  "company": "Ubisoft",
  "period": "H1 FY27",
  "periodNote": "Ending Sept. 2026",
  "currency": "€",
  "unit": "M",
  "decimals": 0,
  "sourceImage": "input/processed/ubisoft-h1-fy27.png",
  "roundingTolerance": 1,
  "revenue": {
    "total": 674,
    "notes": [
      "+2% Y/Y"
    ],
    "items": [
      {
        "id": "back_catalog",
        "label": "Back Catalog",
        "value": 331,
        "notes": [
          "(18%) Y/Y"
        ]
      },
      {
        "id": "new_titles",
        "label": "New Titles",
        "value": 343,
        "notes": [
          "+35% Y/Y"
        ]
      }
    ],
    "breakdowns": [
      {
        "id": "platform",
        "label": "Revenue by platform (based on net bookings)",
        "total": 674,
        "items": [
          {
            "id": "consoles",
            "label": "Consoles",
            "value": 323,
            "notes": [
              "(17%) Y/Y"
            ]
          },
          {
            "id": "pc",
            "label": "PC",
            "value": 202,
            "notes": [
              "+34% Y/Y"
            ]
          },
          {
            "id": "mobile",
            "label": "Mobile",
            "value": 94,
            "notes": [
              "+105% Y/Y"
            ]
          },
          {
            "id": "other_platform",
            "label": "Other",
            "value": 54,
            "notes": [
              "(26%) Y/Y"
            ]
          }
        ]
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "id": "cost_of_sales",
      "label": "Cost of sales",
      "value": 79
    },
    "operatingExpenses": {
      "total": 784,
      "items": [
        {
          "id": "rd",
          "label": "R&D",
          "value": 462,
          "notes": [
            "69% of revenue",
            "+3pp Y/Y"
          ]
        },
        {
          "id": "marketing",
          "label": "Marketing",
          "value": 149,
          "notes": [
            "22% of revenue",
            "+2pp Y/Y"
          ]
        },
        {
          "id": "admin",
          "label": "Admin.",
          "value": 124,
          "notes": [
            "18% of revenue",
            "(1pp) Y/Y"
          ]
        },
        {
          "id": "other_expense",
          "label": "Other",
          "value": 49,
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
      "value": 595,
      "notes": [
        "88% margin",
        "+1pp Y/Y"
      ]
    },
    "operating": {
      "id": "operating_loss",
      "label": "Operating loss",
      "value": -189,
      "notes": [
        "(28%) margin",
        "(10pp) Y/Y"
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
      "id": "net_bookings",
      "label": "Net bookings",
      "value": "645",
      "unit": "M",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$645M",
      "basis": "unspecified",
      "notes": [
        "-17% Y/Y"
      ],
      "quote": "Net bookings $645M -17% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          101,
          1238,
          491,
          74
        ]
      }
    }
  ],
  "i18n": {
    "zh": {
      "periodNote": "截至 2026 年 9 月",
      "operatingMetrics": [
        {
          "id": "net_bookings",
          "label": "净预订额",
          "notes": [
            "同比 -17%"
          ]
        }
      ],
      "revenue": {
        "notes": [
          "同比 +2%"
        ],
        "items": [
          {
            "id": "back_catalog",
            "label": "旧作",
            "notes": [
              "同比 (18%)"
            ]
          },
          {
            "id": "new_titles",
            "label": "新作",
            "notes": [
              "同比 +35%"
            ]
          }
        ],
        "breakdowns": [
          {
            "id": "platform",
            "label": "按平台划分的收入（按净预订额分布估算）",
            "items": [
              {
                "id": "consoles",
                "label": "主机",
                "notes": [
                  "同比 (17%)"
                ]
              },
              {
                "id": "pc",
                "label": "PC",
                "notes": [
                  "同比 +34%"
                ]
              },
              {
                "id": "mobile",
                "label": "移动端",
                "notes": [
                  "同比 +105%"
                ]
              },
              {
                "id": "other_platform",
                "label": "其他",
                "notes": [
                  "同比 (26%)"
                ]
              }
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "id": "cost_of_sales",
          "label": "销售成本"
        },
        "operatingExpenses": {
          "items": [
            {
              "id": "rd",
              "label": "研发",
              "notes": [
                "占收入 69%",
                "同比 +3 个百分点"
              ]
            },
            {
              "id": "marketing",
              "label": "营销",
              "notes": [
                "占收入 22%",
                "同比 +2 个百分点"
              ]
            },
            {
              "id": "admin",
              "label": "管理",
              "notes": [
                "占收入 18%",
                "同比 (1 个百分点)"
              ]
            },
            {
              "id": "other_expense",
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
          "id": "gross_profit",
          "label": "毛利润",
          "notes": [
            "利润率 88%",
            "同比 +1 个百分点"
          ]
        },
        "operating": {
          "id": "operating_loss",
          "label": "营业亏损",
          "notes": [
            "利润率 (28%)",
            "同比 (10 个百分点)"
          ]
        },
        "net": {
          "label": "原图未列示净损益",
          "notes": [
            "原图截至营业亏损。"
          ]
        }
      }
    }
  }
});
})(window);
