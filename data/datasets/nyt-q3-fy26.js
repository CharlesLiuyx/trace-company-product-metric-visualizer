/* The NYT Q3 FY26. Financial values and ribbon interfaces follow the Source. */
{
  const d = {
  "key": "nyt-q3-fy26",
  "name": "The NYT · Q3 FY26",
  "company": "The New York Times Company",
  "meta": {
    "company": "The New York Times Company",
    "title": "The NYT Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/nyt-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333,
    "titleY": 200,
    "titleSize": 127,
    "titleWeight": 800,
    "titleTextLength": 2241,
    "hidePeriodStamp": true
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "interfaceAudit": {
      "mode": "error"
    },
    "titleColor": "#155077",
    "subtitleColor": "#666666",
    "noteColor": "#666666",
    "nodeRadius": 0,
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
      "source": "#787878",
      "hub": "#787878",
      "profit": "#8ec88e",
      "cost": "#de7878"
    },
    "linkOpacity": 1,
    "type": {
      "name": 40,
      "value": 39,
      "note": 28,
      "lineGap": 13
    },
    "nodeWidth": 72,
    "allowRasterAnnotations": true
  },
  "nodes": [
    {
      "id": "digital",
      "col": 0,
      "order": 0,
      "type": "source",
      "label": "Digital",
      "value": 421,
      "notes": [
        "+15% Y/Y"
      ],
      "color": "#000000",
      "labelColor": "#000000",
      "linkTint": "#858585",
      "valueText": "$421M"
    },
    {
      "id": "print",
      "col": 0,
      "order": 1,
      "type": "source",
      "label": "Print",
      "value": 126,
      "notes": [
        "(1%) Y/Y"
      ],
      "color": "#000000",
      "labelColor": "#000000",
      "linkTint": "#858585",
      "valueText": "$126M"
    },
    {
      "id": "subscription",
      "col": 1,
      "order": 0,
      "type": "hub",
      "label": "Subscription",
      "value": 548,
      "notes": [
        "+11% Y/Y"
      ],
      "color": "#000000",
      "labelColor": "#000000",
      "linkTint": "#858585",
      "valueText": "$548M"
    },
    {
      "id": "advertising",
      "col": 1,
      "order": 1,
      "type": "source",
      "label": "Advertising",
      "value": 143,
      "notes": [
        "+8% Y/Y"
      ],
      "color": "#000000",
      "labelColor": "#000000",
      "linkTint": "#858585",
      "valueText": "$143M"
    },
    {
      "id": "other_revenue",
      "col": 1,
      "order": 2,
      "type": "source",
      "label": "Other",
      "value": 78,
      "notes": [
        "+6% Y/Y"
      ],
      "color": "#000000",
      "labelColor": "#000000",
      "linkTint": "#858585",
      "valueText": "$78M"
    },
    {
      "id": "revenue",
      "col": 2,
      "order": 0,
      "type": "hub",
      "label": "Revenue",
      "value": 769,
      "notes": [
        "+10% Y/Y"
      ],
      "color": "#000000",
      "labelColor": "#000000",
      "valueText": "$769M"
    },
    {
      "id": "gross_profit",
      "col": 3,
      "order": 0,
      "type": "profit",
      "label": "Gross profit",
      "value": 395,
      "notes": [
        "51% margin",
        "+1pp Y/Y"
      ],
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "linkTint": "#99cd99",
      "valueText": "$395M"
    },
    {
      "id": "cost_of_revenue",
      "col": 3,
      "order": 1,
      "type": "cost",
      "label": [
        "Cost of",
        "revenue"
      ],
      "value": 373,
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585",
      "valueText": "($373M)"
    },
    {
      "id": "operating_profit",
      "col": 4,
      "order": 0,
      "type": "profit",
      "label": "Operating profit",
      "value": 122,
      "notes": [
        "16% margin",
        "+1pp Y/Y"
      ],
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "linkTint": "#99cd99",
      "valueText": "$122M"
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
      "value": 273,
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585",
      "valueText": "($273M)"
    },
    {
      "id": "interest",
      "col": 5,
      "order": 0,
      "type": "profit",
      "label": "Interest",
      "value": 12,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "linkTint": "#99cd99",
      "valueText": "$12M"
    },
    {
      "id": "net_profit",
      "col": 6,
      "order": 0,
      "type": "profit",
      "label": "Net profit",
      "value": 97,
      "notes": [
        "13% margin",
        "+1pp Y/Y"
      ],
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "linkTint": "#99cd99",
      "valueText": "$97M"
    },
    {
      "id": "tax_other",
      "col": 6,
      "order": 1,
      "type": "cost",
      "label": "Tax & other",
      "value": 36,
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585",
      "valueText": "($36M)"
    },
    {
      "id": "sm",
      "col": 6,
      "order": 3,
      "type": "cost",
      "label": "S&M",
      "value": 90,
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585",
      "notes": [
        "12% of revenue",
        "+0pp Y/Y"
      ],
      "valueText": "($90M)"
    },
    {
      "id": "ga",
      "col": 6,
      "order": 2,
      "type": "cost",
      "label": "G&A",
      "value": 86,
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585",
      "notes": [
        "11% of revenue",
        "+0pp Y/Y"
      ],
      "valueText": "($86M)"
    },
    {
      "id": "product",
      "col": 6,
      "order": 4,
      "type": "cost",
      "label": "Product",
      "value": 72,
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585",
      "notes": [
        "9% of revenue",
        "(0pp) Y/Y"
      ],
      "valueText": "($72M)"
    },
    {
      "id": "da",
      "col": 6,
      "order": 5,
      "type": "cost",
      "label": "D&A",
      "value": 21,
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585",
      "notes": [
        "3% of revenue",
        "(0pp) Y/Y"
      ],
      "valueText": "($21M)"
    },
    {
      "id": "other_expense",
      "col": 6,
      "order": 6,
      "type": "cost",
      "label": "Other",
      "value": 4,
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585",
      "notes": [
        "0% of revenue"
      ],
      "valueText": "($4M)"
    }
  ],
  "links": [
    {
      "source": "digital",
      "target": "subscription",
      "value": 421,
      "sourceWidth": 212,
      "targetWidth": 211.5,
      "y0": 526.5,
      "y1": 628.75,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "print",
      "target": "subscription",
      "value": 126,
      "sourceWidth": 64,
      "targetWidth": 63.5,
      "y0": 855,
      "y1": 766.25,
      "sourceOrder": 0,
      "targetOrder": 1
    },
    {
      "source": "subscription",
      "target": "revenue",
      "value": 548,
      "sourceWidth": 275,
      "targetWidth": 276,
      "y0": 660.5,
      "y1": 799,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "advertising",
      "target": "revenue",
      "value": 143,
      "sourceWidth": 72,
      "targetWidth": 72,
      "y0": 967,
      "y1": 973,
      "sourceOrder": 0,
      "targetOrder": 1
    },
    {
      "source": "other_revenue",
      "target": "revenue",
      "value": 78,
      "sourceWidth": 40,
      "targetWidth": 39,
      "y0": 1126,
      "y1": 1028.5,
      "sourceOrder": 0,
      "targetOrder": 2
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 395,
      "sourceWidth": 199.5,
      "targetWidth": 199,
      "y0": 760.75,
      "y1": 655.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 373,
      "sourceWidth": 187.5,
      "targetWidth": 188,
      "y0": 954.25,
      "y1": 1048.5,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 122,
      "sourceWidth": 61.299999999999955,
      "targetWidth": 62,
      "y0": 586.65,
      "y1": 503,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 273,
      "sourceWidth": 137.70000000000005,
      "targetWidth": 138,
      "y0": 686.15,
      "y1": 774,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 86,
      "sourceWidth": 44,
      "targetWidth": 43.69999999999999,
      "y0": 494,
      "y1": 375.85,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "interest",
      "target": "net_profit",
      "value": 12,
      "sourceWidth": 5,
      "targetWidth": 5.300000000000011,
      "y0": 460,
      "y1": 400.35,
      "sourceOrder": 0,
      "targetOrder": 1
    },
    {
      "source": "operating_profit",
      "target": "tax_other",
      "value": 36,
      "sourceWidth": 18,
      "targetWidth": 19,
      "y0": 525,
      "y1": 622.5,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 90,
      "sourceWidth": 45.5,
      "targetWidth": 45,
      "y0": 727.75,
      "y1": 749.5,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 86,
      "sourceWidth": 43.200000000000045,
      "targetWidth": 43,
      "y0": 772.1,
      "y1": 886.5,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "product",
      "value": 72,
      "sourceWidth": 36.69999999999993,
      "targetWidth": 36,
      "y0": 812.05,
      "y1": 1034,
      "sourceOrder": 2,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "da",
      "value": 21,
      "sourceWidth": 10.200000000000045,
      "targetWidth": 11,
      "y0": 835.5,
      "y1": 1179.5,
      "sourceOrder": 3,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "other_expense",
      "value": 4,
      "sourceWidth": 2.3999999999999773,
      "targetWidth": 2.5,
      "y0": 841.8,
      "y1": 1312.25,
      "sourceOrder": 4,
      "targetOrder": 0
    }
  ],
  "layout": {
    "scale": 0.5032509752925878,
    "nodes": {
      "digital": {
        "x": 363,
        "y": 420.5,
        "width": 72,
        "height": 212
      },
      "print": {
        "x": 363,
        "y": 823,
        "width": 72,
        "height": 64
      },
      "subscription": {
        "x": 737,
        "y": 523,
        "width": 72,
        "height": 275
      },
      "advertising": {
        "x": 737,
        "y": 931,
        "width": 72,
        "height": 72
      },
      "other_revenue": {
        "x": 737,
        "y": 1106,
        "width": 72,
        "height": 40
      },
      "revenue": {
        "x": 1111,
        "y": 661,
        "width": 72,
        "height": 387
      },
      "gross_profit": {
        "x": 1482,
        "y": 556,
        "width": 72,
        "height": 199
      },
      "cost_of_revenue": {
        "x": 1485,
        "y": 954.5,
        "width": 72,
        "height": 188
      },
      "operating_profit": {
        "x": 1858,
        "y": 472,
        "width": 72,
        "height": 62
      },
      "operating_expenses": {
        "x": 1858,
        "y": 705,
        "width": 72,
        "height": 138
      },
      "interest": {
        "x": 2126,
        "y": 457.5,
        "width": 72,
        "height": 5
      },
      "net_profit": {
        "x": 2231,
        "y": 354,
        "width": 73,
        "height": 49
      },
      "tax_other": {
        "x": 2231,
        "y": 613,
        "width": 73,
        "height": 19
      },
      "sm": {
        "x": 2231,
        "y": 727,
        "width": 73,
        "height": 45
      },
      "ga": {
        "x": 2231,
        "y": 865,
        "width": 73,
        "height": 43
      },
      "product": {
        "x": 2231,
        "y": 1016,
        "width": 73,
        "height": 36
      },
      "da": {
        "x": 2231,
        "y": 1174,
        "width": 73,
        "height": 11
      },
      "other_expense": {
        "x": 2231,
        "y": 1311,
        "width": 73,
        "height": 2.5
      }
    },
    "labels": {
      "digital": {
        "blocks": [
          {
            "x": 402,
            "top": 324,
            "anchor": "middle",
            "lineGap": 14,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+15% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 270,
            "top": 500.5,
            "anchor": "middle",
            "lineGap": 13,
            "lines": [
              {
                "text": "Digital",
                "size": 40,
                "weight": 800
              }
            ],
            "semanticRole": "source-offset-side-label"
          }
        ]
      },
      "print": {
        "blocks": [
          {
            "x": 397,
            "top": 723,
            "anchor": "middle",
            "lineGap": 17,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "(1%) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 270,
            "top": 832.5,
            "anchor": "middle",
            "lineGap": 13,
            "lines": [
              {
                "text": "Print",
                "size": 40,
                "weight": 800
              }
            ]
          }
        ]
      },
      "subscription": {
        "blocks": [
          {
            "x": 775,
            "top": 372,
            "anchor": "middle",
            "lineGap": 13.5,
            "lines": [
              {
                "text": "Subscription",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+11% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "advertising": {
        "blocks": [
          {
            "x": 772,
            "top": 839,
            "anchor": "middle",
            "lineGap": 14,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+8% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 570,
            "top": 942.5,
            "anchor": "middle",
            "lineGap": 13,
            "lines": [
              {
                "text": "Advertising",
                "size": 40,
                "weight": 800
              }
            ]
          }
        ]
      },
      "other_revenue": {
        "blocks": [
          {
            "x": 775,
            "top": 1006,
            "anchor": "middle",
            "lineGap": 15,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+6% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 610,
            "top": 1104,
            "anchor": "middle",
            "lineGap": 13,
            "lines": [
              {
                "text": "Other",
                "size": 40,
                "weight": 800
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 1143,
            "top": 513,
            "anchor": "middle",
            "lineGap": 13.5,
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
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
      "gross_profit": {
        "blocks": [
          {
            "x": 1515,
            "top": 370,
            "anchor": "middle",
            "lineGap": 12.8,
            "lines": [
              {
                "text": "Gross profit",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "51% margin",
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
            "x": 1516,
            "top": 1161,
            "anchor": "middle",
            "lineGap": 13,
            "lines": [
              {
                "text": "Cost of",
                "size": 34,
                "weight": 800
              },
              {
                "text": "revenue",
                "size": 34,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 34,
                "weight": 400
              }
            ]
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1890,
            "top": 287,
            "anchor": "middle",
            "lineGap": 12.7,
            "lines": [
              {
                "text": "Operating profit",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "16% margin",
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
      "operating_expenses": {
        "blocks": [
          {
            "x": 1890,
            "top": 857,
            "anchor": "middle",
            "lineGap": 13,
            "lines": [
              {
                "text": "Operating",
                "size": 40,
                "weight": 800
              },
              {
                "text": "expenses",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 40,
                "weight": 400
              }
            ]
          }
        ]
      },
      "interest": {
        "blocks": [
          {
            "x": 2163,
            "top": 481,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Interest",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              }
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2425,
            "top": 336,
            "anchor": "middle",
            "lineGap": 12.5,
            "lines": [
              {
                "text": "Net profit",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "13% margin",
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
      "tax_other": {
        "blocks": [
          {
            "x": 2425,
            "top": 586,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "Tax & other",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              }
            ]
          }
        ]
      },
      "sm": {
        "blocks": [
          {
            "x": 2405,
            "top": 716,
            "anchor": "end",
            "lineGap": 13,
            "lines": [
              {
                "text": "S&M",
                "size": 31,
                "weight": 800
              }
            ]
          },
          {
            "x": 2415,
            "top": 716,
            "anchor": "start",
            "lineGap": 13,
            "lines": [
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              }
            ]
          },
          {
            "x": 2424.5,
            "top": 759,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "12% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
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
      "ga": {
        "blocks": [
          {
            "x": 2405,
            "top": 863,
            "anchor": "end",
            "lineGap": 13,
            "lines": [
              {
                "text": "G&A",
                "size": 31,
                "weight": 800
              }
            ]
          },
          {
            "x": 2415,
            "top": 863,
            "anchor": "start",
            "lineGap": 13,
            "lines": [
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              }
            ]
          },
          {
            "x": 2424.5,
            "top": 906,
            "anchor": "middle",
            "lineGap": 13,
            "lines": [
              {
                "text": "11% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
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
      "product": {
        "blocks": [
          {
            "x": 2430,
            "top": 1009,
            "anchor": "end",
            "lineGap": 13,
            "lines": [
              {
                "text": "Product",
                "size": 31,
                "weight": 800
              }
            ]
          },
          {
            "x": 2442,
            "top": 1009,
            "anchor": "start",
            "lineGap": 13,
            "lines": [
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              }
            ]
          },
          {
            "x": 2424.5,
            "top": 1052,
            "anchor": "middle",
            "lineGap": 13,
            "lines": [
              {
                "text": "9% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(0pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "da": {
        "blocks": [
          {
            "x": 2403,
            "top": 1156,
            "anchor": "end",
            "lineGap": 13,
            "lines": [
              {
                "text": "D&A",
                "size": 31,
                "weight": 800
              }
            ]
          },
          {
            "x": 2414,
            "top": 1156,
            "anchor": "start",
            "lineGap": 13,
            "lines": [
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              }
            ]
          },
          {
            "x": 2423,
            "top": 1199,
            "anchor": "middle",
            "lineGap": 13,
            "lines": [
              {
                "text": "3% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(0pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "other_expense": {
        "blocks": [
          {
            "x": 2403,
            "top": 1293,
            "anchor": "end",
            "lineGap": 13,
            "lines": [
              {
                "text": "Other",
                "size": 31,
                "weight": 800
              }
            ]
          },
          {
            "x": 2414,
            "top": 1293,
            "anchor": "start",
            "lineGap": 13,
            "lines": [
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              }
            ]
          },
          {
            "x": 2424.5,
            "top": 1336,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "0% of revenue",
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
  "annotationsSvg": "<g><g>\n      <rect x=\"19\" y=\"1160\" width=\"380\" height=\"165\" rx=\"30\" fill=\"#000000\"/>\n      <text x=\"209\" y=\"1215\" text-anchor=\"middle\" font-size=\"30.5\" font-weight=\"700\" fill=\"#ffffff\">Digital subscribers</text>\n      <text data-operating-metric=\"digital-subscribers\" x=\"209\" y=\"1257\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">13.2M</text>\n      <text x=\"209\" y=\"1295\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\">+13% Y/Y</text>\n    </g><g>\n      <rect x=\"410\" y=\"1160\" width=\"306\" height=\"165\" rx=\"30\" fill=\"#000000\"/>\n      <text x=\"563\" y=\"1215\" text-anchor=\"middle\" font-size=\"30.5\" font-weight=\"700\" fill=\"#ffffff\">Digital ARPU</text>\n      <text data-operating-metric=\"digital-arpu\" x=\"563\" y=\"1257\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">$9.93</text>\n      <text x=\"563\" y=\"1295\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\">+1% Y/Y</text>\n    </g><text x=\"67\" y=\"1359\" font-size=\"25.5\" font-weight=\"400\" fill=\"#666666\">ARPU = Average Revenue Per User</text></g>",
  "rasterAnnotations": [
    {
      "key": "company-wordmark-q3-fy26",
      "href": "data/assets/raster-annotations/nyt/company-wordmark-q3-fy26.png",
      "x": 961,
      "y": 240,
      "width": 362,
      "height": 256,
      "clearance": true
    },
    {
      "key": "business-digital-device-q3-fy26",
      "href": "data/assets/raster-annotations/nyt/business-digital-device-q3-fy26.png",
      "x": 15,
      "y": 472,
      "width": 172,
      "height": 106,
      "pairedNode": "digital",
      "pairedSide": "left",
      "pairedTarget": "label"
    },
    {
      "key": "business-print-newspapers-q3-fy26",
      "href": "data/assets/raster-annotations/nyt/business-print-newspapers-q3-fy26.png",
      "x": 12,
      "y": 795,
      "width": 170,
      "height": 130,
      "pairedNode": "print",
      "pairedSide": "left",
      "pairedTarget": "label"
    },
    {
      "key": "business-wirecutter-wordmark-q3-fy26",
      "href": "data/assets/raster-annotations/nyt/business-wirecutter-wordmark-q3-fy26.png",
      "x": 203,
      "y": 1101,
      "width": 312,
      "height": 49,
      "pairedNode": "other_revenue",
      "pairedSide": "left",
      "pairedTarget": "label"
    }
  ],
  "operatingMetrics": [
    {
      "id": "digital-subscribers",
      "value": "13200000",
      "literal": "13.2M",
      "unit": "count",
      "currency": null,
      "comparison": "eq"
    },
    {
      "id": "digital-arpu",
      "value": "0.00993",
      "literal": "$9.93",
      "unit": "K",
      "currency": "USD",
      "comparison": "eq"
    }
  ],
  "i18n": {
    "zh": {
      "name": "The NYT · 2026 财年第三季度",
      "meta": {
        "title": "The NYT 2026 财年第三季度利润表",
        "period": "2026 财年第三季度"
      },
      "nodes": {
        "digital": {
          "label": "数字",
          "notes": [
            "同比 +15%"
          ]
        },
        "print": {
          "label": "印刷",
          "notes": [
            "同比 (1%)"
          ]
        },
        "subscription": {
          "label": "订阅",
          "notes": [
            "同比 +11%"
          ]
        },
        "advertising": {
          "label": "广告",
          "notes": [
            "同比 +8%"
          ]
        },
        "other_revenue": {
          "label": "其他",
          "notes": [
            "同比 +6%"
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
            "利润率 51%",
            "同比 +1 个百分点"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本"
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 16%",
            "同比 +1 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "运营费用"
        },
        "interest": {
          "label": "利息"
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 13%",
            "同比 +1 个百分点"
          ]
        },
        "tax_other": {
          "label": "税费及其他"
        },
        "sm": {
          "label": "销售与市场",
          "notes": [
            "占收入 12%",
            "同比 +0 个百分点"
          ]
        },
        "ga": {
          "label": "管理费用",
          "notes": [
            "占收入 11%",
            "同比 +0 个百分点"
          ]
        },
        "product": {
          "label": "产品",
          "notes": [
            "占收入 9%",
            "同比 (0 个百分点)"
          ]
        },
        "da": {
          "label": "折旧与摊销",
          "notes": [
            "占收入 3%",
            "同比 (0 个百分点)"
          ]
        },
        "other_expense": {
          "label": "其他",
          "notes": [
            "占收入 0%"
          ]
        }
      },
      "layout": {
        "labels": {
          "digital": {
            "blocks": [
              {
                "x": 402,
                "top": 324,
                "anchor": "middle",
                "lineGap": 14,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +15%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 270,
                "top": 500.5,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "数字",
                    "size": 40,
                    "weight": 800
                  }
                ],
                "semanticRole": "source-offset-side-label"
              }
            ]
          },
          "print": {
            "blocks": [
              {
                "x": 397,
                "top": 723,
                "anchor": "middle",
                "lineGap": 17,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 (1%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 270,
                "top": 832.5,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "印刷",
                    "size": 40,
                    "weight": 800
                  }
                ]
              }
            ]
          },
          "subscription": {
            "blocks": [
              {
                "x": 775,
                "top": 372,
                "anchor": "middle",
                "lineGap": 13.5,
                "lines": [
                  {
                    "text": "订阅",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +11%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "advertising": {
            "blocks": [
              {
                "x": 772,
                "top": 839,
                "anchor": "middle",
                "lineGap": 14,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +8%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 570,
                "top": 942.5,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "广告",
                    "size": 40,
                    "weight": 800
                  }
                ]
              }
            ]
          },
          "other_revenue": {
            "blocks": [
              {
                "x": 775,
                "top": 1006,
                "anchor": "middle",
                "lineGap": 15,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +6%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 610,
                "top": 1104,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "其他",
                    "size": 40,
                    "weight": 800
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 1143,
                "top": 513,
                "anchor": "middle",
                "lineGap": 13.5,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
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
          "gross_profit": {
            "blocks": [
              {
                "x": 1515,
                "top": 370,
                "anchor": "middle",
                "lineGap": 12.8,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 51%",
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
                "x": 1516,
                "top": 1161,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "收入",
                    "size": 34,
                    "weight": 800
                  },
                  {
                    "text": "成本",
                    "size": 34,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1890,
                "top": 287,
                "anchor": "middle",
                "lineGap": 12.7,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 16%",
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
          "operating_expenses": {
            "blocks": [
              {
                "x": 1890,
                "top": 857,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "运营",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "费用",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "interest": {
            "blocks": [
              {
                "x": 2163,
                "top": 481,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "利息",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2425,
                "top": 336,
                "anchor": "middle",
                "lineGap": 12.5,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 13%",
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
          "tax_other": {
            "blocks": [
              {
                "x": 2425,
                "top": 586,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "税费及其他",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "sm": {
            "blocks": [
              {
                "x": 2320,
                "top": 716,
                "anchor": "start",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "销售与市场",
                    "size": 31,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2488,
                "top": 716,
                "anchor": "start",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2424.5,
                "top": 759,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "占收入 12%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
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
          "ga": {
            "blocks": [
              {
                "x": 2320,
                "top": 863,
                "anchor": "start",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "管理费用",
                    "size": 31,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2456,
                "top": 863,
                "anchor": "start",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2424.5,
                "top": 906,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "占收入 11%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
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
          "product": {
            "blocks": [
              {
                "x": 2320,
                "top": 1009,
                "anchor": "start",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "产品",
                    "size": 31,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2404,
                "top": 1009,
                "anchor": "start",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2424.5,
                "top": 1052,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "占收入 9%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (0 个百分点)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "da": {
            "blocks": [
              {
                "x": 2320,
                "top": 1156,
                "anchor": "start",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "折旧与摊销",
                    "size": 31,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2488,
                "top": 1156,
                "anchor": "start",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2423,
                "top": 1199,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "占收入 3%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (0 个百分点)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "other_expense": {
            "blocks": [
              {
                "x": 2320,
                "top": 1293,
                "anchor": "start",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "其他",
                    "size": 31,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2404,
                "top": 1293,
                "anchor": "start",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2424.5,
                "top": 1336,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "占收入 0%",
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
      "annotationsSvg": "<g><g>\n      <rect x=\"19\" y=\"1160\" width=\"380\" height=\"165\" rx=\"30\" fill=\"#000000\"/>\n      <text x=\"209\" y=\"1215\" text-anchor=\"middle\" font-size=\"30.5\" font-weight=\"700\" fill=\"#ffffff\">数字订阅用户</text>\n      <text data-operating-metric=\"digital-subscribers\" x=\"209\" y=\"1257\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">13.2M</text>\n      <text x=\"209\" y=\"1295\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\">同比 +13%</text>\n    </g><g>\n      <rect x=\"410\" y=\"1160\" width=\"306\" height=\"165\" rx=\"30\" fill=\"#000000\"/>\n      <text x=\"563\" y=\"1215\" text-anchor=\"middle\" font-size=\"30.5\" font-weight=\"700\" fill=\"#ffffff\">数字 ARPU</text>\n      <text data-operating-metric=\"digital-arpu\" x=\"563\" y=\"1257\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">$9.93</text>\n      <text x=\"563\" y=\"1295\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\">同比 +1%</text>\n    </g><text x=\"67\" y=\"1359\" font-size=\"25.5\" font-weight=\"400\" fill=\"#666666\">ARPU = 每用户平均收入</text></g>"
    }
  }
};
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
}
