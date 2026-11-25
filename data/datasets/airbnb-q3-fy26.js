/* Source-measured fixed Sankey View Adapter. */
(function () {
  const d = {
  "key": "airbnb-q3-fy26",
  "name": "Airbnb · Q3 FY26",
  "company": "Airbnb",
  "meta": {
    "company": "Airbnb",
    "title": "Airbnb Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/airbnb-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333,
    "titleY": 199,
    "titleSize": 128,
    "titleWeight": 800,
    "titleTextLength": 2148,
    "hidePeriodStamp": true
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "titleColor": "#155077",
    "noteColor": "#666666",
    "labelWeight": 700,
    "valueWeight": 400,
    "interfaceAudit": {
      "mode": "error"
    },
    "allowRasterAnnotations": true,
    "palette": {
      "source": {
        "node": "#ff385c",
        "label": "#ff375b"
      },
      "hub": {
        "node": "#ff385c",
        "label": "#ff375b"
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
    "linkOpacity": 1
  },
  "nodes": [
    {
      "id": "north_america",
      "label": "North America",
      "value": 1.942,
      "notes": [
        "+20% Y/Y"
      ],
      "col": 0,
      "order": 0,
      "type": "source"
    },
    {
      "id": "emea",
      "label": "EMEA",
      "value": 2.298,
      "notes": [
        "+17% Y/Y"
      ],
      "col": 0,
      "order": 1,
      "type": "source"
    },
    {
      "id": "latam",
      "label": "LATAM",
      "value": 0.306,
      "notes": [
        "+30% Y/Y"
      ],
      "col": 0,
      "order": 2,
      "type": "source"
    },
    {
      "id": "apac",
      "label": "APAC",
      "value": 0.323,
      "notes": [
        "+19% Y/Y"
      ],
      "col": 0,
      "order": 3,
      "type": "source"
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 4.869,
      "notes": [
        "+19% Y/Y"
      ],
      "col": 1,
      "order": 4,
      "type": "hub"
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 4.218,
      "notes": [
        "87% margin",
        "+0pp Y/Y"
      ],
      "col": 2,
      "order": 5,
      "type": "profit"
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 0.651,
      "notes": [],
      "col": 2,
      "order": 6,
      "type": "cost"
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 2.021,
      "notes": [
        "42% margin",
        "+2pp Y/Y"
      ],
      "col": 3,
      "order": 7,
      "type": "profit"
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 2.197,
      "notes": [],
      "col": 3,
      "order": 8,
      "type": "cost"
    },
    {
      "id": "other_income",
      "label": "Other",
      "value": 0.152,
      "notes": [],
      "col": 4,
      "order": 9,
      "type": "profit"
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 1.89,
      "notes": [
        "39% margin",
        "+5pp Y/Y"
      ],
      "col": 5,
      "order": 10,
      "type": "profit"
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 0.283,
      "notes": [],
      "col": 5,
      "order": 11,
      "type": "cost"
    },
    {
      "id": "sm",
      "label": "S&M",
      "value": 0.762,
      "notes": [
        "16% of revenue",
        "+0pp Y/Y"
      ],
      "col": 5,
      "order": 12,
      "type": "cost"
    },
    {
      "id": "product",
      "label": "Product",
      "value": 0.664,
      "notes": [
        "14% of revenue",
        "(1pp) Y/Y"
      ],
      "col": 5,
      "order": 13,
      "type": "cost"
    },
    {
      "id": "support",
      "label": "Support",
      "value": 0.393,
      "notes": [
        "8% of revenue",
        "(1pp) Y/Y"
      ],
      "col": 5,
      "order": 14,
      "type": "cost"
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 0.378,
      "notes": [
        "8% of revenue",
        "(0pp) Y/Y"
      ],
      "col": 5,
      "order": 15,
      "type": "cost"
    }
  ],
  "links": [
    {
      "source": "north_america",
      "target": "revenue",
      "value": 1.942,
      "sourceWidth": 143,
      "targetWidth": 143,
      "y0": 425.5,
      "y1": 697.5,
      "linkTint": "#f894a6",
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "emea",
      "target": "revenue",
      "value": 2.298,
      "sourceWidth": 169,
      "targetWidth": 168,
      "y0": 731.5,
      "y1": 853.0,
      "linkTint": "#f894a6",
      "sourceOrder": 0,
      "targetOrder": 1
    },
    {
      "source": "latam",
      "target": "revenue",
      "value": 0.306,
      "sourceWidth": 23,
      "targetWidth": 24,
      "y0": 949.5,
      "y1": 949.0,
      "linkTint": "#f894a6",
      "sourceOrder": 0,
      "targetOrder": 2
    },
    {
      "source": "apac",
      "target": "revenue",
      "value": 0.323,
      "sourceWidth": 24,
      "targetWidth": 23,
      "y0": 1103.0,
      "y1": 972.5,
      "linkTint": "#f894a6",
      "sourceOrder": 0,
      "targetOrder": 3
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 4.218,
      "sourceWidth": 310,
      "targetWidth": 310,
      "y0": 781.0,
      "y1": 661.0,
      "linkTint": "#8ec88e",
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 0.651,
      "sourceWidth": 48,
      "targetWidth": 49,
      "y0": 960.0,
      "y1": 1050.5,
      "linkTint": "#de7878",
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 2.021,
      "sourceWidth": 148,
      "targetWidth": 149,
      "y0": 580.0,
      "y1": 489.5,
      "linkTint": "#8ec88e",
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 2.197,
      "sourceWidth": 162,
      "targetWidth": 162,
      "y0": 735.0,
      "y1": 828.0,
      "linkTint": "#de7878",
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 1.738,
      "sourceWidth": 128,
      "targetWidth": 128,
      "y0": 479.0,
      "y1": 358.0,
      "linkTint": "#8ec88e",
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 0.283,
      "sourceWidth": 21,
      "targetWidth": 21,
      "y0": 553.5,
      "y1": 652.5,
      "linkTint": "#de7878",
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "other_income",
      "target": "net_profit",
      "value": 0.152,
      "sourceWidth": 12,
      "targetWidth": 11,
      "y0": 471.0,
      "y1": 427.5,
      "linkTint": "#8ec88e",
      "curve": {
        "x0": 2229,
        "x1": 2266,
        "c1x": 2247,
        "c1y": 471.0,
        "c2x": 2248,
        "c2y": 427.5
      },
      "sourceOrder": 0,
      "targetOrder": 1
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 0.762,
      "sourceWidth": 56,
      "targetWidth": 57,
      "y0": 775.0,
      "y1": 797.5,
      "linkTint": "#de7878",
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "product",
      "value": 0.664,
      "sourceWidth": 49,
      "targetWidth": 49,
      "y0": 827.5,
      "y1": 965.5,
      "linkTint": "#de7878",
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "support",
      "value": 0.393,
      "sourceWidth": 29,
      "targetWidth": 29,
      "y0": 866.5,
      "y1": 1117.5,
      "linkTint": "#de7878",
      "sourceOrder": 2,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 0.378,
      "sourceWidth": 28,
      "targetWidth": 28,
      "y0": 895.0,
      "y1": 1257.0,
      "linkTint": "#de7878",
      "sourceOrder": 3,
      "targetOrder": 0
    }
  ],
  "layout": {
    "nodes": {
      "north_america": {
        "x": 398,
        "y": 354,
        "width": 73,
        "height": 143
      },
      "emea": {
        "x": 398,
        "y": 647,
        "width": 73,
        "height": 169
      },
      "latam": {
        "x": 398,
        "y": 938,
        "width": 73,
        "height": 23
      },
      "apac": {
        "x": 398,
        "y": 1091,
        "width": 73,
        "height": 24
      },
      "revenue": {
        "x": 865,
        "y": 626,
        "width": 73,
        "height": 358
      },
      "gross_profit": {
        "x": 1329,
        "y": 506,
        "width": 73,
        "height": 310
      },
      "cost_of_revenue": {
        "x": 1332,
        "y": 1026,
        "width": 73,
        "height": 49
      },
      "operating_profit": {
        "x": 1800,
        "y": 415,
        "width": 72,
        "height": 149
      },
      "operating_expenses": {
        "x": 1800,
        "y": 747,
        "width": 72,
        "height": 162
      },
      "other_income": {
        "x": 2157,
        "y": 465,
        "width": 72,
        "height": 12
      },
      "net_profit": {
        "x": 2266,
        "y": 294,
        "width": 73,
        "height": 139
      },
      "tax": {
        "x": 2266,
        "y": 642,
        "width": 73,
        "height": 21
      },
      "sm": {
        "x": 2266,
        "y": 769,
        "width": 73,
        "height": 57
      },
      "product": {
        "x": 2266,
        "y": 941,
        "width": 73,
        "height": 49
      },
      "support": {
        "x": 2266,
        "y": 1103,
        "width": 73,
        "height": 29
      },
      "ga": {
        "x": 2266,
        "y": 1243,
        "width": 73,
        "height": 28
      }
    },
    "labels": {
      "north_america": {
        "blocks": [
          {
            "x": 435,
            "top": 259,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              }
            ]
          },
          {
            "x": 435,
            "top": 311,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
            "lines": [
              {
                "text": "+20% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 284,
            "top": 376.5,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 12,
            "lines": [
              {
                "text": "North",
                "size": 39,
                "weight": 700
              },
              {
                "text": "America",
                "size": 39,
                "weight": 700
              }
            ]
          }
        ]
      },
      "emea": {
        "blocks": [
          {
            "x": 434,
            "top": 552,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              }
            ]
          },
          {
            "x": 434,
            "top": 604,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
            "lines": [
              {
                "text": "+17% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 286,
            "top": 706,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 12,
            "lines": [
              {
                "text": "EMEA",
                "size": 39,
                "weight": 700
              }
            ]
          }
        ]
      },
      "latam": {
        "blocks": [
          {
            "x": 434,
            "top": 844,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              }
            ]
          },
          {
            "x": 434,
            "top": 895,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
            "lines": [
              {
                "text": "+30% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 283,
            "top": 926,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 12,
            "lines": [
              {
                "text": "LATAM",
                "size": 39,
                "weight": 700
              }
            ]
          }
        ]
      },
      "apac": {
        "blocks": [
          {
            "x": 431,
            "top": 997,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              }
            ]
          },
          {
            "x": 431,
            "top": 1048,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
            "lines": [
              {
                "text": "+19% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 290,
            "top": 1079.5,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 12,
            "lines": [
              {
                "text": "APAC",
                "size": 39,
                "weight": 700
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 900,
            "top": 482,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 12,
            "lines": [
              {
                "text": "Revenue",
                "size": 39,
                "weight": 700
              }
            ]
          },
          {
            "x": 900,
            "top": 533,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              }
            ]
          },
          {
            "x": 900,
            "top": 583,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
            "lines": [
              {
                "text": "+19% Y/Y",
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
            "x": 1365,
            "top": 320,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 12,
            "lines": [
              {
                "text": "Gross profit",
                "size": 39,
                "weight": 700
              }
            ]
          },
          {
            "x": 1365,
            "top": 375,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              }
            ]
          },
          {
            "x": 1365,
            "top": 426,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
            "lines": [
              {
                "text": "87% margin",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 1365,
            "top": 465,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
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
      "operating_profit": {
        "blocks": [
          {
            "x": 1833,
            "top": 228,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 12,
            "lines": [
              {
                "text": "Operating profit",
                "size": 39,
                "weight": 700
              }
            ]
          },
          {
            "x": 1833,
            "top": 281,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              }
            ]
          },
          {
            "x": 1833,
            "top": 333,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
            "lines": [
              {
                "text": "42% margin",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 1833,
            "top": 372,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
            "lines": [
              {
                "text": "+2pp Y/Y",
                "size": 27,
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
            "x": 2466,
            "top": 292,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 12,
            "lines": [
              {
                "text": "Net profit",
                "size": 39,
                "weight": 700
              }
            ]
          },
          {
            "x": 2466,
            "top": 345,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              }
            ]
          },
          {
            "x": 2466,
            "top": 396,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
            "lines": [
              {
                "text": "39% margin",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2466,
            "top": 435,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
            "lines": [
              {
                "text": "+5pp Y/Y",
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
            "x": 1370,
            "top": 1091,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 12,
            "lines": [
              {
                "text": "Cost of",
                "size": 34,
                "weight": 700
              },
              {
                "text": "revenue",
                "size": 34,
                "weight": 700
              }
            ]
          },
          {
            "x": 1370,
            "top": 1188,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 33,
                "weight": 400
              }
            ]
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1835,
            "top": 927,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 12,
            "lines": [
              {
                "text": "Operating",
                "size": 34,
                "weight": 700
              },
              {
                "text": "expenses",
                "size": 34,
                "weight": 700
              }
            ]
          },
          {
            "x": 1835,
            "top": 1020,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 33,
                "weight": 400
              }
            ]
          }
        ]
      },
      "other_income": {
        "blocks": [
          {
            "x": 2193,
            "top": 493,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 12,
            "lines": [
              {
                "text": "Other",
                "size": 31,
                "weight": 700
              }
            ]
          },
          {
            "x": 2193,
            "top": 533,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 30,
                "weight": 400
              }
            ]
          }
        ]
      },
      "tax": {
        "blocks": [
          {
            "x": 2466,
            "top": 615,
            "anchor": "middle",
            "semanticRole": "name",
            "lineGap": 12,
            "lines": [
              {
                "text": "Tax",
                "size": 31,
                "weight": 700
              }
            ]
          },
          {
            "x": 2466,
            "top": 655,
            "anchor": "middle",
            "semanticRole": "amount",
            "lineGap": 7,
            "lines": [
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
            "x": 2385,
            "top": 767,
            "anchor": "start",
            "semanticRole": "top-aligned-side-label",
            "lineGap": 7,
            "lines": [
              {
                "text": "S&M",
                "size": 29,
                "weight": 700
              }
            ]
          },
          {
            "x": 2464,
            "top": 767,
            "anchor": "start",
            "semanticRole": "amount",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 29,
                "weight": 400
              }
            ]
          },
          {
            "x": 2470,
            "top": 806,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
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
            "x": 2470,
            "top": 844,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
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
      "product": {
        "blocks": [
          {
            "x": 2354,
            "top": 927,
            "anchor": "start",
            "semanticRole": "top-aligned-side-label",
            "lineGap": 7,
            "lines": [
              {
                "text": "Product",
                "size": 29,
                "weight": 700
              }
            ]
          },
          {
            "x": 2480,
            "top": 927,
            "anchor": "start",
            "semanticRole": "amount",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 29,
                "weight": 400
              }
            ]
          },
          {
            "x": 2470,
            "top": 966,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
            "lines": [
              {
                "text": "14% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2470,
            "top": 1004,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
            "lines": [
              {
                "text": "(1pp) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "support": {
        "blocks": [
          {
            "x": 2362,
            "top": 1086,
            "anchor": "start",
            "semanticRole": "top-aligned-side-label",
            "lineGap": 7,
            "lines": [
              {
                "text": "Support",
                "size": 29,
                "weight": 700
              }
            ]
          },
          {
            "x": 2487,
            "top": 1086,
            "anchor": "start",
            "semanticRole": "amount",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 29,
                "weight": 400
              }
            ]
          },
          {
            "x": 2470,
            "top": 1125,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
            "lines": [
              {
                "text": "8% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2470,
            "top": 1163,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
            "lines": [
              {
                "text": "(1pp) Y/Y",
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
            "x": 2392,
            "top": 1236,
            "anchor": "start",
            "semanticRole": "top-aligned-side-label",
            "lineGap": 7,
            "lines": [
              {
                "text": "G&A",
                "size": 29,
                "weight": 700
              }
            ]
          },
          {
            "x": 2464,
            "top": 1236,
            "anchor": "start",
            "semanticRole": "amount",
            "lineGap": 7,
            "lines": [
              {
                "text": "$value",
                "size": 29,
                "weight": 400
              }
            ]
          },
          {
            "x": 2470,
            "top": 1275,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
            "lines": [
              {
                "text": "8% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2470,
            "top": 1312,
            "anchor": "middle",
            "semanticRole": "note",
            "lineGap": 7,
            "lines": [
              {
                "text": "(0pp) Y/Y",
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
  "rasterAnnotations": [
    {
      "src": "data/assets/raster-annotations/airbnb/airbnb-q2-fy26-logo.png",
      "x": 780,
      "y": 228,
      "width": 250,
      "height": 251
    },
    {
      "src": "data/assets/raster-annotations/airbnb/airbnb-q2-fy26-north-america.png",
      "x": 85,
      "y": 379,
      "width": 99,
      "height": 99
    },
    {
      "src": "data/assets/raster-annotations/airbnb/airbnb-q2-fy26-emea.png",
      "x": 86,
      "y": 669,
      "width": 91,
      "height": 90
    },
    {
      "src": "data/assets/raster-annotations/airbnb/airbnb-q2-fy26-latam.png",
      "x": 94,
      "y": 895,
      "width": 79,
      "height": 82
    },
    {
      "src": "data/assets/raster-annotations/airbnb/airbnb-q2-fy26-apac.png",
      "x": 100,
      "y": 1044,
      "width": 85,
      "height": 92
    }
  ],
  "operatingMetrics": [
    {
      "id": "nights_booked",
      "value": "155000000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "155M"
    },
    {
      "id": "gbv",
      "value": "27.7",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$27.7B"
    }
  ],
  "annotationsSvg": "<g><rect x=\"102\" y=\"1173\" width=\"306\" height=\"151\" rx=\"30\" fill=\"#ff375b\"/><text x=\"255.0\" y=\"1225\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">Nights booked</text><text data-operating-metric=\"nights_booked\" x=\"255.0\" y=\"1264\" text-anchor=\"middle\" font-size=\"27\" fill=\"#ffffff\">155M</text><text x=\"255.0\" y=\"1296\" text-anchor=\"middle\" font-size=\"22\" fill=\"#ffffff\">+16% Y/Y</text><rect x=\"417\" y=\"1173\" width=\"158\" height=\"152\" rx=\"30\" fill=\"#ff375b\"/><text x=\"496.0\" y=\"1225\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">GBV</text><text data-operating-metric=\"gbv\" x=\"496.0\" y=\"1264\" text-anchor=\"middle\" font-size=\"27\" fill=\"#ffffff\">$27.7B</text><text x=\"496.0\" y=\"1296\" text-anchor=\"middle\" font-size=\"22\" fill=\"#ffffff\">+21% Y/Y</text><text x=\"335\" y=\"1354\" text-anchor=\"middle\" font-size=\"27\" fill=\"#666666\">GBV = Gross Booking Value</text></g>",
  "i18n": {
    "zh": {
      "name": "Airbnb · 2026 财年第三季度",
      "meta": {
        "title": "Airbnb 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "titleTextLength": 1840
      },
      "nodes": {
        "north_america": {
          "label": "北美",
          "notes": [
            "同比 +20%"
          ]
        },
        "emea": {
          "label": "欧洲、中东和非洲",
          "notes": [
            "同比 +17%"
          ]
        },
        "latam": {
          "label": "拉美",
          "notes": [
            "同比 +30%"
          ]
        },
        "apac": {
          "label": "亚太",
          "notes": [
            "同比 +19%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +19%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 87%",
            "同比 +0 个百分点"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本",
          "notes": []
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 42%",
            "同比 +2 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "other_income": {
          "label": "其他",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 39%",
            "同比 +5 个百分点"
          ]
        },
        "tax": {
          "label": "税费",
          "notes": []
        },
        "sm": {
          "label": "销售与市场",
          "notes": [
            "占收入 16%",
            "同比 +0 个百分点"
          ]
        },
        "product": {
          "label": "产品研发",
          "notes": [
            "占收入 14%",
            "同比 (1 个百分点)"
          ]
        },
        "support": {
          "label": "客服支持",
          "notes": [
            "占收入 8%",
            "同比 (1 个百分点)"
          ]
        },
        "ga": {
          "label": "管理费用",
          "notes": [
            "占收入 8%",
            "同比 (0 个百分点)"
          ]
        }
      },
      "layout": {
        "labels": {
          "north_america": {
            "blocks": [
              {
                "x": 435,
                "top": 259,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 435,
                "top": 311,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "同比 +20%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 284,
                "top": 402,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "北美",
                    "size": 39,
                    "weight": 700
                  }
                ]
              }
            ]
          },
          "emea": {
            "blocks": [
              {
                "x": 434,
                "top": 552,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 434,
                "top": 604,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "同比 +17%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 286,
                "top": 690,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "欧洲、中东",
                    "size": 33,
                    "weight": 700
                  },
                  {
                    "text": "和非洲",
                    "size": 33,
                    "weight": 700
                  }
                ]
              }
            ]
          },
          "latam": {
            "blocks": [
              {
                "x": 434,
                "top": 844,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 434,
                "top": 895,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "同比 +30%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 283,
                "top": 926,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "拉美",
                    "size": 39,
                    "weight": 700
                  }
                ]
              }
            ]
          },
          "apac": {
            "blocks": [
              {
                "x": 431,
                "top": 997,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 431,
                "top": 1048,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "同比 +19%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 290,
                "top": 1079,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "亚太",
                    "size": 39,
                    "weight": 700
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 900,
                "top": 482,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "收入",
                    "size": 39,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 900,
                "top": 533,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 900,
                "top": 583,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "同比 +19%",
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
                "x": 1365,
                "top": 320,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 39,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 1365,
                "top": 375,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 1365,
                "top": 426,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "利润率 87%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 1365,
                "top": 465,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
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
          "operating_profit": {
            "blocks": [
              {
                "x": 1833,
                "top": 228,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 39,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 1833,
                "top": 281,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 1833,
                "top": 333,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "利润率 42%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 1833,
                "top": 372,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "同比 +2 个百分点",
                    "size": 27,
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
                "x": 2466,
                "top": 292,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 39,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 2466,
                "top": 345,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2466,
                "top": 396,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "利润率 39%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2466,
                "top": 435,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "同比 +5 个百分点",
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
                "x": 1370,
                "top": 1105,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "收入成本",
                    "size": 34,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 1370,
                "top": 1188,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 33,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "x": 1835,
                "top": 941,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "营业费用",
                    "size": 34,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 1835,
                "top": 1020,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 33,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "other_income": {
            "blocks": [
              {
                "x": 2193,
                "top": 493,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "其他",
                    "size": 31,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 2193,
                "top": 533,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "tax": {
            "blocks": [
              {
                "x": 2466,
                "top": 615,
                "anchor": "middle",
                "semanticRole": "name",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "税费",
                    "size": 31,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 2466,
                "top": 655,
                "anchor": "middle",
                "semanticRole": "amount",
                "lineGap": 7,
                "lines": [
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
                "x": 2359,
                "top": 767,
                "anchor": "start",
                "semanticRole": "top-aligned-side-label",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "销售与市场",
                    "size": 27,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 2504,
                "top": 767,
                "anchor": "start",
                "semanticRole": "amount",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 29,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2470,
                "top": 806,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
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
                "x": 2470,
                "top": 844,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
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
          "product": {
            "blocks": [
              {
                "x": 2359,
                "top": 927,
                "anchor": "start",
                "semanticRole": "top-aligned-side-label",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "产品研发",
                    "size": 27,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 2504,
                "top": 927,
                "anchor": "start",
                "semanticRole": "amount",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 29,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2470,
                "top": 966,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "占收入 14%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2470,
                "top": 1004,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "support": {
            "blocks": [
              {
                "x": 2359,
                "top": 1086,
                "anchor": "start",
                "semanticRole": "top-aligned-side-label",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "客服支持",
                    "size": 27,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 2504,
                "top": 1086,
                "anchor": "start",
                "semanticRole": "amount",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 29,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2470,
                "top": 1125,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "占收入 8%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2470,
                "top": 1163,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "同比 (1 个百分点)",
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
                "x": 2359,
                "top": 1236,
                "anchor": "start",
                "semanticRole": "top-aligned-side-label",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "管理费用",
                    "size": 27,
                    "weight": 700
                  }
                ]
              },
              {
                "x": 2504,
                "top": 1236,
                "anchor": "start",
                "semanticRole": "amount",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$value",
                    "size": 29,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2470,
                "top": 1275,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "占收入 8%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2470,
                "top": 1312,
                "anchor": "middle",
                "semanticRole": "note",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "同比 (0 个百分点)",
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
      "annotationsSvg": "<g><rect x=\"102\" y=\"1173\" width=\"306\" height=\"151\" rx=\"30\" fill=\"#ff375b\"/><text x=\"255.0\" y=\"1225\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">预订间夜数</text><text data-operating-metric=\"nights_booked\" x=\"255.0\" y=\"1264\" text-anchor=\"middle\" font-size=\"27\" fill=\"#ffffff\">155M</text><text x=\"255.0\" y=\"1296\" text-anchor=\"middle\" font-size=\"22\" fill=\"#ffffff\">同比 +16%</text><rect x=\"417\" y=\"1173\" width=\"158\" height=\"152\" rx=\"30\" fill=\"#ff375b\"/><text x=\"496.0\" y=\"1225\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">GBV</text><text data-operating-metric=\"gbv\" x=\"496.0\" y=\"1264\" text-anchor=\"middle\" font-size=\"27\" fill=\"#ffffff\">$27.7B</text><text x=\"496.0\" y=\"1296\" text-anchor=\"middle\" font-size=\"22\" fill=\"#ffffff\">同比 +21%</text><text x=\"335\" y=\"1354\" text-anchor=\"middle\" font-size=\"27\" fill=\"#666666\">GBV = 总预订价值</text></g>"
    }
  }
};
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
