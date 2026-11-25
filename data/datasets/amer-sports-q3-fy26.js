window.DATASETS = window.DATASETS || [];
{
  const d = {
    "key": "amer-sports-q3-fy26",
    "name": "Amer Sports · Q3 FY26",
    "company": "Amer Sports",
    "meta": {
      "company": "Amer Sports",
      "title": "Amer Sports Q3 FY26 Income Statement",
      "period": "Q3 FY26",
      "periodNote": "",
      "currency": "$",
      "unit": "M",
      "decimals": 0,
      "referenceImage": {
        "src": "input/processed/amer-sports-q3-fy26.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1334,
      "titleY": 199,
      "titleSize": 116,
      "titleWeight": 800,
      "titleTextLength": 2468,
      "hidePeriodStamp": true
    },
    "render": {
      "width": 2667,
      "height": 1500,
      "background": "#f2f2f2",
      "allowRasterAnnotations": true,
      "interfaceAudit": {
        "mode": "error",
        "fullFaceIds": [
          "revenue:left",
          "revenue:right",
          "gross_profit:right",
          "operating_profit:left",
          "operating_profit:right"
        ]
      },
      "titleColor": "#155077",
      "subtitleColor": "#666666",
      "noteColor": "#666666",
      "palette": {
        "source": {
          "node": "#011892",
          "label": "#011892"
        },
        "hub": {
          "node": "#004176",
          "label": "#004176"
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
        "source": "#8590c6",
        "hub": "#99cd99",
        "profit": "#99cd99",
        "cost": "#e08585"
      },
      "linkOpacity": 1,
      "type": {
        "name": 40,
        "value": 40,
        "note": 29,
        "lineGap": 9
      }
    },
    "annotationsSvg": "<g><path d=\"M879 1164 Q879 1144 899 1144 H954 L980 1092 L1006 1144 H1070 Q1090 1144 1090 1164 V1306 Q1090 1326 1070 1326 H899 Q879 1326 879 1306 Z\" fill=\"#f2f2f2\" stroke=\"#171717\" stroke-width=\"3\"/><text x=\"984\" y=\"1185\" text-anchor=\"middle\" font-size=\"31\" font-weight=\"800\" fill=\"#222\">Direct To</text><text x=\"984\" y=\"1226\" text-anchor=\"middle\" font-size=\"31\" font-weight=\"800\" fill=\"#222\">Consumer</text><text x=\"984\" y=\"1268\" text-anchor=\"middle\" font-size=\"31\" font-weight=\"800\" fill=\"#222\">36%</text><text x=\"984\" y=\"1301\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"400\" fill=\"#222\">(5pp) Y/Y</text></g>",
    "rasterAnnotations": [
      {
        "key": "amer-sports-company-logo",
        "href": "data/assets/raster-annotations/amer-sports/company-logo.png",
        "x": 746,
        "y": 234,
        "width": 454,
        "height": 230
      },
      {
        "key": "amer-sports-technical-apparel-brands",
        "href": "data/assets/raster-annotations/amer-sports/technical-apparel-brands.png",
        "x": 17,
        "y": 393,
        "width": 270,
        "height": 200
      },
      {
        "key": "amer-sports-outdoor-performance-salomon",
        "href": "data/assets/raster-annotations/amer-sports/outdoor-performance-salomon.png",
        "x": 18,
        "y": 807,
        "width": 180,
        "height": 106
      },
      {
        "key": "amer-sports-outdoor-performance-atomic-q3-fy26",
        "href": "data/assets/raster-annotations/amer-sports/outdoor-performance-atomic-q3-fy26.png",
        "x": 20,
        "y": 917,
        "width": 213,
        "height": 95
      },
      {
        "key": "amer-sports-ball-racquet-brands",
        "href": "data/assets/raster-annotations/amer-sports/ball-racquet-brands.png",
        "x": 17,
        "y": 1097,
        "width": 226,
        "height": 202
      }
    ],
    "layout": {
      "scale": 0.21113774663470405,
      "nodes": {
        "technical_apparel": {
          "x": 477,
          "y": 421,
          "width": 73,
          "height": 182
        },
        "outdoor_performance": {
          "x": 477,
          "y": 796,
          "width": 73,
          "height": 195
        },
        "ball_racquet": {
          "x": 477,
          "y": 1169,
          "width": 73,
          "height": 83
        },
        "revenue": {
          "x": 944.5,
          "y": 610.5,
          "width": 73,
          "height": 458
        },
        "gross_profit": {
          "x": 1411,
          "y": 505,
          "width": 73,
          "height": 272
        },
        "cost_of_revenue": {
          "x": 1411,
          "y": 1022.5,
          "width": 73,
          "height": 186
        },
        "operating_profit": {
          "x": 1878,
          "y": 400,
          "width": 73,
          "height": 72.5
        },
        "other": {
          "x": 1751,
          "y": 527.5,
          "width": 73,
          "height": 1.3
        },
        "operating_expenses": {
          "x": 1878,
          "y": 699,
          "width": 73,
          "height": 199
        },
        "net_profit": {
          "x": 2345,
          "y": 315.5,
          "width": 73,
          "height": 51
        },
        "tax": {
          "x": 2345,
          "y": 572.5,
          "width": 73,
          "height": 18.5
        },
        "finance": {
          "x": 2345,
          "y": 724,
          "width": 73,
          "height": 3
        },
        "sga": {
          "x": 2345,
          "y": 930.5,
          "width": 73,
          "height": 199
        }
      },
      "labels": {
        "technical_apparel": {
          "blocks": [
            {
              "x": 514,
              "top": 328,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#011892"
                },
                {
                  "text": "+26% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 458,
              "top": 461,
              "anchor": "end",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Technical",
                  "size": 40,
                  "weight": 800,
                  "color": "#011892"
                },
                {
                  "text": "Apparel",
                  "size": 40,
                  "weight": 800,
                  "color": "#011892"
                }
              ]
            }
          ]
        },
        "outdoor_performance": {
          "blocks": [
            {
              "x": 514,
              "top": 703,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#41545e"
                },
                {
                  "text": "+27% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 458,
              "top": 845,
              "anchor": "end",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Outdoor",
                  "size": 40,
                  "weight": 800,
                  "color": "#41545e"
                },
                {
                  "text": "Performance",
                  "size": 40,
                  "weight": 800,
                  "color": "#41545e"
                }
              ]
            }
          ]
        },
        "ball_racquet": {
          "blocks": [
            {
              "x": 514,
              "top": 1074,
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
                  "text": "+12% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 452,
              "top": 1165,
              "anchor": "end",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Ball",
                  "size": 40,
                  "weight": 800,
                  "color": "#000000"
                },
                {
                  "text": "& Racket",
                  "size": 40,
                  "weight": 800,
                  "color": "#000000"
                }
              ]
            }
          ]
        },
        "revenue": {
          "blocks": [
            {
              "x": 974,
              "top": 463,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Revenue",
                  "size": 40,
                  "weight": 800,
                  "color": "#004176"
                },
                {
                  "text": "$2,169M",
                  "size": 40,
                  "weight": 400,
                  "color": "#004176"
                },
                {
                  "text": "+24% Y/Y",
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
              "x": 1436,
              "top": 321,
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
                  "text": "$1,287M",
                  "size": 40,
                  "weight": 400,
                  "color": "#008f51"
                },
                {
                  "text": "59% margin",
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
        "cost_of_revenue": {
          "blocks": [
            {
              "x": 1448,
              "top": 1228,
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
              "x": 1911,
              "top": 217,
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
                  "text": "16% margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+3pp Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "other": {
          "blocks": [
            {
              "x": 1790,
              "top": 548,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Other",
                  "size": 32,
                  "weight": 800,
                  "color": "#008f51"
                },
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400,
                  "color": "#008f51"
                }
              ]
            }
          ]
        },
        "operating_expenses": {
          "blocks": [
            {
              "x": 1911,
              "top": 919,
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
                  "size": 40,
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
              "x": 2541,
              "top": 292,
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
                  "text": "11% margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+3pp Y/Y",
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
              "x": 2541,
              "top": 546,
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
              "x": 2541,
              "top": 691,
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
        "sga": {
          "blocks": [
            {
              "x": 2541,
              "top": 993,
              "anchor": "middle",
              "lineGap": 8,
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
                }
              ]
            }
          ]
        }
      }
    },
    "nodes": [
      {
        "id": "technical_apparel",
        "label": [
          "Technical",
          "Apparel"
        ],
        "value": 861.2,
        "col": 0,
        "order": 0,
        "type": "source",
        "color": "#011993",
        "labelColor": "#011892",
        "linkTint": "#8590c6",
        "notes": [
          "+26% Y/Y"
        ]
      },
      {
        "id": "outdoor_performance",
        "label": [
          "Outdoor",
          "Performance"
        ],
        "value": 916.7,
        "col": 0,
        "order": 1,
        "type": "source",
        "color": "#42555f",
        "labelColor": "#41545e",
        "linkTint": "#a3abaf",
        "notes": [
          "+27% Y/Y"
        ]
      },
      {
        "id": "ball_racquet",
        "label": [
          "Ball",
          "& Racket"
        ],
        "value": 391.3,
        "col": 0,
        "order": 2,
        "type": "source",
        "color": "#000000",
        "labelColor": "#000000",
        "linkTint": "#858585",
        "notes": [
          "+12% Y/Y"
        ]
      },
      {
        "id": "revenue",
        "label": [
          "Revenue"
        ],
        "value": 2169.2,
        "col": 1,
        "order": 0,
        "type": "hub",
        "color": "#004276",
        "labelColor": "#004176",
        "linkTint": "#99cd99",
        "notes": [
          "+24% Y/Y"
        ]
      },
      {
        "id": "gross_profit",
        "label": [
          "Gross profit"
        ],
        "value": 1286.7,
        "col": 2,
        "order": 0,
        "type": "profit",
        "color": "#2ca02c",
        "labelColor": "#008f51",
        "linkTint": "#99cd99",
        "notes": [
          "59% margin",
          "+2pp Y/Y"
        ]
      },
      {
        "id": "cost_of_revenue",
        "label": [
          "Cost of",
          "revenue"
        ],
        "value": 882.5,
        "col": 2,
        "order": 1,
        "type": "cost",
        "color": "#cc0000",
        "labelColor": "#941100",
        "linkTint": "#e08585",
        "notes": []
      },
      {
        "id": "operating_profit",
        "label": [
          "Operating profit"
        ],
        "value": 342.3,
        "col": 3,
        "order": 0,
        "type": "profit",
        "color": "#2ca02c",
        "labelColor": "#008f51",
        "linkTint": "#99cd99",
        "notes": [
          "16% margin",
          "+3pp Y/Y"
        ]
      },
      {
        "id": "other",
        "label": [
          "Other"
        ],
        "value": 1.9,
        "col": 3,
        "order": 1,
        "type": "profit",
        "color": "#9ac49a",
        "labelColor": "#008f51",
        "linkTint": "#99cd99",
        "notes": []
      },
      {
        "id": "operating_expenses",
        "label": [
          "Operating",
          "expenses"
        ],
        "value": 946.3,
        "col": 3,
        "order": 2,
        "type": "cost",
        "color": "#cc0000",
        "labelColor": "#941100",
        "linkTint": "#e08585",
        "notes": []
      },
      {
        "id": "net_profit",
        "label": [
          "Net profit"
        ],
        "value": 244.1,
        "col": 4,
        "order": 0,
        "type": "profit",
        "color": "#2ca02c",
        "labelColor": "#008f51",
        "linkTint": "#99cd99",
        "notes": [
          "11% margin",
          "+3pp Y/Y"
        ]
      },
      {
        "id": "tax",
        "label": [
          "Tax"
        ],
        "value": 83.9,
        "col": 4,
        "order": 1,
        "type": "cost",
        "color": "#cc0000",
        "labelColor": "#941100",
        "linkTint": "#e08585",
        "notes": []
      },
      {
        "id": "finance",
        "label": [
          "Finance"
        ],
        "value": 14.3,
        "col": 4,
        "order": 2,
        "type": "cost",
        "color": "#cc0000",
        "labelColor": "#941100",
        "linkTint": "#e08585",
        "notes": []
      },
      {
        "id": "sga",
        "label": [
          "SG&A"
        ],
        "value": 946.3,
        "col": 4,
        "order": 3,
        "type": "cost",
        "color": "#cc0000",
        "labelColor": "#941100",
        "linkTint": "#e08585",
        "notes": []
      }
    ],
    "links": [
      {
        "source": "technical_apparel",
        "target": "revenue",
        "value": 861.2,
        "sourceWidth": 182,
        "targetWidth": 182.0,
        "y0": 512.0,
        "y1": 701.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#8590c6"
      },
      {
        "source": "outdoor_performance",
        "target": "revenue",
        "value": 916.7,
        "sourceWidth": 195,
        "targetWidth": 193.5,
        "y0": 893.5,
        "y1": 889.25,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#a3abaf"
      },
      {
        "source": "ball_racquet",
        "target": "revenue",
        "value": 391.3,
        "sourceWidth": 83,
        "targetWidth": 82.5,
        "y0": 1210.5,
        "y1": 1027.25,
        "sourceOrder": 0,
        "targetOrder": 2,
        "linkTint": "#858585"
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 1286.7,
        "sourceWidth": 272.0,
        "targetWidth": 272,
        "y0": 746.5,
        "y1": 641.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "revenue",
        "target": "cost_of_revenue",
        "value": 882.5,
        "sourceWidth": 186.0,
        "targetWidth": 186.0,
        "y0": 975.5,
        "y1": 1115.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 340.4,
        "sourceWidth": 72,
        "targetWidth": 70.5,
        "y0": 541.0,
        "y1": 435.25,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 946.3,
        "sourceWidth": 200,
        "targetWidth": 199,
        "y0": 677.0,
        "y1": 798.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "other",
        "target": "operating_profit",
        "value": 1.9,
        "sourceWidth": 1.2999999999999545,
        "targetWidth": 2.0,
        "y0": 528.15,
        "y1": 471.5,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#99cd99",
        "curve": {
          "c1x": 1850,
          "c1y": 528.15,
          "c2x": 1850,
          "c2y": 471.5
        }
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 244.1,
        "sourceWidth": 51.5,
        "targetWidth": 51.0,
        "y0": 425.75,
        "y1": 341.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "operating_profit",
        "target": "tax",
        "value": 83.9,
        "sourceWidth": 19.0,
        "targetWidth": 18.5,
        "y0": 461.0,
        "y1": 581.75,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_profit",
        "target": "finance",
        "value": 14.3,
        "sourceWidth": 2.0,
        "targetWidth": 3,
        "y0": 471.5,
        "y1": 725.5,
        "sourceOrder": 2,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "sga",
        "value": 946.3,
        "sourceWidth": 199,
        "targetWidth": 199.0,
        "y0": 798.5,
        "y1": 1030.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#e08585"
      }
    ],
    "i18n": {
      "zh": {
        "name": "亚玛芬体育 · 2026 财年第三季度",
        "meta": {
          "title": "亚玛芬体育 2026 财年第三季度利润表",
          "period": "2026 财年第三季度",
          "periodNote": "",
          "titleSize": 106,
          "titleTextLength": 1850
        },
        "nodes": {
          "technical_apparel": {
            "label": [
              "技术服饰"
            ],
            "notes": [
              "同比 +26%"
            ]
          },
          "outdoor_performance": {
            "label": [
              "户外运动"
            ],
            "notes": [
              "同比 +27%"
            ]
          },
          "ball_racquet": {
            "label": [
              "球类与球拍"
            ],
            "notes": [
              "同比 +12%"
            ]
          },
          "revenue": {
            "label": [
              "收入"
            ],
            "notes": [
              "同比 +24%"
            ]
          },
          "gross_profit": {
            "label": [
              "毛利润"
            ],
            "notes": [
              "利润率 59%",
              "同比 +2 个百分点"
            ]
          },
          "cost_of_revenue": {
            "label": [
              "收入",
              "成本"
            ],
            "notes": []
          },
          "operating_profit": {
            "label": [
              "营业利润"
            ],
            "notes": [
              "利润率 16%",
              "同比 +3 个百分点"
            ]
          },
          "other": {
            "label": [
              "其他"
            ],
            "notes": []
          },
          "operating_expenses": {
            "label": [
              "营业",
              "费用"
            ],
            "notes": []
          },
          "net_profit": {
            "label": [
              "净利润"
            ],
            "notes": [
              "利润率 11%",
              "同比 +3 个百分点"
            ]
          },
          "tax": {
            "label": [
              "税费"
            ],
            "notes": []
          },
          "finance": {
            "label": [
              "财务费用"
            ],
            "notes": []
          },
          "sga": {
            "label": [
              "销售及管理费用"
            ],
            "notes": []
          }
        },
        "layout": {
          "labels": {
            "technical_apparel": {
              "blocks": [
                {
                  "x": 514,
                  "top": 328,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#011892"
                    },
                    {
                      "text": "同比 +26%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 458,
                  "top": 487.5,
                  "anchor": "end",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "技术服饰",
                      "size": 40,
                      "weight": 800,
                      "color": "#011892"
                    }
                  ]
                }
              ]
            },
            "outdoor_performance": {
              "blocks": [
                {
                  "x": 514,
                  "top": 703,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#41545e"
                    },
                    {
                      "text": "同比 +27%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 458,
                  "top": 870,
                  "anchor": "end",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "户外运动",
                      "size": 40,
                      "weight": 800,
                      "color": "#41545e"
                    }
                  ]
                }
              ]
            },
            "ball_racquet": {
              "blocks": [
                {
                  "x": 514,
                  "top": 1074,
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
                      "text": "同比 +12%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 452,
                  "top": 1185,
                  "anchor": "end",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "球类与球拍",
                      "size": 40,
                      "weight": 800,
                      "color": "#000000"
                    }
                  ]
                }
              ]
            },
            "revenue": {
              "blocks": [
                {
                  "x": 974,
                  "top": 463,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 40,
                      "weight": 800,
                      "color": "#004176"
                    },
                    {
                      "text": "$2,169M",
                      "size": 40,
                      "weight": 400,
                      "color": "#004176"
                    },
                    {
                      "text": "同比 +24%",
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
                  "x": 1436,
                  "top": 321,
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
                      "text": "$1,287M",
                      "size": 40,
                      "weight": 400,
                      "color": "#008f51"
                    },
                    {
                      "text": "利润率 59%",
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
            "cost_of_revenue": {
              "blocks": [
                {
                  "x": 1448,
                  "top": 1228,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "收入",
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
                  "x": 1911,
                  "top": 217,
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
                      "text": "利润率 16%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 +3 个百分点",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "other": {
              "blocks": [
                {
                  "x": 1790,
                  "top": 548,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "其他",
                      "size": 32,
                      "weight": 800,
                      "color": "#008f51"
                    },
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400,
                      "color": "#008f51"
                    }
                  ]
                }
              ]
            },
            "operating_expenses": {
              "blocks": [
                {
                  "x": 1911,
                  "top": 919,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "营业",
                      "size": 40,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "费用",
                      "size": 40,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "$value",
                      "size": 40,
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
                  "x": 2541,
                  "top": 292,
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
                      "text": "利润率 11%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 +3 个百分点",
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
                  "x": 2541,
                  "top": 546,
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
                  "x": 2541,
                  "top": 691,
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
            "sga": {
              "blocks": [
                {
                  "x": 2541,
                  "top": 993,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "销售及管理费用",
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
        "annotationsSvg": "<g><path d=\"M879 1164 Q879 1144 899 1144 H954 L980 1092 L1006 1144 H1070 Q1090 1144 1090 1164 V1306 Q1090 1326 1070 1326 H899 Q879 1326 879 1306 Z\" fill=\"#f2f2f2\" stroke=\"#171717\" stroke-width=\"3\"/><text x=\"984\" y=\"1185\" text-anchor=\"middle\" font-size=\"31\" font-weight=\"800\" fill=\"#222\">直面消费者</text><text x=\"984\" y=\"1226\" text-anchor=\"middle\" font-size=\"31\" font-weight=\"800\" fill=\"#222\">销售占比</text><text x=\"984\" y=\"1268\" text-anchor=\"middle\" font-size=\"31\" font-weight=\"800\" fill=\"#222\">36%</text><text x=\"984\" y=\"1301\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"400\" fill=\"#222\">同比下降 5 个百分点</text></g>"
      }
    }
  };
  window.DATASETS.push(d);
}
