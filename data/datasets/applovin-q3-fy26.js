/* AppLovin Q3 FY26. Source-measured Sankey View Adapter. */
(function () {
  const d = {
  "key": "applovin-q3-fy26",
  "name": "AppLovin · Q3 FY26",
  "company": "AppLovin",
  "meta": {
    "company": "AppLovin",
    "title": "AppLovin Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Quarter ended Sep. 30, 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/applovin-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "logoSvg": "<g fill=\"none\" stroke=\"#059bc5\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17 115 L78 17 L139 115\"/><path d=\"M17 115 C48 89 107 89 139 115\"/><circle cx=\"17\" cy=\"115\" r=\"14\" fill=\"#f2f2f2\"/><circle cx=\"78\" cy=\"17\" r=\"14\" fill=\"#f2f2f2\"/><circle cx=\"139\" cy=\"115\" r=\"14\" fill=\"#f2f2f2\"/></g><text x=\"195\" y=\"107\" font-family=\"Montserrat,Arial,sans-serif\" font-size=\"108\" textLength=\"548\" lengthAdjust=\"spacingAndGlyphs\" fill=\"#059bc5\"><tspan font-weight=\"800\">APP</tspan><tspan dx=\"14\" font-weight=\"400\">LOVIN</tspan></text>",
    "logoViewBox": "0 0 743 134",
    "logoWidth": 743,
    "logoHeight": 134,
    "logoY": 250,
    "titleX": 1334,
    "titleY": 199,
    "titleSize": 128,
    "titleWeight": 800,
    "titleTextLength": 2313,
    "logoX": 468,
    "hidePeriodStamp": true
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "titleColor": "#155077",
    "subtitleColor": "#6f7073",
    "noteColor": "#6f7073",
    "palette": {
      "source": {
        "node": "#059bc5",
        "label": "#059bc5"
      },
      "hub": {
        "node": "#059bc5",
        "label": "#059bc5"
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
      "source": "#87cadd",
      "hub": "#87cadd",
      "profit": "#99cd99",
      "cost": "#e08585"
    },
    "linkOpacity": 1,
    "type": {
      "name": 40,
      "value": 38,
      "note": 29,
      "lineGap": 8
    },
    "interfaceAudit": {
      "mode": "error"
    }
  },
  "layout": {
    "scale": 181.2510441387486,
    "nodes": {
      "united_states": {
        "x": 392,
        "y": 486,
        "width": 73,
        "height": 199
      },
      "rest_of_world": {
        "x": 392,
        "y": 882,
        "width": 73,
        "height": 197
      },
      "revenue": {
        "x": 859,
        "y": 610,
        "width": 73,
        "height": 396
      },
      "gross_profit": {
        "x": 1341,
        "y": 489,
        "width": 73,
        "height": 353
      },
      "cost_of_revenue": {
        "x": 1326,
        "y": 1044,
        "width": 73,
        "height": 44
      },
      "operating_profit": {
        "x": 1793,
        "y": 409,
        "width": 73,
        "height": 310
      },
      "operating_expenses": {
        "x": 1793,
        "y": 875,
        "width": 73,
        "height": 43
      },
      "net_profit": {
        "x": 2261,
        "y": 323,
        "width": 73,
        "height": 261
      },
      "tax": {
        "x": 2261,
        "y": 750,
        "width": 73,
        "height": 55
      },
      "other": {
        "x": 2148,
        "y": 620,
        "width": 73,
        "height": 6
      },
      "rnd": {
        "x": 2261,
        "y": 962,
        "width": 73,
        "height": 18
      },
      "sm": {
        "x": 2261,
        "y": 1126,
        "width": 73,
        "height": 12
      },
      "ga": {
        "x": 2261,
        "y": 1277,
        "width": 73,
        "height": 12
      }
    },
    "labels": {
      "united_states": {
        "blocks": [
          {
            "x": 428,
            "top": 391,
            "anchor": "middle",
            "lineGap": 13,
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              },
              {
                "text": "+60% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 223,
            "top": 532,
            "anchor": "middle",
            "lineGap": 13,
            "lines": [
              {
                "text": "United",
                "size": 40,
                "weight": 800
              },
              {
                "text": "States",
                "size": 40,
                "weight": 800
              }
            ]
          }
        ]
      },
      "rest_of_world": {
        "blocks": [
          {
            "x": 433,
            "top": 791,
            "anchor": "middle",
            "lineGap": 13,
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              },
              {
                "text": "+52% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 223,
            "top": 933,
            "anchor": "middle",
            "lineGap": 13,
            "lines": [
              {
                "text": "Rest of the",
                "size": 40,
                "weight": 800
              },
              {
                "text": "world",
                "size": 40,
                "weight": 800
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 896,
            "top": 464,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              },
              {
                "text": "+55% Y/Y",
                "size": 29,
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
            "x": 1377,
            "top": 302,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Gross profit",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              },
              {
                "text": "89% margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+1pp Y/Y",
                "size": 29,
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
            "x": 1362,
            "top": 1109,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Cost of",
                "size": 36,
                "weight": 800
              },
              {
                "text": "revenue",
                "size": 36,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 34,
                "weight": 400
              }
            ]
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1831,
            "top": 225,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Operating profit",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              },
              {
                "text": "78% margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+1pp Y/Y",
                "size": 29,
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
            "x": 1832,
            "top": 937,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Operating",
                "size": 36,
                "weight": 800
              },
              {
                "text": "expenses",
                "size": 36,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 34,
                "weight": 400
              }
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2450,
            "top": 355,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Net profit",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              },
              {
                "text": "66% margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+6pp Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "tax": {
        "blocks": [
          {
            "x": 2450,
            "top": 742,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Tax",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              }
            ]
          }
        ]
      },
      "other": {
        "blocks": [
          {
            "x": 2184.5,
            "top": 640,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Other",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              }
            ]
          }
        ]
      },
      "rnd": {
        "blocks": [
          {
            "x": 2450,
            "top": 910,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "R&D",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              },
              {
                "text": "5% of revenue",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+2pp Y/Y",
                "size": 29,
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
            "x": 2450,
            "top": 1081,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "S&M",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              },
              {
                "text": "3% of revenue",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(0pp) Y/Y",
                "size": 29,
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
            "x": 2450,
            "top": 1243,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "G&A",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              },
              {
                "text": "3% of revenue",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(1pp) Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      }
    }
  },
  "nodes": [
    {
      "id": "united_states",
      "col": 0,
      "order": 0,
      "type": "source",
      "label": "United States",
      "value": 1.098063,
      "notes": [
        "+60% Y/Y"
      ]
    },
    {
      "id": "rest_of_world",
      "col": 0,
      "order": 1,
      "type": "source",
      "label": "Rest of the world",
      "value": 1.086752,
      "notes": [
        "+52% Y/Y"
      ]
    },
    {
      "id": "revenue",
      "col": 1,
      "order": 0,
      "type": "hub",
      "label": "Revenue",
      "value": 2.184815,
      "notes": [
        "+55% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "col": 2,
      "order": 0,
      "type": "profit",
      "label": "Gross profit",
      "value": 1.94405,
      "notes": [
        "89% margin",
        "+1pp Y/Y"
      ]
    },
    {
      "id": "cost_of_revenue",
      "col": 2,
      "order": 1,
      "type": "cost",
      "label": "Cost of revenue",
      "value": 0.240765,
      "notes": []
    },
    {
      "id": "operating_profit",
      "col": 3,
      "order": 0,
      "type": "profit",
      "label": "Operating profit",
      "value": 1.708968,
      "notes": [
        "78% margin",
        "+1pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "col": 3,
      "order": 1,
      "type": "cost",
      "label": "Operating expenses",
      "value": 0.235082,
      "notes": []
    },
    {
      "id": "net_profit",
      "col": 5,
      "order": 0,
      "type": "profit",
      "label": "Net profit",
      "value": 1.438902,
      "notes": [
        "66% margin",
        "+6pp Y/Y"
      ]
    },
    {
      "id": "tax",
      "col": 5,
      "order": 1,
      "type": "cost",
      "label": "Tax",
      "value": 0.305032,
      "notes": []
    },
    {
      "id": "other",
      "col": 4,
      "order": 0,
      "type": "profit",
      "label": "Other",
      "value": 0.086032,
      "notes": []
    },
    {
      "id": "rnd",
      "col": 5,
      "order": 2,
      "type": "cost",
      "label": "R&D",
      "value": 0.101817,
      "notes": [
        "5% of revenue",
        "+2pp Y/Y"
      ]
    },
    {
      "id": "sm",
      "col": 5,
      "order": 3,
      "type": "cost",
      "label": "S&M",
      "value": 0.068803,
      "notes": [
        "3% of revenue",
        "(0pp) Y/Y"
      ]
    },
    {
      "id": "ga",
      "col": 5,
      "order": 4,
      "type": "cost",
      "label": "G&A",
      "value": 0.064462,
      "notes": [
        "3% of revenue",
        "(1pp) Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "united_states",
      "target": "revenue",
      "value": 1.098063,
      "sourceWidth": 199,
      "targetWidth": 199,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#87cadd",
      "y0": 585.5,
      "y1": 709.5
    },
    {
      "source": "rest_of_world",
      "target": "revenue",
      "value": 1.086752,
      "sourceWidth": 197,
      "targetWidth": 197,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#87cadd",
      "y0": 980.5,
      "y1": 907.5
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 1.94405,
      "sourceWidth": 352,
      "targetWidth": 353,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99",
      "y0": 786.0,
      "y1": 665.5
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 0.240765,
      "sourceWidth": 44,
      "targetWidth": 44,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "y0": 984.0,
      "y1": 1066.0
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 1.708968,
      "sourceWidth": 310,
      "targetWidth": 310,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99",
      "y0": 644.0,
      "y1": 564.0
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 0.235082,
      "sourceWidth": 43,
      "targetWidth": 43,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "y0": 820.5,
      "y1": 896.5
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 1.35287,
      "sourceWidth": 255,
      "targetWidth": 255,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99",
      "y0": 536.5,
      "y1": 450.5
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 0.305032,
      "sourceWidth": 55,
      "targetWidth": 55,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "y0": 691.5,
      "y1": 777.5
    },
    {
      "source": "other",
      "target": "net_profit",
      "value": 0.086032,
      "sourceWidth": 6,
      "targetWidth": 6,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#99cd99",
      "y0": 623.0,
      "y1": 581.0
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 0.101817,
      "sourceWidth": 18,
      "targetWidth": 18,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "y0": 884.0,
      "y1": 971.0
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 0.068803,
      "sourceWidth": 12,
      "targetWidth": 12,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "y0": 899.0,
      "y1": 1132.0
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 0.064462,
      "sourceWidth": 13,
      "targetWidth": 12,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "y0": 911.5,
      "y1": 1283.0
    }
  ],
  "i18n": {
    "zh": {
      "name": "AppLovin · 2026 财年第三季度",
      "meta": {
        "title": "AppLovin 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月 30 日的季度",
        "titleSize": 112,
        "titleTextLength": 1900
      },
      "nodes": {
        "united_states": {
          "label": "美国",
          "notes": [
            "同比 +60%"
          ]
        },
        "rest_of_world": {
          "label": "世界其他地区",
          "notes": [
            "同比 +52%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +55%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 89%",
            "同比 +1 个百分点"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本",
          "notes": []
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 78%",
            "同比 +1 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 66%",
            "同比 +6 个百分点"
          ]
        },
        "tax": {
          "label": "税费",
          "notes": []
        },
        "other": {
          "label": "其他",
          "notes": []
        },
        "rnd": {
          "label": "研发",
          "notes": [
            "占收入 5%",
            "同比 +2 个百分点"
          ]
        },
        "sm": {
          "label": "销售与市场",
          "notes": [
            "占收入 3%",
            "同比 (0 个百分点)"
          ]
        },
        "ga": {
          "label": "管理费用",
          "notes": [
            "占收入 3%",
            "同比 (1 个百分点)"
          ]
        }
      },
      "layout": {
        "labels": {
          "united_states": {
            "blocks": [
              {
                "x": 428,
                "top": 391,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "同比 +60%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 223,
                "top": 561,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "美国",
                    "size": 40,
                    "weight": 800
                  }
                ]
              }
            ]
          },
          "rest_of_world": {
            "blocks": [
              {
                "x": 433,
                "top": 791,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "同比 +52%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 223,
                "top": 933,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "世界",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "其他地区",
                    "size": 40,
                    "weight": 800
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 896,
                "top": 464,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "同比 +55%",
                    "size": 29,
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
                "x": 1377,
                "top": 302,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "利润率 89%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +1 个百分点",
                    "size": 29,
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
                "x": 1362,
                "top": 1109,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "收入",
                    "size": 36,
                    "weight": 800
                  },
                  {
                    "text": "成本",
                    "size": 36,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1831,
                "top": 225,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "利润率 78%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +1 个百分点",
                    "size": 29,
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
                "x": 1832,
                "top": 937,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "营业",
                    "size": 36,
                    "weight": 800
                  },
                  {
                    "text": "费用",
                    "size": 36,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2450,
                "top": 355,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "利润率 66%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +6 个百分点",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "tax": {
            "blocks": [
              {
                "x": 2450,
                "top": 742,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "税费",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "other": {
            "blocks": [
              {
                "x": 2184.5,
                "top": 640,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "其他",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "rnd": {
            "blocks": [
              {
                "x": 2450,
                "top": 910,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "研发",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  },
                  {
                    "text": "占收入 5%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +2 个百分点",
                    "size": 29,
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
                "x": 2450,
                "top": 1081,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "销售与市场",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  },
                  {
                    "text": "占收入 3%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (0 个百分点)",
                    "size": 29,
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
                "x": 2450,
                "top": 1243,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "管理费用",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  },
                  {
                    "text": "占收入 3%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          }
        }
      }
    }
  }
};
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
