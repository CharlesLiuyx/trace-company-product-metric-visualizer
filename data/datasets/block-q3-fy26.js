(() => {
window.DATASETS = window.DATASETS || [];
const d = {
  "key": "block-q3-fy26",
  "name": "Block · Q3 FY26",
  "company": "Block",
  "meta": {
    "company": "Block",
    "title": "Block Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "",
    "currency": "$",
    "unit": "B",
    "decimals": 3,
    "referenceImage": {
      "src": "input/processed/block-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334,
    "titleY": 176,
    "titleSize": 117,
    "titleWeight": 800,
    "titleTextLength": 2060,
    "periodX": -1000,
    "periodY": -1000,
    "periodNoteY": -950,
    "hidePeriodStamp": true
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "interfaceAudit": {
      "mode": "error"
    },
    "nodeRadius": 0,
    "allowRasterAnnotations": true,
    "labelWeight": 600,
    "valueWeight": 300,
    "titleColor": "#155077",
    "subtitleColor": "#666666",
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
    "linkTint": {
      "source": "#858585",
      "hub": null,
      "profit": "#99cd99",
      "cost": "#e08585"
    },
    "linkOpacity": 1,
    "type": {
      "name": 40,
      "value": 39,
      "note": 29,
      "lineGap": 8
    },
    "nodeWidth": 72
  },
  "nodes": [
    {
      "id": "commerce_enablement",
      "label": [
        "Commerce",
        "Enablement"
      ],
      "value": 3.475923,
      "type": "source",
      "col": 0,
      "order": 0,
      "notes": [
        "+16% Y/Y",
        "54% gross margin"
      ]
    },
    {
      "id": "financial_solutions",
      "label": [
        "Financial",
        "Solutions"
      ],
      "value": 1.439629,
      "type": "source",
      "col": 0,
      "order": 1,
      "notes": [
        "+31% Y/Y",
        "93% gross margin"
      ]
    },
    {
      "id": "bitcoin_ecosystem",
      "label": [
        "Bitcoin",
        "Ecosystem"
      ],
      "value": 1.803807,
      "type": "source",
      "col": 0,
      "order": 2,
      "notes": [
        "(11%) Y/Y",
        "3% gross margin"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 6.719359,
      "type": "hub",
      "col": 1,
      "order": 3,
      "notes": [
        "+10% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 3.235273,
      "type": "profit",
      "col": 2,
      "order": 4,
      "notes": [
        "+22% Y/Y"
      ]
    },
    {
      "id": "cost_of_revenue",
      "label": [
        "Cost of",
        "revenue"
      ],
      "value": 3.484086,
      "type": "cost",
      "col": 2,
      "order": 5,
      "notes": []
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 0.428491,
      "type": "profit",
      "col": 3,
      "order": 6,
      "notes": [
        "6% margin",
        "(0pp) Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": [
        "Operating",
        "expenses"
      ],
      "value": 2.806782,
      "type": "cost",
      "col": 3,
      "order": 7,
      "notes": []
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 0.564141,
      "type": "profit",
      "col": 5,
      "order": 8,
      "notes": [
        "+1% margin",
        "(8pp) Y/Y"
      ]
    },
    {
      "id": "other_non_operating",
      "label": "Other",
      "value": 0.184,
      "type": "profit",
      "col": 4,
      "order": 9,
      "notes": []
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 0.04835,
      "type": "cost",
      "col": 5,
      "order": 10,
      "notes": []
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 0.847461,
      "type": "cost",
      "col": 5,
      "order": 11,
      "notes": []
    },
    {
      "id": "sales_marketing",
      "label": "S&M",
      "value": 0.6879,
      "type": "cost",
      "col": 5,
      "order": 12,
      "notes": []
    },
    {
      "id": "product_development",
      "label": [
        "Product",
        "Development"
      ],
      "value": 0.63559,
      "type": "cost",
      "col": 5,
      "order": 13,
      "notes": []
    },
    {
      "id": "loan_losses",
      "label": "Loan losses",
      "value": 0.601706,
      "type": "cost",
      "col": 5,
      "order": 14,
      "notes": []
    },
    {
      "id": "other_operating",
      "label": "Other",
      "value": 0.034125,
      "type": "cost",
      "col": 5,
      "order": 15,
      "notes": []
    }
  ],
  "links": [
    {
      "source": "commerce_enablement",
      "target": "revenue",
      "value": 3.475923,
      "sourceWidth": 180,
      "targetWidth": 180,
      "y0": 583.0,
      "y1": 766.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#858585"
    },
    {
      "source": "financial_solutions",
      "target": "revenue",
      "value": 1.439629,
      "sourceWidth": 74,
      "targetWidth": 74,
      "y0": 889.0,
      "y1": 893.0,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#858585"
    },
    {
      "source": "bitcoin_ecosystem",
      "target": "revenue",
      "value": 1.803807,
      "sourceWidth": 94,
      "targetWidth": 94,
      "y0": 1134.0,
      "y1": 977.0,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#858585"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 3.235273,
      "sourceWidth": 168,
      "targetWidth": 168,
      "y0": 760.0,
      "y1": 629.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 3.484086,
      "sourceWidth": 180,
      "targetWidth": 181,
      "y0": 934.0,
      "y1": 1052.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 0.428491,
      "sourceWidth": 22,
      "targetWidth": 22,
      "y0": 556.0,
      "y1": 460.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 2.806782,
      "sourceWidth": 146,
      "targetWidth": 146,
      "y0": 640.0,
      "y1": 775.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 0.380141,
      "sourceWidth": 20,
      "targetWidth": 20,
      "y0": 459.0,
      "y1": 350.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 0.04835,
      "sourceWidth": 2,
      "targetWidth": 2.5,
      "y0": 470.0,
      "y1": 604.75,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "other_non_operating",
      "target": "net_profit",
      "value": 0.184,
      "sourceWidth": 10,
      "targetWidth": 9,
      "y0": 411.0,
      "y1": 364.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 0.847461,
      "sourceWidth": 44,
      "targetWidth": 44,
      "y0": 724.0,
      "y1": 810.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "sales_marketing",
      "value": 0.6879,
      "sourceWidth": 36,
      "targetWidth": 35,
      "y0": 764.0,
      "y1": 945.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "product_development",
      "value": 0.63559,
      "sourceWidth": 33,
      "targetWidth": 33,
      "y0": 798.5,
      "y1": 1078.5,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "loan_losses",
      "value": 0.601706,
      "sourceWidth": 31,
      "targetWidth": 32,
      "y0": 830.5,
      "y1": 1207.0,
      "sourceOrder": 3,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "other_operating",
      "value": 0.034125,
      "sourceWidth": 2,
      "targetWidth": 2,
      "y0": 847.0,
      "y1": 1329.0,
      "sourceOrder": 4,
      "targetOrder": 0,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "scale": 52,
    "nodes": {
      "commerce_enablement": {
        "x": 431,
        "y": 493,
        "width": 72,
        "height": 180
      },
      "financial_solutions": {
        "x": 431,
        "y": 852,
        "width": 72,
        "height": 74
      },
      "bitcoin_ecosystem": {
        "x": 431,
        "y": 1087,
        "width": 72,
        "height": 94
      },
      "revenue": {
        "x": 898,
        "y": 676,
        "width": 72,
        "height": 348
      },
      "gross_profit": {
        "x": 1365,
        "y": 545,
        "width": 72,
        "height": 168
      },
      "cost_of_revenue": {
        "x": 1365,
        "y": 962,
        "width": 72,
        "height": 181
      },
      "operating_profit": {
        "x": 1832,
        "y": 449,
        "width": 72,
        "height": 22
      },
      "operating_expenses": {
        "x": 1832,
        "y": 702,
        "width": 72,
        "height": 146
      },
      "net_profit": {
        "x": 2299,
        "y": 340,
        "width": 72,
        "height": 29
      },
      "other_non_operating": {
        "x": 2183,
        "y": 406,
        "width": 72,
        "height": 10
      },
      "tax": {
        "x": 2299,
        "y": 603.5,
        "width": 72,
        "height": 2.5
      },
      "ga": {
        "x": 2299,
        "y": 788,
        "width": 72,
        "height": 44
      },
      "sales_marketing": {
        "x": 2299,
        "y": 928,
        "width": 72,
        "height": 35
      },
      "product_development": {
        "x": 2299,
        "y": 1062,
        "width": 72,
        "height": 33
      },
      "loan_losses": {
        "x": 2299,
        "y": 1191,
        "width": 72,
        "height": 32
      },
      "other_operating": {
        "x": 2299,
        "y": 1328,
        "width": 72,
        "height": 2
      }
    },
    "labels": {
      "commerce_enablement": {
        "blocks": [
          {
            "x": 467,
            "top": 397,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 8,
            "lines": [
              {
                "text": "$3.5B",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 467,
            "top": 449,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 8,
            "lines": [
              {
                "text": "+16% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 288,
            "top": 534,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 9,
            "lines": [
              {
                "text": "Commerce",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "Enablement",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 288,
            "top": 639,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 8,
            "lines": [
              {
                "text": "54% gross margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "financial_solutions": {
        "blocks": [
          {
            "x": 467,
            "top": 758,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 8,
            "lines": [
              {
                "text": "$1.4B",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 467,
            "top": 807,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 8,
            "lines": [
              {
                "text": "+31% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 288,
            "top": 841,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 9,
            "lines": [
              {
                "text": "Financial",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "Solutions",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 288,
            "top": 944,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 8,
            "lines": [
              {
                "text": "93% gross margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "bitcoin_ecosystem": {
        "blocks": [
          {
            "x": 467,
            "top": 995,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 8,
            "lines": [
              {
                "text": "$1.8B",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 467,
            "top": 1046,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 8,
            "lines": [
              {
                "text": "(11%) Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 288,
            "top": 1085,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 9,
            "lines": [
              {
                "text": "Bitcoin",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "Ecosystem",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 288,
            "top": 1198,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 8,
            "lines": [
              {
                "text": "3% gross margin",
                "size": 29,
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
            "x": 930,
            "top": 529,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 10,
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 930,
            "top": 581,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 8,
            "lines": [
              {
                "text": "$6.7B",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 930,
            "top": 633,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 8,
            "lines": [
              {
                "text": "+10% Y/Y",
                "size": 29,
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
            "x": 1401,
            "top": 397,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 10,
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
            "x": 1401,
            "top": 451,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 8,
            "lines": [
              {
                "text": "$3.2B",
                "size": 39,
                "weight": 400,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 1401,
            "top": 501,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 8,
            "lines": [
              {
                "text": "+22% Y/Y",
                "size": 29,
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
            "x": 1401,
            "top": 1160,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 10,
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
              }
            ]
          },
          {
            "x": 1401,
            "top": 1255,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 8,
            "lines": [
              {
                "text": "($3.5B)",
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
            "x": 1867,
            "top": 263,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 10,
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
            "x": 1867,
            "top": 318,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 8,
            "lines": [
              {
                "text": "$0.4B",
                "size": 39,
                "weight": 400,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 1867,
            "top": 367,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 8,
            "lines": [
              {
                "text": "6% margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 1867,
            "top": 406,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 8,
            "lines": [
              {
                "text": "(0pp) Y/Y",
                "size": 29,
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
            "x": 1867,
            "top": 863,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 10,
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
              }
            ]
          },
          {
            "x": 1867,
            "top": 961,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 8,
            "lines": [
              {
                "text": "($2.8B)",
                "size": 34,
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
            "x": 2490,
            "top": 309,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 10,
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
            "x": 2490,
            "top": 362,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 8,
            "lines": [
              {
                "text": "$0.6B",
                "size": 39,
                "weight": 400,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 2490,
            "top": 413,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 8,
            "lines": [
              {
                "text": "+1% margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2490,
            "top": 452,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 8,
            "lines": [
              {
                "text": "(8pp) Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "other_non_operating": {
        "blocks": [
          {
            "x": 2220,
            "top": 431,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 10,
            "lines": [
              {
                "text": "Other",
                "size": 31,
                "weight": 800,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 2220,
            "top": 474,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 8,
            "lines": [
              {
                "text": "$0.2B",
                "size": 31,
                "weight": 400,
                "color": "#008f51"
              }
            ]
          }
        ]
      },
      "tax": {
        "blocks": [
          {
            "x": 2490,
            "top": 565,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 10,
            "lines": [
              {
                "text": "Tax",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2490,
            "top": 608,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 8,
            "lines": [
              {
                "text": "($48M)",
                "size": 31,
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
            "x": 2490,
            "top": 773,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 10,
            "lines": [
              {
                "text": "G&A",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2490,
            "top": 814,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 8,
            "lines": [
              {
                "text": "($0.8B)",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "sales_marketing": {
        "blocks": [
          {
            "x": 2490,
            "top": 909,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 10,
            "lines": [
              {
                "text": "S&M",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2490,
            "top": 951,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 8,
            "lines": [
              {
                "text": "($0.7B)",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "product_development": {
        "blocks": [
          {
            "x": 2490,
            "top": 1020,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 10,
            "lines": [
              {
                "text": "Product",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "Development",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2490,
            "top": 1104,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 8,
            "lines": [
              {
                "text": "($0.6B)",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "loan_losses": {
        "blocks": [
          {
            "x": 2490,
            "top": 1167,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 10,
            "lines": [
              {
                "text": "Loan losses",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2490,
            "top": 1211,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 8,
            "lines": [
              {
                "text": "($0.6B)",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "other_operating": {
        "blocks": [
          {
            "x": 2490,
            "top": 1292,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 10,
            "lines": [
              {
                "text": "Other",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2490,
            "top": 1333,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 8,
            "lines": [
              {
                "text": "($34M)",
                "size": 31,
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
      "name": "Block · 2026 财年第三季度",
      "meta": {
        "title": "Block 2026 财年第三季度损益表",
        "period": "2026 财年第三季度",
        "titleTextLength": 1660
      },
      "nodes": {
        "commerce_enablement": {
          "label": "商业 赋能",
          "notes": [
            "同比 +16%",
            "毛利率 54%"
          ]
        },
        "financial_solutions": {
          "label": "金融 解决方案",
          "notes": [
            "同比 +31%",
            "毛利率 93%"
          ]
        },
        "bitcoin_ecosystem": {
          "label": "比特币 生态",
          "notes": [
            "同比 (11%)",
            "毛利率 3%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +10%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "同比 +22%"
          ]
        },
        "cost_of_revenue": {
          "label": "收入 成本"
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 6%",
            "同比 (0 个百分点)"
          ]
        },
        "operating_expenses": {
          "label": "运营 费用"
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 +1%",
            "同比 (8 个百分点)"
          ]
        },
        "other_non_operating": {
          "label": "其他"
        },
        "tax": {
          "label": "税费"
        },
        "ga": {
          "label": "一般及行政"
        },
        "sales_marketing": {
          "label": "销售与营销"
        },
        "product_development": {
          "label": "产品 开发"
        },
        "loan_losses": {
          "label": "贷款损失"
        },
        "other_operating": {
          "label": "其他"
        }
      },
      "layout": {
        "labels": {
          "commerce_enablement": {
            "blocks": [
              {
                "x": 467,
                "top": 397,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$3.5B",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 467,
                "top": 449,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "同比 +16%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 288,
                "top": 534,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "商业",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "赋能",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 288,
                "top": 639,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "毛利率 54%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "financial_solutions": {
            "blocks": [
              {
                "x": 467,
                "top": 758,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$1.4B",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 467,
                "top": 807,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "同比 +31%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 288,
                "top": 841,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "金融",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "解决方案",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 288,
                "top": 944,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "毛利率 93%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "bitcoin_ecosystem": {
            "blocks": [
              {
                "x": 467,
                "top": 995,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$1.8B",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 467,
                "top": 1046,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "同比 (11%)",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 288,
                "top": 1085,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "比特币",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "生态",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 288,
                "top": 1198,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "毛利率 3%",
                    "size": 29,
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
                "x": 930,
                "top": 529,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 930,
                "top": 581,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$6.7B",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 930,
                "top": 633,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "同比 +10%",
                    "size": 29,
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
                "x": 1401,
                "top": 397,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 10,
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
                "x": 1401,
                "top": 451,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$3.2B",
                    "size": 39,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 1401,
                "top": 501,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "同比 +22%",
                    "size": 29,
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
                "x": 1401,
                "top": 1160,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 10,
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
                  }
                ]
              },
              {
                "x": 1401,
                "top": 1255,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "($3.5B)",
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
                "x": 1867,
                "top": 263,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 10,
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
                "x": 1867,
                "top": 318,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$0.4B",
                    "size": 39,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 1867,
                "top": 367,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "利润率 6%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 1867,
                "top": 406,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "同比 (0 个百分点)",
                    "size": 29,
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
                "x": 1867,
                "top": 863,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "运营",
                    "size": 34,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "费用",
                    "size": 34,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1867,
                "top": 961,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "($2.8B)",
                    "size": 34,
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
                "x": 2490,
                "top": 309,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 10,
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
                "x": 2490,
                "top": 362,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$0.6B",
                    "size": 39,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 2490,
                "top": 413,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "利润率 +1%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2490,
                "top": 452,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "同比 (8 个百分点)",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "other_non_operating": {
            "blocks": [
              {
                "x": 2220,
                "top": 431,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "其他",
                    "size": 31,
                    "weight": 800,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 2220,
                "top": 474,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$0.2B",
                    "size": 31,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ]
              }
            ]
          },
          "tax": {
            "blocks": [
              {
                "x": 2490,
                "top": 565,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "税费",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2490,
                "top": 608,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "($48M)",
                    "size": 31,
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
                "x": 2490,
                "top": 773,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "一般及行政",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2490,
                "top": 814,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "($0.8B)",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "sales_marketing": {
            "blocks": [
              {
                "x": 2490,
                "top": 909,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "销售与营销",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2490,
                "top": 951,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "($0.7B)",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "product_development": {
            "blocks": [
              {
                "x": 2490,
                "top": 1020,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "产品",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "开发",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2490,
                "top": 1104,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "($0.6B)",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "loan_losses": {
            "blocks": [
              {
                "x": 2490,
                "top": 1167,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "贷款损失",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2490,
                "top": 1211,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "($0.6B)",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "other_operating": {
            "blocks": [
              {
                "x": 2490,
                "top": 1292,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "其他",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2490,
                "top": 1333,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "($34M)",
                    "size": 31,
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
  },
  "rasterAnnotations": [
    {
      "key": "block-company-logo",
      "href": "data/assets/raster-annotations/block/company-logo-fy25.png",
      "x": 817,
      "y": 216,
      "width": 238,
      "height": 298,
      "clearance": true
    },
    {
      "key": "block-commerce-enablement-icon",
      "href": "data/assets/raster-annotations/block/commerce-enablement-icon-fy25.png",
      "x": 73,
      "y": 521,
      "width": 84,
      "height": 81,
      "clearance": true
    },
    {
      "key": "block-financial-solutions-icon",
      "href": "data/assets/raster-annotations/block/financial-solutions-icon-fy25.png",
      "x": 74,
      "y": 842,
      "width": 87,
      "height": 85,
      "clearance": true
    },
    {
      "key": "block-bitcoin-ecosystem-icon",
      "href": "data/assets/raster-annotations/block/bitcoin-ecosystem-icon-fy25.png",
      "x": 76,
      "y": 1099,
      "width": 82,
      "height": 87,
      "clearance": true
    }
  ],
  "annotationsSvg": ""
};
window.DATASETS.push(d);
})();
