(function () {
  const d = {
    "key": "ferrari-q3-fy26",
    "name": "Ferrari · Q3 FY26",
    "company": "Ferrari",
    "meta": {
      "company": "Ferrari",
      "title": "Ferrari Q3 FY26 Income Statement",
      "currency": "€",
      "unit": "B",
      "decimals": 1,
      "referenceImage": {
        "src": "input/processed/ferrari-q3-fy26.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1335,
      "titleY": 198,
      "titleSize": 120,
      "titleWeight": 800,
      "titleTextLength": 2146
    },
    "render": {
      "width": 2667,
      "height": 1500,
      "background": "#f2f2f2",
      "allowRasterAnnotations": true,
      "interfaceAudit": {
        "mode": "error"
      },
      "titleColor": "#155077",
      "subtitleColor": "#4b4b4b",
      "noteColor": "#4b4b4b",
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
      "linkTint": {
        "source": "#858585",
        "hub": null,
        "profit": "#99cd99",
        "cost": "#e08585"
      },
      "linkOpacity": 1,
      "type": {
        "name": 40,
        "value": 40,
        "note": 28,
        "lineGap": 8
      }
    },
    "rasterAnnotations": [
      {
        "key": "ferrari-company-crest-and-wordmark",
        "href": "data/assets/raster-annotations/ferrari/company-crest-and-wordmark-q4-fy25.png",
        "x": 813,
        "y": 234,
        "width": 342,
        "height": 340
      },
      {
        "key": "ferrari-cars-and-spare-parts",
        "href": "data/assets/raster-annotations/ferrari/cars-and-spare-parts-q4-fy25.png",
        "x": 190,
        "y": 587,
        "width": 252,
        "height": 96
      },
      {
        "key": "ferrari-sponsorships-commercial-brands",
        "href": "data/assets/raster-annotations/ferrari/sponsorships-commercial-brands-q4-fy25.png",
        "x": 174,
        "y": 893,
        "width": 246,
        "height": 92
      },
      {
        "key": "ferrari-other-engine",
        "href": "data/assets/raster-annotations/ferrari/other-engine-q4-fy25.png",
        "x": 95,
        "y": 1147,
        "width": 166,
        "height": 144
      }
    ],
    "nodes": [
      {
        "id": "cars_and_spare_parts",
        "label": [
          "Cars and",
          "spare parts"
        ],
        "value": 1.6,
        "valueText": "€1.6B",
        "type": "source",
        "col": 0,
        "order": 0,
        "color": "#000000",
        "labelColor": "#000000",
        "notes": [
          "+7% Y/Y"
        ]
      },
      {
        "id": "sponsorships_commercial_brands",
        "label": [
          "Sponsorships,",
          "commercial & brands"
        ],
        "value": 0.2,
        "valueText": "€0.2B",
        "type": "source",
        "col": 0,
        "order": 1,
        "color": "#000000",
        "labelColor": "#000000",
        "notes": [
          "+4% Y/Y"
        ]
      },
      {
        "id": "other",
        "label": "Other",
        "value": 0.1,
        "valueText": "€0.1B",
        "type": "source",
        "col": 0,
        "order": 2,
        "color": "#000000",
        "labelColor": "#000000",
        "notes": [
          "+18% Y/Y"
        ]
      },
      {
        "id": "revenue",
        "label": "Revenue",
        "value": 1.9,
        "valueText": "€1.9B",
        "type": "hub",
        "col": 1,
        "order": 0,
        "color": "#000000",
        "labelColor": "#000000",
        "notes": [
          "+7% Y/Y"
        ]
      },
      {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 1.0,
        "valueText": "€1.0B",
        "type": "profit",
        "col": 2,
        "order": 0,
        "color": "#2ca02c",
        "labelColor": "#008f51",
        "notes": [
          "52% margin",
          "+2pp Y/Y"
        ]
      },
      {
        "id": "cost_of_sales",
        "label": "Cost of sales",
        "value": 0.9,
        "valueText": "(€0.9B)",
        "type": "cost",
        "col": 2,
        "order": 1,
        "color": "#cc0000",
        "labelColor": "#941100"
      },
      {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 0.6,
        "valueText": "€0.6B",
        "type": "profit",
        "col": 3,
        "order": 0,
        "color": "#2ca02c",
        "labelColor": "#008f51",
        "notes": [
          "30% margin",
          "+1pp Y/Y"
        ]
      },
      {
        "id": "operating_expenses",
        "label": [
          "Operating",
          "expenses"
        ],
        "value": 0.4,
        "valueText": "(€0.4B)",
        "type": "cost",
        "col": 3,
        "order": 1,
        "color": "#cc0000",
        "labelColor": "#941100"
      },
      {
        "id": "net_profit",
        "label": "Net profit",
        "value": 0.4,
        "valueText": "€0.4B",
        "type": "profit",
        "col": 4,
        "order": 0,
        "color": "#2ca02c",
        "labelColor": "#008f51",
        "notes": [
          "23% margin",
          "+1pp Y/Y"
        ]
      },
      {
        "id": "tax",
        "label": "Tax",
        "value": 0.1,
        "valueText": "(€0.1B)",
        "type": "cost",
        "col": 4,
        "order": 1,
        "color": "#cc0000",
        "labelColor": "#941100"
      },
      {
        "id": "finance",
        "label": "Finance",
        "value": 0.003,
        "valueText": "(€3M)",
        "type": "cost",
        "col": 4,
        "order": 2,
        "color": "#e0cdcd",
        "labelColor": "#941100"
      },
      {
        "id": "rnd",
        "label": "R&D",
        "value": 0.3,
        "valueText": "(€0.3B)",
        "type": "cost",
        "col": 4,
        "order": 3,
        "color": "#cc0000",
        "labelColor": "#941100",
        "notes": [
          "13% of revenue",
          "+1pp Y/Y"
        ]
      },
      {
        "id": "sga",
        "label": "SG&A",
        "value": 0.2,
        "valueText": "(€0.2B)",
        "type": "cost",
        "col": 4,
        "order": 4,
        "color": "#cc0000",
        "labelColor": "#941100",
        "notes": [
          "9% of revenue",
          "+0pp Y/Y"
        ]
      },
      {
        "id": "other_opex",
        "label": "Other",
        "value": 0.008,
        "valueText": "(€8M)",
        "type": "cost",
        "col": 4,
        "order": 5,
        "color": "#ab4d4d",
        "labelColor": "#941100"
      }
    ],
    "links": [
      {
        "source": "cars_and_spare_parts",
        "target": "revenue",
        "value": 1.6,
        "sourceWidth": 268,
        "targetWidth": 267.5,
        "y0": 692.0,
        "y1": 867.25,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#858585"
      },
      {
        "source": "sponsorships_commercial_brands",
        "target": "revenue",
        "value": 0.2,
        "sourceWidth": 37,
        "targetWidth": 38,
        "y0": 1030.5,
        "y1": 1020.0,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#858585"
      },
      {
        "source": "other",
        "target": "revenue",
        "value": 0.1,
        "sourceWidth": 15.0,
        "targetWidth": 15.5,
        "y0": 1242.0,
        "y1": 1046.75,
        "sourceOrder": 0,
        "targetOrder": 2,
        "linkTint": "#858585"
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 1.0,
        "sourceWidth": 168.0,
        "targetWidth": 168.0,
        "y0": 817.5,
        "y1": 702.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "revenue",
        "target": "cost_of_sales",
        "value": 0.9,
        "sourceWidth": 153.0,
        "targetWidth": 152.5,
        "y0": 978.0,
        "y1": 1072.75,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 0.6,
        "sourceWidth": 95.5,
        "targetWidth": 95.5,
        "y0": 666.25,
        "y1": 585.25,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 0.4,
        "sourceWidth": 72.5,
        "targetWidth": 73,
        "y0": 750.25,
        "y1": 863.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 0.4,
        "sourceWidth": 73.5,
        "targetWidth": 73,
        "y0": 574.25,
        "y1": 477.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "operating_profit",
        "target": "tax",
        "value": 0.1,
        "sourceWidth": 20.5,
        "targetWidth": 21.5,
        "y0": 621.25,
        "y1": 716.25,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_profit",
        "target": "finance",
        "value": 0.003,
        "sourceWidth": 1.5,
        "targetWidth": 2.2000000000000455,
        "y0": 632.25,
        "y1": 814.9,
        "sourceOrder": 2,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "rnd",
        "value": 0.3,
        "sourceWidth": 43,
        "targetWidth": 42,
        "y0": 848.5,
        "y1": 998.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "sga",
        "value": 0.2,
        "sourceWidth": 28.5,
        "targetWidth": 29,
        "y0": 884.25,
        "y1": 1160.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "other_opex",
        "value": 0.008,
        "sourceWidth": 1.5,
        "targetWidth": 2.2999999999999545,
        "y0": 899.25,
        "y1": 1327.65,
        "sourceOrder": 2,
        "targetOrder": 0,
        "linkTint": "#e08585"
      }
    ],
    "layout": {
      "scale": 169,
      "nodes": {
        "cars_and_spare_parts": {
          "x": 487,
          "y": 558,
          "width": 73,
          "height": 268
        },
        "sponsorships_commercial_brands": {
          "x": 487,
          "y": 1012,
          "width": 73,
          "height": 37
        },
        "other": {
          "x": 487,
          "y": 1234.5,
          "width": 73,
          "height": 15
        },
        "revenue": {
          "x": 956.5,
          "y": 733.5,
          "width": 73,
          "height": 321
        },
        "gross_profit": {
          "x": 1418.5,
          "y": 618.5,
          "width": 73,
          "height": 168
        },
        "cost_of_sales": {
          "x": 1421,
          "y": 996.5,
          "width": 73,
          "height": 152.5
        },
        "operating_profit": {
          "x": 1888.5,
          "y": 537.5,
          "width": 73,
          "height": 95.5
        },
        "operating_expenses": {
          "x": 1888.5,
          "y": 827,
          "width": 73,
          "height": 73
        },
        "net_profit": {
          "x": 2355,
          "y": 441,
          "width": 73,
          "height": 73
        },
        "tax": {
          "x": 2355,
          "y": 705.5,
          "width": 73,
          "height": 21.5
        },
        "finance": {
          "x": 2355,
          "y": 813.8,
          "width": 73,
          "height": 2.2
        },
        "rnd": {
          "x": 2355,
          "y": 977,
          "width": 73,
          "height": 42
        },
        "sga": {
          "x": 2355,
          "y": 1146,
          "width": 73,
          "height": 29
        },
        "other_opex": {
          "x": 2355,
          "y": 1326.5,
          "width": 73,
          "height": 2.3
        }
      },
      "labels": {
        "cars_and_spare_parts": {
          "blocks": [
            {
              "x": 520,
              "top": 464,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#000000"
                },
                {
                  "text": "+7% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#4b4b4b"
                }
              ]
            },
            {
              "x": 439,
              "top": 703,
              "anchor": "end",
              "lineGap": 10,
              "lines": [
                {
                  "text": "Cars and",
                  "size": 40,
                  "weight": 800,
                  "color": "#000000"
                },
                {
                  "text": "spare parts",
                  "size": 40,
                  "weight": 800,
                  "color": "#000000"
                }
              ],
              "semanticRole": "reference-offset-side-label"
            }
          ]
        },
        "sponsorships_commercial_brands": {
          "blocks": [
            {
              "x": 520,
              "top": 916,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#000000"
                },
                {
                  "text": "+4% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#4b4b4b"
                }
              ]
            },
            {
              "x": 444,
              "top": 990,
              "anchor": "end",
              "lineGap": 10,
              "lines": [
                {
                  "text": "Sponsorships,",
                  "size": 40,
                  "weight": 800,
                  "color": "#000000"
                },
                {
                  "text": "commercial & brands",
                  "size": 40,
                  "weight": 800,
                  "color": "#000000"
                }
              ],
              "semanticRole": "reference-offset-side-label"
            }
          ]
        },
        "other": {
          "blocks": [
            {
              "x": 528,
              "top": 1140,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#000000"
                },
                {
                  "text": "+18% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#4b4b4b"
                }
              ]
            },
            {
              "x": 438,
              "top": 1224,
              "anchor": "end",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Other",
                  "size": 40,
                  "weight": 800,
                  "color": "#000000"
                }
              ],
              "semanticRole": "reference-offset-side-label"
            }
          ]
        },
        "revenue": {
          "blocks": [
            {
              "x": 986,
              "top": 588,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Revenue",
                  "size": 40,
                  "weight": 800,
                  "color": "#000000"
                },
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#000000"
                },
                {
                  "text": "+7% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#4b4b4b"
                }
              ]
            }
          ]
        },
        "gross_profit": {
          "blocks": [
            {
              "x": 1455,
              "top": 433,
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
                  "size": 40,
                  "weight": 400,
                  "color": "#008f51"
                },
                {
                  "text": "52% margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#4b4b4b"
                },
                {
                  "text": "+2pp Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#4b4b4b"
                }
              ]
            }
          ]
        },
        "cost_of_sales": {
          "blocks": [
            {
              "x": 1457,
              "top": 1168,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Cost of sales",
                  "size": 35,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 35,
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
              "x": 1927,
              "top": 353,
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
                  "size": 40,
                  "weight": 400,
                  "color": "#008f51"
                },
                {
                  "text": "30% margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#4b4b4b"
                },
                {
                  "text": "+1pp Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#4b4b4b"
                }
              ]
            }
          ]
        },
        "operating_expenses": {
          "blocks": [
            {
              "x": 1926,
              "top": 918,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Operating",
                  "size": 35,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "expenses",
                  "size": 35,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 35,
                  "weight": 400,
                  "color": "#941100"
                }
              ]
            }
          ]
        },
        "net_profit": {
          "blocks": [
            {
              "x": 2548,
              "top": 426,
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
                  "size": 40,
                  "weight": 400,
                  "color": "#008f51"
                },
                {
                  "text": "23% margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#4b4b4b"
                },
                {
                  "text": "+1pp Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#4b4b4b"
                }
              ]
            }
          ]
        },
        "tax": {
          "blocks": [
            {
              "x": 2549,
              "top": 682,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Tax",
                  "size": 32,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400,
                  "color": "#941100"
                }
              ]
            }
          ]
        },
        "finance": {
          "blocks": [
            {
              "x": 2549,
              "top": 782,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Finance",
                  "size": 32,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400,
                  "color": "#941100"
                }
              ]
            }
          ]
        },
        "rnd": {
          "blocks": [
            {
              "x": 2543,
              "top": 955,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "R&D",
                  "size": 32,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400,
                  "color": "#941100"
                },
                {
                  "text": "13% of revenue",
                  "size": 28,
                  "weight": 400,
                  "color": "#4b4b4b"
                },
                {
                  "text": "+1pp Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#4b4b4b"
                }
              ]
            }
          ]
        },
        "sga": {
          "blocks": [
            {
              "x": 2543,
              "top": 1128,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "SG&A",
                  "size": 32,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400,
                  "color": "#941100"
                },
                {
                  "text": "9% of revenue",
                  "size": 28,
                  "weight": 400,
                  "color": "#4b4b4b"
                },
                {
                  "text": "+0pp Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#4b4b4b"
                }
              ]
            }
          ]
        },
        "other_opex": {
          "blocks": [
            {
              "x": 2538,
              "top": 1292,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "Other",
                  "size": 32,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400,
                  "color": "#941100"
                }
              ]
            }
          ]
        }
      }
    },
    "i18n": {
      "zh": {
        "name": "法拉利 · 2026 财年第三季度",
        "meta": {
          "title": "法拉利 2026 财年第三季度利润表",
          "titleTextLength": 1760
        },
        "nodes": {
          "cars_and_spare_parts": {
            "label": [
              "汽车及",
              "零部件"
            ],
            "notes": [
              "同比 +7%"
            ]
          },
          "sponsorships_commercial_brands": {
            "label": [
              "赞助、商业",
              "与品牌"
            ],
            "notes": [
              "同比 +4%"
            ]
          },
          "other": {
            "label": "其他",
            "notes": [
              "同比 +18%"
            ]
          },
          "revenue": {
            "label": "收入",
            "notes": [
              "同比 +7%"
            ]
          },
          "gross_profit": {
            "label": "毛利润",
            "notes": [
              "利润率 52%",
              "同比 +2 个百分点"
            ]
          },
          "cost_of_sales": {
            "label": "销售成本"
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 30%",
              "同比 +1 个百分点"
            ]
          },
          "operating_expenses": {
            "label": [
              "营业",
              "费用"
            ]
          },
          "net_profit": {
            "label": "净利润",
            "notes": [
              "利润率 23%",
              "同比 +1 个百分点"
            ]
          },
          "tax": {
            "label": "税费"
          },
          "finance": {
            "label": "财务费用"
          },
          "rnd": {
            "label": "研发",
            "notes": [
              "占收入 13%",
              "同比 +1 个百分点"
            ]
          },
          "sga": {
            "label": "销售管理费用",
            "notes": [
              "占收入 9%",
              "同比 +0 个百分点"
            ]
          },
          "other_opex": {
            "label": "其他"
          }
        },
        "layout": {
          "labels": {
            "cars_and_spare_parts": {
              "blocks": [
                {
                  "x": 520,
                  "top": 464,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#000000"
                    },
                    {
                      "text": "同比 +7%",
                      "size": 28,
                      "weight": 400,
                      "color": "#4b4b4b"
                    }
                  ]
                },
                {
                  "x": 439,
                  "top": 703,
                  "anchor": "end",
                  "lineGap": 10,
                  "lines": [
                    {
                      "text": "汽车及",
                      "size": 40,
                      "weight": 800,
                      "color": "#000000"
                    },
                    {
                      "text": "零部件",
                      "size": 40,
                      "weight": 800,
                      "color": "#000000"
                    }
                  ],
                  "semanticRole": "reference-offset-side-label"
                }
              ]
            },
            "sponsorships_commercial_brands": {
              "blocks": [
                {
                  "x": 520,
                  "top": 916,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#000000"
                    },
                    {
                      "text": "同比 +4%",
                      "size": 28,
                      "weight": 400,
                      "color": "#4b4b4b"
                    }
                  ]
                },
                {
                  "x": 444,
                  "top": 990,
                  "anchor": "end",
                  "lineGap": 10,
                  "lines": [
                    {
                      "text": "赞助、商业",
                      "size": 40,
                      "weight": 800,
                      "color": "#000000"
                    },
                    {
                      "text": "与品牌",
                      "size": 40,
                      "weight": 800,
                      "color": "#000000"
                    }
                  ],
                  "semanticRole": "reference-offset-side-label"
                }
              ]
            },
            "other": {
              "blocks": [
                {
                  "x": 528,
                  "top": 1140,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#000000"
                    },
                    {
                      "text": "同比 +18%",
                      "size": 28,
                      "weight": 400,
                      "color": "#4b4b4b"
                    }
                  ]
                },
                {
                  "x": 438,
                  "top": 1224,
                  "anchor": "end",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "其他",
                      "size": 40,
                      "weight": 800,
                      "color": "#000000"
                    }
                  ],
                  "semanticRole": "reference-offset-side-label"
                }
              ]
            },
            "revenue": {
              "blocks": [
                {
                  "x": 986,
                  "top": 588,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 40,
                      "weight": 800,
                      "color": "#000000"
                    },
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#000000"
                    },
                    {
                      "text": "同比 +7%",
                      "size": 28,
                      "weight": 400,
                      "color": "#4b4b4b"
                    }
                  ]
                }
              ]
            },
            "gross_profit": {
              "blocks": [
                {
                  "x": 1455,
                  "top": 433,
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
                      "size": 40,
                      "weight": 400,
                      "color": "#008f51"
                    },
                    {
                      "text": "利润率 52%",
                      "size": 28,
                      "weight": 400,
                      "color": "#4b4b4b"
                    },
                    {
                      "text": "同比 +2 个百分点",
                      "size": 28,
                      "weight": 400,
                      "color": "#4b4b4b"
                    }
                  ]
                }
              ]
            },
            "cost_of_sales": {
              "blocks": [
                {
                  "x": 1457,
                  "top": 1168,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "销售成本",
                      "size": 35,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "$value",
                      "size": 35,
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
                  "x": 1927,
                  "top": 353,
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
                      "size": 40,
                      "weight": 400,
                      "color": "#008f51"
                    },
                    {
                      "text": "利润率 30%",
                      "size": 28,
                      "weight": 400,
                      "color": "#4b4b4b"
                    },
                    {
                      "text": "同比 +1 个百分点",
                      "size": 28,
                      "weight": 400,
                      "color": "#4b4b4b"
                    }
                  ]
                }
              ]
            },
            "operating_expenses": {
              "blocks": [
                {
                  "x": 1926,
                  "top": 918,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "营业",
                      "size": 35,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "费用",
                      "size": 35,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "$value",
                      "size": 35,
                      "weight": 400,
                      "color": "#941100"
                    }
                  ]
                }
              ]
            },
            "net_profit": {
              "blocks": [
                {
                  "x": 2548,
                  "top": 426,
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
                      "size": 40,
                      "weight": 400,
                      "color": "#008f51"
                    },
                    {
                      "text": "利润率 23%",
                      "size": 28,
                      "weight": 400,
                      "color": "#4b4b4b"
                    },
                    {
                      "text": "同比 +1 个百分点",
                      "size": 28,
                      "weight": 400,
                      "color": "#4b4b4b"
                    }
                  ]
                }
              ]
            },
            "tax": {
              "blocks": [
                {
                  "x": 2549,
                  "top": 682,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "税费",
                      "size": 32,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400,
                      "color": "#941100"
                    }
                  ]
                }
              ]
            },
            "finance": {
              "blocks": [
                {
                  "x": 2549,
                  "top": 782,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "财务费用",
                      "size": 32,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400,
                      "color": "#941100"
                    }
                  ]
                }
              ]
            },
            "rnd": {
              "blocks": [
                {
                  "x": 2543,
                  "top": 955,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "研发",
                      "size": 32,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400,
                      "color": "#941100"
                    },
                    {
                      "text": "占收入 13%",
                      "size": 28,
                      "weight": 400,
                      "color": "#4b4b4b"
                    },
                    {
                      "text": "同比 +1 个百分点",
                      "size": 28,
                      "weight": 400,
                      "color": "#4b4b4b"
                    }
                  ]
                }
              ]
            },
            "sga": {
              "blocks": [
                {
                  "x": 2543,
                  "top": 1128,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "销售管理费用",
                      "size": 32,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400,
                      "color": "#941100"
                    },
                    {
                      "text": "占收入 9%",
                      "size": 28,
                      "weight": 400,
                      "color": "#4b4b4b"
                    },
                    {
                      "text": "同比 +0 个百分点",
                      "size": 28,
                      "weight": 400,
                      "color": "#4b4b4b"
                    }
                  ]
                }
              ]
            },
            "other_opex": {
              "blocks": [
                {
                  "x": 2538,
                  "top": 1292,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "其他",
                      "size": 32,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400,
                      "color": "#941100"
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
  (window.DATASETS = window.DATASETS || []).push(d);
})();
