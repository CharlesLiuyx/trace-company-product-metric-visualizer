(function () {
  const d = {
  "key": "toast-q3-fy26",
  "name": "Toast · Q3 FY26",
  "company": "Toast",
  "meta": {
    "company": "Toast",
    "title": "Toast Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Ending Sep. 2026",
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/toast-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333,
    "titleY": 199,
    "titleSize": 125,
    "titleWeight": 800,
    "hidePeriodStamp": true,
    "logoWidth": 593,
    "logoHeight": 155,
    "logoY": 254,
    "logoViewBox": "18 12 593 155",
    "logoSvg": "\n    <path transform=\"translate(11 13) scale(1.035 0.90)\" fill=\"#ff4c00\" fill-rule=\"evenodd\" d=\"M20 162C6 139 7 92 19 63C5 51 9 31 28 18C59-3 119 0 145 22C159 34 160 51 147 63C159 91 159 137 145 160C111 171 52 172 20 162ZM37 143C28 119 29 86 38 66C31 57 31 48 39 40C59 24 109 24 128 40C137 48 136 57 129 66C138 88 138 121 130 142C105 150 62 151 37 143Z\"/>\n    <text x=\"187\" y=\"155\" font-family=\"Montserrat,Arial,sans-serif\" font-size=\"170\" font-weight=\"800\" fill=\"#ff4c00\" textLength=\"421\" lengthAdjust=\"spacingAndGlyphs\">toast</text>",
    "titleTextLength": 2058,
    "logoX": 538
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
    "palette": {
      "source": {
        "node": "#ff4c00",
        "label": "#ff4c00"
      },
      "hub": {
        "node": "#ff4c00",
        "label": "#ff4c00"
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
      "source": "#f7a685",
      "hub": "#f7a685",
      "profit": "#99cd99",
      "cost": "#e08585"
    },
    "linkOpacity": 1,
    "labelYOffset": 0,
    "type": {
      "name": 40,
      "value": 39,
      "note": 29,
      "lineGap": 9
    }
  },
  "nodes": [
    {
      "id": "subscription_services",
      "col": 0,
      "order": 0,
      "type": "source",
      "label": "Subscription services",
      "value": 317,
      "valueText": "$317M",
      "notes": [
        "+30% Y/Y"
      ],
      "color": "#ff4c00",
      "labelColor": "#ff4c00",
      "linkTint": "#f7a685"
    },
    {
      "id": "financial_technology_solutions",
      "col": 0,
      "order": 1,
      "type": "source",
      "label": "Financial technology solutions",
      "value": 1619,
      "valueText": "$1,619M",
      "notes": [
        "+20% Y/Y"
      ],
      "color": "#ff4c00",
      "labelColor": "#ff4c00",
      "linkTint": "#f7a685"
    },
    {
      "id": "hardware_professional_services",
      "col": 0,
      "order": 2,
      "type": "source",
      "label": "Hardware and professional services",
      "value": 45,
      "valueText": "$45M",
      "notes": [
        "+2% Y/Y"
      ],
      "color": "#ff4c00",
      "labelColor": "#ff4c00",
      "linkTint": "#f7a685"
    },
    {
      "id": "revenue",
      "col": 1,
      "order": 0,
      "type": "hub",
      "label": "Revenue",
      "value": 1981,
      "valueText": "$1,981M",
      "notes": [
        "+21% Y/Y"
      ],
      "color": "#ff4c00",
      "labelColor": "#ff4c00",
      "linkTint": "#f7a685"
    },
    {
      "id": "gross_profit",
      "col": 2,
      "order": 0,
      "type": "profit",
      "label": "Gross profit",
      "value": 543,
      "valueText": "$543M",
      "notes": [
        "27% margin",
        "+1pp Y/Y"
      ],
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "linkTint": "#99cd99"
    },
    {
      "id": "cost_of_revenue",
      "col": 2,
      "order": 1,
      "type": "cost",
      "label": "Cost of revenue",
      "value": 1438,
      "valueText": "($1,438M)",
      "notes": [],
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    },
    {
      "id": "operating_profit",
      "col": 3,
      "order": 0,
      "type": "profit",
      "label": "Operating profit",
      "value": 165,
      "valueText": "$165M",
      "notes": [
        "8% margin",
        "+3pp Y/Y"
      ],
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "linkTint": "#99cd99"
    },
    {
      "id": "operating_expenses",
      "col": 3,
      "order": 1,
      "type": "cost",
      "label": "Operating expenses",
      "value": 378,
      "valueText": "($378M)",
      "notes": [],
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    },
    {
      "id": "other",
      "col": 4,
      "order": 0,
      "type": "profit",
      "label": "Other",
      "value": 11,
      "valueText": "$11M",
      "notes": [],
      "color": "#38a438",
      "labelColor": "#008f51",
      "linkTint": "#99cd99"
    },
    {
      "id": "net_profit",
      "col": 5,
      "order": 0,
      "type": "profit",
      "label": "Net profit",
      "value": 168,
      "valueText": "$168M",
      "notes": [
        "8% margin",
        "+2pp Y/Y"
      ],
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "linkTint": "#99cd99"
    },
    {
      "id": "tax",
      "col": 5,
      "order": 1,
      "type": "cost",
      "label": "Tax",
      "value": 7,
      "valueText": "($7M)",
      "notes": [],
      "color": "#e6abab",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    },
    {
      "id": "sm",
      "col": 5,
      "order": 2,
      "type": "cost",
      "label": "S&M",
      "value": 171,
      "valueText": "($171M)",
      "notes": [
        "9% of revenue",
        "(0pp) Y/Y"
      ],
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    },
    {
      "id": "rnd",
      "col": 5,
      "order": 3,
      "type": "cost",
      "label": "R&D",
      "value": 103,
      "valueText": "($103M)",
      "notes": [
        "5% of revenue",
        "(1pp) Y/Y"
      ],
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    },
    {
      "id": "ga",
      "col": 5,
      "order": 4,
      "type": "cost",
      "label": "G&A",
      "value": 98,
      "valueText": "($98M)",
      "notes": [
        "5% of revenue",
        "(1pp) Y/Y"
      ],
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    },
    {
      "id": "restructuring",
      "col": 5,
      "order": 5,
      "type": "cost",
      "label": "Restructuring",
      "value": 6,
      "valueText": "($6M)",
      "notes": [
        "0% of revenue",
        "New"
      ],
      "color": "#bc8282",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    }
  ],
  "links": [
    {
      "source": "subscription_services",
      "target": "revenue",
      "value": 317,
      "width": 52,
      "sourceWidth": 52,
      "targetWidth": 52.5,
      "y0": 428.0,
      "y1": 667.75,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "financial_technology_solutions",
      "target": "revenue",
      "value": 1619,
      "width": 267,
      "sourceWidth": 267,
      "targetWidth": 267,
      "y0": 750.5,
      "y1": 827.5,
      "sourceOrder": 0,
      "targetOrder": 1
    },
    {
      "source": "hardware_professional_services",
      "target": "revenue",
      "value": 45,
      "width": 8,
      "sourceWidth": 8,
      "targetWidth": 7,
      "y0": 1040.0,
      "y1": 964.5,
      "sourceOrder": 0,
      "targetOrder": 2
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 543,
      "width": 89.5,
      "sourceWidth": 89.5,
      "targetWidth": 91,
      "y0": 686.25,
      "y1": 569.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 1438,
      "width": 237,
      "sourceWidth": 237,
      "targetWidth": 238,
      "y0": 849.5,
      "y1": 949.0,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 165,
      "width": 27,
      "sourceWidth": 27,
      "targetWidth": 28,
      "y0": 537.5,
      "y1": 449.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 378,
      "width": 64,
      "sourceWidth": 64,
      "targetWidth": 63,
      "y0": 583.0,
      "y1": 709.5,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 158,
      "width": 26,
      "sourceWidth": 26,
      "targetWidth": 26,
      "y0": 448.0,
      "y1": 362.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "other",
      "target": "net_profit",
      "value": 11,
      "width": 2,
      "sourceWidth": 2,
      "targetWidth": 2,
      "y0": 420.0,
      "y1": 376.0,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#99cd99",
      "curve": {
        "x0": 2203,
        "x1": 2234,
        "c1x": 2227,
        "c1y": 420.0,
        "c2x": 2210,
        "c2y": 376.0
      }
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 7,
      "width": 2,
      "sourceWidth": 2,
      "targetWidth": 2,
      "y0": 462.0,
      "y1": 610.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "curve": {
        "x0": 1840,
        "x1": 2234,
        "c1x": 1995,
        "c1y": 462.0,
        "c2x": 2080,
        "c2y": 610.0
      }
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 171,
      "width": 28,
      "sourceWidth": 28,
      "targetWidth": 28,
      "y0": 692.0,
      "y1": 735.0,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 103,
      "width": 17,
      "sourceWidth": 17,
      "targetWidth": 17,
      "y0": 714.5,
      "y1": 898.5,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 98,
      "width": 16,
      "sourceWidth": 16,
      "targetWidth": 17,
      "y0": 731.0,
      "y1": 1064.5,
      "sourceOrder": 2,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "restructuring",
      "value": 6,
      "width": 2,
      "sourceWidth": 2,
      "targetWidth": 2,
      "y0": 740.0,
      "y1": 1241.0,
      "sourceOrder": 3,
      "targetOrder": 0,
      "curve": {
        "x0": 1840,
        "x1": 2234,
        "c1x": 2019,
        "c1y": 740.0,
        "c2x": 2055,
        "c2y": 1241.0
      }
    }
  ],
  "layout": {
    "scale": 0.16481574962140333,
    "nodes": {
      "subscription_services": {
        "x": 366,
        "y": 402,
        "width": 73,
        "height": 52
      },
      "financial_technology_solutions": {
        "x": 366,
        "y": 617,
        "width": 73,
        "height": 267
      },
      "hardware_professional_services": {
        "x": 366,
        "y": 1036,
        "width": 73,
        "height": 8
      },
      "revenue": {
        "x": 833,
        "y": 641.5,
        "width": 73,
        "height": 326.5
      },
      "gross_profit": {
        "x": 1300,
        "y": 524,
        "width": 73,
        "height": 91
      },
      "cost_of_revenue": {
        "x": 1300,
        "y": 830,
        "width": 73,
        "height": 238
      },
      "operating_profit": {
        "x": 1767,
        "y": 435,
        "width": 73,
        "height": 28
      },
      "operating_expenses": {
        "x": 1767,
        "y": 678,
        "width": 73,
        "height": 63
      },
      "other": {
        "x": 2130,
        "y": 419,
        "width": 73,
        "height": 2
      },
      "net_profit": {
        "x": 2234,
        "y": 349,
        "width": 73,
        "height": 28
      },
      "tax": {
        "x": 2234,
        "y": 609,
        "width": 73,
        "height": 2
      },
      "sm": {
        "x": 2234,
        "y": 721,
        "width": 73,
        "height": 28
      },
      "rnd": {
        "x": 2234,
        "y": 890,
        "width": 73,
        "height": 17
      },
      "ga": {
        "x": 2234,
        "y": 1056,
        "width": 73,
        "height": 17
      },
      "restructuring": {
        "x": 2234,
        "y": 1240,
        "width": 73,
        "height": 2
      }
    },
    "labels": {
      "subscription_services": {
        "blocks": [
          {
            "x": 402,
            "top": 309,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+30% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "anchor": "middle",
            "lineGap": 8
          },
          {
            "x": 307,
            "top": 398,
            "lines": [
              {
                "text": "Subscription",
                "size": 40,
                "weight": 800
              },
              {
                "text": "services",
                "size": 40,
                "weight": 800
              }
            ],
            "anchor": "end",
            "lineGap": 11,
            "semanticRole": "source-positioned-side-label"
          }
        ]
      },
      "financial_technology_solutions": {
        "blocks": [
          {
            "x": 402,
            "top": 523,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+20% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "anchor": "middle",
            "lineGap": 8
          },
          {
            "x": 294,
            "top": 675,
            "lines": [
              {
                "text": "Financial",
                "size": 40,
                "weight": 800
              },
              {
                "text": "technology",
                "size": 40,
                "weight": 800
              },
              {
                "text": "solutions",
                "size": 40,
                "weight": 800
              }
            ],
            "anchor": "end",
            "lineGap": 11,
            "semanticRole": "source-positioned-side-label"
          }
        ]
      },
      "hardware_professional_services": {
        "blocks": [
          {
            "x": 402,
            "top": 941,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+2% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "anchor": "middle",
            "lineGap": 8
          },
          {
            "x": 323,
            "top": 967,
            "lines": [
              {
                "text": "Hardware and",
                "size": 40,
                "weight": 800
              },
              {
                "text": "professional",
                "size": 40,
                "weight": 800
              },
              {
                "text": "services",
                "size": 40,
                "weight": 800
              }
            ],
            "anchor": "end",
            "lineGap": 11,
            "semanticRole": "source-positioned-side-label"
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 869,
            "top": 495,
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
                "text": "+21% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "anchor": "middle",
            "lineGap": 8
          }
        ]
      },
      "gross_profit": {
        "blocks": [
          {
            "x": 1336,
            "top": 341,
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
                "text": "27% margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+1pp Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "anchor": "middle",
            "lineGap": 8
          }
        ]
      },
      "cost_of_revenue": {
        "blocks": [
          {
            "x": 1333,
            "top": 1084,
            "lines": [
              {
                "text": "Cost of",
                "size": 33,
                "weight": 800
              },
              {
                "text": "revenue",
                "size": 33,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 34,
                "weight": 400
              }
            ],
            "anchor": "middle",
            "lineGap": 8
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1804,
            "top": 251,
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
                "text": "8% margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+3pp Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "anchor": "middle",
            "lineGap": 8
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1804,
            "top": 760,
            "lines": [
              {
                "text": "Operating",
                "size": 34,
                "weight": 800
              },
              {
                "text": "expenses",
                "size": 34,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 34,
                "weight": 400
              }
            ],
            "anchor": "middle",
            "lineGap": 8
          }
        ]
      },
      "other": {
        "blocks": [
          {
            "x": 2164,
            "top": 439,
            "lines": [
              {
                "text": "Other",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              }
            ],
            "anchor": "middle",
            "lineGap": 8
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2427,
            "top": 313,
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
                "text": "8% margin",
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
            ],
            "anchor": "middle",
            "lineGap": 8
          }
        ]
      },
      "tax": {
        "blocks": [
          {
            "x": 2427,
            "top": 574,
            "lines": [
              {
                "text": "Tax",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              }
            ],
            "anchor": "middle",
            "lineGap": 8
          }
        ]
      },
      "sm": {
        "blocks": [
          {
            "x": 2427,
            "top": 689,
            "lines": [
              {
                "text": "S&M",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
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
            "anchor": "middle",
            "lineGap": 8
          }
        ]
      },
      "rnd": {
        "blocks": [
          {
            "x": 2427,
            "top": 866,
            "lines": [
              {
                "text": "R&D",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              },
              {
                "text": "5% of revenue",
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
            "anchor": "middle",
            "lineGap": 8
          }
        ]
      },
      "ga": {
        "blocks": [
          {
            "x": 2427,
            "top": 1032,
            "lines": [
              {
                "text": "G&A",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              },
              {
                "text": "5% of revenue",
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
            "anchor": "middle",
            "lineGap": 8
          }
        ]
      },
      "restructuring": {
        "blocks": [
          {
            "x": 2427,
            "top": 1200,
            "lines": [
              {
                "text": "Restructuring",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              },
              {
                "text": "0% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "New",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "anchor": "middle",
            "lineGap": 8
          }
        ]
      }
    }
  },
  "annotationsSvg": "<g>\n    <g>\n      <rect data-annotation-clearance=\"true\" x=\"193\" y=\"1157\" width=\"221\" height=\"151\" rx=\"31\" fill=\"#ff4b00\"/>\n      <text x=\"303.5\" y=\"1210\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">ARR</text>\n      <text x=\"303.5\" y=\"1250\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"500\" fill=\"#fff\" data-operating-metric=\"arr\">$2.5B</text>\n      <text x=\"303.5\" y=\"1284\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"500\" fill=\"#fff\">+24% Y/Y</text>\n    </g>\n    <g>\n      <rect data-annotation-clearance=\"true\" x=\"436\" y=\"1157\" width=\"240\" height=\"151\" rx=\"31\" fill=\"#ff4b00\"/>\n      <text x=\"556.0\" y=\"1210\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">Locations</text>\n      <text x=\"556.0\" y=\"1250\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"500\" fill=\"#fff\" data-operating-metric=\"locations\">189,000</text>\n      <text x=\"556.0\" y=\"1284\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"500\" fill=\"#fff\">+21% Y/Y</text>\n    </g>\n    <text x=\"225\" y=\"1341\" font-size=\"27\" font-weight=\"500\" fill=\"#666666\">ARR = Annual Recurring Revenue</text>\n  </g>",
  "operatingMetrics": [
    {
      "id": "arr",
      "value": "2.5",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$2.5B"
    },
    {
      "id": "locations",
      "value": "189000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "189,000"
    }
  ],
  "i18n": {
    "zh": {
      "name": "Toast · 2026 财年第三季度",
      "meta": {
        "title": "Toast 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月",
        "titleSize": 112,
        "titleTextLength": 1430
      },
      "annotationsSvg": "<g>\n    <g>\n      <rect data-annotation-clearance=\"true\" x=\"193\" y=\"1157\" width=\"221\" height=\"151\" rx=\"31\" fill=\"#ff4b00\"/>\n      <text x=\"303.5\" y=\"1210\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">ARR</text>\n      <text x=\"303.5\" y=\"1250\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"500\" fill=\"#fff\" data-operating-metric=\"arr\">$2.5B</text>\n      <text x=\"303.5\" y=\"1284\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"500\" fill=\"#fff\">同比 +24%</text>\n    </g>\n    <g>\n      <rect data-annotation-clearance=\"true\" x=\"436\" y=\"1157\" width=\"240\" height=\"151\" rx=\"31\" fill=\"#ff4b00\"/>\n      <text x=\"556.0\" y=\"1210\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">门店数</text>\n      <text x=\"556.0\" y=\"1250\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"500\" fill=\"#fff\" data-operating-metric=\"locations\">189,000</text>\n      <text x=\"556.0\" y=\"1284\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"500\" fill=\"#fff\">同比 +21%</text>\n    </g>\n    <text x=\"225\" y=\"1341\" font-size=\"27\" font-weight=\"500\" fill=\"#666666\">ARR = 年度经常性收入</text>\n  </g>",
      "nodes": {
        "subscription_services": {
          "label": "订阅服务",
          "notes": [
            "同比 +30%"
          ]
        },
        "financial_technology_solutions": {
          "label": "金融科技解决方案",
          "notes": [
            "同比 +20%"
          ]
        },
        "hardware_professional_services": {
          "label": "硬件与专业服务",
          "notes": [
            "同比 +2%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +21%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 27%",
            "同比 +1 个百分点"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本",
          "notes": []
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 8%",
            "同比 +3 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "运营费用",
          "notes": []
        },
        "other": {
          "label": "其他",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 8%",
            "同比 +2 个百分点"
          ]
        },
        "tax": {
          "label": "税费",
          "notes": []
        },
        "sm": {
          "label": "销售与营销",
          "notes": [
            "占收入 9%",
            "同比 0 个百分点"
          ]
        },
        "rnd": {
          "label": "研发",
          "notes": [
            "占收入 5%",
            "同比减少 1 个百分点"
          ]
        },
        "ga": {
          "label": "一般及行政",
          "notes": [
            "占收入 5%",
            "同比减少 1 个百分点"
          ]
        },
        "restructuring": {
          "label": "重组费用",
          "notes": [
            "占收入 0%",
            "新增"
          ]
        }
      },
      "layout": {
        "labels": {
          "subscription_services": {
            "blocks": [
              {
                "x": 402,
                "top": 309,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +30%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "anchor": "middle",
                "lineGap": 8
              },
              {
                "x": 307,
                "top": 420,
                "lines": [
                  {
                    "text": "订阅服务",
                    "size": 40,
                    "weight": 800
                  }
                ],
                "anchor": "end",
                "lineGap": 11,
                "semanticRole": "source-positioned-side-label"
              }
            ]
          },
          "financial_technology_solutions": {
            "blocks": [
              {
                "x": 402,
                "top": 523,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +20%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "anchor": "middle",
                "lineGap": 8
              },
              {
                "x": 294,
                "top": 706,
                "lines": [
                  {
                    "text": "金融科技",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "解决方案",
                    "size": 40,
                    "weight": 800
                  }
                ],
                "anchor": "end",
                "lineGap": 11,
                "semanticRole": "source-positioned-side-label"
              }
            ]
          },
          "hardware_professional_services": {
            "blocks": [
              {
                "x": 402,
                "top": 941,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +2%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "anchor": "middle",
                "lineGap": 8
              },
              {
                "x": 323,
                "top": 986,
                "lines": [
                  {
                    "text": "硬件与",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "专业服务",
                    "size": 40,
                    "weight": 800
                  }
                ],
                "anchor": "end",
                "lineGap": 11,
                "semanticRole": "source-positioned-side-label"
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 869,
                "top": 498,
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
                    "text": "同比 +21%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "anchor": "middle",
                "lineGap": 8
              }
            ]
          },
          "gross_profit": {
            "blocks": [
              {
                "x": 1336,
                "top": 344,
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
                    "text": "利润率 27%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +1 个百分点",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "anchor": "middle",
                "lineGap": 8
              }
            ]
          },
          "cost_of_revenue": {
            "blocks": [
              {
                "x": 1333,
                "top": 1087,
                "lines": [
                  {
                    "text": "收入",
                    "size": 33,
                    "weight": 800
                  },
                  {
                    "text": "成本",
                    "size": 33,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400
                  }
                ],
                "anchor": "middle",
                "lineGap": 8
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1804,
                "top": 254,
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
                    "text": "利润率 8%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +3 个百分点",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "anchor": "middle",
                "lineGap": 8
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "x": 1804,
                "top": 763,
                "lines": [
                  {
                    "text": "运营",
                    "size": 34,
                    "weight": 800
                  },
                  {
                    "text": "费用",
                    "size": 34,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400
                  }
                ],
                "anchor": "middle",
                "lineGap": 8
              }
            ]
          },
          "other": {
            "blocks": [
              {
                "x": 2164,
                "top": 442,
                "lines": [
                  {
                    "text": "其他",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  }
                ],
                "anchor": "middle",
                "lineGap": 8
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2442,
                "top": 316,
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
                    "text": "利润率 8%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +2 个百分点",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "anchor": "middle",
                "lineGap": 8
              }
            ]
          },
          "tax": {
            "blocks": [
              {
                "x": 2442,
                "top": 577,
                "lines": [
                  {
                    "text": "税费",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  }
                ],
                "anchor": "middle",
                "lineGap": 8
              }
            ]
          },
          "sm": {
            "blocks": [
              {
                "x": 2442,
                "top": 692,
                "lines": [
                  {
                    "text": "销售与营销",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  },
                  {
                    "text": "占收入 9%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 0 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "anchor": "middle",
                "lineGap": 8
              }
            ]
          },
          "rnd": {
            "blocks": [
              {
                "x": 2442,
                "top": 869,
                "lines": [
                  {
                    "text": "研发",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  },
                  {
                    "text": "占收入 5%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比减少 1 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "anchor": "middle",
                "lineGap": 8
              }
            ]
          },
          "ga": {
            "blocks": [
              {
                "x": 2442,
                "top": 1035,
                "lines": [
                  {
                    "text": "一般及行政",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  },
                  {
                    "text": "占收入 5%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比减少 1 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "anchor": "middle",
                "lineGap": 8
              }
            ]
          },
          "restructuring": {
            "blocks": [
              {
                "x": 2442,
                "top": 1203,
                "lines": [
                  {
                    "text": "重组费用",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  },
                  {
                    "text": "占收入 0%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "新增",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "anchor": "middle",
                "lineGap": 8
              }
            ]
          }
        }
      }
    }
  }
};
  (window.DATASETS = window.DATASETS || []).push(d);
})();
