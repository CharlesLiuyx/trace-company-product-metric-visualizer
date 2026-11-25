(function () {
  const d = {
    "key": "sea-q3-fy26",
    "name": "Sea · Q3 FY26",
    "company": "Sea",
    "meta": {
      "company": "Sea",
      "title": "Sea Q3 FY26 Income Statement",
      "period": "Q3 FY26",
      "periodNote": "Ending Sep. 2026",
      "currency": "$",
      "unit": "B",
      "decimals": 1,
      "referenceImage": {
        "src": "input/processed/sea-q3-fy26.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1334,
      "titleY": 199,
      "titleSize": 128,
      "titleWeight": 800,
      "titleTextLength": 1940,
      "hidePeriodStamp": true
    },
    "render": {
      "width": 2667,
      "height": 1500,
      "background": "#f2f2f2",
      "titleColor": "#155077",
      "subtitleColor": "#767676",
      "noteColor": "#767676",
      "palette": {
        "source": {
          "node": "#07008e",
          "label": "#07008e"
        },
        "hub": {
          "node": "#07008e",
          "label": "#07008e"
        },
        "profit": {
          "node": "#29a32a",
          "label": "#008f51"
        },
        "cost": {
          "node": "#d70000",
          "label": "#8f1200"
        }
      },
      "linkTint": {
        "source": "#8785c4",
        "hub": "#8785c4",
        "profit": "#99cd99",
        "cost": "#df8184"
      },
      "linkOpacity": 1,
      "interfaceAudit": {
        "mode": "error"
      },
      "type": {
        "name": 37,
        "value": 36,
        "note": 27,
        "lineGap": 8
      },
      "allowRasterAnnotations": true,
      "nodeWidth": 72,
      "nodeRadius": 0
    },
    "nodes": [
      {
        "id": "shopee",
        "label": "Shopee",
        "value": 6.072611,
        "notes": [
          "+41% Y/Y",
          "E-commerce"
        ],
        "col": 0,
        "order": 0,
        "type": "source",
        "color": "#000084",
        "labelColor": "#ff9300",
        "linkTint": "#8585c0"
      },
      {
        "id": "monee",
        "label": "Monee",
        "value": 1.621938,
        "notes": [
          "+64% Y/Y",
          "Digital Financial Services"
        ],
        "col": 0,
        "order": 1,
        "type": "source",
        "color": "#000084",
        "labelColor": "#0055ff",
        "linkTint": "#8585c0"
      },
      {
        "id": "garena",
        "label": "Garena",
        "value": 0.840105,
        "notes": [
          "+29% Y/Y",
          "Digital Entertainment"
        ],
        "col": 0,
        "order": 2,
        "type": "source",
        "color": "#000084",
        "labelColor": "#ff2600",
        "linkTint": "#8585c0"
      },
      {
        "id": "other_services",
        "label": "Other Services",
        "value": 0.04763,
        "valueText": "$47.630M",
        "col": 0,
        "order": 3,
        "type": "source",
        "color": "#000084",
        "labelColor": "#7d7d7d",
        "linkTint": "#8585c0"
      },
      {
        "id": "revenue",
        "label": "Revenue",
        "value": 8.582284,
        "notes": [
          "+43% Y/Y"
        ],
        "col": 1,
        "order": 0,
        "type": "hub",
        "color": "#000084",
        "labelColor": "#000084",
        "linkTint": "#8585c0"
      },
      {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 3.935441,
        "notes": [
          "46% margin",
          "+2pp Y/Y"
        ],
        "col": 2,
        "order": 0,
        "type": "profit",
        "color": "#2ca02c",
        "labelColor": "#008f51",
        "linkTint": "#99cd99"
      },
      {
        "id": "cost_of_revenue",
        "label": [
          "Cost of",
          "revenue"
        ],
        "value": 4.646843,
        "col": 2,
        "order": 1,
        "type": "cost",
        "color": "#cc0000",
        "labelColor": "#941100",
        "linkTint": "#e08585"
      },
      {
        "id": "other",
        "label": "Other",
        "value": 0.023889,
        "valueText": "$23.889M",
        "col": 3,
        "order": 0,
        "type": "profit",
        "color": "#99cd99",
        "labelColor": "#008f51",
        "linkTint": "#99cd99"
      },
      {
        "id": "operating_profit",
        "label": [
          "Operating",
          "profit"
        ],
        "value": 0.664171,
        "notes": [
          "8% margin",
          "(0pp) Y/Y"
        ],
        "col": 4,
        "order": 0,
        "type": "profit",
        "color": "#2ca02c",
        "labelColor": "#008f51",
        "linkTint": "#99cd99"
      },
      {
        "id": "operating_expenses",
        "label": [
          "Operating",
          "expenses"
        ],
        "value": 3.295159,
        "col": 4,
        "order": 1,
        "type": "cost",
        "color": "#cc0000",
        "labelColor": "#941100",
        "linkTint": "#e08585"
      },
      {
        "id": "sm",
        "label": "S&M",
        "value": 1.886748,
        "notes": [
          "22% of revenue",
          "+3pp Y/Y"
        ],
        "col": 5,
        "order": 0,
        "type": "cost",
        "color": "#cc0000",
        "labelColor": "#941100",
        "linkTint": "#e08585"
      },
      {
        "id": "credit_losses",
        "label": [
          "Provision for",
          "credit losses"
        ],
        "value": 0.681519,
        "notes": [
          "8% of revenue",
          "+2pp Y/Y"
        ],
        "col": 5,
        "order": 1,
        "type": "cost",
        "color": "#cc0000",
        "labelColor": "#941100",
        "linkTint": "#e08585"
      },
      {
        "id": "ga",
        "label": "G&A",
        "value": 0.425217,
        "notes": [
          "5% of revenue",
          "(1pp) Y/Y"
        ],
        "col": 5,
        "order": 2,
        "type": "cost",
        "color": "#cc0000",
        "labelColor": "#941100",
        "linkTint": "#e08585"
      },
      {
        "id": "rnd",
        "label": "R&D",
        "value": 0.301675,
        "notes": [
          "4% of revenue",
          "(1pp) Y/Y"
        ],
        "col": 5,
        "order": 3,
        "type": "cost",
        "color": "#cc0000",
        "labelColor": "#941100",
        "linkTint": "#e08585"
      }
    ],
    "links": [
      {
        "source": "shopee",
        "target": "revenue",
        "value": 6.072611,
        "sourceWidth": 260,
        "targetWidth": 259,
        "linkTint": "#8585c0"
      },
      {
        "source": "monee",
        "target": "revenue",
        "value": 1.621938,
        "sourceWidth": 69,
        "targetWidth": 69,
        "linkTint": "#8585c0"
      },
      {
        "source": "garena",
        "target": "revenue",
        "value": 0.840105,
        "sourceWidth": 36,
        "targetWidth": 36,
        "linkTint": "#8585c0"
      },
      {
        "source": "other_services",
        "target": "revenue",
        "value": 0.04763,
        "sourceWidth": 2,
        "targetWidth": 2,
        "linkTint": "#8585c0"
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 3.935441,
        "sourceWidth": 168,
        "targetWidth": 168,
        "linkTint": "#99cd99"
      },
      {
        "source": "revenue",
        "target": "cost_of_revenue",
        "value": 4.646843,
        "sourceWidth": 198,
        "targetWidth": 198,
        "linkTint": "#e08585"
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 0.640282,
        "sourceWidth": 28,
        "targetWidth": 28,
        "linkTint": "#99cd99"
      },
      {
        "source": "other",
        "target": "operating_profit",
        "value": 0.023889,
        "sourceWidth": 2,
        "targetWidth": 1,
        "linkTint": "#99cd99",
        "sourceOrder": 0,
        "targetOrder": 1,
        "y0": 526,
        "y1": 480.5,
        "curve": {
          "x0": 1806,
          "x1": 1858,
          "c1x": 1830,
          "c2x": 1835,
          "c1y": 526,
          "c2y": 480.5
        }
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 3.295159,
        "sourceWidth": 140,
        "targetWidth": 140,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "sm",
        "value": 1.886748,
        "sourceWidth": 81,
        "targetWidth": 81,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "credit_losses",
        "value": 0.681519,
        "sourceWidth": 29,
        "targetWidth": 30,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "ga",
        "value": 0.425217,
        "sourceWidth": 18,
        "targetWidth": 19,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "rnd",
        "value": 0.301675,
        "sourceWidth": 12,
        "targetWidth": 13,
        "linkTint": "#e08585"
      }
    ],
    "nonNodeMetrics": [
      {
        "id": "shopee_operating_profit",
        "label": "Shopee",
        "value": 0.155421,
        "valueText": "$0.2B",
        "type": "profit",
        "representation": "annotation"
      },
      {
        "id": "monee_operating_profit",
        "label": "Monee",
        "value": 0.288487,
        "valueText": "$0.3B",
        "type": "profit",
        "representation": "annotation"
      },
      {
        "id": "garena_operating_profit",
        "label": "Garena",
        "value": 0.453205,
        "valueText": "$0.5B",
        "type": "profit",
        "representation": "annotation"
      },
      {
        "id": "other_operating_profit",
        "label": "Other",
        "value": -0.232942,
        "valueText": "($0.2B)",
        "type": "cost",
        "representation": "annotation"
      }
    ],
    "annotationsSvg": "<g><text x=\"209\" y=\"658\" font-size=\"22\" font-weight=\"400\" fill=\"#7d7d7d\">E-commerce</text>\n<text x=\"141\" y=\"943\" font-size=\"22\" font-weight=\"400\" fill=\"#7d7d7d\">Digital Financial Services</text>\n<text x=\"159\" y=\"1121\" font-size=\"22\" font-weight=\"400\" fill=\"#7d7d7d\">Digital Entertainment</text>\n<g><rect x=\"30\" y=\"1257\" width=\"431\" height=\"100\" rx=\"20\" fill=\"#000084\"/><text x=\"63\" y=\"1303\" font-size=\"28\" font-weight=\"800\" fill=\"#ffffff\">Shopee Marketplace</text><text x=\"428\" y=\"1303\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\" text-anchor=\"end\" data-operating-metric=\"shopee-marketplace\">$5.3B</text><text x=\"245.5\" y=\"1334\" font-size=\"21\" font-weight=\"400\" fill=\"#ffffff\" text-anchor=\"middle\">+41% Y/Y</text></g>\n<g><rect x=\"471\" y=\"1257\" width=\"380\" height=\"100\" rx=\"20\" fill=\"#000084\"/><text x=\"504\" y=\"1303\" font-size=\"28\" font-weight=\"800\" fill=\"#ffffff\">Garena Bookings</text><text x=\"818\" y=\"1303\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\" text-anchor=\"end\" data-operating-metric=\"garena-bookings\">$0.9B</text><text x=\"661\" y=\"1334\" font-size=\"21\" font-weight=\"400\" fill=\"#ffffff\" text-anchor=\"middle\">+6% Y/Y</text></g>\n<path d=\"M2026 265 H2285 Q2309 265 2309 289 V501 Q2309 523 2287 523 H2027 Q2006 523 2006 502 V492 L1971 468 L2006 443 V288 Q2006 265 2026 265 Z\" fill=\"#f2f2f2\" stroke=\"#000084\" stroke-width=\"3\"/>\n<g class=\"sankey-interactive-annotation\" data-node=\"shopee_operating_profit\"><rect x=\"2015\" y=\"278\" width=\"154\" height=\"43\" fill=\"transparent\"/><text x=\"2186\" y=\"312\" font-size=\"30\" font-weight=\"400\" fill=\"#008f51\">$0.2B</text></g>\n<g class=\"sankey-interactive-annotation\" data-node=\"monee_operating_profit\"><rect x=\"2015\" y=\"339\" width=\"154\" height=\"43\" fill=\"transparent\"/><text x=\"2186\" y=\"373\" font-size=\"30\" font-weight=\"400\" fill=\"#008f51\">$0.3B</text></g>\n<g class=\"sankey-interactive-annotation\" data-node=\"garena_operating_profit\"><rect x=\"2015\" y=\"400\" width=\"154\" height=\"43\" fill=\"transparent\"/><text x=\"2186\" y=\"434\" font-size=\"30\" font-weight=\"400\" fill=\"#008f51\">$0.5B</text></g>\n<g class=\"sankey-interactive-annotation\" data-node=\"other_operating_profit\"><text x=\"2066\" y=\"494\" font-size=\"29\" font-weight=\"800\" fill=\"#7d7d7d\">Other</text><text x=\"2186\" y=\"494\" font-size=\"30\" font-weight=\"400\" fill=\"#941100\">($0.2B)</text></g></g>",
    "rasterAnnotations": [
      {
        "key": "sea-q3-company",
        "href": "data/assets/raster-annotations/sea-q2-fy26/company.png",
        "x": 690,
        "y": 333,
        "width": 426,
        "height": 169
      },
      {
        "key": "sea-q3-shopee",
        "href": "data/assets/raster-annotations/sea-q2-fy26/shopee.png",
        "x": 117,
        "y": 533,
        "width": 290,
        "height": 101
      },
      {
        "key": "sea-q3-monee",
        "href": "data/assets/raster-annotations/sea-q2-fy26/monee.png",
        "x": 127,
        "y": 862,
        "width": 286,
        "height": 55
      },
      {
        "key": "sea-q3-garena",
        "href": "data/assets/raster-annotations/sea-q2-fy26/garena.png",
        "x": 108,
        "y": 1015,
        "width": 286,
        "height": 82
      },
      {
        "key": "sea-q3-callout-shopee",
        "href": "data/assets/raster-annotations/sea-q2-fy26/callout-shopee.png",
        "x": 2011,
        "y": 264,
        "width": 172,
        "height": 61
      },
      {
        "key": "sea-q3-callout-monee",
        "href": "data/assets/raster-annotations/sea-q2-fy26/callout-monee.png",
        "x": 2014,
        "y": 346,
        "width": 168,
        "height": 33
      },
      {
        "key": "sea-q3-callout-garena",
        "href": "data/assets/raster-annotations/sea-q2-fy26/callout-garena.png",
        "x": 2010,
        "y": 397,
        "width": 166,
        "height": 53
      }
    ],
    "operatingMetrics": [
      {
        "id": "shopee-marketplace",
        "value": "5.3",
        "unit": "B",
        "currency": "USD",
        "comparison": "eq",
        "literal": "$5.3B"
      },
      {
        "id": "garena-bookings",
        "value": "0.9",
        "unit": "B",
        "currency": "USD",
        "comparison": "eq",
        "literal": "$0.9B"
      }
    ],
    "layout": {
      "nodes": {
        "shopee": {
          "x": 457,
          "y": 474,
          "width": 72,
          "height": 260
        },
        "monee": {
          "x": 457,
          "y": 864,
          "width": 72,
          "height": 69
        },
        "garena": {
          "x": 457,
          "y": 1055,
          "width": 72,
          "height": 36
        },
        "other_services": {
          "x": 457,
          "y": 1219,
          "width": 72,
          "height": 2
        },
        "revenue": {
          "x": 924,
          "y": 682,
          "width": 72,
          "height": 366
        },
        "gross_profit": {
          "x": 1391,
          "y": 550,
          "width": 72,
          "height": 168
        },
        "cost_of_revenue": {
          "x": 1391,
          "y": 961,
          "width": 72,
          "height": 198
        },
        "other": {
          "x": 1734,
          "y": 525,
          "width": 72,
          "height": 2
        },
        "operating_profit": {
          "x": 1858,
          "y": 452,
          "width": 72,
          "height": 29
        },
        "operating_expenses": {
          "x": 1858,
          "y": 665,
          "width": 72,
          "height": 140
        },
        "sm": {
          "x": 2325,
          "y": 546,
          "width": 72,
          "height": 81
        },
        "credit_losses": {
          "x": 2325,
          "y": 785,
          "width": 72,
          "height": 30
        },
        "ga": {
          "x": 2325,
          "y": 984,
          "width": 72,
          "height": 19
        },
        "rnd": {
          "x": 2325,
          "y": 1188,
          "width": 72,
          "height": 13
        }
      },
      "labels": {
        "shopee": {
          "blocks": [
            {
              "x": 495,
              "top": 380,
              "anchor": "middle",
              "lineGap": 10,
              "lines": [
                {
                  "text": "$value",
                  "size": 36,
                  "weight": 400,
                  "color": "#ff9300"
                },
                {
                  "text": "+41% Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#767676"
                }
              ]
            }
          ]
        },
        "monee": {
          "blocks": [
            {
              "x": 495,
              "top": 771,
              "anchor": "middle",
              "lineGap": 10,
              "lines": [
                {
                  "text": "$value",
                  "size": 36,
                  "weight": 400,
                  "color": "#0055ff"
                },
                {
                  "text": "+64% Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#767676"
                }
              ]
            }
          ]
        },
        "garena": {
          "blocks": [
            {
              "x": 495,
              "top": 961,
              "anchor": "middle",
              "lineGap": 10,
              "lines": [
                {
                  "text": "$value",
                  "size": 36,
                  "weight": 400,
                  "color": "#ff2600"
                },
                {
                  "text": "+29% Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#767676"
                }
              ]
            }
          ]
        },
        "other_services": {
          "blocks": [
            {
              "x": 495,
              "top": 1165,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$48M",
                  "size": 40,
                  "weight": 400,
                  "color": "#7d7d7d"
                }
              ]
            },
            {
              "x": 260,
              "top": 1196,
              "anchor": "middle",
              "lines": [
                {
                  "text": "Other Services",
                  "size": 37,
                  "weight": 800,
                  "color": "#7d7d7d"
                }
              ]
            }
          ]
        },
        "revenue": {
          "blocks": [
            {
              "x": 962,
              "top": 535,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Revenue",
                  "size": 37,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 36,
                  "weight": 400,
                  "color": "#000084"
                },
                {
                  "text": "+43% Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#767676"
                }
              ]
            }
          ]
        },
        "gross_profit": {
          "blocks": [
            {
              "x": 1432,
              "top": 311,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Gross",
                  "size": 37,
                  "weight": 800
                },
                {
                  "text": "profit",
                  "size": 37,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 36,
                  "weight": 400,
                  "color": "#008f51"
                },
                {
                  "text": "46% margin",
                  "size": 27,
                  "weight": 400,
                  "color": "#767676"
                },
                {
                  "text": "+2pp Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#767676"
                }
              ]
            }
          ]
        },
        "cost_of_revenue": {
          "blocks": [
            {
              "x": 1430,
              "top": 1173,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Cost of",
                  "size": 37,
                  "weight": 800
                },
                {
                  "text": "revenue",
                  "size": 37,
                  "weight": 800
                },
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
        "other": {
          "blocks": [
            {
              "x": 1770,
              "top": 545,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Other",
                  "size": 32,
                  "weight": 800
                },
                {
                  "text": "$24M",
                  "size": 31,
                  "weight": 400,
                  "color": "#008f51"
                }
              ]
            }
          ]
        },
        "operating_profit": {
          "blocks": [
            {
              "x": 1898,
              "top": 215,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Operating",
                  "size": 37,
                  "weight": 800
                },
                {
                  "text": "profit",
                  "size": 37,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 36,
                  "weight": 400,
                  "color": "#008f51"
                },
                {
                  "text": "8% margin",
                  "size": 27,
                  "weight": 400,
                  "color": "#767676"
                },
                {
                  "text": "(0pp) Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#767676"
                }
              ]
            }
          ]
        },
        "operating_expenses": {
          "blocks": [
            {
              "x": 1897,
              "top": 827,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Operating",
                  "size": 37,
                  "weight": 800
                },
                {
                  "text": "expenses",
                  "size": 37,
                  "weight": 800
                },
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
        "sm": {
          "blocks": [
            {
              "x": 2516,
              "top": 547,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "S&M",
                  "size": 31,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 31,
                  "weight": 400,
                  "color": "#941100"
                },
                {
                  "text": "22% of revenue",
                  "size": 27,
                  "weight": 400,
                  "color": "#767676"
                },
                {
                  "text": "+3pp Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#767676"
                }
              ]
            }
          ]
        },
        "ga": {
          "blocks": [
            {
              "x": 2519,
              "top": 962,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "G&A",
                  "size": 31,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 31,
                  "weight": 400,
                  "color": "#941100"
                },
                {
                  "text": "5% of revenue",
                  "size": 27,
                  "weight": 400,
                  "color": "#767676"
                },
                {
                  "text": "(1pp) Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#767676"
                }
              ]
            }
          ]
        },
        "rnd": {
          "blocks": [
            {
              "x": 2519,
              "top": 1151,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "R&D",
                  "size": 31,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 31,
                  "weight": 400,
                  "color": "#941100"
                },
                {
                  "text": "4% of revenue",
                  "size": 27,
                  "weight": 400,
                  "color": "#767676"
                },
                {
                  "text": "(1pp) Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#767676"
                }
              ]
            }
          ]
        },
        "credit_losses": {
          "blocks": [
            {
              "x": 2519,
              "top": 740,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Provision for",
                  "size": 31,
                  "weight": 800
                },
                {
                  "text": "credit losses",
                  "size": 31,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 31,
                  "weight": 400,
                  "color": "#941100"
                },
                {
                  "text": "8% of revenue",
                  "size": 27,
                  "weight": 400,
                  "color": "#767676"
                },
                {
                  "text": "+2pp Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#767676"
                }
              ]
            }
          ]
        }
      }
    },
    "i18n": {
      "preservedAnnotationText": [
        "Shopee",
        "Monee",
        "Garena"
      ],
      "zh": {
        "name": "Sea · 2026 财年第三季度",
        "meta": {
          "title": "Sea 2026 财年第三季度利润表",
          "period": "2026 财年第三季度",
          "periodNote": "截至 2026 年 9 月",
          "titleSize": 112,
          "titleTextLength": 1750
        },
        "nodes": {
          "shopee": {
            "label": "Shopee 电商",
            "notes": [
              "同比 +41%",
              "电商"
            ]
          },
          "monee": {
            "label": "Monee 金融服务",
            "notes": [
              "同比 +64%",
              "数字金融服务"
            ]
          },
          "garena": {
            "label": "Garena 游戏娱乐",
            "notes": [
              "同比 +29%",
              "数字娱乐"
            ]
          },
          "other_services": {
            "label": "其他服务"
          },
          "revenue": {
            "label": "收入",
            "notes": [
              "同比 +43%"
            ]
          },
          "gross_profit": {
            "label": "毛利润",
            "notes": [
              "毛利率 46%",
              "同比 +2 个百分点"
            ]
          },
          "cost_of_revenue": {
            "label": "收入成本"
          },
          "other": {
            "label": "其他"
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 8%",
              "同比 (0 个百分点)"
            ]
          },
          "operating_expenses": {
            "label": "营业费用"
          },
          "sm": {
            "label": "销售与营销",
            "notes": [
              "占收入 22%",
              "同比 +3 个百分点"
            ]
          },
          "credit_losses": {
            "label": "信用损失拨备",
            "notes": [
              "占收入 8%",
              "同比 +2 个百分点"
            ]
          },
          "ga": {
            "label": "一般及行政",
            "notes": [
              "占收入 5%",
              "同比 (1 个百分点)"
            ]
          },
          "rnd": {
            "label": "研发",
            "notes": [
              "占收入 4%",
              "同比 (1 个百分点)"
            ]
          }
        },
        "nonNodeMetrics": {
          "shopee_operating_profit": {
            "label": "Shopee 电商"
          },
          "monee_operating_profit": {
            "label": "Monee 金融服务"
          },
          "garena_operating_profit": {
            "label": "Garena 游戏娱乐"
          },
          "other_operating_profit": {
            "label": "其他"
          }
        },
        "annotationsSvg": "<g><text x=\"209\" y=\"658\" font-size=\"22\" font-weight=\"400\" fill=\"#7d7d7d\">电商</text>\n<text x=\"141\" y=\"943\" font-size=\"22\" font-weight=\"400\" fill=\"#7d7d7d\">数字金融服务</text>\n<text x=\"159\" y=\"1121\" font-size=\"22\" font-weight=\"400\" fill=\"#7d7d7d\">数字娱乐</text>\n<g><rect x=\"30\" y=\"1257\" width=\"431\" height=\"100\" rx=\"20\" fill=\"#000084\"/><text x=\"63\" y=\"1303\" font-size=\"28\" font-weight=\"800\" fill=\"#ffffff\">Shopee 平台</text><text x=\"428\" y=\"1303\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\" text-anchor=\"end\" data-operating-metric=\"shopee-marketplace\">$5.3B</text><text x=\"245.5\" y=\"1334\" font-size=\"21\" font-weight=\"400\" fill=\"#ffffff\" text-anchor=\"middle\">同比 +41%</text></g>\n<g><rect x=\"471\" y=\"1257\" width=\"380\" height=\"100\" rx=\"20\" fill=\"#000084\"/><text x=\"504\" y=\"1303\" font-size=\"28\" font-weight=\"800\" fill=\"#ffffff\">Garena 预订额</text><text x=\"818\" y=\"1303\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\" text-anchor=\"end\" data-operating-metric=\"garena-bookings\">$0.9B</text><text x=\"661\" y=\"1334\" font-size=\"21\" font-weight=\"400\" fill=\"#ffffff\" text-anchor=\"middle\">同比 +6%</text></g>\n<path d=\"M2026 265 H2285 Q2309 265 2309 289 V501 Q2309 523 2287 523 H2027 Q2006 523 2006 502 V492 L1971 468 L2006 443 V288 Q2006 265 2026 265 Z\" fill=\"#f2f2f2\" stroke=\"#000084\" stroke-width=\"3\"/>\n<g class=\"sankey-interactive-annotation\" data-node=\"shopee_operating_profit\"><rect x=\"2015\" y=\"278\" width=\"154\" height=\"43\" fill=\"transparent\"/><text x=\"2186\" y=\"312\" font-size=\"30\" font-weight=\"400\" fill=\"#008f51\">$0.2B</text></g>\n<g class=\"sankey-interactive-annotation\" data-node=\"monee_operating_profit\"><rect x=\"2015\" y=\"339\" width=\"154\" height=\"43\" fill=\"transparent\"/><text x=\"2186\" y=\"373\" font-size=\"30\" font-weight=\"400\" fill=\"#008f51\">$0.3B</text></g>\n<g class=\"sankey-interactive-annotation\" data-node=\"garena_operating_profit\"><rect x=\"2015\" y=\"400\" width=\"154\" height=\"43\" fill=\"transparent\"/><text x=\"2186\" y=\"434\" font-size=\"30\" font-weight=\"400\" fill=\"#008f51\">$0.5B</text></g>\n<g class=\"sankey-interactive-annotation\" data-node=\"other_operating_profit\"><text x=\"2066\" y=\"494\" font-size=\"29\" font-weight=\"800\" fill=\"#7d7d7d\">其他</text><text x=\"2186\" y=\"494\" font-size=\"30\" font-weight=\"400\" fill=\"#941100\">($0.2B)</text></g></g>",
        "layout": {
          "labels": {
            "shopee": {
              "blocks": [
                {
                  "x": 495,
                  "top": 380,
                  "anchor": "middle",
                  "lineGap": 10,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 36,
                      "weight": 400,
                      "color": "#ff9300"
                    },
                    {
                      "text": "同比 +41%",
                      "size": 27,
                      "weight": 400,
                      "color": "#767676"
                    }
                  ]
                }
              ]
            },
            "monee": {
              "blocks": [
                {
                  "x": 495,
                  "top": 771,
                  "anchor": "middle",
                  "lineGap": 10,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 36,
                      "weight": 400,
                      "color": "#0055ff"
                    },
                    {
                      "text": "同比 +64%",
                      "size": 27,
                      "weight": 400,
                      "color": "#767676"
                    }
                  ]
                }
              ]
            },
            "garena": {
              "blocks": [
                {
                  "x": 495,
                  "top": 961,
                  "anchor": "middle",
                  "lineGap": 10,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 36,
                      "weight": 400,
                      "color": "#ff2600"
                    },
                    {
                      "text": "同比 +29%",
                      "size": 27,
                      "weight": 400,
                      "color": "#767676"
                    }
                  ]
                }
              ]
            },
            "other_services": {
              "blocks": [
                {
                  "x": 495,
                  "top": 1165,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$48M",
                      "size": 40,
                      "weight": 400,
                      "color": "#7d7d7d"
                    }
                  ]
                },
                {
                  "x": 260,
                  "top": 1196,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "其他服务",
                      "size": 37,
                      "weight": 800,
                      "color": "#7d7d7d"
                    }
                  ]
                }
              ]
            },
            "revenue": {
              "blocks": [
                {
                  "x": 962,
                  "top": 535,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 37,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 36,
                      "weight": 400,
                      "color": "#000084"
                    },
                    {
                      "text": "同比 +43%",
                      "size": 27,
                      "weight": 400,
                      "color": "#767676"
                    }
                  ]
                }
              ]
            },
            "gross_profit": {
              "blocks": [
                {
                  "x": 1432,
                  "top": 311,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "毛利",
                      "size": 37,
                      "weight": 800
                    },
                    {
                      "text": "总额",
                      "size": 37,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 36,
                      "weight": 400,
                      "color": "#008f51"
                    },
                    {
                      "text": "毛利率 46%",
                      "size": 27,
                      "weight": 400,
                      "color": "#767676"
                    },
                    {
                      "text": "同比 +2 个百分点",
                      "size": 27,
                      "weight": 400,
                      "color": "#767676"
                    }
                  ]
                }
              ]
            },
            "cost_of_revenue": {
              "blocks": [
                {
                  "x": 1430,
                  "top": 1173,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 37,
                      "weight": 800
                    },
                    {
                      "text": "成本",
                      "size": 37,
                      "weight": 800
                    },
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
            "other": {
              "blocks": [
                {
                  "x": 1770,
                  "top": 545,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "其他",
                      "size": 32,
                      "weight": 800
                    },
                    {
                      "text": "$24M",
                      "size": 31,
                      "weight": 400,
                      "color": "#008f51"
                    }
                  ]
                }
              ]
            },
            "operating_profit": {
              "blocks": [
                {
                  "x": 1898,
                  "top": 215,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "营业",
                      "size": 37,
                      "weight": 800
                    },
                    {
                      "text": "利润",
                      "size": 37,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 36,
                      "weight": 400,
                      "color": "#008f51"
                    },
                    {
                      "text": "利润率 8%",
                      "size": 27,
                      "weight": 400,
                      "color": "#767676"
                    },
                    {
                      "text": "同比 (0 个百分点)",
                      "size": 27,
                      "weight": 400,
                      "color": "#767676"
                    }
                  ]
                }
              ]
            },
            "operating_expenses": {
              "blocks": [
                {
                  "x": 1897,
                  "top": 827,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "营业",
                      "size": 37,
                      "weight": 800
                    },
                    {
                      "text": "费用",
                      "size": 37,
                      "weight": 800
                    },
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
            "sm": {
              "blocks": [
                {
                  "x": 2516,
                  "top": 547,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "销售与营销",
                      "size": 31,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 31,
                      "weight": 400,
                      "color": "#941100"
                    },
                    {
                      "text": "占收入 22%",
                      "size": 27,
                      "weight": 400,
                      "color": "#767676"
                    },
                    {
                      "text": "同比 +3 个百分点",
                      "size": 27,
                      "weight": 400,
                      "color": "#767676"
                    }
                  ]
                }
              ]
            },
            "ga": {
              "blocks": [
                {
                  "x": 2519,
                  "top": 962,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "一般及行政",
                      "size": 31,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 31,
                      "weight": 400,
                      "color": "#941100"
                    },
                    {
                      "text": "占收入 5%",
                      "size": 27,
                      "weight": 400,
                      "color": "#767676"
                    },
                    {
                      "text": "同比 (1 个百分点)",
                      "size": 27,
                      "weight": 400,
                      "color": "#767676"
                    }
                  ]
                }
              ]
            },
            "rnd": {
              "blocks": [
                {
                  "x": 2519,
                  "top": 1151,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "研发",
                      "size": 31,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 31,
                      "weight": 400,
                      "color": "#941100"
                    },
                    {
                      "text": "占收入 4%",
                      "size": 27,
                      "weight": 400,
                      "color": "#767676"
                    },
                    {
                      "text": "同比 (1 个百分点)",
                      "size": 27,
                      "weight": 400,
                      "color": "#767676"
                    }
                  ]
                }
              ]
            },
            "credit_losses": {
              "blocks": [
                {
                  "x": 2519,
                  "top": 740,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "信用损失",
                      "size": 31,
                      "weight": 800
                    },
                    {
                      "text": "拨备",
                      "size": 31,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 31,
                      "weight": 400,
                      "color": "#941100"
                    },
                    {
                      "text": "占收入 8%",
                      "size": 27,
                      "weight": 400,
                      "color": "#767676"
                    },
                    {
                      "text": "同比 +2 个百分点",
                      "size": 27,
                      "weight": 400,
                      "color": "#767676"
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
