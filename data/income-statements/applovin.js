/* Pure financial SSOT; geometry is in the View Adapter. */
(function(global){ const ssot=global.INCOME_STATEMENT_SSOT=global.INCOME_STATEMENT_SSOT||{schemaVersion:1,records:[]}; ssot.records.push(...[
  {
    "key": "applovin-q3-fy25",
    "company": "AppLovin",
    "period": "Q3 FY25",
    "periodNote": "Quarter ended Sep. 30, 2025",
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "sourceImage": "input/processed/applovin-q3-fy25.png",
    "roundingTolerance": 1.1,
    "notes": [
      "The source labels operating expenses at $151M while its displayed G&A, S&M, and R&D components sum to $152M; all displayed values are retained within the documented $1M rounding difference."
    ],
    "revenue": {
      "total": 1405,
      "notes": [
        "+68% Y/Y"
      ],
      "items": [
        {
          "id": "united_states",
          "label": "United States",
          "value": 688,
          "notes": [
            "+62% Y/Y"
          ]
        },
        {
          "id": "rest_of_world",
          "label": "Rest of the world",
          "value": 717,
          "notes": [
            "+75% Y/Y"
          ]
        }
      ]
    },
    "costs": {
      "costOfRevenue": {
        "id": "cost_of_revenue",
        "label": "Cost of revenue",
        "value": 175
      },
      "operatingExpenses": {
        "total": 151,
        "items": [
          {
            "id": "ga",
            "label": "G&A",
            "value": 59,
            "notes": [
              "4% of revenue",
              "(0pp) Y/Y"
            ]
          },
          {
            "id": "sm",
            "label": "S&M",
            "value": 49,
            "notes": [
              "3% of revenue",
              "(4pp) Y/Y"
            ]
          },
          {
            "id": "rnd",
            "label": "R&D",
            "value": 44,
            "notes": [
              "3% of revenue",
              "(7pp) Y/Y"
            ]
          }
        ]
      },
      "tax": {
        "id": "tax",
        "label": "Tax",
        "value": 185
      }
    },
    "otherIncome": {
      "total": 0,
      "items": []
    },
    "otherExpenses": {
      "total": 58,
      "items": [
        {
          "id": "other",
          "label": "Other",
          "value": 58
        }
      ]
    },
    "profit": {
      "gross": {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 1230,
        "notes": [
          "88% margin",
          "+2pp Y/Y"
        ]
      },
      "operating": {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 1079,
        "notes": [
          "77% margin",
          "+13pp Y/Y"
        ]
      },
      "net": {
        "id": "net_profit",
        "label": "Net profit",
        "value": 836,
        "notes": [
          "59% margin",
          "+7pp Y/Y"
        ]
      }
    },
    "i18n": {
      "zh": {
        "period": "2025 财年第三季度",
        "periodNote": "截至 2025 年 9 月 30 日的季度",
        "revenue": {
          "notes": [
            "同比 +68%"
          ],
          "items": [
            {
              "id": "united_states",
              "label": "美国",
              "notes": [
                "同比 +62%"
              ]
            },
            {
              "id": "rest_of_world",
              "label": "世界其他地区",
              "notes": [
                "同比 +75%"
              ]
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
                "id": "ga",
                "label": "管理费用",
                "notes": [
                  "占收入 4%",
                  "同比 (0 个百分点)"
                ]
              },
              {
                "id": "sm",
                "label": "销售与市场",
                "notes": [
                  "占收入 3%",
                  "同比 (4 个百分点)"
                ]
              },
              {
                "id": "rnd",
                "label": "研发",
                "notes": [
                  "占收入 3%",
                  "同比 (7 个百分点)"
                ]
              }
            ]
          },
          "tax": {
            "label": "税费"
          }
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
              "利润率 88%",
              "同比 +2 个百分点"
            ]
          },
          "operating": {
            "label": "营业利润",
            "notes": [
              "利润率 77%",
              "同比 +13 个百分点"
            ]
          },
          "net": {
            "label": "净利润",
            "notes": [
              "利润率 59%",
              "同比 +7 个百分点"
            ]
          }
        }
      }
    }
  },
  {
    "key": "applovin-q4-fy25",
    "company": "AppLovin",
    "period": "Q4 FY25",
    "periodNote": "Quarter ended Dec. 31, 2025",
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "sourceImage": "input/processed/applovin-q4-fy25.png",
    "roundingTolerance": 70.1,
    "notes": [
      "The source infographic independently labels Tax at $185M and Other at $58M; those displayed deductions do not reconcile to its $1,102M net-profit label. The values are retained for source fidelity within the documented $70M source-chart discrepancy."
    ],
    "revenue": {
      "total": 1658,
      "notes": [
        "+66% Y/Y"
      ],
      "items": [
        {
          "id": "united_states",
          "label": "United States",
          "value": 865,
          "notes": [
            "+64% Y/Y"
          ]
        },
        {
          "id": "rest_of_world",
          "label": "Rest of the world",
          "value": 792,
          "notes": [
            "+68% Y/Y"
          ]
        }
      ]
    },
    "costs": {
      "costOfRevenue": {
        "id": "cost_of_revenue",
        "label": "Cost of revenue",
        "value": 184
      },
      "operatingExpenses": {
        "total": 199,
        "items": [
          {
            "id": "rnd",
            "label": "R&D",
            "value": 82,
            "notes": [
              "5% of revenue",
              "(6pp) Y/Y"
            ]
          },
          {
            "id": "sm",
            "label": "S&M",
            "value": 49,
            "notes": [
              "3% of revenue",
              "(3pp) Y/Y"
            ]
          },
          {
            "id": "ga",
            "label": "G&A",
            "value": 68,
            "notes": [
              "4% of revenue",
              "(1pp) Y/Y"
            ]
          }
        ]
      },
      "tax": {
        "id": "tax",
        "label": "Tax",
        "value": 185
      }
    },
    "otherIncome": {
      "total": 0,
      "items": []
    },
    "otherExpenses": {
      "total": 58,
      "items": [
        {
          "id": "other",
          "label": "Other",
          "value": 58
        }
      ]
    },
    "profit": {
      "gross": {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 1474,
        "notes": [
          "89% margin",
          "+4pp Y/Y"
        ]
      },
      "operating": {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 1275,
        "notes": [
          "77% margin",
          "+14pp Y/Y"
        ]
      },
      "net": {
        "id": "net_profit",
        "label": "Net profit",
        "value": 1102,
        "notes": [
          "66% margin",
          "+7pp Y/Y"
        ]
      }
    },
    "i18n": {
      "zh": {
        "period": "2025 财年第四季度",
        "periodNote": "截至 2025 年 12 月 31 日的季度",
        "revenue": {
          "notes": [
            "同比 +66%"
          ],
          "items": [
            {
              "id": "united_states",
              "label": "美国",
              "notes": [
                "同比 +64%"
              ]
            },
            {
              "id": "rest_of_world",
              "label": "世界其他地区",
              "notes": [
                "同比 +68%"
              ]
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
                "id": "rnd",
                "label": "研发",
                "notes": [
                  "占收入 5%",
                  "同比 (6 个百分点)"
                ]
              },
              {
                "id": "sm",
                "label": "销售与市场",
                "notes": [
                  "占收入 3%",
                  "同比 (3 个百分点)"
                ]
              },
              {
                "id": "ga",
                "label": "管理费用",
                "notes": [
                  "占收入 4%",
                  "同比 (1 个百分点)"
                ]
              }
            ]
          },
          "tax": {
            "label": "税费"
          }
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
              "利润率 89%",
              "同比 +4 个百分点"
            ]
          },
          "operating": {
            "label": "营业利润",
            "notes": [
              "利润率 77%",
              "同比 +14 个百分点"
            ]
          },
          "net": {
            "label": "净利润",
            "notes": [
              "利润率 66%",
              "同比 +7 个百分点"
            ]
          }
        }
      }
    }
  },
  {
    "key": "applovin-q1-fy26",
    "company": "AppLovin",
    "period": "Q1 FY26",
    "periodNote": "Quarter ended Mar. 31, 2026",
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "sourceImage": "input/processed/applovin-q1-fy26.png",
    "roundingTolerance": 1.1,
    "revenue": {
      "total": 1842,
      "notes": [
        "+59% Y/Y"
      ],
      "items": [
        {
          "id": "united_states",
          "label": "United States",
          "value": 907,
          "notes": [
            "+47% Y/Y"
          ]
        },
        {
          "id": "rest_of_world",
          "label": "Rest of the world",
          "value": 935,
          "notes": [
            "+72% Y/Y"
          ]
        }
      ]
    },
    "costs": {
      "costOfRevenue": {
        "id": "cost_of_revenue",
        "label": "Cost of revenue",
        "value": 204
      },
      "operatingExpenses": {
        "total": 199,
        "items": [
          {
            "id": "rnd",
            "label": "R&D",
            "value": 94,
            "notes": [
              "5% of revenue",
              "+0pp Y/Y"
            ]
          },
          {
            "id": "sm",
            "label": "S&M",
            "value": 61,
            "notes": [
              "3% of revenue",
              "(2pp) Y/Y"
            ]
          },
          {
            "id": "ga",
            "label": "G&A",
            "value": 44,
            "notes": [
              "2% of revenue",
              "(2pp) Y/Y"
            ]
          }
        ]
      },
      "tax": {
        "id": "tax",
        "label": "Tax",
        "value": 226
      }
    },
    "otherIncome": {
      "total": 0,
      "items": []
    },
    "otherExpenses": {
      "total": 9,
      "items": [
        {
          "id": "other",
          "label": "Other",
          "value": 9
        }
      ]
    },
    "profit": {
      "gross": {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 1639,
        "notes": [
          "89% margin",
          "+2pp Y/Y"
        ]
      },
      "operating": {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 1440,
        "notes": [
          "78% margin",
          "+6pp Y/Y"
        ]
      },
      "net": {
        "id": "net_profit",
        "label": "Net profit",
        "value": 1206,
        "notes": [
          "65% margin",
          "+3pp Y/Y"
        ]
      }
    },
    "i18n": {
      "zh": {
        "period": "2026 财年第一季度",
        "periodNote": "截至 2026 年 3 月 31 日的季度",
        "revenue": {
          "notes": [
            "同比 +59%"
          ],
          "items": [
            {
              "id": "united_states",
              "label": "美国",
              "notes": [
                "同比 +47%"
              ]
            },
            {
              "id": "rest_of_world",
              "label": "世界其他地区",
              "notes": [
                "同比 +72%"
              ]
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
                "id": "rnd",
                "label": "研发",
                "notes": [
                  "占收入 5%",
                  "同比 +0 个百分点"
                ]
              },
              {
                "id": "sm",
                "label": "销售与市场",
                "notes": [
                  "占收入 3%",
                  "同比 (2 个百分点)"
                ]
              },
              {
                "id": "ga",
                "label": "管理费用",
                "notes": [
                  "占收入 2%",
                  "同比 (2 个百分点)"
                ]
              }
            ]
          },
          "tax": {
            "label": "税费"
          }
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
              "利润率 89%",
              "同比 +2 个百分点"
            ]
          },
          "operating": {
            "label": "营业利润",
            "notes": [
              "利润率 78%",
              "同比 +6 个百分点"
            ]
          },
          "net": {
            "label": "净利润",
            "notes": [
              "利润率 65%",
              "同比 +3 个百分点"
            ]
          }
        }
      }
    }
  },
  {
    "key": "applovin-q2-fy26",
    "company": "AppLovin",
    "period": "Q2 FY26",
    "periodNote": "Quarter ended Jun. 30, 2026",
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "sourceImage": "input/processed/applovin-q2-fy26.png",
    "roundingTolerance": 1.1,
    "revenue": {
      "total": 1924,
      "notes": [
        "+53% Y/Y"
      ],
      "items": [
        {
          "id": "united_states",
          "label": "United States",
          "value": 989,
          "notes": [
            "+50% Y/Y"
          ]
        },
        {
          "id": "rest_of_world",
          "label": "Rest of the world",
          "value": 934,
          "notes": [
            "+56% Y/Y"
          ]
        }
      ]
    },
    "costs": {
      "costOfRevenue": {
        "id": "cost_of_revenue",
        "label": "Cost of revenue",
        "value": 226,
        "notes": []
      },
      "operatingExpenses": {
        "total": 204,
        "items": [
          {
            "id": "rnd",
            "label": "R&D",
            "value": 100,
            "notes": [
              "5% of revenue",
              "+2pp Y/Y"
            ]
          },
          {
            "id": "sm",
            "label": "S&M",
            "value": 63,
            "notes": [
              "3% of revenue",
              "(0pp) Y/Y"
            ]
          },
          {
            "id": "ga",
            "label": "G&A",
            "value": 40,
            "notes": [
              "2% of revenue",
              "(2pp) Y/Y"
            ]
          }
        ]
      },
      "tax": {
        "id": "tax",
        "label": "Tax",
        "value": 239,
        "notes": []
      }
    },
    "otherIncome": {
      "total": 11,
      "items": [
        {
          "id": "other",
          "label": "Other",
          "value": 11
        }
      ]
    },
    "otherExpenses": {
      "total": 0,
      "items": []
    },
    "profit": {
      "gross": {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 1698,
        "notes": [
          "88% margin",
          "+1pp Y/Y"
        ]
      },
      "operating": {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 1494,
        "notes": [
          "78% margin",
          "+2pp Y/Y"
        ]
      },
      "net": {
        "id": "net_profit",
        "label": "Net profit",
        "value": 1267,
        "notes": [
          "66% margin",
          "+5pp Y/Y"
        ]
      }
    },
    "i18n": {
      "zh": {
        "period": "2026 财年第二季度",
        "periodNote": "截至 2026 年 6 月 30 日的季度",
        "revenue": {
          "notes": [
            "同比 +53%"
          ],
          "items": [
            {
              "id": "united_states",
              "label": "美国",
              "notes": [
                "同比 +50%"
              ]
            },
            {
              "id": "rest_of_world",
              "label": "世界其他地区",
              "notes": [
                "同比 +56%"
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
                "id": "rnd",
                "label": "研发",
                "notes": [
                  "占收入 5%",
                  "同比 +2 个百分点"
                ]
              },
              {
                "id": "sm",
                "label": "销售与市场",
                "notes": [
                  "占收入 3%",
                  "同比 (0 个百分点)"
                ]
              },
              {
                "id": "ga",
                "label": "管理费用",
                "notes": [
                  "占收入 2%",
                  "同比 (2 个百分点)"
                ]
              }
            ]
          },
          "tax": {
            "label": "税费",
            "notes": []
          }
        },
        "profit": {
          "gross": {
            "label": "毛利润",
            "notes": [
              "利润率 88%",
              "同比 +1 个百分点"
            ]
          },
          "operating": {
            "label": "营业利润",
            "notes": [
              "利润率 78%",
              "同比 +2 个百分点"
            ]
          },
          "net": {
            "label": "净利润",
            "notes": [
              "利润率 66%",
              "同比 +5 个百分点"
            ]
          }
        },
        "otherIncome": {
          "items": [
            {
              "id": "other",
              "label": "其他"
            }
          ]
        }
      }
    },
    "notes": [
      "Geographic values sum1923 vs1924; expense items203 vs204; operating1494 + other11 - tax239 =1266 vs net1267. Preserve rounded source amounts."
    ]
  },
  {
    "key": "applovin-q3-fy26",
    "company": "AppLovin",
    "period": "Q3 FY26",
    "periodNote": "Quarter ended Sep. 30, 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 6,
    "sourceImage": "input/processed/applovin-q3-fy26.png",
    "roundingTolerance": 0.0511,
    "revenue": {
      "total": 2.184815,
      "notes": [
        "+55% Y/Y"
      ],
      "items": [
        {
          "id": "united_states",
          "label": "United States",
          "value": 1.098063,
          "notes": [
            "+60% Y/Y"
          ]
        },
        {
          "id": "rest_of_world",
          "label": "Rest of the world",
          "value": 1.086752,
          "notes": [
            "+52% Y/Y"
          ]
        }
      ]
    },
    "costs": {
      "costOfRevenue": {
        "id": "cost_of_revenue",
        "label": "Cost of revenue",
        "value": 0.240765
      },
      "operatingExpenses": {
        "total": 0.235082,
        "items": [
          {
            "id": "rnd",
            "label": "R&D",
            "value": 0.101817,
            "notes": [
              "5% of revenue",
              "+2pp Y/Y"
            ]
          },
          {
            "id": "sm",
            "label": "S&M",
            "value": 0.068803,
            "notes": [
              "3% of revenue",
              "(0pp) Y/Y"
            ]
          },
          {
            "id": "ga",
            "label": "G&A",
            "value": 0.064462,
            "notes": [
              "3% of revenue",
              "(1pp) Y/Y"
            ]
          }
        ]
      },
      "tax": {
        "id": "tax",
        "label": "Tax",
        "value": 0.305032
      }
    },
    "otherIncome": {
      "total": 0.086032,
      "items": [
        {
          "id": "other",
          "label": "Other",
          "value": 0.086032
        }
      ]
    },
    "otherExpenses": {
      "total": 0,
      "items": []
    },
    "profit": {
      "gross": {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 1.94405,
        "notes": [
          "89% margin",
          "+1pp Y/Y"
        ]
      },
      "operating": {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 1.708968,
        "notes": [
          "78% margin",
          "+1pp Y/Y"
        ]
      },
      "net": {
        "id": "net_profit",
        "label": "Net profit",
        "value": 1.438902,
        "notes": [
          "66% margin",
          "+6pp Y/Y"
        ]
      }
    },
    "notes": [
      "The two geographic revenue labels print $1.1M. The unit is B per Note 3 of the AppLovin Q3 FY26 Form 10-Q. https://www.sec.gov/Archives/edgar/data/1751008/000175100826000069/app-20260930.htm",
      "The visible Other label ($0.1B) reconciles to $86.032M of other income before the separately reported $51.066M of interest expense. The Source has no interest face or label. The narrow Other ribbon is consistent with $34.966M of net other income, which falls outside the printed $0.1B interval. The displayed value and the observed geometry are both retained. https://www.sec.gov/Archives/edgar/data/1751008/000175100826000069/app-20260930.htm"
    ],
    "i18n": {
      "zh": {
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月 30 日的季度",
        "revenue": {
          "notes": [
            "同比 +55%"
          ],
          "items": [
            {
              "id": "united_states",
              "label": "美国",
              "notes": [
                "同比 +60%"
              ]
            },
            {
              "id": "rest_of_world",
              "label": "世界其他地区",
              "notes": [
                "同比 +52%"
              ]
            }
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
                "id": "rnd",
                "label": "研发",
                "notes": [
                  "占收入 5%",
                  "同比 +2 个百分点"
                ]
              },
              {
                "id": "sm",
                "label": "销售与市场",
                "notes": [
                  "占收入 3%",
                  "同比 (0 个百分点)"
                ]
              },
              {
                "id": "ga",
                "label": "管理费用",
                "notes": [
                  "占收入 3%",
                  "同比 (1 个百分点)"
                ]
              }
            ]
          },
          "tax": {
            "id": "tax",
            "label": "税费",
            "notes": []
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
              "利润率 89%",
              "同比 +1 个百分点"
            ]
          },
          "operating": {
            "id": "operating_profit",
            "label": "营业利润",
            "notes": [
              "利润率 78%",
              "同比 +1 个百分点"
            ]
          },
          "net": {
            "id": "net_profit",
            "label": "净利润",
            "notes": [
              "利润率 66%",
              "同比 +6 个百分点"
            ]
          }
        }
      }
    }
  }
]); })(window);
