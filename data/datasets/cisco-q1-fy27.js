/* Cisco Q1 FY27 income statement, with Source-matched fixed Sankey layout. */
(function () {
  const d = {
    "key": "cisco-q1-fy27",
    "name": "Cisco · Q1 FY27",
    "company": "Cisco",
    "meta": {
      "company": "Cisco",
      "title": "Cisco Q1 FY27 Income Statement",
      "period": "Q1 FY27",
      "periodNote": "Ending Oct. 2026",
      "currency": "$",
      "unit": "B",
      "decimals": 1,
      "referenceImage": {
        "src": "input/processed/cisco-q1-fy27.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1334,
      "titleY": 198,
      "titleSize": 126,
      "titleWeight": 800,
      "titleTextLength": 2042,
      "periodX": 2443,
      "periodY": 285,
      "periodNoteY": 326,
      "logoX": 946,
      "logoY": 269,
      "logoWidth": 439,
      "logoHeight": 233,
      "logoViewBox": "0 0 439 233",
      "logoSvg": "\n  <g fill=\"#00a2df\">\n    <rect x=\"0\" y=\"62\" width=\"20\" height=\"40\" rx=\"10\"/>\n    <rect x=\"52\" y=\"36\" width=\"20\" height=\"66\" rx=\"10\"/>\n    <rect x=\"105\" y=\"0\" width=\"20\" height=\"120\" rx=\"10\"/>\n    <rect x=\"157\" y=\"36\" width=\"20\" height=\"66\" rx=\"10\"/>\n    <rect x=\"210\" y=\"62\" width=\"20\" height=\"40\" rx=\"10\"/>\n    <rect x=\"262\" y=\"36\" width=\"20\" height=\"66\" rx=\"10\"/>\n    <rect x=\"314\" y=\"0\" width=\"20\" height=\"120\" rx=\"10\"/>\n    <rect x=\"367\" y=\"36\" width=\"20\" height=\"66\" rx=\"10\"/>\n    <rect x=\"419\" y=\"62\" width=\"20\" height=\"40\" rx=\"10\"/>\n    <path d=\"M98 155v21c-5-3-11-5-18-5a21 21 0 0 0 0 42c7 0 13-2 18-5v21c-6 2-12 3-19 3-23 0-40-17-40-40s17-40 40-40c7 0 13 1 19 3Z\"/>\n    <path d=\"M124 153h20v77h-20zM214 155v17c-7-2-14-4-20-4-8 0-11 3-11 6 0 4 5 6 12 8 15 5 23 12 23 24 0 16-12 26-32 26-9 0-17-1-24-3v-18c8 3 16 4 23 4 8 0 12-3 12-7 0-4-5-6-11-8-16-5-23-12-23-24 0-14 11-24 29-24 8 0 15 1 22 3Z\"/>\n    <path d=\"M294 155v21c-5-3-11-5-18-5a21 21 0 0 0 0 42c7 0 13-2 18-5v21c-6 2-12 3-19 3-23 0-40-17-40-40s17-40 40-40c7 0 13 1 19 3Z\"/>\n    <path fill-rule=\"evenodd\" d=\"M400 192a40 40 0 1 1-80 0 40 40 0 0 1 80 0Zm-20 0a20 20 0 1 0-40 0 20 20 0 0 0 40 0Z\"/>\n  </g>\n"
    },
    "render": {
      "width": 2667,
      "height": 1500,
      "background": "#f2f2f2",
      "titleColor": "#155077",
      "subtitleColor": "#666666",
      "noteColor": "#666666",
      "nodeWidth": 73,
      "nodeRadius": 0,
      "linkOpacity": 1,
      "palette": {
        "source": {
          "node": "#00a2df",
          "label": "#00a1df"
        },
        "hub": {
          "node": "#00a2df",
          "label": "#00a1df"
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
        "source": "#85cee9",
        "hub": "#85cee9",
        "profit": "#99cd99",
        "cost": "#e08585"
      },
      "type": {
        "name": 40,
        "value": 39,
        "note": 28,
        "lineGap": 8
      },
      "interfaceAudit": {
        "mode": "error"
      }
    },
    "layout": {
      "scale": 16.85,
      "nodes": {
        "networking": {
          "x": 386,
          "y": 518.6,
          "width": 73,
          "height": 187.6
        },
        "security": {
          "x": 386,
          "y": 856.6,
          "width": 73,
          "height": 36.4
        },
        "collaboration": {
          "x": 386,
          "y": 1043.4,
          "width": 73,
          "height": 19.6
        },
        "observability": {
          "x": 386,
          "y": 1213.5,
          "width": 73,
          "height": 5.0
        },
        "products": {
          "x": 759.2,
          "y": 612.4,
          "width": 73,
          "height": 247.3
        },
        "services": {
          "x": 759.2,
          "y": 1055.2,
          "width": 73,
          "height": 65.4
        },
        "revenue": {
          "x": 1133.2,
          "y": 720,
          "width": 73,
          "height": 312
        },
        "gross_profit": {
          "x": 1507.2,
          "y": 624.2,
          "width": 73,
          "height": 198.6
        },
        "cost_of_sales": {
          "x": 1507.2,
          "y": 1009.8,
          "width": 73,
          "height": 113.8
        },
        "product_cost_of_sales": {
          "x": 1678,
          "y": 1086,
          "width": 73,
          "height": 94.7
        },
        "services_cost_of_sales": {
          "x": 1680.4,
          "y": 1253.8,
          "width": 73,
          "height": 19.0
        },
        "operating_profit": {
          "x": 1881,
          "y": 540,
          "width": 73,
          "height": 94.2
        },
        "operating_expenses": {
          "x": 1881,
          "y": 788,
          "width": 73,
          "height": 104.4
        },
        "net_profit": {
          "x": 2254,
          "y": 438.6,
          "width": 73,
          "height": 77.2
        },
        "tax": {
          "x": 2254,
          "y": 737,
          "width": 73,
          "height": 15.5
        },
        "other": {
          "x": 2254,
          "y": 856.8,
          "width": 73,
          "height": 2.3
        },
        "sm": {
          "x": 2254,
          "y": 961.5,
          "width": 73,
          "height": 47.9
        },
        "rnd": {
          "x": 2254,
          "y": 1094.8,
          "width": 73,
          "height": 40.8
        },
        "ga": {
          "x": 2254,
          "y": 1229.8,
          "width": 73,
          "height": 12.2
        },
        "amortization": {
          "x": 2254,
          "y": 1338,
          "width": 73,
          "height": 3
        }
      },
      "labels": {
        "networking": {
          "blocks": [
            {
              "x": 350,
              "top": 588,
              "anchor": "end",
              "lines": [
                {
                  "text": "Networking",
                  "size": 40,
                  "weight": 800,
                  "color": "#00a1df"
                }
              ]
            },
            {
              "x": 421,
              "top": 429,
              "anchor": "middle",
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#00a1df"
                }
              ]
            },
            {
              "x": 421,
              "top": 479,
              "anchor": "middle",
              "lines": [
                {
                  "text": "+43% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "security": {
          "blocks": [
            {
              "x": 340,
              "top": 850,
              "anchor": "end",
              "lines": [
                {
                  "text": "Security",
                  "size": 40,
                  "weight": 800,
                  "color": "#00a1df"
                }
              ]
            },
            {
              "x": 419,
              "top": 767,
              "anchor": "middle",
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#00a1df"
                }
              ]
            },
            {
              "x": 419,
              "top": 816,
              "anchor": "middle",
              "lines": [
                {
                  "text": "+7% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "collaboration": {
          "blocks": [
            {
              "x": 337,
              "top": 1029,
              "anchor": "end",
              "lines": [
                {
                  "text": "Collaboration",
                  "size": 40,
                  "weight": 800,
                  "color": "#00a1df"
                }
              ]
            },
            {
              "x": 419,
              "top": 951,
              "anchor": "middle",
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#00a1df"
                }
              ]
            },
            {
              "x": 419,
              "top": 1001,
              "anchor": "middle",
              "lines": [
                {
                  "text": "+8% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "observability": {
          "blocks": [
            {
              "x": 339,
              "top": 1192,
              "anchor": "end",
              "lines": [
                {
                  "text": "Observability",
                  "size": 40,
                  "weight": 800,
                  "color": "#00a1df"
                }
              ]
            },
            {
              "x": 419,
              "top": 1120,
              "anchor": "middle",
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#00a1df"
                }
              ]
            },
            {
              "x": 419,
              "top": 1169,
              "anchor": "middle",
              "lines": [
                {
                  "text": "+2% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "products": {
          "blocks": [
            {
              "x": 795,
              "top": 467,
              "anchor": "middle",
              "lines": [
                {
                  "text": "Products",
                  "size": 40,
                  "weight": 800,
                  "color": "#00a1df"
                }
              ]
            },
            {
              "x": 795,
              "top": 522,
              "anchor": "middle",
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#00a1df"
                }
              ]
            },
            {
              "x": 795,
              "top": 572,
              "anchor": "middle",
              "lines": [
                {
                  "text": "+32% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "services": {
          "blocks": [
            {
              "x": 796,
              "top": 1141,
              "anchor": "middle",
              "lines": [
                {
                  "text": "Services",
                  "size": 40,
                  "weight": 800,
                  "color": "#00a1df"
                }
              ]
            },
            {
              "x": 796,
              "top": 1195,
              "anchor": "middle",
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#00a1df"
                }
              ]
            },
            {
              "x": 796,
              "top": 1247,
              "anchor": "middle",
              "lines": [
                {
                  "text": "+1% Y/Y",
                  "size": 28,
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
              "x": 1167,
              "top": 576,
              "anchor": "middle",
              "lines": [
                {
                  "text": "Revenue",
                  "size": 40,
                  "weight": 800,
                  "color": "#00a1df"
                }
              ]
            },
            {
              "x": 1167,
              "top": 630,
              "anchor": "middle",
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#00a1df"
                }
              ]
            },
            {
              "x": 1167,
              "top": 680,
              "anchor": "middle",
              "lines": [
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
              "x": 1540,
              "top": 440,
              "anchor": "middle",
              "lines": [
                {
                  "text": "Gross profit",
                  "size": 40,
                  "weight": 800,
                  "color": "#008f51"
                }
              ]
            },
            {
              "x": 1540,
              "top": 496,
              "anchor": "middle",
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#008f51"
                }
              ]
            },
            {
              "x": 1540,
              "top": 546,
              "anchor": "middle",
              "lines": [
                {
                  "text": "64% margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 1540,
              "top": 585,
              "anchor": "middle",
              "lines": [
                {
                  "text": "(2pp) Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "cost_of_sales": {
          "blocks": [
            {
              "x": 1541,
              "top": 1144,
              "anchor": "middle",
              "lines": [
                {
                  "text": "Cost of",
                  "size": 40,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 1541,
              "top": 1190,
              "anchor": "middle",
              "lines": [
                {
                  "text": "sales",
                  "size": 40,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 1541,
              "top": 1241,
              "anchor": "middle",
              "lines": [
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
        "product_cost_of_sales": {
          "blocks": [
            {
              "x": 1889,
              "top": 1085,
              "anchor": "middle",
              "lines": [
                {
                  "text": "Products",
                  "size": 33,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 1889,
              "top": 1129,
              "anchor": "middle",
              "lines": [
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 1889,
              "top": 1170,
              "anchor": "middle",
              "lines": [
                {
                  "text": "62% gross margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "services_cost_of_sales": {
          "blocks": [
            {
              "x": 1889,
              "top": 1225,
              "anchor": "middle",
              "lines": [
                {
                  "text": "Services",
                  "size": 33,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 1889,
              "top": 1269,
              "anchor": "middle",
              "lines": [
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 1889,
              "top": 1309,
              "anchor": "middle",
              "lines": [
                {
                  "text": "71% gross margin",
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
              "x": 1914,
              "top": 358,
              "anchor": "middle",
              "lines": [
                {
                  "text": "Operating profit",
                  "size": 40,
                  "weight": 800,
                  "color": "#008f51"
                }
              ]
            },
            {
              "x": 1914,
              "top": 412,
              "anchor": "middle",
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#008f51"
                }
              ]
            },
            {
              "x": 1914,
              "top": 463,
              "anchor": "middle",
              "lines": [
                {
                  "text": "30% margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 1914,
              "top": 501,
              "anchor": "middle",
              "lines": [
                {
                  "text": "+8pp Y/Y",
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
              "x": 1914,
              "top": 912,
              "anchor": "middle",
              "lines": [
                {
                  "text": "Operating",
                  "size": 40,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 1914,
              "top": 959,
              "anchor": "middle",
              "lines": [
                {
                  "text": "expenses",
                  "size": 40,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 1914,
              "top": 1011,
              "anchor": "middle",
              "lines": [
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
        "net_profit": {
          "blocks": [
            {
              "x": 2443,
              "top": 412,
              "anchor": "middle",
              "lines": [
                {
                  "text": "Net profit",
                  "size": 40,
                  "weight": 800,
                  "color": "#008f51"
                }
              ]
            },
            {
              "x": 2443,
              "top": 468,
              "anchor": "middle",
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#008f51"
                }
              ]
            },
            {
              "x": 2443,
              "top": 517,
              "anchor": "middle",
              "lines": [
                {
                  "text": "25% margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 2443,
              "top": 556,
              "anchor": "middle",
              "lines": [
                {
                  "text": "+5pp Y/Y",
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
              "x": 2443,
              "top": 713,
              "anchor": "middle",
              "lines": [
                {
                  "text": "Tax",
                  "size": 33,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2443,
              "top": 755,
              "anchor": "middle",
              "lines": [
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
        "other": {
          "blocks": [
            {
              "x": 2443,
              "top": 821,
              "anchor": "middle",
              "lines": [
                {
                  "text": "Other",
                  "size": 33,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2443,
              "top": 865,
              "anchor": "middle",
              "lines": [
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
        "sm": {
          "blocks": [
            {
              "x": 2443,
              "top": 950,
              "anchor": "middle",
              "lines": [
                {
                  "text": "S&M",
                  "size": 33,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2443,
              "top": 994,
              "anchor": "middle",
              "lines": [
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
              "x": 2443,
              "top": 1081,
              "anchor": "middle",
              "lines": [
                {
                  "text": "R&D",
                  "size": 33,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2443,
              "top": 1125,
              "anchor": "middle",
              "lines": [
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
        "ga": {
          "blocks": [
            {
              "x": 2443,
              "top": 1203,
              "anchor": "middle",
              "lines": [
                {
                  "text": "G&A",
                  "size": 33,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2443,
              "top": 1246,
              "anchor": "middle",
              "lines": [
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
        "amortization": {
          "blocks": [
            {
              "x": 2443,
              "top": 1303,
              "anchor": "middle",
              "lines": [
                {
                  "text": "Amortization",
                  "size": 33,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2443,
              "top": 1347,
              "anchor": "middle",
              "lines": [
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
        "id": "networking",
        "col": 0,
        "order": 0,
        "type": "source",
        "label": "Networking",
        "value": 11.132,
        "notes": [
          "+43% Y/Y"
        ]
      },
      {
        "id": "security",
        "col": 0,
        "order": 1,
        "type": "source",
        "label": "Security",
        "value": 2.12,
        "notes": [
          "+7% Y/Y"
        ]
      },
      {
        "id": "collaboration",
        "col": 0,
        "order": 2,
        "type": "source",
        "label": "Collaboration",
        "value": 1.136,
        "notes": [
          "+8% Y/Y"
        ]
      },
      {
        "id": "observability",
        "col": 0,
        "order": 3,
        "type": "source",
        "label": "Observability",
        "value": 0.279,
        "notes": [
          "+2% Y/Y"
        ]
      },
      {
        "id": "products",
        "col": 1,
        "order": 0,
        "type": "source",
        "label": "Products",
        "value": 14.667,
        "notes": [
          "+32% Y/Y"
        ]
      },
      {
        "id": "services",
        "col": 1,
        "order": 1,
        "type": "source",
        "label": "Services",
        "value": 3.85,
        "notes": [
          "+1% Y/Y"
        ]
      },
      {
        "id": "revenue",
        "col": 2,
        "order": 0,
        "type": "hub",
        "label": "Revenue",
        "value": 18.517,
        "notes": [
          "+24% Y/Y"
        ]
      },
      {
        "id": "gross_profit",
        "col": 3,
        "order": 0,
        "type": "profit",
        "label": "Gross profit",
        "value": 11.788,
        "notes": [
          "64% margin",
          "(2pp) Y/Y"
        ]
      },
      {
        "id": "cost_of_sales",
        "col": 3,
        "order": 1,
        "type": "cost",
        "label": [
          "Cost of",
          "sales"
        ],
        "value": 6.729
      },
      {
        "id": "product_cost_of_sales",
        "col": 4,
        "order": 0,
        "type": "cost",
        "label": "Products",
        "value": 5.61,
        "notes": [
          "62% gross margin"
        ]
      },
      {
        "id": "services_cost_of_sales",
        "col": 4,
        "order": 1,
        "type": "cost",
        "label": "Services",
        "value": 1.119,
        "notes": [
          "71% gross margin"
        ]
      },
      {
        "id": "operating_profit",
        "col": 4,
        "order": 0,
        "type": "profit",
        "label": "Operating profit",
        "value": 5.598,
        "notes": [
          "30% margin",
          "+8pp Y/Y"
        ]
      },
      {
        "id": "operating_expenses",
        "col": 4,
        "order": 1,
        "type": "cost",
        "label": [
          "Operating",
          "expenses"
        ],
        "value": 6.19
      },
      {
        "id": "net_profit",
        "col": 5,
        "order": 0,
        "type": "profit",
        "label": "Net profit",
        "value": 4.552,
        "notes": [
          "25% margin",
          "+5pp Y/Y"
        ]
      },
      {
        "id": "tax",
        "col": 5,
        "order": 1,
        "type": "cost",
        "label": "Tax",
        "value": 0.943
      },
      {
        "id": "other",
        "col": 5,
        "order": 2,
        "type": "cost",
        "label": "Other",
        "value": 0.103
      },
      {
        "id": "sm",
        "col": 5,
        "order": 3,
        "type": "cost",
        "label": "S&M",
        "value": 2.831
      },
      {
        "id": "rnd",
        "col": 5,
        "order": 4,
        "type": "cost",
        "label": "R&D",
        "value": 2.423
      },
      {
        "id": "ga",
        "col": 5,
        "order": 5,
        "type": "cost",
        "label": "G&A",
        "value": 0.717
      },
      {
        "id": "amortization",
        "col": 5,
        "order": 6,
        "type": "cost",
        "label": "Amortization",
        "value": 0.191
      }
    ],
    "links": [
      {
        "source": "networking",
        "target": "products",
        "value": 11.132,
        "width": 187.6,
        "sourceWidth": 187.6,
        "targetWidth": 187.6,
        "y0": 612.4,
        "y1": 706.2,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#85cee9"
      },
      {
        "source": "security",
        "target": "products",
        "value": 2.12,
        "width": 36,
        "sourceWidth": 36.4,
        "targetWidth": 36,
        "y0": 874.8,
        "y1": 818.0,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#85cee9"
      },
      {
        "source": "collaboration",
        "target": "products",
        "value": 1.136,
        "width": 19,
        "sourceWidth": 19.6,
        "targetWidth": 19,
        "y0": 1053.2,
        "y1": 845.5,
        "sourceOrder": 0,
        "targetOrder": 2,
        "linkTint": "#85cee9"
      },
      {
        "source": "observability",
        "target": "products",
        "value": 0.279,
        "width": 4.7,
        "sourceWidth": 5.0,
        "targetWidth": 4.7,
        "y0": 1216.0,
        "y1": 857.35,
        "sourceOrder": 0,
        "targetOrder": 3,
        "linkTint": "#85cee9"
      },
      {
        "source": "products",
        "target": "revenue",
        "value": 14.667,
        "width": 247.5,
        "sourceWidth": 247.3,
        "targetWidth": 247.5,
        "y0": 736.05,
        "y1": 843.75,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#85cee9"
      },
      {
        "source": "services",
        "target": "revenue",
        "value": 3.85,
        "width": 64.5,
        "sourceWidth": 65.4,
        "targetWidth": 64.5,
        "y0": 1087.9,
        "y1": 999.75,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#85cee9"
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 11.788,
        "width": 198.6,
        "sourceWidth": 198.5,
        "targetWidth": 198.6,
        "y0": 819.25,
        "y1": 723.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "revenue",
        "target": "cost_of_sales",
        "value": 6.729,
        "width": 113.8,
        "sourceWidth": 113.5,
        "targetWidth": 113.8,
        "y0": 975.25,
        "y1": 1066.7,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "cost_of_sales",
        "target": "product_cost_of_sales",
        "value": 5.61,
        "width": 94.7,
        "sourceWidth": 95.2,
        "targetWidth": 94.7,
        "y0": 1057.4,
        "y1": 1133.35,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "cost_of_sales",
        "target": "services_cost_of_sales",
        "value": 1.119,
        "width": 19.0,
        "sourceWidth": 18.6,
        "targetWidth": 19.0,
        "y0": 1114.3,
        "y1": 1263.3,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 5.598,
        "width": 94.2,
        "sourceWidth": 93.8,
        "targetWidth": 94.2,
        "y0": 671.1,
        "y1": 587.1,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 6.19,
        "width": 104.4,
        "sourceWidth": 104.8,
        "targetWidth": 104.4,
        "y0": 770.4,
        "y1": 840.2,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 4.552,
        "width": 77.2,
        "sourceWidth": 76.8,
        "targetWidth": 77.2,
        "y0": 578.4,
        "y1": 477.2,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "operating_profit",
        "target": "tax",
        "value": 0.943,
        "width": 15.5,
        "sourceWidth": 15.3,
        "targetWidth": 15.5,
        "y0": 624.45,
        "y1": 744.75,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_profit",
        "target": "other",
        "value": 0.103,
        "width": 2.3,
        "sourceWidth": 2.1,
        "targetWidth": 2.3,
        "y0": 633.15,
        "y1": 857.95,
        "sourceOrder": 2,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "sm",
        "value": 2.831,
        "width": 47.9,
        "sourceWidth": 48,
        "targetWidth": 47.9,
        "y0": 812.0,
        "y1": 985.45,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "rnd",
        "value": 2.423,
        "width": 40.8,
        "sourceWidth": 41,
        "targetWidth": 40.8,
        "y0": 856.5,
        "y1": 1115.2,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "ga",
        "value": 0.717,
        "width": 12.2,
        "sourceWidth": 12,
        "targetWidth": 12.2,
        "y0": 883.0,
        "y1": 1235.9,
        "sourceOrder": 2,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "amortization",
        "value": 0.191,
        "width": 3,
        "sourceWidth": 3.4,
        "targetWidth": 3,
        "y0": 890.7,
        "y1": 1339.5,
        "sourceOrder": 3,
        "targetOrder": 0,
        "linkTint": "#e08585"
      }
    ],
    "i18n": {
      "zh": {
        "name": "思科 · 2027 财年第一季度",
        "meta": {
          "title": "思科 2027 财年第一季度利润表",
          "period": "2027 财年第一季度",
          "periodNote": "截至 2026 年 10 月",
          "titleTextLength": 1780
        },
        "nodes": {
          "networking": {
            "label": "网络",
            "notes": [
              "同比 +43%"
            ]
          },
          "security": {
            "label": "安全",
            "notes": [
              "同比 +7%"
            ]
          },
          "collaboration": {
            "label": "协作",
            "notes": [
              "同比 +8%"
            ]
          },
          "observability": {
            "label": "可观测性",
            "notes": [
              "同比 +2%"
            ]
          },
          "products": {
            "label": "产品",
            "notes": [
              "同比 +32%"
            ]
          },
          "services": {
            "label": "服务",
            "notes": [
              "同比 +1%"
            ]
          },
          "revenue": {
            "label": "收入",
            "notes": [
              "同比 +24%"
            ]
          },
          "gross_profit": {
            "label": "毛利润",
            "notes": [
              "利润率 64%",
              "同比 (2 个百分点)"
            ]
          },
          "cost_of_sales": {
            "label": [
              "销售",
              "成本"
            ]
          },
          "product_cost_of_sales": {
            "label": "产品",
            "notes": [
              "毛利率 62%"
            ]
          },
          "services_cost_of_sales": {
            "label": "服务",
            "notes": [
              "毛利率 71%"
            ]
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 30%",
              "同比 +8 个百分点"
            ]
          },
          "operating_expenses": {
            "label": [
              "运营",
              "费用"
            ]
          },
          "net_profit": {
            "label": "净利润",
            "notes": [
              "利润率 25%",
              "同比 +5 个百分点"
            ]
          },
          "tax": {
            "label": "税费"
          },
          "other": {
            "label": "其他"
          },
          "sm": {
            "label": "销售与市场"
          },
          "rnd": {
            "label": "研发"
          },
          "ga": {
            "label": "一般及行政"
          },
          "amortization": {
            "label": "摊销"
          }
        },
        "layout": {
          "labels": {
            "networking": {
              "blocks": [
                {
                  "x": 350,
                  "top": 588,
                  "anchor": "end",
                  "lines": [
                    {
                      "text": "网络",
                      "size": 40,
                      "weight": 800,
                      "color": "#00a1df"
                    }
                  ]
                },
                {
                  "x": 421,
                  "top": 429,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400,
                      "color": "#00a1df"
                    }
                  ]
                },
                {
                  "x": 421,
                  "top": 479,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "同比 +43%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "security": {
              "blocks": [
                {
                  "x": 340,
                  "top": 850,
                  "anchor": "end",
                  "lines": [
                    {
                      "text": "安全",
                      "size": 40,
                      "weight": 800,
                      "color": "#00a1df"
                    }
                  ]
                },
                {
                  "x": 419,
                  "top": 767,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400,
                      "color": "#00a1df"
                    }
                  ]
                },
                {
                  "x": 419,
                  "top": 816,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "同比 +7%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "collaboration": {
              "blocks": [
                {
                  "x": 337,
                  "top": 1029,
                  "anchor": "end",
                  "lines": [
                    {
                      "text": "协作",
                      "size": 40,
                      "weight": 800,
                      "color": "#00a1df"
                    }
                  ]
                },
                {
                  "x": 419,
                  "top": 951,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400,
                      "color": "#00a1df"
                    }
                  ]
                },
                {
                  "x": 419,
                  "top": 1001,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "同比 +8%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "observability": {
              "blocks": [
                {
                  "x": 339,
                  "top": 1192,
                  "anchor": "end",
                  "lines": [
                    {
                      "text": "可观测性",
                      "size": 40,
                      "weight": 800,
                      "color": "#00a1df"
                    }
                  ]
                },
                {
                  "x": 419,
                  "top": 1120,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400,
                      "color": "#00a1df"
                    }
                  ]
                },
                {
                  "x": 419,
                  "top": 1169,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "同比 +2%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "products": {
              "blocks": [
                {
                  "x": 795,
                  "top": 467,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "产品",
                      "size": 40,
                      "weight": 800,
                      "color": "#00a1df"
                    }
                  ]
                },
                {
                  "x": 795,
                  "top": 522,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400,
                      "color": "#00a1df"
                    }
                  ]
                },
                {
                  "x": 795,
                  "top": 572,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "同比 +32%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "services": {
              "blocks": [
                {
                  "x": 796,
                  "top": 1141,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "服务",
                      "size": 40,
                      "weight": 800,
                      "color": "#00a1df"
                    }
                  ]
                },
                {
                  "x": 796,
                  "top": 1195,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400,
                      "color": "#00a1df"
                    }
                  ]
                },
                {
                  "x": 796,
                  "top": 1247,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "同比 +1%",
                      "size": 28,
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
                  "x": 1167,
                  "top": 576,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "收入",
                      "size": 40,
                      "weight": 800,
                      "color": "#00a1df"
                    }
                  ]
                },
                {
                  "x": 1167,
                  "top": 630,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400,
                      "color": "#00a1df"
                    }
                  ]
                },
                {
                  "x": 1167,
                  "top": 680,
                  "anchor": "middle",
                  "lines": [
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
                  "x": 1540,
                  "top": 440,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "毛利润",
                      "size": 40,
                      "weight": 800,
                      "color": "#008f51"
                    }
                  ]
                },
                {
                  "x": 1540,
                  "top": 496,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400,
                      "color": "#008f51"
                    }
                  ]
                },
                {
                  "x": 1540,
                  "top": 546,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "利润率 64%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 1540,
                  "top": 585,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "同比 (2 个百分点)",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "cost_of_sales": {
              "blocks": [
                {
                  "x": 1541,
                  "top": 1144,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "销售",
                      "size": 40,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 1541,
                  "top": 1190,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "成本",
                      "size": 40,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 1541,
                  "top": 1241,
                  "anchor": "middle",
                  "lines": [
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
            "product_cost_of_sales": {
              "blocks": [
                {
                  "x": 1889,
                  "top": 1085,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "产品",
                      "size": 33,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 1889,
                  "top": 1129,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 1889,
                  "top": 1170,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "毛利率 62%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "services_cost_of_sales": {
              "blocks": [
                {
                  "x": 1889,
                  "top": 1225,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "服务",
                      "size": 33,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 1889,
                  "top": 1269,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 1889,
                  "top": 1309,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "毛利率 71%",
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
                  "x": 1914,
                  "top": 358,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "营业利润",
                      "size": 40,
                      "weight": 800,
                      "color": "#008f51"
                    }
                  ]
                },
                {
                  "x": 1914,
                  "top": 412,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400,
                      "color": "#008f51"
                    }
                  ]
                },
                {
                  "x": 1914,
                  "top": 463,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "利润率 30%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 1914,
                  "top": 501,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "同比 +8 个百分点",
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
                  "x": 1914,
                  "top": 912,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "运营",
                      "size": 40,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 1914,
                  "top": 959,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "费用",
                      "size": 40,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 1914,
                  "top": 1011,
                  "anchor": "middle",
                  "lines": [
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
            "net_profit": {
              "blocks": [
                {
                  "x": 2443,
                  "top": 412,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "净利润",
                      "size": 40,
                      "weight": 800,
                      "color": "#008f51"
                    }
                  ]
                },
                {
                  "x": 2443,
                  "top": 468,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400,
                      "color": "#008f51"
                    }
                  ]
                },
                {
                  "x": 2443,
                  "top": 517,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "利润率 25%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 2443,
                  "top": 556,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "同比 +5 个百分点",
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
                  "x": 2443,
                  "top": 713,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "税费",
                      "size": 33,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2443,
                  "top": 755,
                  "anchor": "middle",
                  "lines": [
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
            "other": {
              "blocks": [
                {
                  "x": 2443,
                  "top": 821,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "其他",
                      "size": 33,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2443,
                  "top": 865,
                  "anchor": "middle",
                  "lines": [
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
            "sm": {
              "blocks": [
                {
                  "x": 2443,
                  "top": 950,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "销售与市场",
                      "size": 33,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2443,
                  "top": 994,
                  "anchor": "middle",
                  "lines": [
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
                  "x": 2443,
                  "top": 1081,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "研发",
                      "size": 33,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2443,
                  "top": 1125,
                  "anchor": "middle",
                  "lines": [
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
            "ga": {
              "blocks": [
                {
                  "x": 2443,
                  "top": 1203,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "一般及行政",
                      "size": 33,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2443,
                  "top": 1246,
                  "anchor": "middle",
                  "lines": [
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
            "amortization": {
              "blocks": [
                {
                  "x": 2443,
                  "top": 1303,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "摊销",
                      "size": 33,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2443,
                  "top": 1347,
                  "anchor": "middle",
                  "lines": [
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
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
