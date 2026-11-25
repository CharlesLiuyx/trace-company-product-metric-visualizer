/* Source-measured Nutanix Q1 FY27. */
(() => {
const d = {
  "key": "nutanix-q1-fy27",
  "name": "Nutanix · Q1 FY27",
  "company": "Nutanix",
  "meta": {
    "company": "Nutanix",
    "title": "Nutanix Q1 FY27 Income Statement",
    "period": "Q1 FY27",
    "periodNote": "Ending Oct. 2026",
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/nutanix-q1-fy27.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334,
    "titleY": 199,
    "titleSize": 128,
    "titleWeight": 800,
    "titleTextLength": 2227,
    "hidePeriodStamp": true
  },
  "render": {
    "background": "#f2f2f2",
    "nodeRadius": 0,
    "interfaceAudit": {
      "mode": "error"
    },
    "titleColor": "#155077",
    "noteColor": "#666666",
    "linkOpacity": 1,
    "allowRasterAnnotations": true,
    "palette": {
      "source": {
        "node": "#4b00aa",
        "label": "#4b00aa"
      },
      "hub": {
        "node": "#4b00aa",
        "label": "#4b00aa"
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
  "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\"><g data-annotation=\"arr\" text-anchor=\"middle\" fill=\"#fff\"><rect data-annotation-clearance=\"true\" x=\"194\" y=\"1169\" width=\"164\" height=\"164\" rx=\"34\" fill=\"#4b00aa\"/><text x=\"276\" y=\"1223\" font-size=\"30\" font-weight=\"800\">ARR</text><text data-operating-metric=\"arr\" x=\"276\" y=\"1264\" font-size=\"30\">$2.54B</text><text x=\"276\" y=\"1304\" font-size=\"27\">+16% Y/Y</text></g><text x=\"87\" y=\"1365\" font-size=\"28\" fill=\"#666666\">ARR = Annual Recurring Revenue</text><g data-annotation=\"period\" text-anchor=\"middle\"><text x=\"1797\" y=\"1243\" font-size=\"40\" font-weight=\"800\" fill=\"#5e5e5e\">Q1 FY27</text><text x=\"1797\" y=\"1285\" font-size=\"28\" fill=\"#666666\">Ending Oct. 2026</text></g></g>",
  "rasterAnnotations": [
    {
      "key": "nutanix-company-logo",
      "href": "data/assets/raster-annotations/nutanix/q4-company-logo.png",
      "x": 575,
      "y": 290,
      "width": 580,
      "height": 90,
      "clearance": true
    }
  ],
  "operatingMetrics": [
    {
      "id": "arr",
      "value": "2.54",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$2.54B"
    }
  ],
  "nodes": [
    {
      "id": "subscription",
      "label": "Subscription",
      "value": 735,
      "valueText": "$735M",
      "type": "source",
      "notes": [
        "+15% Y/Y"
      ]
    },
    {
      "id": "professional_services",
      "label": "Professional services & Other",
      "value": 37,
      "valueText": "$37M",
      "type": "source",
      "notes": [
        "+13% Y/Y"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 772,
      "valueText": "$772M",
      "type": "hub",
      "notes": [
        "+15% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 676,
      "valueText": "$676M",
      "type": "profit",
      "notes": [
        "88% margin",
        "+1pp Y/Y"
      ]
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 96,
      "valueText": "($96M)",
      "type": "cost",
      "notes": []
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 143,
      "valueText": "$143M",
      "type": "profit",
      "notes": [
        "18% margin",
        "+11pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 533,
      "valueText": "($533M)",
      "type": "cost",
      "notes": []
    },
    {
      "id": "interest",
      "label": "Interest",
      "value": 19,
      "valueText": "$19M",
      "type": "profit",
      "notes": []
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 144,
      "valueText": "$144M",
      "type": "profit",
      "notes": [
        "19% margin",
        "+9pp Y/Y"
      ]
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 18,
      "valueText": "($18M)",
      "type": "cost",
      "notes": []
    },
    {
      "id": "sm",
      "label": "S&M",
      "value": 278,
      "valueText": "($278M)",
      "type": "cost",
      "notes": [
        "36% of revenue",
        "(7pp) Y/Y"
      ]
    },
    {
      "id": "rnd",
      "label": "R&D",
      "value": 180,
      "valueText": "($180M)",
      "type": "cost",
      "notes": [
        "23% of revenue",
        "(5pp) Y/Y"
      ]
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 76,
      "valueText": "($76M)",
      "type": "cost",
      "notes": [
        "10% of revenue",
        "+1pp Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "subscription",
      "target": "revenue",
      "value": 735,
      "sourceWidth": 330,
      "targetWidth": 330,
      "y0": 699.0,
      "y1": 809.0,
      "linkTint": "#a685d2",
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "professional_services",
      "target": "revenue",
      "value": 37,
      "sourceWidth": 16.5,
      "targetWidth": 17,
      "y0": 1072.75,
      "y1": 982.5,
      "linkTint": "#a685d2",
      "sourceOrder": 0,
      "targetOrder": 1
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 676,
      "sourceWidth": 304,
      "targetWidth": 304.5,
      "y0": 796.0,
      "y1": 687.75,
      "linkTint": "#99cd99",
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 96,
      "sourceWidth": 43,
      "targetWidth": 44,
      "y0": 969.5,
      "y1": 1064.0,
      "linkTint": "#e08585",
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 143,
      "sourceWidth": 64.5,
      "targetWidth": 64,
      "y0": 567.75,
      "y1": 480.0,
      "linkTint": "#99cd99",
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 533,
      "sourceWidth": 240,
      "targetWidth": 240,
      "y0": 720.0,
      "y1": 809.0,
      "linkTint": "#e08585",
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 125,
      "sourceWidth": 56,
      "targetWidth": 56,
      "y0": 476.0,
      "y1": 374.0,
      "linkTint": "#99cd99",
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 18,
      "sourceWidth": 8,
      "targetWidth": 8,
      "y0": 508.0,
      "y1": 642.0,
      "linkTint": "#e08585",
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "interest",
      "target": "net_profit",
      "value": 19,
      "sourceWidth": 9,
      "targetWidth": 9,
      "y0": 476.5,
      "y1": 406.5,
      "linkTint": "#99cd99",
      "sourceOrder": 0,
      "targetOrder": 1
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 278,
      "sourceWidth": 125,
      "targetWidth": 125,
      "y0": 751.5,
      "y1": 822.5,
      "linkTint": "#e08585",
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 180,
      "sourceWidth": 81,
      "targetWidth": 81,
      "y0": 854.5,
      "y1": 1065.5,
      "linkTint": "#e08585",
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 76,
      "sourceWidth": 34,
      "targetWidth": 34,
      "y0": 912.0,
      "y1": 1250.0,
      "linkTint": "#e08585",
      "sourceOrder": 2,
      "targetOrder": 0
    }
  ],
  "layout": {
    "scale": 0.449,
    "nodes": {
      "subscription": {
        "x": 361,
        "y": 534,
        "width": 73,
        "height": 330
      },
      "professional_services": {
        "x": 361,
        "y": 1064.5,
        "width": 73,
        "height": 16.5
      },
      "revenue": {
        "x": 828,
        "y": 644,
        "width": 73,
        "height": 347
      },
      "gross_profit": {
        "x": 1295,
        "y": 535.5,
        "width": 73,
        "height": 304.5
      },
      "cost_of_revenue": {
        "x": 1295,
        "y": 1042,
        "width": 73,
        "height": 44
      },
      "operating_profit": {
        "x": 1763,
        "y": 448,
        "width": 72,
        "height": 64
      },
      "operating_expenses": {
        "x": 1763,
        "y": 689,
        "width": 72,
        "height": 240
      },
      "interest": {
        "x": 2088,
        "y": 472,
        "width": 72,
        "height": 9
      },
      "net_profit": {
        "x": 2229,
        "y": 346,
        "width": 73,
        "height": 65
      },
      "tax": {
        "x": 2229,
        "y": 638,
        "width": 73,
        "height": 8
      },
      "sm": {
        "x": 2229,
        "y": 760,
        "width": 73,
        "height": 125
      },
      "rnd": {
        "x": 2229,
        "y": 1025,
        "width": 73,
        "height": 81
      },
      "ga": {
        "x": 2229,
        "y": 1233,
        "width": 73,
        "height": 34
      }
    },
    "labels": {
      "subscription": {
        "blocks": [
          {
            "x": 183,
            "top": 674.5,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Subscription",
                "size": 40,
                "weight": 800,
                "color": "#4b00aa"
              }
            ],
            "semanticRole": "name"
          },
          {
            "x": 405,
            "top": 437,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#4b00aa"
              },
              {
                "text": "+15% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "semanticRole": "amount"
          }
        ]
      },
      "professional_services": {
        "blocks": [
          {
            "x": 183,
            "top": 1000.25,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Professional",
                "size": 40,
                "weight": 800,
                "color": "#4b00aa"
              },
              {
                "text": "services &",
                "size": 40,
                "weight": 800,
                "color": "#4b00aa"
              },
              {
                "text": "Other",
                "size": 40,
                "weight": 800,
                "color": "#4b00aa"
              }
            ],
            "semanticRole": "name"
          },
          {
            "x": 403,
            "top": 968,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#4b00aa"
              },
              {
                "text": "+13% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "semanticRole": "amount"
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 865,
            "top": 494,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800,
                "color": "#4b00aa"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#4b00aa"
              },
              {
                "text": "+15% Y/Y",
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
            "x": 1332,
            "top": 348,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Gross profit",
                "size": 40,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#008f51"
              },
              {
                "text": "88% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+1pp Y/Y",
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
            "x": 1331,
            "top": 1100,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Cost of",
                "size": 35,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "revenue",
                "size": 35,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 33,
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
            "x": 1796,
            "top": 208,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating",
                "size": 40,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "profit",
                "size": 40,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#008f51"
              },
              {
                "text": "18% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+11pp Y/Y",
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
            "x": 1792,
            "top": 945,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating",
                "size": 40,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "expenses",
                "size": 40,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "interest": {
        "blocks": [
          {
            "x": 2123,
            "top": 498,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Interest",
                "size": 31,
                "weight": 800,
                "color": "#008e00"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#008e00"
              }
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2426,
            "top": 329,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Net profit",
                "size": 40,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#008f51"
              },
              {
                "text": "19% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+9pp Y/Y",
                "size": 28,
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
            "x": 2426,
            "top": 608,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Tax",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "sm": {
        "blocks": [
          {
            "x": 2426,
            "top": 764,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "S&M",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "36% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(7pp) Y/Y",
                "size": 28,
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
            "x": 2426,
            "top": 988,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "R&D",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "23% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(5pp) Y/Y",
                "size": 28,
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
            "x": 2426,
            "top": 1212,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "G&A",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "10% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+1pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      }
    }
  },
  "i18n": {
    "zh": {
      "name": "Nutanix · 2027 财年第一季度",
      "meta": {
        "title": "Nutanix 2027 财年第一季度利润表",
        "period": "2027 财年第一季度",
        "periodNote": "截至 2026 年 10 月",
        "titleTextLength": 2200
      },
      "layout": {
        "labels": {
          "subscription": {
            "blocks": [
              {
                "x": 183,
                "top": 674.5,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "订阅",
                    "size": 40,
                    "weight": 800,
                    "color": "#4b00aa"
                  }
                ],
                "semanticRole": "name"
              },
              {
                "x": 405,
                "top": 437,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#4b00aa"
                  },
                  {
                    "text": "同比 +15%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "semanticRole": "amount"
              }
            ]
          },
          "professional_services": {
            "blocks": [
              {
                "x": 183,
                "top": 1024.25,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "专业服务",
                    "size": 40,
                    "weight": 800,
                    "color": "#4b00aa"
                  },
                  {
                    "text": "及其他",
                    "size": 40,
                    "weight": 800,
                    "color": "#4b00aa"
                  }
                ],
                "semanticRole": "name"
              },
              {
                "x": 403,
                "top": 968,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#4b00aa"
                  },
                  {
                    "text": "同比 +13%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "semanticRole": "amount"
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 865,
                "top": 494,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#4b00aa"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#4b00aa"
                  },
                  {
                    "text": "同比 +15%",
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
                "x": 1332,
                "top": 348,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 40,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#008f51"
                  },
                  {
                    "text": "毛利率 88%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +1 个百分点",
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
                "x": 1331,
                "top": 1100,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "收入",
                    "size": 35,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "成本",
                    "size": 35,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 33,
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
                "x": 1796,
                "top": 208,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 40,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#008f51"
                  },
                  {
                    "text": "营业利润率 18%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +11 个百分点",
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
                "x": 1792,
                "top": 945,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业费用",
                    "size": 40,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "interest": {
            "blocks": [
              {
                "x": 2123,
                "top": 498,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "利息",
                    "size": 31,
                    "weight": 800,
                    "color": "#008e00"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#008e00"
                  }
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2426,
                "top": 329,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 40,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#008f51"
                  },
                  {
                    "text": "净利率 19%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +9 个百分点",
                    "size": 28,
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
                "x": 2426,
                "top": 608,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "所得税",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "sm": {
            "blocks": [
              {
                "x": 2426,
                "top": 764,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "销售与营销",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 36%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (7 个百分点)",
                    "size": 28,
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
                "x": 2426,
                "top": 988,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "研发",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 23%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (5 个百分点)",
                    "size": 28,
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
                "x": 2426,
                "top": 1212,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "一般及行政",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 10%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +1 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          }
        }
      },
      "nodes": {
        "subscription": {
          "label": "订阅",
          "notes": [
            "同比 +15%"
          ]
        },
        "professional_services": {
          "label": "专业服务及其他",
          "notes": [
            "同比 +13%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +15%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "毛利率 88%",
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
            "营业利润率 18%",
            "同比 +11 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "interest": {
          "label": "利息",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "净利率 19%",
            "同比 +9 个百分点"
          ]
        },
        "tax": {
          "label": "所得税",
          "notes": []
        },
        "sm": {
          "label": "销售与营销",
          "notes": [
            "占收入 36%",
            "同比 (7 个百分点)"
          ]
        },
        "rnd": {
          "label": "研发",
          "notes": [
            "占收入 23%",
            "同比 (5 个百分点)"
          ]
        },
        "ga": {
          "label": "一般及行政",
          "notes": [
            "占收入 10%",
            "同比 +1 个百分点"
          ]
        }
      },
      "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\"><g data-annotation=\"arr\" text-anchor=\"middle\" fill=\"#fff\"><rect data-annotation-clearance=\"true\" x=\"194\" y=\"1169\" width=\"164\" height=\"164\" rx=\"34\" fill=\"#4b00aa\"/><text x=\"276\" y=\"1223\" font-size=\"30\" font-weight=\"800\">ARR</text><text data-operating-metric=\"arr\" x=\"276\" y=\"1264\" font-size=\"30\">$2.54B</text><text x=\"276\" y=\"1304\" font-size=\"27\">同比 +16%</text></g><text x=\"87\" y=\"1365\" font-size=\"28\" fill=\"#666666\">ARR = 年度经常性收入</text><g data-annotation=\"period\" text-anchor=\"middle\"><text x=\"1797\" y=\"1243\" font-size=\"40\" font-weight=\"800\" fill=\"#5e5e5e\">2027 财年第一季度</text><text x=\"1797\" y=\"1285\" font-size=\"28\" fill=\"#666666\">截至 2026 年 10 月</text></g></g>"
    }
  }
};
window.DATASETS = window.DATASETS || [];
window.DATASETS.push(d);
})();
