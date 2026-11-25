/* Yum! Brands Q3 FY26 income statement. */
(function () {
  const icons = window.SANKEY_BUSINESS_ICONS || {};
  const place = (icon, x, y, scale) =>
    `<g transform="translate(${x} ${y}) scale(${scale})" data-typography-role="brand">${icons[icon] || ''}</g>`;

  const d = {
  "key": "yum-brands-q3-fy26",
  "name": "Yum! Brands · Q3 FY26",
  "company": "Yum! Brands",
  "meta": {
    "company": "Yum! Brands",
    "title": "Yum! Brands Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Ending Sep. 2026",
    "hidePeriodStamp": true,
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/yum-brands-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334,
    "titleY": 196,
    "titleSize": 124,
    "titleWeight": 800,
    "titleTextLength": 2460,
    "logoViewBox": "0 0 409 330",
    "logoX": 593,
    "logoY": 248,
    "logoWidth": 416,
    "logoHeight": 330
  },
  "render": {
    "background": "#f2f2f2",
    "titleColor": "#155077",
    "noteColor": "#666666",
    "subtitleColor": "#666666",
    "nodeWidth": 73,
    "linkOpacity": 1,
    "interfaceAudit": {
      "mode": "error"
    },
    "palette": {
      "source": {
        "node": "#71c5e8",
        "label": "#71c5e8"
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
    }
  },
  "nonNodeMetrics": [
    {
      "id": "cost_of_revenue",
      "representation": "data-only"
    },
    {
      "id": "gross_profit",
      "representation": "data-only"
    }
  ],
  "nodes": [
    {
      "id": "kfc",
      "col": 0,
      "type": "source",
      "label": "KFC",
      "value": 0.9,
      "valueText": "$0.9B",
      "notes": [
        "+8% Y/Y"
      ],
      "color": "#71c5e8",
      "labelColor": "#71c5e8",
      "linkTint": "#b8dded"
    },
    {
      "id": "taco_bell",
      "col": 0,
      "type": "source",
      "label": "Taco Bell",
      "value": 0.8,
      "valueText": "$0.8B",
      "notes": [
        "+5% Y/Y"
      ],
      "color": "#00b8b0",
      "labelColor": "#00b8b0",
      "linkTint": "#85d7d3"
    },
    {
      "id": "pizza_hut",
      "col": 0,
      "type": "source",
      "label": "Pizza Hut",
      "value": 0.2,
      "valueText": "$0.2B",
      "notes": [
        "(16%) Y/Y"
      ],
      "color": "#f9c606",
      "labelColor": "#f9c606",
      "linkTint": "#f4dd88"
    },
    {
      "id": "habit",
      "col": 0,
      "type": "source",
      "label": "The Habit Burger Grill",
      "value": 0.1,
      "valueText": "$0.1B",
      "notes": [
        "Flat Y/Y"
      ],
      "color": "#025863",
      "labelColor": "#025863",
      "linkTint": "#86adb2"
    },
    {
      "id": "revenue",
      "col": 1,
      "type": "hub",
      "label": "Revenue",
      "value": 2.1,
      "valueText": "$2.1B",
      "notes": [
        "+4% Y/Y"
      ]
    },
    {
      "id": "company_sales",
      "col": 2,
      "type": "hub",
      "label": "Company sales",
      "value": 0.8,
      "valueText": "$0.8B",
      "notes": [
        "+13% Y/Y"
      ]
    },
    {
      "id": "franchise_property",
      "col": 2,
      "type": "hub",
      "label": [
        "Franchise",
        "& property"
      ],
      "value": 0.9,
      "valueText": "$0.9B",
      "notes": [
        "(0%) Y/Y"
      ]
    },
    {
      "id": "franchise_contributions",
      "col": 2,
      "type": "hub",
      "label": [
        "Franchise",
        "contributions"
      ],
      "value": 0.4,
      "valueText": "$0.4B",
      "notes": [
        "(3%) Y/Y"
      ]
    },
    {
      "id": "reported_revenue",
      "col": 3,
      "type": "hub",
      "label": "Revenue",
      "value": 2.1,
      "valueText": "$2.1B",
      "notes": [
        "+4% Y/Y"
      ]
    },
    {
      "id": "other_gain",
      "col": 4,
      "type": "profit",
      "label": "Other gain",
      "value": 1.7,
      "valueText": "$1.7B"
    },
    {
      "id": "operating_profit",
      "col": 5,
      "type": "profit",
      "label": "Operating profit",
      "value": 2.3,
      "valueText": "$2.3B",
      "notes": [
        "113% margin",
        "+79pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "col": 5,
      "type": "cost",
      "label": [
        "Operating",
        "expenses"
      ],
      "value": 1.5,
      "valueText": "($1.5B)"
    },
    {
      "id": "net_profit",
      "col": 6,
      "type": "profit",
      "label": "Net profit",
      "value": 1.6,
      "valueText": "$1.6B",
      "notes": [
        "79% margin",
        "+59pp Y/Y"
      ]
    },
    {
      "id": "tax",
      "col": 6,
      "type": "cost",
      "label": "Tax",
      "value": 0.6,
      "valueText": "($0.6B)"
    },
    {
      "id": "other",
      "col": 6,
      "type": "cost",
      "label": "Other",
      "value": 0.1,
      "valueText": "($0.1B)"
    },
    {
      "id": "company_restaurants",
      "col": 6,
      "type": "cost",
      "label": [
        "Company",
        "restaurants"
      ],
      "value": 0.7,
      "valueText": "($0.7B)"
    },
    {
      "id": "franchise_expenses",
      "col": 6,
      "type": "cost",
      "label": [
        "Franchise",
        "expenses"
      ],
      "value": 0.5,
      "valueText": "($0.5B)"
    },
    {
      "id": "ga",
      "col": 6,
      "type": "cost",
      "label": "G&A",
      "value": 0.3,
      "valueText": "($0.3B)"
    }
  ],
  "links": [
    {
      "source": "kfc",
      "target": "revenue",
      "value": 0.9,
      "sourceWidth": 138,
      "targetWidth": 137,
      "y0": 624.0,
      "y1": 820.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#b8dded"
    },
    {
      "source": "taco_bell",
      "target": "revenue",
      "value": 0.8,
      "sourceWidth": 112,
      "targetWidth": 111,
      "y0": 877.0,
      "y1": 944.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#85d7d3"
    },
    {
      "source": "pizza_hut",
      "target": "revenue",
      "value": 0.2,
      "sourceWidth": 29,
      "targetWidth": 29,
      "y0": 1076.5,
      "y1": 1014.5,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#f4dd88"
    },
    {
      "source": "habit",
      "target": "revenue",
      "value": 0.1,
      "sourceWidth": 20,
      "targetWidth": 19,
      "y0": 1230.0,
      "y1": 1038.5,
      "sourceOrder": 0,
      "targetOrder": 3,
      "linkTint": "#86adb2"
    },
    {
      "source": "revenue",
      "target": "company_sales",
      "value": 0.8,
      "sourceWidth": 113,
      "targetWidth": 114,
      "y0": 808.5,
      "y1": 605.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#858585"
    },
    {
      "source": "company_sales",
      "target": "reported_revenue",
      "value": 0.8,
      "sourceWidth": 114,
      "targetWidth": 113,
      "y0": 605.0,
      "y1": 803.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#858585"
    },
    {
      "source": "revenue",
      "target": "franchise_property",
      "value": 0.9,
      "sourceWidth": 124,
      "targetWidth": 124,
      "y0": 927.0,
      "y1": 963.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#858585"
    },
    {
      "source": "franchise_property",
      "target": "reported_revenue",
      "value": 0.9,
      "sourceWidth": 124,
      "targetWidth": 124,
      "y0": 963.0,
      "y1": 922.0,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#858585"
    },
    {
      "source": "revenue",
      "target": "franchise_contributions",
      "value": 0.4,
      "sourceWidth": 59,
      "targetWidth": 60,
      "y0": 1018.5,
      "y1": 1289.0,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#858585"
    },
    {
      "source": "franchise_contributions",
      "target": "reported_revenue",
      "value": 0.4,
      "sourceWidth": 60,
      "targetWidth": 60,
      "y0": 1289.0,
      "y1": 1014.0,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#858585"
    },
    {
      "source": "reported_revenue",
      "target": "operating_profit",
      "value": 0.6,
      "sourceWidth": 88,
      "targetWidth": 88,
      "y0": 791.0,
      "y1": 685.0,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#99cd99"
    },
    {
      "source": "reported_revenue",
      "target": "operating_expenses",
      "value": 1.5,
      "sourceWidth": 209,
      "targetWidth": 210,
      "y0": 939.5,
      "y1": 1029.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "other_gain",
      "target": "operating_profit",
      "value": 1.7,
      "sourceWidth": 247,
      "targetWidth": 247,
      "y0": 502.5,
      "y1": 517.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 1.6,
      "sourceWidth": 235,
      "targetWidth": 235,
      "y0": 511.5,
      "y1": 473.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 0.6,
      "sourceWidth": 83,
      "targetWidth": 83,
      "y0": 670.5,
      "y1": 732.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "other",
      "value": 0.1,
      "sourceWidth": 17,
      "targetWidth": 18,
      "y0": 720.5,
      "y1": 872.0,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "company_restaurants",
      "value": 0.7,
      "sourceWidth": 99,
      "targetWidth": 99,
      "y0": 973.5,
      "y1": 1021.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "franchise_expenses",
      "value": 0.5,
      "sourceWidth": 67,
      "targetWidth": 68,
      "y0": 1056.5,
      "y1": 1193.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 0.3,
      "sourceWidth": 44,
      "targetWidth": 45,
      "y0": 1112.0,
      "y1": 1346.5,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "scale": 144,
    "nodes": {
      "kfc": {
        "x": 398,
        "y": 555,
        "width": 73,
        "height": 138
      },
      "taco_bell": {
        "x": 398,
        "y": 821,
        "width": 73,
        "height": 112
      },
      "pizza_hut": {
        "x": 398,
        "y": 1062,
        "width": 73,
        "height": 29
      },
      "habit": {
        "x": 398,
        "y": 1220,
        "width": 73,
        "height": 20
      },
      "revenue": {
        "x": 773,
        "y": 752,
        "width": 72,
        "height": 296
      },
      "company_sales": {
        "x": 1146,
        "y": 548,
        "width": 73,
        "height": 114
      },
      "franchise_property": {
        "x": 1146,
        "y": 901,
        "width": 73,
        "height": 124
      },
      "franchise_contributions": {
        "x": 1146,
        "y": 1259,
        "width": 73,
        "height": 60
      },
      "reported_revenue": {
        "x": 1520,
        "y": 747,
        "width": 73,
        "height": 297
      },
      "other_gain": {
        "x": 1738,
        "y": 379,
        "width": 73,
        "height": 247
      },
      "operating_profit": {
        "x": 1894,
        "y": 394,
        "width": 73,
        "height": 335
      },
      "operating_expenses": {
        "x": 1894,
        "y": 924,
        "width": 73,
        "height": 210
      },
      "net_profit": {
        "x": 2267,
        "y": 356,
        "width": 73,
        "height": 235
      },
      "tax": {
        "x": 2267,
        "y": 691,
        "width": 73,
        "height": 83
      },
      "other": {
        "x": 2267,
        "y": 863,
        "width": 73,
        "height": 18
      },
      "company_restaurants": {
        "x": 2267,
        "y": 972,
        "width": 73,
        "height": 99
      },
      "franchise_expenses": {
        "x": 2267,
        "y": 1159,
        "width": 73,
        "height": 68
      },
      "ga": {
        "x": 2267,
        "y": 1324,
        "width": 73,
        "height": 45
      }
    },
    "labels": {
      "kfc": {
        "blocks": [
          {
            "x": 443,
            "top": 463,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#71c5e8"
              },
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
      "taco_bell": {
        "blocks": [
          {
            "x": 434,
            "top": 728,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#00b8b0"
              },
              {
                "text": "+5% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "pizza_hut": {
        "blocks": [
          {
            "x": 440,
            "top": 969,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#f9c606"
              },
              {
                "text": "(16%) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "habit": {
        "blocks": [
          {
            "x": 437,
            "top": 1129,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#025863"
              },
              {
                "text": "Flat Y/Y",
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
            "x": 807,
            "top": 607,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              },
              {
                "text": "+4% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "company_sales": {
        "blocks": [
          {
            "x": 1183,
            "top": 402,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Company sales",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              },
              {
                "text": "+13% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "franchise_property": {
        "blocks": [
          {
            "x": 1183,
            "top": 702,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Franchise",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "& property",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              },
              {
                "text": "(0%) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "franchise_contributions": {
        "blocks": [
          {
            "x": 1183,
            "top": 1061,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Franchise",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "contributions",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              },
              {
                "text": "(3%) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "reported_revenue": {
        "blocks": [
          {
            "x": 1555,
            "top": 603,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              },
              {
                "text": "+4% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "other_gain": {
        "blocks": [
          {
            "x": 1629,
            "top": 470,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Other gain",
                "size": 32,
                "weight": 800,
                "color": "#008e00"
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#008e00"
              }
            ]
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1929,
            "top": 212,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Operating profit",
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
                "text": "113% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+79pp Y/Y",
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
            "x": 1929,
            "top": 1152,
            "anchor": "middle",
            "lineGap": 6,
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
            "x": 2479,
            "top": 395,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Net profit",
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
                "text": "79% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+59pp Y/Y",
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
            "x": 2482,
            "top": 698,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Tax",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 31,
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
            "x": 2477,
            "top": 838,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Other",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "company_restaurants": {
        "blocks": [
          {
            "x": 2481,
            "top": 967,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Company",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "restaurants",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "franchise_expenses": {
        "blocks": [
          {
            "x": 2482,
            "top": 1137,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Franchise",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "expenses",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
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
            "x": 2480,
            "top": 1314,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "G&A",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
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
      "name": "Yum! Brands · 2026 财年第三季度",
      "meta": {
        "title": "Yum! Brands 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月",
        "titleTextLength": 2200
      },
      "nodes": {
        "kfc": {
          "label": "肯德基",
          "notes": [
            "同比 +8%"
          ]
        },
        "taco_bell": {
          "label": "塔可钟",
          "notes": [
            "同比 +5%"
          ]
        },
        "pizza_hut": {
          "label": "必胜客",
          "notes": [
            "同比 -16%"
          ]
        },
        "habit": {
          "label": "Habit 汉堡烤吧",
          "notes": [
            "同比持平"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +4%"
          ]
        },
        "company_sales": {
          "label": "公司销售额",
          "notes": [
            "同比 +13%"
          ]
        },
        "franchise_property": {
          "label": [
            "特许经营及",
            "物业"
          ],
          "notes": [
            "同比 -0%"
          ]
        },
        "franchise_contributions": {
          "label": [
            "特许经营",
            "贡献"
          ],
          "notes": [
            "同比 -3%"
          ]
        },
        "reported_revenue": {
          "label": "收入",
          "notes": [
            "同比 +4%"
          ]
        },
        "other_gain": {
          "label": "其他收益"
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 113%",
            "同比 +79 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用"
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 79%",
            "同比 +59 个百分点"
          ]
        },
        "tax": {
          "label": "税费"
        },
        "other": {
          "label": "其他"
        },
        "company_restaurants": {
          "label": [
            "公司自营",
            "餐厅"
          ]
        },
        "franchise_expenses": {
          "label": [
            "特许经营",
            "费用"
          ]
        },
        "ga": {
          "label": "管理费用"
        }
      },
      "layout": {
        "labels": {
          "kfc": {
            "blocks": [
              {
                "x": 443,
                "top": 463,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#71c5e8"
                  },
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
          "taco_bell": {
            "blocks": [
              {
                "x": 434,
                "top": 728,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#00b8b0"
                  },
                  {
                    "text": "同比 +5%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "pizza_hut": {
            "blocks": [
              {
                "x": 440,
                "top": 969,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#f9c606"
                  },
                  {
                    "text": "同比 -16%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "habit": {
            "blocks": [
              {
                "x": 437,
                "top": 1129,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#025863"
                  },
                  {
                    "text": "同比持平",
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
                "x": 807,
                "top": 607,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  },
                  {
                    "text": "同比 +4%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "company_sales": {
            "blocks": [
              {
                "x": 1183,
                "top": 402,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "公司销售额",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  },
                  {
                    "text": "同比 +13%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "franchise_property": {
            "blocks": [
              {
                "x": 1183,
                "top": 702,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "特许经营及",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "物业",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  },
                  {
                    "text": "同比 -0%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "franchise_contributions": {
            "blocks": [
              {
                "x": 1183,
                "top": 1061,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "特许经营",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "贡献",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  },
                  {
                    "text": "同比 -3%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "reported_revenue": {
            "blocks": [
              {
                "x": 1555,
                "top": 603,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  },
                  {
                    "text": "同比 +4%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "other_gain": {
            "blocks": [
              {
                "x": 1629,
                "top": 470,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "其他收益",
                    "size": 32,
                    "weight": 800,
                    "color": "#008e00"
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#008e00"
                  }
                ]
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1929,
                "top": 212,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "营业利润",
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
                    "text": "利润率 113%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +79 个百分点",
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
                "x": 1929,
                "top": 1152,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "营业费用",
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
          "net_profit": {
            "blocks": [
              {
                "x": 2479,
                "top": 395,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "净利润",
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
                    "text": "利润率 79%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +59 个百分点",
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
                "x": 2482,
                "top": 698,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "税费",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 31,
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
                "x": 2477,
                "top": 838,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "其他",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "company_restaurants": {
            "blocks": [
              {
                "x": 2481,
                "top": 967,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "公司自营",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "餐厅",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "franchise_expenses": {
            "blocks": [
              {
                "x": 2482,
                "top": 1137,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "特许经营",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "费用",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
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
                "x": 2480,
                "top": 1314,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "管理费用",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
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
  }
};

  d.meta.logoSvg = icons.yumCompanySpeechBubble;
  d.i18n.preservedAnnotationText = ["KFC", "TM", "TACO", "BELL", "Pizza", "Hut", "the", "Habit", "BURGER GRILL"];
  d.annotationsSvg = [
    place('yumKfcLogo', 120, 472, 1.02),
    place('yumTacoBellLogo', 122, 690, 0.94),
    place('yumPizzaHutLogo', 140, 960, 0.95),
    place('yumHabitLogo', 142, 1134, 0.75),
  ].join('');
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
