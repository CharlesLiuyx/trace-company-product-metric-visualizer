(function () {
  const d = {
  "key": "grab-q3-fy26",
  "name": "Grab · Q3 FY26",
  "company": "Grab",
  "meta": {
    "company": "Grab",
    "title": "Grab Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "",
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/grab-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 199,
    "titleSize": 125,
    "titleWeight": 800,
    "hidePeriodStamp": true
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "titleColor": "#155077",
    "noteColor": "#666666",
    "allowRasterAnnotations": true,
    "interfaceAudit": {
      "mode": "error"
    },
    "linkOpacity": 1
  },
  "nodes": [
    {
      "id": "deliveries",
      "label": "Deliveries",
      "value": 561,
      "valueText": "$561M",
      "type": "source",
      "col": 0,
      "order": 0,
      "color": "#00b14f",
      "labelColor": "#00b14f",
      "notes": [
        "+21% Y/Y",
        "22% adjusted margin",
        "+5pp Y/Y"
      ]
    },
    {
      "id": "mobility",
      "label": "Mobility",
      "value": 349,
      "valueText": "$349M",
      "type": "source",
      "col": 0,
      "order": 1,
      "color": "#00b14f",
      "labelColor": "#00b14f",
      "notes": [
        "+10% Y/Y",
        "59% adjusted margin",
        "+2pp Y/Y"
      ]
    },
    {
      "id": "financial_services",
      "label": "Financial Services",
      "value": 201,
      "valueText": "$201M",
      "type": "source",
      "col": 0,
      "order": 2,
      "color": "#00b14f",
      "labelColor": "#00b14f",
      "notes": [
        "+124% Y/Y",
        "6% adjusted margin",
        "+37pp Y/Y"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 1112,
      "valueText": "$1,112M",
      "type": "hub",
      "col": 1,
      "order": 3,
      "color": "#00b14f",
      "labelColor": "#00b14f",
      "notes": [
        "+27% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 517,
      "valueText": "$517M",
      "type": "profit",
      "col": 2,
      "order": 4,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "46% margin",
        "+3pp Y/Y"
      ]
    },
    {
      "id": "cost_of_revenue",
      "label": [
        "Cost of",
        "revenue"
      ],
      "value": 595,
      "valueText": "($595M)",
      "type": "cost",
      "col": 2,
      "order": 5,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 108,
      "valueText": "$108M",
      "type": "profit",
      "col": 3,
      "order": 6,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "10% margin",
        "+7pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": [
        "Operating",
        "expenses"
      ],
      "value": 409,
      "valueText": "($409M)",
      "type": "cost",
      "col": 3,
      "order": 7,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 18,
      "valueText": "$18M",
      "type": "profit",
      "col": 4,
      "order": 8,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": []
    },
    {
      "id": "other_expense",
      "label": "Other",
      "value": 64,
      "valueText": "($64M)",
      "type": "cost",
      "col": 4,
      "order": 9,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 26,
      "valueText": "($26M)",
      "type": "cost",
      "col": 4,
      "order": 10,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 147,
      "valueText": "($147M)",
      "type": "cost",
      "col": 4,
      "order": 11,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "13% of revenue",
        "(1pp) Y/Y"
      ]
    },
    {
      "id": "sm",
      "label": "S&M",
      "value": 107,
      "valueText": "($107M)",
      "type": "cost",
      "col": 4,
      "order": 12,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "10% of revenue",
        "(1pp) Y/Y"
      ]
    },
    {
      "id": "rnd",
      "label": "R&D",
      "value": 98,
      "valueText": "($98M)",
      "type": "cost",
      "col": 4,
      "order": 13,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "9% of revenue",
        "(3pp) Y/Y"
      ]
    },
    {
      "id": "other_opex",
      "label": "Other",
      "value": 57,
      "valueText": "($57M)",
      "type": "cost",
      "col": 4,
      "order": 14,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "5% of revenue",
        "+1pp Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "deliveries",
      "target": "revenue",
      "value": 561,
      "sourceWidth": 207,
      "targetWidth": 207.5,
      "y0": 533.5,
      "y1": 713.75,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#85d4a9"
    },
    {
      "source": "mobility",
      "target": "revenue",
      "value": 349,
      "sourceWidth": 128,
      "targetWidth": 129.0,
      "y0": 826.0,
      "y1": 882.0,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#85d4a9"
    },
    {
      "source": "financial_services",
      "target": "revenue",
      "value": 201,
      "sourceWidth": 74,
      "targetWidth": 74.5,
      "y0": 1064.0,
      "y1": 983.75,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#85d4a9"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 517,
      "sourceWidth": 191,
      "targetWidth": 191,
      "y0": 705.5,
      "y1": 607.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 595,
      "sourceWidth": 220,
      "targetWidth": 220,
      "y0": 911.0,
      "y1": 1031.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 108,
      "sourceWidth": 40,
      "targetWidth": 40,
      "y0": 532.0,
      "y1": 439.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 409,
      "sourceWidth": 151,
      "targetWidth": 151,
      "y0": 627.5,
      "y1": 715.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 18,
      "sourceWidth": 6.5,
      "targetWidth": 6,
      "y0": 422.25,
      "y1": 295.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_profit",
      "target": "other_expense",
      "value": 64,
      "sourceWidth": 24.0,
      "targetWidth": 24,
      "y0": 437.5,
      "y1": 430.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 26,
      "sourceWidth": 9.5,
      "targetWidth": 9,
      "y0": 454.25,
      "y1": 543.5,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 147,
      "sourceWidth": 54,
      "targetWidth": 54,
      "y0": 667.0,
      "y1": 698.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 107,
      "sourceWidth": 39.5,
      "targetWidth": 40,
      "y0": 713.75,
      "y1": 880.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 98,
      "sourceWidth": 36.5,
      "targetWidth": 37,
      "y0": 751.75,
      "y1": 1047.5,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "other_opex",
      "value": 57,
      "sourceWidth": 21,
      "targetWidth": 21,
      "y0": 780.5,
      "y1": 1223.5,
      "sourceOrder": 3,
      "targetOrder": 0,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "nodes": {
      "deliveries": {
        "x": 430,
        "y": 430,
        "width": 73,
        "height": 207
      },
      "mobility": {
        "x": 430,
        "y": 762,
        "width": 73,
        "height": 128
      },
      "financial_services": {
        "x": 430,
        "y": 1027,
        "width": 73,
        "height": 74
      },
      "revenue": {
        "x": 897,
        "y": 610,
        "width": 73,
        "height": 411
      },
      "gross_profit": {
        "x": 1364,
        "y": 512,
        "width": 73,
        "height": 191
      },
      "cost_of_revenue": {
        "x": 1364,
        "y": 921,
        "width": 73,
        "height": 220
      },
      "operating_profit": {
        "x": 1831,
        "y": 419,
        "width": 73,
        "height": 40
      },
      "operating_expenses": {
        "x": 1831,
        "y": 640,
        "width": 73,
        "height": 151
      },
      "net_profit": {
        "x": 2298,
        "y": 292,
        "width": 73,
        "height": 6
      },
      "other_expense": {
        "x": 2298,
        "y": 418,
        "width": 73,
        "height": 24
      },
      "tax": {
        "x": 2298,
        "y": 539,
        "width": 73,
        "height": 9
      },
      "ga": {
        "x": 2298,
        "y": 671,
        "width": 73,
        "height": 54
      },
      "sm": {
        "x": 2298,
        "y": 860,
        "width": 73,
        "height": 40
      },
      "rnd": {
        "x": 2298,
        "y": 1029,
        "width": 73,
        "height": 37
      },
      "other_opex": {
        "x": 2298,
        "y": 1213,
        "width": 73,
        "height": 21
      }
    },
    "labels": {
      "deliveries": {
        "blocks": [
          {
            "x": 472.71533203125,
            "top": 334.67724609375,
            "anchor": "middle",
            "lineGap": 7.8134765625,
            "lines": [
              {
                "text": "$value",
                "size": 37.76513671875,
                "weight": 400,
                "color": "#00b14f"
              },
              {
                "text": "+21% Y/Y",
                "size": 27.34716796875,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 250.03125,
            "top": 502.6669921875,
            "anchor": "middle",
            "lineGap": 7.8134765625,
            "lines": [
              {
                "text": "Deliveries",
                "size": 37.76513671875,
                "weight": 800,
                "color": "#00b14f"
              },
              {
                "text": "22% adjusted margin",
                "size": 27.34716796875,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+5pp Y/Y",
                "size": 27.34716796875,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "mobility": {
        "blocks": [
          {
            "x": 471.4130859375,
            "top": 665.44775390625,
            "anchor": "middle",
            "lineGap": 7.8134765625,
            "lines": [
              {
                "text": "$value",
                "size": 37.76513671875,
                "weight": 400,
                "color": "#00b14f"
              },
              {
                "text": "+10% Y/Y",
                "size": 27.34716796875,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 250.03125,
            "top": 760.51171875,
            "anchor": "middle",
            "lineGap": 7.8134765625,
            "lines": [
              {
                "text": "Mobility",
                "size": 37.76513671875,
                "weight": 800,
                "color": "#00b14f"
              },
              {
                "text": "59% adjusted margin",
                "size": 27.34716796875,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+2pp Y/Y",
                "size": 27.34716796875,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "financial_services": {
        "blocks": [
          {
            "x": 470.11083984375,
            "top": 932.408203125,
            "anchor": "middle",
            "lineGap": 7.8134765625,
            "lines": [
              {
                "text": "$value",
                "size": 37.76513671875,
                "weight": 400,
                "color": "#00b14f"
              },
              {
                "text": "+124% Y/Y",
                "size": 27.34716796875,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 231.7998046875,
            "top": 996.21826171875,
            "anchor": "middle",
            "lineGap": 7.8134765625,
            "lines": [
              {
                "text": "Financial Services",
                "size": 37.76513671875,
                "weight": 800,
                "color": "#00b14f"
              },
              {
                "text": "6% adjusted margin",
                "size": 27.34716796875,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+37pp Y/Y",
                "size": 27.34716796875,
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
            "x": 933.71044921875,
            "top": 463.599609375,
            "anchor": "middle",
            "lineGap": 7.8134765625,
            "lines": [
              {
                "text": "Revenue",
                "size": 37.76513671875,
                "weight": 800,
                "color": "#00b14f"
              },
              {
                "text": "$value",
                "size": 37.76513671875,
                "weight": 400,
                "color": "#00b14f"
              },
              {
                "text": "+27% Y/Y",
                "size": 27.34716796875,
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
            "x": 1403.8212890625,
            "top": 322.95703125,
            "anchor": "middle",
            "lineGap": 7.8134765625,
            "lines": [
              {
                "text": "Gross profit",
                "size": 37.76513671875,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 37.76513671875,
                "weight": 400,
                "color": "#008f51"
              },
              {
                "text": "46% margin",
                "size": 27.34716796875,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+3pp Y/Y",
                "size": 27.34716796875,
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
            "x": 1401.216796875,
            "top": 1158.9990234375,
            "anchor": "middle",
            "lineGap": 7.8134765625,
            "lines": [
              {
                "text": "Cost of",
                "size": 32.55615234375,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "revenue",
                "size": 32.55615234375,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 32.55615234375,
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
            "x": 1872.6298828125,
            "top": 233.10205078125,
            "anchor": "middle",
            "lineGap": 7.8134765625,
            "lines": [
              {
                "text": "Operating profit",
                "size": 37.76513671875,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 37.76513671875,
                "weight": 400,
                "color": "#008f51"
              },
              {
                "text": "10% margin",
                "size": 27.34716796875,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+7pp Y/Y",
                "size": 27.34716796875,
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
            "x": 1866.11865234375,
            "top": 807.392578125,
            "anchor": "middle",
            "lineGap": 7.8134765625,
            "lines": [
              {
                "text": "Operating",
                "size": 37.76513671875,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "expenses",
                "size": 37.76513671875,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 37.76513671875,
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
            "x": 2500.3125,
            "top": 242.2177734375,
            "anchor": "middle",
            "lineGap": 7.8134765625,
            "lines": [
              {
                "text": "Net profit",
                "size": 37.76513671875,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 37.76513671875,
                "weight": 400,
                "color": "#008f51"
              }
            ]
          }
        ]
      },
      "other_expense": {
        "blocks": [
          {
            "x": 2500.3125,
            "top": 401.091796875,
            "anchor": "middle",
            "lineGap": 7.8134765625,
            "lines": [
              {
                "text": "Other",
                "size": 29.95166015625,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 29.95166015625,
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
            "x": 2500.3125,
            "top": 513.0849609375,
            "anchor": "middle",
            "lineGap": 7.8134765625,
            "lines": [
              {
                "text": "Tax",
                "size": 29.95166015625,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 29.95166015625,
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
            "x": 2500.3125,
            "top": 661.541015625,
            "anchor": "middle",
            "lineGap": 7.8134765625,
            "lines": [
              {
                "text": "G&A",
                "size": 29.95166015625,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 29.95166015625,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "13% of revenue",
                "size": 27.34716796875,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(1pp) Y/Y",
                "size": 27.34716796875,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "sm": {
        "blocks": [
          {
            "x": 2500.3125,
            "top": 837.34423828125,
            "anchor": "middle",
            "lineGap": 7.8134765625,
            "lines": [
              {
                "text": "S&M",
                "size": 29.95166015625,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 29.95166015625,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "10% of revenue",
                "size": 27.34716796875,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(1pp) Y/Y",
                "size": 27.34716796875,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "rnd": {
        "blocks": [
          {
            "x": 2500.3125,
            "top": 1017.05419921875,
            "anchor": "middle",
            "lineGap": 7.8134765625,
            "lines": [
              {
                "text": "R&D",
                "size": 29.95166015625,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 29.95166015625,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "9% of revenue",
                "size": 27.34716796875,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(3pp) Y/Y",
                "size": 27.34716796875,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "other_opex": {
        "blocks": [
          {
            "x": 2500.3125,
            "top": 1186.34619140625,
            "anchor": "middle",
            "lineGap": 7.8134765625,
            "lines": [
              {
                "text": "Other",
                "size": 29.95166015625,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 29.95166015625,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "5% of revenue",
                "size": 27.34716796875,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+1pp Y/Y",
                "size": 27.34716796875,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      }
    },
    "scale": 0.36960431654676257
  },
  "annotationsSvg": "<g transform=\"scale(1.30224609375)\" font-family=\"Noto Sans\"><rect x=\"50\" y=\"864\" width=\"292\" height=\"126\" rx=\"32\" fill=\"#00b14f\"/><g fill=\"white\" text-anchor=\"middle\"><text x=\"196.0\" y=\"905\" font-size=\"23\" font-weight=\"800\">On-Demand GMV</text><text data-operating-metric=\"on_demand_gmv\" x=\"196.0\" y=\"937\" font-size=\"23\">$6.8B</text><text x=\"196.0\" y=\"968\" font-size=\"21\">+18% Y/Y</text></g><rect x=\"349\" y=\"864\" width=\"256\" height=\"126\" rx=\"32\" fill=\"#00b14f\"/><g fill=\"white\" text-anchor=\"middle\"><text x=\"477.0\" y=\"905\" font-size=\"23\" font-weight=\"800\">Group MTUs</text><text data-operating-metric=\"group_mtus\" x=\"477.0\" y=\"937\" font-size=\"23\">57M</text><text x=\"477.0\" y=\"968\" font-size=\"21\">+20% Y/Y</text></g><text x=\"327\" y=\"1014\" text-anchor=\"middle\" font-size=\"21\" fill=\"#666666\">GMV = Gross Merchandise Value</text><text x=\"327\" y=\"1039\" text-anchor=\"middle\" font-size=\"21\" fill=\"#666666\">MTUs = Monthly Transacting Users</text></g>",
  "rasterAnnotations": [
    {
      "x": 695,
      "y": 247,
      "width": 497,
      "height": 188,
      "key": "logo",
      "href": "data/assets/raster-annotations/grab-q3-fy26/logo.png",
      "clearance": true
    },
    {
      "x": 142,
      "y": 388,
      "width": 219,
      "height": 109,
      "key": "deliveries",
      "href": "data/assets/raster-annotations/grab-q3-fy26/deliveries.png"
    },
    {
      "x": 133,
      "y": 641,
      "width": 227,
      "height": 115,
      "key": "mobility",
      "href": "data/assets/raster-annotations/grab-q3-fy26/mobility.png"
    },
    {
      "x": 135,
      "y": 887,
      "width": 224,
      "height": 109,
      "key": "financial_services",
      "href": "data/assets/raster-annotations/grab-q3-fy26/financial_services.png"
    }
  ],
  "operatingMetrics": [
    {
      "id": "on_demand_gmv",
      "value": "6.8",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$6.8B"
    },
    {
      "id": "group_mtus",
      "value": "57000000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "57M"
    }
  ],
  "i18n": {
    "zh": {
      "name": "Grab · 2026 财年第三季度",
      "meta": {
        "title": "Grab 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "titleSize": 112
      },
      "nodes": {
        "deliveries": {
          "label": "配送",
          "notes": [
            "同比 +21%",
            "经调整利润率 22%",
            "同比 +5 个百分点"
          ]
        },
        "mobility": {
          "label": "出行",
          "notes": [
            "同比 +10%",
            "经调整利润率 59%",
            "同比 +2 个百分点"
          ]
        },
        "financial_services": {
          "label": "金融服务",
          "notes": [
            "同比 +124%",
            "经调整利润率 6%",
            "同比 +37 个百分点"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +27%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "毛利率 46%",
            "同比 +3 个百分点"
          ]
        },
        "cost_of_revenue": {
          "label": [
            "收入",
            "成本"
          ],
          "notes": []
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 10%",
            "同比 +7 个百分点"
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
          "notes": []
        },
        "other_expense": {
          "label": "其他",
          "notes": []
        },
        "tax": {
          "label": "所得税",
          "notes": []
        },
        "ga": {
          "label": "一般及行政",
          "notes": [
            "占收入 13%",
            "同比 (1 个百分点)"
          ]
        },
        "sm": {
          "label": "销售与营销",
          "notes": [
            "占收入 10%",
            "同比 (1 个百分点)"
          ]
        },
        "rnd": {
          "label": "研发",
          "notes": [
            "占收入 9%",
            "同比 (3 个百分点)"
          ]
        },
        "other_opex": {
          "label": "其他",
          "notes": [
            "占收入 5%",
            "同比 +1 个百分点"
          ]
        }
      },
      "layout": {
        "labels": {
          "deliveries": {
            "blocks": [
              {
                "x": 472.71533203125,
                "top": 334.67724609375,
                "anchor": "middle",
                "lineGap": 7.8134765625,
                "lines": [
                  {
                    "text": "$value",
                    "size": 37.76513671875,
                    "weight": 400,
                    "color": "#00b14f"
                  },
                  {
                    "text": "同比 +21%",
                    "size": 27.34716796875,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 250.03125,
                "top": 502.6669921875,
                "anchor": "middle",
                "lineGap": 7.8134765625,
                "lines": [
                  {
                    "text": "配送",
                    "size": 37.76513671875,
                    "weight": 800,
                    "color": "#00b14f"
                  },
                  {
                    "text": "经调整利润率 22%",
                    "size": 27.34716796875,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +5 个百分点",
                    "size": 27.34716796875,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "mobility": {
            "blocks": [
              {
                "x": 471.4130859375,
                "top": 665.44775390625,
                "anchor": "middle",
                "lineGap": 7.8134765625,
                "lines": [
                  {
                    "text": "$value",
                    "size": 37.76513671875,
                    "weight": 400,
                    "color": "#00b14f"
                  },
                  {
                    "text": "同比 +10%",
                    "size": 27.34716796875,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 250.03125,
                "top": 760.51171875,
                "anchor": "middle",
                "lineGap": 7.8134765625,
                "lines": [
                  {
                    "text": "出行",
                    "size": 37.76513671875,
                    "weight": 800,
                    "color": "#00b14f"
                  },
                  {
                    "text": "经调整利润率 59%",
                    "size": 27.34716796875,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +2 个百分点",
                    "size": 27.34716796875,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "financial_services": {
            "blocks": [
              {
                "x": 470.11083984375,
                "top": 932.408203125,
                "anchor": "middle",
                "lineGap": 7.8134765625,
                "lines": [
                  {
                    "text": "$value",
                    "size": 37.76513671875,
                    "weight": 400,
                    "color": "#00b14f"
                  },
                  {
                    "text": "同比 +124%",
                    "size": 27.34716796875,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 240.91552734375,
                "top": 996.21826171875,
                "anchor": "middle",
                "lineGap": 7.8134765625,
                "lines": [
                  {
                    "text": "金融服务",
                    "size": 37.76513671875,
                    "weight": 800,
                    "color": "#00b14f"
                  },
                  {
                    "text": "经调整利润率 6%",
                    "size": 27.34716796875,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +37 个百分点",
                    "size": 27.34716796875,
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
                "x": 933.71044921875,
                "top": 463.599609375,
                "anchor": "middle",
                "lineGap": 7.8134765625,
                "lines": [
                  {
                    "text": "收入",
                    "size": 37.76513671875,
                    "weight": 800,
                    "color": "#00b14f"
                  },
                  {
                    "text": "$value",
                    "size": 37.76513671875,
                    "weight": 400,
                    "color": "#00b14f"
                  },
                  {
                    "text": "同比 +27%",
                    "size": 27.34716796875,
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
                "x": 1403.8212890625,
                "top": 322.95703125,
                "anchor": "middle",
                "lineGap": 7.8134765625,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 37.76513671875,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 37.76513671875,
                    "weight": 400,
                    "color": "#008f51"
                  },
                  {
                    "text": "毛利率 46%",
                    "size": 27.34716796875,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +3 个百分点",
                    "size": 27.34716796875,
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
                "x": 1401.216796875,
                "top": 1158.9990234375,
                "anchor": "middle",
                "lineGap": 7.8134765625,
                "lines": [
                  {
                    "text": "收入",
                    "size": 32.55615234375,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "成本",
                    "size": 32.55615234375,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 32.55615234375,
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
                "x": 1872.6298828125,
                "top": 233.10205078125,
                "anchor": "middle",
                "lineGap": 7.8134765625,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 37.76513671875,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 37.76513671875,
                    "weight": 400,
                    "color": "#008f51"
                  },
                  {
                    "text": "利润率 10%",
                    "size": 27.34716796875,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +7 个百分点",
                    "size": 27.34716796875,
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
                "x": 1866.11865234375,
                "top": 807.392578125,
                "anchor": "middle",
                "lineGap": 7.8134765625,
                "lines": [
                  {
                    "text": "营业",
                    "size": 37.76513671875,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "费用",
                    "size": 37.76513671875,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 37.76513671875,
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
                "x": 2500.3125,
                "top": 242.2177734375,
                "anchor": "middle",
                "lineGap": 7.8134765625,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 37.76513671875,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 37.76513671875,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ]
              }
            ]
          },
          "other_expense": {
            "blocks": [
              {
                "x": 2500.3125,
                "top": 401.091796875,
                "anchor": "middle",
                "lineGap": 7.8134765625,
                "lines": [
                  {
                    "text": "其他",
                    "size": 29.95166015625,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 29.95166015625,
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
                "x": 2500.3125,
                "top": 513.0849609375,
                "anchor": "middle",
                "lineGap": 7.8134765625,
                "lines": [
                  {
                    "text": "所得税",
                    "size": 29.95166015625,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 29.95166015625,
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
                "x": 2500.3125,
                "top": 661.541015625,
                "anchor": "middle",
                "lineGap": 7.8134765625,
                "lines": [
                  {
                    "text": "一般及行政",
                    "size": 29.95166015625,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 29.95166015625,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 13%",
                    "size": 27.34716796875,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 27.34716796875,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "sm": {
            "blocks": [
              {
                "x": 2500.3125,
                "top": 837.34423828125,
                "anchor": "middle",
                "lineGap": 7.8134765625,
                "lines": [
                  {
                    "text": "销售与营销",
                    "size": 29.95166015625,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 29.95166015625,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 10%",
                    "size": 27.34716796875,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 27.34716796875,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "rnd": {
            "blocks": [
              {
                "x": 2500.3125,
                "top": 1017.05419921875,
                "anchor": "middle",
                "lineGap": 7.8134765625,
                "lines": [
                  {
                    "text": "研发",
                    "size": 29.95166015625,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 29.95166015625,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 9%",
                    "size": 27.34716796875,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (3 个百分点)",
                    "size": 27.34716796875,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "other_opex": {
            "blocks": [
              {
                "x": 2500.3125,
                "top": 1186.34619140625,
                "anchor": "middle",
                "lineGap": 7.8134765625,
                "lines": [
                  {
                    "text": "其他",
                    "size": 29.95166015625,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 29.95166015625,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 5%",
                    "size": 27.34716796875,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +1 个百分点",
                    "size": 27.34716796875,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          }
        }
      },
      "annotationsSvg": "<g transform=\"scale(1.30224609375)\" font-family=\"Noto Sans\"><rect x=\"50\" y=\"864\" width=\"292\" height=\"126\" rx=\"32\" fill=\"#00b14f\"/><g fill=\"white\" text-anchor=\"middle\"><text x=\"196.0\" y=\"905\" font-size=\"23\" font-weight=\"800\">按需 GMV</text><text data-operating-metric=\"on_demand_gmv\" x=\"196.0\" y=\"937\" font-size=\"23\">$6.8B</text><text x=\"196.0\" y=\"968\" font-size=\"21\">同比 +18%</text></g><rect x=\"349\" y=\"864\" width=\"256\" height=\"126\" rx=\"32\" fill=\"#00b14f\"/><g fill=\"white\" text-anchor=\"middle\"><text x=\"477.0\" y=\"905\" font-size=\"23\" font-weight=\"800\">集团月交易用户数</text><text data-operating-metric=\"group_mtus\" x=\"477.0\" y=\"937\" font-size=\"23\">57M</text><text x=\"477.0\" y=\"968\" font-size=\"21\">同比 +20%</text></g><text x=\"327\" y=\"1014\" text-anchor=\"middle\" font-size=\"21\" fill=\"#666666\">GMV = 商品交易总额</text><text x=\"327\" y=\"1039\" text-anchor=\"middle\" font-size=\"21\" fill=\"#666666\">MTUs = 月交易用户数</text></g>"
    }
  }
};
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
