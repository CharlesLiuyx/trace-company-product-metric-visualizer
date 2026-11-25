(function () {
  const d = {
  "key": "home-depot-q3-fy26",
  "name": "Home Depot · Q3 FY26",
  "company": "Home Depot",
  "meta": {
    "company": "Home Depot",
    "title": "Home Depot Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Ending Oct. 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/home-depot-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334,
    "titleY": 198,
    "titleSize": 124,
    "titleWeight": 800,
    "titleTextLength": 2502,
    "periodX": 2493,
    "periodY": 1256,
    "periodNoteY": 1298
  },
  "render": {
    "background": "#f2f2f2",
    "nodeWidth": 73,
    "nodeRadius": 0,
    "interfaceAudit": {
      "mode": "error"
    },
    "allowRasterAnnotations": true,
    "titleColor": "#155077",
    "subtitleColor": "#5e5e5e",
    "noteColor": "#666666",
    "palette": {
      "source": {
        "node": "#ed7124",
        "label": "#ed7124"
      },
      "hub": {
        "node": "#ed7124",
        "label": "#ed7124"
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
      "source": "#efb896",
      "hub": "#efb896",
      "profit": "#99cd99",
      "cost": "#e08585"
    },
    "linkOpacity": 1
  },
  "nodes": [
    {
      "id": "building_materials",
      "label": "Building Materials",
      "value": 14.113,
      "type": "source",
      "col": 0,
      "order": 0,
      "notes": [
        "+3% Y/Y",
        "Electrical/Lighting, Lumber,",
        "Millwork, and Plumbing"
      ]
    },
    {
      "id": "decor",
      "label": "Décor",
      "value": 13.125,
      "type": "source",
      "col": 0,
      "order": 1,
      "notes": [
        "+2% Y/Y",
        "Appliances, Storage, Flooring,",
        "Kitchen and Bath, and Paint"
      ]
    },
    {
      "id": "hardlines",
      "label": "Hardlines",
      "value": 11.292,
      "type": "source",
      "col": 0,
      "order": 2,
      "notes": [
        "+3% Y/Y",
        "Hardware, Indoor Garden,",
        "Outdoor Garden, and Tools"
      ]
    },
    {
      "id": "other",
      "label": "Other",
      "value": 4.868,
      "type": "source",
      "col": 0,
      "order": 3,
      "notes": [
        "+25% Y/Y"
      ]
    },
    {
      "id": "revenue",
      "label": "Net Sales",
      "value": 43.398,
      "type": "hub",
      "col": 1,
      "order": 0,
      "notes": [
        "+5% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 14.22,
      "type": "profit",
      "col": 2,
      "order": 0,
      "notes": [
        "33% margin",
        "(1pp) Y/Y"
      ]
    },
    {
      "id": "cost_of_sales",
      "label": "Cost of sales",
      "value": 29.178,
      "type": "cost",
      "col": 2,
      "order": 1
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 5.479,
      "type": "profit",
      "col": 3,
      "order": 0,
      "notes": [
        "13% margin",
        "(0pp) Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 8.741,
      "type": "cost",
      "col": 3,
      "order": 1
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 3.713,
      "type": "profit",
      "col": 4,
      "order": 0,
      "notes": [
        "9% margin",
        "(0pp) Y/Y"
      ]
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 1.238,
      "type": "cost",
      "col": 4,
      "order": 1
    },
    {
      "id": "interest",
      "label": "Interest",
      "value": 0.528,
      "type": "cost",
      "col": 4,
      "order": 2
    },
    {
      "id": "sga",
      "label": "SG&A",
      "value": 7.892,
      "type": "cost",
      "col": 4,
      "order": 3
    },
    {
      "id": "da",
      "label": "Depreciation & amortization",
      "value": 0.849,
      "type": "cost",
      "col": 4,
      "order": 4
    }
  ],
  "links": [
    {
      "source": "building_materials",
      "target": "revenue",
      "value": 14.113,
      "sourceWidth": 108.5,
      "targetWidth": 109,
      "y0": 478.25,
      "y1": 739,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#efb896"
    },
    {
      "source": "decor",
      "target": "revenue",
      "value": 13.125,
      "sourceWidth": 101.5,
      "targetWidth": 102.5,
      "y0": 731.25,
      "y1": 844.75,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#efb896"
    },
    {
      "source": "hardlines",
      "target": "revenue",
      "value": 11.292,
      "sourceWidth": 87.5,
      "targetWidth": 87,
      "y0": 963.25,
      "y1": 939.5,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#efb896"
    },
    {
      "source": "other",
      "target": "revenue",
      "value": 4.868,
      "sourceWidth": 37.5,
      "targetWidth": 37,
      "y0": 1161.25,
      "y1": 1001.5,
      "sourceOrder": 0,
      "targetOrder": 3,
      "linkTint": "#efb896"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 14.22,
      "sourceWidth": 109,
      "targetWidth": 110,
      "y0": 739,
      "y1": 623,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_sales",
      "value": 29.178,
      "sourceWidth": 226.5,
      "targetWidth": 226,
      "y0": 906.75,
      "y1": 1042.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 5.479,
      "sourceWidth": 42.5,
      "targetWidth": 43,
      "y0": 589.25,
      "y1": 503.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 8.741,
      "sourceWidth": 67.5,
      "targetWidth": 67.5,
      "y0": 644.25,
      "y1": 757.25,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 3.713,
      "sourceWidth": 28,
      "targetWidth": 29,
      "y0": 496,
      "y1": 396.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 1.238,
      "sourceWidth": 10,
      "targetWidth": 9.5,
      "y0": 515,
      "y1": 565.25,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "interest",
      "value": 0.528,
      "sourceWidth": 5,
      "targetWidth": 4.5,
      "y0": 522.5,
      "y1": 670.25,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "sga",
      "value": 7.892,
      "sourceWidth": 61.5,
      "targetWidth": 61.5,
      "y0": 754.25,
      "y1": 849.75,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "da",
      "value": 0.849,
      "sourceWidth": 6,
      "targetWidth": 6.5,
      "y0": 788,
      "y1": 1103.75,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "scale": 7.765334808055671,
    "nodes": {
      "building_materials": {
        "x": 429,
        "y": 423,
        "width": 73,
        "height": 110
      },
      "decor": {
        "x": 429,
        "y": 680,
        "width": 73,
        "height": 102
      },
      "hardlines": {
        "x": 429,
        "y": 919,
        "width": 73,
        "height": 88
      },
      "other": {
        "x": 429,
        "y": 1142,
        "width": 73,
        "height": 38
      },
      "revenue": {
        "x": 896,
        "y": 684,
        "width": 73,
        "height": 337
      },
      "gross_profit": {
        "x": 1363,
        "y": 568,
        "width": 73,
        "height": 110
      },
      "cost_of_sales": {
        "x": 1363,
        "y": 929,
        "width": 73,
        "height": 227
      },
      "operating_profit": {
        "x": 1830,
        "y": 482,
        "width": 73,
        "height": 43
      },
      "operating_expenses": {
        "x": 1830,
        "y": 723,
        "width": 73,
        "height": 68
      },
      "net_profit": {
        "x": 2297,
        "y": 382,
        "width": 73,
        "height": 29
      },
      "tax": {
        "x": 2297,
        "y": 560,
        "width": 73,
        "height": 10
      },
      "interest": {
        "x": 2297,
        "y": 667,
        "width": 73,
        "height": 6
      },
      "sga": {
        "x": 2297,
        "y": 819,
        "width": 73,
        "height": 62
      },
      "da": {
        "x": 2297,
        "y": 1100,
        "width": 73,
        "height": 7
      }
    },
    "labels": {
      "building_materials": {
        "blocks": [
          {
            "x": 467,
            "top": 331,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "color": "#ed7124"
              },
              {
                "text": "+3% Y/Y",
                "size": 27,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 236,
            "top": 454.5,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Building Materials",
                "size": 39,
                "weight": 800,
                "color": "#ed7124"
              }
            ]
          },
          {
            "x": 236,
            "top": 502,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "Electrical/Lighting, Lumber,",
                "size": 22,
                "color": "#666666"
              },
              {
                "text": "Millwork, and Plumbing",
                "size": 22,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "decor": {
        "blocks": [
          {
            "x": 463,
            "top": 585,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "color": "#ed7124"
              },
              {
                "text": "+2% Y/Y",
                "size": 27,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 241,
            "top": 707.5,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Décor",
                "size": 39,
                "weight": 800,
                "color": "#ed7124"
              }
            ]
          },
          {
            "x": 236,
            "top": 773,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "Appliances, Storage, Flooring,",
                "size": 22,
                "color": "#666666"
              },
              {
                "text": "Kitchen and Bath, and Paint",
                "size": 22,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "hardlines": {
        "blocks": [
          {
            "x": 463,
            "top": 826,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "color": "#ed7124"
              },
              {
                "text": "+3% Y/Y",
                "size": 27,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 245,
            "top": 939.5,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Hardlines",
                "size": 39,
                "weight": 800,
                "color": "#ed7124"
              }
            ]
          },
          {
            "x": 245,
            "top": 1009,
            "anchor": "middle",
            "lineGap": 7,
            "semanticRole": "note",
            "lines": [
              {
                "text": "Hardware, Indoor Garden,",
                "size": 22,
                "color": "#666666"
              },
              {
                "text": "Outdoor Garden, and Tools",
                "size": 22,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "other": {
        "blocks": [
          {
            "x": 470,
            "top": 1054,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "color": "#ed7124"
              },
              {
                "text": "+25% Y/Y",
                "size": 27,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 245,
            "top": 1137.5,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Other",
                "size": 39,
                "weight": 800,
                "color": "#ed7124"
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 930,
            "top": 538,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Net Sales",
                "size": 39,
                "weight": 800,
                "color": "#ed7124"
              },
              {
                "text": "$value",
                "size": 39,
                "color": "#ed7124"
              },
              {
                "text": "+5% Y/Y",
                "size": 27,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "gross_profit": {
        "blocks": [
          {
            "x": 1400,
            "top": 386,
            "anchor": "middle",
            "lineGap": 8,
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
                "color": "#008f51"
              },
              {
                "text": "33% margin",
                "size": 27,
                "color": "#666666"
              },
              {
                "text": "(1pp) Y/Y",
                "size": 27,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "cost_of_sales": {
        "blocks": [
          {
            "x": 1400,
            "top": 1170,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Cost of sales",
                "size": 33,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 33,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1870,
            "top": 295,
            "anchor": "middle",
            "lineGap": 8,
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
                "color": "#008f51"
              },
              {
                "text": "13% margin",
                "size": 27,
                "color": "#666666"
              },
              {
                "text": "(0pp) Y/Y",
                "size": 27,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1867,
            "top": 808,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating",
                "size": 34,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "expenses",
                "size": 34,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 34,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2496,
            "top": 320,
            "anchor": "middle",
            "lineGap": 8,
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
                "color": "#008f51"
              },
              {
                "text": "9% margin",
                "size": 27,
                "color": "#666666"
              },
              {
                "text": "(0pp) Y/Y",
                "size": 27,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "tax": {
        "blocks": [
          {
            "x": 2494,
            "top": 522,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Tax",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 32,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "interest": {
        "blocks": [
          {
            "x": 2494,
            "top": 630,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Interest",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 32,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "sga": {
        "blocks": [
          {
            "x": 2495,
            "top": 816,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "SG&A",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 32,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "da": {
        "blocks": [
          {
            "x": 2497,
            "top": 1051,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Depreciation &",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "amortization",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 31,
                "color": "#941100"
              }
            ]
          }
        ]
      }
    }
  },
  "operatingMetrics": [
    {
      "id": "comparable_sales",
      "value": "2.2",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "+2.2%"
    },
    {
      "id": "customer_transactions",
      "value": "-0.2",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "(0.2%)"
    },
    {
      "id": "average_ticket",
      "value": "3.0",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "+3.0%"
    }
  ],
  "annotationsSvg": "<g><rect data-annotation-clearance=\"true\" x=\"33\" y=\"1212\" width=\"275\" height=\"150\" rx=\"27\" fill=\"#ed7124\"/><text x=\"170.5\" y=\"1284\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">Comparable sales</text><text x=\"149.5\" y=\"1316\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\" data-operating-metric=\"comparable_sales\">+2.2%</text><text x=\"205.5\" y=\"1316\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">Y/Y</text></g>\n<g><rect data-annotation-clearance=\"true\" x=\"319\" y=\"1212\" width=\"275\" height=\"150\" rx=\"27\" fill=\"#ed7124\"/><text x=\"456.5\" y=\"1265\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">Customer</text><text x=\"456.5\" y=\"1303\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">transactions</text><text x=\"435.5\" y=\"1335\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\" data-operating-metric=\"customer_transactions\">(0.2%)</text><text x=\"491.5\" y=\"1335\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">Y/Y</text></g>\n<g><rect data-annotation-clearance=\"true\" x=\"605\" y=\"1212\" width=\"275\" height=\"150\" rx=\"27\" fill=\"#ed7124\"/><text x=\"742.5\" y=\"1284\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">Average ticket</text><text x=\"721.5\" y=\"1316\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\" data-operating-metric=\"average_ticket\">+3.0%</text><text x=\"777.5\" y=\"1316\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">Y/Y</text></g>",
  "rasterAnnotations": [
    {
      "key": "home-depot-company-logo",
      "href": "data/assets/raster-annotations/home-depot/company-logo-q3-fy26.png",
      "x": 791,
      "y": 248,
      "width": 271,
      "height": 271
    },
    {
      "key": "home-depot-building-materials-icons",
      "href": "data/assets/raster-annotations/home-depot/building-materials-icons-q3-fy26.png",
      "x": 45,
      "y": 330,
      "width": 358,
      "height": 104
    },
    {
      "key": "home-depot-decor-icons",
      "href": "data/assets/raster-annotations/home-depot/decor-icons-q3-fy26.png",
      "x": 94,
      "y": 601,
      "width": 285,
      "height": 97
    },
    {
      "key": "home-depot-hardlines-icons",
      "href": "data/assets/raster-annotations/home-depot/hardlines-icons-q3-fy26.png",
      "x": 131,
      "y": 851,
      "width": 227,
      "height": 96
    },
    {
      "key": "home-depot-other-distributor-logos",
      "href": "data/assets/raster-annotations/home-depot/other-distributor-logos-q3-fy26.png",
      "x": 145,
      "y": 1074,
      "width": 198,
      "height": 62
    }
  ],
  "i18n": {
    "zh": {
      "name": "家得宝 · 2026 财年第三季度",
      "meta": {
        "title": "家得宝 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 10 月",
        "titleTextLength": 1760
      },
      "nodes": {
        "building_materials": {
          "label": "建筑材料",
          "notes": [
            "同比 +3%",
            "电气／照明、木材、",
            "木制品和管道"
          ]
        },
        "decor": {
          "label": "家居装饰",
          "notes": [
            "同比 +2%",
            "电器、收纳、地板、",
            "厨房与卫浴及涂料"
          ]
        },
        "hardlines": {
          "label": "五金硬货",
          "notes": [
            "同比 +3%",
            "五金、室内园艺、",
            "户外园艺和工具"
          ]
        },
        "other": {
          "label": "其他",
          "notes": [
            "同比 +25%"
          ]
        },
        "revenue": {
          "label": "净销售额",
          "notes": [
            "同比 +5%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 33%",
            "同比 (1 个百分点)"
          ]
        },
        "cost_of_sales": {
          "label": "销售成本"
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 13%",
            "同比 (0 个百分点)"
          ]
        },
        "operating_expenses": {
          "label": "运营费用"
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 9%",
            "同比 (0 个百分点)"
          ]
        },
        "tax": {
          "label": "税费"
        },
        "interest": {
          "label": "利息"
        },
        "sga": {
          "label": "销售、一般及行政费用"
        },
        "da": {
          "label": "折旧及摊销"
        }
      },
      "layout": {
        "labels": {
          "building_materials": {
            "blocks": [
              {
                "x": 467,
                "top": 331,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "color": "#ed7124"
                  },
                  {
                    "text": "同比 +3%",
                    "size": 27,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 236,
                "top": 454.5,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "建筑材料",
                    "size": 39,
                    "weight": 800,
                    "color": "#ed7124"
                  }
                ]
              },
              {
                "x": 236,
                "top": 502,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "电气／照明、木材、",
                    "size": 22,
                    "color": "#666666"
                  },
                  {
                    "text": "木制品和管道",
                    "size": 22,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "decor": {
            "blocks": [
              {
                "x": 463,
                "top": 585,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "color": "#ed7124"
                  },
                  {
                    "text": "同比 +2%",
                    "size": 27,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 241,
                "top": 707.5,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "家居装饰",
                    "size": 39,
                    "weight": 800,
                    "color": "#ed7124"
                  }
                ]
              },
              {
                "x": 236,
                "top": 773,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "电器、收纳、地板、",
                    "size": 22,
                    "color": "#666666"
                  },
                  {
                    "text": "厨房与卫浴及涂料",
                    "size": 22,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "hardlines": {
            "blocks": [
              {
                "x": 463,
                "top": 826,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "color": "#ed7124"
                  },
                  {
                    "text": "同比 +3%",
                    "size": 27,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 245,
                "top": 939.5,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "五金硬货",
                    "size": 39,
                    "weight": 800,
                    "color": "#ed7124"
                  }
                ]
              },
              {
                "x": 245,
                "top": 1009,
                "anchor": "middle",
                "lineGap": 7,
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "五金、室内园艺、",
                    "size": 22,
                    "color": "#666666"
                  },
                  {
                    "text": "户外园艺和工具",
                    "size": 22,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "other": {
            "blocks": [
              {
                "x": 470,
                "top": 1054,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "color": "#ed7124"
                  },
                  {
                    "text": "同比 +25%",
                    "size": 27,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 245,
                "top": 1137.5,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "其他",
                    "size": 39,
                    "weight": 800,
                    "color": "#ed7124"
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 930,
                "top": 538,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "净销售额",
                    "size": 39,
                    "weight": 800,
                    "color": "#ed7124"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "color": "#ed7124"
                  },
                  {
                    "text": "同比 +5%",
                    "size": 27,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "gross_profit": {
            "blocks": [
              {
                "x": 1400,
                "top": 386,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 39,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "color": "#008f51"
                  },
                  {
                    "text": "利润率 33%",
                    "size": 27,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 27,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "cost_of_sales": {
            "blocks": [
              {
                "x": 1400,
                "top": 1170,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "销售成本",
                    "size": 33,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 33,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1870,
                "top": 295,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 39,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "color": "#008f51"
                  },
                  {
                    "text": "利润率 13%",
                    "size": 27,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (0 个百分点)",
                    "size": 27,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "x": 1867,
                "top": 808,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "运营费用",
                    "size": 34,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 34,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2496,
                "top": 320,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 39,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "color": "#008f51"
                  },
                  {
                    "text": "利润率 9%",
                    "size": 27,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (0 个百分点)",
                    "size": 27,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "tax": {
            "blocks": [
              {
                "x": 2494,
                "top": 522,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "税费",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "interest": {
            "blocks": [
              {
                "x": 2494,
                "top": 630,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "利息",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "sga": {
            "blocks": [
              {
                "x": 2495,
                "top": 816,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "销售、一般及",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "行政费用",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "da": {
            "blocks": [
              {
                "x": 2497,
                "top": 1051,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "折旧及摊销",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "color": "#941100"
                  }
                ]
              }
            ]
          }
        }
      },
      "annotationsSvg": "<g><rect data-annotation-clearance=\"true\" x=\"33\" y=\"1212\" width=\"275\" height=\"150\" rx=\"27\" fill=\"#ed7124\"/><text x=\"170.5\" y=\"1284\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">同店销售额</text><text x=\"187.5\" y=\"1316\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\" data-operating-metric=\"comparable_sales\">+2.2%</text><text x=\"134.5\" y=\"1316\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">同比</text></g>\n<g><rect data-annotation-clearance=\"true\" x=\"319\" y=\"1212\" width=\"275\" height=\"150\" rx=\"27\" fill=\"#ed7124\"/><text x=\"456.5\" y=\"1265\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">客户</text><text x=\"456.5\" y=\"1303\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">交易次数</text><text x=\"473.5\" y=\"1335\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\" data-operating-metric=\"customer_transactions\">(0.2%)</text><text x=\"420.5\" y=\"1335\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">同比</text></g>\n<g><rect data-annotation-clearance=\"true\" x=\"605\" y=\"1212\" width=\"275\" height=\"150\" rx=\"27\" fill=\"#ed7124\"/><text x=\"742.5\" y=\"1284\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">平均客单价</text><text x=\"759.5\" y=\"1316\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\" data-operating-metric=\"average_ticket\">+3.0%</text><text x=\"706.5\" y=\"1316\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">同比</text></g>"
    }
  }
};
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
