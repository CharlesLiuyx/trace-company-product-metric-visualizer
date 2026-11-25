/* Pure income-statement SSOT; Source-rounded values. */
(function(global){const ssot=global.INCOME_STATEMENT_SSOT=global.INCOME_STATEMENT_SSOT||{schemaVersion:1,records:[]};ssot.records.push({
  "key": "nu-q3-fy26",
  "company": "Nu",
  "period": "Q3 FY26",
  "periodNote": "Ending Sep. 2026",
  "currency": "$",
  "unit": "B",
  "decimals": 1,
  "sourceImage": "input/processed/nu-q3-fy26.png",
  "roundingTolerance": 0.101,
  "revenue": {
    "notes": [
      "+39% Y/Y"
    ],
    "items": [
      {
        "label": "Interest income",
        "id": "interest_income",
        "value": 5.0,
        "notes": [
          "+40% Y/Y"
        ],
        "children": [
          {
            "label": "Credit card",
            "id": "credit_card",
            "value": 1.9,
            "notes": [
              "+56% Y/Y"
            ]
          },
          {
            "label": "Lending",
            "id": "lending",
            "value": 1.8,
            "notes": [
              "+41% Y/Y"
            ]
          },
          {
            "label": "Other",
            "id": "other_interest",
            "value": 1.3,
            "notes": [
              "+20% Y/Y"
            ]
          }
        ]
      },
      {
        "label": "Fee & commission income",
        "id": "fee_commission_income",
        "value": 0.8,
        "notes": [
          "+37% Y/Y"
        ]
      }
    ],
    "total": 5.8
  },
  "costs": {
    "costOfRevenue": {
      "label": "Interest, credit loss, and transactional costs",
      "items": [
        {
          "label": "Interest & other",
          "id": "interest_other",
          "value": 1.6
        },
        {
          "label": "Credit loss allowance",
          "id": "credit_loss_allowance",
          "value": 1.7
        },
        {
          "label": "Transactional",
          "id": "transactional",
          "value": 0.1
        }
      ],
      "value": 3.4
    },
    "operatingExpenses": {
      "items": [
        {
          "label": "G&A",
          "id": "ga",
          "value": 0.6,
          "notes": [
            "10% of revenue",
            "+2pp Y/Y"
          ]
        },
        {
          "label": "Customer Support",
          "id": "customer_support",
          "value": 0.2,
          "notes": [
            "4% of revenue",
            "(0pp) Y/Y"
          ]
        },
        {
          "label": "Other expenses",
          "id": "other_expenses",
          "value": 0.1,
          "notes": [
            "2% of revenue",
            "(0pp) Y/Y",
            "The Source amount matches other expenses net of other income in the IFRS statement."
          ]
        },
        {
          "label": "Marketing",
          "id": "marketing",
          "value": 0.1,
          "notes": [
            "2% of revenue",
            "+0pp Y/Y"
          ]
        }
      ],
      "total": 1.1
    },
    "tax": {
      "label": "Tax",
      "id": "tax",
      "value": 0.3
    }
  },
  "profit": {
    "gross": {
      "label": "Gross profit",
      "id": "gross_profit",
      "value": 2.4,
      "notes": [
        "42% margin",
        "(2pp) Y/Y"
      ]
    },
    "operating": {
      "label": "Pretax income",
      "id": "pretax_income",
      "value": 1.4,
      "notes": [
        "23% margin",
        "(3pp) Y/Y",
        "Source amounts are independently rounded. Nu separately reports a share of loss in associates ($8.341M), which the graphic does not show."
      ]
    },
    "net": {
      "label": "Net income",
      "id": "net_income",
      "value": 1.1,
      "notes": [
        "19% margin",
        "(0pp) Y/Y"
      ]
    }
  },
  "operatingMetrics": [
    {
      "id": "customers",
      "label": "Customers",
      "value": "143000000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "143M",
      "basis": "unspecified",
      "notes": [
        "+12% Y/Y"
      ],
      "anchor": {
        "type": "image-box",
        "box": [
          71,
          1202,
          211,
          150
        ]
      },
      "quote": "Customers\n143M\n+12% Y/Y"
    },
    {
      "id": "deposits",
      "label": "Deposits",
      "value": "47.5",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$47.5B",
      "basis": "unspecified",
      "notes": [
        "+19% Y/Y"
      ],
      "anchor": {
        "type": "image-box",
        "box": [
          292,
          1202,
          211,
          150
        ]
      },
      "quote": "Deposits\n$47.5B\n+19% Y/Y"
    }
  ],
  "i18n": {
    "zh": {
      "period": "2026 财年第三季度",
      "periodNote": "截至 2026 年 9 月",
      "revenue": {
        "notes": [
          "同比 +39%"
        ],
        "items": [
          {
            "label": "利息收入",
            "notes": [
              "同比 +40%"
            ],
            "children": [
              {
                "label": "信用卡",
                "notes": [
                  "同比 +56%"
                ]
              },
              {
                "label": "贷款",
                "notes": [
                  "同比 +41%"
                ]
              },
              {
                "label": "其他",
                "notes": [
                  "同比 +20%"
                ]
              }
            ]
          },
          {
            "label": "手续费及佣金收入",
            "notes": [
              "同比 +37%"
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "label": "利息、信用损失及交易成本",
          "items": [
            {
              "label": "利息及其他费用"
            },
            {
              "label": "信用损失拨备"
            },
            {
              "label": "交易费用"
            }
          ]
        },
        "operatingExpenses": {
          "items": [
            {
              "label": "一般及行政费用",
              "notes": [
                "占收入 10%",
                "同比 +2 个百分点"
              ]
            },
            {
              "label": "客户支持",
              "notes": [
                "占收入 4%",
                "同比 (0 个百分点)"
              ]
            },
            {
              "label": "其他费用",
              "notes": [
                "占收入 2%",
                "同比 (0 个百分点)",
                "原图金额对应 IFRS 财报中其他费用扣除其他收入后的净额。"
              ]
            },
            {
              "label": "营销费用",
              "notes": [
                "占收入 2%",
                "同比 +0 个百分点"
              ]
            }
          ]
        },
        "tax": {
          "label": "所得税"
        }
      },
      "profit": {
        "gross": {
          "label": "毛利润",
          "notes": [
            "利润率 42%",
            "同比 (2 个百分点)"
          ]
        },
        "operating": {
          "label": "税前利润",
          "notes": [
            "利润率 23%",
            "同比 (3 个百分点)",
            "原图金额各自四舍五入。Nu 的 IFRS 财报另列联营公司亏损 ($8.341M)，原图未单列。"
          ]
        },
        "net": {
          "label": "净利润",
          "notes": [
            "利润率 19%",
            "同比 (0 个百分点)"
          ]
        }
      },
      "operatingMetrics": [
        {
          "label": "客户",
          "notes": [
            "同比 +12%"
          ]
        },
        {
          "label": "存款",
          "notes": [
            "同比 +19%"
          ]
        }
      ]
    }
  }
});
ssot.records.push({
  "key": "nu-q2-fy26",
  "company": "Nu",
  "period": "Q2 FY26",
  "periodNote": "Ending Jun. 2026",
  "currency": "$",
  "unit": "B",
  "decimals": 1,
  "sourceImage": "input/processed/nu-q2-fy26.png",
  "roundingTolerance": 0.15,
  "revenue": {
    "total": 5.5,
    "notes": [
      "+50% Y/Y",
      "Source-rounded interest components total $4.7B and revenue components total $5.6B."
    ],
    "items": [
      {
        "id": "interest_income",
        "label": "Interest income",
        "value": 4.8,
        "notes": [
          "+52% Y/Y"
        ],
        "children": [
          {
            "id": "credit_card",
            "label": "Credit card",
            "value": 1.8,
            "notes": [
              "+65% Y/Y"
            ]
          },
          {
            "id": "lending",
            "label": "Lending",
            "value": 1.7,
            "notes": [
              "+54% Y/Y"
            ]
          },
          {
            "id": "other_interest",
            "label": "Other",
            "value": 1.2,
            "notes": [
              "+34% Y/Y"
            ]
          }
        ]
      },
      {
        "id": "fee_commission_income",
        "label": "Fee & commission income",
        "value": 0.8,
        "notes": [
          "+39% Y/Y"
        ]
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "label": "Interest, credit loss, and transactional costs",
      "value": 3.2,
      "items": [
        {
          "id": "interest_other",
          "label": "Interest & other",
          "value": 1.6
        },
        {
          "id": "credit_loss_allowance",
          "label": "Credit loss allowance",
          "value": 1.5
        },
        {
          "id": "transactional",
          "label": "Transactional",
          "value": 0.1
        }
      ]
    },
    "operatingExpenses": {
      "total": 1.1,
      "items": [
        {
          "id": "ga",
          "label": "G&A",
          "value": 0.6,
          "notes": [
            "11% of revenue",
            "+2pp Y/Y"
          ]
        },
        {
          "id": "customer_support",
          "label": "Customer Support",
          "value": 0.2,
          "notes": [
            "4% of revenue",
            "(0pp) Y/Y"
          ]
        },
        {
          "id": "other_expenses",
          "label": "Other expenses",
          "value": 0.2,
          "notes": [
            "3% of revenue",
            "+1pp Y/Y"
          ]
        },
        {
          "id": "marketing",
          "label": "Marketing",
          "value": 0.1,
          "notes": [
            "2% of revenue",
            "+0pp Y/Y"
          ]
        }
      ]
    },
    "tax": {
      "id": "tax",
      "label": "Tax",
      "value": 0.2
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
      "value": 2.3,
      "notes": [
        "43% margin",
        "+0pp Y/Y"
      ]
    },
    "operating": {
      "id": "pretax_income",
      "label": "Pretax income",
      "value": 1.2,
      "notes": [
        "22% margin",
        "(1pp) Y/Y"
      ]
    },
    "net": {
      "id": "net_income",
      "label": "Net income",
      "value": 1.1,
      "notes": [
        "19% margin",
        "+2pp Y/Y",
        "Source-rounded pretax income less tax is $1.0B."
      ]
    }
  },
  "i18n": {
    "zh": {
      "period": "2026 财年第二季度",
      "periodNote": "截至 2026 年 6 月",
      "revenue": {
        "notes": [
          "同比 +50%",
          "原图金额各自四舍五入：利息收入分项合计 47 亿美元，收入分项合计 56 亿美元。"
        ],
        "items": [
          {
            "label": "利息收入",
            "notes": [
              "同比 +52%"
            ],
            "children": [
              {
                "label": "信用卡",
                "notes": [
                  "同比 +65%"
                ]
              },
              {
                "label": "贷款",
                "notes": [
                  "同比 +54%"
                ]
              },
              {
                "label": "其他",
                "notes": [
                  "同比 +34%"
                ]
              }
            ]
          },
          {
            "label": "手续费及佣金收入",
            "notes": [
              "同比 +39%"
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "label": "利息、信用损失及交易成本",
          "items": [
            {
              "label": "利息及其他"
            },
            {
              "label": "信用损失准备"
            },
            {
              "label": "交易成本"
            }
          ]
        },
        "operatingExpenses": {
          "items": [
            {
              "label": "一般及行政费用",
              "notes": [
                "占收入 11%",
                "同比 +2 个百分点"
              ]
            },
            {
              "label": "客户支持",
              "notes": [
                "占收入 4%",
                "同比 (0 个百分点)"
              ]
            },
            {
              "label": "其他费用",
              "notes": [
                "占收入 3%",
                "同比 +1 个百分点"
              ]
            },
            {
              "label": "营销",
              "notes": [
                "占收入 2%",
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
          "label": "毛利润",
          "notes": [
            "利润率 43%",
            "同比 +0 个百分点"
          ]
        },
        "operating": {
          "label": "税前利润",
          "notes": [
            "利润率 22%",
            "同比 (1 个百分点)"
          ]
        },
        "net": {
          "label": "净利润",
          "notes": [
            "利润率 19%",
            "同比 +2 个百分点",
            "原图金额各自四舍五入：税前利润减税费为 10 亿美元。"
          ]
        }
      },
      "operatingMetrics": [
        {
          "label": "客户",
          "notes": [
            "同比 +13%"
          ]
        },
        {
          "label": "存款",
          "notes": [
            "同比 +18%"
          ]
        }
      ]
    }
  },
  "operatingMetrics": [
    {
      "id": "customers",
      "label": "Customers",
      "value": "139000000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "139M",
      "basis": "unspecified",
      "notes": [
        "+13% Y/Y"
      ],
      "quote": "Customers\n139M\n+13% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          71,
          1202,
          211,
          150
        ]
      }
    },
    {
      "id": "deposits",
      "label": "Deposits",
      "value": "45.3",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$45.3B",
      "basis": "unspecified",
      "notes": [
        "+18% Y/Y"
      ],
      "quote": "Deposits\n$45.3B\n+18% Y/Y",
      "anchor": {
        "type": "image-box",
        "box": [
          293,
          1202,
          211,
          150
        ]
      }
    }
  ]
},
{
  "key": "nu-q1-fy26",
  "company": "Nu",
  "period": "Q1 FY26",
  "periodNote": "Ending Mar. 2026",
  "currency": "$",
  "unit": "B",
  "decimals": 1,
  "sourceImage": "input/processed/nu-q1-fy26.png",
  "roundingTolerance": 0.15,
  "revenue": {
    "total": 5,
    "notes": [
      "+53% Y/Y"
    ],
    "items": [
      {
        "id": "interest_income",
        "label": "Interest income",
        "value": 4.3,
        "notes": [
          "+56% Y/Y"
        ],
        "children": [
          {
            "id": "credit_card",
            "label": "Credit card",
            "value": 1.6,
            "notes": [
              "+64% Y/Y"
            ]
          },
          {
            "id": "lending",
            "label": "Lending",
            "value": 1.6,
            "notes": [
              "+59% Y/Y"
            ]
          },
          {
            "id": "other_interest",
            "label": "Other",
            "value": 1.1,
            "notes": [
              "+44% Y/Y"
            ]
          }
        ]
      },
      {
        "id": "fee_commission_income",
        "label": "Fee & commission income",
        "value": 0.7,
        "notes": [
          "+34% Y/Y"
        ]
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "label": "Interest, credit loss, and transactional costs",
      "value": 3.1,
      "items": [
        {
          "id": "credit_loss_allowance",
          "label": "Credit loss allowance",
          "value": 1.7
        },
        {
          "id": "interest_other",
          "label": "Interest & other",
          "value": 1.3
        },
        {
          "id": "transactional",
          "label": "Transactional",
          "value": 0.1
        }
      ]
    },
    "operatingExpenses": {
      "total": 0.9,
      "items": [
        {
          "id": "ga",
          "label": "G&A",
          "value": 0.5,
          "notes": [
            "10% of revenue",
            "+1pp Y/Y"
          ]
        },
        {
          "id": "customer_support",
          "label": "Customer Support",
          "value": 0.2,
          "notes": [
            "4% of revenue",
            "(1pp) Y/Y"
          ]
        },
        {
          "id": "other_expenses",
          "label": "Other expenses",
          "value": 0.1,
          "notes": [
            "3% of revenue",
            "+2pp Y/Y"
          ]
        },
        {
          "id": "marketing",
          "label": "Marketing",
          "value": 0.1,
          "notes": [
            "1% of revenue",
            "(0pp) Y/Y"
          ]
        }
      ]
    },
    "tax": {
      "id": "tax",
      "label": "Tax",
      "value": 0.1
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
      "value": 1.9,
      "notes": [
        "38% margin",
        "(3pp) Y/Y"
      ]
    },
    "operating": {
      "id": "pretax_income",
      "label": "Pretax income",
      "value": 1,
      "notes": [
        "19% margin",
        "(5pp) Y/Y"
      ]
    },
    "net": {
      "id": "net_income",
      "label": "Net income",
      "value": 0.9,
      "notes": [
        "18% margin",
        "+0pp Y/Y"
      ]
    }
  },
  "i18n": {
    "zh": {
      "period": "2026 财年第一季度",
      "periodNote": "截至 2026 年 3 月",
      "revenue": {
        "notes": [
          "同比 +53%"
        ],
        "items": [
          {
            "label": "利息收入",
            "notes": [
              "同比 +56%"
            ],
            "children": [
              {
                "label": "信用卡",
                "notes": [
                  "同比 +64%"
                ]
              },
              {
                "label": "贷款",
                "notes": [
                  "同比 +59%"
                ]
              },
              {
                "label": "其他",
                "notes": [
                  "同比 +44%"
                ]
              }
            ]
          },
          {
            "label": "手续费及佣金收入",
            "notes": [
              "同比 +34%"
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "label": "利息、信用损失及交易成本",
          "items": [
            {
              "label": "信用损失准备"
            },
            {
              "label": "利息及其他"
            },
            {
              "label": "交易成本"
            }
          ]
        },
        "operatingExpenses": {
          "items": [
            {
              "label": "一般及行政费用",
              "notes": [
                "占收入 10%",
                "同比 +1 个百分点"
              ]
            },
            {
              "label": "客户支持",
              "notes": [
                "占收入 4%",
                "同比 (1 个百分点)"
              ]
            },
            {
              "label": "其他费用",
              "notes": [
                "占收入 3%",
                "同比 +2 个百分点"
              ]
            },
            {
              "label": "营销",
              "notes": [
                "占收入 1%",
                "同比 (0 个百分点)"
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
            "同比 (3 个百分点)"
          ]
        },
        "operating": {
          "label": "税前利润",
          "notes": [
            "利润率 19%",
            "同比 (5 个百分点)"
          ]
        },
        "net": {
          "label": "净利润",
          "notes": [
            "利润率 18%",
            "同比 +0 个百分点"
          ]
        }
      }
    }
  }
},
{
  "key": "nu-q4-fy25",
  "company": "Nu",
  "period": "Q4 FY25",
  "periodNote": "Ending Dec. 2025",
  "currency": "$",
  "unit": "B",
  "decimals": 1,
  "sourceImage": "input/processed/nu-q4-fy25.png",
  "roundingTolerance": 0.15,
  "revenue": {
    "total": 4.7,
    "notes": [
      "+57% Y/Y"
    ],
    "items": [
      {
        "id": "interest_income",
        "label": "Interest income",
        "value": 4,
        "notes": [
          "+60% Y/Y"
        ],
        "children": [
          {
            "id": "credit_card",
            "label": "Credit card",
            "value": 1.3,
            "notes": [
              "+54% Y/Y"
            ]
          },
          {
            "id": "lending",
            "label": "Lending",
            "value": 1.4,
            "notes": [
              "+61% Y/Y"
            ]
          },
          {
            "id": "other_interest",
            "label": "Other",
            "value": 1.3,
            "notes": [
              "+66% Y/Y"
            ]
          }
        ]
      },
      {
        "id": "fee_commission_income",
        "label": "Fee & commission income",
        "value": 0.7,
        "notes": [
          "+39% Y/Y"
        ]
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "label": "Interest, credit loss, and transactional costs",
      "value": 2.7,
      "notes": [
        "The displayed components total $2.7B; revenue less gross profit is $2.8B because the source chart rounds each amount."
      ],
      "items": [
        {
          "id": "interest_other",
          "label": "Interest & other",
          "value": 1.4
        },
        {
          "id": "credit_loss_allowance",
          "label": "Credit loss allowance",
          "value": 1.2
        },
        {
          "id": "transactional",
          "label": "Transactional",
          "value": 0.1
        }
      ]
    },
    "operatingExpenses": {
      "total": 0.9,
      "notes": [
        "The displayed operating-expense components total $0.8B because the source chart rounds each amount."
      ],
      "items": [
        {
          "id": "ga",
          "label": "G&A",
          "value": 0.4,
          "notes": [
            "9% of revenue",
            "(1pp) Y/Y"
          ]
        },
        {
          "id": "customer_support",
          "label": "Customer Support",
          "value": 0.2,
          "notes": [
            "4% of revenue",
            "(2pp) Y/Y"
          ]
        },
        {
          "id": "marketing",
          "label": "Marketing",
          "value": 0.1,
          "notes": [
            "3% of revenue",
            "+1pp Y/Y"
          ]
        },
        {
          "id": "other_expenses",
          "label": "Other expenses",
          "value": 0.1,
          "notes": [
            "3% of revenue",
            "+1pp Y/Y"
          ]
        }
      ]
    },
    "tax": {
      "id": "tax",
      "label": "Tax",
      "value": 0.2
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
      "value": 1.9,
      "notes": [
        "41% margin",
        "(4pp) Y/Y"
      ]
    },
    "operating": {
      "id": "pretax_income",
      "label": "Pretax income",
      "value": 1.1,
      "notes": [
        "23% margin",
        "(3pp) Y/Y"
      ]
    },
    "net": {
      "id": "net_income",
      "label": "Net income",
      "value": 0.9,
      "notes": [
        "19% margin",
        "+1pp Y/Y"
      ]
    }
  },
  "i18n": {
    "zh": {
      "period": "2025 财年第四季度",
      "periodNote": "截至 2025 年 12 月",
      "revenue": {
        "notes": [
          "同比 +57%"
        ],
        "items": [
          {
            "label": "利息收入",
            "notes": [
              "同比 +60%"
            ],
            "children": [
              {
                "label": "信用卡",
                "notes": [
                  "同比 +54%"
                ]
              },
              {
                "label": "贷款",
                "notes": [
                  "同比 +61%"
                ]
              },
              {
                "label": "其他",
                "notes": [
                  "同比 +66%"
                ]
              }
            ]
          },
          {
            "label": "手续费及佣金收入",
            "notes": [
              "同比 +39%"
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "label": "利息、信用损失及交易成本",
          "notes": [
            "图中分项合计为 27 亿美元；因各金额四舍五入，收入减毛利润为 28 亿美元。"
          ],
          "items": [
            {
              "label": "利息及其他"
            },
            {
              "label": "信用损失准备"
            },
            {
              "label": "交易成本"
            }
          ]
        },
        "operatingExpenses": {
          "notes": [
            "图中运营费用分项因各金额四舍五入，合计为 8 亿美元。"
          ],
          "items": [
            {
              "label": "一般及行政费用",
              "notes": [
                "占收入 9%",
                "同比 (1 个百分点)"
              ]
            },
            {
              "label": "客户支持",
              "notes": [
                "占收入 4%",
                "同比 (2 个百分点)"
              ]
            },
            {
              "label": "营销",
              "notes": [
                "占收入 3%",
                "同比 +1 个百分点"
              ]
            },
            {
              "label": "其他费用",
              "notes": [
                "占收入 3%",
                "同比 +1 个百分点"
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
            "利润率 41%",
            "同比 (4 个百分点)"
          ]
        },
        "operating": {
          "label": "税前利润",
          "notes": [
            "利润率 23%",
            "同比 (3 个百分点)"
          ]
        },
        "net": {
          "label": "净利润",
          "notes": [
            "利润率 19%",
            "同比 +1 个百分点"
          ]
        }
      }
    }
  }
},
{
  "key": "nu-q3-fy25",
  "company": "Nu",
  "period": "Q3 FY25",
  "periodNote": "Ending Sep. 2025",
  "currency": "$",
  "unit": "B",
  "decimals": 1,
  "sourceImage": "input/processed/nu-q3-fy25.png",
  "roundingTolerance": 0.15,
  "revenue": {
    "total": 4.2,
    "notes": [
      "+42% Y/Y"
    ],
    "items": [
      {
        "id": "interest_income",
        "label": "Interest income",
        "value": 3.6,
        "notes": [
          "+45% Y/Y"
        ],
        "children": [
          {
            "id": "credit_card",
            "label": "Credit card",
            "value": 1.2,
            "notes": [
              "+26% Y/Y"
            ]
          },
          {
            "id": "lending",
            "label": "Lending",
            "value": 1.3,
            "notes": [
              "+59% Y/Y"
            ]
          },
          {
            "id": "other_interest",
            "label": "Other",
            "value": 1.1,
            "notes": [
              "+54% Y/Y"
            ]
          }
        ]
      },
      {
        "id": "fee_commission_income",
        "label": "Fee & commission income",
        "value": 0.6,
        "notes": [
          "+27% Y/Y"
        ]
      }
    ]
  },
  "costs": {
    "costOfRevenue": {
      "label": "Interest, credit loss, and transactional costs",
      "value": 2.4,
      "items": [
        {
          "id": "interest_other",
          "label": "Interest & other",
          "value": 1.3
        },
        {
          "id": "credit_loss_allowance",
          "label": "Credit loss allowance",
          "value": 1
        },
        {
          "id": "transactional",
          "label": "Transactional",
          "value": 0.1
        }
      ]
    },
    "operatingExpenses": {
      "total": 0.7,
      "items": [
        {
          "id": "ga",
          "label": "G&A",
          "value": 0.3,
          "notes": [
            "8% of revenue",
            "(1pp) Y/Y"
          ]
        },
        {
          "id": "customer_support",
          "label": "Customer Support",
          "value": 0.2,
          "notes": [
            "4% of revenue",
            "(0pp) Y/Y"
          ]
        },
        {
          "id": "marketing",
          "label": "Marketing",
          "value": 0.1,
          "notes": [
            "2% of revenue",
            "(2pp) Y/Y"
          ]
        },
        {
          "id": "other_expenses",
          "label": "Other expenses",
          "value": 0.1,
          "notes": [
            "2% of revenue",
            "(1pp) Y/Y"
          ]
        }
      ]
    },
    "tax": {
      "id": "tax",
      "label": "Tax",
      "value": 0.3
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
      "value": 1.8,
      "notes": [
        "43% margin",
        "(2pp) Y/Y"
      ]
    },
    "operating": {
      "id": "pretax_income",
      "label": "Pretax income",
      "value": 1.1,
      "notes": [
        "27% margin",
        "+2pp Y/Y"
      ]
    },
    "net": {
      "id": "net_income",
      "label": "Net income",
      "value": 0.8,
      "notes": [
        "19% margin",
        "(0pp) Y/Y"
      ]
    }
  },
  "i18n": {
    "zh": {
      "period": "2025 财年第三季度",
      "periodNote": "截至 2025 年 9 月",
      "revenue": {
        "notes": [
          "同比 +42%"
        ],
        "items": [
          {
            "label": "利息收入",
            "notes": [
              "同比 +45%"
            ],
            "children": [
              {
                "label": "信用卡",
                "notes": [
                  "同比 +26%"
                ]
              },
              {
                "label": "贷款",
                "notes": [
                  "同比 +59%"
                ]
              },
              {
                "label": "其他",
                "notes": [
                  "同比 +54%"
                ]
              }
            ]
          },
          {
            "label": "手续费及佣金收入",
            "notes": [
              "同比 +27%"
            ]
          }
        ]
      },
      "costs": {
        "costOfRevenue": {
          "label": "利息、信用损失及交易成本",
          "items": [
            {
              "label": "利息及其他"
            },
            {
              "label": "信用损失准备"
            },
            {
              "label": "交易成本"
            }
          ]
        },
        "operatingExpenses": {
          "items": [
            {
              "label": "一般及行政费用",
              "notes": [
                "占收入 8%",
                "同比 (1 个百分点)"
              ]
            },
            {
              "label": "客户支持",
              "notes": [
                "占收入 4%",
                "同比 (0 个百分点)"
              ]
            },
            {
              "label": "营销",
              "notes": [
                "占收入 2%",
                "同比 (2 个百分点)"
              ]
            },
            {
              "label": "其他费用",
              "notes": [
                "占收入 2%",
                "同比 (1 个百分点)"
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
            "利润率 43%",
            "同比 (2 个百分点)"
          ]
        },
        "operating": {
          "label": "税前利润",
          "notes": [
            "利润率 27%",
            "同比 +2 个百分点"
          ]
        },
        "net": {
          "label": "净利润",
          "notes": [
            "利润率 19%",
            "同比 (0 个百分点)"
          ]
        }
      }
    }
  }
});})(window);
