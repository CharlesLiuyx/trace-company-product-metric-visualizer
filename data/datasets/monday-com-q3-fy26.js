(function () {
  const d = {
  "key": "monday-com-q3-fy26",
  "name": "Monday.com · Q3 FY26",
  "meta": {
    "company": "Monday.com",
    "title": "Monday.com Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "hidePeriodStamp": true,
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/monday-com-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 197,
    "titleSize": 122,
    "titleWeight": 800,
    "titleTextLength": 2460,
    "logoSvg": "  <rect x=\"52\" y=\"34\" width=\"75\" height=\"166\" rx=\"37.5\" transform=\"rotate(32 89.5 117)\" fill=\"#ff285f\"/>\n  <rect x=\"180\" y=\"34\" width=\"75\" height=\"166\" rx=\"37.5\" transform=\"rotate(32 217.5 117)\" fill=\"#ffcc00\"/>\n  <circle cx=\"282\" cy=\"158\" r=\"39\" fill=\"#00c875\"/>\n  <text x=\"24\" y=\"265\" font-family=\"Montserrat,Arial,sans-serif\" font-size=\"53\" font-weight=\"800\" fill=\"#333333\" textLength=\"230\" lengthAdjust=\"spacingAndGlyphs\">monday</text>\n  <text x=\"263\" y=\"265\" font-family=\"Montserrat,Arial,sans-serif\" font-size=\"28\" font-weight=\"700\" fill=\"#333333\">.com</text>",
    "logoX": 30,
    "logoY": 626,
    "logoWidth": 322,
    "logoHeight": 293,
    "logoViewBox": "0 0 335 305"
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "nodeWidth": 72.5,
    "nodeRadius": 0,
    "titleColor": "#155077",
    "noteColor": "#666666",
    "linkOpacity": 1,
    "interfaceAudit": {
      "mode": "error"
    }
  },
  "nodes": [
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 378.0,
      "valueText": "$378M",
      "type": "hub",
      "col": 0,
      "order": 0,
      "color": "#333333",
      "labelColor": "#333333",
      "notes": [
        "+19% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 332.0,
      "valueText": "$332M",
      "type": "profit",
      "col": 1,
      "order": 1,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "88% margin",
        "(1pp) Y/Y"
      ]
    },
    {
      "id": "cost_of_revenue",
      "label": [
        "Cost of",
        "revenue"
      ],
      "value": 45.0,
      "valueText": "($45M)",
      "type": "cost",
      "col": 1,
      "order": 2,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 31.0,
      "valueText": "$31M",
      "type": "profit",
      "col": 2,
      "order": 3,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "8% margin",
        "+9pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": [
        "Operating",
        "expenses"
      ],
      "value": 301.0,
      "valueText": "($301M)",
      "type": "cost",
      "col": 2,
      "order": 4,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 35.0,
      "valueText": "$35M",
      "type": "profit",
      "col": 4,
      "order": 5,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "9% margin",
        "+5pp Y/Y"
      ]
    },
    {
      "id": "interest",
      "label": "Interest",
      "value": 13.0,
      "valueText": "$13M",
      "type": "profit",
      "col": 3,
      "order": 6,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": []
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 9.0,
      "valueText": "($9M)",
      "type": "cost",
      "col": 4,
      "order": 7,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "sm",
      "label": "S&M",
      "value": 149.0,
      "valueText": "($149M)",
      "type": "cost",
      "col": 4,
      "order": 8,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "40% of revenue",
        "(13pp) Y/Y"
      ]
    },
    {
      "id": "rd",
      "label": "R&D",
      "value": 86.0,
      "valueText": "($86M)",
      "type": "cost",
      "col": 4,
      "order": 9,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "23% of revenue",
        "(2pp) Y/Y"
      ]
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 56.0,
      "valueText": "($56M)",
      "type": "cost",
      "col": 4,
      "order": 10,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "15% of revenue",
        "+3pp Y/Y"
      ]
    },
    {
      "id": "restructuring",
      "label": "Restructuring",
      "value": 10.0,
      "valueText": "($10M)",
      "type": "cost",
      "col": 4,
      "order": 11,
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
      "source": "revenue",
      "target": "gross_profit",
      "value": 332,
      "sourceWidth": 308,
      "targetWidth": 307.5,
      "y0": 791.0,
      "y1": 702.25,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 45,
      "sourceWidth": 41.5,
      "targetWidth": 42,
      "y0": 965.75,
      "y1": 1050.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 31,
      "sourceWidth": 28.5,
      "targetWidth": 28.5,
      "y0": 562.75,
      "y1": 450.75,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 301,
      "sourceWidth": 279,
      "targetWidth": 278.0,
      "y0": 716.5,
      "y1": 809.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 22,
      "sourceWidth": 20.5,
      "targetWidth": 21,
      "y0": 446.75,
      "y1": 363.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 9,
      "sourceWidth": 8,
      "targetWidth": 8,
      "y0": 461.0,
      "y1": 577.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "interest",
      "target": "net_profit",
      "value": 13,
      "sourceWidth": 11,
      "targetWidth": 12,
      "y0": 423.5,
      "y1": 380.0,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 149,
      "sourceWidth": 137.5,
      "targetWidth": 138,
      "y0": 739.25,
      "y1": 768.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "rd",
      "value": 86,
      "sourceWidth": 79.5,
      "targetWidth": 80,
      "y0": 847.75,
      "y1": 984.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 56,
      "sourceWidth": 51.5,
      "targetWidth": 52,
      "y0": 913.25,
      "y1": 1154.0,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "restructuring",
      "value": 10,
      "sourceWidth": 9.5,
      "targetWidth": 9.5,
      "y0": 943.75,
      "y1": 1300.75,
      "sourceOrder": 3,
      "targetOrder": 0,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "nodes": {
      "revenue": {
        "x": 414,
        "y": 637,
        "width": 72.5,
        "height": 349.5
      },
      "gross_profit": {
        "x": 1036.5,
        "y": 548.5,
        "width": 72.5,
        "height": 307.5
      },
      "cost_of_revenue": {
        "x": 1036.5,
        "y": 1029,
        "width": 72.5,
        "height": 42
      },
      "operating_profit": {
        "x": 1659.5,
        "y": 436.5,
        "width": 72.5,
        "height": 28.5
      },
      "operating_expenses": {
        "x": 1659.5,
        "y": 670.5,
        "width": 72.5,
        "height": 278.0
      },
      "net_profit": {
        "x": 2282.5,
        "y": 353,
        "width": 72.5,
        "height": 33
      },
      "interest": {
        "x": 2150,
        "y": 418,
        "width": 72.5,
        "height": 11
      },
      "tax": {
        "x": 2282.5,
        "y": 573,
        "width": 72.5,
        "height": 8
      },
      "sm": {
        "x": 2282.5,
        "y": 699,
        "width": 72.5,
        "height": 138
      },
      "rd": {
        "x": 2282.5,
        "y": 944,
        "width": 72.5,
        "height": 80
      },
      "ga": {
        "x": 2282.5,
        "y": 1128,
        "width": 72.5,
        "height": 52
      },
      "restructuring": {
        "x": 2282.5,
        "y": 1296,
        "width": 72.5,
        "height": 9.5
      }
    },
    "labels": {
      "revenue": {
        "blocks": [
          {
            "x": 453,
            "top": 483,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800,
                "color": "#333333"
              }
            ]
          },
          {
            "x": 453,
            "top": 536,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#333333"
              }
            ]
          },
          {
            "x": 453,
            "top": 590,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+19% Y/Y",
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
            "x": 1077,
            "top": 357,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Gross profit",
                "size": 40,
                "weight": 800,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 1077,
            "top": 410,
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
            "x": 1077,
            "top": 465,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "88% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 1077,
            "top": 504,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "(1pp) Y/Y",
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
            "x": 1073,
            "top": 1084,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Cost of",
                "size": 38,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1073,
            "top": 1133,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "revenue",
                "size": 38,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1073,
            "top": 1185,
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
      "operating_profit": {
        "blocks": [
          {
            "x": 1698,
            "top": 247,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Operating profit",
                "size": 40,
                "weight": 800,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 1698,
            "top": 301,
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
            "x": 1698,
            "top": 354,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "8% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 1698,
            "top": 393,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+9pp Y/Y",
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
            "x": 1694,
            "top": 959,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Operating",
                "size": 42,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1694,
            "top": 1015,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "expenses",
                "size": 42,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1694,
            "top": 1074,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 42,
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
            "x": 2483,
            "top": 285,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Net profit",
                "size": 40,
                "weight": 800,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 2483,
            "top": 337,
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
            "x": 2483,
            "top": 391,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "9% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2483,
            "top": 430,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+5pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "interest": {
        "blocks": [
          {
            "x": 2185,
            "top": 439,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Interest",
                "size": 32,
                "weight": 800,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 2185,
            "top": 480,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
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
      "tax": {
        "blocks": [
          {
            "x": 2480,
            "top": 526,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Tax",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2480,
            "top": 568,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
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
      "sm": {
        "blocks": [
          {
            "x": 2488,
            "top": 702,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "S&M",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2488,
            "top": 746,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2488,
            "top": 788,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "40% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2488,
            "top": 826,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "(13pp) Y/Y",
                "size": 28,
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
            "x": 2488,
            "top": 876,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "R&D",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2488,
            "top": 920,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2488,
            "top": 962,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "23% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2488,
            "top": 1001,
            "anchor": "middle",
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
      "ga": {
        "blocks": [
          {
            "x": 2488,
            "top": 1053,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "G&A",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2488,
            "top": 1097,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2488,
            "top": 1140,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "15% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2488,
            "top": 1178,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+3pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "restructuring": {
        "blocks": [
          {
            "x": 2488,
            "top": 1227,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Restructuring",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2488,
            "top": 1271,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2488,
            "top": 1314,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "3% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2488,
            "top": 1352,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+2pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      }
    },
    "scale": 0.925
  },
  "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\"><rect x=\"45\" y=\"1145\" width=\"294\" height=\"151\" rx=\"36\" fill=\"#333333\"/><rect x=\"350\" y=\"1145\" width=\"348\" height=\"152\" rx=\"36\" fill=\"#333333\"/><text x=\"176\" y=\"1212\" text-anchor=\"end\" font-size=\"29\" font-weight=\"700\" fill=\"#ffffff\">NDR</text><text x=\"191\" y=\"1212\" text-anchor=\"start\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"ndr\">108%</text><text x=\"218\" y=\"1252\" text-anchor=\"end\" font-size=\"27\" font-weight=\"700\" fill=\"#ffffff\">10+ users</text><text x=\"227\" y=\"1252\" text-anchor=\"start\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"ndr_10_users\">112%</text><text x=\"524\" y=\"1213\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ffffff\">Customers&gt; $50K+</text><text x=\"469\" y=\"1254\" text-anchor=\"end\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"customers_50k\">5,038</text><text x=\"482\" y=\"1254\" text-anchor=\"start\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\">+26% Y/Y</text><text x=\"373\" y=\"1333\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"400\" fill=\"#666666\">NDR = Net Dollar Retention</text></g>",
  "operatingMetrics": [
    {
      "id": "ndr",
      "value": "108",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "108%"
    },
    {
      "id": "ndr_10_users",
      "value": "112",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "112%"
    },
    {
      "id": "customers_50k",
      "value": "5038",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "5,038"
    }
  ],
  "i18n": {
    "preservedAnnotationText": [
      "monday",
      "NDR"
    ],
    "zh": {
      "name": "Monday.com · 2026 财年第三季度",
      "meta": {
        "title": "Monday.com 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "titleTextLength": 2200,
        "titleSize": 108
      },
      "nodes": {
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +19%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 88%",
            "同比 (1 个百分点)"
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
            "利润率 8%",
            "同比 +9 个百分点"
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
            "利润率 9%",
            "同比 +5 个百分点"
          ]
        },
        "interest": {
          "label": "利息收入",
          "notes": []
        },
        "tax": {
          "label": "所得税",
          "notes": []
        },
        "sm": {
          "label": "销售与市场",
          "notes": [
            "占收入 40%",
            "同比 (13 个百分点)"
          ]
        },
        "rd": {
          "label": "研发",
          "notes": [
            "占收入 23%",
            "同比 (2 个百分点)"
          ]
        },
        "ga": {
          "label": "一般及行政",
          "notes": [
            "占收入 15%",
            "同比 +3 个百分点"
          ]
        },
        "restructuring": {
          "label": "重组",
          "notes": [
            "占收入 3%",
            "同比 +2 个百分点"
          ]
        }
      },
      "layout": {
        "labels": {
          "revenue": {
            "blocks": [
              {
                "x": 453,
                "top": 483,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#333333"
                  }
                ]
              },
              {
                "x": 453,
                "top": 536,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#333333"
                  }
                ]
              },
              {
                "x": 453,
                "top": 590,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +19%",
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
                "x": 1077,
                "top": 357,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 40,
                    "weight": 800,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 1077,
                "top": 410,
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
                "x": 1077,
                "top": 465,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "利润率 88%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 1077,
                "top": 504,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 (1 个百分点)",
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
                "x": 1073,
                "top": 1084,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "收入",
                    "size": 38,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1073,
                "top": 1133,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "成本",
                    "size": 38,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1073,
                "top": 1185,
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
          "operating_profit": {
            "blocks": [
              {
                "x": 1698,
                "top": 247,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 40,
                    "weight": 800,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 1698,
                "top": 301,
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
                "x": 1698,
                "top": 354,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "利润率 8%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 1698,
                "top": 393,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +9 个百分点",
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
                "x": 1694,
                "top": 959,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "营业",
                    "size": 42,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1694,
                "top": 1015,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "费用",
                    "size": 42,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1694,
                "top": 1074,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 42,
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
                "x": 2483,
                "top": 285,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "净利润",
                    "size": 40,
                    "weight": 800,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 2483,
                "top": 337,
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
                "x": 2483,
                "top": 391,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "利润率 9%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2483,
                "top": 430,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +5 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "interest": {
            "blocks": [
              {
                "x": 2185,
                "top": 439,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "利息收入",
                    "size": 32,
                    "weight": 800,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 2185,
                "top": 480,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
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
          "tax": {
            "blocks": [
              {
                "x": 2480,
                "top": 526,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "所得税",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2480,
                "top": 568,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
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
          "sm": {
            "blocks": [
              {
                "x": 2488,
                "top": 702,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "销售与市场",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2488,
                "top": 746,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2488,
                "top": 788,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 40%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2488,
                "top": 826,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 (13 个百分点)",
                    "size": 28,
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
                "x": 2488,
                "top": 876,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "研发",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2488,
                "top": 920,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2488,
                "top": 962,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 23%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2488,
                "top": 1001,
                "anchor": "middle",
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
          "ga": {
            "blocks": [
              {
                "x": 2488,
                "top": 1053,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "一般及行政",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2488,
                "top": 1097,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2488,
                "top": 1140,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 15%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2488,
                "top": 1178,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +3 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "restructuring": {
            "blocks": [
              {
                "x": 2488,
                "top": 1227,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "重组",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2488,
                "top": 1271,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2488,
                "top": 1314,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 3%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2488,
                "top": 1352,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +2 个百分点",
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
      "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\"><rect x=\"45\" y=\"1145\" width=\"294\" height=\"151\" rx=\"36\" fill=\"#333333\"/><rect x=\"350\" y=\"1145\" width=\"348\" height=\"152\" rx=\"36\" fill=\"#333333\"/><text x=\"176\" y=\"1212\" text-anchor=\"end\" font-size=\"29\" font-weight=\"700\" fill=\"#ffffff\">净留存率</text><text x=\"191\" y=\"1212\" text-anchor=\"start\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"ndr\">108%</text><text x=\"218\" y=\"1252\" text-anchor=\"end\" font-size=\"27\" font-weight=\"700\" fill=\"#ffffff\">10+ 用户</text><text x=\"227\" y=\"1252\" text-anchor=\"start\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"ndr_10_users\">112%</text><text x=\"524\" y=\"1213\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ffffff\">超过 $50K+ 的客户</text><text x=\"469\" y=\"1254\" text-anchor=\"end\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"customers_50k\">5,038</text><text x=\"482\" y=\"1254\" text-anchor=\"start\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\">同比 +26%</text><text x=\"373\" y=\"1333\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"400\" fill=\"#666666\">NDR = 净金额留存率</text></g>"
    }
  }
};
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
