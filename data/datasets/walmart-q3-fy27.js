/* Walmart Q3 FY27, with source amounts and measured Sankey geometry. */
(function () {
  const d = {
  "key": "walmart-q3-fy27",
  "name": "Walmart - Q3 FY27",
  "company": "Walmart",
  "meta": {
    "company": "Walmart",
    "title": "Walmart Q3 FY27 Income Statement",
    "period": "Q3 FY27",
    "periodNote": "Ending Oct. 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/walmart-q3-fy27.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334,
    "titleY": 198,
    "titleSize": 125,
    "titleWeight": 800,
    "titleTextLength": 2275,
    "periodX": 2460,
    "periodY": 1059,
    "periodNoteY": 1102
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "titleColor": "#154f73",
    "subtitleColor": "#606060",
    "noteColor": "#6a6a6a",
    "palette": {
      "source": {
        "node": "#0071ce",
        "label": "#606060"
      },
      "hub": {
        "node": "#0071ce",
        "label": "#0071ce"
      },
      "profit": {
        "node": "#2ca02c",
        "label": "#009351"
      },
      "cost": {
        "node": "#cc0000",
        "label": "#981100"
      }
    },
    "linkTint": {
      "source": "#82b7dc",
      "hub": null,
      "profit": "#9bce9b",
      "cost": "#df8182"
    },
    "linkOpacity": 1,
    "type": {
      "name": 38,
      "value": 38,
      "note": 28,
      "lineGap": 8
    },
    "interfaceAudit": {
      "mode": "error"
    },
    "nodeWidth": 72
  },
  "nodes": [
    {
      "id": "walmart_us",
      "label": "Walmart US",
      "value": 125.0,
      "valueText": "$125.0B",
      "type": "source",
      "col": 0,
      "order": 0,
      "color": "#0071ce",
      "labelColor": "#606060",
      "notes": [
        "+4% Y/Y",
        "5% operating margin"
      ]
    },
    {
      "id": "walmart_international",
      "label": "Walmart International",
      "value": 35.9,
      "valueText": "$35.9B",
      "type": "source",
      "col": 0,
      "order": 1,
      "color": "#ffc220",
      "labelColor": "#606060",
      "notes": [
        "+7% Y/Y",
        "4% operating margin"
      ]
    },
    {
      "id": "sams_club",
      "label": "Sam’s Club",
      "value": 25.9,
      "valueText": "$25.9B",
      "type": "source",
      "col": 0,
      "order": 2,
      "color": "#0081c6",
      "labelColor": "#606060",
      "notes": [
        "+10% Y/Y",
        "2% operating margin"
      ]
    },
    {
      "id": "net_sales",
      "label": "Net Sales",
      "value": 186.8,
      "valueText": "$186.8B",
      "type": "hub",
      "col": 1,
      "order": 0,
      "color": "#0071ce",
      "labelColor": "#0071ce",
      "notes": [
        "+5% Y/Y"
      ]
    },
    {
      "id": "membership_other",
      "label": "Membership and other",
      "value": 2.1,
      "valueText": "$2.1B",
      "type": "source",
      "col": 1,
      "order": 1,
      "color": "#ff781f",
      "labelColor": "#606060",
      "notes": [
        "+22% Y/Y"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 188.8,
      "valueText": "$188.8B",
      "type": "hub",
      "col": 2,
      "order": 0,
      "color": "#0071ce",
      "labelColor": "#0071ce",
      "notes": [
        "+5% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 47.8,
      "valueText": "$47.8B",
      "type": "profit",
      "col": 3,
      "order": 0,
      "color": "#2ca02c",
      "labelColor": "#009351",
      "notes": [
        "25% margin",
        "+0pp Y/Y"
      ]
    },
    {
      "id": "cost_of_sales",
      "label": "Cost of sales",
      "value": 141.0,
      "valueText": "($141.0B)",
      "type": "cost",
      "col": 3,
      "order": 1,
      "color": "#cc0000",
      "labelColor": "#981100"
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 7.7,
      "valueText": "$7.7B",
      "type": "profit",
      "col": 4,
      "order": 0,
      "color": "#2ca02c",
      "labelColor": "#009351",
      "notes": [
        "4% margin",
        "+0pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 40.1,
      "valueText": "($40.1B)",
      "type": "cost",
      "col": 4,
      "order": 1,
      "color": "#cc0000",
      "labelColor": "#981100"
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 5.0,
      "valueText": "$5.0B",
      "type": "profit",
      "col": 5,
      "order": 0,
      "color": "#2ca02c",
      "labelColor": "#009351",
      "notes": [
        "3% margin",
        "(1pp) Y/Y"
      ]
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 1.6,
      "valueText": "($1.6B)",
      "type": "cost",
      "col": 5,
      "order": 1,
      "color": "#cc0000",
      "labelColor": "#981100"
    },
    {
      "id": "interest",
      "label": "Interest",
      "value": 0.7,
      "valueText": "($0.7B)",
      "type": "cost",
      "col": 5,
      "order": 2,
      "color": "#cc0000",
      "labelColor": "#981100"
    },
    {
      "id": "other",
      "label": "Other",
      "value": 0.3,
      "valueText": "($0.3B)",
      "type": "cost",
      "col": 5,
      "order": 3,
      "color": "#cc0000",
      "labelColor": "#981100"
    }
  ],
  "links": [
    {
      "source": "walmart_us",
      "target": "net_sales",
      "value": 125.0,
      "sourceWidth": 339.0,
      "targetWidth": 339.5,
      "y0": 627.0,
      "y1": 739.25,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#85b8e1"
    },
    {
      "source": "walmart_international",
      "target": "net_sales",
      "value": 35.9,
      "sourceWidth": 97,
      "targetWidth": 98,
      "y0": 989.5,
      "y1": 958.0,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#f7db93"
    },
    {
      "source": "sams_club",
      "target": "net_sales",
      "value": 25.9,
      "sourceWidth": 70.0,
      "targetWidth": 70,
      "y0": 1207.5,
      "y1": 1042.0,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#85bfdd"
    },
    {
      "source": "net_sales",
      "target": "revenue",
      "value": 186.8,
      "sourceWidth": 507.5,
      "targetWidth": 507.0,
      "y0": 823.25,
      "y1": 927.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#85b8e1"
    },
    {
      "source": "membership_other",
      "target": "revenue",
      "value": 2.1,
      "sourceWidth": 5.0,
      "targetWidth": 5.5,
      "y0": 1347.0,
      "y1": 1183.25,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#f7bb93"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 47.8,
      "sourceWidth": 130.0,
      "targetWidth": 129.5,
      "y0": 738.5,
      "y1": 632.25,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_sales",
      "value": 141.0,
      "sourceWidth": 382.5,
      "targetWidth": 383.0,
      "y0": 994.75,
      "y1": 1085.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 7.7,
      "sourceWidth": 20.5,
      "targetWidth": 21.5,
      "y0": 577.75,
      "y1": 482.75,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 40.1,
      "sourceWidth": 109,
      "targetWidth": 109,
      "y0": 642.5,
      "y1": 744.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 5.0,
      "sourceWidth": 14,
      "targetWidth": 14,
      "y0": 479.0,
      "y1": 386.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 1.6,
      "sourceWidth": 4,
      "targetWidth": 4.5,
      "y0": 488.0,
      "y1": 639.25,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "interest",
      "value": 0.7,
      "sourceWidth": 2,
      "targetWidth": 2.0,
      "y0": 491.0,
      "y1": 768.5,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "other",
      "value": 0.3,
      "sourceWidth": 1.5,
      "targetWidth": 1.5,
      "y0": 492.75,
      "y1": 889.75,
      "sourceOrder": 3,
      "targetOrder": 0,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "scale": 2.71,
    "nodes": {
      "walmart_us": {
        "x": 396,
        "y": 457.5,
        "width": 72,
        "height": 339
      },
      "walmart_international": {
        "x": 396,
        "y": 941,
        "width": 72,
        "height": 97
      },
      "sams_club": {
        "x": 396,
        "y": 1172.5,
        "width": 72,
        "height": 70
      },
      "net_sales": {
        "x": 770,
        "y": 569.5,
        "width": 72,
        "height": 507.5
      },
      "membership_other": {
        "x": 770,
        "y": 1344.5,
        "width": 72,
        "height": 5
      },
      "revenue": {
        "x": 1144,
        "y": 673.5,
        "width": 72,
        "height": 512.5
      },
      "gross_profit": {
        "x": 1517.5,
        "y": 567.5,
        "width": 72,
        "height": 129.5
      },
      "cost_of_sales": {
        "x": 1517.5,
        "y": 893.5,
        "width": 72,
        "height": 383
      },
      "operating_profit": {
        "x": 1891,
        "y": 472,
        "width": 72,
        "height": 21.5
      },
      "operating_expenses": {
        "x": 1891,
        "y": 690,
        "width": 72,
        "height": 109
      },
      "net_profit": {
        "x": 2264.5,
        "y": 379,
        "width": 72,
        "height": 14
      },
      "tax": {
        "x": 2264.5,
        "y": 637,
        "width": 72,
        "height": 4.5
      },
      "interest": {
        "x": 2264.5,
        "y": 767.5,
        "width": 72,
        "height": 2
      },
      "other": {
        "x": 2264.5,
        "y": 889,
        "width": 72,
        "height": 1.5
      }
    },
    "labels": {
      "net_sales": {
        "blocks": [
          {
            "x": 807,
            "top": 425,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Net Sales",
                "size": 38,
                "weight": 800,
                "color": "#0071ce"
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#0071ce"
              },
              {
                "text": "+5% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#6a6a6a"
              }
            ]
          }
        ]
      },
      "membership_other": {
        "blocks": [
          {
            "x": 804,
            "top": 1148,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Membership",
                "size": 38,
                "weight": 800,
                "color": "#606060"
              },
              {
                "text": "and other",
                "size": 38,
                "weight": 800,
                "color": "#606060"
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#fd8a3e"
              },
              {
                "text": "+22% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#6a6a6a"
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 1178,
            "top": 527,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Revenue",
                "size": 38,
                "weight": 800,
                "color": "#0071ce"
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#0071ce"
              },
              {
                "text": "+5% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#6a6a6a"
              }
            ]
          }
        ]
      },
      "gross_profit": {
        "blocks": [
          {
            "x": 1552,
            "top": 382,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Gross profit",
                "size": 38,
                "weight": 800,
                "color": "#009351"
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#009351"
              },
              {
                "text": "25% margin",
                "size": 28,
                "weight": 400,
                "color": "#6a6a6a"
              },
              {
                "text": "+0pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#6a6a6a"
              }
            ]
          }
        ]
      },
      "cost_of_sales": {
        "blocks": [
          {
            "x": 1551,
            "top": 1297,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Cost of sales",
                "size": 34,
                "weight": 800,
                "color": "#981100"
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#981100"
              }
            ]
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1927,
            "top": 289,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating profit",
                "size": 38,
                "weight": 800,
                "color": "#009351"
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#009351"
              },
              {
                "text": "4% margin",
                "size": 28,
                "weight": 400,
                "color": "#6a6a6a"
              },
              {
                "text": "+0pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#6a6a6a"
              }
            ]
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1927,
            "top": 819,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating",
                "size": 34,
                "weight": 800,
                "color": "#981100"
              },
              {
                "text": "expenses",
                "size": 34,
                "weight": 800,
                "color": "#981100"
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#981100"
              }
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2460,
            "top": 328,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Net profit",
                "size": 38,
                "weight": 800,
                "color": "#009351"
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#009351"
              },
              {
                "text": "3% margin",
                "size": 28,
                "weight": 400,
                "color": "#6a6a6a"
              },
              {
                "text": "(1pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#6a6a6a"
              }
            ]
          }
        ]
      },
      "tax": {
        "blocks": [
          {
            "x": 2460,
            "top": 607,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Tax",
                "size": 30,
                "weight": 800,
                "color": "#981100"
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#981100"
              }
            ]
          }
        ]
      },
      "interest": {
        "blocks": [
          {
            "x": 2460,
            "top": 734,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Interest",
                "size": 30,
                "weight": 800,
                "color": "#981100"
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#981100"
              }
            ]
          }
        ]
      },
      "other": {
        "blocks": [
          {
            "x": 2460,
            "top": 855,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Other",
                "size": 30,
                "weight": 800,
                "color": "#981100"
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#981100"
              }
            ]
          }
        ]
      },
      "walmart_us": {
        "blocks": [
          {
            "x": 432,
            "top": 363,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#0071ce"
              },
              {
                "text": "+4% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#6a6a6a"
              }
            ]
          },
          {
            "x": 229,
            "top": 578,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Walmart US",
                "size": 38,
                "weight": 800,
                "color": "#606060"
              },
              {
                "text": "5% operating margin",
                "size": 27,
                "weight": 400,
                "color": "#6a6a6a"
              }
            ]
          }
        ]
      },
      "walmart_international": {
        "blocks": [
          {
            "x": 437,
            "top": 847,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#ffc220"
              },
              {
                "text": "+7% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#6a6a6a"
              }
            ]
          },
          {
            "x": 229,
            "top": 925,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Walmart",
                "size": 38,
                "weight": 800,
                "color": "#606060"
              },
              {
                "text": "International",
                "size": 38,
                "weight": 800,
                "color": "#606060"
              },
              {
                "text": "4% operating margin",
                "size": 27,
                "weight": 400,
                "color": "#6a6a6a"
              }
            ]
          }
        ]
      },
      "sams_club": {
        "blocks": [
          {
            "x": 434,
            "top": 1080,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#0081c6"
              },
              {
                "text": "+10% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#6a6a6a"
              }
            ]
          },
          {
            "x": 229,
            "top": 1237,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "2% operating margin",
                "size": 27,
                "weight": 400,
                "color": "#6a6a6a"
              }
            ]
          }
        ]
      }
    }
  },
  "operatingMetrics": [
    {
      "id": "us_comp_sales",
      "value": "2.9",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "+2.9%"
    },
    {
      "id": "ecommerce_growth",
      "value": "17",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "+17%"
    },
    {
      "id": "advertising_growth",
      "value": "25",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "+25%"
    }
  ],
  "annotationsSvg": "<g transform=\"translate(602 270)\" data-typography-role=\"brand\">\n    <g>\n      <text x=\"0\" y=\"104\" font-family=\"Arial Rounded MT Bold, Arial, sans-serif\" font-size=\"104\" font-weight=\"800\" fill=\"#0071ce\"\n        textLength=\"430\" lengthAdjust=\"spacingAndGlyphs\">Walmart</text>\n      <g transform=\"translate(490 62)\" fill=\"#ffc220\">\n        <rect x=\"-9\" y=\"-61\" width=\"18\" height=\"50\" rx=\"9\"/>\n        <rect x=\"-9\" y=\"11\" width=\"18\" height=\"50\" rx=\"9\"/>\n        <rect x=\"-9\" y=\"-61\" width=\"18\" height=\"50\" rx=\"9\" transform=\"rotate(60)\"/>\n        <rect x=\"-9\" y=\"-61\" width=\"18\" height=\"50\" rx=\"9\" transform=\"rotate(120)\"/>\n        <rect x=\"-9\" y=\"-61\" width=\"18\" height=\"50\" rx=\"9\" transform=\"rotate(240)\"/>\n        <rect x=\"-9\" y=\"-61\" width=\"18\" height=\"50\" rx=\"9\" transform=\"rotate(300)\"/>\n      </g>\n    </g>\n  </g><g transform=\"translate(98 1176)\" data-typography-role=\"brand\" data-annotation-clearance=\"sams-club-logo\">\n    <g>\n      <text x=\"0\" y=\"51\" font-family=\"Arial Rounded MT Bold, Arial, sans-serif\" font-size=\"50\" font-weight=\"800\" fill=\"#0067a0\"\n        textLength=\"205\" lengthAdjust=\"spacingAndGlyphs\">sam's club</text>\n      <g transform=\"translate(222 1) scale(0.78)\">\n        <path d=\"M31 0L62 31L31 62L20 51L40 31L20 11Z\" fill=\"#0067a0\"/>\n        <path d=\"M31 0L0 31L31 62L42 51L22 31L42 11Z\" fill=\"#0086c8\"/>\n      </g>\n    </g>\n  </g><g text-anchor=\"middle\" font-size=\"27\" fill=\"#fff\"><rect x=\"1864\" y=\"1193\" width=\"311\" height=\"148\" rx=\"30\" fill=\"#0071ce\"/><rect x=\"2184\" y=\"1193\" width=\"354\" height=\"148\" rx=\"30\" fill=\"#0071ce\"/><text x=\"2019\" y=\"1260\" font-weight=\"800\">US comp sales</text><text data-operating-metric=\"us_comp_sales\" x=\"1994\" y=\"1299\" font-weight=\"400\">+2.9%</text><text x=\"2055\" y=\"1299\" font-weight=\"400\">Y/Y</text><text x=\"2285\" y=\"1260\" font-weight=\"800\">E-commerce</text><text data-operating-metric=\"ecommerce_growth\" x=\"2425\" y=\"1260\" font-weight=\"400\">+17%</text><text x=\"2485\" y=\"1260\" font-weight=\"400\">Y/Y</text><text x=\"2282\" y=\"1299\" font-weight=\"800\">Advertising</text><text data-operating-metric=\"advertising_growth\" x=\"2425\" y=\"1299\" font-weight=\"400\">+25%</text><text x=\"2485\" y=\"1299\" font-weight=\"400\">Y/Y</text></g>",
  "i18n": {
    "preservedAnnotationText": [
      "sam's club"
    ],
    "zh": {
      "name": "沃尔玛 · 2027 财年第三季度",
      "meta": {
        "title": "沃尔玛 2027 财年第三季度利润表",
        "period": "2027 财年第三季度",
        "periodNote": "截至 2026 年 10 月",
        "titleTextLength": 1770
      },
      "annotationsSvg": "<g transform=\"translate(602 270)\" data-typography-role=\"brand\">\n    <g>\n      <text x=\"0\" y=\"104\" font-family=\"Arial Rounded MT Bold, Arial, sans-serif\" font-size=\"104\" font-weight=\"800\" fill=\"#0071ce\"\n        textLength=\"430\" lengthAdjust=\"spacingAndGlyphs\">Walmart</text>\n      <g transform=\"translate(490 62)\" fill=\"#ffc220\">\n        <rect x=\"-9\" y=\"-61\" width=\"18\" height=\"50\" rx=\"9\"/>\n        <rect x=\"-9\" y=\"11\" width=\"18\" height=\"50\" rx=\"9\"/>\n        <rect x=\"-9\" y=\"-61\" width=\"18\" height=\"50\" rx=\"9\" transform=\"rotate(60)\"/>\n        <rect x=\"-9\" y=\"-61\" width=\"18\" height=\"50\" rx=\"9\" transform=\"rotate(120)\"/>\n        <rect x=\"-9\" y=\"-61\" width=\"18\" height=\"50\" rx=\"9\" transform=\"rotate(240)\"/>\n        <rect x=\"-9\" y=\"-61\" width=\"18\" height=\"50\" rx=\"9\" transform=\"rotate(300)\"/>\n      </g>\n    </g>\n  </g><g transform=\"translate(98 1176)\" data-typography-role=\"brand\" data-annotation-clearance=\"sams-club-logo\">\n    <g>\n      <text x=\"0\" y=\"51\" font-family=\"Arial Rounded MT Bold, Arial, sans-serif\" font-size=\"50\" font-weight=\"800\" fill=\"#0067a0\"\n        textLength=\"205\" lengthAdjust=\"spacingAndGlyphs\">sam's club</text>\n      <g transform=\"translate(222 1) scale(0.78)\">\n        <path d=\"M31 0L62 31L31 62L20 51L40 31L20 11Z\" fill=\"#0067a0\"/>\n        <path d=\"M31 0L0 31L31 62L42 51L22 31L42 11Z\" fill=\"#0086c8\"/>\n      </g>\n    </g>\n  </g><g text-anchor=\"middle\" font-size=\"27\" fill=\"#fff\"><rect x=\"1864\" y=\"1193\" width=\"311\" height=\"148\" rx=\"30\" fill=\"#0071ce\"/><rect x=\"2184\" y=\"1193\" width=\"354\" height=\"148\" rx=\"30\" fill=\"#0071ce\"/><text x=\"2019\" y=\"1260\" font-weight=\"800\">美国同店销售额</text><text data-operating-metric=\"us_comp_sales\" x=\"1994\" y=\"1299\" font-weight=\"400\">+2.9%</text><text x=\"2055\" y=\"1299\" font-weight=\"400\">同比</text><text x=\"2260\" y=\"1260\" font-weight=\"800\">电商</text><text data-operating-metric=\"ecommerce_growth\" x=\"2390\" y=\"1260\" font-weight=\"400\">+17%</text><text x=\"2462\" y=\"1260\" font-weight=\"400\">同比</text><text x=\"2260\" y=\"1299\" font-weight=\"800\">广告</text><text data-operating-metric=\"advertising_growth\" x=\"2390\" y=\"1299\" font-weight=\"400\">+25%</text><text x=\"2462\" y=\"1299\" font-weight=\"400\">同比</text></g>",
      "nodes": {
        "walmart_us": {
          "label": "沃尔玛美国",
          "notes": [
            "同比 +4%",
            "营业利润率 5%"
          ]
        },
        "walmart_international": {
          "label": "沃尔玛国际",
          "notes": [
            "同比 +7%",
            "营业利润率 4%"
          ]
        },
        "sams_club": {
          "label": "山姆会员店",
          "notes": [
            "同比 +10%",
            "营业利润率 2%"
          ]
        },
        "net_sales": {
          "label": "净销售额",
          "notes": [
            "同比 +5%"
          ]
        },
        "membership_other": {
          "label": "会员及其他收入",
          "notes": [
            "同比 +22%"
          ]
        },
        "revenue": {
          "label": "营收",
          "notes": [
            "同比 +5%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 25%",
            "同比持平"
          ]
        },
        "cost_of_sales": {
          "label": "销售成本"
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 4%",
            "同比持平"
          ]
        },
        "operating_expenses": {
          "label": "运营费用"
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 3%",
            "同比下降 1 个百分点"
          ]
        },
        "tax": {
          "label": "税费"
        },
        "interest": {
          "label": "利息"
        },
        "other": {
          "label": "其他"
        }
      },
      "layout": {
        "labels": {
          "net_sales": {
            "blocks": [
              {
                "x": 807,
                "top": 425,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "净销售额",
                    "size": 38,
                    "weight": 800,
                    "color": "#0071ce"
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#0071ce"
                  },
                  {
                    "text": "同比 +5%",
                    "size": 28,
                    "weight": 400,
                    "color": "#6a6a6a"
                  }
                ]
              }
            ]
          },
          "membership_other": {
            "blocks": [
              {
                "x": 804,
                "top": 1148,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "会员及其他收入",
                    "size": 38,
                    "weight": 800,
                    "color": "#606060"
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#fd8a3e"
                  },
                  {
                    "text": "同比 +22%",
                    "size": 28,
                    "weight": 400,
                    "color": "#6a6a6a"
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 1178,
                "top": 527,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营收",
                    "size": 38,
                    "weight": 800,
                    "color": "#0071ce"
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#0071ce"
                  },
                  {
                    "text": "同比 +5%",
                    "size": 28,
                    "weight": 400,
                    "color": "#6a6a6a"
                  }
                ]
              }
            ]
          },
          "gross_profit": {
            "blocks": [
              {
                "x": 1552,
                "top": 382,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 38,
                    "weight": 800,
                    "color": "#009351"
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#009351"
                  },
                  {
                    "text": "利润率 25%",
                    "size": 28,
                    "weight": 400,
                    "color": "#6a6a6a"
                  },
                  {
                    "text": "同比持平",
                    "size": 28,
                    "weight": 400,
                    "color": "#6a6a6a"
                  }
                ]
              }
            ]
          },
          "cost_of_sales": {
            "blocks": [
              {
                "x": 1551,
                "top": 1297,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "销售成本",
                    "size": 34,
                    "weight": 800,
                    "color": "#981100"
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#981100"
                  }
                ]
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1927,
                "top": 289,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 38,
                    "weight": 800,
                    "color": "#009351"
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#009351"
                  },
                  {
                    "text": "利润率 4%",
                    "size": 28,
                    "weight": 400,
                    "color": "#6a6a6a"
                  },
                  {
                    "text": "同比持平",
                    "size": 28,
                    "weight": 400,
                    "color": "#6a6a6a"
                  }
                ]
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "x": 1927,
                "top": 819,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "运营费用",
                    "size": 34,
                    "weight": 800,
                    "color": "#981100"
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#981100"
                  }
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2476,
                "top": 328,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 38,
                    "weight": 800,
                    "color": "#009351"
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#009351"
                  },
                  {
                    "text": "利润率 3%",
                    "size": 28,
                    "weight": 400,
                    "color": "#6a6a6a"
                  },
                  {
                    "text": "同比下降 1 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#6a6a6a"
                  }
                ]
              }
            ]
          },
          "tax": {
            "blocks": [
              {
                "x": 2460,
                "top": 607,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "税费",
                    "size": 30,
                    "weight": 800,
                    "color": "#981100"
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#981100"
                  }
                ]
              }
            ]
          },
          "interest": {
            "blocks": [
              {
                "x": 2460,
                "top": 734,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "利息",
                    "size": 30,
                    "weight": 800,
                    "color": "#981100"
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#981100"
                  }
                ]
              }
            ]
          },
          "other": {
            "blocks": [
              {
                "x": 2460,
                "top": 855,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "其他",
                    "size": 30,
                    "weight": 800,
                    "color": "#981100"
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#981100"
                  }
                ]
              }
            ]
          },
          "walmart_us": {
            "blocks": [
              {
                "x": 432,
                "top": 363,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#0071ce"
                  },
                  {
                    "text": "同比 +4%",
                    "size": 27,
                    "weight": 400,
                    "color": "#6a6a6a"
                  }
                ]
              },
              {
                "x": 229,
                "top": 578,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "沃尔玛美国",
                    "size": 38,
                    "weight": 800,
                    "color": "#606060"
                  },
                  {
                    "text": "营业利润率 5%",
                    "size": 27,
                    "weight": 400,
                    "color": "#6a6a6a"
                  }
                ]
              }
            ]
          },
          "walmart_international": {
            "blocks": [
              {
                "x": 437,
                "top": 847,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#ffc220"
                  },
                  {
                    "text": "同比 +7%",
                    "size": 27,
                    "weight": 400,
                    "color": "#6a6a6a"
                  }
                ]
              },
              {
                "x": 229,
                "top": 925,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "沃尔玛国际",
                    "size": 38,
                    "weight": 800,
                    "color": "#606060"
                  },
                  {
                    "text": "营业利润率 4%",
                    "size": 27,
                    "weight": 400,
                    "color": "#6a6a6a"
                  }
                ]
              }
            ]
          },
          "sams_club": {
            "blocks": [
              {
                "x": 434,
                "top": 1080,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#0081c6"
                  },
                  {
                    "text": "同比 +10%",
                    "size": 27,
                    "weight": 400,
                    "color": "#6a6a6a"
                  }
                ]
              },
              {
                "x": 229,
                "top": 1237,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业利润率 2%",
                    "size": 27,
                    "weight": 400,
                    "color": "#6a6a6a"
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
