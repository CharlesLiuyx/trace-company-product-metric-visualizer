(function () {
  const d = {
  "key": "fiserv-q3-fy26",
  "name": "Fiserv · Q3 FY26",
  "company": "Fiserv",
  "meta": {
    "company": "Fiserv",
    "title": "Fiserv Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "hidePeriodStamp": true,
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/fiserv-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334,
    "titleY": 186,
    "titleSize": 124,
    "titleWeight": 800,
    "titleTextLength": 2090
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "nodeRadius": 0,
    "titleColor": "#155077",
    "noteColor": "#666666",
    "interfaceAudit": {
      "mode": "error",
      "fullFaceIds": [
        "merchants_solutions:right",
        "financial_solutions:right",
        "corporate:right",
        "revenue:left",
        "revenue:right",
        "gross_profit:left",
        "gross_profit:right",
        "cost_processing:left",
        "cost_product:left",
        "operating_loss:right",
        "operating_expenses:left",
        "operating_expenses:right",
        "goodwill:left",
        "sga:left"
      ]
    },
    "linkOpacity": 1,
    "linkTint": {
      "source": "#f7b385",
      "hub": "#f7b385",
      "profit": "#99cd99",
      "cost": "#e08585"
    },
    "allowRasterAnnotations": true
  },
  "nodes": [
    {
      "id": "merchants_solutions",
      "label": "Merchants Solutions",
      "value": 2.5,
      "valueText": "$2.5B",
      "type": "source",
      "col": 0,
      "order": 0,
      "color": "#ff6600",
      "labelColor": "#ff6600",
      "notes": [
        "(3%) Y/Y",
        "29% operating margin"
      ]
    },
    {
      "id": "financial_solutions",
      "label": "Financial Solutions",
      "value": 2.3,
      "valueText": "$2.3B",
      "type": "source",
      "col": 0,
      "order": 1,
      "color": "#ff6600",
      "labelColor": "#ff6600",
      "notes": [
        "(0%) Y/Y",
        "38% operating margin"
      ]
    },
    {
      "id": "corporate",
      "label": "Corporate",
      "value": 0.3,
      "valueText": "$0.3B",
      "type": "source",
      "col": 0,
      "order": 2,
      "color": "#ff6600",
      "labelColor": "#ff6600",
      "notes": [
        "Flat Y/Y"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 5.2,
      "valueText": "$5.2B",
      "type": "hub",
      "col": 1,
      "order": 3,
      "color": "#ff6600",
      "labelColor": "#ff6600",
      "notes": [
        "(1%) Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 2.8,
      "valueText": "$2.8B",
      "type": "profit",
      "col": 2,
      "order": 4,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "53% margin",
        "(6pp) Y/Y"
      ]
    },
    {
      "id": "cost_processing",
      "label": "Cost of processing",
      "value": 1.7,
      "valueText": "($1.7B)",
      "type": "cost",
      "col": 2,
      "order": 5,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "cost_product",
      "label": "Cost of product",
      "value": 0.7,
      "valueText": "($0.7B)",
      "type": "cost",
      "col": 2,
      "order": 6,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "operating_loss",
      "label": "Operating loss",
      "value": 5.5,
      "valueText": "($5.5B)",
      "type": "cost",
      "col": 3,
      "order": 7,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "(106%) of revenue",
        "(133pp) Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 8.3,
      "valueText": "($8.3B)",
      "type": "cost",
      "col": 4,
      "order": 8,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "goodwill",
      "label": "Goodwill",
      "value": 6.4,
      "valueText": "($6.4B)",
      "type": "cost",
      "col": 5,
      "order": 9,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "sga",
      "label": "SG&A",
      "value": 1.9,
      "valueText": "($1.9B)",
      "type": "cost",
      "col": 5,
      "order": 10,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    }
  ],
  "links": [
    {
      "source": "merchants_solutions",
      "target": "revenue",
      "value": 2.5,
      "sourceWidth": 167,
      "targetWidth": 168,
      "y0": 508.5,
      "y1": 664.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#f7b385"
    },
    {
      "source": "financial_solutions",
      "target": "revenue",
      "value": 2.3,
      "sourceWidth": 155,
      "targetWidth": 153,
      "y0": 826.5,
      "y1": 824.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#f7b385"
    },
    {
      "source": "corporate",
      "target": "revenue",
      "value": 0.3,
      "sourceWidth": 23,
      "targetWidth": 23,
      "y0": 1047.5,
      "y1": 912.5,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#f7b385"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 2.8,
      "sourceWidth": 183,
      "targetWidth": 183,
      "y0": 671.5,
      "y1": 557.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99",
      "curve": {
        "c1x": 1134,
        "c2x": 1195
      }
    },
    {
      "source": "revenue",
      "target": "cost_processing",
      "value": 1.7,
      "sourceWidth": 114,
      "targetWidth": 114,
      "y0": 820.0,
      "y1": 1118.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "curve": {
        "c1x": 1206,
        "c2x": 1226
      }
    },
    {
      "source": "revenue",
      "target": "cost_product",
      "value": 0.7,
      "sourceWidth": 47,
      "targetWidth": 48,
      "y0": 900.5,
      "y1": 1279.0,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "curve": {
        "c1x": 1123,
        "c2x": 1198
      }
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 2.8,
      "sourceWidth": 183,
      "targetWidth": 183,
      "y0": 557.5,
      "y1": 619.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_loss",
      "target": "operating_expenses",
      "value": 5.5,
      "sourceWidth": 364,
      "targetWidth": 363,
      "y0": 905.0,
      "y1": 892.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "goodwill",
      "value": 6.4,
      "sourceWidth": 420,
      "targetWidth": 420,
      "y0": 738.0,
      "y1": 676.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "sga",
      "value": 1.9,
      "sourceWidth": 126,
      "targetWidth": 127,
      "y0": 1011.0,
      "y1": 1161.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "nodes": {
      "merchants_solutions": {
        "x": 443,
        "y": 425,
        "width": 72,
        "height": 167
      },
      "financial_solutions": {
        "x": 443,
        "y": 749,
        "width": 72,
        "height": 155
      },
      "corporate": {
        "x": 443,
        "y": 1036,
        "width": 72,
        "height": 23
      },
      "revenue": {
        "x": 910,
        "y": 580,
        "width": 72,
        "height": 344
      },
      "gross_profit": {
        "x": 1377,
        "y": 466,
        "width": 72,
        "height": 183
      },
      "cost_processing": {
        "x": 1377,
        "y": 1061,
        "width": 72,
        "height": 114
      },
      "cost_product": {
        "x": 1377,
        "y": 1255,
        "width": 72,
        "height": 48
      },
      "operating_loss": {
        "x": 1645,
        "y": 723,
        "width": 73,
        "height": 364
      },
      "operating_expenses": {
        "x": 1845,
        "y": 528,
        "width": 72,
        "height": 546
      },
      "goodwill": {
        "x": 2311,
        "y": 466,
        "width": 73,
        "height": 420
      },
      "sga": {
        "x": 2311,
        "y": 1098,
        "width": 73,
        "height": 127
      }
    },
    "labels": {
      "merchants_solutions": {
        "blocks": [
          {
            "x": 480,
            "top": 328,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#ff6600"
              },
              {
                "text": "(3%) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 280,
            "top": 438,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "Merchants",
                "size": 40,
                "weight": 800,
                "color": "#ff6600"
              },
              {
                "text": "Solutions",
                "size": 40,
                "weight": 800,
                "color": "#ff6600"
              },
              {
                "text": "29% operating margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "semanticRole": "centered-side-label"
          }
        ]
      },
      "financial_solutions": {
        "blocks": [
          {
            "x": 480,
            "top": 652,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#ff6600"
              },
              {
                "text": "(0%) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 280,
            "top": 762,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "Financial",
                "size": 40,
                "weight": 800,
                "color": "#ff6600"
              },
              {
                "text": "Solutions",
                "size": 40,
                "weight": 800,
                "color": "#ff6600"
              },
              {
                "text": "38% operating margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "semanticRole": "centered-side-label"
          }
        ]
      },
      "corporate": {
        "blocks": [
          {
            "x": 480,
            "top": 939,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#ff6600"
              },
              {
                "text": "Flat Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 280,
            "top": 1023,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "Corporate",
                "size": 40,
                "weight": 800,
                "color": "#ff6600"
              }
            ],
            "semanticRole": "centered-side-label"
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 947,
            "top": 431,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800,
                "color": "#ff6600"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#ff6600"
              },
              {
                "text": "(1%) Y/Y",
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
            "x": 1411,
            "top": 277,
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
                "text": "53% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(6pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "cost_processing": {
        "blocks": [
          {
            "x": 1543,
            "top": 1063,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Cost of",
                "size": 29,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "processing",
                "size": 29,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 27,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "cost_product": {
        "blocks": [
          {
            "x": 1543,
            "top": 1224,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Cost of",
                "size": 29,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "product",
                "size": 29,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 27,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "operating_loss": {
        "blocks": [
          {
            "x": 1475,
            "top": 828,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Operating loss",
                "size": 40,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "(106%) of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(133pp) Y/Y",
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
            "x": 1881,
            "top": 383,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Operating",
                "size": 34,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "expenses",
                "size": 34,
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
      "goodwill": {
        "blocks": [
          {
            "x": 2534,
            "top": 626,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Goodwill",
                "size": 34,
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
      "sga": {
        "blocks": [
          {
            "x": 2534,
            "top": 1122,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "SG&A",
                "size": 34,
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
      }
    }
  },
  "operatingMetrics": [
    {
      "id": "clover_gpv",
      "value": "12",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "+12%"
    },
    {
      "id": "organic_revenue_growth",
      "value": "-1",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "(1%)"
    }
  ],
  "annotationsSvg": "<g><rect x=\"181\" y=\"1158\" width=\"275\" height=\"149\" rx=\"30\" fill=\"#ff6600\" data-annotation-clearance=\"true\"/><text x=\"318.5\" y=\"1226\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">Clover GPV</text><text data-operating-metric=\"clover_gpv\" x=\"304.5\" y=\"1265\" text-anchor=\"end\" font-size=\"27\" fill=\"#fff\">+12%</text><text x=\"311.5\" y=\"1265\" text-anchor=\"start\" font-size=\"27\" fill=\"#fff\">Y/Y</text><rect x=\"479\" y=\"1158\" width=\"429\" height=\"149\" rx=\"30\" fill=\"#ff6600\" data-annotation-clearance=\"true\"/><text x=\"693.5\" y=\"1226\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">Organic revenue growth</text><text data-operating-metric=\"organic_revenue_growth\" x=\"679.5\" y=\"1265\" text-anchor=\"end\" font-size=\"27\" fill=\"#fff\">(1%)</text><text x=\"686.5\" y=\"1265\" text-anchor=\"start\" font-size=\"27\" fill=\"#fff\">Y/Y</text><text x=\"150\" y=\"1355\" font-size=\"28\" fill=\"#666666\">GPV = Gross Payment Volume</text></g>",
  "rasterAnnotations": [
    {
      "src": "data/assets/raster-annotations/fiserv/company-logo-fiserv-q2-fy26.png",
      "x": 764,
      "y": 225,
      "width": 367,
      "height": 188,
      "clearance": true
    }
  ],
  "i18n": {
    "zh": {
      "name": "Fiserv · 2026 财年第三季度",
      "meta": {
        "title": "Fiserv 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "titleTextLength": 1860
      },
      "nodes": {
        "merchants_solutions": {
          "label": "商户解决方案",
          "notes": [
            "同比 (3%)",
            "营业利润率 29%"
          ]
        },
        "financial_solutions": {
          "label": "金融解决方案",
          "notes": [
            "同比 (0%)",
            "营业利润率 38%"
          ]
        },
        "corporate": {
          "label": "公司业务",
          "notes": [
            "同比持平"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 (1%)"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "毛利率 53%",
            "同比 (6 个百分点)"
          ]
        },
        "cost_processing": {
          "label": "处理成本",
          "notes": []
        },
        "cost_product": {
          "label": "产品成本",
          "notes": []
        },
        "operating_loss": {
          "label": "营业亏损",
          "notes": [
            "占收入 (106%)",
            "同比 (133 个百分点)"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "goodwill": {
          "label": "商誉减值",
          "notes": []
        },
        "sga": {
          "label": "销管费用",
          "notes": []
        }
      },
      "layout": {
        "labels": {
          "merchants_solutions": {
            "blocks": [
              {
                "x": 480,
                "top": 328,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#ff6600"
                  },
                  {
                    "text": "同比 (3%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 280,
                "top": 463,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "商户解决方案",
                    "size": 40,
                    "weight": 800,
                    "color": "#ff6600"
                  },
                  {
                    "text": "营业利润率 29%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "semanticRole": "centered-side-label"
              }
            ]
          },
          "financial_solutions": {
            "blocks": [
              {
                "x": 480,
                "top": 652,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#ff6600"
                  },
                  {
                    "text": "同比 (0%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 280,
                "top": 787,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "金融解决方案",
                    "size": 40,
                    "weight": 800,
                    "color": "#ff6600"
                  },
                  {
                    "text": "营业利润率 38%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "semanticRole": "centered-side-label"
              }
            ]
          },
          "corporate": {
            "blocks": [
              {
                "x": 480,
                "top": 939,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#ff6600"
                  },
                  {
                    "text": "同比持平",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 280,
                "top": 1023,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "公司业务",
                    "size": 40,
                    "weight": 800,
                    "color": "#ff6600"
                  }
                ],
                "semanticRole": "centered-side-label"
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 947,
                "top": 431,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#ff6600"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#ff6600"
                  },
                  {
                    "text": "同比 (1%)",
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
                "x": 1411,
                "top": 277,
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
                    "text": "毛利率 53%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (6 个百分点)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "cost_processing": {
            "blocks": [
              {
                "x": 1543,
                "top": 1063,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "处理成本",
                    "size": 29,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 27,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "cost_product": {
            "blocks": [
              {
                "x": 1543,
                "top": 1224,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "产品成本",
                    "size": 29,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 27,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "operating_loss": {
            "blocks": [
              {
                "x": 1475,
                "top": 828,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "营业亏损",
                    "size": 40,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 (106%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (133 个百分点)",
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
                "x": 1881,
                "top": 427,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "营业费用",
                    "size": 34,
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
          "goodwill": {
            "blocks": [
              {
                "x": 2534,
                "top": 626,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "商誉减值",
                    "size": 34,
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
          "sga": {
            "blocks": [
              {
                "x": 2534,
                "top": 1122,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "销管费用",
                    "size": 34,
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
          }
        }
      },
      "annotationsSvg": "<g><rect x=\"181\" y=\"1158\" width=\"275\" height=\"149\" rx=\"30\" fill=\"#ff6600\" data-annotation-clearance=\"true\"/><text x=\"318.5\" y=\"1226\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">Clover 支付总额</text><text data-operating-metric=\"clover_gpv\" x=\"304.5\" y=\"1265\" text-anchor=\"end\" font-size=\"27\" fill=\"#fff\">+12%</text><text x=\"311.5\" y=\"1265\" text-anchor=\"start\" font-size=\"27\" fill=\"#fff\">同比</text><rect x=\"479\" y=\"1158\" width=\"429\" height=\"149\" rx=\"30\" fill=\"#ff6600\" data-annotation-clearance=\"true\"/><text x=\"693.5\" y=\"1226\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">内生收入增长</text><text data-operating-metric=\"organic_revenue_growth\" x=\"679.5\" y=\"1265\" text-anchor=\"end\" font-size=\"27\" fill=\"#fff\">(1%)</text><text x=\"686.5\" y=\"1265\" text-anchor=\"start\" font-size=\"27\" fill=\"#fff\">同比</text><text x=\"150\" y=\"1355\" font-size=\"28\" fill=\"#666666\">GPV = 支付总额</text></g>"
    }
  }
};
  window.DATASETS ??= [];
  window.DATASETS.push(d);
})();
