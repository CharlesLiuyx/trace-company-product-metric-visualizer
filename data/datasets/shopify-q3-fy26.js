(function (global) {
  const d = {
  "key": "shopify-q3-fy26",
  "name": "Shopify · Q3 FY26",
  "meta": {
    "company": "Shopify",
    "title": "Shopify Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Quarter ended Sep. 30, 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/shopify-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 198,
    "titleSize": 124,
    "titleWeight": 800,
    "titleTextLength": 2190,
    "hidePeriodStamp": true
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "titleColor": "#155077",
    "noteColor": "#707070",
    "palette": {
      "source": {
        "node": "#64943e",
        "label": "#64943e"
      },
      "hub": {
        "node": "#64943e",
        "label": "#64943e"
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
    "nodeWidth": 73,
    "nodeRadius": 0,
    "allowRasterAnnotations": true,
    "interfaceAudit": {
      "mode": "error"
    },
    "type": {
      "name": 40,
      "value": 39,
      "note": 28,
      "lineGap": 8
    }
  },
  "nodes": [
    {
      "id": "merchant_solutions",
      "label": [
        "Merchant",
        "Solutions"
      ],
      "value": 2.906,
      "type": "source",
      "col": 0,
      "order": 0,
      "notes": [
        "+35% Y/Y"
      ]
    },
    {
      "id": "subscription_solutions",
      "label": [
        "Subscription",
        "Solutions"
      ],
      "value": 0.836,
      "type": "source",
      "col": 0,
      "order": 1,
      "notes": [
        "+20% Y/Y"
      ]
    },
    {
      "id": "revenue",
      "label": [
        "Revenue"
      ],
      "value": 3.742,
      "type": "hub",
      "col": 1,
      "order": 2,
      "notes": [
        "+32% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": [
        "Gross profit"
      ],
      "value": 1.781,
      "type": "profit",
      "col": 2,
      "order": 3,
      "notes": [
        "48% margin",
        "(1pp) Y/Y"
      ]
    },
    {
      "id": "cost_of_revenue",
      "label": [
        "Cost of",
        "revenue"
      ],
      "value": 1.961,
      "type": "cost",
      "col": 2,
      "order": 4,
      "notes": []
    },
    {
      "id": "merchant_cost",
      "label": [
        "Merchant"
      ],
      "value": 1.786,
      "type": "cost",
      "col": 3,
      "order": 5,
      "notes": [
        "39% gross margin"
      ]
    },
    {
      "id": "subscription_cost",
      "label": [
        "Subscription"
      ],
      "value": 0.175,
      "type": "cost",
      "col": 3,
      "order": 6,
      "notes": [
        "79% gross margin"
      ]
    },
    {
      "id": "operating_profit",
      "label": [
        "Operating profit"
      ],
      "value": 0.568,
      "type": "profit",
      "col": 3,
      "order": 7,
      "notes": [
        "15% margin",
        "+3pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": [
        "Operating",
        "expenses"
      ],
      "value": 1.213,
      "type": "cost",
      "col": 3,
      "order": 8,
      "notes": []
    },
    {
      "id": "net_profit",
      "label": [
        "Net profit"
      ],
      "value": 0.44,
      "type": "profit",
      "col": 4,
      "order": 9,
      "notes": [
        "12% margin",
        "+6pp Y/Y"
      ]
    },
    {
      "id": "other_expense",
      "label": [
        "Tax & other"
      ],
      "value": 0.128,
      "type": "cost",
      "col": 4,
      "order": 10,
      "notes": []
    },
    {
      "id": "rnd",
      "label": [
        "R&D"
      ],
      "value": 0.497,
      "type": "cost",
      "col": 4,
      "order": 11,
      "notes": [
        "13% of revenue",
        "+0pp Y/Y"
      ]
    },
    {
      "id": "sm",
      "label": [
        "S&M"
      ],
      "value": 0.466,
      "type": "cost",
      "col": 4,
      "order": 12,
      "notes": [
        "12% of revenue",
        "(2pp) Y/Y"
      ]
    },
    {
      "id": "ga",
      "label": [
        "G&A"
      ],
      "value": 0.13,
      "type": "cost",
      "col": 4,
      "order": 13,
      "notes": [
        "3% of revenue",
        "(1pp) Y/Y"
      ]
    },
    {
      "id": "loan_losses",
      "label": [
        "Loan losses"
      ],
      "value": 0.12,
      "type": "cost",
      "col": 4,
      "order": 14,
      "notes": [
        "3% of revenue",
        "(2pp) Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "merchant_solutions",
      "target": "revenue",
      "value": 2.906,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 308,
      "targetWidth": 308,
      "y0": 728.0,
      "y1": 821.0,
      "linkTint": "#b2c8a1"
    },
    {
      "source": "subscription_solutions",
      "target": "revenue",
      "value": 0.836,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 90,
      "targetWidth": 89,
      "y0": 1085.0,
      "y1": 1019.5,
      "linkTint": "#b2c8a1"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 1.781,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 189,
      "targetWidth": 189,
      "y0": 761.5,
      "y1": 659.5,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 1.961,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 208,
      "targetWidth": 208,
      "y0": 960.0,
      "y1": 1061.0,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 0.568,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 61,
      "targetWidth": 61,
      "y0": 595.5,
      "y1": 518.5,
      "linkTint": "#99cd99"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 1.213,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 128,
      "targetWidth": 129,
      "y0": 690.0,
      "y1": 782.5,
      "linkTint": "#e08585"
    },
    {
      "source": "cost_of_revenue",
      "target": "merchant_cost",
      "value": 1.786,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 189,
      "targetWidth": 190,
      "y0": 1051.5,
      "y1": 1110.0,
      "linkTint": "#e08585"
    },
    {
      "source": "cost_of_revenue",
      "target": "subscription_cost",
      "value": 0.175,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 19,
      "targetWidth": 19,
      "y0": 1155.5,
      "y1": 1288.5,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 0.44,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 50,
      "targetWidth": 50,
      "y0": 513.0,
      "y1": 435.0,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_profit",
      "target": "other_expense",
      "value": 0.128,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 11,
      "targetWidth": 12,
      "y0": 543.5,
      "y1": 622.0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 0.497,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 53,
      "targetWidth": 53,
      "y0": 744.5,
      "y1": 782.5,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 0.466,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 50,
      "targetWidth": 49,
      "y0": 796.0,
      "y1": 948.5,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 0.13,
      "sourceOrder": 2,
      "targetOrder": 0,
      "sourceWidth": 14,
      "targetWidth": 15,
      "y0": 828.0,
      "y1": 1105.5,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "loan_losses",
      "value": 0.12,
      "sourceOrder": 3,
      "targetOrder": 0,
      "sourceWidth": 12,
      "targetWidth": 14,
      "y0": 841.0,
      "y1": 1264.0,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "nodes": {
      "merchant_solutions": {
        "x": 339,
        "y": 574,
        "width": 73,
        "height": 308
      },
      "subscription_solutions": {
        "x": 339,
        "y": 1040,
        "width": 73,
        "height": 90
      },
      "revenue": {
        "x": 806,
        "y": 667,
        "width": 73,
        "height": 397
      },
      "gross_profit": {
        "x": 1275,
        "y": 565,
        "width": 73,
        "height": 189
      },
      "cost_of_revenue": {
        "x": 1273,
        "y": 957,
        "width": 73,
        "height": 208
      },
      "merchant_cost": {
        "x": 1548,
        "y": 1015,
        "width": 73,
        "height": 190
      },
      "subscription_cost": {
        "x": 1548,
        "y": 1279,
        "width": 73,
        "height": 19
      },
      "operating_profit": {
        "x": 1740,
        "y": 488,
        "width": 73,
        "height": 61
      },
      "operating_expenses": {
        "x": 1740,
        "y": 718,
        "width": 73,
        "height": 129
      },
      "net_profit": {
        "x": 2207,
        "y": 410,
        "width": 73,
        "height": 50
      },
      "other_expense": {
        "x": 2207,
        "y": 616,
        "width": 73,
        "height": 12
      },
      "rnd": {
        "x": 2207,
        "y": 756,
        "width": 73,
        "height": 53
      },
      "sm": {
        "x": 2207,
        "y": 924,
        "width": 73,
        "height": 49
      },
      "ga": {
        "x": 2207,
        "y": 1098,
        "width": 73,
        "height": 15
      },
      "loan_losses": {
        "x": 2207,
        "y": 1257,
        "width": 73,
        "height": 14
      }
    },
    "labels": {
      "merchant_solutions": {
        "blocks": [
          {
            "x": 199.2,
            "top": 677,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Merchant",
                "size": 40,
                "weight": 700,
                "color": "#64943e"
              },
              {
                "text": "Solutions",
                "size": 40,
                "weight": 700,
                "color": "#64943e"
              }
            ],
            "lineGap": 13
          },
          {
            "x": 375.0,
            "top": 483.1,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#64943e"
              }
            ]
          },
          {
            "x": 375.0,
            "top": 533.9,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+35% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "subscription_solutions": {
        "blocks": [
          {
            "x": 199.2,
            "top": 1034,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Subscription",
                "size": 40,
                "weight": 700,
                "color": "#64943e"
              },
              {
                "text": "Solutions",
                "size": 40,
                "weight": 700,
                "color": "#64943e"
              }
            ],
            "lineGap": 13
          },
          {
            "x": 375.0,
            "top": 947.9,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#64943e"
              }
            ]
          },
          {
            "x": 375.0,
            "top": 998.7,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+20% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 842.4,
            "top": 520.8,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 700,
                "color": "#64943e"
              }
            ]
          },
          {
            "x": 842.4,
            "top": 574.2,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#64943e"
              }
            ]
          },
          {
            "x": 842.4,
            "top": 625.0,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+32% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "gross_profit": {
        "blocks": [
          {
            "x": 1309.9,
            "top": 378.9,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Gross profit",
                "size": 40,
                "weight": 700,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 1309.9,
            "top": 432.3,
            "anchor": "middle",
            "semanticRole": "amount",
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
            "x": 1309.9,
            "top": 484.4,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "48% margin",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          },
          {
            "x": 1309.9,
            "top": 523.4,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "(1pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "cost_of_revenue": {
        "blocks": [
          {
            "x": 1309.9,
            "top": 1182.3,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Cost of",
                "size": 35,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1309.9,
            "top": 1230.5,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "revenue",
                "size": 35,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1309.9,
            "top": 1276.0,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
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
      "merchant_cost": {
        "blocks": [
          {
            "x": 1755.2,
            "top": 1044.3,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Merchant",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1755.2,
            "top": 1084.6,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 34,
                "weight": 400,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1755.2,
            "top": 1127.6,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "39% gross margin",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "subscription_cost": {
        "blocks": [
          {
            "x": 1755.2,
            "top": 1217.4,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Subscription",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1755.2,
            "top": 1259.1,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 34,
                "weight": 400,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1755.2,
            "top": 1300.8,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "79% gross margin",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1777.3,
            "top": 304.7,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Operating profit",
                "size": 40,
                "weight": 700,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 1777.3,
            "top": 358.1,
            "anchor": "middle",
            "semanticRole": "amount",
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
            "x": 1777.3,
            "top": 408.9,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "15% margin",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          },
          {
            "x": 1777.3,
            "top": 447.9,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+3pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1777.3,
            "top": 867.2,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Operating",
                "size": 35,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1777.3,
            "top": 915.4,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "expenses",
                "size": 35,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1777.3,
            "top": 959.6,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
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
      "net_profit": {
        "blocks": [
          {
            "x": 2451.8,
            "top": 376.3,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Net profit",
                "size": 40,
                "weight": 700,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 2451.8,
            "top": 429.7,
            "anchor": "middle",
            "semanticRole": "amount",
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
            "x": 2451.8,
            "top": 480.5,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "12% margin",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          },
          {
            "x": 2451.8,
            "top": 519.5,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+6pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "other_expense": {
        "blocks": [
          {
            "x": 2451.8,
            "top": 587.2,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Tax & other",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2451.8,
            "top": 628.9,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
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
      "rnd": {
        "blocks": [
          {
            "x": 2451.8,
            "top": 739.6,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "R&D",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2451.8,
            "top": 781.2,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 34,
                "weight": 400,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2451.8,
            "top": 822.9,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "13% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          },
          {
            "x": 2451.8,
            "top": 862.0,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+0pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "sm": {
        "blocks": [
          {
            "x": 2451.8,
            "top": 904.9,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "S&M",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2451.8,
            "top": 946.6,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 34,
                "weight": 400,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2451.8,
            "top": 988.3,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "12% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          },
          {
            "x": 2451.8,
            "top": 1027.3,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "(2pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "ga": {
        "blocks": [
          {
            "x": 2451.8,
            "top": 1067.7,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "G&A",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2451.8,
            "top": 1110.7,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 34,
                "weight": 400,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2451.8,
            "top": 1151.0,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "3% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          },
          {
            "x": 2451.8,
            "top": 1190.1,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "(1pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "loan_losses": {
        "blocks": [
          {
            "x": 2451.8,
            "top": 1231.8,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Loan losses",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2451.8,
            "top": 1273.4,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 34,
                "weight": 400,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2451.8,
            "top": 1316.4,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "3% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          },
          {
            "x": 2451.8,
            "top": 1355.5,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "(2pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      }
    }
  },
  "rasterAnnotations": [
    {
      "key": "company-bag",
      "href": "data/assets/raster-annotations/shopify-q2-fy26/company-bag.png",
      "x": 720,
      "y": 237,
      "width": 244,
      "height": 276,
      "clearance": true
    }
  ],
  "i18n": {
    "zh": {
      "name": "Shopify · 2026 财年第三季度",
      "meta": {
        "title": "Shopify 2026 财年第三季度利润表",
        "titleTextLength": 1650,
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月 30 日的季度"
      },
      "nodes": {
        "merchant_solutions": {
          "label": [
            "商家",
            "解决方案"
          ],
          "notes": [
            "同比 +35%"
          ]
        },
        "subscription_solutions": {
          "label": [
            "订阅",
            "解决方案"
          ],
          "notes": [
            "同比 +20%"
          ]
        },
        "revenue": {
          "label": [
            "收入"
          ],
          "notes": [
            "同比 +32%"
          ]
        },
        "gross_profit": {
          "label": [
            "毛利润"
          ],
          "notes": [
            "利润率 48%",
            "同比下降 1 个百分点"
          ]
        },
        "cost_of_revenue": {
          "label": [
            "收入成本"
          ],
          "notes": []
        },
        "merchant_cost": {
          "label": [
            "商家"
          ],
          "notes": [
            "毛利率 39%"
          ]
        },
        "subscription_cost": {
          "label": [
            "订阅"
          ],
          "notes": [
            "毛利率 79%"
          ]
        },
        "operating_profit": {
          "label": [
            "营业利润"
          ],
          "notes": [
            "利润率 15%",
            "同比增加 3 个百分点"
          ]
        },
        "operating_expenses": {
          "label": [
            "营业费用"
          ],
          "notes": []
        },
        "net_profit": {
          "label": [
            "净利润"
          ],
          "notes": [
            "利润率 12%",
            "同比增加 6 个百分点"
          ]
        },
        "other_expense": {
          "label": [
            "税费及其他"
          ],
          "notes": []
        },
        "rnd": {
          "label": [
            "研发"
          ],
          "notes": [
            "占收入 13%",
            "同比 +0 个百分点"
          ]
        },
        "sm": {
          "label": [
            "销售与市场"
          ],
          "notes": [
            "占收入 12%",
            "同比下降 2 个百分点"
          ]
        },
        "ga": {
          "label": [
            "管理费用"
          ],
          "notes": [
            "占收入 3%",
            "同比下降 1 个百分点"
          ]
        },
        "loan_losses": {
          "label": [
            "贷款损失"
          ],
          "notes": [
            "占收入 3%",
            "同比下降 2 个百分点"
          ]
        }
      },
      "layout": {
        "labels": {
          "merchant_solutions": {
            "blocks": [
              {
                "x": 199.2,
                "top": 677,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "商家",
                    "size": 40,
                    "weight": 700,
                    "color": "#64943e"
                  },
                  {
                    "text": "解决方案",
                    "size": 40,
                    "weight": 700,
                    "color": "#64943e"
                  }
                ],
                "lineGap": 13
              },
              {
                "x": 375.0,
                "top": 483.1,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#64943e"
                  }
                ]
              },
              {
                "x": 375.0,
                "top": 533.9,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +35%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "subscription_solutions": {
            "blocks": [
              {
                "x": 199.2,
                "top": 1034,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "订阅",
                    "size": 40,
                    "weight": 700,
                    "color": "#64943e"
                  },
                  {
                    "text": "解决方案",
                    "size": 40,
                    "weight": 700,
                    "color": "#64943e"
                  }
                ],
                "lineGap": 13
              },
              {
                "x": 375.0,
                "top": 947.9,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#64943e"
                  }
                ]
              },
              {
                "x": 375.0,
                "top": 998.7,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +20%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 842.4,
                "top": 520.8,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 700,
                    "color": "#64943e"
                  }
                ]
              },
              {
                "x": 842.4,
                "top": 574.2,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#64943e"
                  }
                ]
              },
              {
                "x": 842.4,
                "top": 625.0,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +32%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "gross_profit": {
            "blocks": [
              {
                "x": 1309.9,
                "top": 378.9,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 40,
                    "weight": 700,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 1309.9,
                "top": 432.3,
                "anchor": "middle",
                "semanticRole": "amount",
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
                "x": 1309.9,
                "top": 484.4,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "利润率 48%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              },
              {
                "x": 1309.9,
                "top": 523.4,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比下降 1 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "cost_of_revenue": {
            "blocks": [
              {
                "x": 1309.9,
                "top": 1206.4,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "收入成本",
                    "size": 35,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1309.9,
                "top": 1276.0,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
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
          "merchant_cost": {
            "blocks": [
              {
                "x": 1755.2,
                "top": 1044.3,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "商家",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1755.2,
                "top": 1084.6,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1755.2,
                "top": 1127.6,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "毛利率 39%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "subscription_cost": {
            "blocks": [
              {
                "x": 1755.2,
                "top": 1217.4,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "订阅",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1755.2,
                "top": 1259.1,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1755.2,
                "top": 1300.8,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "毛利率 79%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1777.3,
                "top": 304.7,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 40,
                    "weight": 700,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 1777.3,
                "top": 358.1,
                "anchor": "middle",
                "semanticRole": "amount",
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
                "x": 1777.3,
                "top": 408.9,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "利润率 15%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              },
              {
                "x": 1777.3,
                "top": 447.9,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比增加 3 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "x": 1777.3,
                "top": 891.3,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "营业费用",
                    "size": 35,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1777.3,
                "top": 959.6,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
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
          "net_profit": {
            "blocks": [
              {
                "x": 2451.8,
                "top": 376.3,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "净利润",
                    "size": 40,
                    "weight": 700,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 2451.8,
                "top": 429.7,
                "anchor": "middle",
                "semanticRole": "amount",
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
                "x": 2451.8,
                "top": 480.5,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "利润率 12%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              },
              {
                "x": 2451.8,
                "top": 519.5,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比增加 6 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "other_expense": {
            "blocks": [
              {
                "x": 2451.8,
                "top": 587.2,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "税费及其他",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2451.8,
                "top": 628.9,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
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
          "rnd": {
            "blocks": [
              {
                "x": 2451.8,
                "top": 739.6,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "研发",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2451.8,
                "top": 781.2,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2451.8,
                "top": 822.9,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 13%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              },
              {
                "x": 2451.8,
                "top": 862.0,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +0 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "sm": {
            "blocks": [
              {
                "x": 2451.8,
                "top": 904.9,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "销售与市场",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2451.8,
                "top": 946.6,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2451.8,
                "top": 988.3,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 12%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              },
              {
                "x": 2451.8,
                "top": 1027.3,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比下降 2 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "ga": {
            "blocks": [
              {
                "x": 2451.8,
                "top": 1067.7,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "管理费用",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2451.8,
                "top": 1110.7,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2451.8,
                "top": 1151.0,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 3%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              },
              {
                "x": 2451.8,
                "top": 1190.1,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比下降 1 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "loan_losses": {
            "blocks": [
              {
                "x": 2451.8,
                "top": 1231.8,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "贷款损失",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2451.8,
                "top": 1273.4,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2451.8,
                "top": 1316.4,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 3%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              },
              {
                "x": 2451.8,
                "top": 1355.5,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比下降 2 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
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
  global.DATASETS.push(d);
})(window);
