window.DATASETS = window.DATASETS || [];
{
  const d = {
  "key": "peloton-q1-fy27",
  "name": "Peloton · Q1 FY27",
  "company": "Peloton",
  "meta": {
    "company": "Peloton",
    "title": "Peloton Q1 FY27 Income Statement",
    "period": "Q1 FY27",
    "periodNote": "Ending Sep. 2026",
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/peloton-q1-fy27.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334,
    "titleY": 200,
    "titleSize": 127,
    "titleWeight": 800,
    "titleTextLength": 2208,
    "periodX": 1879,
    "periodY": 1216,
    "periodNoteY": 1258
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "allowRasterAnnotations": true,
    "interfaceAudit": {
      "mode": "error"
    },
    "titleColor": "#155077",
    "subtitleColor": "#666666",
    "noteColor": "#666666",
    "palette": {
      "source": {
        "node": "#000000",
        "label": "#000000"
      },
      "hub": {
        "node": "#000000",
        "label": "#05222e"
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
      "source": "#787878",
      "hub": "#787878",
      "profit": "#8ec88e",
      "cost": "#de7878"
    },
    "linkOpacity": 1,
    "type": {
      "name": 40,
      "value": 39,
      "note": 29,
      "lineGap": 8
    },
    "nodeWidth": 73
  },
  "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\">\n<rect x=\"21\" y=\"1160\" width=\"241\" height=\"167\" rx=\"41\" fill=\"#000000\"/>\n<rect x=\"272\" y=\"1162\" width=\"520\" height=\"166\" rx=\"41\" fill=\"#000000\"/>\n<rect x=\"802\" y=\"1160\" width=\"414\" height=\"170\" rx=\"41\" fill=\"#000000\"/>\n<text x=\"141\" y=\"1215\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#ffffff\">Members</text>\n<text data-operating-metric=\"members\" x=\"141\" y=\"1257\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">5.3M</text>\n<text x=\"141\" y=\"1297\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\">(11%) Y/Y</text>\n<text x=\"1009\" y=\"1215\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#ffffff\">Net Monthly Churn</text>\n<text data-operating-metric=\"net-monthly-churn\" x=\"1009\" y=\"1257\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">1.7%</text>\n<text x=\"1009\" y=\"1297\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\">+10bps Y/Y</text>\n<text x=\"329\" y=\"1236\" text-anchor=\"start\" font-size=\"29\" font-weight=\"800\" fill=\"#ffffff\">Subscriptions</text>\n<text data-operating-metric=\"connected-subscriptions\" x=\"544\" y=\"1236\" text-anchor=\"start\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\">2.5M</text>\n<text x=\"624\" y=\"1236\" text-anchor=\"start\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\">(9%) Y/Y</text>\n<text x=\"286\" y=\"1278\" text-anchor=\"start\" font-size=\"29\" font-weight=\"800\" fill=\"#ffffff\">App Subscriptions</text>\n<text data-operating-metric=\"app-subscriptions\" x=\"570\" y=\"1278\" text-anchor=\"start\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\">0.5M</text>\n<text x=\"657\" y=\"1278\" text-anchor=\"start\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\">(10%) Y/Y</text>\n</g>",
  "rasterAnnotations": [
    {
      "key": "company-wordmark",
      "href": "data/assets/raster-annotations/peloton/company-wordmark-q3-fy26.png",
      "x": 559,
      "y": 265,
      "width": 685,
      "height": 205
    },
    {
      "key": "connected-fitness-bike",
      "href": "data/assets/raster-annotations/peloton/connected-fitness-bike-q3-fy26.png",
      "x": 145,
      "y": 269,
      "width": 275,
      "height": 229
    },
    {
      "key": "subscription-app-icon",
      "href": "data/assets/raster-annotations/peloton/subscription-app-icon-q3-fy26.png",
      "x": 165,
      "y": 789,
      "width": 205,
      "height": 205
    }
  ],
  "layout": {
    "scale": 0.61,
    "nodes": {
      "connected_fitness_products": {
        "x": 445,
        "y": 543,
        "width": 73,
        "height": 91
      },
      "subscriptions": {
        "x": 445,
        "y": 858,
        "width": 73,
        "height": 251
      },
      "revenue": {
        "x": 912,
        "y": 671,
        "width": 73,
        "height": 341
      },
      "gross_profit": {
        "x": 1379,
        "y": 544,
        "width": 73,
        "height": 210
      },
      "cost_of_revenue": {
        "x": 1379,
        "y": 996,
        "width": 73,
        "height": 132
      },
      "operating_profit": {
        "x": 1846,
        "y": 464,
        "width": 73,
        "height": 71
      },
      "operating_expenses": {
        "x": 1846,
        "y": 751,
        "width": 73,
        "height": 138
      },
      "net_profit": {
        "x": 2313,
        "y": 346,
        "width": 73,
        "height": 59
      },
      "other_expense": {
        "x": 2313,
        "y": 610,
        "width": 73,
        "height": 12
      },
      "ga": {
        "x": 2313,
        "y": 820,
        "width": 73,
        "height": 57
      },
      "sm": {
        "x": 2313,
        "y": 996,
        "width": 73,
        "height": 48
      },
      "rnd": {
        "x": 2313,
        "y": 1171,
        "width": 73,
        "height": 36
      }
    },
    "labels": {
      "connected_fitness_products": {
        "blocks": [
          {
            "x": 484,
            "top": 445,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 484,
            "top": 499,
            "anchor": "middle",
            "lines": [
              {
                "text": "(3%) Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 269,
            "top": 506,
            "anchor": "middle",
            "lines": [
              {
                "text": "Connected",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "Fitness",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "Products",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "33% gross margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "lineGap": 13
          }
        ]
      },
      "subscriptions": {
        "blocks": [
          {
            "x": 484,
            "top": 760,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 484,
            "top": 813,
            "anchor": "middle",
            "lines": [
              {
                "text": "+3% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 269,
            "top": 1009,
            "anchor": "middle",
            "lines": [
              {
                "text": "Subscriptions",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "71% gross margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "lineGap": 14
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 946,
            "top": 520,
            "anchor": "middle",
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800,
                "color": "#05222e"
              }
            ]
          },
          {
            "x": 946,
            "top": 572,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#05222e"
              }
            ]
          },
          {
            "x": 946,
            "top": 626,
            "anchor": "middle",
            "lines": [
              {
                "text": "+2% Y/Y",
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
            "x": 1415,
            "top": 358,
            "anchor": "middle",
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
            "x": 1415,
            "top": 410,
            "anchor": "middle",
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
            "x": 1415,
            "top": 464,
            "anchor": "middle",
            "lines": [
              {
                "text": "61% margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 1415,
            "top": 502,
            "anchor": "middle",
            "lines": [
              {
                "text": "+10pp Y/Y",
                "size": 29,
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
            "x": 1885,
            "top": 278,
            "anchor": "middle",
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
            "x": 1885,
            "top": 331,
            "anchor": "middle",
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
            "x": 1885,
            "top": 384,
            "anchor": "middle",
            "lines": [
              {
                "text": "21% margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 1885,
            "top": 422,
            "anchor": "middle",
            "lines": [
              {
                "text": "+13pp Y/Y",
                "size": 29,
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
            "x": 2503,
            "top": 318,
            "anchor": "middle",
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
            "x": 2503,
            "top": 371,
            "anchor": "middle",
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
            "x": 2503,
            "top": 425,
            "anchor": "middle",
            "lines": [
              {
                "text": "17% margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2503,
            "top": 463,
            "anchor": "middle",
            "lines": [
              {
                "text": "+15pp Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "other_expense": {
        "blocks": [
          {
            "x": 2503,
            "top": 580,
            "anchor": "middle",
            "lines": [
              {
                "text": "Other",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2503,
            "top": 621,
            "anchor": "middle",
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
      "ga": {
        "blocks": [
          {
            "x": 2503,
            "top": 806,
            "anchor": "middle",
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
            "x": 2503,
            "top": 848,
            "anchor": "middle",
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
            "x": 2503,
            "top": 892,
            "anchor": "middle",
            "lines": [
              {
                "text": "17% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2503,
            "top": 930,
            "anchor": "middle",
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
      "sm": {
        "blocks": [
          {
            "x": 2503,
            "top": 981,
            "anchor": "middle",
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
            "x": 2503,
            "top": 1022,
            "anchor": "middle",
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
            "x": 2503,
            "top": 1066,
            "anchor": "middle",
            "lines": [
              {
                "text": "14% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2503,
            "top": 1104,
            "anchor": "middle",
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
      },
      "rnd": {
        "blocks": [
          {
            "x": 2503,
            "top": 1148,
            "anchor": "middle",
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
            "x": 2503,
            "top": 1190,
            "anchor": "middle",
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
            "x": 2503,
            "top": 1234,
            "anchor": "middle",
            "lines": [
              {
                "text": "10% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2503,
            "top": 1272,
            "anchor": "middle",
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
            "x": 1415,
            "top": 1143,
            "anchor": "middle",
            "lines": [
              {
                "text": "Cost of",
                "size": 35,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1415,
            "top": 1190,
            "anchor": "middle",
            "lines": [
              {
                "text": "revenue",
                "size": 35,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1415,
            "top": 1237,
            "anchor": "middle",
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
      "operating_expenses": {
        "blocks": [
          {
            "x": 1884,
            "top": 903,
            "anchor": "middle",
            "lines": [
              {
                "text": "Operating",
                "size": 35,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1884,
            "top": 950,
            "anchor": "middle",
            "lines": [
              {
                "text": "expenses",
                "size": 35,
                "weight": 800,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1884,
            "top": 997,
            "anchor": "middle",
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
      }
    }
  },
  "nodes": [
    {
      "id": "connected_fitness_products",
      "label": "Connected Fitness Products",
      "value": 149,
      "type": "source",
      "col": 0,
      "order": 0,
      "notes": [
        "(3%) Y/Y",
        "33% gross margin"
      ]
    },
    {
      "id": "subscriptions",
      "label": "Subscriptions",
      "value": 411,
      "type": "source",
      "col": 0,
      "order": 1,
      "notes": [
        "+3% Y/Y",
        "71% gross margin"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 559,
      "type": "hub",
      "col": 1,
      "order": 0,
      "notes": [
        "+2% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 343,
      "type": "profit",
      "col": 2,
      "order": 0,
      "notes": [
        "61% margin",
        "+10pp Y/Y"
      ]
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 217,
      "type": "cost",
      "col": 2,
      "order": 1,
      "notes": []
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 116,
      "type": "profit",
      "col": 3,
      "order": 0,
      "notes": [
        "21% margin",
        "+13pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 226,
      "type": "cost",
      "col": 3,
      "order": 1,
      "notes": []
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 96,
      "type": "profit",
      "col": 4,
      "order": 0,
      "notes": [
        "17% margin",
        "+15pp Y/Y"
      ]
    },
    {
      "id": "other_expense",
      "label": "Other",
      "value": 20,
      "type": "cost",
      "col": 4,
      "order": 1,
      "notes": []
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 92,
      "type": "cost",
      "col": 4,
      "order": 2,
      "notes": [
        "17% of revenue",
        "(2pp) Y/Y"
      ]
    },
    {
      "id": "sm",
      "label": "S&M",
      "value": 77,
      "type": "cost",
      "col": 4,
      "order": 3,
      "notes": [
        "14% of revenue",
        "+2pp Y/Y"
      ]
    },
    {
      "id": "rnd",
      "label": "R&D",
      "value": 57,
      "type": "cost",
      "col": 4,
      "order": 4,
      "notes": [
        "10% of revenue",
        "(1pp) Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "connected_fitness_products",
      "target": "revenue",
      "value": 149,
      "sourceWidth": 91,
      "targetWidth": 91,
      "y0": 588.5,
      "y1": 716.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#787878"
    },
    {
      "source": "subscriptions",
      "target": "revenue",
      "value": 411,
      "sourceWidth": 251,
      "targetWidth": 250,
      "y0": 983.5,
      "y1": 887.0,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#787878"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 343,
      "sourceWidth": 209,
      "targetWidth": 210,
      "y0": 775.5,
      "y1": 649.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 217,
      "sourceWidth": 132,
      "targetWidth": 132,
      "y0": 946.0,
      "y1": 1062.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 116,
      "sourceWidth": 72,
      "targetWidth": 71,
      "y0": 580.0,
      "y1": 499.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 226,
      "sourceWidth": 138,
      "targetWidth": 138,
      "y0": 685.0,
      "y1": 820.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 96,
      "sourceWidth": 59,
      "targetWidth": 59,
      "y0": 493.5,
      "y1": 375.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "operating_profit",
      "target": "other_expense",
      "value": 20,
      "sourceWidth": 12,
      "targetWidth": 12,
      "y0": 529.0,
      "y1": 616.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 92,
      "sourceWidth": 57,
      "targetWidth": 57,
      "y0": 779.5,
      "y1": 848.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 77,
      "sourceWidth": 47,
      "targetWidth": 48,
      "y0": 831.5,
      "y1": 1020.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 57,
      "sourceWidth": 34,
      "targetWidth": 36,
      "y0": 872.0,
      "y1": 1189.0,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#de7878"
    }
  ],
  "operatingMetrics": [
    {
      "id": "members",
      "value": "5300000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "5.3M"
    },
    {
      "id": "connected-subscriptions",
      "value": "2500000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "2.5M"
    },
    {
      "id": "app-subscriptions",
      "value": "500000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "0.5M"
    },
    {
      "id": "net-monthly-churn",
      "value": "1.7",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "1.7%"
    }
  ],
  "i18n": {
    "zh": {
      "name": "Peloton · 2027 财年第一季度",
      "meta": {
        "title": "Peloton 2027 财年第一季度利润表",
        "period": "2027 财年第一季度",
        "periodNote": "截至 2026 年 9 月",
        "titleSize": 112,
        "titleTextLength": 1630
      },
      "nodes": {
        "connected_fitness_products": {
          "label": "互联健身产品",
          "notes": [
            "同比 (3%)",
            "毛利率 33%"
          ]
        },
        "subscriptions": {
          "label": "订阅",
          "notes": [
            "同比 +3%",
            "毛利率 71%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +2%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 61%",
            "同比 +10 个百分点"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本",
          "notes": []
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 21%",
            "同比 +13 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 17%",
            "同比 +15 个百分点"
          ]
        },
        "other_expense": {
          "label": "其他",
          "notes": []
        },
        "ga": {
          "label": "管理费用",
          "notes": [
            "占收入 17%",
            "同比 (2 个百分点)"
          ]
        },
        "sm": {
          "label": "销售与营销",
          "notes": [
            "占收入 14%",
            "同比 +2 个百分点"
          ]
        },
        "rnd": {
          "label": "研发",
          "notes": [
            "占收入 10%",
            "同比 (1 个百分点)"
          ]
        }
      },
      "layout": {
        "labels": {
          "connected_fitness_products": {
            "blocks": [
              {
                "x": 484,
                "top": 445,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 484,
                "top": 499,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 (3%)",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 269,
                "top": 506,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "互联",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "健身",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "产品",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "毛利率 33%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "lineGap": 13
              }
            ]
          },
          "subscriptions": {
            "blocks": [
              {
                "x": 484,
                "top": 760,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 484,
                "top": 813,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 +3%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 269,
                "top": 1009,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "订阅",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "毛利率 71%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "lineGap": 14
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 946,
                "top": 520,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#05222e"
                  }
                ]
              },
              {
                "x": 946,
                "top": 572,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#05222e"
                  }
                ]
              },
              {
                "x": 946,
                "top": 626,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 +2%",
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
                "x": 1415,
                "top": 358,
                "anchor": "middle",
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
                "x": 1415,
                "top": 410,
                "anchor": "middle",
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
                "x": 1415,
                "top": 464,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "利润率 61%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 1415,
                "top": 502,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 +10 个百分点",
                    "size": 29,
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
                "x": 1885,
                "top": 278,
                "anchor": "middle",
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
                "x": 1885,
                "top": 331,
                "anchor": "middle",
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
                "x": 1885,
                "top": 384,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "利润率 21%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 1885,
                "top": 422,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 +13 个百分点",
                    "size": 29,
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
                "x": 2503,
                "top": 318,
                "anchor": "middle",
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
                "x": 2503,
                "top": 371,
                "anchor": "middle",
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
                "x": 2503,
                "top": 425,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "利润率 17%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2503,
                "top": 463,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "同比 +15 个百分点",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "other_expense": {
            "blocks": [
              {
                "x": 2503,
                "top": 580,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "其他",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2503,
                "top": 621,
                "anchor": "middle",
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
          "ga": {
            "blocks": [
              {
                "x": 2503,
                "top": 806,
                "anchor": "middle",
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
                "x": 2503,
                "top": 848,
                "anchor": "middle",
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
                "x": 2503,
                "top": 892,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "占收入 17%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2503,
                "top": 930,
                "anchor": "middle",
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
          "sm": {
            "blocks": [
              {
                "x": 2503,
                "top": 981,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "销售与营销",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2503,
                "top": 1022,
                "anchor": "middle",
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
                "x": 2503,
                "top": 1066,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "占收入 14%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2503,
                "top": 1104,
                "anchor": "middle",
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
          },
          "rnd": {
            "blocks": [
              {
                "x": 2503,
                "top": 1148,
                "anchor": "middle",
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
                "x": 2503,
                "top": 1190,
                "anchor": "middle",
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
                "x": 2503,
                "top": 1234,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "占收入 10%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2503,
                "top": 1272,
                "anchor": "middle",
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
                "x": 1415,
                "top": 1143,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "收入",
                    "size": 35,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1415,
                "top": 1190,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "成本",
                    "size": 35,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1415,
                "top": 1237,
                "anchor": "middle",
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
          "operating_expenses": {
            "blocks": [
              {
                "x": 1884,
                "top": 903,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "营业",
                    "size": 35,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1884,
                "top": 950,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "费用",
                    "size": 35,
                    "weight": 800,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1884,
                "top": 997,
                "anchor": "middle",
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
          }
        }
      },
      "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\">\n<rect x=\"21\" y=\"1160\" width=\"241\" height=\"167\" rx=\"41\" fill=\"#000000\"/>\n<rect x=\"272\" y=\"1162\" width=\"520\" height=\"166\" rx=\"41\" fill=\"#000000\"/>\n<rect x=\"802\" y=\"1160\" width=\"414\" height=\"170\" rx=\"41\" fill=\"#000000\"/>\n<text x=\"141\" y=\"1215\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#ffffff\">会员数</text>\n<text data-operating-metric=\"members\" x=\"141\" y=\"1257\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">5.3M</text>\n<text x=\"141\" y=\"1297\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\">同比 (11%)</text>\n<text x=\"1009\" y=\"1215\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#ffffff\">月度净流失率</text>\n<text data-operating-metric=\"net-monthly-churn\" x=\"1009\" y=\"1257\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">1.7%</text>\n<text x=\"1009\" y=\"1297\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\">同比 +10 个基点</text>\n<text x=\"330\" y=\"1236\" text-anchor=\"start\" font-size=\"29\" font-weight=\"800\" fill=\"#ffffff\">订阅数</text>\n<text data-operating-metric=\"connected-subscriptions\" x=\"544\" y=\"1236\" text-anchor=\"start\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\">2.5M</text>\n<text x=\"624\" y=\"1236\" text-anchor=\"start\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\">同比 (9%)</text>\n<text x=\"310\" y=\"1278\" text-anchor=\"start\" font-size=\"29\" font-weight=\"800\" fill=\"#ffffff\">App 订阅数</text>\n<text data-operating-metric=\"app-subscriptions\" x=\"570\" y=\"1278\" text-anchor=\"start\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\">0.5M</text>\n<text x=\"657\" y=\"1278\" text-anchor=\"start\" font-size=\"27\" font-weight=\"400\" fill=\"#ffffff\">同比 (10%)</text>\n</g>"
    }
  }
};
  window.DATASETS.push(d);
}
