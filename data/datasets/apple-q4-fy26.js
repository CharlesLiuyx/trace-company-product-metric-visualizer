/* Apple Q4 FY26 income statement. Geometry measured in native Source pixels. */
(function () {
  const applePath = window.SANKEY_BRAND?.apple || 'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701';
  const services = window.SANKEY_BUSINESS_ICONS?.appleServicesCluster || '';

  function appleGlyph(x, y, size) {
    return `<g transform="translate(${x} ${y}) scale(${size / 24})"><path d="${applePath}"/></g>`;
  }

  const d = {
    "key": "apple-q4-fy26",
    "name": "Apple · Q4 FY26",
    "company": "Apple",
    "meta": {
      "title": "Apple Q4 FY26 Income Statement",
      "period": "Q4 FY26",
      "periodNote": "Ending Sep. 2026",
      "currency": "$",
      "unit": "B",
      "decimals": 1,
      "referenceImage": {
        "src": "input/processed/apple-q4-fy26.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1333.5,
      "titleY": 199,
      "titleSize": 126,
      "titleWeight": 800,
      "titleTextLength": 2080,
      "periodX": 2436,
      "periodY": 273,
      "periodNoteY": 325,
      "logoX": 1054,
      "logoY": 231,
      "logoWidth": 226,
      "logoHeight": 267,
      "logoViewBox": "1.75 0 20.5 24"
    },
    "layout": {
      "nodes": {
        "iphone": {
          "x": 388,
          "y": 425,
          "width": 73,
          "height": 209
        },
        "mac": {
          "x": 388,
          "y": 764,
          "width": 73,
          "height": 39
        },
        "ipad": {
          "x": 388,
          "y": 926,
          "width": 73,
          "height": 23
        },
        "wearables": {
          "x": 388,
          "y": 1079,
          "width": 73,
          "height": 30
        },
        "products": {
          "x": 762,
          "y": 583,
          "width": 72,
          "height": 300
        },
        "services": {
          "x": 762,
          "y": 1204,
          "width": 72,
          "height": 114
        },
        "revenue": {
          "x": 1136,
          "y": 691,
          "width": 72,
          "height": 415
        },
        "gross_profit": {
          "x": 1509,
          "y": 591,
          "width": 73,
          "height": 199
        },
        "cost_of_revenue": {
          "x": 1509,
          "y": 1024,
          "width": 73,
          "height": 216
        },
        "operating_profit": {
          "x": 1883,
          "y": 483,
          "width": 73,
          "height": 129
        },
        "operating_expenses": {
          "x": 1883,
          "y": 795,
          "width": 73,
          "height": 70
        },
        "product_cost": {
          "x": 1726,
          "y": 1060,
          "width": 72,
          "height": 189
        },
        "service_cost": {
          "x": 1726,
          "y": 1317,
          "width": 72,
          "height": 27
        },
        "net_profit": {
          "x": 2256,
          "y": 400,
          "width": 73,
          "height": 111
        },
        "tax": {
          "x": 2256,
          "y": 696,
          "width": 73,
          "height": 20
        },
        "rnd": {
          "x": 2256,
          "y": 865,
          "width": 73,
          "height": 42
        },
        "sga": {
          "x": 2256,
          "y": 1085,
          "width": 73,
          "height": 27
        },
        "other_income": {
          "x": 2143,
          "y": 557.25,
          "width": 72,
          "height": 2.25
        }
      },
      "labels": {
        "iphone": {
          "blocks": [
            {
              "x": 424,
              "top": 330,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#000000"
                },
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
        "mac": {
          "blocks": [
            {
              "x": 424,
              "top": 670,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#000000"
                },
                {
                  "text": "+24% Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 213,
              "top": 741,
              "anchor": "start",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Mac",
                  "size": 65,
                  "weight": 750,
                  "color": "#000000"
                }
              ],
              "semanticRole": "name"
            },
            {
              "x": 212,
              "top": 809,
              "anchor": "start",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Air, Pro, Mini",
                  "size": 22,
                  "weight": 400,
                  "color": "#666666"
                }
              ],
              "semanticRole": "note"
            }
          ]
        },
        "ipad": {
          "blocks": [
            {
              "x": 424,
              "top": 830,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#000000"
                },
                {
                  "text": "(10%) Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "wearables": {
          "blocks": [
            {
              "x": 422,
              "top": 984,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#000000"
                },
                {
                  "text": "(8%) Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 222,
              "top": 1125,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Wearables, Home, and",
                  "size": 22,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "Accessories",
                  "size": 22,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "products": {
          "blocks": [
            {
              "x": 797,
              "top": 436,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Products",
                  "size": 39,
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
                  "text": "+12% Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "services": {
          "blocks": [
            {
              "x": 797,
              "top": 1053,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Services",
                  "size": 39,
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
                  "text": "+10% Y/Y",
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
              "x": 1167,
              "top": 544,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Revenue",
                  "size": 39,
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
                  "text": "+12% Y/Y",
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
              "x": 1547,
              "top": 404,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Gross profit",
                  "size": 39,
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
                  "text": "48% margin",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+1pp Y/Y",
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
              "x": 1545,
              "top": 1253,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Cost of",
                  "size": 39,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "revenue",
                  "size": 39,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 39,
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
              "x": 1918,
              "top": 299,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Operating profit",
                  "size": 39,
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
                  "text": "31% margin",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                },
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
        "operating_expenses": {
          "blocks": [
            {
              "x": 1919,
              "top": 882,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Operating",
                  "size": 39,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "expenses",
                  "size": 39,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#941100"
                }
              ]
            }
          ]
        },
        "product_cost": {
          "blocks": [
            {
              "x": 1926,
              "top": 1097,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Products",
                  "size": 31,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 31,
                  "weight": 400,
                  "color": "#941100"
                },
                {
                  "text": "37% gross margin",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "service_cost": {
          "blocks": [
            {
              "x": 1926,
              "top": 1262,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Services",
                  "size": 31,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 31,
                  "weight": 400,
                  "color": "#941100"
                },
                {
                  "text": "76% gross margin",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "net_profit": {
          "blocks": [
            {
              "x": 2447,
              "top": 403,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Net profit",
                  "size": 39,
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
                  "text": "27% margin",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+0pp Y/Y",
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
              "x": 2447,
              "top": 671,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Tax",
                  "size": 31,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 31,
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
              "x": 2447,
              "top": 854,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "R&D",
                  "size": 31,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 31,
                  "weight": 400,
                  "color": "#941100"
                },
                {
                  "text": "10% of revenue",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+2pp Y/Y",
                  "size": 27,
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
              "x": 2447,
              "top": 1063,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "SG&A",
                  "size": 31,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 31,
                  "weight": 400,
                  "color": "#941100"
                },
                {
                  "text": "7% of revenue",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(0pp) Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "other_income": {
          "blocks": [
            {
              "x": 2182,
              "top": 577,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Other",
                  "size": 31,
                  "weight": 800,
                  "color": "#008f51"
                },
                {
                  "text": "$value",
                  "size": 31,
                  "weight": 400,
                  "color": "#008f51"
                }
              ]
            }
          ]
        }
      }
    },
    "nodes": [
      {
        "id": "iphone",
        "col": 0,
        "order": 0,
        "type": "source",
        "label": "iPhone",
        "value": 57.6,
        "valueText": "$57.6B",
        "notes": [
          "+17% Y/Y"
        ]
      },
      {
        "id": "mac",
        "col": 0,
        "order": 1,
        "type": "source",
        "label": "Mac",
        "value": 10.8,
        "valueText": "$10.8B",
        "notes": [
          "+24% Y/Y",
          "Air, Pro, Mini"
        ]
      },
      {
        "id": "ipad",
        "col": 0,
        "order": 2,
        "type": "source",
        "label": "iPad",
        "value": 6.2,
        "valueText": "$6.2B",
        "notes": [
          "(10%) Y/Y"
        ]
      },
      {
        "id": "wearables",
        "col": 0,
        "order": 3,
        "type": "source",
        "label": "Wearables, Home, and Accessories",
        "value": 8.3,
        "valueText": "$8.3B",
        "notes": [
          "(8%) Y/Y"
        ]
      },
      {
        "id": "products",
        "col": 1,
        "order": 0,
        "type": "source",
        "label": "Products",
        "value": 82.9,
        "valueText": "$82.9B",
        "notes": [
          "+12% Y/Y"
        ]
      },
      {
        "id": "services",
        "col": 1,
        "order": 1,
        "type": "source",
        "label": "Services",
        "value": 31.6,
        "valueText": "$31.6B",
        "notes": [
          "+10% Y/Y"
        ]
      },
      {
        "id": "revenue",
        "col": 2,
        "order": 0,
        "type": "hub",
        "label": "Revenue",
        "value": 114.5,
        "valueText": "$114.5B",
        "notes": [
          "+12% Y/Y"
        ]
      },
      {
        "id": "gross_profit",
        "col": 3,
        "order": 0,
        "type": "profit",
        "label": "Gross profit",
        "value": 54.8,
        "valueText": "$54.8B",
        "notes": [
          "48% margin",
          "+1pp Y/Y"
        ]
      },
      {
        "id": "cost_of_revenue",
        "col": 3,
        "order": 1,
        "type": "cost",
        "label": "Cost of revenue",
        "value": 59.7,
        "valueText": "($59.7B)"
      },
      {
        "id": "operating_profit",
        "col": 4,
        "order": 0,
        "type": "profit",
        "label": "Operating profit",
        "value": 35.6,
        "valueText": "$35.6B",
        "notes": [
          "31% margin",
          "(1pp) Y/Y"
        ]
      },
      {
        "id": "operating_expenses",
        "col": 4,
        "order": 1,
        "type": "cost",
        "label": "Operating expenses",
        "value": 19.2,
        "valueText": "($19.2B)"
      },
      {
        "id": "product_cost",
        "col": 4,
        "order": 2,
        "type": "cost",
        "label": "Products",
        "value": 52.1,
        "valueText": "($52.1B)",
        "notes": [
          "37% gross margin"
        ]
      },
      {
        "id": "service_cost",
        "col": 4,
        "order": 3,
        "type": "cost",
        "label": "Services",
        "value": 7.6,
        "valueText": "($7.6B)",
        "notes": [
          "76% gross margin"
        ]
      },
      {
        "id": "net_profit",
        "col": 5,
        "order": 0,
        "type": "profit",
        "label": "Net profit",
        "value": 30.7,
        "valueText": "$30.7B",
        "notes": [
          "27% margin",
          "+0pp Y/Y"
        ]
      },
      {
        "id": "tax",
        "col": 5,
        "order": 1,
        "type": "cost",
        "label": "Tax",
        "value": 5.4,
        "valueText": "($5.4B)"
      },
      {
        "id": "rnd",
        "col": 5,
        "order": 2,
        "type": "cost",
        "label": "R&D",
        "value": 11.7,
        "valueText": "($11.7B)",
        "notes": [
          "10% of revenue",
          "+2pp Y/Y"
        ]
      },
      {
        "id": "sga",
        "col": 5,
        "order": 3,
        "type": "cost",
        "label": "SG&A",
        "value": 7.5,
        "valueText": "($7.5B)",
        "notes": [
          "7% of revenue",
          "(0pp) Y/Y"
        ]
      },
      {
        "id": "other_income",
        "col": 4,
        "order": 4,
        "type": "profit",
        "label": "Other",
        "value": 0.5,
        "valueText": "$0.5B"
      }
    ],
    "links": [
      {
        "source": "iphone",
        "target": "products",
        "value": 57.6,
        "sourceWidth": 209,
        "targetWidth": 208,
        "y0": 529.5,
        "y1": 687.0,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "mac",
        "target": "products",
        "value": 10.8,
        "sourceWidth": 39,
        "targetWidth": 40,
        "y0": 783.5,
        "y1": 811.0,
        "sourceOrder": 0,
        "targetOrder": 1
      },
      {
        "source": "ipad",
        "target": "products",
        "value": 6.2,
        "sourceWidth": 23,
        "targetWidth": 23,
        "y0": 937.5,
        "y1": 842.5,
        "sourceOrder": 0,
        "targetOrder": 2
      },
      {
        "source": "wearables",
        "target": "products",
        "value": 8.3,
        "sourceWidth": 30,
        "targetWidth": 29,
        "y0": 1094.0,
        "y1": 868.5,
        "sourceOrder": 0,
        "targetOrder": 3
      },
      {
        "source": "products",
        "target": "revenue",
        "value": 82.9,
        "sourceWidth": 300,
        "targetWidth": 300.5,
        "y0": 733.0,
        "y1": 841.25,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "services",
        "target": "revenue",
        "value": 31.6,
        "sourceWidth": 114,
        "targetWidth": 114.5,
        "y0": 1261.0,
        "y1": 1048.75,
        "sourceOrder": 0,
        "targetOrder": 1
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 54.8,
        "sourceWidth": 199,
        "targetWidth": 199,
        "y0": 790.5,
        "y1": 690.5,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "revenue",
        "target": "cost_of_revenue",
        "value": 59.7,
        "sourceWidth": 216,
        "targetWidth": 216,
        "y0": 998.0,
        "y1": 1132.0,
        "sourceOrder": 1,
        "targetOrder": 0
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 35.6,
        "sourceWidth": 129,
        "targetWidth": 129,
        "y0": 655.5,
        "y1": 547.5,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 19.2,
        "sourceWidth": 70,
        "targetWidth": 70,
        "y0": 755.0,
        "y1": 830.0,
        "sourceOrder": 1,
        "targetOrder": 0
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 30.2,
        "sourceWidth": 109,
        "targetWidth": 109.5,
        "y0": 537.5,
        "y1": 454.75,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "operating_profit",
        "target": "tax",
        "value": 5.4,
        "sourceWidth": 20,
        "targetWidth": 20,
        "y0": 602.0,
        "y1": 706.0,
        "sourceOrder": 1,
        "targetOrder": 0
      },
      {
        "source": "other_income",
        "target": "net_profit",
        "value": 0.5,
        "sourceWidth": 2.25,
        "targetWidth": 1.5,
        "y0": 558.375,
        "y1": 510.25,
        "sourceOrder": 0,
        "targetOrder": 1,
        "curve": {
          "c1x": 2237,
          "c1y": 558.375,
          "c2x": 2235,
          "c2y": 510.25
        }
      },
      {
        "source": "operating_expenses",
        "target": "rnd",
        "value": 11.7,
        "sourceWidth": 43,
        "targetWidth": 42,
        "y0": 816.5,
        "y1": 886.0,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "operating_expenses",
        "target": "sga",
        "value": 7.5,
        "sourceWidth": 27,
        "targetWidth": 27,
        "y0": 851.5,
        "y1": 1098.5,
        "sourceOrder": 1,
        "targetOrder": 0
      },
      {
        "source": "cost_of_revenue",
        "target": "product_cost",
        "value": 52.1,
        "sourceWidth": 189,
        "targetWidth": 189,
        "y0": 1118.5,
        "y1": 1154.5,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "cost_of_revenue",
        "target": "service_cost",
        "value": 7.6,
        "sourceWidth": 27,
        "targetWidth": 27,
        "y0": 1226.5,
        "y1": 1330.5,
        "sourceOrder": 1,
        "targetOrder": 0
      }
    ],
    "render": {
      "background": "#f2f2f2",
      "titleColor": "#155077",
      "subtitleColor": "#666666",
      "noteColor": "#666666",
      "nodeWidth": 72,
      "interfaceAudit": {
        "mode": "error"
      },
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
        "source": "#858585",
        "hub": "#858585",
        "profit": "#99cd99",
        "cost": "#e08585"
      },
      "linkOpacity": 1
    },
    "i18n": {
      "preservedAnnotationText": [
        "tv"
      ],
      "zh": {
        "name": "Apple · 2026 财年第四季度",
        "meta": {
          "title": "Apple 2026 财年第四季度利润表",
          "period": "2026 财年第四季度",
          "periodNote": "截至 2026 年 9 月",
          "titleTextLength": 1610
        },
        "nodes": {
          "iphone": {
            "label": "iPhone",
            "notes": [
              "同比 +17%"
            ]
          },
          "mac": {
            "label": "Mac",
            "notes": [
              "同比 +24%",
              "Air、Pro、Mini"
            ]
          },
          "ipad": {
            "label": "iPad",
            "notes": [
              "同比 (10%)"
            ]
          },
          "wearables": {
            "label": "可穿戴设备、家居与配件",
            "notes": [
              "同比 (8%)"
            ]
          },
          "products": {
            "label": "产品",
            "notes": [
              "同比 +12%"
            ]
          },
          "services": {
            "label": "服务",
            "notes": [
              "同比 +10%"
            ]
          },
          "revenue": {
            "label": "收入",
            "notes": [
              "同比 +12%"
            ]
          },
          "gross_profit": {
            "label": "毛利润",
            "notes": [
              "利润率 48%",
              "同比 +1 个百分点"
            ]
          },
          "cost_of_revenue": {
            "label": "收入成本"
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 31%",
              "同比 (1 个百分点)"
            ]
          },
          "operating_expenses": {
            "label": "运营费用"
          },
          "product_cost": {
            "label": "产品",
            "notes": [
              "毛利率 37%"
            ]
          },
          "service_cost": {
            "label": "服务",
            "notes": [
              "毛利率 76%"
            ]
          },
          "net_profit": {
            "label": "净利润",
            "notes": [
              "利润率 27%",
              "同比 +0 个百分点"
            ]
          },
          "tax": {
            "label": "税费"
          },
          "rnd": {
            "label": "研发",
            "notes": [
              "占收入 10%",
              "同比 +2 个百分点"
            ]
          },
          "sga": {
            "label": "销售、一般及行政",
            "notes": [
              "占收入 7%",
              "同比 (0 个百分点)"
            ]
          },
          "other_income": {
            "label": "其他"
          }
        },
        "layout": {
          "labels": {
            "iphone": {
              "blocks": [
                {
                  "x": 424,
                  "top": 330,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39
                    },
                    {
                      "text": "同比 +17%",
                      "size": 27
                    }
                  ]
                }
              ]
            },
            "mac": {
              "blocks": [
                {
                  "x": 424,
                  "top": 670,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39
                    },
                    {
                      "text": "同比 +24%",
                      "size": 27
                    }
                  ]
                },
                {
                  "x": 213,
                  "top": 741,
                  "anchor": "start",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "Mac",
                      "size": 65
                    }
                  ],
                  "semanticRole": "name"
                },
                {
                  "x": 212,
                  "top": 809,
                  "anchor": "start",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "Air、Pro、Mini",
                      "size": 22
                    }
                  ],
                  "semanticRole": "note"
                }
              ]
            },
            "ipad": {
              "blocks": [
                {
                  "x": 424,
                  "top": 830,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39
                    },
                    {
                      "text": "同比 (10%)",
                      "size": 27
                    }
                  ]
                }
              ]
            },
            "wearables": {
              "blocks": [
                {
                  "x": 422,
                  "top": 984,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39
                    },
                    {
                      "text": "同比 (8%)",
                      "size": 27
                    }
                  ]
                },
                {
                  "x": 222,
                  "top": 1125,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "可穿戴设备、家居与",
                      "size": 22
                    },
                    {
                      "text": "配件",
                      "size": 22
                    }
                  ]
                }
              ]
            },
            "products": {
              "blocks": [
                {
                  "x": 797,
                  "top": 436,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "产品",
                      "size": 39
                    },
                    {
                      "text": "$value",
                      "size": 39
                    },
                    {
                      "text": "同比 +12%",
                      "size": 27
                    }
                  ]
                }
              ]
            },
            "services": {
              "blocks": [
                {
                  "x": 797,
                  "top": 1053,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "服务",
                      "size": 39
                    },
                    {
                      "text": "$value",
                      "size": 39
                    },
                    {
                      "text": "同比 +10%",
                      "size": 27
                    }
                  ]
                }
              ]
            },
            "revenue": {
              "blocks": [
                {
                  "x": 1167,
                  "top": 544,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 39
                    },
                    {
                      "text": "$value",
                      "size": 39
                    },
                    {
                      "text": "同比 +12%",
                      "size": 27
                    }
                  ]
                }
              ]
            },
            "gross_profit": {
              "blocks": [
                {
                  "x": 1547,
                  "top": 404,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "毛利润",
                      "size": 39
                    },
                    {
                      "text": "$value",
                      "size": 39
                    },
                    {
                      "text": "利润率 48%",
                      "size": 27
                    },
                    {
                      "text": "同比 +1 个百分点",
                      "size": 27
                    }
                  ]
                }
              ]
            },
            "cost_of_revenue": {
              "blocks": [
                {
                  "x": 1545,
                  "top": 1253,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 39
                    },
                    {
                      "text": "成本",
                      "size": 39
                    },
                    {
                      "text": "$value",
                      "size": 39
                    }
                  ]
                }
              ]
            },
            "operating_profit": {
              "blocks": [
                {
                  "x": 1918,
                  "top": 299,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "营业利润",
                      "size": 39
                    },
                    {
                      "text": "$value",
                      "size": 39
                    },
                    {
                      "text": "利润率 31%",
                      "size": 27
                    },
                    {
                      "text": "同比 (1 个百分点)",
                      "size": 27
                    }
                  ]
                }
              ]
            },
            "operating_expenses": {
              "blocks": [
                {
                  "x": 1919,
                  "top": 882,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "运营",
                      "size": 39
                    },
                    {
                      "text": "费用",
                      "size": 39
                    },
                    {
                      "text": "$value",
                      "size": 39
                    }
                  ]
                }
              ]
            },
            "product_cost": {
              "blocks": [
                {
                  "x": 1926,
                  "top": 1097,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "产品",
                      "size": 31
                    },
                    {
                      "text": "$value",
                      "size": 31
                    },
                    {
                      "text": "毛利率 37%",
                      "size": 27
                    }
                  ]
                }
              ]
            },
            "service_cost": {
              "blocks": [
                {
                  "x": 1926,
                  "top": 1262,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "服务",
                      "size": 31
                    },
                    {
                      "text": "$value",
                      "size": 31
                    },
                    {
                      "text": "毛利率 76%",
                      "size": 27
                    }
                  ]
                }
              ]
            },
            "net_profit": {
              "blocks": [
                {
                  "x": 2447,
                  "top": 403,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "净利润",
                      "size": 39
                    },
                    {
                      "text": "$value",
                      "size": 39
                    },
                    {
                      "text": "利润率 27%",
                      "size": 27
                    },
                    {
                      "text": "同比 +0 个百分点",
                      "size": 27
                    }
                  ]
                }
              ]
            },
            "tax": {
              "blocks": [
                {
                  "x": 2447,
                  "top": 671,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "税费",
                      "size": 31
                    },
                    {
                      "text": "$value",
                      "size": 31
                    }
                  ]
                }
              ]
            },
            "rnd": {
              "blocks": [
                {
                  "x": 2447,
                  "top": 854,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "研发",
                      "size": 31
                    },
                    {
                      "text": "$value",
                      "size": 31
                    },
                    {
                      "text": "占收入 10%",
                      "size": 27
                    },
                    {
                      "text": "同比 +2 个百分点",
                      "size": 27
                    }
                  ]
                }
              ]
            },
            "sga": {
              "blocks": [
                {
                  "x": 2460,
                  "top": 1063,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "销售、一般及行政",
                      "size": 31
                    },
                    {
                      "text": "$value",
                      "size": 31
                    },
                    {
                      "text": "占收入 7%",
                      "size": 27
                    },
                    {
                      "text": "同比 (0 个百分点)",
                      "size": 27
                    }
                  ]
                }
              ]
            },
            "other_income": {
              "blocks": [
                {
                  "x": 2182,
                  "top": 577,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "其他",
                      "size": 31
                    },
                    {
                      "text": "$value",
                      "size": 31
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

  d.meta.logoSvg = `<path d="${applePath}" fill="#000000"/>`;
  d.annotationsSvg = `
    <g data-typography-role="brand" fill="#000000" font-family="Arial, sans-serif">
      ${appleGlyph(93, 506, 54)}
      <text x="148" y="558" font-size="65" letter-spacing="-3">iPhone</text>
    </g>
    <g data-typography-role="brand" fill="#000000" font-family="Arial, sans-serif">
      <text x="219" y="953" font-size="64" font-weight="600" letter-spacing="-2">iPad</text>
    </g>
    <g data-typography-role="brand" fill="#000000" font-family="Arial, sans-serif">
      ${appleGlyph(101, 996, 52)}
      <text x="151" y="1045" font-size="51" font-weight="800">WATCH</text>
    </g>
    <g data-typography-role="brand" fill="#000000" font-family="Arial, sans-serif">
      ${appleGlyph(93, 1061, 52)}
      <text x="142" y="1104" font-size="55" letter-spacing="-2">AirPods</text>
    </g>
    <g data-typography-role="brand" data-annotation-clearance="apple-services-icon-cluster" transform="translate(79 1221) scale(.996 1.04)">
      ${services}
    </g>`;
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
