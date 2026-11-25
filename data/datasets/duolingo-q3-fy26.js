(function () {
  const d = {
    "key": "duolingo-q3-fy26",
    "name": "Duolingo · Q3 FY26",
    "company": "Duolingo",
    "meta": {
      "company": "Duolingo",
      "title": "Duolingo Q3 FY26 Income Statement",
      "period": "Q3 FY26",
      "periodNote": "",
      "currency": "$",
      "unit": "M",
      "decimals": 0,
      "referenceImage": {
        "src": "input/processed/duolingo-q3-fy26.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1334,
      "titleY": 198,
      "titleSize": 128,
      "titleWeight": 800,
      "titleTextLength": 2285,
      "hidePeriodStamp": true
    },
    "nodes": [
      {
        "id": "subscription",
        "label": "Subscription",
        "value": 270,
        "valueText": "$270M",
        "type": "source",
        "col": 0,
        "order": 0,
        "notes": [
          "+18% Y/Y"
        ],
        "color": "#58cc02",
        "labelColor": "#000000"
      },
      {
        "id": "other_revenue",
        "label": "Other",
        "value": 39,
        "valueText": "$39M",
        "type": "source",
        "col": 0,
        "order": 1,
        "notes": [
          "(8%) Y/Y"
        ],
        "color": "#000000",
        "labelColor": "#000000"
      },
      {
        "id": "revenue",
        "label": "Revenue",
        "value": 309,
        "valueText": "$309M",
        "type": "hub",
        "col": 1,
        "order": 0,
        "notes": [
          "+14% Y/Y"
        ],
        "color": "#000000",
        "labelColor": "#000000"
      },
      {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 225,
        "valueText": "$225M",
        "type": "profit",
        "col": 2,
        "order": 0,
        "notes": [
          "73% margin",
          "+0pp Y/Y"
        ],
        "color": "#2ca02c",
        "labelColor": "#008f51"
      },
      {
        "id": "cost_of_revenue",
        "label": "Cost of revenue",
        "value": 84,
        "valueText": "($84M)",
        "type": "cost",
        "col": 2,
        "order": 1,
        "notes": [],
        "color": "#cc0000",
        "labelColor": "#941100"
      },
      {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 24,
        "valueText": "$24M",
        "type": "profit",
        "col": 3,
        "order": 0,
        "notes": [
          "8% margin",
          "(5pp) Y/Y"
        ],
        "color": "#2ca02c",
        "labelColor": "#008f51"
      },
      {
        "id": "operating_expenses",
        "label": "Operating expenses",
        "value": 201,
        "valueText": "($201M)",
        "type": "cost",
        "col": 3,
        "order": 1,
        "notes": [],
        "color": "#cc0000",
        "labelColor": "#941100"
      },
      {
        "id": "other",
        "label": "Other",
        "value": 11,
        "valueText": "$11M",
        "type": "profit",
        "col": 4,
        "order": 0,
        "notes": [],
        "color": "#2ca02c",
        "labelColor": "#008e00"
      },
      {
        "id": "net_profit",
        "label": "Net profit",
        "value": 27,
        "valueText": "$27M",
        "type": "profit",
        "col": 5,
        "order": 0,
        "notes": [
          "9% margin",
          "(100pp) Y/Y"
        ],
        "color": "#2ca02c",
        "labelColor": "#008f51"
      },
      {
        "id": "tax",
        "label": "Tax",
        "value": 8,
        "valueText": "($8M)",
        "type": "cost",
        "col": 5,
        "order": 1,
        "notes": [],
        "color": "#cc0000",
        "labelColor": "#941100"
      },
      {
        "id": "rnd",
        "label": "R&D",
        "value": 108,
        "valueText": "($108M)",
        "type": "cost",
        "col": 5,
        "order": 2,
        "notes": [
          "35% of revenue",
          "+4pp Y/Y"
        ],
        "color": "#cc0000",
        "labelColor": "#941100"
      },
      {
        "id": "ga",
        "label": "G&A",
        "value": 51,
        "valueText": "($51M)",
        "type": "cost",
        "col": 5,
        "order": 3,
        "notes": [
          "17% of revenue",
          "+0pp Y/Y"
        ],
        "color": "#cc0000",
        "labelColor": "#941100"
      },
      {
        "id": "sm",
        "label": "S&M",
        "value": 42,
        "valueText": "($42M)",
        "type": "cost",
        "col": 5,
        "order": 4,
        "notes": [
          "14% of revenue",
          "+1pp Y/Y"
        ],
        "color": "#cc0000",
        "labelColor": "#941100"
      }
    ],
    "links": [
      {
        "source": "subscription",
        "target": "revenue",
        "value": 270,
        "sourceOrder": 0,
        "targetOrder": 0,
        "sourceWidth": 293,
        "targetWidth": 293,
        "y0": 707.5,
        "y1": 782.5,
        "linkTint": "#ade086"
      },
      {
        "source": "other_revenue",
        "target": "revenue",
        "value": 39,
        "sourceOrder": 0,
        "targetOrder": 1,
        "sourceWidth": 44,
        "targetWidth": 42,
        "y0": 1058.0,
        "y1": 950.0,
        "linkTint": "#858585"
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 225,
        "sourceOrder": 0,
        "targetOrder": 0,
        "sourceWidth": 244,
        "targetWidth": 245,
        "y0": 758.0,
        "y1": 682.5,
        "linkTint": "#99cd99"
      },
      {
        "source": "revenue",
        "target": "cost_of_revenue",
        "value": 84,
        "sourceOrder": 1,
        "targetOrder": 0,
        "sourceWidth": 91,
        "targetWidth": 91,
        "y0": 925.5,
        "y1": 1028.5,
        "linkTint": "#e08585"
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 24,
        "sourceOrder": 0,
        "targetOrder": 0,
        "sourceWidth": 27,
        "targetWidth": 26,
        "y0": 573.5,
        "y1": 475.0,
        "linkTint": "#99cd99"
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 201,
        "sourceOrder": 1,
        "targetOrder": 0,
        "sourceWidth": 218,
        "targetWidth": 218,
        "y0": 696.0,
        "y1": 774.0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 16,
        "sourceOrder": 0,
        "targetOrder": 0,
        "sourceWidth": 17.75,
        "targetWidth": 18,
        "y0": 470.875,
        "y1": 372.0,
        "linkTint": "#99cd99"
      },
      {
        "source": "operating_profit",
        "target": "tax",
        "value": 8,
        "sourceOrder": 1,
        "targetOrder": 0,
        "sourceWidth": 8.25,
        "targetWidth": 9,
        "y0": 483.875,
        "y1": 619.5,
        "linkTint": "#e08585"
      },
      {
        "source": "other",
        "target": "net_profit",
        "value": 11,
        "sourceOrder": 0,
        "targetOrder": 1,
        "sourceWidth": 13,
        "targetWidth": 12,
        "y0": 438.5,
        "y1": 387.0,
        "linkTint": "#99cd99"
      },
      {
        "source": "operating_expenses",
        "target": "rnd",
        "value": 108,
        "sourceOrder": 0,
        "targetOrder": 0,
        "sourceWidth": 117,
        "targetWidth": 117,
        "y0": 723.5,
        "y1": 787.5,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "ga",
        "value": 51,
        "sourceOrder": 1,
        "targetOrder": 0,
        "sourceWidth": 55,
        "targetWidth": 56,
        "y0": 809.5,
        "y1": 1008.0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "sm",
        "value": 42,
        "sourceOrder": 2,
        "targetOrder": 0,
        "sourceWidth": 46,
        "targetWidth": 47,
        "y0": 860.0,
        "y1": 1192.5,
        "linkTint": "#e08585"
      }
    ],
    "layout": {
      "scale": 1.0841423948220066,
      "nodes": {
        "subscription": {
          "x": 423,
          "y": 561,
          "width": 73,
          "height": 293
        },
        "other_revenue": {
          "x": 423,
          "y": 1036,
          "width": 73,
          "height": 44
        },
        "revenue": {
          "x": 890,
          "y": 636,
          "width": 73,
          "height": 335
        },
        "gross_profit": {
          "x": 1354,
          "y": 560,
          "width": 73,
          "height": 245
        },
        "cost_of_revenue": {
          "x": 1357,
          "y": 983,
          "width": 73,
          "height": 91
        },
        "operating_profit": {
          "x": 1824,
          "y": 462,
          "width": 73,
          "height": 26
        },
        "operating_expenses": {
          "x": 1824,
          "y": 665,
          "width": 73,
          "height": 218
        },
        "other": {
          "x": 2182,
          "y": 432,
          "width": 73,
          "height": 13
        },
        "net_profit": {
          "x": 2291,
          "y": 363,
          "width": 73,
          "height": 30
        },
        "tax": {
          "x": 2291,
          "y": 615,
          "width": 73,
          "height": 9
        },
        "rnd": {
          "x": 2291,
          "y": 729,
          "width": 73,
          "height": 117
        },
        "ga": {
          "x": 2291,
          "y": 980,
          "width": 73,
          "height": 56
        },
        "sm": {
          "x": 2291,
          "y": 1169,
          "width": 73,
          "height": 47
        }
      },
      "labels": {
        "subscription": {
          "blocks": [
            {
              "x": 463,
              "top": 462,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400
                },
                {
                  "text": "+18% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 277,
              "top": 753,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Subscription",
                  "size": 40,
                  "weight": 800,
                  "color": "#58cc02"
                }
              ],
              "semanticRole": "grouped-source-label"
            }
          ]
        },
        "other_revenue": {
          "blocks": [
            {
              "x": 463,
              "top": 935,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400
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
              "x": 162,
              "top": 1003,
              "anchor": "middle",
              "lineGap": 11,
              "lines": [
                {
                  "text": "Advertising",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "English Test",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "In-app Purchase",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 333,
              "top": 1034,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Other",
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
              "x": 926,
              "top": 485,
              "anchor": "middle",
              "lineGap": 11,
              "lines": [
                {
                  "text": "Revenue",
                  "size": 40,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400
                },
                {
                  "text": "+14% Y/Y",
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
              "x": 1391,
              "top": 367,
              "anchor": "middle",
              "lineGap": 11,
              "lines": [
                {
                  "text": "Gross profit",
                  "size": 40,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400
                },
                {
                  "text": "73% margin",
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
              "x": 1393,
              "top": 1087,
              "anchor": "middle",
              "lineGap": 12,
              "lines": [
                {
                  "text": "Cost of",
                  "size": 33,
                  "weight": 800
                },
                {
                  "text": "revenue",
                  "size": 33,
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
              "x": 1865,
              "top": 270,
              "anchor": "middle",
              "lineGap": 11,
              "lines": [
                {
                  "text": "Operating profit",
                  "size": 40,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400
                },
                {
                  "text": "8% margin",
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
        "operating_expenses": {
          "blocks": [
            {
              "x": 1860,
              "top": 896,
              "anchor": "middle",
              "lineGap": 12,
              "lines": [
                {
                  "text": "Operating",
                  "size": 40,
                  "weight": 800
                },
                {
                  "text": "expenses",
                  "size": 40,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400
                }
              ]
            }
          ]
        },
        "other": {
          "blocks": [
            {
              "x": 2220,
              "top": 458,
              "anchor": "middle",
              "lineGap": 11,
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
              "x": 2505,
              "top": 305,
              "anchor": "middle",
              "lineGap": 11,
              "lines": [
                {
                  "text": "Net profit",
                  "size": 40,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400
                },
                {
                  "text": "9% margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(100pp) Y/Y",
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
              "x": 2505,
              "top": 584,
              "anchor": "middle",
              "lineGap": 11,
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
        "rnd": {
          "blocks": [
            {
              "x": 2505,
              "top": 715,
              "anchor": "middle",
              "lineGap": 11,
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
                  "text": "35% of revenue",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+4pp Y/Y",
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
              "x": 2505,
              "top": 953,
              "anchor": "middle",
              "lineGap": 11,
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
                  "text": "17% of revenue",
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
        "sm": {
          "blocks": [
            {
              "x": 2505,
              "top": 1164,
              "anchor": "middle",
              "lineGap": 11,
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
                  "text": "14% of revenue",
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
    "rasterAnnotations": [
      {
        "key": "company-wordmark",
        "href": "data/assets/raster-annotations/duolingo/company-wordmark.png",
        "x": 628,
        "y": 296,
        "width": 595,
        "height": 158
      },
      {
        "key": "subscription-mascot",
        "href": "data/assets/raster-annotations/duolingo/subscription-mascot.png",
        "x": 176,
        "y": 579,
        "width": 204,
        "height": 170
      }
    ],
    "annotationsSvg": "<g><g><rect x=\"32\" y=\"1196\" width=\"210\" height=\"149\" rx=\"28\" fill=\"#57cc02\"/><text font-weight=\"800\" x=\"137\" y=\"1250\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">DAU</text><text data-operating-metric=\"dau\" x=\"137\" y=\"1288\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">65M</text><text x=\"137\" y=\"1320\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">+29% Y/Y</text></g><g><rect x=\"255\" y=\"1196\" width=\"210\" height=\"149\" rx=\"28\" fill=\"#57cc02\"/><text font-weight=\"800\" x=\"360\" y=\"1250\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">MAU</text><text data-operating-metric=\"mau\" x=\"360\" y=\"1288\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">153M</text><text x=\"360\" y=\"1320\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">+13% Y/Y</text></g><g><rect x=\"478\" y=\"1196\" width=\"353\" height=\"149\" rx=\"28\" fill=\"#57cc02\"/><text font-weight=\"800\" x=\"654.5\" y=\"1250\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">Paid subscribers</text><text data-operating-metric=\"paid_subscribers\" x=\"654.5\" y=\"1288\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">13.1M</text><text x=\"654.5\" y=\"1320\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">+14% Y/Y</text></g><g><rect x=\"844\" y=\"1196\" width=\"210\" height=\"149\" rx=\"28\" fill=\"#57cc02\"/><text font-weight=\"800\" x=\"949\" y=\"1250\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">Bookings</text><text data-operating-metric=\"bookings\" x=\"949\" y=\"1288\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">$316M</text><text x=\"949\" y=\"1320\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">+12% Y/Y</text></g></g>",
    "operatingMetrics": [
      {
        "id": "dau",
        "value": "65000000",
        "unit": "count",
        "currency": null,
        "comparison": "eq",
        "literal": "65M"
      },
      {
        "id": "mau",
        "value": "153000000",
        "unit": "count",
        "currency": null,
        "comparison": "eq",
        "literal": "153M"
      },
      {
        "id": "paid_subscribers",
        "value": "13100000",
        "unit": "count",
        "currency": null,
        "comparison": "eq",
        "literal": "13.1M"
      },
      {
        "id": "bookings",
        "value": "316",
        "unit": "M",
        "currency": "USD",
        "comparison": "eq",
        "literal": "$316M"
      }
    ],
    "render": {
      "background": "#f2f2f2",
      "allowRasterAnnotations": true,
      "titleColor": "#15527a",
      "noteColor": "#666666",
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
      },
      "linkOpacity": 1,
      "interfaceAudit": {
        "mode": "error"
      }
    },
    "i18n": {
      "zh": {
        "name": "Duolingo · 2026 财年第三季度",
        "meta": {
          "title": "Duolingo 2026 财年第三季度利润表",
          "period": "2026 财年第三季度",
          "titleSize": 112,
          "titleTextLength": 1680
        },
        "nodes": {
          "subscription": {
            "label": "订阅",
            "notes": [
              "同比 +18%"
            ]
          },
          "other_revenue": {
            "label": "其他",
            "notes": [
              "同比 (8%)"
            ]
          },
          "revenue": {
            "label": "收入",
            "notes": [
              "同比 +14%"
            ]
          },
          "gross_profit": {
            "label": "毛利润",
            "notes": [
              "利润率 73%",
              "同比 +0 个百分点"
            ]
          },
          "cost_of_revenue": {
            "label": "收入成本",
            "notes": []
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 8%",
              "同比 (5 个百分点)"
            ]
          },
          "operating_expenses": {
            "label": "运营费用",
            "notes": []
          },
          "other": {
            "label": "其他",
            "notes": []
          },
          "net_profit": {
            "label": "净利润",
            "notes": [
              "利润率 9%",
              "同比 (100 个百分点)"
            ]
          },
          "tax": {
            "label": "税费",
            "notes": []
          },
          "rnd": {
            "label": "研发",
            "notes": [
              "占收入 35%",
              "同比 +4 个百分点"
            ]
          },
          "ga": {
            "label": "管理费用",
            "notes": [
              "占收入 17%",
              "同比 +0 个百分点"
            ]
          },
          "sm": {
            "label": "销售与营销",
            "notes": [
              "占收入 14%",
              "同比 +1 个百分点"
            ]
          }
        },
        "layout": {
          "labels": {
            "subscription": {
              "blocks": [
                {
                  "x": 463,
                  "top": 462,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400
                    },
                    {
                      "text": "同比 +18%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 277,
                  "top": 753,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "订阅",
                      "size": 40,
                      "weight": 800,
                      "color": "#58cc02"
                    }
                  ],
                  "semanticRole": "grouped-source-label"
                }
              ]
            },
            "other_revenue": {
              "blocks": [
                {
                  "x": 463,
                  "top": 935,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400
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
                  "x": 162,
                  "top": 1003,
                  "anchor": "middle",
                  "lineGap": 11,
                  "lines": [
                    {
                      "text": "广告",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "英语测试",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "应用内购买",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 333,
                  "top": 1034,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "其他",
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
                  "x": 926,
                  "top": 485,
                  "anchor": "middle",
                  "lineGap": 11,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 40,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400
                    },
                    {
                      "text": "同比 +14%",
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
                  "x": 1391,
                  "top": 367,
                  "anchor": "middle",
                  "lineGap": 11,
                  "lines": [
                    {
                      "text": "毛利润",
                      "size": 40,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400
                    },
                    {
                      "text": "利润率 73%",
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
                  "x": 1393,
                  "top": 1087,
                  "anchor": "middle",
                  "lineGap": 12,
                  "lines": [
                    {
                      "text": "收入成本",
                      "size": 33,
                      "weight": 800
                    },
                    {
                      "text": "",
                      "size": 33,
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
                  "x": 1865,
                  "top": 270,
                  "anchor": "middle",
                  "lineGap": 11,
                  "lines": [
                    {
                      "text": "营业利润",
                      "size": 40,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400
                    },
                    {
                      "text": "利润率 8%",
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
            "operating_expenses": {
              "blocks": [
                {
                  "x": 1860,
                  "top": 896,
                  "anchor": "middle",
                  "lineGap": 12,
                  "lines": [
                    {
                      "text": "运营费用",
                      "size": 40,
                      "weight": 800
                    },
                    {
                      "text": "",
                      "size": 40,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "other": {
              "blocks": [
                {
                  "x": 2220,
                  "top": 458,
                  "anchor": "middle",
                  "lineGap": 11,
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
            "net_profit": {
              "blocks": [
                {
                  "x": 2505,
                  "top": 305,
                  "anchor": "middle",
                  "lineGap": 11,
                  "lines": [
                    {
                      "text": "净利润",
                      "size": 40,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400
                    },
                    {
                      "text": "利润率 9%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (100 个百分点)",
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
                  "x": 2505,
                  "top": 584,
                  "anchor": "middle",
                  "lineGap": 11,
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
            "rnd": {
              "blocks": [
                {
                  "x": 2505,
                  "top": 715,
                  "anchor": "middle",
                  "lineGap": 11,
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
                      "text": "占收入 35%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 +4 个百分点",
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
                  "x": 2505,
                  "top": 953,
                  "anchor": "middle",
                  "lineGap": 11,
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
                      "text": "占收入 17%",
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
            "sm": {
              "blocks": [
                {
                  "x": 2505,
                  "top": 1164,
                  "anchor": "middle",
                  "lineGap": 11,
                  "lines": [
                    {
                      "text": "销售与营销",
                      "size": 31,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 31,
                      "weight": 400
                    },
                    {
                      "text": "占收入 14%",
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
        "annotationsSvg": "<g><g><rect x=\"32\" y=\"1196\" width=\"210\" height=\"149\" rx=\"28\" fill=\"#57cc02\"/><text font-weight=\"800\" x=\"137\" y=\"1250\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">DAU</text><text data-operating-metric=\"dau\" x=\"137\" y=\"1288\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">65M</text><text x=\"137\" y=\"1320\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">同比 +29%</text></g><g><rect x=\"255\" y=\"1196\" width=\"210\" height=\"149\" rx=\"28\" fill=\"#57cc02\"/><text font-weight=\"800\" x=\"360\" y=\"1250\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">MAU</text><text data-operating-metric=\"mau\" x=\"360\" y=\"1288\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">153M</text><text x=\"360\" y=\"1320\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">同比 +13%</text></g><g><rect x=\"478\" y=\"1196\" width=\"353\" height=\"149\" rx=\"28\" fill=\"#57cc02\"/><text font-weight=\"800\" x=\"654.5\" y=\"1250\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">付费订阅用户</text><text data-operating-metric=\"paid_subscribers\" x=\"654.5\" y=\"1288\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">13.1M</text><text x=\"654.5\" y=\"1320\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">同比 +14%</text></g><g><rect x=\"844\" y=\"1196\" width=\"210\" height=\"149\" rx=\"28\" fill=\"#57cc02\"/><text font-weight=\"800\" x=\"949\" y=\"1250\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">预订额</text><text data-operating-metric=\"bookings\" x=\"949\" y=\"1288\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">$316M</text><text x=\"949\" y=\"1320\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">同比 +12%</text></g></g>"
      }
    }
  };
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
