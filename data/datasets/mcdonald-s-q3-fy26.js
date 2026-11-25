(() => {
  const d = {
    "key": "mcdonald-s-q3-fy26",
    "name": "McDonald's · Q3 FY26",
    "company": "McDonald's",
    "meta": {
      "company": "McDonald's",
      "title": "McDonald’s Q3 FY26 Income Statement",
      "period": "Q3 FY26",
      "periodNote": "",
      "currency": "$",
      "unit": "B",
      "decimals": 1,
      "referenceImage": {
        "src": "input/processed/mcdonald-s-q3-fy26.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1334,
      "titleY": 199,
      "titleSize": 126,
      "titleWeight": 800,
      "hidePeriodStamp": true,
      "logoWidth": 230,
      "logoHeight": 203,
      "logoY": 286,
      "logoViewBox": "0 0 230 203",
      "logoSvg": "<path fill=\"#ffc000\" d=\"M0 203C0 86 26 0 65 0C87 0 103 27 115 67C126 27 142 0 164 0C203 0 230 86 230 203H201C201 91 185 15 164 15C143 15 130 89 130 188H101C101 89 86 15 65 15C44 15 29 91 29 203Z\"/>",
      "logoX": 770
    },
    "render": {
      "width": 2667,
      "height": 1500,
      "background": "#f2f2f2",
      "titleColor": "#155077",
      "subtitleColor": "#666",
      "noteColor": "#666",
      "interfaceAudit": {
        "mode": "error"
      },
      "palette": {
        "source": {
          "node": "#ffc72c",
          "label": "#050505"
        },
        "hub": {
          "node": "#ffc72c",
          "label": "#050505"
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
        "source": "#f7df99",
        "hub": null,
        "profit": "#99cd99",
        "cost": "#e08585"
      },
      "linkOpacity": 1,
      "type": {
        "name": 40,
        "value": 38,
        "note": 28,
        "lineGap": 8
      }
    },
    "annotationsSvg": "<g><rect x=\"150\" y=\"1199\" width=\"272\" height=\"149\" rx=\"30\" fill=\"#000\"/><text x=\"286.0\" y=\"1252\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"29\" font-weight=\"700\">Global</text><text x=\"286.0\" y=\"1290\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"29\" font-weight=\"700\">comparable sales</text><text data-operating-metric=\"global_comparable_sales_growth\" x=\"261.0\" y=\"1323\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"22\" font-weight=\"400\">+1.5%</text><text x=\"316.0\" y=\"1323\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"22\" font-weight=\"400\">Y/Y</text></g><g><rect x=\"434\" y=\"1199\" width=\"275\" height=\"149\" rx=\"30\" fill=\"#000\"/><text x=\"571.5\" y=\"1270\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"29\" font-weight=\"700\">Systemwide sales</text><text data-operating-metric=\"systemwide_sales_growth\" x=\"546.5\" y=\"1302\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"22\" font-weight=\"400\">+4%</text><text x=\"601.5\" y=\"1302\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"22\" font-weight=\"400\">Y/Y</text></g>",
    "nodes": [
      {
        "id": "company_owned_restaurants",
        "type": "source",
        "label": [
          "Sales from",
          "company-owned",
          "restaurants"
        ],
        "value": 2.48,
        "notes": [
          "(3%) Y/Y",
          "16% gross margin"
        ]
      },
      {
        "id": "franchised_restaurants",
        "type": "source",
        "label": [
          "Franchised",
          "restaurants"
        ],
        "value": 4.487,
        "notes": [
          "+3% Y/Y",
          "85% gross margin"
        ]
      },
      {
        "id": "other_revenue",
        "type": "source",
        "label": "Other revenue",
        "value": 0.189,
        "notes": [
          "+25% Y/Y",
          "Other restaurants"
        ]
      },
      {
        "id": "revenue",
        "type": "hub",
        "label": "Revenue",
        "value": 7.157,
        "notes": [
          "+1% Y/Y"
        ]
      },
      {
        "id": "gross_profit",
        "type": "profit",
        "label": "Gross profit",
        "value": 4.215,
        "notes": [
          "59% margin",
          "+1pp Y/Y"
        ]
      },
      {
        "id": "restaurant_expenses",
        "type": "cost",
        "label": [
          "Restaurant",
          "expenses"
        ],
        "value": 2.942
      },
      {
        "id": "operating_profit",
        "type": "profit",
        "label": "Operating profit",
        "value": 3.595,
        "notes": [
          "50% margin",
          "+3pp Y/Y"
        ]
      },
      {
        "id": "operating_expenses",
        "type": "cost",
        "label": [
          "Operating",
          "expenses"
        ],
        "value": 0.759
      },
      {
        "id": "operating_other_income",
        "type": "profit",
        "label": "Other",
        "value": 0.139
      },
      {
        "id": "net_profit",
        "type": "profit",
        "label": "Net profit",
        "value": 2.486,
        "notes": [
          "35% margin",
          "+3pp Y/Y"
        ]
      },
      {
        "id": "tax",
        "type": "cost",
        "label": "Tax",
        "value": 0.702
      },
      {
        "id": "interest",
        "type": "cost",
        "label": "Interest",
        "value": 0.408
      },
      {
        "id": "other_sga",
        "type": "cost",
        "label": "Other SG&A",
        "value": 0.7
      },
      {
        "id": "depreciation_amortization",
        "type": "cost",
        "label": [
          "Depreciation &",
          "amortization"
        ],
        "value": 0.118
      }
    ],
    "links": [
      {
        "source": "company_owned_restaurants",
        "target": "revenue",
        "value": 2.48,
        "sourceWidth": 131,
        "targetWidth": 131,
        "y0": 522.5,
        "y1": 727.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#f7df99"
      },
      {
        "source": "franchised_restaurants",
        "target": "revenue",
        "value": 4.487,
        "sourceWidth": 236,
        "targetWidth": 235,
        "y0": 848.0,
        "y1": 910.5,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#f7df99"
      },
      {
        "source": "other_revenue",
        "target": "revenue",
        "value": 0.189,
        "sourceWidth": 10,
        "targetWidth": 10,
        "y0": 1105.0,
        "y1": 1033.0,
        "sourceOrder": 0,
        "targetOrder": 2,
        "linkTint": "#f7df99"
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 4.215,
        "sourceWidth": 221,
        "targetWidth": 222,
        "y0": 772.5,
        "y1": 679.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "revenue",
        "target": "restaurant_expenses",
        "value": 2.942,
        "sourceWidth": 155,
        "targetWidth": 155,
        "y0": 960.5,
        "y1": 1062.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 3.595,
        "sourceWidth": 189,
        "targetWidth": 189,
        "y0": 662.5,
        "y1": 551.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 0.62,
        "sourceWidth": 33,
        "targetWidth": 33,
        "y0": 773.5,
        "y1": 864.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_other_income",
        "target": "operating_expenses",
        "value": 0.139,
        "sourceWidth": 8,
        "targetWidth": 8,
        "y0": 932.0,
        "y1": 885.0,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#99cd99",
        "curve": {
          "c1x": 1721,
          "c1y": 932.0,
          "c2x": 1731,
          "c2y": 885.0
        }
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 2.486,
        "sourceWidth": 131,
        "targetWidth": 130,
        "y0": 522.5,
        "y1": 405.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "operating_profit",
        "target": "tax",
        "value": 0.702,
        "sourceWidth": 37,
        "targetWidth": 37,
        "y0": 606.5,
        "y1": 691.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_profit",
        "target": "interest",
        "value": 0.408,
        "sourceWidth": 21,
        "targetWidth": 22,
        "y0": 635.5,
        "y1": 820.0,
        "sourceOrder": 2,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "other_sga",
        "value": 0.7,
        "sourceWidth": 33,
        "targetWidth": 33,
        "y0": 864.5,
        "y1": 1023.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "depreciation_amortization",
        "value": 0.118,
        "sourceWidth": 8,
        "targetWidth": 7,
        "y0": 885.0,
        "y1": 1187.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      }
    ],
    "layout": {
      "scale": 52.5,
      "nodes": {
        "company_owned_restaurants": {
          "x": 384,
          "y": 457,
          "width": 73,
          "height": 131
        },
        "franchised_restaurants": {
          "x": 384,
          "y": 730,
          "width": 73,
          "height": 236
        },
        "other_revenue": {
          "x": 384,
          "y": 1100,
          "width": 73,
          "height": 10
        },
        "revenue": {
          "x": 851,
          "y": 662,
          "width": 73,
          "height": 376
        },
        "gross_profit": {
          "x": 1315,
          "y": 568,
          "width": 73,
          "height": 222
        },
        "restaurant_expenses": {
          "x": 1318,
          "y": 985,
          "width": 73,
          "height": 155
        },
        "operating_profit": {
          "x": 1785,
          "y": 457,
          "width": 73,
          "height": 189
        },
        "operating_expenses": {
          "x": 1785,
          "y": 848,
          "width": 73,
          "height": 41
        },
        "operating_other_income": {
          "x": 1591,
          "y": 928,
          "width": 73,
          "height": 8
        },
        "net_profit": {
          "x": 2252,
          "y": 340,
          "width": 73,
          "height": 130
        },
        "tax": {
          "x": 2252,
          "y": 673,
          "width": 73,
          "height": 37
        },
        "interest": {
          "x": 2252,
          "y": 809,
          "width": 73,
          "height": 22
        },
        "other_sga": {
          "x": 2252,
          "y": 1007,
          "width": 73,
          "height": 33
        },
        "depreciation_amortization": {
          "x": 2252,
          "y": 1184,
          "width": 73,
          "height": 7
        }
      },
      "labels": {
        "company_owned_restaurants": {
          "blocks": [
            {
              "x": 419,
              "top": 358,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 38,
                  "color": "#000000",
                  "weight": 400
                },
                {
                  "text": "(3%) Y/Y",
                  "size": 27,
                  "color": "#666666",
                  "weight": 400
                }
              ]
            },
            {
              "x": 200,
              "top": 442,
              "anchor": "middle",
              "lineGap": 13,
              "lines": [
                {
                  "text": "Sales from",
                  "size": 39,
                  "color": "#000000",
                  "weight": 800
                },
                {
                  "text": "company-owned",
                  "size": 39,
                  "color": "#000000",
                  "weight": 800
                },
                {
                  "text": "restaurants",
                  "size": 39,
                  "color": "#000000",
                  "weight": 800
                },
                {
                  "text": "16% gross margin",
                  "size": 27,
                  "color": "#666666",
                  "weight": 400
                }
              ]
            }
          ]
        },
        "franchised_restaurants": {
          "blocks": [
            {
              "x": 419,
              "top": 633,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 38,
                  "color": "#000000",
                  "weight": 400
                },
                {
                  "text": "+3% Y/Y",
                  "size": 27,
                  "color": "#666666",
                  "weight": 400
                }
              ]
            },
            {
              "x": 200,
              "top": 777,
              "anchor": "middle",
              "lineGap": 12,
              "lines": [
                {
                  "text": "Franchised",
                  "size": 39,
                  "color": "#000000",
                  "weight": 800
                },
                {
                  "text": "restaurants",
                  "size": 39,
                  "color": "#000000",
                  "weight": 800
                },
                {
                  "text": "85% gross margin",
                  "size": 27,
                  "color": "#666666",
                  "weight": 400
                }
              ]
            }
          ]
        },
        "other_revenue": {
          "blocks": [
            {
              "x": 419,
              "top": 1000,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 38,
                  "color": "#000000",
                  "weight": 400
                },
                {
                  "text": "+25% Y/Y",
                  "size": 27,
                  "color": "#666666",
                  "weight": 400
                }
              ]
            },
            {
              "x": 200,
              "top": 1061,
              "anchor": "middle",
              "lineGap": 12,
              "lines": [
                {
                  "text": "Other revenue",
                  "size": 39,
                  "color": "#000000",
                  "weight": 800
                },
                {
                  "text": "Other restaurants",
                  "size": 27,
                  "color": "#666666",
                  "weight": 400
                }
              ]
            }
          ]
        },
        "revenue": {
          "blocks": [
            {
              "x": 887,
              "top": 511,
              "anchor": "middle",
              "lineGap": 10,
              "lines": [
                {
                  "text": "Revenue",
                  "size": 39,
                  "color": "#000000",
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 38,
                  "color": "#000000",
                  "weight": 400
                },
                {
                  "text": "+1% Y/Y",
                  "size": 27,
                  "color": "#666666",
                  "weight": 400
                }
              ]
            }
          ]
        },
        "gross_profit": {
          "blocks": [
            {
              "x": 1353,
              "top": 379,
              "anchor": "middle",
              "lineGap": 10,
              "lines": [
                {
                  "text": "Gross profit",
                  "size": 39,
                  "color": "#008f51",
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 38,
                  "color": "#008f51",
                  "weight": 400
                },
                {
                  "text": "59% margin",
                  "size": 27,
                  "color": "#666666",
                  "weight": 400
                },
                {
                  "text": "+1pp Y/Y",
                  "size": 27,
                  "color": "#666666",
                  "weight": 400
                }
              ]
            }
          ]
        },
        "restaurant_expenses": {
          "blocks": [
            {
              "x": 1354,
              "top": 1154,
              "anchor": "middle",
              "lineGap": 11,
              "lines": [
                {
                  "text": "Restaurant",
                  "size": 33,
                  "color": "#941100",
                  "weight": 800
                },
                {
                  "text": "expenses",
                  "size": 33,
                  "color": "#941100",
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 32,
                  "color": "#941100",
                  "weight": 400
                }
              ]
            }
          ]
        },
        "operating_profit": {
          "blocks": [
            {
              "x": 1823,
              "top": 268,
              "anchor": "middle",
              "lineGap": 10,
              "lines": [
                {
                  "text": "Operating profit",
                  "size": 39,
                  "color": "#008f51",
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 38,
                  "color": "#008f51",
                  "weight": 400
                },
                {
                  "text": "50% margin",
                  "size": 27,
                  "color": "#666666",
                  "weight": 400
                },
                {
                  "text": "+3pp Y/Y",
                  "size": 27,
                  "color": "#666666",
                  "weight": 400
                }
              ]
            }
          ]
        },
        "operating_expenses": {
          "blocks": [
            {
              "x": 1822,
              "top": 903,
              "anchor": "middle",
              "lineGap": 11,
              "lines": [
                {
                  "text": "Operating",
                  "size": 33,
                  "color": "#941100",
                  "weight": 800
                },
                {
                  "text": "expenses",
                  "size": 33,
                  "color": "#941100",
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 32,
                  "color": "#941100",
                  "weight": 400
                }
              ]
            }
          ]
        },
        "operating_other_income": {
          "blocks": [
            {
              "x": 1627,
              "top": 949,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Other",
                  "size": 31,
                  "color": "#008f51",
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 31,
                  "color": "#008f51",
                  "weight": 400
                }
              ]
            }
          ]
        },
        "net_profit": {
          "blocks": [
            {
              "x": 2444,
              "top": 320,
              "anchor": "middle",
              "lineGap": 10,
              "lines": [
                {
                  "text": "Net profit",
                  "size": 39,
                  "color": "#008f51",
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 38,
                  "color": "#008f51",
                  "weight": 400
                },
                {
                  "text": "35% margin",
                  "size": 27,
                  "color": "#666666",
                  "weight": 400
                },
                {
                  "text": "+3pp Y/Y",
                  "size": 27,
                  "color": "#666666",
                  "weight": 400
                }
              ]
            }
          ]
        },
        "tax": {
          "blocks": [
            {
              "x": 2448,
              "top": 651,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Tax",
                  "size": 31,
                  "color": "#941100",
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 31,
                  "color": "#941100",
                  "weight": 400
                }
              ]
            }
          ]
        },
        "interest": {
          "blocks": [
            {
              "x": 2448,
              "top": 782,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Interest",
                  "size": 31,
                  "color": "#941100",
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 31,
                  "color": "#941100",
                  "weight": 400
                }
              ]
            }
          ]
        },
        "other_sga": {
          "blocks": [
            {
              "x": 2448,
              "top": 983,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Other SG&A",
                  "size": 29,
                  "color": "#941100",
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 31,
                  "color": "#941100",
                  "weight": 400
                }
              ]
            }
          ]
        },
        "depreciation_amortization": {
          "blocks": [
            {
              "x": 2448,
              "top": 1127,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Depreciation &",
                  "size": 31,
                  "color": "#941100",
                  "weight": 800
                },
                {
                  "text": "amortization",
                  "size": 31,
                  "color": "#941100",
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 31,
                  "color": "#941100",
                  "weight": 400
                }
              ]
            }
          ]
        }
      }
    },
    "i18n": {
      "zh": {
        "name": "麦当劳 · 2026 财年第三季度",
        "meta": {
          "title": "麦当劳 2026 财年第三季度利润表",
          "period": "2026 财年第三季度",
          "titleSize": 114
        },
        "nodes": {
          "company_owned_restaurants": {
            "label": [
              "自营餐厅",
              "销售额"
            ],
            "notes": [
              "同比 (3%)",
              "毛利率 16%"
            ]
          },
          "franchised_restaurants": {
            "label": "加盟餐厅",
            "notes": [
              "同比 +3%",
              "毛利率 85%"
            ]
          },
          "other_revenue": {
            "label": "其他收入",
            "notes": [
              "同比 +25%",
              "其他餐厅"
            ]
          },
          "revenue": {
            "label": "收入",
            "notes": [
              "同比 +1%"
            ]
          },
          "gross_profit": {
            "label": "毛利润",
            "notes": [
              "利润率 59%",
              "同比 +1 个百分点"
            ]
          },
          "restaurant_expenses": {
            "label": "餐厅费用"
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 50%",
              "同比 +3 个百分点"
            ]
          },
          "operating_expenses": {
            "label": "运营费用"
          },
          "operating_other_income": {
            "label": "其他"
          },
          "net_profit": {
            "label": "净利润",
            "notes": [
              "利润率 35%",
              "同比 +3 个百分点"
            ]
          },
          "tax": {
            "label": "税费"
          },
          "interest": {
            "label": "利息"
          },
          "other_sga": {
            "label": [
              "其他销售、一般",
              "及行政费用"
            ]
          },
          "depreciation_amortization": {
            "label": "折旧及摊销"
          }
        },
        "annotationsSvg": "<g><rect x=\"150\" y=\"1199\" width=\"272\" height=\"149\" rx=\"30\" fill=\"#000\"/><text x=\"286.0\" y=\"1252\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"29\" font-weight=\"700\">全球</text><text x=\"286.0\" y=\"1290\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"29\" font-weight=\"700\">可比销售额</text><text data-operating-metric=\"global_comparable_sales_growth\" x=\"311.0\" y=\"1323\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"22\" font-weight=\"400\">+1.5%</text><text x=\"256.0\" y=\"1323\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"22\" font-weight=\"400\">同比</text></g><g><rect x=\"434\" y=\"1199\" width=\"275\" height=\"149\" rx=\"30\" fill=\"#000\"/><text x=\"571.5\" y=\"1270\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"29\" font-weight=\"700\">全系统销售额</text><text data-operating-metric=\"systemwide_sales_growth\" x=\"596.5\" y=\"1302\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"22\" font-weight=\"400\">+4%</text><text x=\"541.5\" y=\"1302\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"22\" font-weight=\"400\">同比</text></g>",
        "layout": {
          "labels": {
            "company_owned_restaurants": {
              "blocks": [
                {
                  "x": 419,
                  "top": 358,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 38,
                      "color": "#000000",
                      "weight": 400
                    },
                    {
                      "text": "同比 (3%)",
                      "size": 27,
                      "color": "#666666",
                      "weight": 400
                    }
                  ]
                },
                {
                  "x": 200,
                  "top": 462,
                  "anchor": "middle",
                  "lineGap": 13,
                  "lines": [
                    {
                      "text": "自营餐厅",
                      "size": 39,
                      "color": "#000000",
                      "weight": 800
                    },
                    {
                      "text": "销售额",
                      "size": 39,
                      "color": "#000000",
                      "weight": 800
                    },
                    {
                      "text": "毛利率 16%",
                      "size": 27,
                      "color": "#666666",
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "franchised_restaurants": {
              "blocks": [
                {
                  "x": 419,
                  "top": 633,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 38,
                      "color": "#000000",
                      "weight": 400
                    },
                    {
                      "text": "同比 +3%",
                      "size": 27,
                      "color": "#666666",
                      "weight": 400
                    }
                  ]
                },
                {
                  "x": 200,
                  "top": 777,
                  "anchor": "middle",
                  "lineGap": 12,
                  "lines": [
                    {
                      "text": "加盟餐厅",
                      "size": 39,
                      "color": "#000000",
                      "weight": 800
                    },
                    {
                      "text": "毛利率 85%",
                      "size": 27,
                      "color": "#666666",
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "other_revenue": {
              "blocks": [
                {
                  "x": 419,
                  "top": 1000,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 38,
                      "color": "#000000",
                      "weight": 400
                    },
                    {
                      "text": "同比 +25%",
                      "size": 27,
                      "color": "#666666",
                      "weight": 400
                    }
                  ]
                },
                {
                  "x": 200,
                  "top": 1061,
                  "anchor": "middle",
                  "lineGap": 12,
                  "lines": [
                    {
                      "text": "其他收入",
                      "size": 39,
                      "color": "#000000",
                      "weight": 800
                    },
                    {
                      "text": "其他餐厅",
                      "size": 27,
                      "color": "#666666",
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "revenue": {
              "blocks": [
                {
                  "x": 887,
                  "top": 511,
                  "anchor": "middle",
                  "lineGap": 10,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 39,
                      "color": "#000000",
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 38,
                      "color": "#000000",
                      "weight": 400
                    },
                    {
                      "text": "同比 +1%",
                      "size": 27,
                      "color": "#666666",
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "gross_profit": {
              "blocks": [
                {
                  "x": 1353,
                  "top": 379,
                  "anchor": "middle",
                  "lineGap": 10,
                  "lines": [
                    {
                      "text": "毛利润",
                      "size": 39,
                      "color": "#008f51",
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 38,
                      "color": "#008f51",
                      "weight": 400
                    },
                    {
                      "text": "利润率 59%",
                      "size": 27,
                      "color": "#666666",
                      "weight": 400
                    },
                    {
                      "text": "同比 +1 个百分点",
                      "size": 27,
                      "color": "#666666",
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "restaurant_expenses": {
              "blocks": [
                {
                  "x": 1354,
                  "top": 1154,
                  "anchor": "middle",
                  "lineGap": 11,
                  "lines": [
                    {
                      "text": "餐厅费用",
                      "size": 33,
                      "color": "#941100",
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 32,
                      "color": "#941100",
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "operating_profit": {
              "blocks": [
                {
                  "x": 1823,
                  "top": 268,
                  "anchor": "middle",
                  "lineGap": 10,
                  "lines": [
                    {
                      "text": "营业利润",
                      "size": 39,
                      "color": "#008f51",
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 38,
                      "color": "#008f51",
                      "weight": 400
                    },
                    {
                      "text": "利润率 50%",
                      "size": 27,
                      "color": "#666666",
                      "weight": 400
                    },
                    {
                      "text": "同比 +3 个百分点",
                      "size": 27,
                      "color": "#666666",
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "operating_expenses": {
              "blocks": [
                {
                  "x": 1822,
                  "top": 903,
                  "anchor": "middle",
                  "lineGap": 11,
                  "lines": [
                    {
                      "text": "运营费用",
                      "size": 33,
                      "color": "#941100",
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 32,
                      "color": "#941100",
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "operating_other_income": {
              "blocks": [
                {
                  "x": 1627,
                  "top": 949,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "其他",
                      "size": 31,
                      "color": "#008f51",
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 31,
                      "color": "#008f51",
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "net_profit": {
              "blocks": [
                {
                  "x": 2444,
                  "top": 320,
                  "anchor": "middle",
                  "lineGap": 10,
                  "lines": [
                    {
                      "text": "净利润",
                      "size": 39,
                      "color": "#008f51",
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 38,
                      "color": "#008f51",
                      "weight": 400
                    },
                    {
                      "text": "利润率 35%",
                      "size": 27,
                      "color": "#666666",
                      "weight": 400
                    },
                    {
                      "text": "同比 +3 个百分点",
                      "size": 27,
                      "color": "#666666",
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "tax": {
              "blocks": [
                {
                  "x": 2448,
                  "top": 651,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "税费",
                      "size": 31,
                      "color": "#941100",
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 31,
                      "color": "#941100",
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "interest": {
              "blocks": [
                {
                  "x": 2448,
                  "top": 782,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "利息",
                      "size": 31,
                      "color": "#941100",
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 31,
                      "color": "#941100",
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "other_sga": {
              "blocks": [
                {
                  "x": 2448,
                  "top": 983,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "其他销售、一般",
                      "size": 29,
                      "color": "#941100",
                      "weight": 800
                    },
                    {
                      "text": "及行政费用",
                      "size": 29,
                      "color": "#941100",
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 31,
                      "color": "#941100",
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "depreciation_amortization": {
              "blocks": [
                {
                  "x": 2448,
                  "top": 1127,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "折旧及摊销",
                      "size": 31,
                      "color": "#941100",
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 31,
                      "color": "#941100",
                      "weight": 400
                    }
                  ]
                }
              ]
            }
          }
        }
      }
    },
    "operatingMetrics": [
      {
        "id": "global_comparable_sales_growth",
        "value": "1.5",
        "unit": "%",
        "currency": null,
        "comparison": "eq",
        "literal": "+1.5%"
      },
      {
        "id": "systemwide_sales_growth",
        "value": "4",
        "unit": "%",
        "currency": null,
        "comparison": "eq",
        "literal": "+4%"
      }
    ]
  };
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
