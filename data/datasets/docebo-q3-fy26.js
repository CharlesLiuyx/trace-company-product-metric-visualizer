(function () {
  const d = {
  "key": "docebo-q3-fy26",
  "name": "Docebo · Q3 FY26",
  "company": "Docebo",
  "meta": {
    "company": "Docebo",
    "title": "Docebo Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "hidePeriodStamp": true,
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/docebo-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 199,
    "titleSize": 125,
    "titleWeight": 800,
    "titleTextLength": 2185
  },
  "render": {
    "background": "#f2f2f2",
    "nodeRadius": 0,
    "nodeWidth": 72,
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
      "id": "subscription",
      "label": "Subscription",
      "value": 65,
      "valueText": "$65M",
      "type": "source",
      "col": 0,
      "order": 0,
      "color": "#1464db",
      "labelColor": "#1464db",
      "notes": [
        "+12% Y/Y"
      ]
    },
    {
      "id": "professional_services",
      "label": "Professional services",
      "value": 5,
      "valueText": "$5M",
      "type": "source",
      "col": 0,
      "order": 1,
      "color": "#1464db",
      "labelColor": "#1464db",
      "notes": [
        "+42% Y/Y"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 70,
      "valueText": "$70M",
      "type": "hub",
      "col": 1,
      "order": 2,
      "color": "#1464db",
      "labelColor": "#1464db",
      "notes": [
        "+14% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 56,
      "valueText": "$56M",
      "type": "profit",
      "col": 2,
      "order": 3,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "79% margin",
        "(1pp) Y/Y"
      ]
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 15,
      "valueText": "($15M)",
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
      "value": 11,
      "valueText": "$11M",
      "type": "profit",
      "col": 3,
      "order": 5,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "16% margin",
        "+3pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 45,
      "valueText": "($45M)",
      "type": "cost",
      "col": 3,
      "order": 6,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 9,
      "valueText": "$9M",
      "type": "profit",
      "col": 4,
      "order": 7,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "13% margin",
        "+3pp Y/Y"
      ]
    },
    {
      "id": "tax",
      "label": "Tax & other",
      "value": 2,
      "valueText": "($2M)",
      "type": "cost",
      "col": 4,
      "order": 8,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "sm",
      "label": "S&M",
      "value": 19,
      "valueText": "(19M)",
      "type": "cost",
      "col": 4,
      "order": 9,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "27% of revenue",
        "(2pp) Y/Y"
      ]
    },
    {
      "id": "rd",
      "label": "R&D",
      "value": 12,
      "valueText": "($12M)",
      "type": "cost",
      "col": 4,
      "order": 10,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "17% of revenue",
        "(3pp) Y/Y"
      ]
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 9,
      "valueText": "($9M)",
      "type": "cost",
      "col": 4,
      "order": 11,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "13% of revenue",
        "(2pp) Y/Y"
      ]
    },
    {
      "id": "sbc",
      "label": "SBC",
      "value": 2,
      "valueText": "($2M)",
      "type": "cost",
      "col": 4,
      "order": 12,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "3% of revenue",
        "+2pp Y/Y"
      ]
    },
    {
      "id": "depreciation",
      "label": "Depreciation",
      "value": 2,
      "valueText": "($2M)",
      "type": "cost",
      "col": 4,
      "order": 13,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "3% of revenue",
        "+2pp Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "subscription",
      "target": "revenue",
      "value": 65,
      "sourceWidth": 321,
      "targetWidth": 322,
      "y0": 637.5,
      "y1": 748.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#82aae6"
    },
    {
      "source": "professional_services",
      "target": "revenue",
      "value": 5,
      "sourceWidth": 26,
      "targetWidth": 25,
      "y0": 1053.0,
      "y1": 921.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#82aae6"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 56,
      "sourceWidth": 275,
      "targetWidth": 275,
      "y0": 724.5,
      "y1": 610.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 15,
      "sourceWidth": 72,
      "targetWidth": 72,
      "y0": 898.0,
      "y1": 1033.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 11,
      "sourceWidth": 55,
      "targetWidth": 56,
      "y0": 500.5,
      "y1": 429.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 45,
      "sourceWidth": 220,
      "targetWidth": 219,
      "y0": 638.0,
      "y1": 751.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 9,
      "sourceWidth": 46.5,
      "targetWidth": 47,
      "y0": 424.25,
      "y1": 338.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 2,
      "sourceWidth": 9.5,
      "targetWidth": 9,
      "y0": 452.25,
      "y1": 570.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 19,
      "sourceWidth": 93,
      "targetWidth": 93,
      "y0": 688.5,
      "y1": 721.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "rd",
      "value": 12,
      "sourceWidth": 58,
      "targetWidth": 58,
      "y0": 764.0,
      "y1": 889.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 9,
      "sourceWidth": 45,
      "targetWidth": 46,
      "y0": 815.5,
      "y1": 1033.0,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "sbc",
      "value": 2,
      "sourceWidth": 11.5,
      "targetWidth": 12,
      "y0": 843.75,
      "y1": 1177.0,
      "sourceOrder": 3,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "depreciation",
      "value": 2,
      "sourceWidth": 11.5,
      "targetWidth": 12,
      "y0": 855.25,
      "y1": 1302.0,
      "sourceOrder": 4,
      "targetOrder": 0,
      "linkTint": "#de7878"
    }
  ],
  "layout": {
    "nodes": {
      "subscription": {
        "x": 369,
        "y": 477,
        "width": 72,
        "height": 321
      },
      "professional_services": {
        "x": 369,
        "y": 1040,
        "width": 72,
        "height": 26
      },
      "revenue": {
        "x": 836,
        "y": 587,
        "width": 72,
        "height": 347
      },
      "gross_profit": {
        "x": 1303,
        "y": 473,
        "width": 72,
        "height": 275
      },
      "cost_of_revenue": {
        "x": 1303,
        "y": 997,
        "width": 72,
        "height": 72
      },
      "operating_profit": {
        "x": 1771,
        "y": 401,
        "width": 72,
        "height": 56
      },
      "operating_expenses": {
        "x": 1771,
        "y": 642,
        "width": 72,
        "height": 219
      },
      "net_profit": {
        "x": 2237,
        "y": 315,
        "width": 72,
        "height": 47
      },
      "tax": {
        "x": 2237,
        "y": 566,
        "width": 72,
        "height": 9
      },
      "sm": {
        "x": 2237,
        "y": 675,
        "width": 72,
        "height": 93
      },
      "rd": {
        "x": 2237,
        "y": 860,
        "width": 72,
        "height": 58
      },
      "ga": {
        "x": 2237,
        "y": 1010,
        "width": 72,
        "height": 46
      },
      "sbc": {
        "x": 2237,
        "y": 1171,
        "width": 72,
        "height": 12
      },
      "depreciation": {
        "x": 2237,
        "y": 1296,
        "width": 72,
        "height": 12
      }
    },
    "labels": {
      "subscription": {
        "blocks": [
          {
            "x": 182.29,
            "top": 615.8900000000001,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Subscription",
                "size": 39.06,
                "weight": 800,
                "color": "#1464db",
                "textLength": 240.89
              }
            ]
          },
          {
            "x": 404.95,
            "top": 377.61,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 39.06,
                "weight": 400,
                "color": "#1464db",
                "textLength": 97.66
              }
            ]
          },
          {
            "x": 404.95,
            "top": 432.3,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+12% Y/Y",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "professional_services": {
        "blocks": [
          {
            "x": 182.29,
            "top": 1002.6100000000001,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Professional",
                "size": 39.06,
                "weight": 800,
                "color": "#1464db",
                "textLength": 239.58
              },
              {
                "text": "services",
                "size": 39.06,
                "weight": 800,
                "color": "#1464db",
                "textLength": 153.65
              }
            ],
            "lineGap": 13.02
          },
          {
            "x": 404.95,
            "top": 942.71,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 39.06,
                "weight": 400,
                "color": "#1464db",
                "textLength": 76.82
              }
            ]
          },
          {
            "x": 404.95,
            "top": 994.8,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+42% Y/Y",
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
            "x": 871.09,
            "top": 436.2,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Revenue",
                "size": 39.06,
                "weight": 800,
                "color": "#1464db"
              }
            ]
          },
          {
            "x": 871.09,
            "top": 488.28000000000003,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 39.06,
                "weight": 400,
                "color": "#1464db"
              }
            ]
          },
          {
            "x": 871.09,
            "top": 541.67,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+14% Y/Y",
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
            "x": 1333.33,
            "top": 285.16,
            "anchor": "middle",
            "semanticRole": "name",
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
            "x": 1333.33,
            "top": 335.94,
            "anchor": "middle",
            "semanticRole": "amount",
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
            "x": 1333.33,
            "top": 390.63000000000005,
            "anchor": "middle",
            "semanticRole": "note",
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
            "x": 1333.33,
            "top": 429.69,
            "anchor": "middle",
            "semanticRole": "note",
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
      "operating_profit": {
        "blocks": [
          {
            "x": 1805.99,
            "top": 213.54,
            "anchor": "middle",
            "semanticRole": "name",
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
            "x": 1805.99,
            "top": 265.63,
            "anchor": "middle",
            "semanticRole": "amount",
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
            "x": 1805.99,
            "top": 319.01000000000005,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "16% margin",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 1805.99,
            "top": 358.08000000000004,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+3pp Y/Y",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2466.15,
            "top": 274.74,
            "anchor": "middle",
            "semanticRole": "name",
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
            "x": 2466.15,
            "top": 326.83,
            "anchor": "middle",
            "semanticRole": "amount",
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
            "x": 2466.15,
            "top": 380.21000000000004,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "13% margin",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2466.15,
            "top": 419.27000000000004,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+3pp Y/Y",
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
            "x": 1341.15,
            "top": 1087.24,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Cost of",
                "size": 29.95,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1341.15,
            "top": 1134.11,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "revenue",
                "size": 29.95,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1341.15,
            "top": 1179.69,
            "anchor": "middle",
            "semanticRole": "amount",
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
      "operating_expenses": {
        "blocks": [
          {
            "x": 1805.99,
            "top": 878.9,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Operating",
                "size": 29.95,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1805.99,
            "top": 927.0799999999999,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "expenses",
                "size": 29.95,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1805.99,
            "top": 972.66,
            "anchor": "middle",
            "semanticRole": "amount",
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
      "tax": {
        "blocks": [
          {
            "x": 2466.15,
            "top": 532.55,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Tax & other",
                "size": 29.95,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2466.15,
            "top": 574.22,
            "anchor": "middle",
            "semanticRole": "amount",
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
            "x": 2472.66,
            "top": 678.38,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "S&M (19M)",
                "size": 29.95,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2472.66,
            "top": 721.36,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "27% of revenue",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2472.66,
            "top": 760.42,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "(2pp) Y/Y",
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
            "x": 2472.66,
            "top": 832.03,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "R&D ($12M)",
                "size": 29.95,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2472.66,
            "top": 875.0,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "17% of revenue",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2472.66,
            "top": 914.0699999999999,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "(3pp) Y/Y",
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
            "x": 2472.66,
            "top": 986.9799999999999,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "G&A ($9M)",
                "size": 29.95,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2472.66,
            "top": 1029.95,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "13% of revenue",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2472.66,
            "top": 1069.01,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "(2pp) Y/Y",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "sbc": {
        "blocks": [
          {
            "x": 2472.66,
            "top": 1139.32,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "SBC ($2M)",
                "size": 29.95,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2472.66,
            "top": 1182.3000000000002,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "3% of revenue",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2472.66,
            "top": 1221.3600000000001,
            "anchor": "middle",
            "semanticRole": "note",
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
      "depreciation": {
        "blocks": [
          {
            "x": 2472.66,
            "top": 1281.25,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Depreciation ($2M)",
                "size": 29.95,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2472.66,
            "top": 1324.22,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "3% of revenue",
                "size": 27.34,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2472.66,
            "top": 1363.28,
            "anchor": "middle",
            "semanticRole": "note",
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
      }
    }
  },
  "rasterAnnotations": [
    {
      "src": "data/assets/raster-annotations/docebo/company-logo-docebo-q2-fy26.png",
      "x": 558,
      "y": 281,
      "width": 620,
      "height": 127
    }
  ],
  "operatingMetrics": [
    {
      "id": "arr",
      "value": "262",
      "unit": "M",
      "currency": "USD",
      "literal": "$262M",
      "comparison": "eq"
    },
    {
      "id": "customers",
      "value": "3578",
      "unit": "count",
      "currency": null,
      "literal": "3,578",
      "comparison": "eq"
    }
  ],
  "annotationsSvg": "<g><rect x=\"145.83\" y=\"1187.5\" width=\"158.85\" height=\"167.97\" rx=\"37.76\" fill=\"#1464db\"/><text x=\"225.26\" y=\"1242.19\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"800\" fill=\"#fff\">ARR</text><text x=\"225.26\" y=\"1283.85\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"400\" fill=\"#fff\" data-operating-metric=\"arr\">$262M</text><text x=\"225.26\" y=\"1324.22\" text-anchor=\"middle\" font-size=\"27.34\" font-weight=\"400\" fill=\"#fff\">+11% Y/Y</text><rect x=\"315.1\" y=\"1188.8\" width=\"265.62\" height=\"165.36\" rx=\"32.55\" fill=\"#1464db\"/><text x=\"447.92\" y=\"1242.19\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"800\" fill=\"#fff\">Customers</text><text x=\"447.92\" y=\"1283.85\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"400\" fill=\"#fff\" data-operating-metric=\"customers\">3,578</text><text x=\"447.92\" y=\"1324.22\" text-anchor=\"middle\" font-size=\"27.34\" font-weight=\"400\" fill=\"#fff\">(10%) Y/Y</text><text x=\"343.75\" y=\"1169.27\" text-anchor=\"middle\" font-size=\"27.34\" font-weight=\"400\" fill=\"#666666\">ARR = Annual Recurring Revenue</text></g>",
  "i18n": {
    "zh": {
      "name": "Docebo · 2026 财年第三季度",
      "meta": {
        "title": "Docebo 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "titleTextLength": 1600
      },
      "nodes": {
        "subscription": {
          "label": "订阅",
          "notes": [
            "同比 +12%"
          ]
        },
        "professional_services": {
          "label": "专业服务",
          "notes": [
            "同比 +42%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +14%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 79%",
            "同比 (1 个百分点)"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本",
          "notes": []
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 16%",
            "同比 +3 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 13%",
            "同比 +3 个百分点"
          ]
        },
        "tax": {
          "label": "税费及其他",
          "notes": []
        },
        "sm": {
          "label": "销售与市场",
          "notes": [
            "占收入 27%",
            "同比 (2 个百分点)"
          ]
        },
        "rd": {
          "label": "研发",
          "notes": [
            "占收入 17%",
            "同比 (3 个百分点)"
          ]
        },
        "ga": {
          "label": "管理费用",
          "notes": [
            "占收入 13%",
            "同比 (2 个百分点)"
          ]
        },
        "sbc": {
          "label": "股权薪酬",
          "notes": [
            "占收入 3%",
            "同比 +2 个百分点"
          ]
        },
        "depreciation": {
          "label": "折旧",
          "notes": [
            "占收入 3%",
            "同比 +2 个百分点"
          ]
        }
      },
      "layout": {
        "labels": {
          "subscription": {
            "blocks": [
              {
                "x": 182.29,
                "top": 615.8900000000001,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "订阅",
                    "size": 39.06,
                    "weight": 800,
                    "color": "#1464db"
                  }
                ]
              },
              {
                "x": 404.95,
                "top": 377.61,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39.06,
                    "weight": 400,
                    "color": "#1464db"
                  }
                ]
              },
              {
                "x": 404.95,
                "top": 432.3,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +12%",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "professional_services": {
            "blocks": [
              {
                "x": 182.29,
                "top": 1028.65,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "专业服务",
                    "size": 39.06,
                    "weight": 800,
                    "color": "#1464db"
                  }
                ]
              },
              {
                "x": 404.95,
                "top": 942.71,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39.06,
                    "weight": 400,
                    "color": "#1464db"
                  }
                ]
              },
              {
                "x": 404.95,
                "top": 994.8,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +42%",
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
                "x": 871.09,
                "top": 436.2,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "收入",
                    "size": 39.06,
                    "weight": 800,
                    "color": "#1464db"
                  }
                ]
              },
              {
                "x": 871.09,
                "top": 488.28000000000003,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39.06,
                    "weight": 400,
                    "color": "#1464db"
                  }
                ]
              },
              {
                "x": 871.09,
                "top": 541.67,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +14%",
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
                "x": 1333.33,
                "top": 285.16,
                "anchor": "middle",
                "semanticRole": "name",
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
                "x": 1333.33,
                "top": 335.94,
                "anchor": "middle",
                "semanticRole": "amount",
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
                "x": 1333.33,
                "top": 390.63000000000005,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "利润率 79%",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 1333.33,
                "top": 429.69,
                "anchor": "middle",
                "semanticRole": "note",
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
          "operating_profit": {
            "blocks": [
              {
                "x": 1805.99,
                "top": 213.54,
                "anchor": "middle",
                "semanticRole": "name",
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
                "x": 1805.99,
                "top": 265.63,
                "anchor": "middle",
                "semanticRole": "amount",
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
                "x": 1805.99,
                "top": 319.01000000000005,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "利润率 16%",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 1805.99,
                "top": 358.08000000000004,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +3 个百分点",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2466.15,
                "top": 274.74,
                "anchor": "middle",
                "semanticRole": "name",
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
                "x": 2466.15,
                "top": 326.83,
                "anchor": "middle",
                "semanticRole": "amount",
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
                "x": 2466.15,
                "top": 380.21000000000004,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "利润率 13%",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2466.15,
                "top": 419.27000000000004,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +3 个百分点",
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
                "x": 1341.15,
                "top": 1087.24,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "收入成本",
                    "size": 29.95,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1341.15,
                "top": 1179.69,
                "anchor": "middle",
                "semanticRole": "amount",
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
          "operating_expenses": {
            "blocks": [
              {
                "x": 1805.99,
                "top": 878.9,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "营业费用",
                    "size": 29.95,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1805.99,
                "top": 972.66,
                "anchor": "middle",
                "semanticRole": "amount",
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
          "tax": {
            "blocks": [
              {
                "x": 2466.15,
                "top": 532.55,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "税费及其他",
                    "size": 29.95,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2466.15,
                "top": 574.22,
                "anchor": "middle",
                "semanticRole": "amount",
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
                "x": 2472.66,
                "top": 678.38,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "销售与市场 (19M)",
                    "size": 29.95,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2472.66,
                "top": 721.36,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 27%",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2472.66,
                "top": 760.42,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 (2 个百分点)",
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
                "x": 2472.66,
                "top": 832.03,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "研发 ($12M)",
                    "size": 29.95,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2472.66,
                "top": 875.0,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 17%",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2472.66,
                "top": 914.0699999999999,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 (3 个百分点)",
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
                "x": 2472.66,
                "top": 986.9799999999999,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "管理费用 ($9M)",
                    "size": 29.95,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2472.66,
                "top": 1029.95,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 13%",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2472.66,
                "top": 1069.01,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 (2 个百分点)",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "sbc": {
            "blocks": [
              {
                "x": 2472.66,
                "top": 1139.32,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "股权薪酬 ($2M)",
                    "size": 29.95,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2472.66,
                "top": 1182.3000000000002,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 3%",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2472.66,
                "top": 1221.3600000000001,
                "anchor": "middle",
                "semanticRole": "note",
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
          "depreciation": {
            "blocks": [
              {
                "x": 2472.66,
                "top": 1281.25,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "折旧 ($2M)",
                    "size": 29.95,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2472.66,
                "top": 1324.22,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 3%",
                    "size": 27.34,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2472.66,
                "top": 1363.28,
                "anchor": "middle",
                "semanticRole": "note",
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
          }
        }
      },
      "annotationsSvg": "<g><rect x=\"145.83\" y=\"1187.5\" width=\"158.85\" height=\"167.97\" rx=\"37.76\" fill=\"#1464db\"/><text x=\"225.26\" y=\"1242.19\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"800\" fill=\"#fff\">ARR</text><text x=\"225.26\" y=\"1283.85\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"400\" fill=\"#fff\" data-operating-metric=\"arr\">$262M</text><text x=\"225.26\" y=\"1324.22\" text-anchor=\"middle\" font-size=\"27.34\" font-weight=\"400\" fill=\"#fff\">同比 +11%</text><rect x=\"315.1\" y=\"1188.8\" width=\"265.62\" height=\"165.36\" rx=\"32.55\" fill=\"#1464db\"/><text x=\"447.92\" y=\"1242.19\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"800\" fill=\"#fff\">客户</text><text x=\"447.92\" y=\"1283.85\" text-anchor=\"middle\" font-size=\"29.95\" font-weight=\"400\" fill=\"#fff\" data-operating-metric=\"customers\">3,578</text><text x=\"447.92\" y=\"1324.22\" text-anchor=\"middle\" font-size=\"27.34\" font-weight=\"400\" fill=\"#fff\">同比 (10%)</text><text x=\"343.75\" y=\"1169.27\" text-anchor=\"middle\" font-size=\"27.34\" font-weight=\"400\" fill=\"#666666\">ARR = 年度经常性收入</text></g>"
    }
  }
};
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
