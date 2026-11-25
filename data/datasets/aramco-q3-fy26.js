(function () {
  const d = {
    "key": "aramco-q3-fy26",
    "name": "Saudi Aramco · Q3 FY26",
    "company": "Saudi Aramco",
    "meta": {
      "company": "Saudi Aramco",
      "title": "Aramco Q3 FY26 Income Statement",
      "period": "Q3 FY26",
      "periodNote": "Ending Sep. 2026",
      "currency": "",
      "unit": "B",
      "decimals": 0,
      "referenceImage": {
        "src": "input/processed/aramco-q3-fy26.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1334,
      "titleY": 181,
      "titleSize": 126,
      "titleWeight": 800,
      "titleTextLength": 2208,
      "hidePeriodStamp": true
    },
    "render": {
      "background": "#f2f2f2",
      "titleColor": "#155077",
      "noteColor": "#777777",
      "nodeWidth": 72,
      "nodeRadius": 0,
      "palette": {
        "source": {
          "node": "#007eac",
          "label": "#007dac"
        },
        "hub": {
          "node": "#007eac",
          "label": "#007dac"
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
        "source": "#85bdd2",
        "hub": "#85bdd2",
        "profit": "#99cd99",
        "cost": "#e08585"
      },
      "linkOpacity": 1,
      "allowRasterAnnotations": true,
      "interfaceAudit": {
        "mode": "error"
      }
    },
    "annotationsSvg": "<text x=\"234\" y=\"280\" font-size=\"40\" font-weight=\"800\" fill=\"#005392\">In SAR billion</text>",
    "rasterAnnotations": [
      {
        "key": "aramco-company-lockup",
        "href": "data/assets/raster-annotations/aramco/company-lockup-q3-fy24.png",
        "x": 761,
        "y": 222,
        "width": 721,
        "height": 199,
        "clearance": true
      }
    ],
    "nodes": [
      {
        "id": "crude_oil",
        "label": "Crude Oil",
        "value": 183,
        "valueText": "183B",
        "type": "source",
        "col": 0,
        "order": 0,
        "notes": [
          "+16% Y/Y"
        ]
      },
      {
        "id": "refined_chemical_products",
        "label": [
          "Refined &",
          "Chemical products"
        ],
        "value": 255,
        "valueText": "255B",
        "type": "source",
        "col": 0,
        "order": 1,
        "notes": [
          "+23% Y/Y"
        ]
      },
      {
        "id": "natural_gas_ngls",
        "label": [
          "Natural gas",
          "& NGLs"
        ],
        "value": 17,
        "valueText": "17B",
        "type": "source",
        "col": 0,
        "order": 2,
        "notes": [
          "(9%) Y/Y"
        ]
      },
      {
        "id": "other",
        "label": "Other",
        "value": 10,
        "valueText": "10B",
        "type": "source",
        "col": 0,
        "order": 3,
        "notes": [
          "+185% Y/Y"
        ]
      },
      {
        "id": "reported_revenue",
        "label": "Revenue",
        "value": 464,
        "valueText": "464B",
        "type": "hub",
        "col": 1,
        "order": 0,
        "notes": [
          "+20% Y/Y"
        ]
      },
      {
        "id": "other_income_related_sales",
        "label": [
          "Other income",
          "related to sales"
        ],
        "value": 63,
        "valueText": "63B",
        "type": "source",
        "col": 1,
        "order": 1,
        "notes": [
          "+95% Y/Y"
        ]
      },
      {
        "id": "revenue",
        "label": [
          "Revenue &",
          "Other income"
        ],
        "value": 527,
        "valueText": "527B",
        "type": "hub",
        "col": 2,
        "order": 0,
        "notes": [
          "+26% Y/Y"
        ]
      },
      {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 222,
        "valueText": "222B",
        "type": "profit",
        "col": 3,
        "order": 0,
        "notes": [
          "42% margin",
          "(4pp) Y/Y"
        ]
      },
      {
        "id": "operating_other",
        "label": "Other",
        "value": 26,
        "valueText": "26B",
        "type": "profit",
        "col": 3,
        "order": 1
      },
      {
        "id": "operating_expenses",
        "label": [
          "Operating",
          "expenses"
        ],
        "value": 330,
        "valueText": "(330B)",
        "type": "cost",
        "col": 3,
        "order": 2
      },
      {
        "id": "finance",
        "label": "Finance",
        "value": 4,
        "valueText": "4B",
        "type": "profit",
        "col": 4,
        "order": 0
      },
      {
        "id": "net_profit",
        "label": "Net profit",
        "value": 136,
        "valueText": "136B",
        "type": "profit",
        "col": 5,
        "order": 0,
        "notes": [
          "26% margin",
          "+2pp Y/Y"
        ]
      },
      {
        "id": "tax",
        "label": "Tax",
        "value": 91,
        "valueText": "(91B)",
        "type": "cost",
        "col": 5,
        "order": 1
      },
      {
        "id": "purchases",
        "label": "Purchases",
        "value": 170,
        "valueText": "(170B)",
        "type": "cost",
        "col": 5,
        "order": 2
      },
      {
        "id": "royalties",
        "label": "Royalties",
        "value": 61,
        "valueText": "(61B)",
        "type": "cost",
        "col": 5,
        "order": 3
      },
      {
        "id": "sga",
        "label": "SG&A",
        "value": 46,
        "valueText": "(46B)",
        "type": "cost",
        "col": 5,
        "order": 4
      },
      {
        "id": "producing_manufacturing",
        "label": [
          "Producing &",
          "Manufacturing"
        ],
        "value": 26,
        "valueText": "(26B)",
        "type": "cost",
        "col": 5,
        "order": 5
      },
      {
        "id": "da",
        "label": "D&A",
        "value": 25,
        "valueText": "(25B)",
        "type": "cost",
        "col": 5,
        "order": 6
      },
      {
        "id": "exploration",
        "label": "Exploration",
        "value": 1,
        "valueText": "(1B)",
        "type": "cost",
        "col": 5,
        "order": 7,
        "color": "#e39595"
      },
      {
        "id": "rnd",
        "label": "R&D",
        "value": 1,
        "valueText": "(1B)",
        "type": "cost",
        "col": 5,
        "order": 8,
        "color": "#d19494"
      }
    ],
    "links": [
      {
        "source": "crude_oil",
        "target": "reported_revenue",
        "value": 183,
        "sourceWidth": 121.0,
        "targetWidth": 121,
        "y0": 517.0,
        "y1": 651.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#85bdd2"
      },
      {
        "source": "refined_chemical_products",
        "target": "reported_revenue",
        "value": 255,
        "sourceWidth": 169.5,
        "targetWidth": 169,
        "y0": 791.75,
        "y1": 796.5,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#85bdd2"
      },
      {
        "source": "natural_gas_ngls",
        "target": "reported_revenue",
        "value": 17,
        "sourceWidth": 11.5,
        "targetWidth": 10.5,
        "y0": 1006.75,
        "y1": 886.25,
        "sourceOrder": 0,
        "targetOrder": 2,
        "linkTint": "#85bdd2"
      },
      {
        "source": "other",
        "target": "reported_revenue",
        "value": 10,
        "sourceWidth": 6.5,
        "targetWidth": 6.5,
        "y0": 1150.25,
        "y1": 894.75,
        "sourceOrder": 0,
        "targetOrder": 3,
        "linkTint": "#85bdd2"
      },
      {
        "source": "reported_revenue",
        "target": "revenue",
        "value": 464,
        "sourceWidth": 307,
        "targetWidth": 307,
        "y0": 744.5,
        "y1": 878.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#85bdd2"
      },
      {
        "source": "other_income_related_sales",
        "target": "revenue",
        "value": 63,
        "sourceWidth": 42.0,
        "targetWidth": 42,
        "y0": 1138.5,
        "y1": 1053.0,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#85bdd2"
      },
      {
        "source": "revenue",
        "target": "operating_profit",
        "value": 196.362,
        "sourceWidth": 130.5,
        "targetWidth": 130.5,
        "y0": 790.25,
        "y1": 646.25,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "revenue",
        "target": "operating_expenses",
        "value": 330,
        "sourceWidth": 218.5,
        "targetWidth": 219.0,
        "y0": 964.75,
        "y1": 1060.0,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_other",
        "target": "operating_profit",
        "value": 26,
        "sourceWidth": 17.5,
        "targetWidth": 16.0,
        "y0": 766.75,
        "y1": 719.5,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#99cd99"
      },
      {
        "source": "finance",
        "target": "net_profit",
        "value": 4,
        "sourceWidth": 2.8,
        "targetWidth": 2.0,
        "y0": 438.9,
        "y1": 455.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 131.58,
        "sourceWidth": 86.5,
        "targetWidth": 87.5,
        "y0": 624.25,
        "y1": 500.25,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#99cd99"
      },
      {
        "source": "operating_profit",
        "target": "tax",
        "value": 91,
        "sourceWidth": 60.0,
        "targetWidth": 60.0,
        "y0": 697.5,
        "y1": 653.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "purchases",
        "value": 170,
        "sourceWidth": 112.0,
        "targetWidth": 112.5,
        "y0": 1006.5,
        "y1": 841.25,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "royalties",
        "value": 61,
        "sourceWidth": 40.5,
        "targetWidth": 40.5,
        "y0": 1082.75,
        "y1": 960.25,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "sga",
        "value": 46,
        "sourceWidth": 30.5,
        "targetWidth": 31,
        "y0": 1118.25,
        "y1": 1051.5,
        "sourceOrder": 2,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "producing_manufacturing",
        "value": 26,
        "sourceWidth": 17.5,
        "targetWidth": 17.0,
        "y0": 1142.25,
        "y1": 1136.0,
        "sourceOrder": 3,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "da",
        "value": 25,
        "sourceWidth": 15,
        "targetWidth": 17,
        "y0": 1158.5,
        "y1": 1220.5,
        "sourceOrder": 4,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "exploration",
        "value": 1,
        "sourceWidth": 2,
        "targetWidth": 2.0,
        "y0": 1167.0,
        "y1": 1299.5,
        "sourceOrder": 5,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "rnd",
        "value": 1,
        "sourceWidth": 1.5,
        "targetWidth": 1.4,
        "y0": 1168.75,
        "y1": 1375.1,
        "sourceOrder": 6,
        "targetOrder": 0,
        "linkTint": "#e08585"
      }
    ],
    "layout": {
      "nodes": {
        "crude_oil": {
          "x": 420,
          "y": 456.5,
          "height": 121,
          "width": 72
        },
        "refined_chemical_products": {
          "x": 420,
          "y": 707,
          "height": 169.5,
          "width": 72
        },
        "natural_gas_ngls": {
          "x": 420,
          "y": 1001,
          "height": 11.5,
          "width": 72
        },
        "other": {
          "x": 420,
          "y": 1147,
          "height": 6.5,
          "width": 72
        },
        "reported_revenue": {
          "x": 887,
          "y": 591,
          "height": 307,
          "width": 72
        },
        "other_income_related_sales": {
          "x": 887,
          "y": 1117.5,
          "height": 42,
          "width": 72
        },
        "revenue": {
          "x": 1354,
          "y": 725,
          "height": 349,
          "width": 72
        },
        "operating_profit": {
          "x": 1821,
          "y": 581,
          "height": 146.5,
          "width": 72
        },
        "operating_other": {
          "x": 1717,
          "y": 758,
          "height": 17.5,
          "width": 72
        },
        "operating_expenses": {
          "x": 1821,
          "y": 950.5,
          "height": 219,
          "width": 72
        },
        "finance": {
          "x": 2147,
          "y": 437.5,
          "height": 2.8,
          "width": 72
        },
        "net_profit": {
          "x": 2288,
          "y": 454.5,
          "height": 89.5,
          "width": 72
        },
        "tax": {
          "x": 2288,
          "y": 623.5,
          "height": 60,
          "width": 72
        },
        "purchases": {
          "x": 2288,
          "y": 785,
          "height": 112.5,
          "width": 72
        },
        "royalties": {
          "x": 2288,
          "y": 940,
          "height": 40.5,
          "width": 72
        },
        "sga": {
          "x": 2288,
          "y": 1036,
          "height": 31,
          "width": 72
        },
        "producing_manufacturing": {
          "x": 2288,
          "y": 1127.5,
          "height": 17,
          "width": 72
        },
        "da": {
          "x": 2288,
          "y": 1212,
          "height": 17,
          "width": 72
        },
        "exploration": {
          "x": 2288,
          "y": 1298.5,
          "height": 2,
          "width": 72
        },
        "rnd": {
          "x": 2288,
          "y": 1374.4,
          "height": 1.4,
          "width": 72
        }
      },
      "scale": 0.662,
      "labels": {
        "crude_oil": {
          "blocks": [
            {
              "x": 456,
              "top": 355,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#007dac"
                },
                {
                  "text": "+16% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#777777"
                }
              ]
            },
            {
              "x": 397,
              "top": 493,
              "anchor": "end",
              "lineGap": 12,
              "lines": [
                {
                  "text": "Crude Oil",
                  "size": 40,
                  "weight": 800,
                  "color": "#007dac"
                }
              ]
            }
          ]
        },
        "refined_chemical_products": {
          "blocks": [
            {
              "x": 456,
              "top": 608,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#007dac"
                },
                {
                  "text": "+23% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#777777"
                }
              ]
            },
            {
              "x": 393,
              "top": 741.3,
              "anchor": "end",
              "lineGap": 12,
              "lines": [
                {
                  "text": "Refined &",
                  "size": 40,
                  "weight": 800,
                  "color": "#007dac"
                },
                {
                  "text": "Chemical products",
                  "size": 40,
                  "weight": 800,
                  "color": "#007dac"
                }
              ]
            }
          ]
        },
        "natural_gas_ngls": {
          "blocks": [
            {
              "x": 456,
              "top": 897,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#007dac"
                },
                {
                  "text": "(9%) Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#777777"
                }
              ]
            },
            {
              "x": 387,
              "top": 956.3,
              "anchor": "end",
              "lineGap": 12,
              "lines": [
                {
                  "text": "Natural gas",
                  "size": 40,
                  "weight": 800,
                  "color": "#007dac"
                },
                {
                  "text": "& NGLs",
                  "size": 40,
                  "weight": 800,
                  "color": "#007dac"
                }
              ]
            }
          ]
        },
        "other": {
          "blocks": [
            {
              "x": 456,
              "top": 1044,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#007dac"
                },
                {
                  "text": "+185% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#777777"
                }
              ]
            },
            {
              "x": 374,
              "top": 1125.8,
              "anchor": "end",
              "lineGap": 12,
              "lines": [
                {
                  "text": "Other",
                  "size": 40,
                  "weight": 800,
                  "color": "#007dac"
                }
              ]
            }
          ]
        },
        "reported_revenue": {
          "blocks": [
            {
              "x": 923,
              "top": 442,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Revenue",
                  "size": 40,
                  "weight": 800,
                  "color": "#007dac"
                },
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#007dac"
                },
                {
                  "text": "+20% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#777777"
                }
              ]
            }
          ]
        },
        "other_income_related_sales": {
          "blocks": [
            {
              "x": 923,
              "top": 1171,
              "anchor": "middle",
              "lineGap": 10,
              "lines": [
                {
                  "text": "Other income",
                  "size": 40,
                  "weight": 800,
                  "color": "#007dac"
                },
                {
                  "text": "related to sales",
                  "size": 40,
                  "weight": 800,
                  "color": "#007dac"
                },
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#007dac"
                },
                {
                  "text": "+95% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#777777"
                }
              ]
            }
          ]
        },
        "revenue": {
          "blocks": [
            {
              "x": 1390,
              "top": 521,
              "anchor": "middle",
              "lineGap": 10,
              "lines": [
                {
                  "text": "Revenue &",
                  "size": 40,
                  "weight": 800,
                  "color": "#007dac"
                },
                {
                  "text": "Other income",
                  "size": 40,
                  "weight": 800,
                  "color": "#007dac"
                },
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#007dac"
                },
                {
                  "text": "+26% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#777777"
                }
              ]
            }
          ]
        },
        "operating_profit": {
          "blocks": [
            {
              "x": 1868,
              "top": 391,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Operating profit",
                  "size": 40,
                  "weight": 800,
                  "color": "#008f51"
                },
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#008f51"
                },
                {
                  "text": "42% margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#777777"
                },
                {
                  "text": "(4pp) Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#777777"
                }
              ]
            }
          ]
        },
        "operating_other": {
          "blocks": [
            {
              "x": 1758,
              "top": 789,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Other",
                  "size": 31,
                  "weight": 800,
                  "color": "#008e00"
                },
                {
                  "text": "$value",
                  "size": 31,
                  "weight": 400,
                  "color": "#008e00"
                }
              ]
            }
          ]
        },
        "operating_expenses": {
          "blocks": [
            {
              "x": 1857,
              "top": 1186,
              "anchor": "middle",
              "lineGap": 10,
              "lines": [
                {
                  "text": "Operating",
                  "size": 35,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "expenses",
                  "size": 35,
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
        "finance": {
          "blocks": [
            {
              "x": 2180,
              "top": 348,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Finance",
                  "size": 30,
                  "weight": 800,
                  "color": "#008e00"
                },
                {
                  "text": "$value",
                  "size": 30,
                  "weight": 400,
                  "color": "#008e00"
                }
              ]
            }
          ]
        },
        "net_profit": {
          "blocks": [
            {
              "x": 2475,
              "top": 434,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Net profit",
                  "size": 40,
                  "weight": 800,
                  "color": "#008f51"
                },
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#008f51"
                },
                {
                  "text": "26% margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#777777"
                },
                {
                  "text": "+2pp Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#777777"
                }
              ]
            }
          ]
        },
        "tax": {
          "blocks": [
            {
              "x": 2408,
              "top": 642,
              "anchor": "start",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Tax",
                  "size": 30,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2472,
              "top": 642,
              "anchor": "start",
              "lineGap": 9,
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
        "purchases": {
          "blocks": [
            {
              "x": 2377,
              "top": 825,
              "anchor": "start",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Purchases",
                  "size": 30,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2538,
              "top": 825,
              "anchor": "start",
              "lineGap": 9,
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
        "royalties": {
          "blocks": [
            {
              "x": 2396,
              "top": 945,
              "anchor": "start",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Royalties",
                  "size": 30,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2542,
              "top": 945,
              "anchor": "start",
              "lineGap": 9,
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
        "sga": {
          "blocks": [
            {
              "x": 2436,
              "top": 1034,
              "anchor": "start",
              "lineGap": 9,
              "lines": [
                {
                  "text": "SG&A",
                  "size": 30,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2526,
              "top": 1034,
              "anchor": "start",
              "lineGap": 9,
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
        "producing_manufacturing": {
          "blocks": [
            {
              "x": 2509,
              "top": 1079,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Producing &",
                  "size": 30,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "Manufacturing",
                  "size": 30,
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
        "da": {
          "blocks": [
            {
              "x": 2438,
              "top": 1210,
              "anchor": "start",
              "lineGap": 9,
              "lines": [
                {
                  "text": "D&A",
                  "size": 30,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2511,
              "top": 1210,
              "anchor": "start",
              "lineGap": 9,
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
        "exploration": {
          "blocks": [
            {
              "x": 2392,
              "top": 1279,
              "anchor": "start",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Exploration",
                  "size": 30,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2574,
              "top": 1279,
              "anchor": "start",
              "lineGap": 9,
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
        "rnd": {
          "blocks": [
            {
              "x": 2422,
              "top": 1348,
              "anchor": "start",
              "lineGap": 9,
              "lines": [
                {
                  "text": "R&D",
                  "size": 30,
                  "weight": 800,
                  "color": "#941100"
                }
              ]
            },
            {
              "x": 2496,
              "top": 1348,
              "anchor": "start",
              "lineGap": 9,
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
        }
      }
    },
    "i18n": {
      "zh": {
        "name": "沙特阿美 · 2026 财年第三季度",
        "meta": {
          "title": "沙特阿美 2026 财年第三季度利润表",
          "titleSize": 105,
          "titleTextLength": 1600
        },
        "annotationsSvg": "<text x=\"234\" y=\"280\" font-size=\"40\" font-weight=\"800\" fill=\"#005392\">单位：十亿沙特里亚尔</text>",
        "nodes": {
          "crude_oil": {
            "label": "原油",
            "notes": [
              "同比 +16%"
            ]
          },
          "refined_chemical_products": {
            "label": "炼油及化工产品",
            "notes": [
              "同比 +23%"
            ]
          },
          "natural_gas_ngls": {
            "label": "天然气及天然气液",
            "notes": [
              "同比 -9%"
            ]
          },
          "other": {
            "label": "其他",
            "notes": [
              "同比 +185%"
            ]
          },
          "reported_revenue": {
            "label": "收入",
            "notes": [
              "同比 +20%"
            ]
          },
          "other_income_related_sales": {
            "label": "销售相关其他收入",
            "notes": [
              "同比 +95%"
            ]
          },
          "revenue": {
            "label": "收入与其他收入",
            "notes": [
              "同比 +26%"
            ]
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 42%",
              "同比 -4 个百分点"
            ]
          },
          "operating_other": {
            "label": "其他"
          },
          "operating_expenses": {
            "label": "营业费用"
          },
          "finance": {
            "label": "财务收益"
          },
          "net_profit": {
            "label": "净利润",
            "notes": [
              "利润率 26%",
              "同比 +2 个百分点"
            ]
          },
          "tax": {
            "label": "税费"
          },
          "purchases": {
            "label": "采购"
          },
          "royalties": {
            "label": "特许权使用费"
          },
          "sga": {
            "label": "销售、一般及行政费用"
          },
          "producing_manufacturing": {
            "label": "生产及制造"
          },
          "da": {
            "label": "折旧及摊销"
          },
          "exploration": {
            "label": "勘探"
          },
          "rnd": {
            "label": "研发"
          }
        },
        "layout": {
          "labels": {
            "crude_oil": {
              "blocks": [
                {
                  "x": 456,
                  "top": 355,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#007dac"
                    },
                    {
                      "text": "同比 +16%",
                      "size": 28,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ]
                },
                {
                  "x": 397,
                  "top": 492.55,
                  "anchor": "end",
                  "lineGap": 12,
                  "lines": [
                    {
                      "text": "原油",
                      "size": 40,
                      "weight": 800,
                      "color": "#007dac"
                    }
                  ]
                }
              ]
            },
            "refined_chemical_products": {
              "blocks": [
                {
                  "x": 456,
                  "top": 608,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#007dac"
                    },
                    {
                      "text": "同比 +23%",
                      "size": 28,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ]
                },
                {
                  "x": 393,
                  "top": 767.3,
                  "anchor": "end",
                  "lineGap": 12,
                  "lines": [
                    {
                      "text": "炼油及化工产品",
                      "size": 40,
                      "weight": 800,
                      "color": "#007dac"
                    }
                  ]
                }
              ]
            },
            "natural_gas_ngls": {
              "blocks": [
                {
                  "x": 456,
                  "top": 897,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#007dac"
                    },
                    {
                      "text": "同比 -9%",
                      "size": 28,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ]
                },
                {
                  "x": 387,
                  "top": 982.3,
                  "anchor": "end",
                  "lineGap": 12,
                  "lines": [
                    {
                      "text": "天然气及天然气液",
                      "size": 40,
                      "weight": 800,
                      "color": "#007dac"
                    }
                  ]
                }
              ]
            },
            "other": {
              "blocks": [
                {
                  "x": 456,
                  "top": 1044,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#007dac"
                    },
                    {
                      "text": "同比 +185%",
                      "size": 28,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ]
                },
                {
                  "x": 374,
                  "top": 1125.8,
                  "anchor": "end",
                  "lineGap": 12,
                  "lines": [
                    {
                      "text": "其他",
                      "size": 40,
                      "weight": 800,
                      "color": "#007dac"
                    }
                  ]
                }
              ]
            },
            "reported_revenue": {
              "blocks": [
                {
                  "x": 923,
                  "top": 442,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 40,
                      "weight": 800,
                      "color": "#007dac"
                    },
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#007dac"
                    },
                    {
                      "text": "同比 +20%",
                      "size": 28,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ]
                }
              ]
            },
            "other_income_related_sales": {
              "blocks": [
                {
                  "x": 923,
                  "top": 1171,
                  "anchor": "middle",
                  "lineGap": 10,
                  "lines": [
                    {
                      "text": "销售相关其他收入",
                      "size": 40,
                      "weight": 800,
                      "color": "#007dac"
                    },
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#007dac"
                    },
                    {
                      "text": "同比 +95%",
                      "size": 28,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ]
                }
              ]
            },
            "revenue": {
              "blocks": [
                {
                  "x": 1390,
                  "top": 521,
                  "anchor": "middle",
                  "lineGap": 10,
                  "lines": [
                    {
                      "text": "收入与其他收入",
                      "size": 40,
                      "weight": 800,
                      "color": "#007dac"
                    },
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#007dac"
                    },
                    {
                      "text": "同比 +26%",
                      "size": 28,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ]
                }
              ]
            },
            "operating_profit": {
              "blocks": [
                {
                  "x": 1868,
                  "top": 391,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "营业利润",
                      "size": 40,
                      "weight": 800,
                      "color": "#008f51"
                    },
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#008f51"
                    },
                    {
                      "text": "利润率 42%",
                      "size": 28,
                      "weight": 400,
                      "color": "#777777"
                    },
                    {
                      "text": "同比 -4 个百分点",
                      "size": 28,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ]
                }
              ]
            },
            "operating_other": {
              "blocks": [
                {
                  "x": 1758,
                  "top": 789,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "其他",
                      "size": 31,
                      "weight": 800,
                      "color": "#008e00"
                    },
                    {
                      "text": "$value",
                      "size": 31,
                      "weight": 400,
                      "color": "#008e00"
                    }
                  ]
                }
              ]
            },
            "operating_expenses": {
              "blocks": [
                {
                  "x": 1857,
                  "top": 1186,
                  "anchor": "middle",
                  "lineGap": 10,
                  "lines": [
                    {
                      "text": "营业费用",
                      "size": 35,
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
            "finance": {
              "blocks": [
                {
                  "x": 2180,
                  "top": 348,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "财务收益",
                      "size": 30,
                      "weight": 800,
                      "color": "#008e00"
                    },
                    {
                      "text": "$value",
                      "size": 30,
                      "weight": 400,
                      "color": "#008e00"
                    }
                  ]
                }
              ]
            },
            "net_profit": {
              "blocks": [
                {
                  "x": 2475,
                  "top": 434,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "净利润",
                      "size": 40,
                      "weight": 800,
                      "color": "#008f51"
                    },
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#008f51"
                    },
                    {
                      "text": "利润率 26%",
                      "size": 28,
                      "weight": 400,
                      "color": "#777777"
                    },
                    {
                      "text": "同比 +2 个百分点",
                      "size": 28,
                      "weight": 400,
                      "color": "#777777"
                    }
                  ]
                }
              ]
            },
            "tax": {
              "blocks": [
                {
                  "x": 2380,
                  "top": 642,
                  "anchor": "start",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "税费",
                      "size": 30,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2449,
                  "top": 642,
                  "anchor": "start",
                  "lineGap": 9,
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
            "purchases": {
              "blocks": [
                {
                  "x": 2380,
                  "top": 825,
                  "anchor": "start",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "采购",
                      "size": 30,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2449,
                  "top": 825,
                  "anchor": "start",
                  "lineGap": 9,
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
            "royalties": {
              "blocks": [
                {
                  "x": 2380,
                  "top": 945,
                  "anchor": "start",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "特许权使用费",
                      "size": 30,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2569,
                  "top": 945,
                  "anchor": "start",
                  "lineGap": 9,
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
            "sga": {
              "blocks": [
                {
                  "x": 2380,
                  "top": 1034,
                  "anchor": "start",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "销售、一般及行政费用",
                      "size": 20,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2589,
                  "top": 1034,
                  "anchor": "start",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 20,
                      "weight": 400,
                      "color": "#941100"
                    }
                  ]
                }
              ]
            },
            "producing_manufacturing": {
              "blocks": [
                {
                  "x": 2509,
                  "top": 1079,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "生产及制造",
                      "size": 30,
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
            "da": {
              "blocks": [
                {
                  "x": 2380,
                  "top": 1210,
                  "anchor": "start",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "折旧及摊销",
                      "size": 30,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2539,
                  "top": 1210,
                  "anchor": "start",
                  "lineGap": 9,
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
            "exploration": {
              "blocks": [
                {
                  "x": 2380,
                  "top": 1279,
                  "anchor": "start",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "勘探",
                      "size": 30,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2449,
                  "top": 1279,
                  "anchor": "start",
                  "lineGap": 9,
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
            "rnd": {
              "blocks": [
                {
                  "x": 2380,
                  "top": 1348,
                  "anchor": "start",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "研发",
                      "size": 30,
                      "weight": 800,
                      "color": "#941100"
                    }
                  ]
                },
                {
                  "x": 2449,
                  "top": 1348,
                  "anchor": "start",
                  "lineGap": 9,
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
            }
          }
        }
      }
    }
  };
  (window.DATASETS = window.DATASETS || []).push(d);
})();
