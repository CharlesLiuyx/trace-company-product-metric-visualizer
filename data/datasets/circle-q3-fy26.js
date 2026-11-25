(function () {
window.DATASETS = window.DATASETS || [];
const d = {
  "key": "circle-q3-fy26",
  "name": "Circle · Q3 FY26",
  "company": "Circle",
  "meta": {
    "company": "Circle",
    "title": "Circle Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "hidePeriodStamp": true,
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/circle-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334.5,
    "titleY": 199.7,
    "titleSize": 124,
    "titleWeight": 800,
    "titleTextLength": 2066
  },
  "nodes": [
    {
      "id": "reserve_income",
      "label": "Reserve income",
      "value": 658,
      "valueText": "$658M",
      "type": "source",
      "col": 0,
      "order": 0,
      "color": "#3c3752",
      "labelColor": "#3b3651",
      "notes": [
        "(8%) Y/Y"
      ]
    },
    {
      "id": "other_revenue",
      "label": "Other revenue",
      "value": 207,
      "valueText": "$207M",
      "type": "source",
      "col": 0,
      "order": 1,
      "color": "#3c3752",
      "labelColor": "#3b3651",
      "notes": [
        "+627% Y/Y"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 865,
      "valueText": "$865M",
      "type": "hub",
      "col": 1,
      "order": 2,
      "color": "#3c3752",
      "labelColor": "#3d3654",
      "notes": [
        "+17% Y/Y"
      ]
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 208,
      "valueText": "$208M",
      "type": "profit",
      "col": 2,
      "order": 3,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "12% margin",
        "+6pp Y/Y"
      ]
    },
    {
      "id": "distribution_costs",
      "label": "Distribution and transaction costs",
      "value": 412,
      "valueText": "($412M)",
      "type": "cost",
      "col": 2,
      "order": 4,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 245,
      "valueText": "($245M)",
      "type": "cost",
      "col": 2,
      "order": 5,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "other",
      "label": "Other",
      "value": 20,
      "valueText": "$20M",
      "type": "profit",
      "col": 3,
      "order": 6,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": []
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 226,
      "valueText": "$226M",
      "type": "profit",
      "col": 4,
      "order": 7,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "13% margin",
        "(3pp) Y/Y"
      ]
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 2,
      "valueText": "($2M)",
      "type": "cost",
      "col": 4,
      "order": 8,
      "color": "#de7979",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "compensation",
      "label": "Compensation",
      "value": 124,
      "valueText": "($124M)",
      "type": "cost",
      "col": 4,
      "order": 9,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "ga",
      "label": "General & admin",
      "value": 60,
      "valueText": "($60M)",
      "type": "cost",
      "col": 4,
      "order": 10,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "da",
      "label": "Depreciation & amortization",
      "value": 34,
      "valueText": "($34M)",
      "type": "cost",
      "col": 4,
      "order": 11,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "it_infrastructure",
      "label": "IT Infrastructure",
      "value": 18,
      "valueText": "($18M)",
      "type": "cost",
      "col": 4,
      "order": 12,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "marketing_other",
      "label": "Marketing & other",
      "value": 9,
      "valueText": "($9M)",
      "type": "cost",
      "col": 4,
      "order": 13,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    }
  ],
  "links": [
    {
      "source": "reserve_income",
      "target": "revenue",
      "value": 658,
      "sourceWidth": 285,
      "targetWidth": 285.0,
      "y0": 604.5,
      "y1": 752.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#a09daa"
    },
    {
      "source": "other_revenue",
      "target": "revenue",
      "value": 207,
      "sourceWidth": 89,
      "targetWidth": 89.5,
      "y0": 1074.5,
      "y1": 939.25,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#a09daa"
    },
    {
      "source": "revenue",
      "target": "operating_profit",
      "value": 208,
      "sourceWidth": 89.5,
      "targetWidth": 90.5,
      "y0": 654.25,
      "y1": 509.75,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "distribution_costs",
      "value": 412,
      "sourceWidth": 179,
      "targetWidth": 178,
      "y0": 788.5,
      "y1": 903.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "revenue",
      "target": "operating_expenses",
      "value": 245,
      "sourceWidth": 106,
      "targetWidth": 105.5,
      "y0": 931.0,
      "y1": 1164.75,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 206,
      "sourceWidth": 89.2,
      "targetWidth": 89.2,
      "y0": 509.1,
      "y1": 408.1,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 2,
      "sourceWidth": 1.3,
      "targetWidth": 1.4,
      "y0": 554.35,
      "y1": 685.7,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "other",
      "target": "net_profit",
      "value": 20,
      "sourceWidth": 9.0,
      "targetWidth": 8.3,
      "y0": 533.0,
      "y1": 456.85,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#99cd99",
      "curve": {
        "c1x": 2159,
        "c2x": 2166
      }
    },
    {
      "source": "operating_expenses",
      "target": "compensation",
      "value": 124,
      "sourceWidth": 54,
      "targetWidth": 54.0,
      "y0": 1139.0,
      "y1": 849.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 60,
      "sourceWidth": 25,
      "targetWidth": 26.0,
      "y0": 1178.5,
      "y1": 990.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "da",
      "value": 34,
      "sourceWidth": 14.5,
      "targetWidth": 15.0,
      "y0": 1198.25,
      "y1": 1120.0,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "it_infrastructure",
      "value": 18,
      "sourceWidth": 8.0,
      "targetWidth": 7.0,
      "y0": 1209.5,
      "y1": 1236.0,
      "sourceOrder": 3,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "marketing_other",
      "value": 9,
      "sourceWidth": 4.0,
      "targetWidth": 4.0,
      "y0": 1215.5,
      "y1": 1348.5,
      "sourceOrder": 4,
      "targetOrder": 0,
      "linkTint": "#e08585"
    }
  ],
  "operatingMetrics": [
    {
      "id": "usdc_circulation",
      "value": "73.3",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$73.3B"
    }
  ],
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "nodeRadius": 0,
    "titleColor": "#155077",
    "noteColor": "#666666",
    "interfaceAudit": {
      "mode": "error"
    },
    "linkOpacity": 1,
    "linkTint": {
      "source": "#a09daa",
      "hub": "#a09daa",
      "profit": "#99cd99",
      "cost": "#e08585"
    },
    "allowRasterAnnotations": true
  },
  "layout": {
    "nodes": {
      "reserve_income": {
        "x": 338,
        "y": 462,
        "width": 72,
        "height": 285
      },
      "other_revenue": {
        "x": 338,
        "y": 1030,
        "width": 72,
        "height": 89
      },
      "revenue": {
        "x": 960,
        "y": 609.5,
        "width": 73.5,
        "height": 374.5
      },
      "operating_profit": {
        "x": 1583.5,
        "y": 464.5,
        "width": 73,
        "height": 90.5
      },
      "distribution_costs": {
        "x": 1583.5,
        "y": 814,
        "width": 73,
        "height": 178
      },
      "operating_expenses": {
        "x": 1583.5,
        "y": 1112,
        "width": 73,
        "height": 105.5
      },
      "other": {
        "x": 2041,
        "y": 528.5,
        "width": 73,
        "height": 9
      },
      "net_profit": {
        "x": 2206.5,
        "y": 363.5,
        "width": 72.5,
        "height": 97.5
      },
      "tax": {
        "x": 2206.5,
        "y": 685,
        "width": 72.5,
        "height": 1.4
      },
      "compensation": {
        "x": 2206.5,
        "y": 822.5,
        "width": 72.5,
        "height": 54
      },
      "ga": {
        "x": 2206.5,
        "y": 977.5,
        "width": 72.5,
        "height": 26
      },
      "da": {
        "x": 2206.5,
        "y": 1112.5,
        "width": 72.5,
        "height": 15
      },
      "it_infrastructure": {
        "x": 2206.5,
        "y": 1232.5,
        "width": 72.5,
        "height": 7
      },
      "marketing_other": {
        "x": 2206.5,
        "y": 1346.5,
        "width": 72.5,
        "height": 4
      }
    },
    "labels": {
      "reserve_income": {
        "blocks": [
          {
            "x": 373,
            "top": 362,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#3b3651"
              },
              {
                "text": "(8%) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 198,
            "top": 554,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Reserve",
                "size": 40,
                "weight": 800,
                "color": "#3b3651"
              },
              {
                "text": "income",
                "size": 40,
                "weight": 800,
                "color": "#3b3651"
              }
            ]
          }
        ]
      },
      "other_revenue": {
        "blocks": [
          {
            "x": 374,
            "top": 930,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#3b3651"
              },
              {
                "text": "+627% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 198,
            "top": 1027,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Other",
                "size": 40,
                "weight": 800,
                "color": "#3b3651"
              },
              {
                "text": "revenue",
                "size": 40,
                "weight": 800,
                "color": "#3b3651"
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 998,
            "top": 458,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800,
                "color": "#3d3654"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#3d3654"
              },
              {
                "text": "+17% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1619,
            "top": 275,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating profit",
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
                "text": "12% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+6pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "distribution_costs": {
        "blocks": [
          {
            "x": 1810,
            "top": 836,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Distribution and",
                "size": 33,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "transaction costs",
                "size": 33,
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
      "operating_expenses": {
        "blocks": [
          {
            "x": 1620,
            "top": 1234,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Operating",
                "size": 33,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "expenses",
                "size": 33,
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
      "other": {
        "blocks": [
          {
            "x": 2081,
            "top": 551,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Other",
                "size": 31,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 30,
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
            "x": 2433,
            "top": 339,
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
                "text": "13% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(3pp) Y/Y",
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
            "x": 2433,
            "top": 648,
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
      "compensation": {
        "blocks": [
          {
            "x": 2433,
            "top": 812,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Compensation",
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
      "ga": {
        "blocks": [
          {
            "x": 2428,
            "top": 952,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "General & admin",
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
      "da": {
        "blocks": [
          {
            "x": 2428,
            "top": 1062,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Depreciation &",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "amortization",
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
      "it_infrastructure": {
        "blocks": [
          {
            "x": 2433,
            "top": 1198,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "IT Infrastructure",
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
      "marketing_other": {
        "blocks": [
          {
            "x": 2428,
            "top": 1310,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Marketing & other",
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
      }
    }
  },
  "rasterAnnotations": [
    {
      "src": "data/assets/raster-annotations/circle/company-logo-circle-q3-fy26.png",
      "x": 609,
      "y": 260,
      "width": 660,
      "height": 173
    }
  ],
  "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\"><rect x=\"130\" y=\"1168\" width=\"380\" height=\"164\" rx=\"31\" fill=\"#3b3651\"/><text x=\"320\" y=\"1219\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#fff\">USDC in circulation</text><text data-operating-metric=\"usdc_circulation\" x=\"320\" y=\"1261\" text-anchor=\"middle\" font-size=\"30\" fill=\"#fff\">$73.3B</text><text x=\"320\" y=\"1303\" text-anchor=\"middle\" font-size=\"30\" fill=\"#fff\">+8% Y/Y</text></g>",
  "i18n": {
    "preservedAnnotationText": [
      "USDC"
    ],
    "zh": {
      "name": "Circle · 2026 财年第三季度",
      "meta": {
        "title": "Circle 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "titleSize": 108,
        "titleTextLength": 1584
      },
      "nodes": {
        "reserve_income": {
          "label": "储备金收入",
          "notes": [
            "同比 (8%)"
          ]
        },
        "other_revenue": {
          "label": "其他收入",
          "notes": [
            "同比 +627%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +17%"
          ]
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 12%",
            "同比 +6 个百分点"
          ]
        },
        "distribution_costs": {
          "label": "分销与交易成本",
          "notes": []
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "other": {
          "label": "其他",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 13%",
            "同比 (3 个百分点)"
          ]
        },
        "tax": {
          "label": "税费",
          "notes": []
        },
        "compensation": {
          "label": "薪酬",
          "notes": []
        },
        "ga": {
          "label": "一般及行政费用",
          "notes": []
        },
        "da": {
          "label": "折旧与摊销",
          "notes": []
        },
        "it_infrastructure": {
          "label": "信息技术基础设施",
          "notes": []
        },
        "marketing_other": {
          "label": "营销及其他",
          "notes": []
        }
      },
      "layout": {
        "labels": {
          "reserve_income": {
            "blocks": [
              {
                "x": 373,
                "top": 362,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#3b3651"
                  },
                  {
                    "text": "同比 (8%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 198,
                "top": 554,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "储备金",
                    "size": 40,
                    "weight": 800,
                    "color": "#3b3651"
                  },
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#3b3651"
                  }
                ]
              }
            ]
          },
          "other_revenue": {
            "blocks": [
              {
                "x": 374,
                "top": 930,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#3b3651"
                  },
                  {
                    "text": "同比 +627%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 198,
                "top": 1027,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "其他",
                    "size": 40,
                    "weight": 800,
                    "color": "#3b3651"
                  },
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#3b3651"
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 998,
                "top": 458,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#3d3654"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#3d3654"
                  },
                  {
                    "text": "同比 +17%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1619,
                "top": 275,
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
                    "text": "利润率 12%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +6 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "distribution_costs": {
            "blocks": [
              {
                "x": 1810,
                "top": 836,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "分销与",
                    "size": 33,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "交易成本",
                    "size": 33,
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
          "operating_expenses": {
            "blocks": [
              {
                "x": 1620,
                "top": 1234,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "营业",
                    "size": 33,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "费用",
                    "size": 33,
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
          "other": {
            "blocks": [
              {
                "x": 2081,
                "top": 551,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "其他",
                    "size": 31,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 30,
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
                "x": 2433,
                "top": 339,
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
                    "text": "利润率 13%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (3 个百分点)",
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
                "x": 2433,
                "top": 648,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "税费",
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
          "compensation": {
            "blocks": [
              {
                "x": 2433,
                "top": 812,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "薪酬",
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
          "ga": {
            "blocks": [
              {
                "x": 2428,
                "top": 952,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "一般及行政费用",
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
          "da": {
            "blocks": [
              {
                "x": 2428,
                "top": 1062,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "折旧与",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "摊销",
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
          "it_infrastructure": {
            "blocks": [
              {
                "x": 2433,
                "top": 1198,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "信息技术基础设施",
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
          "marketing_other": {
            "blocks": [
              {
                "x": 2428,
                "top": 1310,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营销及其他",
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
          }
        }
      },
      "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\"><rect x=\"130\" y=\"1168\" width=\"380\" height=\"164\" rx=\"31\" fill=\"#3b3651\"/><text x=\"320\" y=\"1219\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#fff\">USDC 流通量</text><text data-operating-metric=\"usdc_circulation\" x=\"320\" y=\"1261\" text-anchor=\"middle\" font-size=\"30\" fill=\"#fff\">$73.3B</text><text x=\"320\" y=\"1303\" text-anchor=\"middle\" font-size=\"30\" fill=\"#fff\">同比 +8%</text></g>"
    }
  }
};
window.DATASETS.push(d);
})();
