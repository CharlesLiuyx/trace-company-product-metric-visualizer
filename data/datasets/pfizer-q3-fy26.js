/* Source-measured Pfizer Q3 FY26 Sankey View Adapter. */
{
const d = {
  "key": "pfizer-q3-fy26",
  "name": "Pfizer · Q3 FY26",
  "company": "Pfizer",
  "meta": {
    "company": "Pfizer",
    "title": "Pfizer Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Quarter ended Sep. 27, 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/pfizer-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 172,
    "titleSize": 128,
    "titleWeight": 800,
    "titleTextLength": 2085,
    "hidePeriodStamp": true
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "allowRasterAnnotations": true,
    "interfaceAudit": {
      "mode": "error"
    },
    "titleColor": "#155077",
    "noteColor": "#666666",
    "nodeRadius": 0,
    "palette": {
      "source": {
        "node": "#2b00be",
        "label": "#2b00be"
      },
      "hub": {
        "node": "#2b00be",
        "label": "#2b00be"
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
      "source": "#85c5f7",
      "hub": "#85c5f7",
      "profit": "#99cd99",
      "cost": "#e08585"
    },
    "linkOpacity": 1
  },
  "rasterAnnotations": [
    {
      "key": "company-wordmark",
      "href": "data/assets/raster-annotations/pfizer/company-wordmark.png",
      "x": 917,
      "y": 196,
      "width": 655,
      "height": 275
    },
    {
      "key": "primary-care-products",
      "href": "data/assets/raster-annotations/pfizer/primary-care-products.png",
      "x": 0,
      "y": 395.5,
      "width": 230,
      "height": 245,
      "pairedNode": "primary_care"
    },
    {
      "key": "specialty-care-vyndaqel",
      "href": "data/assets/raster-annotations/pfizer/specialty-care-vyndaqel.png",
      "x": 0,
      "y": 732.5,
      "width": 211,
      "height": 108,
      "pairedNode": "specialty_care"
    },
    {
      "key": "oncology-ibrance",
      "href": "data/assets/raster-annotations/pfizer/oncology-ibrance-tight.png",
      "x": 0,
      "y": 985,
      "width": 214,
      "height": 82,
      "pairedNode": "oncology"
    }
  ],
  "nodes": [
    {
      "id": "primary_care",
      "label": [
        "Primary",
        "Care"
      ],
      "value": 7.0,
      "valueText": "$7.0B",
      "type": "source",
      "col": 0,
      "order": 0,
      "notes": [
        "(9%) Y/Y"
      ]
    },
    {
      "id": "specialty_care",
      "label": [
        "Specialty",
        "Care"
      ],
      "value": 3.4,
      "valueText": "$3.4B",
      "type": "source",
      "col": 0,
      "order": 1,
      "notes": [
        "+7% Y/Y"
      ]
    },
    {
      "id": "oncology",
      "label": "Oncology",
      "value": 4.3,
      "valueText": "$4.3B",
      "type": "source",
      "col": 0,
      "order": 2,
      "notes": [
        "+10% Y/Y"
      ]
    },
    {
      "id": "hospital_biosimilars",
      "label": [
        "Hospital",
        "& Biosimilars"
      ],
      "value": 1.6,
      "valueText": "$1.6B",
      "type": "source",
      "col": 0,
      "order": 3,
      "notes": [
        "+2% Y/Y"
      ]
    },
    {
      "id": "biopharma",
      "label": "Biopharma",
      "value": 16.3,
      "valueText": "$16.3B",
      "type": "source",
      "col": 1,
      "order": 4,
      "notes": [
        "+0% Y/Y"
      ]
    },
    {
      "id": "other_revenue",
      "label": "Other",
      "value": 0.3,
      "valueText": "$0.3B",
      "type": "source",
      "col": 1,
      "order": 5,
      "notes": [
        "(13%) Y/Y"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 16.6,
      "valueText": "$16.6B",
      "type": "hub",
      "col": 2,
      "order": 6,
      "notes": [
        "(0%) Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 12.6,
      "valueText": "$12.6B",
      "type": "profit",
      "col": 3,
      "order": 7,
      "notes": [
        "76% margin",
        "+1pp Y/Y"
      ]
    },
    {
      "id": "cost_of_sales",
      "label": [
        "Cost",
        "of sales"
      ],
      "value": 4.0,
      "valueText": "($4.0B)",
      "type": "cost",
      "col": 3,
      "order": 8,
      "notes": []
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 3.4,
      "valueText": "$3.4B",
      "type": "profit",
      "col": 4,
      "order": 9,
      "notes": [
        "20% margin",
        "+0pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": [
        "Operating",
        "expenses"
      ],
      "value": 9.2,
      "valueText": "($9.2B)",
      "type": "cost",
      "col": 4,
      "order": 10,
      "notes": []
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 3.3,
      "valueText": "$3.3B",
      "type": "profit",
      "col": 5,
      "order": 11,
      "notes": [
        "20% margin",
        "(2pp) Y/Y"
      ]
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 0.1,
      "valueText": "($0.1B)",
      "type": "cost",
      "col": 5,
      "order": 12,
      "notes": []
    },
    {
      "id": "rnd",
      "label": "R&D",
      "value": 3.7,
      "valueText": "($3.7B)",
      "type": "cost",
      "col": 5,
      "order": 13,
      "notes": [
        "22% of revenue",
        "(1pp) Y/Y"
      ]
    },
    {
      "id": "sga",
      "label": "SG&A",
      "value": 3.3,
      "valueText": "($3.3B)",
      "type": "cost",
      "col": 5,
      "order": 14,
      "notes": [
        "20% of revenue",
        "+1pp Y/Y"
      ]
    },
    {
      "id": "amortization",
      "label": "Amortization",
      "value": 1.2,
      "valueText": "($1.2B)",
      "type": "cost",
      "col": 5,
      "order": 15,
      "notes": [
        "7% of revenue",
        "(1pp) Y/Y"
      ]
    },
    {
      "id": "other",
      "label": "Other",
      "value": 1.1,
      "valueText": "($1.1B)",
      "type": "cost",
      "col": 5,
      "order": 16,
      "notes": [
        "7% of revenue",
        "+2pp Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "primary_care",
      "target": "biopharma",
      "value": 7.0,
      "sourceWidth": 146,
      "targetWidth": 146,
      "y0": 518.0,
      "y1": 684.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#85c5f7"
    },
    {
      "source": "specialty_care",
      "target": "biopharma",
      "value": 3.4,
      "sourceWidth": 71,
      "targetWidth": 71,
      "y0": 786.5,
      "y1": 792.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#85c5f7"
    },
    {
      "source": "oncology",
      "target": "biopharma",
      "value": 4.3,
      "sourceWidth": 91,
      "targetWidth": 91,
      "y0": 1026.5,
      "y1": 873.5,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#85c5f7"
    },
    {
      "source": "hospital_biosimilars",
      "target": "biopharma",
      "value": 1.6,
      "sourceWidth": 35,
      "targetWidth": 34,
      "y0": 1248.5,
      "y1": 936.0,
      "sourceOrder": 0,
      "targetOrder": 3,
      "linkTint": "#85c5f7"
    },
    {
      "source": "biopharma",
      "target": "revenue",
      "value": 16.3,
      "sourceWidth": 342,
      "targetWidth": 342,
      "y0": 782.0,
      "y1": 858.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#85c5f7"
    },
    {
      "source": "other_revenue",
      "target": "revenue",
      "value": 0.3,
      "sourceWidth": 6,
      "targetWidth": 6,
      "y0": 1233.0,
      "y1": 1032.0,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#85c5f7"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 12.6,
      "sourceWidth": 263,
      "targetWidth": 264,
      "y0": 818.5,
      "y1": 731.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_sales",
      "value": 4.0,
      "sourceWidth": 85,
      "targetWidth": 85,
      "y0": 992.5,
      "y1": 1174.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 3.4,
      "sourceWidth": 72,
      "targetWidth": 71,
      "y0": 635.0,
      "y1": 551.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 9.2,
      "sourceWidth": 192,
      "targetWidth": 193,
      "y0": 767.0,
      "y1": 861.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 3.3,
      "sourceWidth": 68.5,
      "targetWidth": 69,
      "y0": 550.25,
      "y1": 457.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 0.1,
      "sourceWidth": 2.5,
      "targetWidth": 2,
      "y0": 585.75,
      "y1": 654.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 3.7,
      "sourceWidth": 78,
      "targetWidth": 78,
      "y0": 804.0,
      "y1": 807.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "sga",
      "value": 3.3,
      "sourceWidth": 69,
      "targetWidth": 69,
      "y0": 877.5,
      "y1": 982.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "amortization",
      "value": 1.2,
      "sourceWidth": 24,
      "targetWidth": 24,
      "y0": 924.0,
      "y1": 1139.0,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "other",
      "value": 1.1,
      "sourceWidth": 22,
      "targetWidth": 23,
      "y0": 947.0,
      "y1": 1283.5,
      "sourceOrder": 3,
      "targetOrder": 0,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "scale": 20.9,
    "nodes": {
      "primary_care": {
        "x": 466,
        "y": 445,
        "width": 73,
        "height": 146
      },
      "specialty_care": {
        "x": 466,
        "y": 751,
        "width": 73,
        "height": 71
      },
      "oncology": {
        "x": 466,
        "y": 981,
        "width": 73,
        "height": 91
      },
      "hospital_biosimilars": {
        "x": 466,
        "y": 1231,
        "width": 73,
        "height": 35
      },
      "biopharma": {
        "x": 840,
        "y": 611,
        "width": 73,
        "height": 342
      },
      "other_revenue": {
        "x": 840,
        "y": 1230,
        "width": 73,
        "height": 6
      },
      "revenue": {
        "x": 1213,
        "y": 687,
        "width": 73,
        "height": 348
      },
      "gross_profit": {
        "x": 1587,
        "y": 599,
        "width": 73,
        "height": 264
      },
      "cost_of_sales": {
        "x": 1590,
        "y": 1132,
        "width": 73,
        "height": 85
      },
      "operating_profit": {
        "x": 1961,
        "y": 516,
        "width": 73,
        "height": 71
      },
      "operating_expenses": {
        "x": 1961,
        "y": 765,
        "width": 73,
        "height": 193
      },
      "net_profit": {
        "x": 2334,
        "y": 423,
        "width": 73,
        "height": 69
      },
      "tax": {
        "x": 2334,
        "y": 653,
        "width": 73,
        "height": 2
      },
      "rnd": {
        "x": 2334,
        "y": 768,
        "width": 73,
        "height": 78
      },
      "sga": {
        "x": 2334,
        "y": 948,
        "width": 73,
        "height": 69
      },
      "amortization": {
        "x": 2334,
        "y": 1127,
        "width": 73,
        "height": 24
      },
      "other": {
        "x": 2334,
        "y": 1272,
        "width": 73,
        "height": 23
      }
    },
    "labels": {
      "primary_care": {
        "blocks": [
          {
            "x": 317,
            "top": 470,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "name",
            "lines": [
              {
                "text": "Primary",
                "size": 40,
                "weight": 800
              },
              {
                "text": "Care",
                "size": 40,
                "weight": 800
              }
            ]
          },
          {
            "x": 500,
            "top": 362,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 35,
                "weight": 400
              }
            ]
          },
          {
            "x": 500,
            "top": 404,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "(9%) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "specialty_care": {
        "blocks": [
          {
            "x": 315,
            "top": 738,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "name",
            "lines": [
              {
                "text": "Specialty",
                "size": 40,
                "weight": 800
              },
              {
                "text": "Care",
                "size": 40,
                "weight": 800
              }
            ]
          },
          {
            "x": 500,
            "top": 668,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 35,
                "weight": 400
              }
            ]
          },
          {
            "x": 500,
            "top": 710,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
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
      "oncology": {
        "blocks": [
          {
            "x": 314,
            "top": 1000,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "name",
            "lines": [
              {
                "text": "Oncology",
                "size": 40,
                "weight": 800
              }
            ]
          },
          {
            "x": 500,
            "top": 898,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 35,
                "weight": 400
              }
            ]
          },
          {
            "x": 500,
            "top": 940,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "+10% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "hospital_biosimilars": {
        "blocks": [
          {
            "x": 314,
            "top": 1200,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "name",
            "lines": [
              {
                "text": "Hospital",
                "size": 40,
                "weight": 800
              },
              {
                "text": "& Biosimilars",
                "size": 40,
                "weight": 800
              }
            ]
          },
          {
            "x": 498,
            "top": 1149,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 35,
                "weight": 400
              }
            ]
          },
          {
            "x": 498,
            "top": 1190,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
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
      "biopharma": {
        "blocks": [
          {
            "x": 873,
            "top": 460,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "name",
            "lines": [
              {
                "text": "Biopharma",
                "size": 40,
                "weight": 800
              }
            ]
          },
          {
            "x": 873,
            "top": 514,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 40,
                "weight": 400
              }
            ]
          },
          {
            "x": 873,
            "top": 568,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "+0% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "other_revenue": {
        "blocks": [
          {
            "x": 873,
            "top": 1078,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "name",
            "lines": [
              {
                "text": "Other",
                "size": 40,
                "weight": 800
              }
            ]
          },
          {
            "x": 873,
            "top": 1133,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 40,
                "weight": 400
              }
            ]
          },
          {
            "x": 873,
            "top": 1188,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "(13%) Y/Y",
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
            "x": 1250,
            "top": 538,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "name",
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800
              }
            ]
          },
          {
            "x": 1250,
            "top": 592,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 40,
                "weight": 400
              }
            ]
          },
          {
            "x": 1250,
            "top": 646,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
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
      "gross_profit": {
        "blocks": [
          {
            "x": 1624,
            "top": 413,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "name",
            "lines": [
              {
                "text": "Gross profit",
                "size": 40,
                "weight": 800
              }
            ]
          },
          {
            "x": 1624,
            "top": 468,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 40,
                "weight": 400
              }
            ]
          },
          {
            "x": 1624,
            "top": 522,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "76% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 1624,
            "top": 558,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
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
      "cost_of_sales": {
        "blocks": [
          {
            "x": 1624,
            "top": 1234,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "name",
            "lines": [
              {
                "text": "Cost",
                "size": 35,
                "weight": 800
              },
              {
                "text": "of sales",
                "size": 35,
                "weight": 800
              }
            ]
          },
          {
            "x": 1624,
            "top": 1330,
            "anchor": "middle",
            "lineGap": 7,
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
      "operating_profit": {
        "blocks": [
          {
            "x": 1998,
            "top": 331,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "name",
            "lines": [
              {
                "text": "Operating profit",
                "size": 40,
                "weight": 800
              }
            ]
          },
          {
            "x": 1998,
            "top": 384,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 40,
                "weight": 400
              }
            ]
          },
          {
            "x": 1998,
            "top": 438,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "20% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 1998,
            "top": 473,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "+0pp Y/Y",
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
            "x": 1998,
            "top": 975,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "name",
            "lines": [
              {
                "text": "Operating",
                "size": 35,
                "weight": 800
              },
              {
                "text": "expenses",
                "size": 35,
                "weight": 800
              }
            ]
          },
          {
            "x": 1998,
            "top": 1070,
            "anchor": "middle",
            "lineGap": 7,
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
      "net_profit": {
        "blocks": [
          {
            "x": 2521,
            "top": 379,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "name",
            "lines": [
              {
                "text": "Net profit",
                "size": 40,
                "weight": 800
              }
            ]
          },
          {
            "x": 2521,
            "top": 433,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 40,
                "weight": 400
              }
            ]
          },
          {
            "x": 2521,
            "top": 488,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "20% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2521,
            "top": 527,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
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
      "tax": {
        "blocks": [
          {
            "x": 2521,
            "top": 622,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "name",
            "lines": [
              {
                "text": "Tax",
                "size": 31,
                "weight": 800
              }
            ]
          },
          {
            "x": 2521,
            "top": 661,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 29,
                "weight": 400
              }
            ]
          }
        ]
      },
      "rnd": {
        "blocks": [
          {
            "x": 2531,
            "top": 752,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "name",
            "lines": [
              {
                "text": "R&D",
                "size": 31,
                "weight": 800
              }
            ]
          },
          {
            "x": 2531,
            "top": 793,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 29,
                "weight": 400
              }
            ]
          },
          {
            "x": 2531,
            "top": 838,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "22% of revenue",
                "size": 26,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2531,
            "top": 877,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "(1pp) Y/Y",
                "size": 26,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "sga": {
        "blocks": [
          {
            "x": 2531,
            "top": 913,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "name",
            "lines": [
              {
                "text": "SG&A",
                "size": 31,
                "weight": 800
              }
            ]
          },
          {
            "x": 2531,
            "top": 955,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 29,
                "weight": 400
              }
            ]
          },
          {
            "x": 2531,
            "top": 1000,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "20% of revenue",
                "size": 26,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2531,
            "top": 1039,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "+1pp Y/Y",
                "size": 26,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "amortization": {
        "blocks": [
          {
            "x": 2531,
            "top": 1079,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "name",
            "lines": [
              {
                "text": "Amortization",
                "size": 31,
                "weight": 800
              }
            ]
          },
          {
            "x": 2531,
            "top": 1121,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 29,
                "weight": 400
              }
            ]
          },
          {
            "x": 2531,
            "top": 1166,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "7% of revenue",
                "size": 26,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2531,
            "top": 1205,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "(1pp) Y/Y",
                "size": 26,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "other": {
        "blocks": [
          {
            "x": 2531,
            "top": 1240,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "name",
            "lines": [
              {
                "text": "Other",
                "size": 31,
                "weight": 800
              }
            ]
          },
          {
            "x": 2531,
            "top": 1282,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 29,
                "weight": 400
              }
            ]
          },
          {
            "x": 2531,
            "top": 1327,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "7% of revenue",
                "size": 26,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2531,
            "top": 1366,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "+2pp Y/Y",
                "size": 26,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      }
    }
  },
  "i18n": {
    "zh": {
      "name": "辉瑞 · 2026 财年第三季度",
      "meta": {
        "title": "辉瑞 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月 27 日",
        "titleSize": 116,
        "titleTextLength": 1850
      },
      "nodes": {
        "primary_care": {
          "label": [
            "初级",
            "保健"
          ],
          "notes": [
            "同比 (9%)"
          ]
        },
        "specialty_care": {
          "label": [
            "专科",
            "保健"
          ],
          "notes": [
            "同比 +7%"
          ]
        },
        "oncology": {
          "label": "肿瘤业务",
          "notes": [
            "同比 +10%"
          ]
        },
        "hospital_biosimilars": {
          "label": [
            "医院及",
            "生物类似药"
          ],
          "notes": [
            "同比 +2%"
          ]
        },
        "biopharma": {
          "label": "生物制药",
          "notes": [
            "同比 +0%"
          ]
        },
        "other_revenue": {
          "label": "其他",
          "notes": [
            "同比 (13%)"
          ]
        },
        "revenue": {
          "label": "营收",
          "notes": [
            "同比 (0%)"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 76%",
            "同比 +1 个百分点"
          ]
        },
        "cost_of_sales": {
          "label": [
            "销售",
            "成本"
          ],
          "notes": []
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 20%",
            "同比 +0 个百分点"
          ]
        },
        "operating_expenses": {
          "label": [
            "营业",
            "费用"
          ],
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 20%",
            "同比 (2 个百分点)"
          ]
        },
        "tax": {
          "label": "所得税",
          "notes": []
        },
        "rnd": {
          "label": "研发",
          "notes": [
            "占收入 22%",
            "同比 (1 个百分点)"
          ]
        },
        "sga": {
          "label": "销售及行政费用",
          "notes": [
            "占收入 20%",
            "同比 +1 个百分点"
          ]
        },
        "amortization": {
          "label": "摊销",
          "notes": [
            "占收入 7%",
            "同比 (1 个百分点)"
          ]
        },
        "other": {
          "label": "其他",
          "notes": [
            "占收入 7%",
            "同比 +2 个百分点"
          ]
        }
      },
      "layout": {
        "labels": {
          "primary_care": {
            "blocks": [
              {
                "x": 317,
                "top": 470,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "初级",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "保健",
                    "size": 40,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 500,
                "top": 362,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 35,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 500,
                "top": 404,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 (9%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "specialty_care": {
            "blocks": [
              {
                "x": 315,
                "top": 738,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "专科",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "保健",
                    "size": 40,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 500,
                "top": 668,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 35,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 500,
                "top": 710,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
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
          "oncology": {
            "blocks": [
              {
                "x": 314,
                "top": 1000,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "肿瘤业务",
                    "size": 40,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 500,
                "top": 898,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 35,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 500,
                "top": 940,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +10%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "hospital_biosimilars": {
            "blocks": [
              {
                "x": 314,
                "top": 1200,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "医院及",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "生物类似药",
                    "size": 40,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 498,
                "top": 1149,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 35,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 498,
                "top": 1190,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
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
          "biopharma": {
            "blocks": [
              {
                "x": 873,
                "top": 460,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "生物制药",
                    "size": 40,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 873,
                "top": 514,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 873,
                "top": 568,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +0%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "other_revenue": {
            "blocks": [
              {
                "x": 873,
                "top": 1078,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "其他",
                    "size": 40,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 873,
                "top": 1133,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 873,
                "top": 1188,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 (13%)",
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
                "x": 1250,
                "top": 538,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "营收",
                    "size": 40,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 1250,
                "top": 592,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 1250,
                "top": 646,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 (0%)",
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
                "x": 1624,
                "top": 413,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 40,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 1624,
                "top": 468,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 1624,
                "top": 522,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "利润率 76%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 1624,
                "top": 558,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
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
          "cost_of_sales": {
            "blocks": [
              {
                "x": 1624,
                "top": 1234,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "销售",
                    "size": 35,
                    "weight": 800
                  },
                  {
                    "text": "成本",
                    "size": 35,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 1624,
                "top": 1330,
                "anchor": "middle",
                "lineGap": 7,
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
          "operating_profit": {
            "blocks": [
              {
                "x": 1998,
                "top": 331,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 40,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 1998,
                "top": 384,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 1998,
                "top": 438,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "利润率 20%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 1998,
                "top": 473,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +0 个百分点",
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
                "x": 1998,
                "top": 975,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "营业",
                    "size": 35,
                    "weight": 800
                  },
                  {
                    "text": "费用",
                    "size": 35,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 1998,
                "top": 1070,
                "anchor": "middle",
                "lineGap": 7,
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
          "net_profit": {
            "blocks": [
              {
                "x": 2521,
                "top": 379,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "净利润",
                    "size": 40,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2521,
                "top": 433,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2521,
                "top": 488,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "利润率 20%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2521,
                "top": 527,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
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
          "tax": {
            "blocks": [
              {
                "x": 2521,
                "top": 622,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "所得税",
                    "size": 30,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2521,
                "top": 661,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 29,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "rnd": {
            "blocks": [
              {
                "x": 2531,
                "top": 752,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "研发",
                    "size": 30,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2531,
                "top": 793,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 29,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2531,
                "top": 838,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 22%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2531,
                "top": 877,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "sga": {
            "blocks": [
              {
                "x": 2531,
                "top": 913,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "销售及行政费用",
                    "size": 30,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2531,
                "top": 955,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 29,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2531,
                "top": 1000,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 20%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2531,
                "top": 1039,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +1 个百分点",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "amortization": {
            "blocks": [
              {
                "x": 2531,
                "top": 1079,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "摊销",
                    "size": 30,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2531,
                "top": 1121,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 29,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2531,
                "top": 1166,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 7%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2531,
                "top": 1205,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "other": {
            "blocks": [
              {
                "x": 2531,
                "top": 1240,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "其他",
                    "size": 30,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2531,
                "top": 1282,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 29,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2531,
                "top": 1327,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 7%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2531,
                "top": 1366,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +2 个百分点",
                    "size": 26,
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
  },
  "annotationsSvg": "<rect data-annotation-clearance=\"company-wordmark\" x=\"984\" y=\"217\" width=\"98\" height=\"19\" fill=\"transparent\"/><rect data-annotation-clearance=\"company-wordmark\" x=\"978\" y=\"236\" width=\"148\" height=\"20\" fill=\"transparent\"/><rect data-annotation-clearance=\"company-wordmark\" x=\"977\" y=\"256\" width=\"375\" height=\"20\" fill=\"transparent\"/><rect data-annotation-clearance=\"company-wordmark\" x=\"962\" y=\"276\" width=\"398\" height=\"20\" fill=\"transparent\"/><rect data-annotation-clearance=\"company-wordmark\" x=\"948\" y=\"296\" width=\"411\" height=\"20\" fill=\"transparent\"/><rect data-annotation-clearance=\"company-wordmark\" x=\"942\" y=\"316\" width=\"607\" height=\"20\" fill=\"transparent\"/><rect data-annotation-clearance=\"company-wordmark\" x=\"937\" y=\"336\" width=\"613\" height=\"20\" fill=\"transparent\"/><rect data-annotation-clearance=\"company-wordmark\" x=\"937\" y=\"356\" width=\"575\" height=\"20\" fill=\"transparent\"/><rect data-annotation-clearance=\"company-wordmark\" x=\"941\" y=\"376\" width=\"564\" height=\"20\" fill=\"transparent\"/><rect data-annotation-clearance=\"company-wordmark\" x=\"961\" y=\"396\" width=\"539\" height=\"20\" fill=\"transparent\"/><rect data-annotation-clearance=\"company-wordmark\" x=\"997\" y=\"416\" width=\"282\" height=\"20\" fill=\"transparent\"/><rect data-annotation-clearance=\"company-wordmark\" x=\"1061\" y=\"436\" width=\"213\" height=\"20\" fill=\"transparent\"/><rect data-annotation-clearance=\"company-wordmark\" x=\"1241\" y=\"456\" width=\"28\" height=\"12\" fill=\"transparent\"/>"
};
window.DATASETS = window.DATASETS || [];
window.DATASETS.push(d);
}
