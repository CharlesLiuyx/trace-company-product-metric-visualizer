(function () {
  const d = {
  "key": "amd-q3-fy26",
  "name": "AMD · Q3 FY26",
  "company": "AMD",
  "meta": {
    "company": "AMD",
    "title": "AMD Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/amd-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 199,
    "titleSize": 122,
    "titleWeight": 800,
    "logoWidth": 433.64794921875,
    "logoHeight": 105.48193359375,
    "logoY": 307,
    "logoViewBox": "0 0 468 138",
    "logoSvg": "\n    <text x=\"0\" y=\"94\" font-family=\"Arial Black,Arial,Helvetica,sans-serif\" font-size=\"104\" font-weight=\"900\" textLength=\"344\" lengthAdjust=\"spacingAndGlyphs\" fill=\"#050505\">AMD</text>\n    <path d=\"M356 11H468V123H412V67H356Z\" fill=\"#050505\"/>\n    <path d=\"M412 67L468 11V67Z\" fill=\"#f2f2f2\"/>\n  ",
    "logoX": 833,
    "hidePeriodStamp": true,
    "titleTextLength": 2020
  },
  "nodes": [
    {
      "id": "data_center",
      "type": "source",
      "col": 0,
      "order": 0,
      "label": "Data Center",
      "value": 8.5,
      "valueText": "$8.5B",
      "notes": [
        "+97% Y/Y",
        "34% operating margin",
        "+9pp Y/Y"
      ],
      "color": "#4a8397",
      "labelColor": "#4a8397",
      "linkTint": "#a6c0c9"
    },
    {
      "id": "client",
      "type": "source",
      "col": 0,
      "order": 1,
      "label": "Client",
      "value": 2.9,
      "valueText": "$2.9B",
      "notes": [
        "+7% Y/Y",
        "Client and Gaming",
        "15% operating margin",
        "(6pp) Y/Y"
      ],
      "color": "#e26301",
      "labelColor": "#e26301",
      "linkTint": "#eab285"
    },
    {
      "id": "gaming",
      "type": "source",
      "col": 0,
      "order": 2,
      "label": "Gaming",
      "value": 0.8,
      "valueText": "$0.8B",
      "notes": [
        "(40%) Y/Y"
      ],
      "color": "#b2002a",
      "labelColor": "#b1002a",
      "linkTint": "#d48598"
    },
    {
      "id": "embedded",
      "type": "source",
      "col": 0,
      "order": 3,
      "label": "Embedded",
      "value": 1.1,
      "valueText": "$1.1B",
      "notes": [
        "+29% Y/Y",
        "41% operating margin",
        "+8pp Y/Y"
      ],
      "color": "#0b5366",
      "labelColor": "#0b5366",
      "linkTint": "#8aaab3"
    },
    {
      "id": "revenue",
      "type": "hub",
      "col": 1,
      "order": 0,
      "label": "Revenue",
      "value": 13.4,
      "valueText": "$13.4B",
      "notes": [
        "+45% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "type": "profit",
      "col": 2,
      "order": 0,
      "label": "Gross profit",
      "value": 7.2,
      "valueText": "$7.2B",
      "notes": [
        "54% margin",
        "+2pp Y/Y"
      ]
    },
    {
      "id": "cost_of_revenue",
      "type": "cost",
      "col": 2,
      "order": 1,
      "label": [
        "Cost of",
        "revenue"
      ],
      "value": 6.2,
      "valueText": "($6.2B)"
    },
    {
      "id": "operating_profit",
      "type": "profit",
      "col": 3,
      "order": 0,
      "label": "Operating profit",
      "value": 2.8,
      "valueText": "$2.8B",
      "notes": [
        "21% margin",
        "+7pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "type": "cost",
      "col": 3,
      "order": 1,
      "label": [
        "Operating",
        "expenses"
      ],
      "value": 4.4,
      "valueText": "($4.4B)"
    },
    {
      "id": "tax_benefit",
      "type": "profit",
      "col": 4,
      "order": 0,
      "label": "Tax benefit",
      "value": 0.6,
      "valueText": "$0.6B"
    },
    {
      "id": "net_profit",
      "type": "profit",
      "col": 5,
      "order": 0,
      "label": "Net profit",
      "value": 2.3,
      "valueText": "$2.3B",
      "notes": [
        "20% margin",
        "+9pp Y/Y"
      ]
    },
    {
      "id": "other",
      "type": "cost",
      "col": 5,
      "order": 1,
      "label": "Other",
      "value": 1.0,
      "valueText": "($1.0B)"
    },
    {
      "id": "rnd",
      "type": "cost",
      "col": 5,
      "order": 2,
      "label": [
        "Research &",
        "Development"
      ],
      "value": 2.8,
      "valueText": "($2.8B)",
      "notes": [
        "21% of revenue",
        "(2pp) Y/Y"
      ]
    },
    {
      "id": "sga",
      "type": "cost",
      "col": 5,
      "order": 3,
      "label": [
        "Sales, General",
        "& Admin"
      ],
      "value": 1.3,
      "valueText": "($1.3B)",
      "notes": [
        "10% of revenue",
        "(2pp) Y/Y"
      ]
    },
    {
      "id": "amortization",
      "type": "cost",
      "col": 5,
      "order": 4,
      "label": [
        "Amortization",
        "of intangibles"
      ],
      "value": 0.3,
      "valueText": "($0.3B)",
      "notes": [
        "2% of revenue",
        "(1pp) Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "data_center",
      "target": "revenue",
      "value": 8.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 224,
      "targetWidth": 224,
      "y0": 536.0,
      "y1": 785.0,
      "linkTint": "#a6c0c9"
    },
    {
      "source": "client",
      "target": "revenue",
      "value": 2.9,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 77,
      "targetWidth": 77,
      "y0": 837.5,
      "y1": 935.5,
      "linkTint": "#eab285"
    },
    {
      "source": "gaming",
      "target": "revenue",
      "value": 0.8,
      "sourceOrder": 0,
      "targetOrder": 2,
      "sourceWidth": 20,
      "targetWidth": 20,
      "y0": 1034.0,
      "y1": 984.0,
      "linkTint": "#d48598"
    },
    {
      "source": "embedded",
      "target": "revenue",
      "value": 1.1,
      "sourceOrder": 0,
      "targetOrder": 3,
      "sourceWidth": 29,
      "targetWidth": 29,
      "y0": 1223.5,
      "y1": 1008.5,
      "linkTint": "#8aaab3"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 7.2,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 188,
      "targetWidth": 190,
      "y0": 767.0,
      "y1": 667.0,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 6.2,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 162,
      "targetWidth": 162,
      "y0": 942.0,
      "y1": 1044.0,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 2.8,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 75,
      "targetWidth": 74,
      "y0": 609.5,
      "y1": 515.0,
      "linkTint": "#99cd99"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 4.4,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 115,
      "targetWidth": 115,
      "y0": 704.5,
      "y1": 782.5,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 1.8,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 49.5,
      "targetWidth": 49,
      "y0": 502.75,
      "y1": 415.5,
      "linkTint": "#99cd99"
    },
    {
      "source": "tax_benefit",
      "target": "net_profit",
      "value": 0.6,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 15,
      "targetWidth": 14,
      "y0": 487.5,
      "y1": 447.0,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_profit",
      "target": "other",
      "value": 1.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 24.5,
      "targetWidth": 25.5,
      "y0": 539.75,
      "y1": 626.25,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 2.8,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 73,
      "targetWidth": 73.0,
      "y0": 761.5,
      "y1": 792.0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "sga",
      "value": 1.3,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 34.5,
      "targetWidth": 34.5,
      "y0": 815.25,
      "y1": 1004.75,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "amortization",
      "value": 0.3,
      "sourceOrder": 2,
      "targetOrder": 0,
      "sourceWidth": 7.5,
      "targetWidth": 7.5,
      "y0": 836.25,
      "y1": 1199.25,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "scale": 26.119402985074625,
    "nodes": {
      "data_center": {
        "x": 568,
        "y": 424,
        "width": 68,
        "height": 224
      },
      "client": {
        "x": 568,
        "y": 799,
        "width": 68,
        "height": 77
      },
      "gaming": {
        "x": 568,
        "y": 1024,
        "width": 68,
        "height": 20
      },
      "embedded": {
        "x": 568,
        "y": 1209,
        "width": 68,
        "height": 29
      },
      "revenue": {
        "x": 1005,
        "y": 673,
        "width": 68,
        "height": 350
      },
      "gross_profit": {
        "x": 1437,
        "y": 572,
        "width": 68,
        "height": 190
      },
      "cost_of_revenue": {
        "x": 1441.5,
        "y": 963,
        "width": 68.0,
        "height": 162
      },
      "operating_profit": {
        "x": 1878.5,
        "y": 478,
        "width": 68.0,
        "height": 74
      },
      "operating_expenses": {
        "x": 1878.5,
        "y": 725,
        "width": 68.0,
        "height": 115
      },
      "tax_benefit": {
        "x": 2208.5,
        "y": 480,
        "width": 68.0,
        "height": 15
      },
      "net_profit": {
        "x": 2315.5,
        "y": 391,
        "width": 68.0,
        "height": 63
      },
      "other": {
        "x": 2315.5,
        "y": 613.5,
        "width": 68.0,
        "height": 25.5
      },
      "rnd": {
        "x": 2315.5,
        "y": 755.5,
        "width": 68.0,
        "height": 73.0
      },
      "sga": {
        "x": 2315.5,
        "y": 987.5,
        "width": 68.0,
        "height": 34.5
      },
      "amortization": {
        "x": 2315.5,
        "y": 1195.5,
        "width": 68.0,
        "height": 7.5
      }
    },
    "labels": {
      "data_center": {
        "blocks": [
          {
            "x": 602,
            "top": 328,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#4a8397"
              },
              {
                "text": "+97% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 536,
            "top": 480,
            "anchor": "end",
            "lineGap": 8,
            "lines": [
              {
                "text": "Data Center",
                "size": 40,
                "weight": 800,
                "color": "#4a8397"
              },
              {
                "text": "34% operating margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+9pp Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "client": {
        "blocks": [
          {
            "x": 602,
            "top": 704,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#e26301"
              },
              {
                "text": "+7% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 519,
            "top": 817,
            "anchor": "end",
            "lineGap": 8,
            "lines": [
              {
                "text": "Client",
                "size": 40,
                "weight": 800,
                "color": "#e26301"
              }
            ]
          },
          {
            "x": 519,
            "top": 876,
            "anchor": "end",
            "lineGap": 9,
            "lines": [
              {
                "text": "Client and Gaming",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "15% operating margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(6pp) Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "gaming": {
        "blocks": [
          {
            "x": 602,
            "top": 927,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#b1002a"
              },
              {
                "text": "(40%) Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 526,
            "top": 1009.5,
            "anchor": "end",
            "lineGap": 8,
            "lines": [
              {
                "text": "Gaming",
                "size": 40,
                "weight": 800,
                "color": "#b1002a"
              }
            ]
          }
        ]
      },
      "embedded": {
        "blocks": [
          {
            "x": 602,
            "top": 1111,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#0b5366"
              },
              {
                "text": "+29% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 536,
            "top": 1201,
            "anchor": "end",
            "lineGap": 8,
            "lines": [
              {
                "text": "Embedded",
                "size": 40,
                "weight": 800,
                "color": "#0b5366"
              },
              {
                "text": "41% operating margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+8pp Y/Y",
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
            "x": 1037,
            "top": 523,
            "anchor": "middle",
            "lineGap": 10,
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
                "text": "+45% Y/Y",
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
            "x": 1473,
            "top": 386,
            "anchor": "middle",
            "lineGap": 9,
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
                "text": "54% margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+2pp Y/Y",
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
            "x": 1476,
            "top": 1138,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Cost of",
                "size": 36,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "revenue",
                "size": 36,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 35,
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
            "x": 1913,
            "top": 292,
            "anchor": "middle",
            "lineGap": 9,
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
                "text": "21% margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+7pp Y/Y",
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
            "x": 1913,
            "top": 855,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Operating",
                "size": 36,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "expenses",
                "size": 36,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 35,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "tax_benefit": {
        "blocks": [
          {
            "x": 2242,
            "top": 509,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Tax benefit",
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
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2512,
            "top": 369,
            "anchor": "middle",
            "lineGap": 9,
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
                "text": "20% margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+9pp Y/Y",
                "size": 29,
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
            "x": 2512,
            "top": 593,
            "anchor": "middle",
            "lineGap": 10,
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
            ]
          }
        ]
      },
      "rnd": {
        "blocks": [
          {
            "x": 2512,
            "top": 754,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Research &",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "Development",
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
                "text": "21% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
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
      "sga": {
        "blocks": [
          {
            "x": 2512,
            "top": 956,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Sales, General",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "& Admin",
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
                "text": "10% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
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
      "amortization": {
        "blocks": [
          {
            "x": 2512,
            "top": 1168,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Amortization",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "of intangibles",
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
                "text": "2% of revenue",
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
            ]
          }
        ]
      }
    }
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "titleColor": "#155077",
    "noteColor": "#666666",
    "palette": {
      "source": {
        "node": "#4a8397",
        "label": "#4a8397"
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
      "source": "#a6c0c9",
      "hub": null,
      "profit": "#99cd99",
      "cost": "#e08585"
    },
    "linkOpacity": 1,
    "nodeRadius": 0,
    "type": {
      "name": 40,
      "value": 39,
      "note": 29,
      "lineGap": 8
    },
    "interfaceAudit": {
      "mode": "error"
    }
  },
  "annotationsSvg": "\n    <g font-family=\"Montserrat,Arial,sans-serif\">\n      \n    <svg data-typography-role=\"brand\" x=\"61\" y=\"373\" width=\"171\" height=\"307\" viewBox=\"0 0 197 325\" overflow=\"visible\">\n      \n    <defs>\n      <linearGradient id=\"amd-epyc-ring\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"1\">\n        <stop offset=\"0\" stop-color=\"#80c8dc\"/>\n        <stop offset=\"1\" stop-color=\"#006278\"/>\n      </linearGradient>\n      <linearGradient id=\"amd-chip-face\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"1\">\n        <stop offset=\"0\" stop-color=\"#f2f2f2\"/>\n        <stop offset=\"1\" stop-color=\"#b9bfc3\"/>\n      </linearGradient>\n      <linearGradient id=\"amd-chip-die\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"1\">\n        <stop offset=\"0\" stop-color=\"#1a3f4f\"/>\n        <stop offset=\"0.5\" stop-color=\"#1d7c88\"/>\n        <stop offset=\"1\" stop-color=\"#4a2a33\"/>\n      </linearGradient>\n    </defs>\n    <g transform=\"translate(12 0)\">\n      <circle cx=\"72\" cy=\"72\" r=\"55\" fill=\"none\" stroke=\"url(#amd-epyc-ring)\" stroke-width=\"16\"/>\n      <path d=\"M32 28L46 42M104 27L91 42M30 116L46 101M113 113L98 99\" stroke=\"#f2f2f2\" stroke-width=\"11\" stroke-linecap=\"square\"/>\n      <path d=\"M17 72H0M144 72H160\" stroke=\"#050505\" stroke-width=\"8\"/>\n      <text x=\"72\" y=\"86\" text-anchor=\"middle\" font-family=\"Arial Black,Arial,Helvetica,sans-serif\" font-size=\"47\" font-weight=\"900\" fill=\"#050505\" textLength=\"126\" lengthAdjust=\"spacingAndGlyphs\">EPYC</text>\n    </g>\n    <g transform=\"translate(8 150)\">\n      <rect x=\"79\" y=\"41\" width=\"88\" height=\"98\" fill=\"#2f3f49\" opacity=\"0.9\"/>\n      <rect x=\"93\" y=\"54\" width=\"58\" height=\"73\" fill=\"url(#amd-chip-die)\" stroke=\"#597b86\" stroke-width=\"4\"/>\n      <g opacity=\"0.5\" stroke=\"#d48132\" stroke-width=\"1.3\">\n        <path d=\"M99 57V124\"/><path d=\"M105 57V124\"/><path d=\"M111 57V124\"/><path d=\"M117 57V124\"/><path d=\"M123 57V124\"/><path d=\"M129 57V124\"/><path d=\"M135 57V124\"/><path d=\"M141 57V124\"/>\n        <path d=\"M96 62H151\"/><path d=\"M96 69H151\"/><path d=\"M96 76H151\"/><path d=\"M96 83H151\"/><path d=\"M96 90H151\"/><path d=\"M96 97H151\"/><path d=\"M96 104H151\"/><path d=\"M96 111H151\"/><path d=\"M96 118H151\"/>\n      </g>\n      <rect x=\"0\" y=\"0\" width=\"116\" height=\"92\" rx=\"3\" fill=\"url(#amd-chip-face)\" stroke=\"#546a72\" stroke-width=\"4\"/>\n      <text x=\"58\" y=\"45\" text-anchor=\"middle\" font-family=\"Arial Black,Arial,Helvetica,sans-serif\" font-size=\"17\" font-weight=\"900\" fill=\"#707070\">AMD</text>\n      <text x=\"58\" y=\"67\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"#545454\">INSTINCT</text>\n      <path d=\"M83 29H101V47H92V38H83Z\" fill=\"#6a6a6a\"/>\n    </g>\n  \n    </svg>\n      \n    <svg data-typography-role=\"brand\" x=\"34\" y=\"758\" width=\"203\" height=\"124\" viewBox=\"0 0 232 139\" overflow=\"visible\">\n      \n    <defs>\n      <linearGradient id=\"amd-ryzen-ring\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"1\">\n        <stop offset=\"0\" stop-color=\"#f28a00\"/>\n        <stop offset=\"0.55\" stop-color=\"#c92a1e\"/>\n        <stop offset=\"1\" stop-color=\"#8c0a12\"/>\n      </linearGradient>\n    </defs>\n    <path d=\"M117 15A53 53 0 1 1 69 102\" fill=\"none\" stroke=\"url(#amd-ryzen-ring)\" stroke-width=\"18\" stroke-linecap=\"round\"/>\n    <path d=\"M82 17A53 53 0 0 1 142 49\" fill=\"none\" stroke=\"#ef7d00\" stroke-width=\"18\" stroke-linecap=\"round\"/>\n    <text x=\"0\" y=\"82\" font-family=\"Arial Black,Arial,Helvetica,sans-serif\" font-size=\"58\" font-weight=\"900\" fill=\"#050505\" textLength=\"226\" lengthAdjust=\"spacingAndGlyphs\">RYZEN</text>\n  \n    </svg>\n      \n    <svg data-typography-role=\"brand\" x=\"63\" y=\"968\" width=\"170\" height=\"139\" viewBox=\"0 0 195 160\" overflow=\"visible\">\n      \n    <defs>\n      <linearGradient id=\"amd-radeon-red\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"1\">\n        <stop offset=\"0\" stop-color=\"#f5422f\"/>\n        <stop offset=\"1\" stop-color=\"#7c0000\"/>\n      </linearGradient>\n    </defs>\n    <path d=\"M16 0H180V126L158 148H0V19Z\" fill=\"#050505\"/>\n    <path d=\"M32 10H143L171 36V44H32Z\" fill=\"#171717\"/>\n    <text x=\"97\" y=\"41\" text-anchor=\"middle\" font-family=\"Arial Black,Arial,Helvetica,sans-serif\" font-size=\"39\" font-weight=\"900\" fill=\"#ffffff\">AMD</text>\n    <path d=\"M134 17H168V51H151V34H134Z\" fill=\"#ffffff\"/>\n    <path d=\"M151 34L168 17V34Z\" fill=\"#171717\"/>\n    <rect x=\"21\" y=\"57\" width=\"146\" height=\"70\" fill=\"url(#amd-radeon-red)\" stroke=\"#470000\" stroke-width=\"4\"/>\n    <g opacity=\"0.18\" stroke=\"#ffffff\" stroke-width=\"1.2\">\n      <path d=\"M29 58L166 127\"/><path d=\"M47 58L166 127\"/><path d=\"M65 58L166 127\"/><path d=\"M83 58L166 127\"/><path d=\"M101 58L166 127\"/><path d=\"M119 58L166 127\"/><path d=\"M137 58L166 127\"/><path d=\"M155 58L166 127\"/>\n      <path d=\"M21 65L167 58\"/><path d=\"M21 77L167 66\"/><path d=\"M21 89L167 74\"/><path d=\"M21 101L167 82\"/><path d=\"M21 113L167 90\"/><path d=\"M21 125L167 98\"/>\n    </g>\n    <text x=\"94\" y=\"95\" text-anchor=\"middle\" font-family=\"Arial Black,Arial,Helvetica,sans-serif\" font-size=\"31\" font-weight=\"900\" fill=\"#ffffff\">RADEON</text>\n    <text x=\"94\" y=\"120\" text-anchor=\"middle\" font-family=\"Arial Black,Arial,Helvetica,sans-serif\" font-size=\"23\" font-weight=\"900\" fill=\"#ffffff\">GRAPHICS</text>\n  \n    </svg>\n      \n    <svg data-typography-role=\"brand\" x=\"54\" y=\"1190\" width=\"199\" height=\"67\" viewBox=\"0 0 226 76\" overflow=\"visible\">\n      \n    <text x=\"0\" y=\"67\" font-family=\"Arial Narrow,Arial,Helvetica,sans-serif\" font-size=\"75\" font-weight=\"400\" textLength=\"226\" lengthAdjust=\"spacingAndGlyphs\" fill=\"#222222\">XILINX</text>\n  \n    </svg>\n    </g>",
  "i18n": {
    "zh": {
      "name": "AMD · 2026 财年第三季度",
      "meta": {
        "title": "AMD 2026 财年第三季度利润表",
        "titleTextLength": 1480,
        "period": "2026 财年第三季度"
      },
      "nodes": {
        "data_center": {
          "label": "数据中心",
          "notes": [
            "同比 +97%",
            "营业利润率 34%",
            "同比 +9 个百分点"
          ]
        },
        "client": {
          "label": "客户端",
          "notes": [
            "同比 +7%",
            "客户端和游戏",
            "营业利润率 15%",
            "同比 (6 个百分点)"
          ]
        },
        "gaming": {
          "label": "游戏",
          "notes": [
            "同比 (40%)"
          ]
        },
        "embedded": {
          "label": "嵌入式",
          "notes": [
            "同比 +29%",
            "营业利润率 41%",
            "同比 +8 个百分点"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +45%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 54%",
            "同比 +2 个百分点"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本"
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 21%",
            "同比 +7 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用"
        },
        "tax_benefit": {
          "label": "所得税收益"
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 20%",
            "同比 +9 个百分点"
          ]
        },
        "other": {
          "label": "其他"
        },
        "rnd": {
          "label": "研发",
          "notes": [
            "占收入 21%",
            "同比 (2 个百分点)"
          ]
        },
        "sga": {
          "label": "销售、一般及行政",
          "notes": [
            "占收入 10%",
            "同比 (2 个百分点)"
          ]
        },
        "amortization": {
          "label": "无形资产摊销",
          "notes": [
            "占收入 2%",
            "同比 (1 个百分点)"
          ]
        }
      },
      "layout": {
        "labels": {
          "data_center": {
            "blocks": [
              {
                "lines": [
                  {
                    "text": "$value"
                  },
                  {
                    "text": "同比 +97%"
                  }
                ]
              },
              {
                "lines": [
                  {
                    "text": "数据中心"
                  },
                  {
                    "text": "营业利润率 34%"
                  },
                  {
                    "text": "同比 +9 个百分点"
                  }
                ]
              }
            ]
          },
          "client": {
            "blocks": [
              {
                "lines": [
                  {
                    "text": "$value"
                  },
                  {
                    "text": "同比 +7%"
                  }
                ]
              },
              {
                "lines": [
                  {
                    "text": "客户端"
                  }
                ]
              },
              {
                "lines": [
                  {
                    "text": "客户端和游戏"
                  },
                  {
                    "text": "营业利润率 15%"
                  },
                  {
                    "text": "同比 (6 个百分点)"
                  }
                ]
              }
            ]
          },
          "gaming": {
            "blocks": [
              {
                "lines": [
                  {
                    "text": "$value"
                  },
                  {
                    "text": "同比 (40%)"
                  }
                ]
              },
              {
                "lines": [
                  {
                    "text": "游戏"
                  }
                ],
                "top": 1015
              }
            ]
          },
          "embedded": {
            "blocks": [
              {
                "lines": [
                  {
                    "text": "$value"
                  },
                  {
                    "text": "同比 +29%"
                  }
                ]
              },
              {
                "lines": [
                  {
                    "text": "嵌入式"
                  },
                  {
                    "text": "营业利润率 41%"
                  },
                  {
                    "text": "同比 +8 个百分点"
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "lines": [
                  {
                    "text": "收入"
                  },
                  {
                    "text": "$value"
                  },
                  {
                    "text": "同比 +45%"
                  }
                ]
              }
            ]
          },
          "gross_profit": {
            "blocks": [
              {
                "lines": [
                  {
                    "text": "毛利润"
                  },
                  {
                    "text": "$value"
                  },
                  {
                    "text": "利润率 54%"
                  },
                  {
                    "text": "同比 +2 个百分点"
                  }
                ]
              }
            ]
          },
          "cost_of_revenue": {
            "blocks": [
              {
                "lines": [
                  {
                    "text": "收入"
                  },
                  {
                    "text": "成本"
                  },
                  {
                    "text": "$value"
                  }
                ]
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "lines": [
                  {
                    "text": "营业利润"
                  },
                  {
                    "text": "$value"
                  },
                  {
                    "text": "利润率 21%"
                  },
                  {
                    "text": "同比 +7 个百分点"
                  }
                ]
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "lines": [
                  {
                    "text": "营业"
                  },
                  {
                    "text": "费用"
                  },
                  {
                    "text": "$value"
                  }
                ]
              }
            ]
          },
          "tax_benefit": {
            "blocks": [
              {
                "lines": [
                  {
                    "text": "所得税收益"
                  },
                  {
                    "text": "$value"
                  }
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "lines": [
                  {
                    "text": "净利润"
                  },
                  {
                    "text": "$value"
                  },
                  {
                    "text": "利润率 20%"
                  },
                  {
                    "text": "同比 +9 个百分点"
                  }
                ]
              }
            ]
          },
          "other": {
            "blocks": [
              {
                "lines": [
                  {
                    "text": "其他"
                  },
                  {
                    "text": "$value"
                  }
                ]
              }
            ]
          },
          "rnd": {
            "blocks": [
              {
                "lines": [
                  {
                    "text": "研究与"
                  },
                  {
                    "text": "开发"
                  },
                  {
                    "text": "$value"
                  },
                  {
                    "text": "占收入 21%"
                  },
                  {
                    "text": "同比 (2 个百分点)"
                  }
                ]
              }
            ]
          },
          "sga": {
            "blocks": [
              {
                "lines": [
                  {
                    "text": "销售、一般"
                  },
                  {
                    "text": "及行政"
                  },
                  {
                    "text": "$value"
                  },
                  {
                    "text": "占收入 10%"
                  },
                  {
                    "text": "同比 (2 个百分点)"
                  }
                ]
              }
            ]
          },
          "amortization": {
            "blocks": [
              {
                "lines": [
                  {
                    "text": "无形资产"
                  },
                  {
                    "text": "摊销"
                  },
                  {
                    "text": "$value"
                  },
                  {
                    "text": "占收入 2%"
                  },
                  {
                    "text": "同比 (1 个百分点)"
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
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
