(function(global){ const ssot = global.INCOME_STATEMENT_SSOT = global.INCOME_STATEMENT_SSOT || {schemaVersion:1,records:[]}; ssot.records.push(...[
  {
    "key": "applied-materials-q2-fy26",
    "company": "Applied Materials",
    "period": "Q2 FY26",
    "periodNote": "Ending Apr. 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "sourceImage": "input/processed/applied-materials-q2-fy26.png",
    "roundingTolerance": 0.15,
    "revenue": {
      "total": 7.9,
      "notes": [
        "+11% Y/Y"
      ],
      "items": [
        {
          "id": "semiconductor_systems",
          "label": "Semiconductor Systems",
          "value": 6,
          "notes": [
            "+10% Y/Y"
          ],
          "children": [
            {
              "id": "foundry_logic_other",
              "label": "Foundry, logic and other",
              "value": 4,
              "notes": [
                "+12% Y/Y"
              ]
            },
            {
              "id": "dram",
              "label": "DRAM",
              "value": 1.7,
              "notes": [
                "+19% Y/Y"
              ]
            },
            {
              "id": "flash_memory",
              "label": "Flash memory",
              "value": 0.2,
              "notes": [
                "(37%) Y/Y"
              ]
            }
          ]
        },
        {
          "id": "applied_global_services",
          "label": "Applied Global Services",
          "value": 1.7,
          "notes": [
            "+17% Y/Y"
          ]
        },
        {
          "id": "other_revenue",
          "label": "Other",
          "value": 0.3,
          "notes": [
            "+0% Y/Y"
          ]
        }
      ]
    },
    "costs": {
      "costOfRevenue": {
        "id": "cost_of_revenue",
        "label": "Cost of revenue",
        "value": 4
      },
      "operatingExpenses": {
        "total": 1.4,
        "items": [
          {
            "id": "rnd",
            "label": "R&D",
            "value": 1,
            "notes": [
              "13% of revenue",
              "+0pp Y/Y"
            ]
          },
          {
            "id": "marketing_selling",
            "label": "Marketing & selling",
            "value": 0.2,
            "notes": [
              "3% of revenue",
              "(0pp) Y/Y"
            ]
          },
          {
            "id": "ga",
            "label": "G&A",
            "value": 0.2,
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
        "value": 0.4
      }
    },
    "otherIncome": {
      "total": 0.7,
      "items": [
        {
          "id": "other_income",
          "label": "Other",
          "value": 0.7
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
        "value": 3.9,
        "notes": [
          "50% margin",
          "+5pp Y/Y"
        ]
      },
      "operating": {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 2.5,
        "notes": [
          "32% margin",
          "+1pp Y/Y"
        ]
      },
      "net": {
        "id": "net_profit",
        "label": "Net profit",
        "value": 2.8,
        "notes": [
          "35% margin",
          "+5pp Y/Y"
        ]
      }
    },
    "i18n": {
      "zh": {
        "period": "2026 财年第二季度",
        "periodNote": "截至 2026 年 4 月",
        "revenue": {
          "notes": [
            "同比 +11%"
          ],
          "items": [
            {
              "id": "semiconductor_systems",
              "label": "半导体系统",
              "notes": [
                "同比 +10%"
              ],
              "children": [
                {
                  "id": "foundry_logic_other",
                  "label": "代工、逻辑及其他",
                  "notes": [
                    "同比 +12%"
                  ]
                },
                {
                  "id": "dram",
                  "label": "DRAM",
                  "notes": [
                    "同比 +19%"
                  ]
                },
                {
                  "id": "flash_memory",
                  "label": "闪存",
                  "notes": [
                    "同比 (37%)"
                  ]
                }
              ]
            },
            {
              "id": "applied_global_services",
              "label": "应用全球服务",
              "notes": [
                "同比 +17%"
              ]
            },
            {
              "id": "other_revenue",
              "label": "其他",
              "notes": [
                "同比 +0%"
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
                  "占收入 13%",
                  "同比 +0 个百分点"
                ]
              },
              {
                "id": "marketing_selling",
                "label": "营销与销售",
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
                  "同比 (1 个百分点)"
                ]
              }
            ]
          },
          "tax": {
            "label": "税费"
          }
        },
        "otherIncome": {
          "items": [
            {
              "id": "other_income",
              "label": "其他"
            }
          ]
        },
        "profit": {
          "gross": {
            "label": "毛利润",
            "notes": [
              "利润率 50%",
              "同比 +5 个百分点"
            ]
          },
          "operating": {
            "label": "营业利润",
            "notes": [
              "利润率 32%",
              "同比 +1 个百分点"
            ]
          },
          "net": {
            "label": "净利润",
            "notes": [
              "利润率 35%",
              "同比 +5 个百分点"
            ]
          }
        }
      }
    }
  },
  {
    "key": "applied-materials-q1-fy26",
    "company": "Applied Materials",
    "period": "Q1 FY26",
    "periodNote": "Ending Jan. 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "sourceImage": "input/processed/applied-materials-q1-fy26.png",
    "roundingTolerance": 0.15,
    "revenue": {
      "total": 7,
      "notes": [
        "(2%) Y/Y"
      ],
      "items": [
        {
          "id": "semiconductor_systems",
          "label": "Semiconductor Systems",
          "value": 5.1,
          "notes": [
            "(8%) Y/Y"
          ],
          "children": [
            {
              "id": "foundry_logic_other",
              "label": "Foundry, logic and other",
              "value": 3.4,
              "notes": [
                "(9%) Y/Y"
              ]
            },
            {
              "id": "dram",
              "label": "DRAM",
              "value": 1.3,
              "notes": [
                "(15%) Y/Y"
              ]
            },
            {
              "id": "flash_memory",
              "label": "Flash memory",
              "value": 0.4,
              "notes": [
                "+61% Y/Y"
              ]
            }
          ]
        },
        {
          "id": "applied_global_services",
          "label": "Applied Global Services",
          "value": 1.6,
          "notes": [
            "+15% Y/Y"
          ]
        },
        {
          "id": "corporate",
          "label": "Corporate",
          "value": 0.3
        }
      ]
    },
    "costs": {
      "costOfRevenue": {
        "id": "cost_of_revenue",
        "label": "Cost of revenue",
        "value": 3.6
      },
      "operatingExpenses": {
        "total": 1.6,
        "items": [
          {
            "id": "rnd",
            "label": "R&D",
            "value": 0.9,
            "notes": [
              "13% of revenue",
              "+1pp Y/Y"
            ]
          },
          {
            "id": "ga",
            "label": "G&A",
            "value": 0.2,
            "notes": [
              "3% of revenue",
              "(1pp) Y/Y"
            ]
          },
          {
            "id": "marketing_selling",
            "label": "Marketing & selling",
            "value": 0.2,
            "notes": [
              "3% of revenue",
              "+0pp Y/Y"
            ]
          },
          {
            "id": "restructuring",
            "label": "Restructuring",
            "value": 0.3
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
      "total": 0.5,
      "items": [
        {
          "id": "other",
          "label": "Other",
          "value": 0.5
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
        "value": 3.4,
        "notes": [
          "49% margin",
          "+5pp Y/Y"
        ]
      },
      "operating": {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 1.8,
        "notes": [
          "26% margin",
          "(4pp) Y/Y"
        ]
      },
      "net": {
        "id": "net_profit",
        "label": "Net profit",
        "value": 2,
        "notes": [
          "29% margin",
          "+12pp Y/Y"
        ]
      }
    },
    "i18n": {
      "zh": {
        "period": "2026 财年第一季度",
        "periodNote": "截至 2026 年 1 月",
        "revenue": {
          "notes": [
            "同比 (2%)"
          ],
          "items": [
            {
              "id": "semiconductor_systems",
              "label": "半导体系统",
              "notes": [
                "同比 (8%)"
              ],
              "children": [
                {
                  "id": "foundry_logic_other",
                  "label": "代工、逻辑及其他",
                  "notes": [
                    "同比 (9%)"
                  ]
                },
                {
                  "id": "dram",
                  "label": "DRAM",
                  "notes": [
                    "同比 (15%)"
                  ]
                },
                {
                  "id": "flash_memory",
                  "label": "闪存",
                  "notes": [
                    "同比 +61%"
                  ]
                }
              ]
            },
            {
              "id": "applied_global_services",
              "label": "应用全球服务",
              "notes": [
                "同比 +15%"
              ]
            },
            {
              "id": "corporate",
              "label": "公司部门"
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
                  "占收入 13%",
                  "同比 +1 个百分点"
                ]
              },
              {
                "id": "ga",
                "label": "管理费用",
                "notes": [
                  "占收入 3%",
                  "同比 (1 个百分点)"
                ]
              },
              {
                "id": "marketing_selling",
                "label": "营销与销售",
                "notes": [
                  "占收入 3%",
                  "同比 +0 个百分点"
                ]
              },
              {
                "id": "restructuring",
                "label": "重组费用"
              }
            ]
          },
          "tax": {
            "label": "税费"
          }
        },
        "otherIncome": {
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
              "利润率 49%",
              "同比 +5 个百分点"
            ]
          },
          "operating": {
            "label": "营业利润",
            "notes": [
              "利润率 26%",
              "同比 (4 个百分点)"
            ]
          },
          "net": {
            "label": "净利润",
            "notes": [
              "利润率 29%",
              "同比 +12 个百分点"
            ]
          }
        }
      }
    }
  },
  {
    "key": "applied-materials-q4-fy25",
    "company": "Applied Materials",
    "period": "Q4 FY25",
    "periodNote": "Ending Oct. 2025",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "sourceImage": "input/processed/applied-materials-q4-fy25.png",
    "roundingTolerance": 0.15,
    "revenue": {
      "total": 6.8,
      "notes": [
        "(3%) Y/Y"
      ],
      "items": [
        {
          "id": "semiconductor_systems",
          "label": "Semiconductor Systems",
          "value": 4.8,
          "notes": [
            "(8%) Y/Y"
          ],
          "children": [
            {
              "id": "foundry_logic_other",
              "label": "Foundry, logic and other",
              "value": 3.1,
              "notes": [
                "(18%) Y/Y"
              ]
            },
            {
              "id": "dram",
              "label": "DRAM",
              "value": 1.4,
              "notes": [
                "+16% Y/Y"
              ]
            },
            {
              "id": "flash_memory",
              "label": "Flash memory",
              "value": 0.3,
              "notes": [
                "+38% Y/Y"
              ]
            }
          ]
        },
        {
          "id": "applied_global_services",
          "label": "Applied Global Services",
          "value": 1.6,
          "notes": [
            "(1%) Y/Y"
          ]
        },
        {
          "id": "display_adjacent_markets",
          "label": "Display and Adjacent Markets",
          "value": 0.4,
          "notes": [
            "+68% Y/Y"
          ]
        },
        {
          "id": "corporate",
          "label": "Corporate",
          "value": 0.1
        }
      ]
    },
    "costs": {
      "costOfRevenue": {
        "id": "cost_of_revenue",
        "label": "Cost of revenue",
        "value": 3.5
      },
      "operatingExpenses": {
        "total": 1.6,
        "items": [
          {
            "id": "rnd",
            "label": "R&D",
            "value": 0.9,
            "notes": [
              "13% of revenue",
              "+1pp Y/Y"
            ]
          },
          {
            "id": "ga",
            "label": "G&A",
            "value": 0.2,
            "notes": [
              "4% of revenue",
              "+1pp Y/Y"
            ]
          },
          {
            "id": "marketing_selling",
            "label": "Marketing & selling",
            "value": 0.2,
            "notes": [
              "3% of revenue",
              "+0pp Y/Y"
            ]
          },
          {
            "id": "restructuring",
            "label": "Restructuring",
            "value": 0.2,
            "notes": [
              "New"
            ]
          }
        ]
      },
      "tax": {
        "id": "tax",
        "label": "Tax",
        "value": 0.4
      }
    },
    "otherIncome": {
      "total": 0.6,
      "items": [
        {
          "id": "other",
          "label": "Other",
          "value": 0.6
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
        "value": 3.3,
        "notes": [
          "48% margin",
          "+3pp Y/Y"
        ]
      },
      "operating": {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 1.7,
        "notes": [
          "25% margin",
          "+4pp Y/Y"
        ]
      },
      "net": {
        "id": "net_profit",
        "label": "Net profit",
        "value": 1.9,
        "notes": [
          "28% margin",
          "+3pp Y/Y"
        ]
      }
    },
    "i18n": {
      "zh": {
        "period": "2025 财年第四季度",
        "periodNote": "截至 2025 年 10 月",
        "revenue": {
          "notes": [
            "同比 (3%)"
          ],
          "items": [
            {
              "id": "semiconductor_systems",
              "label": "半导体系统",
              "notes": [
                "同比 (8%)"
              ],
              "children": [
                {
                  "id": "foundry_logic_other",
                  "label": "代工、逻辑及其他",
                  "notes": [
                    "同比 (18%)"
                  ]
                },
                {
                  "id": "dram",
                  "label": "DRAM",
                  "notes": [
                    "同比 +16%"
                  ]
                },
                {
                  "id": "flash_memory",
                  "label": "闪存",
                  "notes": [
                    "同比 +38%"
                  ]
                }
              ]
            },
            {
              "id": "applied_global_services",
              "label": "应用全球服务",
              "notes": [
                "同比 (1%)"
              ]
            },
            {
              "id": "display_adjacent_markets",
              "label": "显示及相邻市场",
              "notes": [
                "同比 +68%"
              ]
            },
            {
              "id": "corporate",
              "label": "公司部门"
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
                  "占收入 13%",
                  "同比 +1 个百分点"
                ]
              },
              {
                "id": "ga",
                "label": "管理费用",
                "notes": [
                  "占收入 4%",
                  "同比 +1 个百分点"
                ]
              },
              {
                "id": "marketing_selling",
                "label": "营销与销售",
                "notes": [
                  "占收入 3%",
                  "同比 +0 个百分点"
                ]
              },
              {
                "id": "restructuring",
                "label": "重组费用",
                "notes": [
                  "新增"
                ]
              }
            ]
          },
          "tax": {
            "label": "税费"
          }
        },
        "otherIncome": {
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
              "利润率 48%",
              "同比 +3 个百分点"
            ]
          },
          "operating": {
            "label": "营业利润",
            "notes": [
              "利润率 25%",
              "同比 +4 个百分点"
            ]
          },
          "net": {
            "label": "净利润",
            "notes": [
              "利润率 28%",
              "同比 +3 个百分点"
            ]
          }
        }
      }
    }
  },
  {
    "key": "applied-materials-q3-fy26",
    "company": "Applied Materials",
    "period": "Q3 FY26",
    "periodNote": "Ending July 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "sourceImage": "input/processed/applied-materials-q3-fy26.png",
    "roundingTolerance": 0.15,
    "revenue": {
      "total": 9.1,
      "notes": [
        "+25% Y/Y"
      ],
      "items": [
        {
          "id": "semiconductor_systems",
          "label": "Semiconductor Systems",
          "value": 7,
          "notes": [
            "+30% Y/Y"
          ],
          "children": [
            {
              "id": "foundry_logic_other",
              "label": "Foundry, logic and other",
              "value": 4.7,
              "notes": [
                "+26% Y/Y"
              ]
            },
            {
              "id": "dram",
              "label": "DRAM",
              "value": 1.8,
              "notes": [
                "+53% Y/Y"
              ]
            },
            {
              "id": "flash_memory",
              "label": "Flash memory",
              "value": 0.5,
              "notes": [
                "+1% Y/Y"
              ]
            }
          ]
        },
        {
          "id": "applied_global_services",
          "label": "Applied Global Services",
          "value": 1.8,
          "notes": [
            "+11% Y/Y"
          ]
        },
        {
          "id": "other_revenue",
          "label": "Other",
          "value": 0.3,
          "notes": []
        }
      ]
    },
    "costs": {
      "costOfRevenue": {
        "id": "cost_of_revenue",
        "label": "Cost of revenue",
        "value": 4.5
      },
      "operatingExpenses": {
        "total": 1.5,
        "items": [
          {
            "id": "rnd",
            "label": "R&D",
            "value": 1.1,
            "notes": [
              "12% of revenue",
              "(0pp) Y/Y"
            ]
          },
          {
            "id": "marketing_selling",
            "label": "Marketing & selling",
            "value": 0.2,
            "notes": [
              "2% of revenue",
              "(1pp) Y/Y"
            ]
          },
          {
            "id": "ga",
            "label": "G&A",
            "value": 0.2,
            "notes": [
              "3% of revenue",
              "(0pp) Y/Y"
            ]
          }
        ]
      },
      "tax": {
        "id": "tax",
        "label": "Tax",
        "value": 0.4
      }
    },
    "otherIncome": {
      "total": 0,
      "items": []
    },
    "otherExpenses": {
      "total": 0.2,
      "items": [
        {
          "id": "other_expenses",
          "label": "Other",
          "value": 0.2
        }
      ]
    },
    "profit": {
      "gross": {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 4.6,
        "notes": [
          "50% margin",
          "+2pp Y/Y"
        ]
      },
      "operating": {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 3.1,
        "notes": [
          "34% margin",
          "+3pp Y/Y"
        ]
      },
      "net": {
        "id": "net_profit",
        "label": "Net profit",
        "value": 2.5,
        "notes": [
          "28% margin",
          "+3pp Y/Y"
        ]
      }
    },
    "i18n": {
      "zh": {
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 7 月",
        "revenue": {
          "notes": [
            "同比 +25%"
          ],
          "items": [
            {
              "id": "semiconductor_systems",
              "label": "半导体系统",
              "notes": [
                "同比 +30%"
              ],
              "children": [
                {
                  "id": "foundry_logic_other",
                  "label": "代工、逻辑及其他",
                  "notes": [
                    "同比 +26%"
                  ]
                },
                {
                  "id": "dram",
                  "label": "DRAM",
                  "notes": [
                    "同比 +53%"
                  ]
                },
                {
                  "id": "flash_memory",
                  "label": "闪存",
                  "notes": [
                    "同比 +1%"
                  ]
                }
              ]
            },
            {
              "id": "applied_global_services",
              "label": "应用全球服务",
              "notes": [
                "同比 +11%"
              ]
            },
            {
              "id": "other_revenue",
              "label": "其他",
              "notes": []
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
                "label": "研发 R&D",
                "notes": [
                  "占收入 12%",
                  "同比 (0 个百分点)"
                ]
              },
              {
                "id": "marketing_selling",
                "label": "营销与销售",
                "notes": [
                  "占收入 2%",
                  "同比 (1 个百分点)"
                ]
              },
              {
                "id": "ga",
                "label": "管理费用 G&A",
                "notes": [
                  "占收入 3%",
                  "同比 (0 个百分点)"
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
              "id": "other_expenses",
              "label": "其他"
            }
          ]
        },
        "profit": {
          "gross": {
            "label": "毛利润",
            "notes": [
              "利润率 50%",
              "同比 +2 个百分点"
            ]
          },
          "operating": {
            "label": "营业利润",
            "notes": [
              "利润率 34%",
              "同比 +3 个百分点"
            ]
          },
          "net": {
            "label": "净利润",
            "notes": [
              "利润率 28%",
              "同比 +3 个百分点"
            ]
          }
        }
      }
    }
  },
  {
    "key": "applied-materials-q4-fy26",
    "company": "Applied Materials",
    "period": "Q4 FY26",
    "periodNote": "Ending Oct. 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "sourceImage": "input/processed/applied-materials-q4-fy26.png",
    "roundingTolerance": 0.005,
    "revenue": {
      "notes": [
        "+53% Y/Y"
      ],
      "items": [
        {
          "id": "semiconductor_systems",
          "label": "Semiconductor Systems",
          "value": 7.996,
          "notes": [
            "+64% Y/Y"
          ],
          "children": [
            {
              "id": "foundry_logic_other",
              "label": "Foundry, logic and other",
              "value": 4.63768,
              "notes": [
                "(11%) Y/Y"
              ]
            },
            {
              "id": "dram",
              "label": "DRAM",
              "value": 2.63868,
              "notes": [
                "+93% Y/Y"
              ]
            },
            {
              "id": "flash_memory",
              "label": "Flash memory",
              "value": 0.71964,
              "notes": [
                "+146% Y/Y"
              ]
            }
          ]
        },
        {
          "id": "applied_global_services",
          "label": "Applied Global Services",
          "value": 1.896,
          "notes": [
            "+26% Y/Y"
          ]
        },
        {
          "id": "other_revenue",
          "label": "Other",
          "value": 0.517
        }
      ],
      "total": 10.409
    },
    "costs": {
      "costOfRevenue": {
        "id": "cost_of_revenue",
        "label": "Cost of revenue",
        "value": 5.158
      },
      "operatingExpenses": {
        "items": [
          {
            "id": "rnd",
            "label": "R&D",
            "value": 1.129,
            "notes": [
              "11% of revenue",
              "(3pp) Y/Y"
            ]
          },
          {
            "id": "marketing_selling",
            "label": "Marketing & selling",
            "value": 0.25,
            "notes": [
              "2% of revenue",
              "(1pp) Y/Y"
            ]
          },
          {
            "id": "ga",
            "label": "G&A",
            "value": 0.218,
            "notes": [
              "2% of revenue",
              "(1pp) Y/Y"
            ]
          }
        ],
        "total": 1.593
      },
      "tax": {
        "id": "tax",
        "label": "Tax",
        "value": 0.359
      }
    },
    "otherExpenses": {
      "items": [
        {
          "id": "other_expenses",
          "label": "Other",
          "value": 0.581
        }
      ],
      "total": 0.581
    },
    "profit": {
      "gross": {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 5.251,
        "notes": [
          "50% margin",
          "+2pp Y/Y"
        ]
      },
      "operating": {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 3.658,
        "notes": [
          "35% margin",
          "+10pp Y/Y"
        ]
      },
      "net": {
        "id": "net_profit",
        "label": "Net profit",
        "value": 2.718,
        "notes": [
          "26% margin",
          "(2pp) Y/Y"
        ]
      }
    },
    "i18n": {
      "zh": {
        "period": "2026 财年第四季度",
        "periodNote": "截至 2026 年 10 月",
        "revenue": {
          "notes": [
            "同比 +53%"
          ],
          "items": [
            {
              "id": "semiconductor_systems",
              "label": "半导体系统",
              "notes": [
                "同比 +64%"
              ],
              "children": [
                {
                  "id": "foundry_logic_other",
                  "label": "代工、逻辑及其他",
                  "notes": [
                    "同比 (11%)"
                  ]
                },
                {
                  "id": "dram",
                  "label": "DRAM",
                  "notes": [
                    "同比 +93%"
                  ]
                },
                {
                  "id": "flash_memory",
                  "label": "闪存",
                  "notes": [
                    "同比 +146%"
                  ]
                }
              ]
            },
            {
              "id": "applied_global_services",
              "label": "应用全球服务",
              "notes": [
                "同比 +26%"
              ]
            },
            {
              "id": "other_revenue",
              "label": "其他"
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
                "id": "rnd",
                "label": "研发",
                "notes": [
                  "占收入 11%",
                  "同比 (3 个百分点)"
                ]
              },
              {
                "id": "marketing_selling",
                "label": "营销与销售",
                "notes": [
                  "占收入 2%",
                  "同比 (1 个百分点)"
                ]
              },
              {
                "id": "ga",
                "label": "管理费用",
                "notes": [
                  "占收入 2%",
                  "同比 (1 个百分点)"
                ]
              }
            ]
          },
          "tax": {
            "id": "tax",
            "label": "税费"
          }
        },
        "otherExpenses": {
          "items": [
            {
              "id": "other_expenses",
              "label": "其他"
            }
          ]
        },
        "profit": {
          "gross": {
            "id": "gross_profit",
            "label": "毛利润",
            "notes": [
              "利润率 50%",
              "同比 +2 个百分点"
            ]
          },
          "operating": {
            "id": "operating_profit",
            "label": "营业利润",
            "notes": [
              "利润率 35%",
              "同比 +10 个百分点"
            ]
          },
          "net": {
            "id": "net_profit",
            "label": "净利润",
            "notes": [
              "利润率 26%",
              "同比 (2 个百分点)"
            ]
          }
        }
      }
    }
  }
]); })(window);
