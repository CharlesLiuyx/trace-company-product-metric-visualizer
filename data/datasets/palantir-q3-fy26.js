(function () {
  window.DATASETS = window.DATASETS || [];
  const d = {
  "key": "palantir-q3-fy26",
  "name": "Palantir · Q3 FY26",
  "company": "Palantir",
  "meta": {
    "company": "Palantir",
    "title": "Palantir Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Ending Sep. 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 3,
    "referenceImage": {
      "src": "input/processed/palantir-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 198,
    "titleSize": 126,
    "titleWeight": 800,
    "titleTextLength": 2220,
    "hidePeriodStamp": true,
    "logoX": 557,
    "logoY": 282,
    "logoWidth": 575,
    "logoHeight": 139,
    "logoViewBox": "0 0 575 139",
    "logoSvg": "<g fill=\"none\" stroke=\"#000\"><circle cx=\"53\" cy=\"53\" r=\"44\" stroke-width=\"16\"/><path d=\"M3 107L53 130L104 107\" stroke-width=\"16\"/></g><text x=\"130\" y=\"122\" font-family=\"Arial,Helvetica,sans-serif\" font-size=\"145\" textLength=\"443\" lengthAdjust=\"spacingAndGlyphs\">Palantir</text>"
  },
  "nodes": [
    {
      "id": "commercial",
      "label": "Commercial",
      "value": 1.2,
      "valueText": "$1.2B",
      "type": "source",
      "col": 0,
      "order": 0,
      "notes": [
        "+113% Y/Y"
      ]
    },
    {
      "id": "government",
      "label": "Government",
      "value": 1.1,
      "valueText": "$1.1B",
      "type": "source",
      "col": 0,
      "order": 1,
      "notes": [
        "+81% Y/Y"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 2.3,
      "valueText": "$2.3B",
      "type": "hub",
      "col": 1,
      "order": 0,
      "notes": [
        "+96% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 1.9,
      "valueText": "$1.9B",
      "type": "profit",
      "col": 2,
      "order": 0,
      "notes": [
        "83% margin",
        "+1pp Y/Y"
      ]
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 0.4,
      "valueText": "($0.4B)",
      "type": "cost",
      "col": 2,
      "order": 1
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 1.1,
      "valueText": "$1.1B",
      "type": "profit",
      "col": 3,
      "order": 0,
      "notes": [
        "47% margin",
        "+14pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 0.8,
      "valueText": "($0.8B)",
      "type": "cost",
      "col": 3,
      "order": 1
    },
    {
      "id": "other",
      "label": "Other",
      "value": 0.078,
      "valueText": "$78M",
      "type": "profit",
      "col": 4,
      "order": 0
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 1.1,
      "valueText": "$1.1B",
      "type": "profit",
      "col": 5,
      "order": 0,
      "notes": [
        "50% margin",
        "+9pp Y/Y"
      ]
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 0.014,
      "valueText": "($14M)",
      "type": "cost",
      "col": 5,
      "order": 1
    },
    {
      "id": "sm",
      "label": "S&M",
      "value": 0.4,
      "valueText": "($0.4B)",
      "type": "cost",
      "col": 5,
      "order": 2,
      "notes": [
        "17% of revenue",
        "(6pp) Y/Y"
      ]
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 0.2,
      "valueText": "($0.2B)",
      "type": "cost",
      "col": 5,
      "order": 3,
      "notes": [
        "10% of revenue",
        "(4pp) Y/Y"
      ]
    },
    {
      "id": "rnd",
      "label": "R&D",
      "value": 0.2,
      "valueText": "($0.2B)",
      "type": "cost",
      "col": 5,
      "order": 4,
      "notes": [
        "9% of revenue",
        "(3pp) Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "commercial",
      "target": "revenue",
      "value": 1.2,
      "sourceOrder": 0,
      "targetOrder": 0,
      "y0": 611.0,
      "y1": 711.0,
      "sourceWidth": 194,
      "targetWidth": 194,
      "linkTint": "#858585"
    },
    {
      "source": "government",
      "target": "revenue",
      "value": 1.1,
      "sourceOrder": 0,
      "targetOrder": 1,
      "y0": 1004.0,
      "y1": 902.5,
      "sourceWidth": 190,
      "targetWidth": 189,
      "linkTint": "#858585"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 1.9,
      "sourceOrder": 0,
      "targetOrder": 0,
      "y0": 774.0,
      "y1": 673.0,
      "sourceWidth": 320,
      "targetWidth": 320,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 0.4,
      "sourceOrder": 1,
      "targetOrder": 0,
      "y0": 965.5,
      "y1": 1061.0,
      "sourceWidth": 63,
      "targetWidth": 64,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 1.1,
      "sourceOrder": 0,
      "targetOrder": 0,
      "y0": 603.5,
      "y1": 496.0,
      "sourceWidth": 181,
      "targetWidth": 180,
      "linkTint": "#99cd99"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 0.8,
      "sourceOrder": 1,
      "targetOrder": 0,
      "y0": 763.5,
      "y1": 839.0,
      "sourceWidth": 139,
      "targetWidth": 140,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 1.086,
      "sourceOrder": 0,
      "targetOrder": 0,
      "y0": 495.0,
      "y1": 401.0,
      "sourceWidth": 178,
      "targetWidth": 178,
      "linkTint": "#99cd99"
    },
    {
      "source": "other",
      "target": "net_profit",
      "value": 0.078,
      "sourceOrder": 0,
      "targetOrder": 1,
      "y0": 530.5,
      "y1": 496.5,
      "sourceWidth": 13,
      "targetWidth": 13,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 0.014,
      "sourceOrder": 1,
      "targetOrder": 0,
      "y0": 585.0,
      "y1": 664.625,
      "sourceWidth": 2,
      "targetWidth": 2.25,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 0.4,
      "sourceOrder": 0,
      "targetOrder": 0,
      "y0": 802.0,
      "y1": 849.5,
      "sourceWidth": 66,
      "targetWidth": 67,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 0.2,
      "sourceOrder": 1,
      "targetOrder": 0,
      "y0": 853.0,
      "y1": 1034.0,
      "sourceWidth": 36,
      "targetWidth": 38,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 0.2,
      "sourceOrder": 2,
      "targetOrder": 0,
      "y0": 890.0,
      "y1": 1202.5,
      "sourceWidth": 38,
      "targetWidth": 39,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "scale": 0.16555640134848498,
    "nodes": {
      "commercial": {
        "x": 383,
        "y": 514,
        "width": 73,
        "height": 194
      },
      "government": {
        "x": 383,
        "y": 909,
        "width": 73,
        "height": 190
      },
      "revenue": {
        "x": 850,
        "y": 614,
        "width": 73,
        "height": 383
      },
      "gross_profit": {
        "x": 1317,
        "y": 513,
        "width": 73,
        "height": 320
      },
      "cost_of_revenue": {
        "x": 1317,
        "y": 1029,
        "width": 73,
        "height": 64
      },
      "operating_profit": {
        "x": 1784,
        "y": 406,
        "width": 73,
        "height": 180
      },
      "operating_expenses": {
        "x": 1784,
        "y": 769,
        "width": 73,
        "height": 140
      },
      "other": {
        "x": 2142,
        "y": 524,
        "width": 73,
        "height": 13
      },
      "net_profit": {
        "x": 2251,
        "y": 312,
        "width": 73,
        "height": 191
      },
      "tax": {
        "x": 2251,
        "y": 663.5,
        "width": 73,
        "height": 2.25
      },
      "sm": {
        "x": 2251,
        "y": 816,
        "width": 73,
        "height": 67
      },
      "ga": {
        "x": 2251,
        "y": 1015,
        "width": 73,
        "height": 38
      },
      "rnd": {
        "x": 2251,
        "y": 1183,
        "width": 73,
        "height": 39
      }
    },
    "labels": {
      "commercial": {
        "blocks": [
          {
            "x": 420.57,
            "top": 415.36,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+113% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 335.94,
            "top": 586.52,
            "anchor": "end",
            "lineGap": 7,
            "lines": [
              {
                "text": "Commercial",
                "size": 40,
                "weight": 700
              }
            ]
          }
        ]
      },
      "government": {
        "blocks": [
          {
            "x": 423.18,
            "top": 807.29,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+81% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 335.94,
            "top": 979.45,
            "anchor": "end",
            "lineGap": 7,
            "lines": [
              {
                "text": "Government",
                "size": 40,
                "weight": 700
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 889.32,
            "top": 459.64,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 700
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+96% Y/Y",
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
            "x": 1352.86,
            "top": 324.22,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Gross profit",
                "size": 40,
                "weight": 700
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "83% margin",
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
            "x": 1351.56,
            "top": 1102.86,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Cost of",
                "size": 40,
                "weight": 700
              },
              {
                "text": "revenue",
                "size": 40,
                "weight": 700
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              }
            ]
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1820.31,
            "top": 218.75,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating profit",
                "size": 40,
                "weight": 700
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "47% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+14pp Y/Y",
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
            "x": 1819.01,
            "top": 921.88,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating",
                "size": 40,
                "weight": 700
              },
              {
                "text": "expenses",
                "size": 40,
                "weight": 700
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              }
            ]
          }
        ]
      },
      "other": {
        "blocks": [
          {
            "x": 2178.39,
            "top": 548.18,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Other",
                "size": 31,
                "weight": 700
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400
              }
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2442.71,
            "top": 325.52,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Net profit",
                "size": 40,
                "weight": 700
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "50% margin",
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
            "x": 2445.31,
            "top": 631.51,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Tax",
                "size": 31,
                "weight": 700
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400
              }
            ]
          }
        ]
      },
      "sm": {
        "blocks": [
          {
            "x": 2445.31,
            "top": 812.5,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "S&M",
                "size": 31,
                "weight": 700
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400
              },
              {
                "text": "17% of revenue",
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
      "ga": {
        "blocks": [
          {
            "x": 2445.31,
            "top": 989.58,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "G&A",
                "size": 31,
                "weight": 700
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400
              },
              {
                "text": "10% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(4pp) Y/Y",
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
            "x": 2445.31,
            "top": 1165.36,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "R&D",
                "size": 31,
                "weight": 700
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400
              },
              {
                "text": "9% of revenue",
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
      }
    }
  },
  "render": {
    "background": "#f2f2f2",
    "titleColor": "#155077",
    "noteColor": "#666666",
    "nodeWidth": 73,
    "nodeRadius": 0,
    "linkOpacity": 1,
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
      "hub": "#858585",
      "profit": "#99cd99",
      "cost": "#e08585"
    },
    "interfaceAudit": {
      "mode": "error"
    }
  },
  "operatingMetrics": [
    {
      "id": "dbnr",
      "value": "165",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "165%"
    },
    {
      "id": "us_commercial_rdv",
      "value": "6.5",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$6.5B"
    }
  ],
  "annotationsSvg": "<g>\n<rect x=\"87\" y=\"1120\" width=\"216\" height=\"164\" rx=\"31\" fill=\"#18191d\"/>\n<text x=\"195.0\" y=\"1174\" text-anchor=\"middle\" font-size=\"31\" font-weight=\"700\" fill=\"#fff\">DBNR</text>\n<text data-operating-metric=\"dbnr\" x=\"195.0\" y=\"1216\" text-anchor=\"middle\" font-size=\"30\" fill=\"#fff\">165%</text>\n<text x=\"195.0\" y=\"1256\" text-anchor=\"middle\" font-size=\"27\" fill=\"#fff\">+8pp Q/Q</text>\n<rect x=\"311\" y=\"1123\" width=\"413\" height=\"160\" rx=\"31\" fill=\"#18191d\"/>\n<text x=\"517.5\" y=\"1177\" text-anchor=\"middle\" font-size=\"31\" font-weight=\"700\" fill=\"#fff\">US Commercial RDV</text>\n<text data-operating-metric=\"us_commercial_rdv\" x=\"517.5\" y=\"1219\" text-anchor=\"middle\" font-size=\"30\" fill=\"#fff\">$6.5B</text>\n<text x=\"517.5\" y=\"1259\" text-anchor=\"middle\" font-size=\"27\" fill=\"#fff\">+79% Y/Y &amp; +4% Q/Q</text>\n<text x=\"102\" y=\"1321\" font-size=\"28\" fill=\"#666666\">DBNR = Dollar Based Net Retention</text>\n<text x=\"102\" y=\"1364\" font-size=\"28\" fill=\"#666666\">RDV = Remaining Deal Value</text>\n</g>",
  "i18n": {
    "zh": {
      "name": "Palantir · 2026 财年第三季度",
      "meta": {
        "title": "Palantir 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月",
        "titleSize": 113,
        "titleTextLength": 1810
      },
      "nodes": {
        "commercial": {
          "label": "商业",
          "notes": [
            "同比 +113%"
          ]
        },
        "government": {
          "label": "政府",
          "notes": [
            "同比 +81%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +96%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "毛利率 83%",
            "同比 +1 个百分点"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本"
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 47%",
            "同比 +14 个百分点"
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
            "净利率 50%",
            "同比 +9 个百分点"
          ]
        },
        "tax": {
          "label": "税费"
        },
        "sm": {
          "label": "销售与营销",
          "notes": [
            "占收入 17%",
            "同比 (6 个百分点)"
          ]
        },
        "ga": {
          "label": "管理费用",
          "notes": [
            "占收入 10%",
            "同比 (4 个百分点)"
          ]
        },
        "rnd": {
          "label": "研发",
          "notes": [
            "占收入 9%",
            "同比 (3 个百分点)"
          ]
        }
      },
      "layout": {
        "labels": {
          "commercial": {
            "blocks": [
              {
                "x": 420.57,
                "top": 415.36,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +113%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 335.94,
                "top": 586.52,
                "anchor": "end",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "商业",
                    "size": 40,
                    "weight": 700
                  }
                ]
              }
            ]
          },
          "government": {
            "blocks": [
              {
                "x": 423.18,
                "top": 807.29,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +81%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 335.94,
                "top": 979.45,
                "anchor": "end",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "政府",
                    "size": 40,
                    "weight": 700
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 889.32,
                "top": 459.64,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 700
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +96%",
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
                "x": 1352.86,
                "top": 324.22,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 40,
                    "weight": 700
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "毛利率 83%",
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
                "x": 1351.56,
                "top": 1102.86,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 700
                  },
                  {
                    "text": "成本",
                    "size": 40,
                    "weight": 700
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1820.31,
                "top": 218.75,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 40,
                    "weight": 700
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 47%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +14 个百分点",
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
                "x": 1819.01,
                "top": 921.88,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业",
                    "size": 40,
                    "weight": 700
                  },
                  {
                    "text": "费用",
                    "size": 40,
                    "weight": 700
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "other": {
            "blocks": [
              {
                "x": 2178.39,
                "top": 548.18,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "其他",
                    "size": 31,
                    "weight": 700
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2442.71,
                "top": 325.52,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 40,
                    "weight": 700
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "净利率 50%",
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
                "x": 2445.31,
                "top": 631.51,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "税费",
                    "size": 31,
                    "weight": 700
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "sm": {
            "blocks": [
              {
                "x": 2445.31,
                "top": 812.5,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "销售与营销",
                    "size": 31,
                    "weight": 700
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400
                  },
                  {
                    "text": "占收入 17%",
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
          "ga": {
            "blocks": [
              {
                "x": 2445.31,
                "top": 989.58,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "管理费用",
                    "size": 31,
                    "weight": 700
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400
                  },
                  {
                    "text": "占收入 10%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (4 个百分点)",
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
                "x": 2445.31,
                "top": 1165.36,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "研发",
                    "size": 31,
                    "weight": 700
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400
                  },
                  {
                    "text": "占收入 9%",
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
          }
        }
      },
      "annotationsSvg": "<g>\n<rect x=\"87\" y=\"1120\" width=\"216\" height=\"164\" rx=\"31\" fill=\"#18191d\"/>\n<text x=\"195.0\" y=\"1174\" text-anchor=\"middle\" font-size=\"31\" font-weight=\"700\" fill=\"#fff\">美元净留存率</text>\n<text data-operating-metric=\"dbnr\" x=\"195.0\" y=\"1216\" text-anchor=\"middle\" font-size=\"30\" fill=\"#fff\">165%</text>\n<text x=\"195.0\" y=\"1256\" text-anchor=\"middle\" font-size=\"25\" fill=\"#fff\">环比 +8 个百分点</text>\n<rect x=\"311\" y=\"1123\" width=\"413\" height=\"160\" rx=\"31\" fill=\"#18191d\"/>\n<text x=\"517.5\" y=\"1177\" text-anchor=\"middle\" font-size=\"31\" font-weight=\"700\" fill=\"#fff\">美国商业 RDV</text>\n<text data-operating-metric=\"us_commercial_rdv\" x=\"517.5\" y=\"1219\" text-anchor=\"middle\" font-size=\"30\" fill=\"#fff\">$6.5B</text>\n<text x=\"517.5\" y=\"1259\" text-anchor=\"middle\" font-size=\"27\" fill=\"#fff\">同比 +79% / 环比 +4%</text>\n<text x=\"102\" y=\"1321\" font-size=\"28\" fill=\"#666666\">DBNR = 美元净留存率</text>\n<text x=\"102\" y=\"1364\" font-size=\"28\" fill=\"#666666\">RDV = 剩余交易价值</text>\n</g>"
    }
  }
};
  window.DATASETS.push(d);
})();
