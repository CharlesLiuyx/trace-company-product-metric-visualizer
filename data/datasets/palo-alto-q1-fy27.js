(function () {
  const d = {
    "key": "palo-alto-q1-fy27",
    "name": "Palo Alto Networks · Q1 FY27",
    "company": "Palo Alto Networks",
    "meta": {
      "company": "Palo Alto Networks",
      "title": "Palo Alto Q1 FY27 Income Statement",
      "period": "Q1 FY27",
      "periodNote": "Ending Oct. 2026",
      "currency": "$",
      "unit": "B",
      "decimals": 1,
      "referenceImage": {
        "src": "input/processed/palo-alto-q1-fy27.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1333.5,
      "titleY": 199.244,
      "titleSize": 122.411,
      "titleWeight": 800,
      "periodX": 941.524,
      "periodY": 1173.324,
      "periodNoteY": 1216.298,
      "logoX": 464.902,
      "logoY": 253.938,
      "logoWidth": 660.239,
      "logoHeight": 125.016,
      "logoViewBox": "0 0 675 115",
      "logoSvg": "\n    <g>\n      <path d=\"M0 37 L36 0 L73 37 L37 73 Z\" fill=\"#ff3a00\"/>\n      <path d=\"M35 37 L72 0 L116 44 L72 107 L35 70 L72 33 Z\" fill=\"#ff3a00\"/>\n      <path d=\"M76 70 L113 33 L149 70 L113 107 Z\" fill=\"#ff3a00\"/>\n      <text x=\"174\" y=\"72\" font-family=\"Montserrat,Arial,sans-serif\" font-size=\"93\" font-weight=\"800\" fill=\"#000000\" textLength=\"466\" lengthAdjust=\"spacingAndGlyphs\">paloalto</text>\n      <text x=\"390\" y=\"104\" font-family=\"Montserrat,Arial,sans-serif\" font-size=\"25\" font-weight=\"800\" letter-spacing=\"5\" fill=\"#000000\">NETWORKS</text>\n      <text x=\"644\" y=\"36\" font-family=\"Montserrat,Arial,sans-serif\" font-size=\"24\" font-weight=\"400\" fill=\"#000000\">®</text>\n    </g>"
    },
    "render": {
      "width": 2667,
      "height": 1500,
      "background": "#f2f2f2",
      "nodeRadius": 0,
      "interfaceAudit": {
        "mode": "error"
      },
      "titleColor": "#155477",
      "subtitleColor": "#666666",
      "noteColor": "#777777",
      "palette": {
        "source": {
          "node": "#000000",
          "label": "#000000"
        },
        "hub": {
          "node": "#000000",
          "label": "#000000"
        },
        "profit": {
          "node": "#2ca02c",
          "label": "#00884b"
        },
        "cost": {
          "node": "#cc0000",
          "label": "#961400"
        }
      },
      "linkOpacity": 1,
      "nodeWidth": 73
    },
    "nodes": [
      {
        "id": "product",
        "label": "Products",
        "value": 0.595,
        "type": "source",
        "notes": [
          "+37% Y/Y",
          "65% gross margin"
        ],
        "col": 0,
        "order": 0
      },
      {
        "id": "subscription_and_support",
        "label": [
          "Subscriptions",
          "and",
          "support"
        ],
        "value": 2.85,
        "type": "source",
        "notes": [
          "+40% Y/Y",
          "69% gross margin"
        ],
        "col": 0,
        "order": 1
      },
      {
        "id": "revenue",
        "label": "Revenue",
        "value": 3.445,
        "type": "hub",
        "notes": [
          "+39% Y/Y"
        ],
        "col": 1,
        "order": 2
      },
      {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 2.342,
        "type": "profit",
        "notes": [
          "68% margin",
          "(6pp) Y/Y"
        ],
        "col": 2,
        "order": 3
      },
      {
        "id": "cost_of_revenue",
        "label": [
          "Cost of",
          "revenue"
        ],
        "value": 1.103,
        "type": "cost",
        "notes": [],
        "col": 2,
        "order": 4
      },
      {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 0.096,
        "type": "profit",
        "notes": [
          "3% margin",
          "(10pp) Y/Y"
        ],
        "col": 3,
        "order": 5
      },
      {
        "id": "operating_expenses",
        "label": [
          "Operating",
          "expenses"
        ],
        "value": 2.246,
        "type": "cost",
        "notes": [],
        "col": 3,
        "order": 6
      },
      {
        "id": "tax_benefit",
        "label": "Tax benefit",
        "value": 0.457,
        "type": "profit",
        "notes": [],
        "col": 4,
        "order": 7
      },
      {
        "id": "net_profit",
        "label": "Net income",
        "value": 0.482,
        "type": "profit",
        "notes": [
          "14% margin",
          "+0pp Y/Y"
        ],
        "col": 5,
        "order": 8
      },
      {
        "id": "other",
        "label": "Other",
        "value": 0.071,
        "type": "cost",
        "notes": [],
        "col": 5,
        "order": 9
      },
      {
        "id": "sm",
        "label": "S&M",
        "value": 1.167,
        "type": "cost",
        "notes": [
          "34% of revenue",
          "+1pp Y/Y"
        ],
        "col": 5,
        "order": 10
      },
      {
        "id": "rnd",
        "label": "R&D",
        "value": 0.798,
        "type": "cost",
        "notes": [
          "23% of revenue",
          "+2pp Y/Y"
        ],
        "col": 5,
        "order": 11
      },
      {
        "id": "ga",
        "label": "G&A",
        "value": 0.281,
        "type": "cost",
        "notes": [
          "8% of revenue",
          "+1pp Y/Y"
        ],
        "col": 5,
        "order": 12
      }
    ],
    "links": [
      {
        "source": "product",
        "target": "revenue",
        "value": 0.595,
        "sourceOrder": 0,
        "targetOrder": 0,
        "y0": 504.5,
        "y1": 614.5,
        "sourceWidth": 69,
        "targetWidth": 69,
        "linkTint": "#858585"
      },
      {
        "source": "subscription_and_support",
        "target": "revenue",
        "value": 2.85,
        "sourceOrder": 0,
        "targetOrder": 1,
        "y0": 908,
        "y1": 815.5,
        "sourceWidth": 332,
        "targetWidth": 333,
        "linkTint": "#858585"
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 2.342,
        "sourceOrder": 0,
        "targetOrder": 0,
        "y0": 716.5,
        "y1": 607.5,
        "sourceWidth": 273,
        "targetWidth": 273,
        "linkTint": "#99cd99"
      },
      {
        "source": "revenue",
        "target": "cost_of_revenue",
        "value": 1.103,
        "sourceOrder": 1,
        "targetOrder": 0,
        "y0": 917.5,
        "y1": 1005.5,
        "sourceWidth": 129,
        "targetWidth": 129,
        "linkTint": "#e08585"
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 0.096,
        "sourceOrder": 0,
        "targetOrder": 0,
        "y0": 477,
        "y1": 404,
        "sourceWidth": 12,
        "targetWidth": 12,
        "linkTint": "#99cd99"
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 2.246,
        "sourceOrder": 1,
        "targetOrder": 0,
        "y0": 613.5,
        "y1": 732,
        "sourceWidth": 261,
        "targetWidth": 262,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 0.025,
        "sourceOrder": 0,
        "targetOrder": 0,
        "y0": 399.5,
        "y1": 301.5,
        "sourceWidth": 3,
        "targetWidth": 3,
        "linkTint": "#99cd99"
      },
      {
        "source": "operating_profit",
        "target": "other",
        "value": 0.071,
        "sourceOrder": 1,
        "targetOrder": 0,
        "y0": 405.5,
        "y1": 555.5,
        "sourceWidth": 9,
        "targetWidth": 9,
        "linkTint": "#e08585"
      },
      {
        "source": "tax_benefit",
        "target": "net_profit",
        "value": 0.457,
        "sourceOrder": 0,
        "targetOrder": 1,
        "y0": 365,
        "y1": 329.5,
        "sourceWidth": 54,
        "targetWidth": 53,
        "linkTint": "#99cd99"
      },
      {
        "source": "operating_expenses",
        "target": "sm",
        "value": 1.167,
        "sourceOrder": 0,
        "targetOrder": 0,
        "y0": 669.5,
        "y1": 796.5,
        "sourceWidth": 137,
        "targetWidth": 137,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "rnd",
        "value": 0.798,
        "sourceOrder": 1,
        "targetOrder": 0,
        "y0": 784.5,
        "y1": 1047.5,
        "sourceWidth": 93,
        "targetWidth": 93,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "ga",
        "value": 0.281,
        "sourceOrder": 2,
        "targetOrder": 0,
        "y0": 847,
        "y1": 1261.5,
        "sourceWidth": 32,
        "targetWidth": 33,
        "linkTint": "#e08585"
      }
    ],
    "layout": {
      "nodes": {
        "product": {
          "x": 355,
          "y": 470,
          "width": 73,
          "height": 69
        },
        "subscription_and_support": {
          "x": 355,
          "y": 742,
          "width": 73,
          "height": 332
        },
        "revenue": {
          "x": 822,
          "y": 580,
          "width": 73,
          "height": 402
        },
        "gross_profit": {
          "x": 1289,
          "y": 471,
          "width": 73,
          "height": 273
        },
        "cost_of_revenue": {
          "x": 1289,
          "y": 941,
          "width": 73,
          "height": 129
        },
        "operating_profit": {
          "x": 1757,
          "y": 398,
          "width": 73,
          "height": 12
        },
        "operating_expenses": {
          "x": 1757,
          "y": 601,
          "width": 73,
          "height": 262
        },
        "tax_benefit": {
          "x": 2107,
          "y": 338,
          "width": 73,
          "height": 54
        },
        "net_profit": {
          "x": 2223,
          "y": 300,
          "width": 73,
          "height": 56
        },
        "other": {
          "x": 2218,
          "y": 551,
          "width": 73,
          "height": 9
        },
        "sm": {
          "x": 2223,
          "y": 728,
          "width": 73,
          "height": 137
        },
        "rnd": {
          "x": 2223,
          "y": 1001,
          "width": 73,
          "height": 93
        },
        "ga": {
          "x": 2223,
          "y": 1245,
          "width": 73,
          "height": 33
        }
      },
      "scale": 116.6,
      "labels": {
        "revenue": {
          "blocks": [
            {
              "x": 858.18,
              "top": 429.741,
              "lines": [
                {
                  "text": "Revenue",
                  "size": 39.067,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 39.067,
                  "weight": 400
                },
                {
                  "text": "+39% Y/Y",
                  "size": 27.347,
                  "weight": 400,
                  "color": "#777777"
                }
              ],
              "anchor": "middle",
              "lineGap": 6.511
            }
          ]
        },
        "gross_profit": {
          "blocks": [
            {
              "x": 1325.687,
              "top": 282.587,
              "lines": [
                {
                  "text": "Gross profit",
                  "size": 39.067,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 39.067,
                  "weight": 400
                },
                {
                  "text": "68% margin",
                  "size": 27.347,
                  "weight": 400,
                  "color": "#777777"
                },
                {
                  "text": "(6pp) Y/Y",
                  "size": 27.347,
                  "weight": 400,
                  "color": "#777777"
                }
              ],
              "anchor": "middle",
              "lineGap": 6.511
            }
          ]
        },
        "cost_of_revenue": {
          "blocks": [
            {
              "x": 1325.687,
              "top": 1082.167,
              "lines": [
                {
                  "text": "Cost of",
                  "size": 33.858,
                  "weight": 700
                },
                {
                  "text": "revenue",
                  "size": 33.858,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 33.858,
                  "weight": 400
                }
              ],
              "anchor": "middle",
              "lineGap": 6.511
            }
          ]
        },
        "operating_profit": {
          "blocks": [
            {
              "x": 1794.495,
              "top": 210.964,
              "lines": [
                {
                  "text": "Operating profit",
                  "size": 39.067,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 39.067,
                  "weight": 400
                },
                {
                  "text": "3% margin",
                  "size": 27.347,
                  "weight": 400,
                  "color": "#777777"
                },
                {
                  "text": "(10pp) Y/Y",
                  "size": 27.347,
                  "weight": 400,
                  "color": "#777777"
                }
              ],
              "anchor": "middle",
              "lineGap": 6.511
            }
          ]
        },
        "operating_expenses": {
          "blocks": [
            {
              "x": 1790.588,
              "top": 877.714,
              "lines": [
                {
                  "text": "Operating",
                  "size": 33.858,
                  "weight": 700
                },
                {
                  "text": "expenses",
                  "size": 33.858,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 33.858,
                  "weight": 400
                }
              ],
              "anchor": "middle",
              "lineGap": 6.511
            }
          ]
        },
        "tax_benefit": {
          "blocks": [
            {
              "x": 2142.195,
              "top": 406.301,
              "lines": [
                {
                  "text": "Tax benefit",
                  "size": 31.254,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 31.254,
                  "weight": 400
                }
              ],
              "anchor": "middle",
              "lineGap": 6.511
            }
          ]
        },
        "net_profit": {
          "blocks": [
            {
              "x": 2444.316,
              "top": 269.565,
              "lines": [
                {
                  "text": "Net income",
                  "size": 39.067,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 39.067,
                  "weight": 400
                },
                {
                  "text": "14% margin",
                  "size": 27.347,
                  "weight": 400,
                  "color": "#777777"
                },
                {
                  "text": "+0pp Y/Y",
                  "size": 27.347,
                  "weight": 400,
                  "color": "#777777"
                }
              ],
              "anchor": "middle",
              "lineGap": 6.511
            }
          ]
        },
        "other": {
          "blocks": [
            {
              "x": 2444.316,
              "top": 516.992,
              "lines": [
                {
                  "text": "Other",
                  "size": 31.254,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 31.254,
                  "weight": 400
                }
              ],
              "anchor": "middle",
              "lineGap": 6.511
            }
          ]
        },
        "sm": {
          "blocks": [
            {
              "x": 2444.316,
              "top": 721.444,
              "lines": [
                {
                  "text": "S&M",
                  "size": 31.254,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 31.254,
                  "weight": 400
                },
                {
                  "text": "34% of revenue",
                  "size": 27.347,
                  "weight": 400,
                  "color": "#777777"
                },
                {
                  "text": "+1pp Y/Y",
                  "size": 27.347,
                  "weight": 400,
                  "color": "#777777"
                }
              ],
              "anchor": "middle",
              "lineGap": 6.511
            }
          ]
        },
        "rnd": {
          "blocks": [
            {
              "x": 2444.316,
              "top": 971.476,
              "lines": [
                {
                  "text": "R&D",
                  "size": 31.254,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 31.254,
                  "weight": 400
                },
                {
                  "text": "23% of revenue",
                  "size": 27.347,
                  "weight": 400,
                  "color": "#777777"
                },
                {
                  "text": "+2pp Y/Y",
                  "size": 27.347,
                  "weight": 400,
                  "color": "#777777"
                }
              ],
              "anchor": "middle",
              "lineGap": 6.511
            }
          ]
        },
        "ga": {
          "blocks": [
            {
              "x": 2444.316,
              "top": 1221.507,
              "lines": [
                {
                  "text": "G&A",
                  "size": 31.254,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 31.254,
                  "weight": 400
                },
                {
                  "text": "8% of revenue",
                  "size": 27.347,
                  "weight": 400,
                  "color": "#777777"
                },
                {
                  "text": "+1pp Y/Y",
                  "size": 27.347,
                  "weight": 400,
                  "color": "#777777"
                }
              ],
              "anchor": "middle",
              "lineGap": 6.511
            }
          ]
        },
        "product": {
          "blocks": [
            {
              "x": 390.674,
              "top": 371.14,
              "lines": [
                {
                  "text": "$value",
                  "size": 39.067,
                  "weight": 400
                },
                {
                  "text": "+37% Y/Y",
                  "size": 27.347,
                  "weight": 400,
                  "color": "#777777"
                }
              ],
              "anchor": "middle",
              "lineGap": 6.511
            },
            {
              "x": 210.964,
              "top": 466.204,
              "lines": [
                {
                  "text": "Products",
                  "size": 39.067,
                  "weight": 700
                },
                {
                  "text": "65% gross margin",
                  "size": 27.347,
                  "weight": 400,
                  "color": "#777777"
                }
              ],
              "anchor": "middle",
              "lineGap": 6.511
            }
          ]
        },
        "subscription_and_support": {
          "blocks": [
            {
              "x": 390.674,
              "top": 644.612,
              "lines": [
                {
                  "text": "$value",
                  "size": 39.067,
                  "weight": 400
                },
                {
                  "text": "+40% Y/Y",
                  "size": 27.347,
                  "weight": 400,
                  "color": "#777777"
                }
              ],
              "anchor": "middle",
              "lineGap": 6.511
            },
            {
              "x": 210.964,
              "top": 817.811,
              "lines": [
                {
                  "text": "Subscriptions",
                  "size": 39.067,
                  "weight": 700
                },
                {
                  "text": "and",
                  "size": 39.067,
                  "weight": 700
                },
                {
                  "text": "support",
                  "size": 39.067,
                  "weight": 700
                },
                {
                  "text": "69% gross margin",
                  "size": 27.347,
                  "weight": 400,
                  "color": "#777777"
                }
              ],
              "anchor": "middle",
              "lineGap": 6.511
            }
          ]
        }
      }
    },
    "annotationsSvg": "<g transform=\"scale(1.30224609375)\"><g font-family=\"Noto Sans,sans-serif\"><rect x=\"183\" y=\"842\" width=\"147\" height=\"121\" rx=\"30\" fill=\"#18191d\"/><text x=\"256.5\" y=\"882\" text-anchor=\"middle\" fill=\"white\" font-size=\"24\" font-weight=\"700\">RPO</text><text data-operating-metric=\"rpo\" x=\"256.5\" y=\"914\" text-anchor=\"middle\" fill=\"white\" font-size=\"24\">$21.0B</text><text x=\"256.5\" y=\"944\" text-anchor=\"middle\" fill=\"white\" font-size=\"21\">+35% Y/Y</text><rect x=\"347.5\" y=\"842\" width=\"182\" height=\"121\" rx=\"30\" fill=\"#18191d\"/><text x=\"438.5\" y=\"882\" text-anchor=\"middle\" fill=\"white\" font-size=\"24\" font-weight=\"700\">NGS ARR</text><text data-operating-metric=\"ngs_arr\" x=\"438.5\" y=\"914\" text-anchor=\"middle\" fill=\"white\" font-size=\"24\">$9.7B</text><text x=\"438.5\" y=\"944\" text-anchor=\"middle\" fill=\"white\" font-size=\"21\">+66% Y/Y</text><text x=\"147\" y=\"1001\" fill=\"#777\" font-size=\"21\">RPO = Remaining Performance Obligation</text><text x=\"51\" y=\"1032\" fill=\"#777\" font-size=\"21\">NGS ARR = Next-Gen Security Annualized Recurring Revenue</text></g></g>",
    "operatingMetrics": [
      {
        "id": "rpo",
        "value": "21.0",
        "unit": "B",
        "currency": "USD",
        "comparison": "eq",
        "literal": "$21.0B"
      },
      {
        "id": "ngs_arr",
        "value": "9.7",
        "unit": "B",
        "currency": "USD",
        "comparison": "eq",
        "literal": "$9.7B"
      }
    ],
    "i18n": {
      "zh": {
        "name": "帕洛阿尔托网络 · 2027 财年第一季度",
        "meta": {
          "title": "帕洛阿尔托网络 2027 财年第一季度利润表",
          "period": "2027 财年第一季度",
          "periodNote": "截至 2026 年 10 月"
        },
        "nodes": {
          "product": {
            "label": "产品",
            "notes": [
              "同比 +37%",
              "毛利率 65%"
            ]
          },
          "subscription_and_support": {
            "label": "订阅和支持",
            "notes": [
              "同比 +40%",
              "毛利率 69%"
            ]
          },
          "revenue": {
            "label": "收入",
            "notes": [
              "同比 +39%"
            ]
          },
          "gross_profit": {
            "label": "毛利润",
            "notes": [
              "利润率 68%",
              "同比下降 6 个百分点"
            ]
          },
          "cost_of_revenue": {
            "label": "收入成本",
            "notes": []
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 3%",
              "同比下降 10 个百分点"
            ]
          },
          "operating_expenses": {
            "label": "营业费用",
            "notes": []
          },
          "tax_benefit": {
            "label": "所得税收益",
            "notes": []
          },
          "net_profit": {
            "label": "净利润",
            "notes": [
              "利润率 14%",
              "同比 +0 个百分点"
            ]
          },
          "other": {
            "label": "其他",
            "notes": []
          },
          "sm": {
            "label": "销售与市场",
            "notes": [
              "占收入 34%",
              "同比 +1 个百分点"
            ]
          },
          "rnd": {
            "label": "研发",
            "notes": [
              "占收入 23%",
              "同比 +2 个百分点"
            ]
          },
          "ga": {
            "label": "管理费用",
            "notes": [
              "占收入 8%",
              "同比 +1 个百分点"
            ]
          }
        },
        "layout": {
          "labels": {
            "revenue": {
              "blocks": [
                {
                  "x": 858.18,
                  "top": 429.741,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 39.067,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 39.067,
                      "weight": 400
                    },
                    {
                      "text": "同比 +39%",
                      "size": 27.347,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ],
                  "anchor": "middle",
                  "lineGap": 6.511
                }
              ]
            },
            "gross_profit": {
              "blocks": [
                {
                  "x": 1325.687,
                  "top": 282.587,
                  "lines": [
                    {
                      "text": "毛利润",
                      "size": 39.067,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 39.067,
                      "weight": 400
                    },
                    {
                      "text": "利润率 68%",
                      "size": 27.347,
                      "weight": 400,
                      "color": "#777777"
                    },
                    {
                      "text": "同比下降 6 个百分点",
                      "size": 27.347,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ],
                  "anchor": "middle",
                  "lineGap": 6.511
                }
              ]
            },
            "cost_of_revenue": {
              "blocks": [
                {
                  "x": 1325.687,
                  "top": 1082.167,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 33.858,
                      "weight": 700
                    },
                    {
                      "text": "成本",
                      "size": 33.858,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 33.858,
                      "weight": 400
                    }
                  ],
                  "anchor": "middle",
                  "lineGap": 6.511
                }
              ]
            },
            "operating_profit": {
              "blocks": [
                {
                  "x": 1794.495,
                  "top": 210.964,
                  "lines": [
                    {
                      "text": "营业利润",
                      "size": 39.067,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 39.067,
                      "weight": 400
                    },
                    {
                      "text": "利润率 3%",
                      "size": 27.347,
                      "weight": 400,
                      "color": "#777777"
                    },
                    {
                      "text": "同比下降 10 个百分点",
                      "size": 27.347,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ],
                  "anchor": "middle",
                  "lineGap": 6.511
                }
              ]
            },
            "operating_expenses": {
              "blocks": [
                {
                  "x": 1790.588,
                  "top": 877.714,
                  "lines": [
                    {
                      "text": "营业费用",
                      "size": 33.858,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 33.858,
                      "weight": 400
                    }
                  ],
                  "anchor": "middle",
                  "lineGap": 6.511
                }
              ]
            },
            "tax_benefit": {
              "blocks": [
                {
                  "x": 2142.195,
                  "top": 406.301,
                  "lines": [
                    {
                      "text": "所得税收益",
                      "size": 31.254,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 31.254,
                      "weight": 400
                    }
                  ],
                  "anchor": "middle",
                  "lineGap": 6.511
                }
              ]
            },
            "net_profit": {
              "blocks": [
                {
                  "x": 2444.316,
                  "top": 269.565,
                  "lines": [
                    {
                      "text": "净利润",
                      "size": 39.067,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 39.067,
                      "weight": 400
                    },
                    {
                      "text": "利润率 14%",
                      "size": 27.347,
                      "weight": 400,
                      "color": "#777777"
                    },
                    {
                      "text": "同比 +0 个百分点",
                      "size": 27.347,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ],
                  "anchor": "middle",
                  "lineGap": 6.511
                }
              ]
            },
            "other": {
              "blocks": [
                {
                  "x": 2444.316,
                  "top": 516.992,
                  "lines": [
                    {
                      "text": "其他",
                      "size": 31.254,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 31.254,
                      "weight": 400
                    }
                  ],
                  "anchor": "middle",
                  "lineGap": 6.511
                }
              ]
            },
            "sm": {
              "blocks": [
                {
                  "x": 2444.316,
                  "top": 721.444,
                  "lines": [
                    {
                      "text": "销售与市场",
                      "size": 31.254,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 31.254,
                      "weight": 400
                    },
                    {
                      "text": "占收入 34%",
                      "size": 27.347,
                      "weight": 400,
                      "color": "#777777"
                    },
                    {
                      "text": "同比 +1 个百分点",
                      "size": 27.347,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ],
                  "anchor": "middle",
                  "lineGap": 6.511
                }
              ]
            },
            "rnd": {
              "blocks": [
                {
                  "x": 2444.316,
                  "top": 971.476,
                  "lines": [
                    {
                      "text": "研发",
                      "size": 31.254,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 31.254,
                      "weight": 400
                    },
                    {
                      "text": "占收入 23%",
                      "size": 27.347,
                      "weight": 400,
                      "color": "#777777"
                    },
                    {
                      "text": "同比 +2 个百分点",
                      "size": 27.347,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ],
                  "anchor": "middle",
                  "lineGap": 6.511
                }
              ]
            },
            "ga": {
              "blocks": [
                {
                  "x": 2444.316,
                  "top": 1221.507,
                  "lines": [
                    {
                      "text": "管理费用",
                      "size": 31.254,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 31.254,
                      "weight": 400
                    },
                    {
                      "text": "占收入 8%",
                      "size": 27.347,
                      "weight": 400,
                      "color": "#777777"
                    },
                    {
                      "text": "同比 +1 个百分点",
                      "size": 27.347,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ],
                  "anchor": "middle",
                  "lineGap": 6.511
                }
              ]
            },
            "product": {
              "blocks": [
                {
                  "x": 390.674,
                  "top": 371.14,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39.067,
                      "weight": 400
                    },
                    {
                      "text": "同比 +37%",
                      "size": 27.347,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ],
                  "anchor": "middle",
                  "lineGap": 6.511
                },
                {
                  "x": 210.964,
                  "top": 466.204,
                  "lines": [
                    {
                      "text": "产品",
                      "size": 39.067,
                      "weight": 700
                    },
                    {
                      "text": "毛利率 65%",
                      "size": 27.347,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ],
                  "anchor": "middle",
                  "lineGap": 6.511
                }
              ]
            },
            "subscription_and_support": {
              "blocks": [
                {
                  "x": 390.674,
                  "top": 644.612,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39.067,
                      "weight": 400
                    },
                    {
                      "text": "同比 +40%",
                      "size": 27.347,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ],
                  "anchor": "middle",
                  "lineGap": 6.511
                },
                {
                  "x": 210.964,
                  "top": 854.273,
                  "lines": [
                    {
                      "text": "订阅和支持",
                      "size": 39.067,
                      "weight": 700
                    },
                    {
                      "text": "毛利率 69%",
                      "size": 27.347,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ],
                  "anchor": "middle",
                  "lineGap": 6.511
                }
              ]
            }
          }
        },
        "annotationsSvg": "<g transform=\"scale(1.30224609375)\"><g font-family=\"Noto Sans,sans-serif\"><rect x=\"183\" y=\"842\" width=\"147\" height=\"121\" rx=\"30\" fill=\"#18191d\"/><text x=\"256.5\" y=\"882\" text-anchor=\"middle\" fill=\"white\" font-size=\"24\" font-weight=\"700\">RPO</text><text data-operating-metric=\"rpo\" x=\"256.5\" y=\"914\" text-anchor=\"middle\" fill=\"white\" font-size=\"24\">$21.0B</text><text x=\"256.5\" y=\"944\" text-anchor=\"middle\" fill=\"white\" font-size=\"21\">同比 +35%</text><rect x=\"347.5\" y=\"842\" width=\"182\" height=\"121\" rx=\"30\" fill=\"#18191d\"/><text x=\"438.5\" y=\"882\" text-anchor=\"middle\" fill=\"white\" font-size=\"24\" font-weight=\"700\">NGS ARR</text><text data-operating-metric=\"ngs_arr\" x=\"438.5\" y=\"914\" text-anchor=\"middle\" fill=\"white\" font-size=\"24\">$9.7B</text><text x=\"438.5\" y=\"944\" text-anchor=\"middle\" fill=\"white\" font-size=\"21\">同比 +66%</text><text x=\"147\" y=\"1001\" fill=\"#777\" font-size=\"21\">RPO = 剩余履约义务</text><text x=\"51\" y=\"1032\" fill=\"#777\" font-size=\"21\">NGS ARR = 新一代安全年度经常性收入</text></g></g>"
      }
    }
  };
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
