(function () {
  const d = {
  "key": "doordash-q3-fy26",
  "name": "DoorDash · Q3 FY26",
  "company": "DoorDash",
  "meta": {
    "company": "DoorDash",
    "title": "DoorDash Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "",
    "currency": "$",
    "unit": "B",
    "decimals": 3,
    "referenceImage": {
      "src": "input/processed/doordash-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 199.25,
    "titleSize": 125,
    "titleWeight": 800,
    "titleTextLength": 2345,
    "hidePeriodStamp": true
  },
  "render": {
    "background": "#f2f2f2",
    "titleColor": "#155077",
    "subtitleColor": "#666666",
    "noteColor": "#666666",
    "interfaceAudit": {
      "mode": "error"
    },
    "nodeWidth": 72.5,
    "nodeRadius": 0,
    "linkOpacity": 1,
    "labelYOffset": 0,
    "type": {
      "name": 39,
      "value": 39,
      "note": 27.4,
      "lineGap": 8
    },
    "allowRasterAnnotations": true,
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
        "label": "#008f51"
      },
      "cost": {
        "node": "#cc0000",
        "label": "#941100"
      }
    }
  },
  "nodes": [
    {
      "id": "united_states",
      "type": "source",
      "label": "United States",
      "value": 3.619,
      "notes": [
        "+24% Y/Y",
        "78% of revenue"
      ]
    },
    {
      "id": "international",
      "type": "source",
      "label": "International",
      "value": 0.997,
      "notes": [
        "+92% Y/Y",
        "22% of revenue"
      ]
    },
    {
      "id": "revenue",
      "type": "hub",
      "label": "Revenue",
      "value": 4.616,
      "notes": [
        "+34% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "type": "profit",
      "label": "Gross profit",
      "value": 2.445,
      "notes": [
        "53% margin",
        "+2pp Y/Y"
      ]
    },
    {
      "id": "cost_of_revenue",
      "type": "cost",
      "label": "Cost of revenue",
      "value": 2.171
    },
    {
      "id": "operating_profit",
      "type": "profit",
      "label": "Operating profit",
      "value": 0.442,
      "notes": [
        "10% margin",
        "+2pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "type": "cost",
      "label": "Operating expenses",
      "value": 2.003
    },
    {
      "id": "other_income",
      "type": "profit",
      "label": "Other",
      "value": 0.042,
      "valueText": "$42M"
    },
    {
      "id": "net_profit",
      "type": "profit",
      "label": "Net profit",
      "value": 0.465,
      "notes": [
        "10% margin",
        "+3pp Y/Y"
      ]
    },
    {
      "id": "tax",
      "type": "cost",
      "label": "Tax",
      "value": 0.019,
      "valueText": "($19M)"
    },
    {
      "id": "sm",
      "type": "cost",
      "label": "S&M",
      "value": 0.765,
      "notes": [
        "17% of revenue",
        "(0pp) Y/Y"
      ]
    },
    {
      "id": "ga",
      "type": "cost",
      "label": "G&A",
      "value": 0.426,
      "notes": [
        "9% of revenue",
        "(2pp) Y/Y"
      ]
    },
    {
      "id": "rnd",
      "type": "cost",
      "label": "R&D",
      "value": 0.499,
      "notes": [
        "11% of revenue",
        "+1pp Y/Y"
      ]
    },
    {
      "id": "da",
      "type": "cost",
      "label": "D&A",
      "value": 0.312,
      "notes": [
        "7% of revenue",
        "+2pp Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "united_states",
      "target": "revenue",
      "value": 3.619,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 315.6,
      "targetWidth": 315.1,
      "y0": 673.4000000000001,
      "y1": 796.95,
      "linkTint": "#858585"
    },
    {
      "source": "international",
      "target": "revenue",
      "value": 0.997,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 87.2,
      "targetWidth": 87.2,
      "y0": 1108.4,
      "y1": 998.1,
      "linkTint": "#858585"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 2.445,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 212.6,
      "targetWidth": 213.2,
      "y0": 745.7,
      "y1": 611.3,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 2.171,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 189.7,
      "targetWidth": 190,
      "y0": 946.85,
      "y1": 1057.0,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 0.442,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 38.3,
      "targetWidth": 38,
      "y0": 523.85,
      "y1": 440.0,
      "linkTint": "#99cd99"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 2.003,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 174.9,
      "targetWidth": 174.6,
      "y0": 630.45,
      "y1": 723.5999999999999,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 0.423,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 35.9,
      "targetWidth": 37.1,
      "y0": 438.95,
      "y1": 334.75,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 0.019,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 2.1,
      "targetWidth": 2.1,
      "y0": 457.95,
      "y1": 552.6500000000001,
      "linkTint": "#e08585"
    },
    {
      "source": "other_income",
      "target": "net_profit",
      "value": 0.042,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 3.3,
      "targetWidth": 3.3,
      "y0": 418.65,
      "y1": 354.95000000000005,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 0.765,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 66.5,
      "targetWidth": 66.1,
      "y0": 669.55,
      "y1": 707.55,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 0.426,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 44.0,
      "targetWidth": 43,
      "y0": 724.8,
      "y1": 887.5,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 0.499,
      "sourceOrder": 2,
      "targetOrder": 0,
      "sourceWidth": 37.4,
      "targetWidth": 38,
      "y0": 765.5,
      "y1": 1060.0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "da",
      "value": 0.312,
      "sourceOrder": 3,
      "targetOrder": 0,
      "sourceWidth": 26.7,
      "targetWidth": 27.6,
      "y0": 797.55,
      "y1": 1236.3,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "scale": 87.1,
    "nodes": {
      "united_states": {
        "x": 370.8,
        "y": 515.6,
        "width": 72.5,
        "height": 315.6
      },
      "international": {
        "x": 370.8,
        "y": 1064.8,
        "width": 72.5,
        "height": 87.2
      },
      "revenue": {
        "x": 838,
        "y": 639.4,
        "width": 72.5,
        "height": 402.3
      },
      "gross_profit": {
        "x": 1305,
        "y": 504.7,
        "width": 72.5,
        "height": 213.2
      },
      "cost_of_revenue": {
        "x": 1305,
        "y": 962,
        "width": 72.5,
        "height": 190
      },
      "operating_profit": {
        "x": 1772,
        "y": 421,
        "width": 72.5,
        "height": 38
      },
      "operating_expenses": {
        "x": 1772,
        "y": 636.3,
        "width": 72.5,
        "height": 174.6
      },
      "other_income": {
        "x": 2122.5,
        "y": 417,
        "width": 72.5,
        "height": 3.3
      },
      "net_profit": {
        "x": 2239,
        "y": 316.2,
        "width": 72.5,
        "height": 40.4
      },
      "tax": {
        "x": 2239,
        "y": 551.6,
        "width": 72.5,
        "height": 2.1
      },
      "sm": {
        "x": 2239,
        "y": 674.5,
        "width": 72.5,
        "height": 66.1
      },
      "ga": {
        "x": 2239,
        "y": 866,
        "width": 72.5,
        "height": 43
      },
      "rnd": {
        "x": 2239,
        "y": 1041,
        "width": 72.5,
        "height": 38
      },
      "da": {
        "x": 2239,
        "y": 1222.5,
        "width": 72.5,
        "height": 27.6
      }
    },
    "labels": {
      "united_states": {
        "blocks": [
          {
            "x": 408,
            "top": 415,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$3.6B",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+24% Y/Y",
                "size": 27.4,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 210,
            "top": 616,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "United",
                "size": 39,
                "weight": 800
              },
              {
                "text": "States",
                "size": 39,
                "weight": 800
              },
              {
                "text": "78% of revenue",
                "size": 27.4,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "international": {
        "blocks": [
          {
            "x": 410,
            "top": 964,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$1.0B",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+92% Y/Y",
                "size": 27.4,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 208,
            "top": 1064,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "International",
                "size": 39,
                "weight": 800
              },
              {
                "text": "22% of revenue",
                "size": 27.4,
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
            "x": 875,
            "top": 489,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Revenue",
                "size": 39,
                "weight": 800
              },
              {
                "text": "$4.6B",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+34% Y/Y",
                "size": 27.4,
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
            "x": 1340,
            "top": 315,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Gross profit",
                "size": 39,
                "weight": 800
              },
              {
                "text": "$2.4B",
                "size": 39,
                "weight": 400
              },
              {
                "text": "53% margin",
                "size": 27.4,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+2pp Y/Y",
                "size": 27.4,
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
            "x": 1340,
            "top": 1169,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Cost of",
                "size": 34,
                "weight": 800
              },
              {
                "text": "revenue",
                "size": 34,
                "weight": 800
              },
              {
                "text": "($2.2B)",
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
            "x": 1809,
            "top": 232,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating profit",
                "size": 39,
                "weight": 800
              },
              {
                "text": "$0.4B",
                "size": 39,
                "weight": 400
              },
              {
                "text": "10% margin",
                "size": 27.4,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+2pp Y/Y",
                "size": 27.4,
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
            "x": 1809,
            "top": 828,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating",
                "size": 39,
                "weight": 800
              },
              {
                "text": "expenses",
                "size": 39,
                "weight": 800
              },
              {
                "text": "($2.0B)",
                "size": 39,
                "weight": 400
              }
            ]
          }
        ]
      },
      "other_income": {
        "blocks": [
          {
            "x": 2160,
            "top": 430,
            "anchor": "middle",
            "lineGap": 8,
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
      "net_profit": {
        "blocks": [
          {
            "x": 2457,
            "top": 267,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Net profit",
                "size": 39,
                "weight": 800
              },
              {
                "text": "$0.5B",
                "size": 39,
                "weight": 400
              },
              {
                "text": "10% margin",
                "size": 27.4,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+3pp Y/Y",
                "size": 27.4,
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
            "x": 2457,
            "top": 519,
            "anchor": "middle",
            "lineGap": 8,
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
      "sm": {
        "blocks": [
          {
            "x": 2460,
            "top": 686,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "S&M ($0.8B)",
                "size": 30.5,
                "weight": 700
              },
              {
                "text": "17% of revenue",
                "size": 27.4,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(0pp) Y/Y",
                "size": 27.4,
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
            "x": 2460,
            "top": 869,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "G&A ($0.4B)",
                "size": 30.5,
                "weight": 700
              },
              {
                "text": "9% of revenue",
                "size": 27.4,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(2pp) Y/Y",
                "size": 27.4,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "rnd": {
        "blocks": [
          {
            "x": 2460,
            "top": 1048,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "R&D ($0.5B)",
                "size": 30.5,
                "weight": 700
              },
              {
                "text": "11% of revenue",
                "size": 27.4,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+1pp Y/Y",
                "size": 27.4,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "da": {
        "blocks": [
          {
            "x": 2460,
            "top": 1216,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "D&A ($0.3B)",
                "size": 30.5,
                "weight": 700
              },
              {
                "text": "7% of revenue",
                "size": 27.4,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+2pp Y/Y",
                "size": 27.4,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      }
    }
  },
  "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\"><rect x=\"105\" y=\"1182\" width=\"381\" height=\"149\" rx=\"30\" fill=\"#000000\"/><text x=\"295.5\" y=\"1235\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">Marketplace GOV</text><text data-operating-metric=\"marketplace_gov\" x=\"295.5\" y=\"1274\" text-anchor=\"middle\" font-size=\"27\" fill=\"#ffffff\">$33.9B</text><text x=\"295.5\" y=\"1307\" text-anchor=\"middle\" font-size=\"22\" fill=\"#ffffff\">+36% Y/Y</text><rect x=\"495\" y=\"1182\" width=\"160\" height=\"149\" rx=\"30\" fill=\"#000000\"/><text x=\"575.0\" y=\"1235\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">Orders</text><text data-operating-metric=\"orders\" x=\"575.0\" y=\"1274\" text-anchor=\"middle\" font-size=\"27\" fill=\"#ffffff\">993M</text><text x=\"575.0\" y=\"1307\" text-anchor=\"middle\" font-size=\"22\" fill=\"#ffffff\">+28% Y/Y</text><text x=\"118\" y=\"1365\" font-size=\"27\" fill=\"#666666\">GOV = Gross Order Volume</text></g>",
  "rasterAnnotations": [
    {
      "id": "doordash-mark",
      "src": "data/assets/raster-annotations/doordash/q2-fy26-mark.png",
      "x": 742,
      "y": 321,
      "width": 252,
      "height": 142,
      "clearance": true
    },
    {
      "id": "doordash-wordmark",
      "src": "data/assets/raster-annotations/doordash/q2-fy26-wordmark.png",
      "x": 82,
      "y": 540,
      "width": 261,
      "height": 39,
      "clearance": true
    },
    {
      "id": "wolt-deliveroo",
      "src": "data/assets/raster-annotations/doordash/q2-fy26-international.png",
      "x": 63,
      "y": 917,
      "width": 269,
      "height": 133,
      "clearance": true
    }
  ],
  "operatingMetrics": [
    {
      "id": "marketplace_gov",
      "value": "33.9",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$33.9B"
    },
    {
      "id": "orders",
      "value": "993000000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "993M"
    }
  ],
  "i18n": {
    "zh": {
      "name": "DoorDash · 2026 财年第三季度",
      "meta": {
        "title": "DoorDash 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "titleTextLength": 1850
      },
      "nodes": {
        "united_states": {
          "label": "美国市场",
          "notes": [
            "同比 +24%",
            "占收入 78%"
          ]
        },
        "international": {
          "label": "国际市场",
          "notes": [
            "同比 +92%",
            "占收入 22%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +34%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 53%",
            "同比 +2 个百分点"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本",
          "notes": []
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 10%",
            "同比 +2 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "other_income": {
          "label": "其他收益",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 10%",
            "同比 +3 个百分点"
          ]
        },
        "tax": {
          "label": "税费",
          "notes": []
        },
        "sm": {
          "label": "销售与市场",
          "notes": [
            "占收入 17%",
            "同比 (0 个百分点)"
          ]
        },
        "ga": {
          "label": "一般及行政",
          "notes": [
            "占收入 9%",
            "同比 (2 个百分点)"
          ]
        },
        "rnd": {
          "label": "研发",
          "notes": [
            "占收入 11%",
            "同比 +1 个百分点"
          ]
        },
        "da": {
          "label": "折旧与摊销",
          "notes": [
            "占收入 7%",
            "同比 +2 个百分点"
          ]
        }
      },
      "layout": {
        "labels": {
          "united_states": {
            "blocks": [
              {
                "x": 408,
                "top": 415,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$3.6B",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +24%",
                    "size": 27.4,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 210,
                "top": 616,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "美国",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "市场",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "占收入 78%",
                    "size": 27.4,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "international": {
            "blocks": [
              {
                "x": 410,
                "top": 964,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$1.0B",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +92%",
                    "size": 27.4,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 208,
                "top": 1064,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "国际市场",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "占收入 22%",
                    "size": 27.4,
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
                "x": 875,
                "top": 489,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "收入",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "$4.6B",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +34%",
                    "size": 27.4,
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
                "x": 1340,
                "top": 315,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "$2.4B",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 53%",
                    "size": 27.4,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +2 个百分点",
                    "size": 27.4,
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
                "x": 1340,
                "top": 1169,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "收入",
                    "size": 34,
                    "weight": 800
                  },
                  {
                    "text": "成本",
                    "size": 34,
                    "weight": 800
                  },
                  {
                    "text": "($2.2B)",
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
                "x": 1809,
                "top": 232,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "$0.4B",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 10%",
                    "size": 27.4,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +2 个百分点",
                    "size": 27.4,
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
                "x": 1809,
                "top": 828,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "费用",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "($2.0B)",
                    "size": 39,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "other_income": {
            "blocks": [
              {
                "x": 2160,
                "top": 430,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "其他收益",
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
          "net_profit": {
            "blocks": [
              {
                "x": 2457,
                "top": 267,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "$0.5B",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 10%",
                    "size": 27.4,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +3 个百分点",
                    "size": 27.4,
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
                "x": 2457,
                "top": 519,
                "anchor": "middle",
                "lineGap": 8,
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
          "sm": {
            "blocks": [
              {
                "x": 2460,
                "top": 686,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "销售与市场 ($0.8B)",
                    "size": 30,
                    "weight": 700
                  },
                  {
                    "text": "占收入 17%",
                    "size": 27.4,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (0 个百分点)",
                    "size": 27.4,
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
                "x": 2460,
                "top": 869,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "一般及行政 ($0.4B)",
                    "size": 30,
                    "weight": 700
                  },
                  {
                    "text": "占收入 9%",
                    "size": 27.4,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (2 个百分点)",
                    "size": 27.4,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "rnd": {
            "blocks": [
              {
                "x": 2460,
                "top": 1048,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "研发 ($0.5B)",
                    "size": 30,
                    "weight": 700
                  },
                  {
                    "text": "占收入 11%",
                    "size": 27.4,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +1 个百分点",
                    "size": 27.4,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "da": {
            "blocks": [
              {
                "x": 2460,
                "top": 1216,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "折旧与摊销 ($0.3B)",
                    "size": 30,
                    "weight": 700
                  },
                  {
                    "text": "占收入 7%",
                    "size": 27.4,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +2 个百分点",
                    "size": 27.4,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          }
        }
      },
      "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\"><rect x=\"105\" y=\"1182\" width=\"381\" height=\"149\" rx=\"30\" fill=\"#000000\"/><text x=\"295.5\" y=\"1235\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">平台 GOV</text><text data-operating-metric=\"marketplace_gov\" x=\"295.5\" y=\"1274\" text-anchor=\"middle\" font-size=\"27\" fill=\"#ffffff\">$33.9B</text><text x=\"295.5\" y=\"1307\" text-anchor=\"middle\" font-size=\"22\" fill=\"#ffffff\">同比 +36%</text><rect x=\"495\" y=\"1182\" width=\"160\" height=\"149\" rx=\"30\" fill=\"#000000\"/><text x=\"575.0\" y=\"1235\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">订单</text><text data-operating-metric=\"orders\" x=\"575.0\" y=\"1274\" text-anchor=\"middle\" font-size=\"27\" fill=\"#ffffff\">993M</text><text x=\"575.0\" y=\"1307\" text-anchor=\"middle\" font-size=\"22\" fill=\"#ffffff\">同比 +28%</text><text x=\"118\" y=\"1365\" font-size=\"27\" fill=\"#666666\">GOV = 总订单金额</text></g>"
    }
  }
};
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
