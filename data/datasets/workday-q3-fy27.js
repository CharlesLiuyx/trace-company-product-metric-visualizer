(function () {
  window.DATASETS = window.DATASETS || [];
  const d = {
  "key": "workday-q3-fy27",
  "name": "Workday · Q3 FY27",
  "company": "Workday",
  "meta": {
    "company": "Workday",
    "title": "Workday Q3 FY27 Income Statement",
    "period": "Q3 FY27",
    "periodNote": "Ending Oct. 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/workday-q3-fy27.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334,
    "titleY": 184,
    "titleSize": 125,
    "titleWeight": 800,
    "titleTextLength": 2290,
    "periodX": 1805,
    "periodY": 1231,
    "periodNoteY": 1274
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "titleColor": "#155077",
    "subtitleColor": "#6f6f6f",
    "noteColor": "#6f6f6f",
    "palette": {
      "source": {
        "node": "#0069ae",
        "label": "#f58b00"
      },
      "hub": {
        "node": "#0069ae",
        "label": "#f58b00"
      },
      "profit": {
        "node": "#2ca02c",
        "label": "#008f51"
      },
      "cost": {
        "node": "#cc0000",
        "label": "#941100"
      }
    },
    "linkTint": {
      "source": "#85b4d3",
      "hub": "#85b4d3",
      "profit": "#99cd99",
      "cost": "#e08585"
    },
    "linkOpacity": 1,
    "type": {
      "name": 38,
      "value": 38,
      "note": 29,
      "lineGap": 9
    },
    "interfaceAudit": {
      "mode": "error"
    },
    "allowRasterAnnotations": true,
    "nodeWidth": 73
  },
  "nodes": [
    {
      "id": "subscription",
      "label": "Subscription",
      "value": 2.532,
      "notes": [
        "+13% Y/Y",
        "82% gross margin"
      ],
      "type": "source",
      "col": 0,
      "order": 0
    },
    {
      "id": "professional_services",
      "label": "Professional services",
      "value": 0.173,
      "notes": [
        "(8%) Y/Y",
        "(12%) gross margin"
      ],
      "type": "source",
      "col": 0,
      "order": 1
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 2.705,
      "notes": [
        "+11% Y/Y"
      ],
      "type": "hub",
      "col": 1,
      "order": 0
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 2.061,
      "notes": [
        "76% margin",
        "+0pp Y/Y"
      ],
      "type": "profit",
      "col": 2,
      "order": 0
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 0.644,
      "type": "cost",
      "col": 2,
      "order": 1
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 0.329,
      "notes": [
        "12% margin",
        "+2pp Y/Y"
      ],
      "type": "profit",
      "col": 3,
      "order": 0
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 1.732,
      "type": "cost",
      "col": 3,
      "order": 1
    },
    {
      "id": "tax_benefit",
      "label": "Tax benefit",
      "value": 0.093,
      "type": "profit",
      "col": 4,
      "order": 0
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 0.422,
      "notes": [
        "16% margin",
        "+5pp Y/Y"
      ],
      "type": "profit",
      "col": 5,
      "order": 0
    },
    {
      "id": "sm",
      "label": "S&M",
      "value": 0.737,
      "notes": [
        "27% of revenue",
        "(1pp) Y/Y"
      ],
      "type": "cost",
      "col": 5,
      "order": 1
    },
    {
      "id": "product_development",
      "label": "Product development",
      "value": 0.714,
      "notes": [
        "26% of revenue",
        "(1pp) Y/Y"
      ],
      "type": "cost",
      "col": 5,
      "order": 2
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 0.23,
      "notes": [
        "9% of revenue",
        "(1pp) Y/Y"
      ],
      "type": "cost",
      "col": 5,
      "order": 3
    },
    {
      "id": "restructuring",
      "label": "Restructuring",
      "value": 0.051,
      "notes": [
        "2% of revenue"
      ],
      "type": "cost",
      "col": 5,
      "order": 4
    }
  ],
  "links": [
    {
      "source": "subscription",
      "target": "revenue",
      "sourceOrder": 0,
      "targetOrder": 0,
      "value": 2.532,
      "linkTint": "#85b4d3",
      "sourceWidth": 368,
      "targetWidth": 367
    },
    {
      "source": "professional_services",
      "target": "revenue",
      "sourceOrder": 0,
      "targetOrder": 1,
      "value": 0.173,
      "linkTint": "#85b4d3",
      "width": 25
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "sourceOrder": 0,
      "targetOrder": 0,
      "value": 2.061,
      "linkTint": "#99cd99",
      "width": 299
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "sourceOrder": 1,
      "targetOrder": 0,
      "value": 0.644,
      "linkTint": "#e08585",
      "sourceWidth": 93,
      "targetWidth": 94
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "sourceOrder": 0,
      "targetOrder": 0,
      "value": 0.329,
      "linkTint": "#99cd99",
      "width": 48
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "sourceOrder": 1,
      "targetOrder": 0,
      "value": 1.732,
      "linkTint": "#e08585",
      "sourceWidth": 251,
      "targetWidth": 252
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "sourceOrder": 0,
      "targetOrder": 0,
      "value": 0.329,
      "linkTint": "#99cd99",
      "width": 48
    },
    {
      "source": "tax_benefit",
      "target": "net_profit",
      "sourceOrder": 0,
      "targetOrder": 1,
      "value": 0.093,
      "linkTint": "#99cd99",
      "sourceWidth": 15,
      "targetWidth": 14
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "sourceOrder": 0,
      "targetOrder": 0,
      "value": 0.737,
      "linkTint": "#e08585",
      "sourceWidth": 107,
      "targetWidth": 108
    },
    {
      "source": "operating_expenses",
      "target": "product_development",
      "sourceOrder": 1,
      "targetOrder": 0,
      "value": 0.714,
      "linkTint": "#e08585",
      "sourceWidth": 103,
      "targetWidth": 104
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "sourceOrder": 2,
      "targetOrder": 0,
      "value": 0.23,
      "linkTint": "#e08585",
      "width": 34
    },
    {
      "source": "operating_expenses",
      "target": "restructuring",
      "sourceOrder": 3,
      "targetOrder": 0,
      "value": 0.051,
      "linkTint": "#e08585",
      "width": 8
    }
  ],
  "layout": {
    "scale": 145,
    "nodes": {
      "subscription": {
        "x": 366,
        "y": 538,
        "height": 368
      },
      "professional_services": {
        "x": 366,
        "y": 1111,
        "height": 25
      },
      "revenue": {
        "x": 833,
        "y": 632,
        "height": 392
      },
      "gross_profit": {
        "x": 1300,
        "y": 542,
        "height": 299
      },
      "cost_of_revenue": {
        "x": 1300,
        "y": 1038,
        "height": 94
      },
      "operating_profit": {
        "x": 1767,
        "y": 450,
        "height": 48
      },
      "operating_expenses": {
        "x": 1767,
        "y": 714,
        "height": 252
      },
      "tax_benefit": {
        "x": 2123,
        "y": 456,
        "height": 15
      },
      "net_profit": {
        "x": 2234,
        "y": 357,
        "height": 62
      },
      "sm": {
        "x": 2234,
        "y": 640,
        "height": 108
      },
      "product_development": {
        "x": 2234,
        "y": 876,
        "height": 104
      },
      "ga": {
        "x": 2234,
        "y": 1130,
        "height": 34
      },
      "restructuring": {
        "x": 2234,
        "y": 1317,
        "height": 8
      }
    },
    "labels": {
      "subscription": {
        "blocks": [
          {
            "x": 207,
            "top": 675,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Subscription",
                "size": 38,
                "weight": 800,
                "color": "#f58b00"
              },
              {
                "text": "82% gross margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 402,
            "top": 446,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#f58b00"
              },
              {
                "text": "+13% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "professional_services": {
        "blocks": [
          {
            "x": 207,
            "top": 1034,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Professional",
                "size": 38,
                "weight": 800,
                "color": "#f58b00"
              },
              {
                "text": "services",
                "size": 38,
                "weight": 800,
                "color": "#f58b00"
              },
              {
                "text": "(12%) gross margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 402,
            "top": 1019,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#f58b00"
              },
              {
                "text": "(8%) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 869,
            "top": 501,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Revenue",
                "size": 38,
                "weight": 800,
                "color": "#f58b00"
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#f58b00"
              },
              {
                "text": "+11% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "gross_profit": {
        "blocks": [
          {
            "x": 1337,
            "top": 359,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Gross profit",
                "size": 38,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#008f51"
              },
              {
                "text": "76% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+0pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "cost_of_revenue": {
        "blocks": [
          {
            "x": 1337,
            "top": 1150,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Cost of",
                "size": 34,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "revenue",
                "size": 34,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 34,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1804,
            "top": 269,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating profit",
                "size": 38,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#008f51"
              },
              {
                "text": "12% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+2pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1801,
            "top": 981,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating",
                "size": 34,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "expenses",
                "size": 34,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 34,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "tax_benefit": {
        "blocks": [
          {
            "x": 2160,
            "top": 486,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Tax benefit",
                "size": 31,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#008f51"
              }
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2424,
            "top": 339,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Net profit",
                "size": 38,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#008f51"
              },
              {
                "text": "16% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+5pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "sm": {
        "blocks": [
          {
            "x": 2425,
            "top": 644,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "S&M",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "27% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(1pp) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "product_development": {
        "blocks": [
          {
            "x": 2425,
            "top": 845,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Product",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "development",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "26% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(1pp) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "ga": {
        "blocks": [
          {
            "x": 2425,
            "top": 1078,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "G&A",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "9% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(1pp) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "restructuring": {
        "blocks": [
          {
            "x": 2425,
            "top": 1269,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Restructuring",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "2% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      }
    }
  },
  "annotationsSvg": "<g font-family=\"Montserrat,Arial,sans-serif\"><g><rect x=\"38\" y=\"1178\" width=\"435\" height=\"168\" rx=\"37\" fill=\"#0069ae\" data-annotation-clearance=\"true\"/><text x=\"255.5\" y=\"1234\" text-anchor=\"middle\" font-size=\"31\" font-weight=\"800\" fill=\"#ffffff\">Subscription Backlog</text><text data-operating-metric=\"subscription_backlog\" x=\"255.5\" y=\"1276\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">$28B</text><text x=\"255.5\" y=\"1316\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"400\" fill=\"#ffffff\">+6% Y/Y</text></g><g><rect x=\"482\" y=\"1178\" width=\"319\" height=\"168\" rx=\"37\" fill=\"#0069ae\" data-annotation-clearance=\"true\"/><text x=\"641.5\" y=\"1234\" text-anchor=\"middle\" font-size=\"31\" font-weight=\"800\" fill=\"#ffffff\">Gross Revenue</text><text x=\"641.5\" y=\"1275\" text-anchor=\"middle\" font-size=\"31\" font-weight=\"800\" fill=\"#ffffff\">Retention</text><text data-operating-metric=\"gross_revenue_retention\" x=\"641.5\" y=\"1316\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">97%</text></g></g>",
  "operatingMetrics": [
    {
      "id": "subscription_backlog",
      "value": "28",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$28B"
    },
    {
      "id": "gross_revenue_retention",
      "value": "97",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "97%"
    }
  ],
  "rasterAnnotations": [
    {
      "src": "data/assets/raster-annotations/workday/company-logo-q2-fy27.png",
      "x": 536,
      "y": 233,
      "width": 653,
      "height": 258,
      "clearance": true
    }
  ],
  "i18n": {
    "zh": {
      "name": "Workday · 2027 财年第三季度",
      "meta": {
        "title": "Workday 2027 财年第三季度利润表",
        "periodNote": "截至 2026 年 10 月",
        "titleTextLength": 2040
      },
      "nodes": {
        "subscription": {
          "label": "订阅",
          "notes": [
            "同比 +13%",
            "毛利率 82%"
          ]
        },
        "professional_services": {
          "label": "专业服务",
          "notes": [
            "同比 (8%)",
            "毛利率 (12%)"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +11%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 76%",
            "同比 +0 个百分点"
          ]
        },
        "cost_of_revenue": {
          "label": "营收成本"
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 12%",
            "同比 +2 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用"
        },
        "tax_benefit": {
          "label": "税收收益"
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 16%",
            "同比 +5 个百分点"
          ]
        },
        "sm": {
          "label": "销售与营销",
          "notes": [
            "占收入 27%",
            "同比 (1 个百分点)"
          ]
        },
        "product_development": {
          "label": "产品开发",
          "notes": [
            "占收入 26%",
            "同比 (1 个百分点)"
          ]
        },
        "ga": {
          "label": "管理费用",
          "notes": [
            "占收入 9%",
            "同比 (1 个百分点)"
          ]
        },
        "restructuring": {
          "label": "重组费用",
          "notes": [
            "占收入 2%"
          ]
        }
      },
      "layout": {
        "labels": {
          "subscription": {
            "blocks": [
              {
                "x": 207,
                "top": 675,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "订阅",
                    "size": 38,
                    "weight": 800,
                    "color": "#f58b00"
                  },
                  {
                    "text": "毛利率 82%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 402,
                "top": 446,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#f58b00"
                  },
                  {
                    "text": "同比 +13%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "professional_services": {
            "blocks": [
              {
                "x": 207,
                "top": 1068,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "专业服务",
                    "size": 38,
                    "weight": 800,
                    "color": "#f58b00"
                  },
                  {
                    "text": "毛利率 (12%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 402,
                "top": 1019,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#f58b00"
                  },
                  {
                    "text": "同比 (8%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 869,
                "top": 501,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "收入",
                    "size": 38,
                    "weight": 800,
                    "color": "#f58b00"
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#f58b00"
                  },
                  {
                    "text": "同比 +11%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "gross_profit": {
            "blocks": [
              {
                "x": 1337,
                "top": 359,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 38,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#008f51"
                  },
                  {
                    "text": "利润率 76%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +0 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "cost_of_revenue": {
            "blocks": [
              {
                "x": 1337,
                "top": 1150,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营收",
                    "size": 34,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "成本",
                    "size": 34,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1804,
                "top": 269,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 38,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#008f51"
                  },
                  {
                    "text": "利润率 12%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +2 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "x": 1801,
                "top": 981,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业费用",
                    "size": 34,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "tax_benefit": {
            "blocks": [
              {
                "x": 2160,
                "top": 486,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "税收收益",
                    "size": 31,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2424,
                "top": 339,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 38,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#008f51"
                  },
                  {
                    "text": "利润率 16%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +5 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "sm": {
            "blocks": [
              {
                "x": 2425,
                "top": 644,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "销售与营销",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 27%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "product_development": {
            "blocks": [
              {
                "x": 2425,
                "top": 845,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "产品",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "开发",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 26%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "ga": {
            "blocks": [
              {
                "x": 2425,
                "top": 1078,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "管理费用",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 9%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "restructuring": {
            "blocks": [
              {
                "x": 2425,
                "top": 1269,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "重组费用",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 2%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          }
        }
      },
      "annotationsSvg": "<g font-family=\"Montserrat,Arial,sans-serif\"><g><rect x=\"38\" y=\"1178\" width=\"435\" height=\"168\" rx=\"37\" fill=\"#0069ae\" data-annotation-clearance=\"true\"/><text x=\"255.5\" y=\"1234\" text-anchor=\"middle\" font-size=\"31\" font-weight=\"800\" fill=\"#ffffff\">订阅积压金额</text><text data-operating-metric=\"subscription_backlog\" x=\"255.5\" y=\"1276\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">$28B</text><text x=\"255.5\" y=\"1316\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"400\" fill=\"#ffffff\">同比 +6%</text></g><g><rect x=\"482\" y=\"1178\" width=\"319\" height=\"168\" rx=\"37\" fill=\"#0069ae\" data-annotation-clearance=\"true\"/><text x=\"641.5\" y=\"1234\" text-anchor=\"middle\" font-size=\"31\" font-weight=\"800\" fill=\"#ffffff\">总收入</text><text x=\"641.5\" y=\"1275\" text-anchor=\"middle\" font-size=\"31\" font-weight=\"800\" fill=\"#ffffff\">留存率</text><text data-operating-metric=\"gross_revenue_retention\" x=\"641.5\" y=\"1316\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">97%</text></g></g>"
    }
  }
};
  window.DATASETS.push(d);
})();
