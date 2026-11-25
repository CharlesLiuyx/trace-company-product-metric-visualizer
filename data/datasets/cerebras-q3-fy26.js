(function () {
  const d = {
  "key": "cerebras-q3-fy26",
  "name": "Cerebras · Q3 FY26",
  "company": "Cerebras",
  "meta": {
    "company": "Cerebras",
    "title": "Cerebras Q3 FY26 Income Statement",
    "titleX": 1333.5,
    "titleY": 198,
    "titleSize": 125,
    "titleWeight": 700,
    "titleTextLength": 2280,
    "period": "Q3 FY26",
    "hidePeriodStamp": true,
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/cerebras-q3-fy26.png",
      "width": 2667,
      "height": 1500
    }
  },
  "render": {
    "background": "#f2f2f2",
    "titleColor": "#155077",
    "noteColor": "#666666",
    "linkOpacity": 1,
    "nodeWidth": 73,
    "nodeRadius": 0,
    "palette": {
      "source": {
        "node": "#000000",
        "label": "#f35c29"
      },
      "hub": {
        "node": "#000000",
        "label": "#f35c29"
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
  "layout": {
    "nodes": {
      "hardware": {
        "x": 405,
        "y": 539,
        "width": 73,
        "height": 95
      },
      "cloud_services": {
        "x": 405,
        "y": 876,
        "width": 73,
        "height": 193
      },
      "revenue": {
        "x": 872,
        "y": 694,
        "width": 73,
        "height": 288
      },
      "gross_profit": {
        "x": 1338,
        "y": 542,
        "width": 74,
        "height": 57
      },
      "cost_of_revenue": {
        "x": 1338,
        "y": 840,
        "width": 74,
        "height": 230
      },
      "operating_loss": {
        "x": 1601,
        "y": 761,
        "width": 73,
        "height": 307
      },
      "operating_expenses": {
        "x": 1805,
        "y": 659,
        "width": 73,
        "height": 365
      },
      "sm": {
        "x": 2272,
        "y": 498,
        "width": 73,
        "height": 45
      },
      "ga": {
        "x": 2272,
        "y": 704,
        "width": 73,
        "height": 76
      },
      "rnd": {
        "x": 2272,
        "y": 948,
        "width": 73,
        "height": 244
      }
    },
    "labels": {
      "hardware": {
        "blocks": [
          {
            "x": 441,
            "top": 440,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              }
            ]
          },
          {
            "x": 441,
            "top": 494,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "(29%) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 253,
            "top": 545,
            "anchor": "middle",
            "semanticRole": "top-aligned-side-label",
            "lines": [
              {
                "text": "Hardware",
                "size": 38,
                "weight": 700
              }
            ]
          },
          {
            "x": 253,
            "top": 597,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "11% gross margin",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "cloud_services": {
        "blocks": [
          {
            "x": 441,
            "top": 775,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              }
            ]
          },
          {
            "x": 441,
            "top": 828,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+265% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 253,
            "top": 905,
            "anchor": "middle",
            "semanticRole": "top-aligned-side-label",
            "lines": [
              {
                "text": "Cloud &",
                "size": 38,
                "weight": 700
              },
              {
                "text": "Other services",
                "size": 38,
                "weight": 700
              }
            ],
            "lineGap": 15
          },
          {
            "x": 253,
            "top": 1010,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "24% gross margin",
                "size": 27,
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
            "x": 909,
            "top": 544,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Revenue",
                "size": 38,
                "weight": 700
              }
            ]
          },
          {
            "x": 909,
            "top": 594,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              }
            ]
          },
          {
            "x": 909,
            "top": 648,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+55% Y/Y",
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
            "x": 1375,
            "top": 353,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Gross profit",
                "size": 38,
                "weight": 700
              }
            ]
          },
          {
            "x": 1375,
            "top": 405,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              }
            ]
          },
          {
            "x": 1375,
            "top": 458,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "20% margin",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 1375,
            "top": 498,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "(21pp) Y/Y",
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
            "x": 1375,
            "top": 1085,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Cost of",
                "size": 35,
                "weight": 700
              }
            ]
          },
          {
            "x": 1375,
            "top": 1138,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "revenue",
                "size": 35,
                "weight": 700
              }
            ]
          },
          {
            "x": 1375,
            "top": 1179,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 35,
                "weight": 400
              }
            ]
          }
        ]
      },
      "operating_loss": {
        "blocks": [
          {
            "x": 1638,
            "top": 1081,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Operating",
                "size": 38,
                "weight": 700
              }
            ]
          },
          {
            "x": 1638,
            "top": 1134,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "loss",
                "size": 38,
                "weight": 700
              }
            ]
          },
          {
            "x": 1638,
            "top": 1187,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              }
            ]
          },
          {
            "x": 1638,
            "top": 1239,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "(106%) margin",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 1638,
            "top": 1279,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "(87pp) Y/Y",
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
            "x": 1838,
            "top": 493,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Operating",
                "size": 38,
                "weight": 700
              }
            ]
          },
          {
            "x": 1838,
            "top": 546,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "expenses",
                "size": 38,
                "weight": 700
              }
            ]
          },
          {
            "x": 1838,
            "top": 599,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              }
            ]
          }
        ]
      },
      "sm": {
        "blocks": [
          {
            "x": 2485,
            "top": 480,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "S&M",
                "size": 30,
                "weight": 700
              }
            ]
          },
          {
            "x": 2485,
            "top": 521,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 30,
                "weight": 400
              }
            ]
          },
          {
            "x": 2485,
            "top": 563,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "16% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2485,
            "top": 603,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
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
      "ga": {
        "blocks": [
          {
            "x": 2485,
            "top": 697,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "G&A",
                "size": 30,
                "weight": 700
              }
            ]
          },
          {
            "x": 2485,
            "top": 738,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 30,
                "weight": 400
              }
            ]
          },
          {
            "x": 2485,
            "top": 780,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "26% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2485,
            "top": 820,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+24pp Y/Y",
                "size": 27,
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
            "x": 2485,
            "top": 999,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "R&D",
                "size": 30,
                "weight": 700
              }
            ]
          },
          {
            "x": 2485,
            "top": 1040,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 30,
                "weight": 400
              }
            ]
          },
          {
            "x": 2485,
            "top": 1082,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "84% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2485,
            "top": 1122,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+42pp Y/Y",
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
  "nodes": [
    {
      "id": "hardware",
      "label": "Hardware",
      "value": 69,
      "valueText": "$69M",
      "type": "source",
      "notes": [
        "(29%) Y/Y",
        "11% gross margin"
      ]
    },
    {
      "id": "cloud_services",
      "label": "Cloud & Other services",
      "value": 142,
      "valueText": "$142M",
      "type": "source",
      "notes": [
        "+265% Y/Y",
        "24% gross margin"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 211,
      "valueText": "$211M",
      "type": "hub",
      "notes": [
        "+55% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 42,
      "valueText": "$42M",
      "type": "profit",
      "notes": [
        "20% margin",
        "(21pp) Y/Y"
      ]
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 169,
      "valueText": "($169M)",
      "type": "cost",
      "notes": []
    },
    {
      "id": "operating_loss",
      "label": "Operating loss",
      "value": -224,
      "valueText": "($224M)",
      "type": "cost",
      "notes": [
        "(106%) margin",
        "(87pp) Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 266,
      "valueText": "($266M)",
      "type": "cost",
      "notes": []
    },
    {
      "id": "sm",
      "label": "S&M",
      "value": 33,
      "valueText": "($33M)",
      "type": "cost",
      "notes": [
        "16% of revenue",
        "+0pp Y/Y"
      ]
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 56,
      "valueText": "($56M)",
      "type": "cost",
      "notes": [
        "26% of revenue",
        "+24pp Y/Y"
      ]
    },
    {
      "id": "rnd",
      "label": "R&D",
      "value": 178,
      "valueText": "($178M)",
      "type": "cost",
      "notes": [
        "84% of revenue",
        "+42pp Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "hardware",
      "target": "revenue",
      "value": 69,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 95,
      "targetWidth": 94,
      "y0": 586.5,
      "y1": 741.0,
      "linkTint": "#eab3a0"
    },
    {
      "source": "cloud_services",
      "target": "revenue",
      "value": 142,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 193,
      "targetWidth": 194,
      "y0": 972.5,
      "y1": 885.0,
      "linkTint": "#eab3a0"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 42,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 57,
      "targetWidth": 57,
      "y0": 722.5,
      "y1": 570.5,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 169,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 231,
      "targetWidth": 230,
      "y0": 866.5,
      "y1": 955.0,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 42,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 57,
      "targetWidth": 58,
      "y0": 570.5,
      "y1": 688.0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_loss",
      "target": "operating_expenses",
      "value": 224,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 307,
      "targetWidth": 307,
      "y0": 914.5,
      "y1": 870.5,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 33,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 46,
      "targetWidth": 45,
      "y0": 682.0,
      "y1": 520.5,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 56,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 75,
      "targetWidth": 76,
      "y0": 742.5,
      "y1": 742.0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 178,
      "sourceOrder": 2,
      "targetOrder": 0,
      "sourceWidth": 244,
      "targetWidth": 244,
      "y0": 902.0,
      "y1": 1070.0,
      "linkTint": "#e08585"
    }
  ],
  "annotationsSvg": "<g data-typography-role=\"brand\" transform=\"translate(585 256)\"><path d=\"M 128.0 7.0 A 121 121 0 0 0 128 249\" fill=\"none\" stroke=\"#fc5b24\" stroke-width=\"17\"/><path d=\"M 190.99318574928085 52.92764457434015 A 98 98 0 1 0 128 226\" fill=\"none\" stroke=\"#fc5b24\" stroke-width=\"17\"/><path d=\"M 159.69636963055245 60.02691597225126 A 75 75 0 1 0 128 203\" fill=\"none\" stroke=\"#fc5b24\" stroke-width=\"17\"/><path d=\"M 128.0 76.0 A 52 52 0 0 0 128 180\" fill=\"none\" stroke=\"#fc5b24\" stroke-width=\"17\"/><text x=\"92\" y=\"160\" font-family=\"Arial,Helvetica,sans-serif\" font-size=\"145\" font-weight=\"700\" fill=\"#000\" textLength=\"493\" lengthAdjust=\"spacingAndGlyphs\">cerebras</text></g>",
  "i18n": {
    "zh": {
      "name": "Cerebras · 2026 财年第三季度",
      "meta": {
        "title": "Cerebras 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "titleTextLength": 1700
      },
      "nodes": {
        "hardware": {
          "label": "硬件",
          "notes": [
            "同比 (29%)",
            "毛利率 11%"
          ]
        },
        "cloud_services": {
          "label": "云与其他服务",
          "notes": [
            "同比 +265%",
            "毛利率 24%"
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
            "毛利率 20%",
            "同比 (21 个百分点)"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本",
          "notes": []
        },
        "operating_loss": {
          "label": "营业亏损",
          "notes": [
            "利润率 (106%)",
            "同比 (87 个百分点)"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "sm": {
          "label": "销售与市场",
          "notes": [
            "占收入 16%",
            "同比 +0 个百分点"
          ]
        },
        "ga": {
          "label": "管理费用",
          "notes": [
            "占收入 26%",
            "同比 +24 个百分点"
          ]
        },
        "rnd": {
          "label": "研发",
          "notes": [
            "占收入 84%",
            "同比 +42 个百分点"
          ]
        }
      },
      "layout": {
        "labels": {
          "hardware": {
            "blocks": [
              {
                "x": 441,
                "top": 440,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 441,
                "top": 494,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 (29%)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 253,
                "top": 545,
                "anchor": "middle",
                "semanticRole": "top-aligned-side-label",
                "lines": [
                  {
                    "text": "硬件",
                    "size": 38,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 253,
                "top": 597,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "毛利率 11%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "cloud_services": {
            "blocks": [
              {
                "x": 441,
                "top": 775,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 441,
                "top": 828,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +265%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 253,
                "top": 905,
                "anchor": "middle",
                "semanticRole": "top-aligned-side-label",
                "lines": [
                  {
                    "text": "云与",
                    "size": 38,
                    "weight": 700
                  },
                  {
                    "text": "其他服务",
                    "size": 38,
                    "weight": 700
                  }
                ],
                "lineGap": 15
              },
              {
                "x": 253,
                "top": 1010,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "毛利率 24%",
                    "size": 27,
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
                "x": 909,
                "top": 544,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "收入",
                    "size": 38,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 909,
                "top": 594,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 909,
                "top": 648,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +55%",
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
                "x": 1375,
                "top": 353,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 38,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 1375,
                "top": 405,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 1375,
                "top": 458,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "毛利率 20%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 1375,
                "top": 498,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 (21 个百分点)",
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
                "x": 1375,
                "top": 1085,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "收入",
                    "size": 35,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 1375,
                "top": 1138,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "成本",
                    "size": 35,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 1375,
                "top": 1179,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 35,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "operating_loss": {
            "blocks": [
              {
                "x": 1638,
                "top": 1081,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "营业",
                    "size": 38,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 1638,
                "top": 1134,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "亏损",
                    "size": 38,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 1638,
                "top": 1187,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 1638,
                "top": 1239,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "利润率 (106%)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 1638,
                "top": 1279,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 (87 个百分点)",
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
                "x": 1838,
                "top": 493,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "营业",
                    "size": 38,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 1838,
                "top": 546,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "费用",
                    "size": 38,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 1838,
                "top": 599,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "sm": {
            "blocks": [
              {
                "x": 2485,
                "top": 480,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "销售与市场",
                    "size": 30,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 2485,
                "top": 521,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2485,
                "top": 563,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 16%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2485,
                "top": 603,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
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
          "ga": {
            "blocks": [
              {
                "x": 2485,
                "top": 697,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "管理费用",
                    "size": 30,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 2485,
                "top": 738,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2485,
                "top": 780,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 26%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2485,
                "top": 820,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +24 个百分点",
                    "size": 27,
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
                "x": 2485,
                "top": 999,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "研发",
                    "size": 30,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 2485,
                "top": 1040,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2485,
                "top": 1082,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 84%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2485,
                "top": 1122,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +42 个百分点",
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
