window.DATASETS = window.DATASETS || [];
{
  const d = {
    "key": "hubspot-q3-fy26",
    "name": "HubSpot · Q3 FY26",
    "company": "HubSpot",
    "meta": {
      "company": "HubSpot",
      "title": "HubSpot Q3 FY26 Income Statement",
      "period": "Q3 FY26",
      "periodNote": "Ending Sep. 2026",
      "currency": "$",
      "unit": "M",
      "decimals": 0,
      "referenceImage": {
        "src": "input/processed/hubspot-q3-fy26.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1337,
      "titleY": 199,
      "titleSize": 126,
      "titleWeight": 800,
      "titleTextLength": 2255,
      "hidePeriodStamp": true
    },
    "render": {
      "background": "#f2f2f2",
      "allowRasterAnnotations": true,
      "titleColor": "#155077",
      "subtitleColor": "#666666",
      "noteColor": "#666666",
      "palette": {
        "source": {
          "node": "#33475b",
          "label": "#33475b"
        },
        "hub": {
          "node": "#33475b",
          "label": "#33475b"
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
        "source": "#9ca5ae",
        "hub": "#99cd99",
        "profit": "#99cd99",
        "cost": "#e08585"
      },
      "linkOpacity": 1,
      "nodeWidth": 73,
      "interfaceAudit": {
        "mode": "error"
      }
    },
    "rasterAnnotations": [
      {
        "key": "company-wordmark",
        "href": "data/assets/raster-annotations/hubspot/company-wordmark.png",
        "x": 580,
        "y": 245,
        "width": 620,
        "height": 180
      }
    ],
    "annotationsSvg": "<g>\n <rect data-annotation-clearance=\"true\" x=\"147\" y=\"1227\" width=\"570\" height=\"112\" rx=\"31\" fill=\"#33475b\"/>\n <text x=\"405\" y=\"1273\" fill=\"#fff\" text-anchor=\"end\" font-size=\"30\" font-weight=\"800\">Customers</text>\n <text x=\"413\" y=\"1273\" fill=\"#fff\" font-size=\"30\" data-operating-metric=\"customers\">312K</text>\n <text x=\"491\" y=\"1273\" fill=\"#fff\" font-size=\"30\">+12% Y/Y</text>\n <text x=\"443\" y=\"1314\" fill=\"#fff\" text-anchor=\"end\" font-size=\"30\" font-weight=\"800\">Average Revenue</text>\n <text x=\"451\" y=\"1314\" fill=\"#fff\" font-size=\"30\" data-operating-metric=\"average_revenue\">$12,038</text>\n <text x=\"573\" y=\"1314\" fill=\"#fff\" font-size=\"30\">+4% Y/Y</text>\n</g>",
    "operatingMetrics": [
      {
        "id": "customers",
        "value": "312000",
        "unit": "count",
        "currency": null,
        "comparison": "eq",
        "literal": "312K"
      },
      {
        "id": "average_revenue",
        "value": "12.038",
        "unit": "K",
        "currency": "USD",
        "comparison": "eq",
        "literal": "$12,038"
      }
    ],
    "layout": {
      "scale": 0.34,
      "nodes": {
        "subscription": {
          "x": 389,
          "y": 567.5,
          "width": 73,
          "height": 316
        },
        "professional_services": {
          "x": 389,
          "y": 1085.8,
          "width": 73,
          "height": 5.8
        },
        "revenue": {
          "x": 856,
          "y": 659.7,
          "width": 73,
          "height": 322.3
        },
        "gross_profit": {
          "x": 1321,
          "y": 568,
          "width": 73,
          "height": 266
        },
        "cost_of_revenue": {
          "x": 1323,
          "y": 1036.4,
          "width": 73,
          "height": 55.8
        },
        "operating_profit": {
          "x": 1788,
          "y": 462.6,
          "width": 73,
          "height": 24.2
        },
        "operating_expenses": {
          "x": 1790.5,
          "y": 676.3,
          "width": 73,
          "height": 241.3
        },
        "other": {
          "x": 2148.5,
          "y": 417.1,
          "width": 73,
          "height": 6
        },
        "net_profit": {
          "x": 2257.5,
          "y": 348,
          "width": 73,
          "height": 27.7
        },
        "tax": {
          "x": 2257.5,
          "y": 566.7,
          "width": 73,
          "height": 3
        },
        "sm": {
          "x": 2257.5,
          "y": 684.6,
          "width": 73,
          "height": 136.7
        },
        "rnd": {
          "x": 2257.5,
          "y": 907.3,
          "width": 73,
          "height": 75.4
        },
        "ga": {
          "x": 2257.5,
          "y": 1103.5,
          "width": 73,
          "height": 29.3
        },
        "restructuring": {
          "x": 2257.5,
          "y": 1277.5,
          "width": 73,
          "height": 1.7
        }
      },
      "labels": {
        "subscription": {
          "blocks": [
            {
              "x": 428,
              "top": 470,
              "anchor": "middle",
              "semanticRole": "amount",
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#33475b"
                }
              ]
            },
            {
              "x": 428,
              "top": 522,
              "anchor": "middle",
              "semanticRole": "note",
              "lines": [
                {
                  "text": "+18% Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 213,
              "top": 700,
              "anchor": "middle",
              "semanticRole": "name",
              "lines": [
                {
                  "text": "Subscription",
                  "size": 40,
                  "weight": 800,
                  "color": "#33475b"
                }
              ]
            },
            {
              "x": 213,
              "top": 752,
              "anchor": "middle",
              "semanticRole": "note",
              "lines": [
                {
                  "text": "84% gross margin",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "professional_services": {
          "blocks": [
            {
              "x": 428,
              "top": 988,
              "anchor": "middle",
              "semanticRole": "amount",
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#ff7a59"
                }
              ]
            },
            {
              "x": 428,
              "top": 1040,
              "anchor": "middle",
              "semanticRole": "note",
              "lines": [
                {
                  "text": "(3%) Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 213,
              "top": 1037,
              "anchor": "middle",
              "semanticRole": "name",
              "lines": [
                {
                  "text": "Professional",
                  "size": 40,
                  "weight": 800,
                  "color": "#ff7a59"
                },
                {
                  "text": "services",
                  "size": 40,
                  "weight": 800,
                  "color": "#ff7a59"
                }
              ],
              "lineGap": 13
            },
            {
              "x": 213,
              "top": 1140,
              "anchor": "middle",
              "semanticRole": "note",
              "lines": [
                {
                  "text": "15% gross margin",
                  "size": 27,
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
              "x": 890,
              "top": 512,
              "anchor": "middle",
              "semanticRole": "name",
              "lines": [
                {
                  "text": "Revenue",
                  "size": 40,
                  "weight": 800,
                  "color": "#33475b"
                }
              ]
            },
            {
              "x": 890,
              "top": 565,
              "anchor": "middle",
              "semanticRole": "amount",
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#33475b"
                }
              ]
            },
            {
              "x": 890,
              "top": 618,
              "anchor": "middle",
              "semanticRole": "note",
              "lines": [
                {
                  "text": "+17% Y/Y",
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
              "x": 1357,
              "top": 381,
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
              "x": 1357,
              "top": 435,
              "anchor": "middle",
              "semanticRole": "amount",
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#008f51"
                }
              ]
            },
            {
              "x": 1357,
              "top": 486,
              "anchor": "middle",
              "semanticRole": "note",
              "lines": [
                {
                  "text": "83% margin",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 1357,
              "top": 526,
              "anchor": "middle",
              "semanticRole": "note",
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
        "operating_profit": {
          "blocks": [
            {
              "x": 1825,
              "top": 275,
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
              "x": 1825,
              "top": 330,
              "anchor": "middle",
              "semanticRole": "amount",
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#008f51"
                }
              ]
            },
            {
              "x": 1825,
              "top": 381,
              "anchor": "middle",
              "semanticRole": "note",
              "lines": [
                {
                  "text": "8% margin",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 1825,
              "top": 421,
              "anchor": "middle",
              "semanticRole": "note",
              "lines": [
                {
                  "text": "+6pp Y/Y",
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
              "x": 1357,
              "top": 1110,
              "anchor": "middle",
              "semanticRole": "name",
              "lines": [
                {
                  "text": "Cost of",
                  "size": 36,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 1357,
              "top": 1157,
              "anchor": "middle",
              "semanticRole": "name",
              "lines": [
                {
                  "text": "revenue",
                  "size": 36,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 1357,
              "top": 1205,
              "anchor": "middle",
              "semanticRole": "amount",
              "lines": [
                {
                  "text": "$value",
                  "size": 36,
                  "weight": 400,
                  "color": "#941100"
                }
              ]
            }
          ]
        },
        "operating_expenses": {
          "blocks": [
            {
              "x": 1827,
              "top": 934,
              "anchor": "middle",
              "semanticRole": "name",
              "lines": [
                {
                  "text": "Operating",
                  "size": 40,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 1827,
              "top": 988,
              "anchor": "middle",
              "semanticRole": "name",
              "lines": [
                {
                  "text": "expenses",
                  "size": 40,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 1827,
              "top": 1041,
              "anchor": "middle",
              "semanticRole": "amount",
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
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
              "x": 2184,
              "top": 438,
              "anchor": "middle",
              "semanticRole": "name",
              "lines": [
                {
                  "text": "Other",
                  "size": 31,
                  "weight": 800,
                  "color": "#008f51"
                }
              ]
            },
            {
              "x": 2184,
              "top": 480,
              "anchor": "middle",
              "semanticRole": "amount",
              "lines": [
                {
                  "text": "$value",
                  "size": 32,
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
              "x": 2466,
              "top": 307,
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
              "x": 2466,
              "top": 360,
              "anchor": "middle",
              "semanticRole": "amount",
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#008f51"
                }
              ]
            },
            {
              "x": 2466,
              "top": 412,
              "anchor": "middle",
              "semanticRole": "note",
              "lines": [
                {
                  "text": "9% margin",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 2466,
              "top": 451,
              "anchor": "middle",
              "semanticRole": "note",
              "lines": [
                {
                  "text": "+7pp Y/Y",
                  "size": 27,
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
              "x": 2464,
              "top": 530,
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
              "x": 2464,
              "top": 574,
              "anchor": "middle",
              "semanticRole": "amount",
              "lines": [
                {
                  "text": "$value",
                  "size": 32,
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
              "x": 2464,
              "top": 693,
              "anchor": "middle",
              "semanticRole": "name",
              "lines": [
                {
                  "text": "S&M",
                  "size": 31,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2464,
              "top": 735,
              "anchor": "middle",
              "semanticRole": "amount",
              "lines": [
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2464,
              "top": 777,
              "anchor": "middle",
              "semanticRole": "note",
              "lines": [
                {
                  "text": "42% of revenue",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 2464,
              "top": 817,
              "anchor": "middle",
              "semanticRole": "note",
              "lines": [
                {
                  "text": "(2pp) Y/Y",
                  "size": 27,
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
              "x": 2464,
              "top": 875,
              "anchor": "middle",
              "semanticRole": "name",
              "lines": [
                {
                  "text": "R&D",
                  "size": 31,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2464,
              "top": 917,
              "anchor": "middle",
              "semanticRole": "amount",
              "lines": [
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2464,
              "top": 959,
              "anchor": "middle",
              "semanticRole": "note",
              "lines": [
                {
                  "text": "24% of revenue",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 2464,
              "top": 999,
              "anchor": "middle",
              "semanticRole": "note",
              "lines": [
                {
                  "text": "(5pp) Y/Y",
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
              "x": 2464,
              "top": 1057,
              "anchor": "middle",
              "semanticRole": "name",
              "lines": [
                {
                  "text": "G&A",
                  "size": 31,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2464,
              "top": 1099,
              "anchor": "middle",
              "semanticRole": "amount",
              "lines": [
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2464,
              "top": 1141,
              "anchor": "middle",
              "semanticRole": "note",
              "lines": [
                {
                  "text": "9% of revenue",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 2464,
              "top": 1181,
              "anchor": "middle",
              "semanticRole": "note",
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
        "restructuring": {
          "blocks": [
            {
              "x": 2464,
              "top": 1237,
              "anchor": "middle",
              "semanticRole": "name",
              "lines": [
                {
                  "text": "Restructuring",
                  "size": 31,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2464,
              "top": 1279,
              "anchor": "middle",
              "semanticRole": "amount",
              "lines": [
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2464,
              "top": 1321,
              "anchor": "middle",
              "semanticRole": "note",
              "lines": [
                {
                  "text": "0% of revenue",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 2464,
              "top": 1361,
              "anchor": "middle",
              "semanticRole": "note",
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
    "nodes": [
      {
        "id": "subscription",
        "label": "Subscription",
        "value": 930.242,
        "notes": [
          "+18% Y/Y",
          "84% gross margin"
        ],
        "type": "source",
        "col": 0,
        "order": 0
      },
      {
        "id": "professional_services",
        "label": "Professional services",
        "value": 17.323,
        "notes": [
          "(3%) Y/Y",
          "15% gross margin"
        ],
        "type": "source",
        "col": 0,
        "order": 1,
        "color": "#ff7a59",
        "labelColor": "#ff7a59",
        "linkTint": "#f7bcad"
      },
      {
        "id": "revenue",
        "label": "Revenue",
        "value": 947.565,
        "notes": [
          "+17% Y/Y"
        ],
        "type": "hub",
        "col": 1,
        "order": 0
      },
      {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 782.885,
        "notes": [
          "83% margin",
          "(1pp) Y/Y"
        ],
        "type": "profit",
        "col": 2,
        "order": 0
      },
      {
        "id": "cost_of_revenue",
        "label": "Cost of revenue",
        "value": 164.68,
        "type": "cost",
        "col": 2,
        "order": 1
      },
      {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 71.892,
        "notes": [
          "8% margin",
          "+6pp Y/Y"
        ],
        "type": "profit",
        "col": 3,
        "order": 0
      },
      {
        "id": "operating_expenses",
        "label": "Operating expenses",
        "value": 710.993,
        "type": "cost",
        "col": 3,
        "order": 1
      },
      {
        "id": "other",
        "label": "Other",
        "value": 18.315,
        "type": "profit",
        "col": 4,
        "order": 0
      },
      {
        "id": "net_profit",
        "label": "Net profit",
        "value": 82.971,
        "notes": [
          "9% margin",
          "+7pp Y/Y"
        ],
        "type": "profit",
        "col": 5,
        "order": 0
      },
      {
        "id": "tax",
        "label": "Tax",
        "value": 7.236,
        "type": "cost",
        "col": 5,
        "order": 1
      },
      {
        "id": "sm",
        "label": "S&M",
        "value": 401.607,
        "notes": [
          "42% of revenue",
          "(2pp) Y/Y"
        ],
        "type": "cost",
        "col": 5,
        "order": 2
      },
      {
        "id": "rnd",
        "label": "R&D",
        "value": 223.281,
        "notes": [
          "24% of revenue",
          "(5pp) Y/Y"
        ],
        "type": "cost",
        "col": 5,
        "order": 3
      },
      {
        "id": "ga",
        "label": "G&A",
        "value": 85.109,
        "notes": [
          "9% of revenue",
          "(1pp) Y/Y"
        ],
        "type": "cost",
        "col": 5,
        "order": 4
      },
      {
        "id": "restructuring",
        "label": "Restructuring",
        "value": 0.996,
        "notes": [
          "0% of revenue",
          "(0pp) Y/Y"
        ],
        "type": "cost",
        "col": 5,
        "order": 5,
        "color": "#e4bdbd"
      }
    ],
    "links": [
      {
        "source": "subscription",
        "target": "revenue",
        "value": 930.242,
        "sourceOrder": 0,
        "targetOrder": 0,
        "sourceWidth": 316.0,
        "targetWidth": 316.3,
        "y0": 725.5,
        "y1": 817.85,
        "linkTint": "#9ca5ae"
      },
      {
        "source": "professional_services",
        "target": "revenue",
        "value": 17.323,
        "sourceOrder": 0,
        "targetOrder": 1,
        "sourceWidth": 5.8,
        "targetWidth": 6,
        "y0": 1088.6999999999998,
        "y1": 979.0,
        "linkTint": "#f7bcad"
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 782.885,
        "sourceOrder": 0,
        "targetOrder": 0,
        "sourceWidth": 265.9,
        "targetWidth": 266,
        "y0": 792.6500000000001,
        "y1": 701.0
      },
      {
        "source": "revenue",
        "target": "cost_of_revenue",
        "value": 164.68,
        "sourceOrder": 1,
        "targetOrder": 0,
        "sourceWidth": 56.4,
        "targetWidth": 55.8,
        "y0": 953.8,
        "y1": 1064.3000000000002
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 71.892,
        "sourceOrder": 0,
        "targetOrder": 0,
        "sourceWidth": 24.2,
        "targetWidth": 24.2,
        "y0": 580.1,
        "y1": 474.70000000000005
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 710.993,
        "sourceOrder": 1,
        "targetOrder": 0,
        "sourceWidth": 241.8,
        "targetWidth": 241.3,
        "y0": 713.1,
        "y1": 796.95
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 64.656,
        "sourceOrder": 0,
        "targetOrder": 0,
        "sourceWidth": 21.7,
        "targetWidth": 21.7,
        "y0": 473.45000000000005,
        "y1": 358.85
      },
      {
        "source": "operating_profit",
        "target": "tax",
        "value": 7.236,
        "sourceOrder": 1,
        "targetOrder": 0,
        "sourceWidth": 2.5,
        "targetWidth": 3.0,
        "y0": 485.55,
        "y1": 568.2
      },
      {
        "source": "other",
        "target": "net_profit",
        "value": 18.315,
        "sourceOrder": 0,
        "targetOrder": 1,
        "sourceWidth": 6.0,
        "targetWidth": 6.0,
        "y0": 420.1,
        "y1": 372.7
      },
      {
        "source": "operating_expenses",
        "target": "sm",
        "value": 401.607,
        "sourceOrder": 0,
        "targetOrder": 0,
        "sourceWidth": 136.2,
        "targetWidth": 136.7,
        "y0": 744.4,
        "y1": 752.95
      },
      {
        "source": "operating_expenses",
        "target": "rnd",
        "value": 223.281,
        "sourceOrder": 1,
        "targetOrder": 0,
        "sourceWidth": 75.3,
        "targetWidth": 75.4,
        "y0": 850.15,
        "y1": 945.0
      },
      {
        "source": "operating_expenses",
        "target": "ga",
        "value": 85.109,
        "sourceOrder": 2,
        "targetOrder": 0,
        "sourceWidth": 28.8,
        "targetWidth": 29.3,
        "y0": 902.2,
        "y1": 1118.15
      },
      {
        "source": "operating_expenses",
        "target": "restructuring",
        "value": 0.996,
        "sourceOrder": 3,
        "targetOrder": 0,
        "sourceWidth": 1.0,
        "targetWidth": 1.7,
        "y0": 917.1,
        "y1": 1278.35
      }
    ],
    "i18n": {
      "zh": {
        "name": "HubSpot · 2026 财年第三季度",
        "meta": {
          "title": "HubSpot 2026 财年第三季度利润表",
          "period": "2026 财年第三季度",
          "periodNote": "截至 2026 年 9 月",
          "titleSize": 116,
          "titleTextLength": 1850
        },
        "annotationsSvg": "<g>\n <rect data-annotation-clearance=\"true\" x=\"147\" y=\"1227\" width=\"570\" height=\"112\" rx=\"31\" fill=\"#33475b\"/>\n <text x=\"405\" y=\"1273\" fill=\"#fff\" text-anchor=\"end\" font-size=\"30\" font-weight=\"800\">客户数</text>\n <text x=\"413\" y=\"1273\" fill=\"#fff\" font-size=\"30\" data-operating-metric=\"customers\">312K</text>\n <text x=\"491\" y=\"1273\" fill=\"#fff\" font-size=\"30\">同比 +12%</text>\n <text x=\"443\" y=\"1314\" fill=\"#fff\" text-anchor=\"end\" font-size=\"30\" font-weight=\"800\">平均收入</text>\n <text x=\"451\" y=\"1314\" fill=\"#fff\" font-size=\"30\" data-operating-metric=\"average_revenue\">$12,038</text>\n <text x=\"573\" y=\"1314\" fill=\"#fff\" font-size=\"30\">同比 +4%</text>\n</g>",
        "nodes": {
          "subscription": {
            "label": "订阅",
            "notes": [
              "同比 +18%",
              "毛利率 84%"
            ]
          },
          "professional_services": {
            "label": "专业服务",
            "notes": [
              "同比 (3%)",
              "毛利率 15%"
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
              "利润率 83%",
              "同比 (1 个百分点)"
            ]
          },
          "cost_of_revenue": {
            "label": "收入成本"
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 8%",
              "同比 +6 个百分点"
            ]
          },
          "operating_expenses": {
            "label": "营业费用"
          },
          "other": {
            "label": "其他"
          },
          "net_profit": {
            "label": "净利润",
            "notes": [
              "利润率 9%",
              "同比 +7 个百分点"
            ]
          },
          "tax": {
            "label": "税费"
          },
          "sm": {
            "label": "销售与市场",
            "notes": [
              "占收入 42%",
              "同比 (2 个百分点)"
            ]
          },
          "rnd": {
            "label": "研发",
            "notes": [
              "占收入 24%",
              "同比 (5 个百分点)"
            ]
          },
          "ga": {
            "label": "管理费用",
            "notes": [
              "占收入 9%",
              "同比 (1 个百分点)"
            ]
          },
          "restructuring": {
            "label": "重组费用",
            "notes": [
              "占收入 0%",
              "同比 (0 个百分点)"
            ]
          }
        },
        "layout": {
          "labels": {
            "subscription": {
              "blocks": [
                {
                  "x": 428,
                  "top": 470,
                  "anchor": "middle",
                  "semanticRole": "amount",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#33475b"
                    }
                  ]
                },
                {
                  "x": 428,
                  "top": 522,
                  "anchor": "middle",
                  "semanticRole": "note",
                  "lines": [
                    {
                      "text": "同比 +18%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 213,
                  "top": 700,
                  "anchor": "middle",
                  "semanticRole": "name",
                  "lines": [
                    {
                      "text": "订阅",
                      "size": 40,
                      "weight": 800,
                      "color": "#33475b"
                    }
                  ]
                },
                {
                  "x": 213,
                  "top": 752,
                  "anchor": "middle",
                  "semanticRole": "note",
                  "lines": [
                    {
                      "text": "毛利率 84%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "professional_services": {
              "blocks": [
                {
                  "x": 428,
                  "top": 988,
                  "anchor": "middle",
                  "semanticRole": "amount",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#ff7a59"
                    }
                  ]
                },
                {
                  "x": 428,
                  "top": 1040,
                  "anchor": "middle",
                  "semanticRole": "note",
                  "lines": [
                    {
                      "text": "同比 (3%)",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 213,
                  "top": 1037,
                  "anchor": "middle",
                  "semanticRole": "name",
                  "lines": [
                    {
                      "text": "专业",
                      "size": 40,
                      "weight": 800,
                      "color": "#ff7a59"
                    },
                    {
                      "text": "服务",
                      "size": 40,
                      "weight": 800,
                      "color": "#ff7a59"
                    }
                  ],
                  "lineGap": 13
                },
                {
                  "x": 213,
                  "top": 1140,
                  "anchor": "middle",
                  "semanticRole": "note",
                  "lines": [
                    {
                      "text": "毛利率 15%",
                      "size": 27,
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
                  "x": 890,
                  "top": 512,
                  "anchor": "middle",
                  "semanticRole": "name",
                  "lines": [
                    {
                      "text": "收入",
                      "size": 40,
                      "weight": 800,
                      "color": "#33475b"
                    }
                  ]
                },
                {
                  "x": 890,
                  "top": 565,
                  "anchor": "middle",
                  "semanticRole": "amount",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#33475b"
                    }
                  ]
                },
                {
                  "x": 890,
                  "top": 618,
                  "anchor": "middle",
                  "semanticRole": "note",
                  "lines": [
                    {
                      "text": "同比 +17%",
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
                  "x": 1357,
                  "top": 381,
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
                  "x": 1357,
                  "top": 435,
                  "anchor": "middle",
                  "semanticRole": "amount",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#008f51"
                    }
                  ]
                },
                {
                  "x": 1357,
                  "top": 486,
                  "anchor": "middle",
                  "semanticRole": "note",
                  "lines": [
                    {
                      "text": "利润率 83%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 1357,
                  "top": 526,
                  "anchor": "middle",
                  "semanticRole": "note",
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
            "operating_profit": {
              "blocks": [
                {
                  "x": 1825,
                  "top": 275,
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
                  "x": 1825,
                  "top": 330,
                  "anchor": "middle",
                  "semanticRole": "amount",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#008f51"
                    }
                  ]
                },
                {
                  "x": 1825,
                  "top": 381,
                  "anchor": "middle",
                  "semanticRole": "note",
                  "lines": [
                    {
                      "text": "利润率 8%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 1825,
                  "top": 421,
                  "anchor": "middle",
                  "semanticRole": "note",
                  "lines": [
                    {
                      "text": "同比 +6 个百分点",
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
                  "x": 1357,
                  "top": 1110,
                  "anchor": "middle",
                  "semanticRole": "name",
                  "lines": [
                    {
                      "text": "收入",
                      "size": 36,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 1357,
                  "top": 1157,
                  "anchor": "middle",
                  "semanticRole": "name",
                  "lines": [
                    {
                      "text": "成本",
                      "size": 36,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 1357,
                  "top": 1205,
                  "anchor": "middle",
                  "semanticRole": "amount",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 36,
                      "weight": 400,
                      "color": "#941100"
                    }
                  ]
                }
              ]
            },
            "operating_expenses": {
              "blocks": [
                {
                  "x": 1827,
                  "top": 934,
                  "anchor": "middle",
                  "semanticRole": "name",
                  "lines": [
                    {
                      "text": "营业",
                      "size": 40,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 1827,
                  "top": 988,
                  "anchor": "middle",
                  "semanticRole": "name",
                  "lines": [
                    {
                      "text": "费用",
                      "size": 40,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 1827,
                  "top": 1041,
                  "anchor": "middle",
                  "semanticRole": "amount",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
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
                  "x": 2184,
                  "top": 438,
                  "anchor": "middle",
                  "semanticRole": "name",
                  "lines": [
                    {
                      "text": "其他",
                      "size": 31,
                      "weight": 800,
                      "color": "#008f51"
                    }
                  ]
                },
                {
                  "x": 2184,
                  "top": 480,
                  "anchor": "middle",
                  "semanticRole": "amount",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 32,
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
                  "x": 2466,
                  "top": 307,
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
                  "x": 2466,
                  "top": 360,
                  "anchor": "middle",
                  "semanticRole": "amount",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#008f51"
                    }
                  ]
                },
                {
                  "x": 2466,
                  "top": 412,
                  "anchor": "middle",
                  "semanticRole": "note",
                  "lines": [
                    {
                      "text": "利润率 9%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 2466,
                  "top": 451,
                  "anchor": "middle",
                  "semanticRole": "note",
                  "lines": [
                    {
                      "text": "同比 +7 个百分点",
                      "size": 27,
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
                  "x": 2464,
                  "top": 530,
                  "anchor": "middle",
                  "semanticRole": "name",
                  "lines": [
                    {
                      "text": "税费",
                      "size": 31,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2464,
                  "top": 574,
                  "anchor": "middle",
                  "semanticRole": "amount",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 32,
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
                  "x": 2464,
                  "top": 693,
                  "anchor": "middle",
                  "semanticRole": "name",
                  "lines": [
                    {
                      "text": "销售与市场",
                      "size": 31,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2464,
                  "top": 735,
                  "anchor": "middle",
                  "semanticRole": "amount",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2464,
                  "top": 777,
                  "anchor": "middle",
                  "semanticRole": "note",
                  "lines": [
                    {
                      "text": "占收入 42%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 2464,
                  "top": 817,
                  "anchor": "middle",
                  "semanticRole": "note",
                  "lines": [
                    {
                      "text": "同比 (2 个百分点)",
                      "size": 27,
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
                  "x": 2464,
                  "top": 875,
                  "anchor": "middle",
                  "semanticRole": "name",
                  "lines": [
                    {
                      "text": "研发",
                      "size": 31,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2464,
                  "top": 917,
                  "anchor": "middle",
                  "semanticRole": "amount",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2464,
                  "top": 959,
                  "anchor": "middle",
                  "semanticRole": "note",
                  "lines": [
                    {
                      "text": "占收入 24%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 2464,
                  "top": 999,
                  "anchor": "middle",
                  "semanticRole": "note",
                  "lines": [
                    {
                      "text": "同比 (5 个百分点)",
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
                  "x": 2464,
                  "top": 1057,
                  "anchor": "middle",
                  "semanticRole": "name",
                  "lines": [
                    {
                      "text": "管理费用",
                      "size": 31,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2464,
                  "top": 1099,
                  "anchor": "middle",
                  "semanticRole": "amount",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2464,
                  "top": 1141,
                  "anchor": "middle",
                  "semanticRole": "note",
                  "lines": [
                    {
                      "text": "占收入 9%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 2464,
                  "top": 1181,
                  "anchor": "middle",
                  "semanticRole": "note",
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
            "restructuring": {
              "blocks": [
                {
                  "x": 2464,
                  "top": 1237,
                  "anchor": "middle",
                  "semanticRole": "name",
                  "lines": [
                    {
                      "text": "重组费用",
                      "size": 31,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2464,
                  "top": 1279,
                  "anchor": "middle",
                  "semanticRole": "amount",
                  "lines": [
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2464,
                  "top": 1321,
                  "anchor": "middle",
                  "semanticRole": "note",
                  "lines": [
                    {
                      "text": "占收入 0%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 2464,
                  "top": 1361,
                  "anchor": "middle",
                  "semanticRole": "note",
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
        }
      }
    }
  };
  window.DATASETS.push(d);
}
