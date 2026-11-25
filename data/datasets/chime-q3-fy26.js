(function () {
  const d = {
  "key": "chime-q3-fy26",
  "name": "Chime · Q3 FY26",
  "company": "Chime",
  "meta": {
    "company": "Chime",
    "title": "Chime Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "hidePeriodStamp": true,
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/chime-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333,
    "titleY": 198,
    "titleSize": 124,
    "titleWeight": 800
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "nodeRadius": 0,
    "titleColor": "#155077",
    "noteColor": "#777777",
    "interfaceAudit": {
      "mode": "error"
    },
    "linkOpacity": 1,
    "allowRasterAnnotations": true
  },
  "nodes": [
    {
      "id": "payment_revenue",
      "label": "Payment revenue",
      "value": 444,
      "valueText": "$444M",
      "type": "source",
      "col": 0,
      "order": 0,
      "color": "#5fc781",
      "labelColor": "#16c979",
      "notes": [
        "+21% Y/Y",
        "Interchange-based fees"
      ]
    },
    {
      "id": "platform_related_revenue",
      "label": "Platform-related revenue",
      "value": 274,
      "valueText": "$274M",
      "type": "source",
      "col": 0,
      "order": 1,
      "color": "#5fc781",
      "labelColor": "#16c979",
      "notes": [
        "+52% Y/Y",
        "Credit Builder, MyPay, SpotMe"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 718,
      "valueText": "$718M",
      "type": "hub",
      "col": 1,
      "order": 2,
      "color": "#5fc781",
      "labelColor": "#16c979",
      "notes": [
        "+32% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 646,
      "valueText": "$646M",
      "type": "profit",
      "col": 2,
      "order": 3,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "90% margin",
        "+3pp Y/Y"
      ]
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 72,
      "valueText": "($72M)",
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
      "value": 34,
      "valueText": "$34M",
      "type": "profit",
      "col": 3,
      "order": 5,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "5% margin",
        "+17pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 612,
      "valueText": "($612M)",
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
      "value": 10,
      "valueText": "$10M",
      "type": "profit",
      "col": 4,
      "order": 7,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": []
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 44,
      "valueText": "$44M",
      "type": "profit",
      "col": 5,
      "order": 8,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "6% margin",
        "+16pp Y/Y"
      ]
    },
    {
      "id": "marketing",
      "label": "Marketing",
      "value": 168,
      "valueText": "($168M)",
      "type": "cost",
      "col": 5,
      "order": 9,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "23% of revenue",
        "(5pp) Y/Y"
      ]
    },
    {
      "id": "technology",
      "label": "Technology",
      "value": 119,
      "valueText": "($119M)",
      "type": "cost",
      "col": 5,
      "order": 10,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "17% of revenue",
        "(6pp) Y/Y"
      ]
    },
    {
      "id": "operations",
      "label": "Operations",
      "value": 105,
      "valueText": "($105M)",
      "type": "cost",
      "col": 5,
      "order": 11,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "15% of revenue",
        "(1pp) Y/Y"
      ]
    },
    {
      "id": "transaction_risk_losses",
      "label": "Transaction and risk losses",
      "value": 116,
      "valueText": "($116M)",
      "type": "cost",
      "col": 5,
      "order": 12,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "16% of revenue",
        "(2pp) Y/Y"
      ]
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 99,
      "valueText": "($99M)",
      "type": "cost",
      "col": 5,
      "order": 13,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "14% of revenue",
        "(0pp) Y/Y"
      ]
    },
    {
      "id": "da",
      "label": "D&A",
      "value": 5,
      "valueText": "($5M)",
      "type": "cost",
      "col": 5,
      "order": 14,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "1% of revenue",
        "(0pp) Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "payment_revenue",
      "target": "revenue",
      "value": 444,
      "sourceWidth": 229,
      "targetWidth": 228,
      "y0": 612.5,
      "y1": 756.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#afdfbf"
    },
    {
      "source": "platform_related_revenue",
      "target": "revenue",
      "value": 274,
      "sourceWidth": 140,
      "targetWidth": 140,
      "y0": 1048.0,
      "y1": 940.0,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#afdfbf"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 646,
      "sourceWidth": 331,
      "targetWidth": 332,
      "y0": 807.5,
      "y1": 666.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 72,
      "sourceWidth": 37,
      "targetWidth": 37,
      "y0": 991.5,
      "y1": 1097.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 34,
      "sourceWidth": 18,
      "targetWidth": 17,
      "y0": 509.0,
      "y1": 427.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 612,
      "sourceWidth": 314,
      "targetWidth": 315,
      "y0": 675.0,
      "y1": 777.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 34,
      "sourceWidth": 17,
      "targetWidth": 18,
      "y0": 427.5,
      "y1": 308.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "other",
      "target": "net_profit",
      "value": 10,
      "sourceWidth": 5,
      "targetWidth": 5,
      "y0": 369.5,
      "y1": 319.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#99cd99",
      "curve": {
        "c1x": 2249,
        "c1y": 369.5,
        "c2x": 2258,
        "c2y": 319.5
      }
    },
    {
      "source": "operating_expenses",
      "target": "marketing",
      "value": 168,
      "sourceWidth": 59,
      "targetWidth": 60,
      "y0": 649.5,
      "y1": 506.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "technology",
      "value": 119,
      "sourceWidth": 54,
      "targetWidth": 54,
      "y0": 706.0,
      "y1": 659.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "operations",
      "value": 105,
      "sourceWidth": 88,
      "targetWidth": 87,
      "y0": 777.0,
      "y1": 835.5,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "transaction_risk_losses",
      "value": 116,
      "sourceWidth": 60,
      "targetWidth": 61,
      "y0": 851.0,
      "y1": 1005.5,
      "sourceOrder": 3,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 99,
      "sourceWidth": 51,
      "targetWidth": 50,
      "y0": 906.5,
      "y1": 1170.0,
      "sourceOrder": 4,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "da",
      "value": 5,
      "sourceWidth": 3,
      "targetWidth": 3,
      "y0": 933.5,
      "y1": 1302.5,
      "sourceOrder": 5,
      "targetOrder": 0,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "nodes": {
      "payment_revenue": {
        "x": 405.5,
        "y": 498,
        "width": 72,
        "height": 229
      },
      "platform_related_revenue": {
        "x": 405.5,
        "y": 978,
        "width": 72,
        "height": 140
      },
      "revenue": {
        "x": 872,
        "y": 642,
        "width": 72,
        "height": 368
      },
      "gross_profit": {
        "x": 1339,
        "y": 500,
        "width": 72,
        "height": 332
      },
      "cost_of_revenue": {
        "x": 1339,
        "y": 1079,
        "width": 72,
        "height": 37
      },
      "operating_profit": {
        "x": 1806,
        "y": 419,
        "width": 72,
        "height": 17
      },
      "operating_expenses": {
        "x": 1806,
        "y": 620,
        "width": 72,
        "height": 315
      },
      "other": {
        "x": 2166,
        "y": 367,
        "width": 72,
        "height": 5
      },
      "net_profit": {
        "x": 2272,
        "y": 299,
        "width": 72,
        "height": 23
      },
      "marketing": {
        "x": 2272,
        "y": 476,
        "width": 72,
        "height": 60
      },
      "technology": {
        "x": 2272,
        "y": 632,
        "width": 72,
        "height": 54
      },
      "operations": {
        "x": 2272,
        "y": 792,
        "width": 72,
        "height": 87
      },
      "transaction_risk_losses": {
        "x": 2272,
        "y": 975,
        "width": 72,
        "height": 61
      },
      "ga": {
        "x": 2272,
        "y": 1145,
        "width": 72,
        "height": 50
      },
      "da": {
        "x": 2272,
        "y": 1301,
        "width": 72,
        "height": 3
      }
    },
    "labels": {
      "payment_revenue": {
        "blocks": [
          {
            "x": 446,
            "top": 403,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#16c979"
              }
            ],
            "semanticRole": "amount"
          },
          {
            "x": 446,
            "top": 455,
            "anchor": "middle",
            "lines": [
              {
                "text": "+21% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          },
          {
            "x": 202,
            "top": 560,
            "anchor": "middle",
            "lines": [
              {
                "text": "Payment",
                "size": 40,
                "weight": 800,
                "color": "#16c979"
              },
              {
                "text": "revenue",
                "size": 40,
                "weight": 800,
                "color": "#16c979"
              }
            ],
            "semanticRole": "name",
            "lineGap": 12
          },
          {
            "x": 200,
            "top": 668,
            "anchor": "middle",
            "lines": [
              {
                "text": "Interchange-based fees",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          }
        ]
      },
      "platform_related_revenue": {
        "blocks": [
          {
            "x": 446,
            "top": 884,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#16c979"
              }
            ],
            "semanticRole": "amount"
          },
          {
            "x": 446,
            "top": 936,
            "anchor": "middle",
            "lines": [
              {
                "text": "+52% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          },
          {
            "x": 202,
            "top": 998,
            "anchor": "middle",
            "lines": [
              {
                "text": "Platform-related",
                "size": 40,
                "weight": 800,
                "color": "#16c979"
              },
              {
                "text": "revenue",
                "size": 40,
                "weight": 800,
                "color": "#16c979"
              }
            ],
            "semanticRole": "name",
            "lineGap": 12
          },
          {
            "x": 207,
            "top": 1109,
            "anchor": "middle",
            "lines": [
              {
                "text": "Credit Builder, MyPay, SpotMe",
                "size": 25,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 908,
            "top": 494,
            "anchor": "middle",
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800,
                "color": "#16c979"
              }
            ],
            "semanticRole": "name"
          },
          {
            "x": 908,
            "top": 547,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#16c979"
              }
            ],
            "semanticRole": "amount"
          },
          {
            "x": 908,
            "top": 598,
            "anchor": "middle",
            "lines": [
              {
                "text": "+32% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          }
        ]
      },
      "gross_profit": {
        "blocks": [
          {
            "x": 1381,
            "top": 313,
            "anchor": "middle",
            "lines": [
              {
                "text": "Gross profit",
                "size": 40,
                "weight": 800,
                "color": "#008f51"
              }
            ],
            "semanticRole": "name"
          },
          {
            "x": 1381,
            "top": 366,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#008f51"
              }
            ],
            "semanticRole": "amount"
          },
          {
            "x": 1381,
            "top": 417,
            "anchor": "middle",
            "lines": [
              {
                "text": "90% margin",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          },
          {
            "x": 1381,
            "top": 455,
            "anchor": "middle",
            "lines": [
              {
                "text": "+3pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          }
        ]
      },
      "cost_of_revenue": {
        "blocks": [
          {
            "x": 1375,
            "top": 1132,
            "anchor": "middle",
            "lines": [
              {
                "text": "Cost of",
                "size": 34,
                "weight": 800,
                "color": "#941100"
              }
            ],
            "semanticRole": "name"
          },
          {
            "x": 1375,
            "top": 1182,
            "anchor": "middle",
            "lines": [
              {
                "text": "revenue",
                "size": 34,
                "weight": 800,
                "color": "#941100"
              }
            ],
            "semanticRole": "name"
          },
          {
            "x": 1375,
            "top": 1238,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 34,
                "weight": 400,
                "color": "#941100"
              }
            ],
            "semanticRole": "amount"
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1849,
            "top": 232,
            "anchor": "middle",
            "lines": [
              {
                "text": "Operating profit",
                "size": 40,
                "weight": 800,
                "color": "#008f51"
              }
            ],
            "semanticRole": "name"
          },
          {
            "x": 1849,
            "top": 285,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#008f51"
              }
            ],
            "semanticRole": "amount"
          },
          {
            "x": 1849,
            "top": 336,
            "anchor": "middle",
            "lines": [
              {
                "text": "5% margin",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          },
          {
            "x": 1849,
            "top": 374,
            "anchor": "middle",
            "lines": [
              {
                "text": "+17pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1842,
            "top": 952,
            "anchor": "middle",
            "lines": [
              {
                "text": "Operating",
                "size": 39,
                "weight": 800,
                "color": "#941100"
              }
            ],
            "semanticRole": "name"
          },
          {
            "x": 1842,
            "top": 1002,
            "anchor": "middle",
            "lines": [
              {
                "text": "expenses",
                "size": 39,
                "weight": 800,
                "color": "#941100"
              }
            ],
            "semanticRole": "name"
          },
          {
            "x": 1842,
            "top": 1058,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#941100"
              }
            ],
            "semanticRole": "amount"
          }
        ]
      },
      "other": {
        "blocks": [
          {
            "x": 2201,
            "top": 385,
            "anchor": "middle",
            "lines": [
              {
                "text": "Other",
                "size": 32,
                "weight": 800,
                "color": "#008e00"
              }
            ],
            "semanticRole": "name"
          },
          {
            "x": 2201,
            "top": 428,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#008e00"
              }
            ],
            "semanticRole": "amount"
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2503,
            "top": 256,
            "anchor": "middle",
            "lines": [
              {
                "text": "Net profit",
                "size": 40,
                "weight": 800,
                "color": "#008f51"
              }
            ],
            "semanticRole": "name"
          },
          {
            "x": 2503,
            "top": 309,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#008f51"
              }
            ],
            "semanticRole": "amount"
          },
          {
            "x": 2503,
            "top": 360,
            "anchor": "middle",
            "lines": [
              {
                "text": "6% margin",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          },
          {
            "x": 2503,
            "top": 398,
            "anchor": "middle",
            "lines": [
              {
                "text": "+16pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          }
        ]
      },
      "marketing": {
        "blocks": [
          {
            "x": 2363.0,
            "top": 488,
            "anchor": "start",
            "lines": [
              {
                "text": "Marketing",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              }
            ],
            "semanticRole": "name"
          },
          {
            "x": 2528.0,
            "top": 489,
            "anchor": "start",
            "lines": [
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              }
            ],
            "semanticRole": "amount"
          },
          {
            "x": 2504,
            "top": 531,
            "anchor": "middle",
            "lines": [
              {
                "text": "23% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          },
          {
            "x": 2504,
            "top": 570,
            "anchor": "middle",
            "lines": [
              {
                "text": "(5pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          }
        ]
      },
      "technology": {
        "blocks": [
          {
            "x": 2355.5,
            "top": 636,
            "anchor": "start",
            "lines": [
              {
                "text": "Technology",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              }
            ],
            "semanticRole": "name"
          },
          {
            "x": 2535.5,
            "top": 637,
            "anchor": "start",
            "lines": [
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              }
            ],
            "semanticRole": "amount"
          },
          {
            "x": 2504,
            "top": 679,
            "anchor": "middle",
            "lines": [
              {
                "text": "17% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          },
          {
            "x": 2504,
            "top": 718,
            "anchor": "middle",
            "lines": [
              {
                "text": "(6pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          }
        ]
      },
      "operations": {
        "blocks": [
          {
            "x": 2357.0,
            "top": 778,
            "anchor": "start",
            "lines": [
              {
                "text": "Operations",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              }
            ],
            "semanticRole": "name"
          },
          {
            "x": 2534.0,
            "top": 779,
            "anchor": "start",
            "lines": [
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              }
            ],
            "semanticRole": "amount"
          },
          {
            "x": 2504,
            "top": 821,
            "anchor": "middle",
            "lines": [
              {
                "text": "15% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          },
          {
            "x": 2504,
            "top": 860,
            "anchor": "middle",
            "lines": [
              {
                "text": "(1pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          }
        ]
      },
      "transaction_risk_losses": {
        "blocks": [
          {
            "x": 2501,
            "top": 921,
            "anchor": "middle",
            "lines": [
              {
                "text": "Transaction and",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              }
            ],
            "semanticRole": "name"
          },
          {
            "x": 2501,
            "top": 962,
            "anchor": "middle",
            "lines": [
              {
                "text": "risk losses",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              }
            ],
            "semanticRole": "name"
          },
          {
            "x": 2501,
            "top": 1006,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              }
            ],
            "semanticRole": "amount"
          },
          {
            "x": 2501,
            "top": 1048,
            "anchor": "middle",
            "lines": [
              {
                "text": "16% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          },
          {
            "x": 2501,
            "top": 1087,
            "anchor": "middle",
            "lines": [
              {
                "text": "(2pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          }
        ]
      },
      "ga": {
        "blocks": [
          {
            "x": 2417.5,
            "top": 1127,
            "anchor": "start",
            "lines": [
              {
                "text": "G&A",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              }
            ],
            "semanticRole": "name"
          },
          {
            "x": 2491.5,
            "top": 1128,
            "anchor": "start",
            "lines": [
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              }
            ],
            "semanticRole": "amount"
          },
          {
            "x": 2504,
            "top": 1170,
            "anchor": "middle",
            "lines": [
              {
                "text": "14% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          },
          {
            "x": 2504,
            "top": 1209,
            "anchor": "middle",
            "lines": [
              {
                "text": "(0pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          }
        ]
      },
      "da": {
        "blocks": [
          {
            "x": 2424.5,
            "top": 1262,
            "anchor": "start",
            "lines": [
              {
                "text": "D&A",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              }
            ],
            "semanticRole": "name"
          },
          {
            "x": 2499.5,
            "top": 1263,
            "anchor": "start",
            "lines": [
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              }
            ],
            "semanticRole": "amount"
          },
          {
            "x": 2504,
            "top": 1305,
            "anchor": "middle",
            "lines": [
              {
                "text": "1% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          },
          {
            "x": 2504,
            "top": 1344,
            "anchor": "middle",
            "lines": [
              {
                "text": "(0pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "note"
          }
        ]
      }
    }
  },
  "rasterAnnotations": [
    {
      "key": "chime-company-logo",
      "href": "data/assets/raster-annotations/chime/company-logo-q3-fy26.png",
      "x": 653,
      "y": 291,
      "width": 500,
      "height": 146,
      "clearance": true
    },
    {
      "key": "chime-payment-revenue-card",
      "href": "data/assets/raster-annotations/chime/payment-revenue-card-q3-fy26.png",
      "x": 122,
      "y": 424,
      "width": 160,
      "height": 124,
      "clearance": true
    },
    {
      "key": "chime-platform-revenue-phone",
      "href": "data/assets/raster-annotations/chime/platform-revenue-phone-q3-fy26.png",
      "x": 122,
      "y": 852,
      "width": 160,
      "height": 136,
      "clearance": true
    }
  ],
  "annotationsSvg": "<g><rect data-annotation-clearance=\"true\" x=\"36\" y=\"1164\" width=\"379\" height=\"149\" rx=\"30\" fill=\"#16c979\"/><text x=\"225.5\" y=\"1217\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#ffffff\">Transaction Margin</text><text data-operating-metric=\"transaction_margin\" x=\"225.5\" y=\"1256\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\">74%</text><text x=\"225.5\" y=\"1288\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"400\" fill=\"#ffffff\">+5pp Y/Y</text><rect data-annotation-clearance=\"true\" x=\"428\" y=\"1164\" width=\"346\" height=\"149\" rx=\"30\" fill=\"#16c979\"/><text x=\"601.0\" y=\"1217\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#ffffff\">Active Members</text><text data-operating-metric=\"active_members\" x=\"601.0\" y=\"1256\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\">10.9M</text><text x=\"601.0\" y=\"1288\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"400\" fill=\"#ffffff\">+20% Y/Y</text><rect data-annotation-clearance=\"true\" x=\"786\" y=\"1164\" width=\"148\" height=\"149\" rx=\"30\" fill=\"#16c979\"/><text x=\"860.0\" y=\"1217\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#ffffff\">ARPAM</text><text data-operating-metric=\"arpam\" x=\"860.0\" y=\"1256\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\">$270</text><text x=\"860.0\" y=\"1288\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"400\" fill=\"#ffffff\">+10% Y/Y</text><text x=\"397\" y=\"1351\" text-anchor=\"middle\" font-size=\"28\" fill=\"#777777\">ARPAM = Average Revenue per Active Member</text></g>",
  "operatingMetrics": [
    {
      "id": "transaction_margin",
      "value": "74",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "74%"
    },
    {
      "id": "active_members",
      "value": "10900000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "10.9M"
    },
    {
      "id": "arpam",
      "value": "0.270",
      "unit": "K",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$270"
    }
  ],
  "i18n": {
    "zh": {
      "name": "Chime · 2026 财年第三季度",
      "meta": {
        "title": "Chime 2026 财年第三季度利润表",
        "period": "2026 财年第三季度"
      },
      "nodes": {
        "payment_revenue": {
          "label": "支付收入",
          "notes": [
            "同比 +21%",
            "交换手续费"
          ]
        },
        "platform_related_revenue": {
          "label": "平台相关收入",
          "notes": [
            "同比 +52%",
            "信用建设服务、MyPay、SpotMe"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +32%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "毛利率 90%",
            "同比 +3 个百分点"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本",
          "notes": []
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "营业利润率 5%",
            "同比 +17 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "other": {
          "label": "其他",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "净利率 6%",
            "同比 +16 个百分点"
          ]
        },
        "marketing": {
          "label": "市场营销",
          "notes": [
            "占收入 23%",
            "同比下降 5 个百分点"
          ]
        },
        "technology": {
          "label": "技术",
          "notes": [
            "占收入 17%",
            "同比下降 6 个百分点"
          ]
        },
        "operations": {
          "label": "运营",
          "notes": [
            "占收入 15%",
            "同比下降 1 个百分点"
          ]
        },
        "transaction_risk_losses": {
          "label": "交易和风险损失",
          "notes": [
            "占收入 16%",
            "同比下降 2 个百分点"
          ]
        },
        "ga": {
          "label": "一般及行政费用",
          "notes": [
            "占收入 14%",
            "同比下降 0 个百分点"
          ]
        },
        "da": {
          "label": "折旧及摊销",
          "notes": [
            "占收入 1%",
            "同比下降 0 个百分点"
          ]
        }
      },
      "layout": {
        "labels": {
          "payment_revenue": {
            "blocks": [
              {
                "x": 446,
                "top": 403,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#16c979"
                  }
                ],
                "semanticRole": "amount"
              },
              {
                "x": 446,
                "top": 455,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 +21%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              },
              {
                "x": 202,
                "top": 560,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "支付",
                    "size": 40,
                    "weight": 800,
                    "color": "#16c979"
                  },
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#16c979"
                  }
                ],
                "semanticRole": "name",
                "lineGap": 12
              },
              {
                "x": 200,
                "top": 668,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "交换手续费",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              }
            ]
          },
          "platform_related_revenue": {
            "blocks": [
              {
                "x": 446,
                "top": 884,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#16c979"
                  }
                ],
                "semanticRole": "amount"
              },
              {
                "x": 446,
                "top": 936,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 +52%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              },
              {
                "x": 202,
                "top": 998,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "平台相关",
                    "size": 40,
                    "weight": 800,
                    "color": "#16c979"
                  },
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#16c979"
                  }
                ],
                "semanticRole": "name",
                "lineGap": 12
              },
              {
                "x": 207,
                "top": 1109,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "信用建设服务、MyPay、SpotMe",
                    "size": 25,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 908,
                "top": 494,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#16c979"
                  }
                ],
                "semanticRole": "name"
              },
              {
                "x": 908,
                "top": 547,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#16c979"
                  }
                ],
                "semanticRole": "amount"
              },
              {
                "x": 908,
                "top": 598,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 +32%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              }
            ]
          },
          "gross_profit": {
            "blocks": [
              {
                "x": 1381,
                "top": 313,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 40,
                    "weight": 800,
                    "color": "#008f51"
                  }
                ],
                "semanticRole": "name"
              },
              {
                "x": 1381,
                "top": 366,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ],
                "semanticRole": "amount"
              },
              {
                "x": 1381,
                "top": 417,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "毛利率 90%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              },
              {
                "x": 1381,
                "top": 455,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 +3 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              }
            ]
          },
          "cost_of_revenue": {
            "blocks": [
              {
                "x": 1375,
                "top": 1132,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "收入",
                    "size": 34,
                    "weight": 800,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "name"
              },
              {
                "x": 1375,
                "top": 1182,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "成本",
                    "size": 34,
                    "weight": 800,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "name"
              },
              {
                "x": 1375,
                "top": 1238,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "amount"
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1849,
                "top": 232,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 40,
                    "weight": 800,
                    "color": "#008f51"
                  }
                ],
                "semanticRole": "name"
              },
              {
                "x": 1849,
                "top": 285,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ],
                "semanticRole": "amount"
              },
              {
                "x": 1849,
                "top": 336,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "营业利润率 5%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              },
              {
                "x": 1849,
                "top": 374,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 +17 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "x": 1842,
                "top": 952,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "营业",
                    "size": 39,
                    "weight": 800,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "name"
              },
              {
                "x": 1842,
                "top": 1002,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "费用",
                    "size": 39,
                    "weight": 800,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "name"
              },
              {
                "x": 1842,
                "top": 1058,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "amount"
              }
            ]
          },
          "other": {
            "blocks": [
              {
                "x": 2201,
                "top": 385,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "其他",
                    "size": 32,
                    "weight": 800,
                    "color": "#008e00"
                  }
                ],
                "semanticRole": "name"
              },
              {
                "x": 2201,
                "top": 428,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#008e00"
                  }
                ],
                "semanticRole": "amount"
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2503,
                "top": 256,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "净利润",
                    "size": 40,
                    "weight": 800,
                    "color": "#008f51"
                  }
                ],
                "semanticRole": "name"
              },
              {
                "x": 2503,
                "top": 309,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ],
                "semanticRole": "amount"
              },
              {
                "x": 2503,
                "top": 360,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "净利率 6%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              },
              {
                "x": 2503,
                "top": 398,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 +16 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              }
            ]
          },
          "marketing": {
            "blocks": [
              {
                "x": 2383.5,
                "top": 488,
                "anchor": "start",
                "lines": [
                  {
                    "text": "市场营销",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "name"
              },
              {
                "x": 2507.5,
                "top": 489,
                "anchor": "start",
                "lines": [
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "amount"
              },
              {
                "x": 2504,
                "top": 531,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "占收入 23%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              },
              {
                "x": 2504,
                "top": 570,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比下降 5 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              }
            ]
          },
          "technology": {
            "blocks": [
              {
                "x": 2412.5,
                "top": 636,
                "anchor": "start",
                "lines": [
                  {
                    "text": "技术",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "name"
              },
              {
                "x": 2478.5,
                "top": 637,
                "anchor": "start",
                "lines": [
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "amount"
              },
              {
                "x": 2504,
                "top": 679,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "占收入 17%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              },
              {
                "x": 2504,
                "top": 718,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比下降 6 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              }
            ]
          },
          "operations": {
            "blocks": [
              {
                "x": 2412.5,
                "top": 778,
                "anchor": "start",
                "lines": [
                  {
                    "text": "运营",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "name"
              },
              {
                "x": 2478.5,
                "top": 779,
                "anchor": "start",
                "lines": [
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "amount"
              },
              {
                "x": 2504,
                "top": 821,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "占收入 15%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              },
              {
                "x": 2504,
                "top": 860,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比下降 1 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              }
            ]
          },
          "transaction_risk_losses": {
            "blocks": [
              {
                "x": 2501,
                "top": 921,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "交易和",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "name"
              },
              {
                "x": 2501,
                "top": 962,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "风险损失",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "name"
              },
              {
                "x": 2501,
                "top": 1006,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "amount"
              },
              {
                "x": 2501,
                "top": 1048,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "占收入 16%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              },
              {
                "x": 2501,
                "top": 1087,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比下降 2 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              }
            ]
          },
          "ga": {
            "blocks": [
              {
                "x": 2362.0,
                "top": 1127,
                "anchor": "start",
                "lines": [
                  {
                    "text": "一般及行政费用",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "name"
              },
              {
                "x": 2547.0,
                "top": 1128,
                "anchor": "start",
                "lines": [
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "amount"
              },
              {
                "x": 2504,
                "top": 1170,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "占收入 14%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              },
              {
                "x": 2504,
                "top": 1209,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比下降 0 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              }
            ]
          },
          "da": {
            "blocks": [
              {
                "x": 2385.5,
                "top": 1262,
                "anchor": "start",
                "lines": [
                  {
                    "text": "折旧及摊销",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "name"
              },
              {
                "x": 2538.5,
                "top": 1263,
                "anchor": "start",
                "lines": [
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  }
                ],
                "semanticRole": "amount"
              },
              {
                "x": 2504,
                "top": 1305,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "占收入 1%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              },
              {
                "x": 2504,
                "top": 1344,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比下降 0 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "note"
              }
            ]
          }
        }
      },
      "annotationsSvg": "<g><rect data-annotation-clearance=\"true\" x=\"36\" y=\"1164\" width=\"379\" height=\"149\" rx=\"30\" fill=\"#16c979\"/><text x=\"225.5\" y=\"1217\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#ffffff\">交易利润率</text><text data-operating-metric=\"transaction_margin\" x=\"225.5\" y=\"1256\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\">74%</text><text x=\"225.5\" y=\"1288\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"400\" fill=\"#ffffff\">同比 +5 个百分点</text><rect data-annotation-clearance=\"true\" x=\"428\" y=\"1164\" width=\"346\" height=\"149\" rx=\"30\" fill=\"#16c979\"/><text x=\"601.0\" y=\"1217\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#ffffff\">活跃会员</text><text data-operating-metric=\"active_members\" x=\"601.0\" y=\"1256\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\">10.9M</text><text x=\"601.0\" y=\"1288\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"400\" fill=\"#ffffff\">同比 +20%</text><rect data-annotation-clearance=\"true\" x=\"786\" y=\"1164\" width=\"148\" height=\"149\" rx=\"30\" fill=\"#16c979\"/><text x=\"860.0\" y=\"1217\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#ffffff\">ARPAM</text><text data-operating-metric=\"arpam\" x=\"860.0\" y=\"1256\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\">$270</text><text x=\"860.0\" y=\"1288\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"400\" fill=\"#ffffff\">同比 +10%</text><text x=\"397\" y=\"1351\" text-anchor=\"middle\" font-size=\"28\" fill=\"#777777\">ARPAM = 每名活跃会员平均收入</text></g>"
    }
  }
};
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
