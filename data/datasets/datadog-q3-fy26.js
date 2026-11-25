(() => {
  const d = {
  "key": "datadog-q3-fy26",
  "name": "Datadog · Q3 FY26",
  "company": "Datadog",
  "meta": {
    "company": "Datadog",
    "title": "Datadog Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Quarter ended Sep. 30, 2026",
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/datadog-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 199,
    "titleSize": 125,
    "titleWeight": 800,
    "titleTextLength": 2240,
    "hidePeriodStamp": true
  },
  "nodes": [
    {
      "id": "north_america",
      "label": "North America",
      "value": 881,
      "type": "source",
      "col": 0,
      "order": 0,
      "valueText": "$881M",
      "notes": [
        "+39% Y/Y"
      ]
    },
    {
      "id": "international",
      "label": "International",
      "value": 316,
      "type": "source",
      "col": 0,
      "order": 1,
      "valueText": "$316M",
      "notes": [
        "+25% Y/Y"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 1197,
      "type": "hub",
      "col": 1,
      "order": 0,
      "valueText": "$1,197M",
      "notes": [
        "+35% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 960,
      "type": "profit",
      "col": 2,
      "order": 0,
      "valueText": "$960M",
      "notes": [
        "80% margin",
        "+0pp Y/Y"
      ]
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 237,
      "type": "cost",
      "col": 2,
      "order": 1,
      "valueText": "($237M)"
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 75,
      "type": "profit",
      "col": 3,
      "order": 0,
      "valueText": "$75M",
      "notes": [
        "6% margin",
        "+7pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 885,
      "type": "cost",
      "col": 3,
      "order": 1,
      "valueText": "($885M)"
    },
    {
      "id": "other",
      "label": "Other",
      "value": 50,
      "type": "profit",
      "col": 4,
      "order": 0,
      "valueText": "$50M"
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 118,
      "type": "profit",
      "col": 5,
      "order": 0,
      "valueText": "$118M",
      "notes": [
        "10% margin",
        "+10pp Y/Y"
      ]
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 6,
      "type": "cost",
      "col": 5,
      "order": 1,
      "valueText": "($6M)",
      "color": "#d53c3c"
    },
    {
      "id": "rnd",
      "label": "R&D",
      "value": 492,
      "type": "cost",
      "col": 5,
      "order": 2,
      "valueText": "($492M)",
      "notes": [
        "41% of revenue",
        "(4pp) Y/Y"
      ]
    },
    {
      "id": "sm",
      "label": "S&M",
      "value": 303,
      "type": "cost",
      "col": 5,
      "order": 3,
      "valueText": "($303M)",
      "notes": [
        "25% of revenue",
        "(1pp) Y/Y"
      ]
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 90,
      "type": "cost",
      "col": 5,
      "order": 4,
      "valueText": "($90M)",
      "notes": [
        "8% of revenue",
        "(1pp) Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "north_america",
      "target": "revenue",
      "value": 881,
      "sourceWidth": 240,
      "targetWidth": 240,
      "y0": 659.0,
      "y1": 732.0,
      "linkTint": "#aa8ecb",
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "international",
      "target": "revenue",
      "value": 316,
      "sourceWidth": 86,
      "targetWidth": 87,
      "y0": 1009.0,
      "y1": 895.5,
      "linkTint": "#aa8ecb",
      "sourceOrder": 0,
      "targetOrder": 1
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 960,
      "sourceWidth": 262,
      "targetWidth": 262,
      "y0": 743.0,
      "y1": 664.0,
      "linkTint": "#8ec88e",
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 237,
      "sourceWidth": 65,
      "targetWidth": 65,
      "y0": 906.5,
      "y1": 1015.5,
      "linkTint": "#de7878",
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 75,
      "sourceWidth": 20,
      "targetWidth": 22,
      "y0": 543.0,
      "y1": 463.0,
      "linkTint": "#8ec88e",
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 885,
      "sourceWidth": 242,
      "targetWidth": 242,
      "y0": 674.0,
      "y1": 756.0,
      "linkTint": "#de7878",
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 69,
      "sourceWidth": 19,
      "targetWidth": 21,
      "y0": 461.5,
      "y1": 364.5,
      "linkTint": "#8ec88e",
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 6,
      "sourceWidth": 3,
      "targetWidth": 2.5,
      "y0": 472.5,
      "y1": 613.25,
      "linkTint": "#de7878",
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "other",
      "target": "net_profit",
      "value": 50,
      "sourceWidth": 13,
      "targetWidth": 14,
      "y0": 419.5,
      "y1": 382.0,
      "linkTint": "#8ec88e",
      "sourceOrder": 0,
      "targetOrder": 1
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 492,
      "sourceWidth": 135,
      "targetWidth": 134,
      "y0": 702.5,
      "y1": 814.0,
      "linkTint": "#de7878",
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 303,
      "sourceWidth": 83,
      "targetWidth": 83,
      "y0": 811.5,
      "y1": 1032.5,
      "linkTint": "#de7878",
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 90,
      "sourceWidth": 24,
      "targetWidth": 25,
      "y0": 865.0,
      "y1": 1207.5,
      "linkTint": "#de7878",
      "sourceOrder": 2,
      "targetOrder": 0
    }
  ],
  "layout": {
    "scale": 0.273,
    "nodes": {
      "north_america": {
        "x": 386,
        "y": 539,
        "width": 73,
        "height": 240
      },
      "international": {
        "x": 386,
        "y": 966,
        "width": 73,
        "height": 86
      },
      "revenue": {
        "x": 853,
        "y": 612,
        "width": 73,
        "height": 327
      },
      "gross_profit": {
        "x": 1317,
        "y": 533,
        "width": 73,
        "height": 262
      },
      "cost_of_revenue": {
        "x": 1320,
        "y": 983,
        "width": 73,
        "height": 65
      },
      "operating_profit": {
        "x": 1787,
        "y": 452,
        "width": 73,
        "height": 22
      },
      "operating_expenses": {
        "x": 1787,
        "y": 635,
        "width": 73,
        "height": 242
      },
      "other": {
        "x": 2150,
        "y": 413,
        "width": 73,
        "height": 13
      },
      "net_profit": {
        "x": 2254,
        "y": 354,
        "width": 73,
        "height": 35
      },
      "tax": {
        "x": 2254,
        "y": 612,
        "width": 73,
        "height": 2.5
      },
      "rnd": {
        "x": 2254,
        "y": 747,
        "width": 73,
        "height": 134
      },
      "sm": {
        "x": 2254,
        "y": 991,
        "width": 73,
        "height": 83
      },
      "ga": {
        "x": 2254,
        "y": 1195,
        "width": 73,
        "height": 25
      }
    },
    "labels": {
      "north_america": {
        "blocks": [
          {
            "x": 421,
            "top": 441,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+39% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 217,
            "top": 612,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "North",
                "size": 39,
                "weight": 800
              },
              {
                "text": "America",
                "size": 39,
                "weight": 800
              }
            ]
          }
        ]
      },
      "international": {
        "blocks": [
          {
            "x": 426,
            "top": 867,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+25% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 216,
            "top": 983,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "International",
                "size": 39,
                "weight": 800
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 885,
            "top": 463,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Revenue",
                "size": 39,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+35% Y/Y",
                "size": 27,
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
            "x": 1354,
            "top": 344,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Gross profit",
                "size": 39,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "80% margin",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+0pp Y/Y",
                "size": 27,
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
            "x": 1354,
            "top": 1060,
            "anchor": "middle",
            "lineGap": 7,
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
                "text": "$value",
                "size": 33,
                "weight": 400
              }
            ]
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1826,
            "top": 264,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Operating profit",
                "size": 39,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "6% margin",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+7pp Y/Y",
                "size": 27,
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
            "x": 1826,
            "top": 891,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Operating",
                "size": 34,
                "weight": 800
              },
              {
                "text": "expenses",
                "size": 34,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 33,
                "weight": 400
              }
            ]
          }
        ]
      },
      "other": {
        "blocks": [
          {
            "x": 2186,
            "top": 439,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Other",
                "size": 32,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 32,
                "weight": 400
              }
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2452,
            "top": 319,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Net profit",
                "size": 39,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "10% margin",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+10pp Y/Y",
                "size": 27,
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
            "x": 2454,
            "top": 575,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Tax",
                "size": 32,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 32,
                "weight": 400
              }
            ]
          }
        ]
      },
      "rnd": {
        "blocks": [
          {
            "x": 2454,
            "top": 758,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "R&D",
                "size": 32,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 32,
                "weight": 400
              },
              {
                "text": "41% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(4pp) Y/Y",
                "size": 27,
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
            "x": 2452,
            "top": 963,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "S&M",
                "size": 32,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 32,
                "weight": 400
              },
              {
                "text": "25% of revenue",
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
            "x": 2453,
            "top": 1169,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "G&A",
                "size": 32,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 32,
                "weight": 400
              },
              {
                "text": "8% of revenue",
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
      }
    }
  },
  "operatingMetrics": [
    {
      "id": "dbnr",
      "value": "120",
      "unit": "%",
      "currency": null,
      "comparison": "gt",
      "literal": ">120%"
    },
    {
      "id": "customers",
      "value": "33400",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "33,400"
    },
    {
      "id": "customers_over_100k",
      "value": "4860",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "4,860"
    }
  ],
  "annotationsSvg": "<g>\n<rect x=\"101\" y=\"1142\" width=\"207\" height=\"168\" rx=\"42\" fill=\"#632ba6\"/>\n<rect x=\"320\" y=\"1142\" width=\"518\" height=\"168\" rx=\"42\" fill=\"#632ba6\"/>\n<text x=\"205\" y=\"1217\" font-size=\"30\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#ffffff\">DBNR</text>\n<text x=\"205\" y=\"1259\" font-size=\"31\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#ffffff\" data-operating-metric=\"dbnr\">&gt;120%</text>\n<text x=\"456\" y=\"1217\" font-size=\"30\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#ffffff\">Customers</text>\n<text x=\"604\" y=\"1217\" font-size=\"31\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#ffffff\" data-operating-metric=\"customers\">33,400</text>\n<text x=\"723\" y=\"1217\" font-size=\"29\" font-weight=\"400\" text-anchor=\"middle\" fill=\"#ffffff\">+5% Y/Y</text>\n<text x=\"466\" y=\"1259\" font-size=\"30\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#ffffff\">&gt; $100K</text>\n<text x=\"578\" y=\"1259\" font-size=\"31\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#ffffff\" data-operating-metric=\"customers_over_100k\">4,860</text>\n<text x=\"682\" y=\"1259\" font-size=\"29\" font-weight=\"400\" text-anchor=\"middle\" fill=\"#ffffff\">+20% Y/Y</text>\n<text x=\"210\" y=\"1348\" font-size=\"28\" font-weight=\"400\" text-anchor=\"start\" fill=\"#666666\">DBNR = Dollar Based Net Retention</text>\n</g>",
  "rasterAnnotations": [
    {
      "key": "company-wordmark",
      "href": "data/assets/raster-annotations/datadog/company-wordmark-datadog-q3-fy26.png",
      "x": 546,
      "y": 286,
      "width": 612,
      "height": 166,
      "clearance": true
    }
  ],
  "render": {
    "nodeWidth": 73,
    "nodeRadius": 0,
    "background": "#f2f2f2",
    "allowRasterAnnotations": true,
    "titleColor": "#155077",
    "subtitleColor": "#666666",
    "noteColor": "#666666",
    "linkOpacity": 1,
    "palette": {
      "source": {
        "node": "#632ca6",
        "label": "#632ba6"
      },
      "hub": {
        "node": "#632ca6",
        "label": "#632ba6"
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
    "interfaceAudit": {
      "mode": "error"
    }
  },
  "i18n": {
    "zh": {
      "name": "Datadog · 2026 财年第三季度",
      "meta": {
        "title": "Datadog 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月 30 日的季度",
        "titleSize": 112,
        "titleTextLength": 1900
      },
      "nodes": {
        "north_america": {
          "label": "北美",
          "notes": [
            "同比 +39%"
          ]
        },
        "international": {
          "label": "国际",
          "notes": [
            "同比 +25%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +35%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 80%",
            "同比 +0 个百分点"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本"
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 6%",
            "同比 +7 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用"
        },
        "other": {
          "label": "其他"
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 10%",
            "同比 +10 个百分点"
          ]
        },
        "tax": {
          "label": "税费"
        },
        "rnd": {
          "label": "研发",
          "notes": [
            "占收入 41%",
            "同比 (4 个百分点)"
          ]
        },
        "sm": {
          "label": "销售与营销",
          "notes": [
            "占收入 25%",
            "同比 (1 个百分点)"
          ]
        },
        "ga": {
          "label": "管理费用",
          "notes": [
            "占收入 8%",
            "同比 (1 个百分点)"
          ]
        }
      },
      "annotationsSvg": "<g>\n<rect x=\"101\" y=\"1142\" width=\"207\" height=\"168\" rx=\"42\" fill=\"#632ba6\"/>\n<rect x=\"320\" y=\"1142\" width=\"518\" height=\"168\" rx=\"42\" fill=\"#632ba6\"/>\n<text x=\"205\" y=\"1217\" font-size=\"30\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#ffffff\">DBNR</text>\n<text x=\"205\" y=\"1259\" font-size=\"31\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#ffffff\" data-operating-metric=\"dbnr\">&gt;120%</text>\n<text x=\"456\" y=\"1217\" font-size=\"30\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#ffffff\">客户数</text>\n<text x=\"604\" y=\"1217\" font-size=\"31\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#ffffff\" data-operating-metric=\"customers\">33,400</text>\n<text x=\"723\" y=\"1217\" font-size=\"29\" font-weight=\"400\" text-anchor=\"middle\" fill=\"#ffffff\">同比 +5%</text>\n<text x=\"436\" y=\"1259\" font-size=\"30\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#ffffff\">&gt; $100K 客户</text>\n<text x=\"578\" y=\"1259\" font-size=\"31\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#ffffff\" data-operating-metric=\"customers_over_100k\">4,860</text>\n<text x=\"682\" y=\"1259\" font-size=\"29\" font-weight=\"400\" text-anchor=\"middle\" fill=\"#ffffff\">同比 +20%</text>\n<text x=\"210\" y=\"1348\" font-size=\"28\" font-weight=\"400\" text-anchor=\"start\" fill=\"#666666\">DBNR = 美元净留存率</text>\n</g>",
      "layout": {
        "labels": {
          "north_america": {
            "blocks": [
              {
                "x": 421,
                "top": 441,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +39%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 217,
                "top": 635.5,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "北美",
                    "size": 39,
                    "weight": 800
                  }
                ]
              }
            ]
          },
          "international": {
            "blocks": [
              {
                "x": 426,
                "top": 867,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +25%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 216,
                "top": 983,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "国际",
                    "size": 39,
                    "weight": 800
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 885,
                "top": 463,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "收入",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +35%",
                    "size": 27,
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
                "x": 1354,
                "top": 344,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 80%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +0 个百分点",
                    "size": 27,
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
                "x": 1354,
                "top": 1060,
                "anchor": "middle",
                "lineGap": 7,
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
                    "text": "$value",
                    "size": 33,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1826,
                "top": 264,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 6%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +7 个百分点",
                    "size": 27,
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
                "x": 1826,
                "top": 891,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "营业",
                    "size": 34,
                    "weight": 800
                  },
                  {
                    "text": "费用",
                    "size": 34,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 33,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "other": {
            "blocks": [
              {
                "x": 2186,
                "top": 439,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "其他",
                    "size": 32,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2452,
                "top": 319,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 10%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +10 个百分点",
                    "size": 27,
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
                "x": 2454,
                "top": 575,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "税费",
                    "size": 32,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "rnd": {
            "blocks": [
              {
                "x": 2454,
                "top": 758,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "研发",
                    "size": 32,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400
                  },
                  {
                    "text": "占收入 41%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (4 个百分点)",
                    "size": 27,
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
                "x": 2452,
                "top": 963,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "销售与营销",
                    "size": 32,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400
                  },
                  {
                    "text": "占收入 25%",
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
                "x": 2453,
                "top": 1169,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "管理费用",
                    "size": 32,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400
                  },
                  {
                    "text": "占收入 8%",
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
          }
        }
      }
    }
  }
};
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
