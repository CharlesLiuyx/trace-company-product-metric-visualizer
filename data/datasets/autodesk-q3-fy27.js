// Autodesk Q3 FY27 income statement, transcribed from the Source.
{
const d = {
  "key": "autodesk-q3-fy27",
  "company": "Autodesk",
  "name": "Autodesk · Q3 FY27",
  "meta": {
    "company": "Autodesk",
    "title": "Autodesk Q3 FY27 Income Statement",
    "period": "Q3 FY27",
    "periodNote": "Ending Oct. 2026",
    "hidePeriodStamp": true,
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/autodesk-q3-fy27.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 199.5,
    "titleSize": 125.25,
    "titleWeight": 800,
    "titleTextLength": 2318
  },
  "nodes": [
    {
      "id": "aec",
      "label": "Architecture Engineering & Construction",
      "value": 1097,
      "notes": [
        "+19% Y/Y"
      ],
      "valueText": "$1,097M",
      "type": "source",
      "col": 0,
      "order": 0,
      "color": "#000000",
      "labelColor": "#000000"
    },
    {
      "id": "autocad",
      "label": "AutoCAD",
      "value": 525,
      "notes": [
        "+11% Y/Y",
        "Computer-aided design",
        "Including LT"
      ],
      "valueText": "$525M",
      "type": "source",
      "col": 0,
      "order": 1,
      "color": "#000000",
      "labelColor": "#000000"
    },
    {
      "id": "manufacturing",
      "label": "Manufacturing",
      "value": 403,
      "notes": [
        "+13% Y/Y"
      ],
      "valueText": "$403M",
      "type": "source",
      "col": 0,
      "order": 2,
      "color": "#000000",
      "labelColor": "#000000"
    },
    {
      "id": "other_products",
      "label": "Other",
      "value": 135,
      "notes": [
        "+35% Y/Y"
      ],
      "valueText": "$135M",
      "type": "source",
      "col": 0,
      "order": 3,
      "color": "#000000",
      "labelColor": "#000000"
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 2160,
      "notes": [
        "+17% Y/Y"
      ],
      "valueText": "$2,160M",
      "type": "hub",
      "col": 1,
      "order": 4,
      "color": "#000000",
      "labelColor": "#000000"
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 1956,
      "notes": [
        "91% margin",
        "(1pp) Y/Y"
      ],
      "valueText": "$1,956M",
      "type": "profit",
      "col": 2,
      "order": 5,
      "color": "#2ca02c",
      "labelColor": "#008f51"
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 204,
      "valueText": "($204M)",
      "type": "cost",
      "col": 2,
      "order": 6,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 551,
      "notes": [
        "26% margin",
        "+0pp Y/Y"
      ],
      "valueText": "$551M",
      "type": "profit",
      "col": 3,
      "order": 7,
      "color": "#2ca02c",
      "labelColor": "#008f51"
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 1405,
      "valueText": "($1,405M)",
      "type": "cost",
      "col": 3,
      "order": 8,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 563,
      "notes": [
        "26% margin",
        "+8pp Y/Y"
      ],
      "valueText": "$563M",
      "type": "profit",
      "col": 5,
      "order": 9,
      "color": "#2ca02c",
      "labelColor": "#008f51"
    },
    {
      "id": "tax_benefit",
      "label": "Tax",
      "value": 40,
      "valueText": "$40M",
      "type": "profit",
      "col": 4,
      "order": 10,
      "color": "#2ca02c",
      "labelColor": "#008f51"
    },
    {
      "id": "other_nonoperating",
      "label": "Other",
      "value": 28,
      "valueText": "($28M)",
      "type": "cost",
      "col": 5,
      "order": 11,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "sm",
      "label": "S&M",
      "value": 692,
      "notes": [
        "32% of revenue",
        "(1pp) Y/Y"
      ],
      "valueText": "($692M)",
      "type": "cost",
      "col": 5,
      "order": 12,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "rd",
      "label": "R&D",
      "value": 499,
      "notes": [
        "23% of revenue",
        "+1pp Y/Y"
      ],
      "valueText": "($499M)",
      "type": "cost",
      "col": 5,
      "order": 13,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 193,
      "notes": [
        "9% of revenue",
        "(0pp) Y/Y"
      ],
      "valueText": "($193M)",
      "type": "cost",
      "col": 5,
      "order": 14,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "other_opex",
      "label": "Other",
      "value": 21,
      "notes": [
        "1% of revenue",
        "+0pp Y/Y"
      ],
      "valueText": "($21M)",
      "type": "cost",
      "col": 5,
      "order": 15,
      "color": "#cc0000",
      "labelColor": "#941100"
    }
  ],
  "links": [
    {
      "source": "aec",
      "target": "revenue",
      "value": 1097,
      "sourceWidth": 172.5,
      "targetWidth": 172.5,
      "y0": 538.75,
      "y1": 731.75,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#858585"
    },
    {
      "source": "autocad",
      "target": "revenue",
      "value": 525,
      "sourceWidth": 82.5,
      "targetWidth": 82.5,
      "y0": 830.25,
      "y1": 859.25,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#858585"
    },
    {
      "source": "manufacturing",
      "target": "revenue",
      "value": 403,
      "sourceWidth": 63.5,
      "targetWidth": 63.5,
      "y0": 1067.25,
      "y1": 932.25,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#858585"
    },
    {
      "source": "other_products",
      "target": "revenue",
      "value": 135,
      "sourceWidth": 21.5,
      "targetWidth": 21.5,
      "y0": 1274.75,
      "y1": 974.75,
      "sourceOrder": 0,
      "targetOrder": 3,
      "linkTint": "#858585"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 1956,
      "sourceWidth": 308,
      "targetWidth": 308.5,
      "y0": 799.5,
      "y1": 709.25,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 204,
      "sourceWidth": 32,
      "targetWidth": 32.5,
      "y0": 969.5,
      "y1": 1073.25,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 551,
      "sourceWidth": 87,
      "targetWidth": 87,
      "y0": 598.5,
      "y1": 490,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 1405,
      "sourceWidth": 221.5,
      "targetWidth": 221.5,
      "y0": 752.75,
      "y1": 875.25,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 523,
      "sourceWidth": 82.5,
      "targetWidth": 83,
      "y0": 487.75,
      "y1": 371.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_profit",
      "target": "other_nonoperating",
      "value": 28,
      "sourceWidth": 4.5,
      "targetWidth": 4.5,
      "y0": 531.25,
      "y1": 659.25,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "tax_benefit",
      "target": "net_profit",
      "value": 40,
      "sourceWidth": 6,
      "targetWidth": 6.5,
      "y0": 469,
      "y1": 416.25,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 692,
      "sourceWidth": 109,
      "targetWidth": 109,
      "y0": 819,
      "y1": 829,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "rd",
      "value": 499,
      "sourceWidth": 78.5,
      "targetWidth": 78.5,
      "y0": 912.75,
      "y1": 1009.25,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 193,
      "sourceWidth": 30.75,
      "targetWidth": 30,
      "y0": 967.375,
      "y1": 1167.5,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "other_opex",
      "value": 21,
      "sourceWidth": 3.25,
      "targetWidth": 3.2000000000000455,
      "y0": 984.375,
      "y1": 1277.1,
      "sourceOrder": 3,
      "targetOrder": 0,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "scale": 0.1574074074074074,
    "nodes": {
      "aec": {
        "x": 388,
        "y": 452.5,
        "width": 72.5,
        "height": 172.5
      },
      "autocad": {
        "x": 388,
        "y": 789,
        "width": 72.5,
        "height": 82.5
      },
      "manufacturing": {
        "x": 388,
        "y": 1035.5,
        "width": 72.5,
        "height": 63.5
      },
      "other_products": {
        "x": 388,
        "y": 1264,
        "width": 72.5,
        "height": 21.5
      },
      "revenue": {
        "x": 855,
        "y": 645.5,
        "width": 72.5,
        "height": 340
      },
      "gross_profit": {
        "x": 1322,
        "y": 555,
        "width": 72.5,
        "height": 308.5
      },
      "cost_of_revenue": {
        "x": 1322,
        "y": 1057,
        "width": 72.5,
        "height": 32.5
      },
      "operating_profit": {
        "x": 1789.5,
        "y": 446.5,
        "width": 72.5,
        "height": 87
      },
      "operating_expenses": {
        "x": 1789.5,
        "y": 764.5,
        "width": 72.5,
        "height": 221.5
      },
      "net_profit": {
        "x": 2257,
        "y": 330,
        "width": 72.5,
        "height": 89.5
      },
      "tax_benefit": {
        "x": 2143,
        "y": 466,
        "width": 72.5,
        "height": 6
      },
      "other_nonoperating": {
        "x": 2257,
        "y": 657,
        "width": 72.5,
        "height": 4.5
      },
      "sm": {
        "x": 2257,
        "y": 774.5,
        "width": 72.5,
        "height": 109
      },
      "rd": {
        "x": 2257,
        "y": 970,
        "width": 72.5,
        "height": 78.5
      },
      "ga": {
        "x": 2257,
        "y": 1152.5,
        "width": 72.5,
        "height": 30
      },
      "other_opex": {
        "x": 2257,
        "y": 1275.5,
        "width": 72.5,
        "height": 3.2
      }
    },
    "labels": {
      "aec": {
        "blocks": [
          {
            "x": 431,
            "top": 359,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              },
              {
                "text": "+19% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "lineGap": 11,
            "semanticRole": ""
          },
          {
            "x": 196,
            "top": 464.5,
            "anchor": "middle",
            "lines": [
              {
                "text": "Architecture",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "Engineering",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "& Construction",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              }
            ],
            "lineGap": 13,
            "semanticRole": ""
          }
        ]
      },
      "autocad": {
        "blocks": [
          {
            "x": 431,
            "top": 695,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              },
              {
                "text": "+11% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "lineGap": 11,
            "semanticRole": ""
          },
          {
            "x": 196,
            "top": 777,
            "anchor": "middle",
            "lines": [
              {
                "text": "AutoCAD",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              }
            ],
            "lineGap": 13,
            "semanticRole": "top-aligned-side-label"
          },
          {
            "x": 196,
            "top": 828,
            "anchor": "middle",
            "lines": [
              {
                "text": "Computer-aided design",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "Including LT",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "lineGap": 11,
            "semanticRole": "description"
          }
        ]
      },
      "manufacturing": {
        "blocks": [
          {
            "x": 431,
            "top": 939,
            "anchor": "middle",
            "lines": [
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
            ],
            "lineGap": 11,
            "semanticRole": ""
          },
          {
            "x": 196,
            "top": 1043,
            "anchor": "middle",
            "lines": [
              {
                "text": "Manufacturing",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              }
            ],
            "lineGap": 13,
            "semanticRole": ""
          }
        ]
      },
      "other_products": {
        "blocks": [
          {
            "x": 431,
            "top": 1169,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              },
              {
                "text": "+35% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "lineGap": 11,
            "semanticRole": ""
          },
          {
            "x": 196,
            "top": 1253,
            "anchor": "middle",
            "lines": [
              {
                "text": "Other",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              }
            ],
            "lineGap": 13,
            "semanticRole": ""
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 891,
            "top": 499,
            "anchor": "middle",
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
                "text": "+17% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "lineGap": 12,
            "semanticRole": ""
          }
        ]
      },
      "gross_profit": {
        "blocks": [
          {
            "x": 1359,
            "top": 372,
            "anchor": "middle",
            "lines": [
              {
                "text": "Gross profit",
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
                "text": "91% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(1pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "lineGap": 12,
            "semanticRole": ""
          }
        ]
      },
      "cost_of_revenue": {
        "blocks": [
          {
            "x": 1359,
            "top": 1109,
            "anchor": "middle",
            "lines": [
              {
                "text": "Cost of",
                "size": 33,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "revenue",
                "size": 33,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 32,
                "weight": 400,
                "color": "#941100"
              }
            ],
            "lineGap": 15,
            "semanticRole": ""
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1827,
            "top": 264,
            "anchor": "middle",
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
                "text": "26% margin",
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
            ],
            "lineGap": 12,
            "semanticRole": ""
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1827,
            "top": 1006,
            "anchor": "middle",
            "lines": [
              {
                "text": "Operating",
                "size": 33,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "expenses",
                "size": 33,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 32,
                "weight": 400,
                "color": "#941100"
              }
            ],
            "lineGap": 15,
            "semanticRole": ""
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2451,
            "top": 313,
            "anchor": "middle",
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
                "text": "26% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+8pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "lineGap": 12,
            "semanticRole": ""
          }
        ]
      },
      "tax_benefit": {
        "blocks": [
          {
            "x": 2180,
            "top": 491,
            "anchor": "middle",
            "lines": [
              {
                "text": "Tax",
                "size": 31,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#008f51"
              }
            ],
            "lineGap": 12,
            "semanticRole": ""
          }
        ]
      },
      "other_nonoperating": {
        "blocks": [
          {
            "x": 2457,
            "top": 624,
            "anchor": "middle",
            "lines": [
              {
                "text": "Other",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              }
            ],
            "lineGap": 11,
            "semanticRole": ""
          }
        ]
      },
      "sm": {
        "blocks": [
          {
            "x": 2457,
            "top": 755,
            "anchor": "middle",
            "lines": [
              {
                "text": "S&M",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "32% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(1pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "lineGap": 10,
            "semanticRole": ""
          }
        ]
      },
      "rd": {
        "blocks": [
          {
            "x": 2457,
            "top": 919,
            "anchor": "middle",
            "lines": [
              {
                "text": "R&D",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "23% of revenue",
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
            ],
            "lineGap": 10,
            "semanticRole": ""
          }
        ]
      },
      "ga": {
        "blocks": [
          {
            "x": 2457,
            "top": 1079,
            "anchor": "middle",
            "lines": [
              {
                "text": "G&A",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              },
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
            ],
            "lineGap": 10,
            "semanticRole": ""
          }
        ]
      },
      "other_opex": {
        "blocks": [
          {
            "x": 2457,
            "top": 1242,
            "anchor": "middle",
            "lines": [
              {
                "text": "Other",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "1% of revenue",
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
            ],
            "lineGap": 10,
            "semanticRole": ""
          }
        ]
      }
    }
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "nodeWidth": 72.5,
    "nodeRadius": 0,
    "titleColor": "#155077",
    "noteColor": "#666666",
    "interfaceAudit": {
      "mode": "error"
    },
    "linkOpacity": 1,
    "allowRasterAnnotations": true
  },
  "rasterAnnotations": [
    {
      "src": "data/assets/raster-annotations/autodesk/company-logo-autodesk-q3-fy27.png",
      "x": 675,
      "y": 228,
      "width": 416,
      "height": 241
    }
  ],
  "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\" text-anchor=\"middle\" fill=\"#666666\"><text x=\"1827\" y=\"1285\" font-size=\"39\" font-weight=\"800\">Q3 FY27</text><text x=\"1827\" y=\"1327\" font-size=\"28\" font-weight=\"400\">Ending Oct. 2026</text></g>",
  "i18n": {
    "zh": {
      "name": "Autodesk · 2027 财年第三季度",
      "meta": {
        "title": "Autodesk 2027 财年第三季度利润表",
        "period": "2027 财年第三季度",
        "periodNote": "截至 2026 年 10 月",
        "titleSize": 108,
        "titleTextLength": 2200
      },
      "nodes": {
        "aec": {
          "label": "建筑、工程与施工",
          "notes": [
            "同比 +19%"
          ]
        },
        "autocad": {
          "label": "AutoCAD 产品",
          "notes": [
            "同比 +11%",
            "计算机辅助设计",
            "含 LT"
          ]
        },
        "manufacturing": {
          "label": "制造",
          "notes": [
            "同比 +13%"
          ]
        },
        "other_products": {
          "label": "其他产品",
          "notes": [
            "同比 +35%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +17%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 91%",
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
            "利润率 26%",
            "同比 +0 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 26%",
            "同比 +8 个百分点"
          ]
        },
        "tax_benefit": {
          "label": "税收收益",
          "notes": []
        },
        "other_nonoperating": {
          "label": "其他",
          "notes": []
        },
        "sm": {
          "label": "销售与市场",
          "notes": [
            "占收入 32%",
            "同比 (1 个百分点)"
          ]
        },
        "rd": {
          "label": "研发",
          "notes": [
            "占收入 23%",
            "同比 +1 个百分点"
          ]
        },
        "ga": {
          "label": "管理费用",
          "notes": [
            "占收入 9%",
            "同比 (0 个百分点)"
          ]
        },
        "other_opex": {
          "label": "其他",
          "notes": [
            "占收入 1%",
            "同比 +0 个百分点"
          ]
        }
      },
      "layout": {
        "labels": {
          "aec": {
            "blocks": [
              {
                "x": 431,
                "top": 359,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  },
                  {
                    "text": "同比 +19%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "lineGap": 11,
                "semanticRole": ""
              },
              {
                "x": 196,
                "top": 464.5,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "建筑",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "工程",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "与施工",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  }
                ],
                "lineGap": 13,
                "semanticRole": ""
              }
            ]
          },
          "autocad": {
            "blocks": [
              {
                "x": 431,
                "top": 695,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  },
                  {
                    "text": "同比 +11%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "lineGap": 11,
                "semanticRole": ""
              },
              {
                "x": 196,
                "top": 777,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "AutoCAD 产品",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  }
                ],
                "lineGap": 13,
                "semanticRole": "top-aligned-side-label"
              },
              {
                "x": 196,
                "top": 828,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "计算机辅助设计",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "含 LT",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "lineGap": 11,
                "semanticRole": "description"
              }
            ]
          },
          "manufacturing": {
            "blocks": [
              {
                "x": 431,
                "top": 939,
                "anchor": "middle",
                "lines": [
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
                ],
                "lineGap": 11,
                "semanticRole": ""
              },
              {
                "x": 196,
                "top": 1043,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "制造",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  }
                ],
                "lineGap": 13,
                "semanticRole": ""
              }
            ]
          },
          "other_products": {
            "blocks": [
              {
                "x": 431,
                "top": 1169,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  },
                  {
                    "text": "同比 +35%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "lineGap": 11,
                "semanticRole": ""
              },
              {
                "x": 196,
                "top": 1253,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "其他产品",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  }
                ],
                "lineGap": 13,
                "semanticRole": ""
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 891,
                "top": 499,
                "anchor": "middle",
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
                    "text": "同比 +17%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "lineGap": 12,
                "semanticRole": ""
              }
            ]
          },
          "gross_profit": {
            "blocks": [
              {
                "x": 1359,
                "top": 372,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "毛利润",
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
                    "text": "利润率 91%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "lineGap": 12,
                "semanticRole": ""
              }
            ]
          },
          "cost_of_revenue": {
            "blocks": [
              {
                "x": 1359,
                "top": 1109,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "收入",
                    "size": 33,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "成本",
                    "size": 33,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400,
                    "color": "#941100"
                  }
                ],
                "lineGap": 15,
                "semanticRole": ""
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1827,
                "top": 264,
                "anchor": "middle",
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
                    "text": "利润率 26%",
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
                ],
                "lineGap": 12,
                "semanticRole": ""
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "x": 1827,
                "top": 1006,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "营业",
                    "size": 33,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "费用",
                    "size": 33,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400,
                    "color": "#941100"
                  }
                ],
                "lineGap": 15,
                "semanticRole": ""
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2451,
                "top": 313,
                "anchor": "middle",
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
                    "text": "利润率 26%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +8 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "lineGap": 12,
                "semanticRole": ""
              }
            ]
          },
          "tax_benefit": {
            "blocks": [
              {
                "x": 2180,
                "top": 491,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "税收收益",
                    "size": 31,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ],
                "lineGap": 12,
                "semanticRole": ""
              }
            ]
          },
          "other_nonoperating": {
            "blocks": [
              {
                "x": 2457,
                "top": 624,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "其他",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  }
                ],
                "lineGap": 11,
                "semanticRole": ""
              }
            ]
          },
          "sm": {
            "blocks": [
              {
                "x": 2457,
                "top": 755,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "销售与市场",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 32%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "lineGap": 10,
                "semanticRole": ""
              }
            ]
          },
          "rd": {
            "blocks": [
              {
                "x": 2457,
                "top": 919,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "研发",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 23%",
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
                ],
                "lineGap": 10,
                "semanticRole": ""
              }
            ]
          },
          "ga": {
            "blocks": [
              {
                "x": 2457,
                "top": 1079,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "管理费用",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  },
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
                ],
                "lineGap": 10,
                "semanticRole": ""
              }
            ]
          },
          "other_opex": {
            "blocks": [
              {
                "x": 2457,
                "top": 1242,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "其他",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 1%",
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
                ],
                "lineGap": 10,
                "semanticRole": ""
              }
            ]
          }
        }
      },
      "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\" text-anchor=\"middle\" fill=\"#666666\"><text x=\"1827\" y=\"1285\" font-size=\"39\" font-weight=\"800\">2027 财年第三季度</text><text x=\"1827\" y=\"1327\" font-size=\"28\" font-weight=\"400\">截至 2026 年 10 月</text></g>"
    }
  }
};
(window.DATASETS = window.DATASETS || []).push(d);
}
