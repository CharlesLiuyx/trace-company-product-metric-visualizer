window.DATASETS = window.DATASETS || [];
{
const d = {
  "key": "zoom-q3-fy27",
  "name": "Zoom · Q3 FY27",
  "company": "Zoom",
  "meta": {
    "company": "Zoom",
    "title": "Zoom Q3 FY27 Income Statement",
    "period": "Q3 FY27",
    "periodNote": "Ending Oct. 2026",
    "hidePeriodStamp": true,
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/zoom-q3-fy27.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333,
    "titleY": 199,
    "titleSize": 125,
    "titleWeight": 800,
    "titleTextLength": 2075
  },
  "render": {
    "background": "#f2f2f2",
    "nodeWidth": 73,
    "nodeRadius": 0,
    "titleColor": "#155077",
    "noteColor": "#666666",
    "linkOpacity": 1,
    "allowRasterAnnotations": true,
    "interfaceAudit": {
      "mode": "error"
    }
  },
  "nodes": [
    {
      "id": "enterprise",
      "label": "Enterprise",
      "value": 805,
      "valueText": "$805M",
      "type": "source",
      "col": 0,
      "order": 0,
      "color": "#2d8cff",
      "labelColor": "#1464da",
      "notes": [
        "+9% Y/Y"
      ]
    },
    {
      "id": "online",
      "label": "Online",
      "value": 486,
      "valueText": "$486M",
      "type": "source",
      "col": 0,
      "order": 1,
      "color": "#2d8cff",
      "labelColor": "#1464da",
      "notes": [
        "(1%) Y/Y"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 1291,
      "valueText": "$1,291M",
      "type": "hub",
      "col": 1,
      "order": 2,
      "color": "#2d8cff",
      "labelColor": "#1464dd",
      "notes": [
        "+5% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 1023,
      "valueText": "$1,023M",
      "type": "profit",
      "col": 2,
      "order": 3,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "79% margin",
        "+1pp Y/Y"
      ]
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 268,
      "valueText": "($268M)",
      "type": "cost",
      "col": 2,
      "order": 4,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 318,
      "valueText": "$318M",
      "type": "profit",
      "col": 3,
      "order": 5,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "25% margin",
        "(1pp) Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 705,
      "valueText": "($705M)",
      "type": "cost",
      "col": 3,
      "order": 6,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "other",
      "label": "Other",
      "value": 67,
      "valueText": "$67M",
      "type": "profit",
      "col": 4,
      "order": 7,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": []
    },
    {
      "id": "investments",
      "label": "Investments",
      "value": 10,
      "valueText": "$10M",
      "type": "profit",
      "col": 5,
      "order": 8,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": []
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 312,
      "valueText": "$312M",
      "type": "profit",
      "col": 6,
      "order": 9,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "24% margin",
        "(26pp) Y/Y"
      ]
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 83,
      "valueText": "($83M)",
      "type": "cost",
      "col": 6,
      "order": 10,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "sm",
      "label": "S&M",
      "value": 357,
      "valueText": "($357M)",
      "type": "cost",
      "col": 6,
      "order": 11,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "28% of revenue",
        "(0pp) Y/Y"
      ]
    },
    {
      "id": "rd",
      "label": "R&D",
      "value": 246,
      "valueText": "($246M)",
      "type": "cost",
      "col": 6,
      "order": 12,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "19% of revenue",
        "+2pp Y/Y"
      ]
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 102,
      "valueText": "($102M)",
      "type": "cost",
      "col": 6,
      "order": 13,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "8% of revenue",
        "+0pp Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "enterprise",
      "target": "revenue",
      "value": 805,
      "sourceWidth": 234,
      "targetWidth": 234,
      "y0": 660.0,
      "y1": 737.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99c4f7"
    },
    {
      "source": "online",
      "target": "revenue",
      "value": 486,
      "sourceWidth": 143,
      "targetWidth": 141,
      "y0": 1016.5,
      "y1": 924.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#99c4f7"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 1023,
      "sourceWidth": 296,
      "targetWidth": 297,
      "y0": 768.0,
      "y1": 691.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 268,
      "sourceWidth": 79,
      "targetWidth": 78,
      "y0": 955.5,
      "y1": 1055.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 318,
      "sourceWidth": 92,
      "targetWidth": 92,
      "y0": 589.0,
      "y1": 496.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 705,
      "sourceWidth": 205,
      "targetWidth": 204,
      "y0": 737.5,
      "y1": 831.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 235,
      "sourceWidth": 68,
      "targetWidth": 68,
      "y0": 484.0,
      "y1": 388.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 83,
      "sourceWidth": 24,
      "targetWidth": 24,
      "y0": 530.0,
      "y1": 633.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "other",
      "target": "net_profit",
      "value": 67,
      "sourceWidth": 19,
      "targetWidth": 19,
      "y0": 317.5,
      "y1": 344.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#99cd99"
    },
    {
      "source": "investments",
      "target": "net_profit",
      "value": 10,
      "sourceWidth": 2.6999999999999886,
      "targetWidth": 3,
      "y0": 472.35,
      "y1": 423.5,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#99cd99",
      "curve": {
        "x0": 2184,
        "x1": 2215,
        "c1x": 2197,
        "c1y": 472.35,
        "c2x": 2202,
        "c2y": 423.5
      }
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 357,
      "sourceWidth": 103,
      "targetWidth": 103,
      "y0": 780.5,
      "y1": 803.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "rd",
      "value": 246,
      "sourceWidth": 72,
      "targetWidth": 71,
      "y0": 868.0,
      "y1": 1020.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 102,
      "sourceWidth": 29,
      "targetWidth": 30,
      "y0": 918.5,
      "y1": 1214.0,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "nodes": {
      "enterprise": {
        "x": 347,
        "y": 543,
        "width": 73,
        "height": 234
      },
      "online": {
        "x": 347,
        "y": 945,
        "width": 73,
        "height": 143
      },
      "revenue": {
        "x": 814,
        "y": 620,
        "width": 73,
        "height": 375
      },
      "gross_profit": {
        "x": 1281,
        "y": 543,
        "width": 73,
        "height": 297
      },
      "cost_of_revenue": {
        "x": 1281,
        "y": 1016,
        "width": 73,
        "height": 78
      },
      "operating_profit": {
        "x": 1748,
        "y": 450,
        "width": 73,
        "height": 92
      },
      "operating_expenses": {
        "x": 1748,
        "y": 729,
        "width": 73,
        "height": 204
      },
      "other": {
        "x": 2056,
        "y": 308,
        "width": 73,
        "height": 19
      },
      "investments": {
        "x": 2111,
        "y": 471,
        "width": 73,
        "height": 2.7
      },
      "net_profit": {
        "x": 2215,
        "y": 335,
        "width": 73,
        "height": 90
      },
      "tax": {
        "x": 2215,
        "y": 621,
        "width": 73,
        "height": 24
      },
      "sm": {
        "x": 2215,
        "y": 752,
        "width": 73,
        "height": 103
      },
      "rd": {
        "x": 2215,
        "y": 985,
        "width": 73,
        "height": 71
      },
      "ga": {
        "x": 2215,
        "y": 1199,
        "width": 73,
        "height": 30
      }
    },
    "labels": {
      "enterprise": {
        "blocks": [
          {
            "x": 213.54,
            "top": 634.11,
            "anchor": "middle",
            "lines": [
              {
                "text": "Enterprise",
                "size": 39.06,
                "weight": 800,
                "color": "#1464da"
              }
            ]
          },
          {
            "x": 385.42,
            "top": 445.31,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39.06,
                "weight": 400,
                "color": "#1464da"
              }
            ]
          },
          {
            "x": 385.42,
            "top": 498.7,
            "anchor": "middle",
            "lines": [
              {
                "text": "+9% Y/Y",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "online": {
        "blocks": [
          {
            "x": 213.54,
            "top": 993.49,
            "anchor": "middle",
            "lines": [
              {
                "text": "Online",
                "size": 39.06,
                "weight": 800,
                "color": "#1464da"
              }
            ]
          },
          {
            "x": 384.11,
            "top": 848.96,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39.06,
                "weight": 400,
                "color": "#1464da"
              }
            ]
          },
          {
            "x": 384.11,
            "top": 902.34,
            "anchor": "middle",
            "lines": [
              {
                "text": "(1%) Y/Y",
                "size": 27.34,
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
            "x": 848.96,
            "top": 468.75,
            "anchor": "middle",
            "lines": [
              {
                "text": "Revenue",
                "size": 39.06,
                "weight": 800,
                "color": "#1464dd"
              }
            ]
          },
          {
            "x": 847.66,
            "top": 523.44,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39.06,
                "weight": 400,
                "color": "#1464dd"
              }
            ]
          },
          {
            "x": 848.96,
            "top": 575.52,
            "anchor": "middle",
            "lines": [
              {
                "text": "+5% Y/Y",
                "size": 27.34,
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
            "x": 1324.22,
            "top": 351.56,
            "anchor": "middle",
            "lines": [
              {
                "text": "Gross profit",
                "size": 39.06,
                "weight": 800,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 1324.22,
            "top": 403.65,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39.06,
                "weight": 400,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 1324.22,
            "top": 457.03,
            "anchor": "middle",
            "lines": [
              {
                "text": "79% margin",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 1324.22,
            "top": 494.79,
            "anchor": "middle",
            "lines": [
              {
                "text": "+1pp Y/Y",
                "size": 27.34,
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
            "x": 1317.71,
            "top": 1109.38,
            "anchor": "middle",
            "lines": [
              {
                "text": "Cost of",
                "size": 39.06,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1317.71,
            "top": 1154.95,
            "anchor": "middle",
            "lines": [
              {
                "text": "revenue",
                "size": 39.06,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1317.71,
            "top": 1204.43,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 31.25,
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
            "x": 1787.76,
            "top": 256.51,
            "anchor": "middle",
            "lines": [
              {
                "text": "Operating profit",
                "size": 39.06,
                "weight": 800,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 1787.76,
            "top": 309.9,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39.06,
                "weight": 400,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 1787.76,
            "top": 363.28,
            "anchor": "middle",
            "lines": [
              {
                "text": "25% margin",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 1787.76,
            "top": 401.04,
            "anchor": "middle",
            "lines": [
              {
                "text": "(1pp) Y/Y",
                "size": 27.34,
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
            "x": 1783.85,
            "top": 949.22,
            "anchor": "middle",
            "lines": [
              {
                "text": "Operating",
                "size": 39.06,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1783.85,
            "top": 994.79,
            "anchor": "middle",
            "lines": [
              {
                "text": "expenses",
                "size": 39.06,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1783.85,
            "top": 1042.97,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 31.25,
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
            "x": 2091.15,
            "top": 216.15,
            "anchor": "middle",
            "lines": [
              {
                "text": "Other",
                "size": 31.25,
                "weight": 800,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 2091.15,
            "top": 260.42,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 31.25,
                "weight": 400,
                "color": "#008f51"
              }
            ]
          }
        ]
      },
      "investments": {
        "blocks": [
          {
            "x": 2147.5,
            "top": 484.38,
            "anchor": "middle",
            "lines": [
              {
                "text": "Investments",
                "size": 31.25,
                "weight": 800,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 2147.5,
            "top": 527.34,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 31.25,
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
            "x": 2407.55,
            "top": 330.73,
            "anchor": "middle",
            "lines": [
              {
                "text": "Net profit",
                "size": 39.06,
                "weight": 800,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 2407.55,
            "top": 384.11,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39.06,
                "weight": 400,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 2407.55,
            "top": 436.2,
            "anchor": "middle",
            "lines": [
              {
                "text": "24% margin",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2407.55,
            "top": 473.96,
            "anchor": "middle",
            "lines": [
              {
                "text": "(26pp) Y/Y",
                "size": 27.34,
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
            "x": 2407.55,
            "top": 601.56,
            "anchor": "middle",
            "lines": [
              {
                "text": "Tax",
                "size": 31.25,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2407.55,
            "top": 643.23,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 31.25,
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
            "x": 2407.55,
            "top": 763.02,
            "anchor": "middle",
            "lines": [
              {
                "text": "S&M",
                "size": 31.25,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2407.55,
            "top": 804.69,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 31.25,
                "weight": 400,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2407.55,
            "top": 846.35,
            "anchor": "middle",
            "lines": [
              {
                "text": "28% of revenue",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2407.55,
            "top": 884.11,
            "anchor": "middle",
            "lines": [
              {
                "text": "(0pp) Y/Y",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "rd": {
        "blocks": [
          {
            "x": 2407.55,
            "top": 980.47,
            "anchor": "middle",
            "lines": [
              {
                "text": "R&D",
                "size": 31.25,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2407.55,
            "top": 1022.14,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 31.25,
                "weight": 400,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2407.55,
            "top": 1065.1,
            "anchor": "middle",
            "lines": [
              {
                "text": "19% of revenue",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2407.55,
            "top": 1102.86,
            "anchor": "middle",
            "lines": [
              {
                "text": "+2pp Y/Y",
                "size": 27.34,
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
            "x": 2407.55,
            "top": 1173.18,
            "anchor": "middle",
            "lines": [
              {
                "text": "G&A",
                "size": 31.25,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2407.55,
            "top": 1213.54,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 31.25,
                "weight": 400,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2407.55,
            "top": 1256.51,
            "anchor": "middle",
            "lines": [
              {
                "text": "8% of revenue",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2407.55,
            "top": 1294.27,
            "anchor": "middle",
            "lines": [
              {
                "text": "+0pp Y/Y",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      }
    }
  },
  "annotationsSvg": "<g><rect x=\"18.23\" y=\"1115.89\" width=\"151.04\" height=\"169.27\" rx=\"32.55\" fill=\"#2d8bff\"/><rect x=\"170.57\" y=\"1118.49\" width=\"148.44\" height=\"165.36\" rx=\"32.55\" fill=\"#2d8bff\"/><rect x=\"321.61\" y=\"1118.49\" width=\"333.33\" height=\"165.36\" rx=\"32.55\" fill=\"#2d8bff\"/><rect x=\"657.55\" y=\"1118.49\" width=\"334.64\" height=\"165.36\" rx=\"32.55\" fill=\"#2d8bff\"/><text x=\"93.75\" y=\"1171.88\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"800\" fill=\"#ffffff\">RPO</text><text x=\"93.75\" y=\"1212.24\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"rpo\">$4.5B</text><text x=\"93.75\" y=\"1252.6\" text-anchor=\"middle\" font-size=\"26.04\" font-weight=\"400\" fill=\"#ffffff\">+13% Y/Y</text><text x=\"244.79\" y=\"1171.88\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"800\" fill=\"#ffffff\">DBNE</text><text x=\"244.79\" y=\"1212.24\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"dbne\">100%</text><text x=\"244.79\" y=\"1252.6\" text-anchor=\"middle\" font-size=\"26.04\" font-weight=\"400\" fill=\"#ffffff\">TTM</text><text x=\"488.28\" y=\"1192.71\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"800\" fill=\"#ffffff\">Customers &gt; $100K</text><text x=\"485.68\" y=\"1235.68\" text-anchor=\"end\" font-size=\"28.65\" font-weight=\"400\" fill=\"#ffffff\">+8% Y/Y to</text><text x=\"496.09\" y=\"1235.68\" text-anchor=\"start\" font-size=\"28.65\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"customers_over_100k\">4,732</text><text x=\"824.87\" y=\"1171.88\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"800\" fill=\"#ffffff\">Montly Churn</text><text x=\"824.87\" y=\"1212.24\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"monthly_churn\">2.8%</text><text x=\"824.87\" y=\"1252.6\" text-anchor=\"middle\" font-size=\"26.04\" font-weight=\"400\" fill=\"#ffffff\">+0.1pp Y/Y</text><text x=\"212.24\" y=\"338.54\" text-anchor=\"middle\" font-size=\"37.76\" font-weight=\"800\" fill=\"#5e5e5e\">Q3 FY27</text><text x=\"212.24\" y=\"381.51\" text-anchor=\"middle\" font-size=\"28.65\" font-weight=\"400\" fill=\"#666666\">Ending Oct. 2026</text><text x=\"76.82\" y=\"1316.41\" text-anchor=\"start\" font-size=\"27.34\" font-weight=\"400\" fill=\"#666666\">RPO = Remaining Performance Obligation</text><text x=\"76.82\" y=\"1361.98\" text-anchor=\"start\" font-size=\"27.34\" font-weight=\"400\" fill=\"#666666\">DBNE = Enterprise Customers Dollar Based Net Expansion</text></g>",
  "rasterAnnotations": [
    {
      "src": "data/assets/raster-annotations/zoom/company-logo-zoom-q3-fy27.png",
      "x": 588,
      "y": 317,
      "width": 468,
      "height": 116,
      "clearance": true
    }
  ],
  "operatingMetrics": [
    {
      "id": "rpo",
      "value": "4.5",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$4.5B"
    },
    {
      "id": "dbne",
      "value": "100",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "100%"
    },
    {
      "id": "customers_over_100k",
      "value": "4732",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "4,732"
    },
    {
      "id": "monthly_churn",
      "value": "2.8",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "2.8%"
    }
  ],
  "i18n": {
    "preservedAnnotationText": [
      "RPO",
      "DBNE"
    ],
    "zh": {
      "name": "Zoom · 2027 财年第三季度",
      "meta": {
        "title": "Zoom 2027 财年第三季度利润表",
        "period": "2027 财年第三季度",
        "periodNote": "截至 2026 年 10 月",
        "titleTextLength": 1920
      },
      "nodes": {
        "enterprise": {
          "label": "企业客户",
          "notes": [
            "同比 +9%"
          ]
        },
        "online": {
          "label": "在线客户",
          "notes": [
            "同比 (1%)"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +5%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "毛利率 79%",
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
            "营业利润率 25%",
            "同比 (1 个百分点)"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "other": {
          "label": "其他收益",
          "notes": []
        },
        "investments": {
          "label": "投资收益",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "净利率 24%",
            "同比 (26 个百分点)"
          ]
        },
        "tax": {
          "label": "所得税",
          "notes": []
        },
        "sm": {
          "label": "销售与营销",
          "notes": [
            "占收入 28%",
            "同比 (0 个百分点)"
          ]
        },
        "rd": {
          "label": "研发",
          "notes": [
            "占收入 19%",
            "同比 +2 个百分点"
          ]
        },
        "ga": {
          "label": "一般及行政",
          "notes": [
            "占收入 8%",
            "同比 +0 个百分点"
          ]
        }
      },
      "layout": {
        "labels": {
          "enterprise": {
            "blocks": [
              {
                "x": 213.54,
                "top": 634.11,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "企业客户",
                    "size": 39.06,
                    "weight": 800,
                    "color": "#1464da"
                  }
                ]
              },
              {
                "x": 385.42,
                "top": 445.31,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39.06,
                    "weight": 400,
                    "color": "#1464da"
                  }
                ]
              },
              {
                "x": 385.42,
                "top": 498.7,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 +9%",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "online": {
            "blocks": [
              {
                "x": 213.54,
                "top": 993.49,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "在线客户",
                    "size": 39.06,
                    "weight": 800,
                    "color": "#1464da"
                  }
                ]
              },
              {
                "x": 384.11,
                "top": 848.96,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39.06,
                    "weight": 400,
                    "color": "#1464da"
                  }
                ]
              },
              {
                "x": 384.11,
                "top": 902.34,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 (1%)",
                    "size": 27.34,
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
                "x": 848.96,
                "top": 468.75,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "收入",
                    "size": 39.06,
                    "weight": 800,
                    "color": "#1464dd"
                  }
                ]
              },
              {
                "x": 847.66,
                "top": 523.44,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39.06,
                    "weight": 400,
                    "color": "#1464dd"
                  }
                ]
              },
              {
                "x": 848.96,
                "top": 575.52,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 +5%",
                    "size": 27.34,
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
                "x": 1324.22,
                "top": 351.56,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 39.06,
                    "weight": 800,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 1324.22,
                "top": 403.65,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39.06,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 1324.22,
                "top": 457.03,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "毛利率 79%",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 1324.22,
                "top": 494.79,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 +1 个百分点",
                    "size": 27.34,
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
                "x": 1317.71,
                "top": 1109.38,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "收入",
                    "size": 39.06,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1317.71,
                "top": 1154.95,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "成本",
                    "size": 39.06,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1317.71,
                "top": 1204.43,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 31.25,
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
                "x": 1787.76,
                "top": 256.51,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 39.06,
                    "weight": 800,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 1787.76,
                "top": 309.9,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39.06,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 1787.76,
                "top": 363.28,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "营业利润率 25%",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 1787.76,
                "top": 401.04,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 27.34,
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
                "x": 1783.85,
                "top": 949.22,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "营业",
                    "size": 39.06,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1783.85,
                "top": 994.79,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "费用",
                    "size": 39.06,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1783.85,
                "top": 1042.97,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 31.25,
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
                "x": 2091.15,
                "top": 216.15,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "其他收益",
                    "size": 31.25,
                    "weight": 800,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 2091.15,
                "top": 260.42,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 31.25,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ]
              }
            ]
          },
          "investments": {
            "blocks": [
              {
                "x": 2147.5,
                "top": 484.38,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "投资收益",
                    "size": 31.25,
                    "weight": 800,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 2147.5,
                "top": 527.34,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 31.25,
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
                "x": 2407.55,
                "top": 330.73,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "净利润",
                    "size": 39.06,
                    "weight": 800,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 2407.55,
                "top": 384.11,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39.06,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 2407.55,
                "top": 436.2,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "净利率 24%",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2407.55,
                "top": 473.96,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 (26 个百分点)",
                    "size": 27.34,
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
                "x": 2407.55,
                "top": 601.56,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "所得税",
                    "size": 31.25,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2407.55,
                "top": 643.23,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 31.25,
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
                "x": 2407.55,
                "top": 763.02,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "销售与营销",
                    "size": 31.25,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2407.55,
                "top": 804.69,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 31.25,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2407.55,
                "top": 846.35,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "占收入 28%",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2407.55,
                "top": 884.11,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 (0 个百分点)",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "rd": {
            "blocks": [
              {
                "x": 2407.55,
                "top": 980.47,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "研发",
                    "size": 31.25,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2407.55,
                "top": 1022.14,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 31.25,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2407.55,
                "top": 1065.1,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "占收入 19%",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2407.55,
                "top": 1102.86,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 +2 个百分点",
                    "size": 27.34,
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
                "x": 2407.55,
                "top": 1173.18,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "一般及行政",
                    "size": 31.25,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2407.55,
                "top": 1213.54,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 31.25,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2407.55,
                "top": 1256.51,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "占收入 8%",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2407.55,
                "top": 1294.27,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 +0 个百分点",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          }
        }
      },
      "annotationsSvg": "<g><rect x=\"18.23\" y=\"1115.89\" width=\"151.04\" height=\"169.27\" rx=\"32.55\" fill=\"#2d8bff\"/><rect x=\"170.57\" y=\"1118.49\" width=\"148.44\" height=\"165.36\" rx=\"32.55\" fill=\"#2d8bff\"/><rect x=\"321.61\" y=\"1118.49\" width=\"333.33\" height=\"165.36\" rx=\"32.55\" fill=\"#2d8bff\"/><rect x=\"657.55\" y=\"1118.49\" width=\"334.64\" height=\"165.36\" rx=\"32.55\" fill=\"#2d8bff\"/><text x=\"93.75\" y=\"1171.88\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"800\" fill=\"#ffffff\">RPO</text><text x=\"93.75\" y=\"1212.24\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"rpo\">$4.5B</text><text x=\"93.75\" y=\"1252.6\" text-anchor=\"middle\" font-size=\"26.04\" font-weight=\"400\" fill=\"#ffffff\">同比 +13%</text><text x=\"244.79\" y=\"1171.88\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"800\" fill=\"#ffffff\">DBNE</text><text x=\"244.79\" y=\"1212.24\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"dbne\">100%</text><text x=\"244.79\" y=\"1252.6\" text-anchor=\"middle\" font-size=\"26.04\" font-weight=\"400\" fill=\"#ffffff\">近 12 个月</text><text x=\"488.28\" y=\"1192.71\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"800\" fill=\"#ffffff\">收入超过 $100K 的客户</text><text x=\"485.68\" y=\"1235.68\" text-anchor=\"end\" font-size=\"28.65\" font-weight=\"400\" fill=\"#ffffff\">同比 +8%，至</text><text x=\"496.09\" y=\"1235.68\" text-anchor=\"start\" font-size=\"28.65\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"customers_over_100k\">4,732</text><text x=\"824.87\" y=\"1171.88\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"800\" fill=\"#ffffff\">月流失率</text><text x=\"824.87\" y=\"1212.24\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"monthly_churn\">2.8%</text><text x=\"824.87\" y=\"1252.6\" text-anchor=\"middle\" font-size=\"26.04\" font-weight=\"400\" fill=\"#ffffff\">同比 +0.1 个百分点</text><text x=\"212.24\" y=\"338.54\" text-anchor=\"middle\" font-size=\"37.76\" font-weight=\"800\" fill=\"#5e5e5e\">2027 财年第三季度</text><text x=\"212.24\" y=\"381.51\" text-anchor=\"middle\" font-size=\"28.65\" font-weight=\"400\" fill=\"#666666\">截至 2026 年 10 月</text><text x=\"76.82\" y=\"1316.41\" text-anchor=\"start\" font-size=\"27.34\" font-weight=\"400\" fill=\"#666666\">RPO = 剩余履约义务</text><text x=\"76.82\" y=\"1361.98\" text-anchor=\"start\" font-size=\"27.34\" font-weight=\"400\" fill=\"#666666\">DBNE = 企业客户净金额扩张率</text></g>"
    }
  }
};
window.DATASETS.push(d);
}
