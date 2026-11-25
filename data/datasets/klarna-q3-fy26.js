(function () {
  const d = {
  "key": "klarna-q3-fy26",
  "name": "Klarna · Q3 FY26",
  "company": "Klarna",
  "meta": {
    "company": "Klarna",
    "title": "Klarna Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "hidePeriodStamp": true,
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/klarna-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 199,
    "titleSize": 125,
    "titleWeight": 800
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "nodeWidth": 73,
    "nodeRadius": 0,
    "titleColor": "#155077",
    "noteColor": "#777777",
    "interfaceAudit": {
      "mode": "error"
    },
    "linkOpacity": 1,
    "allowRasterAnnotations": true
  },
  "nodes": [
    {
      "id": "transaction_revenue",
      "label": "Transaction revenue",
      "value": 683,
      "valueText": "$683M",
      "type": "source",
      "col": 0,
      "order": 0,
      "color": "#000000",
      "labelColor": "#000000",
      "notes": [
        "+8% Y/Y"
      ]
    },
    {
      "id": "interest_revenue",
      "label": "Interest",
      "value": 273,
      "valueText": "$273M",
      "type": "source",
      "col": 0,
      "order": 1,
      "color": "#000000",
      "labelColor": "#000000",
      "notes": [
        "+1% Y/Y"
      ]
    },
    {
      "id": "consumer_revenue",
      "label": "Consumer Revenue",
      "value": 53,
      "valueText": "$53M",
      "type": "source",
      "col": 0,
      "order": 2,
      "color": "#000000",
      "labelColor": "#000000",
      "notes": [
        "New"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 1009,
      "valueText": "$1,009M",
      "type": "hub",
      "col": 1,
      "order": 3,
      "color": "#000000",
      "labelColor": "#000000",
      "notes": [
        "+12% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Transaction margin dollars",
      "value": 371,
      "valueText": "$371M",
      "type": "profit",
      "col": 2,
      "order": 4,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "+32% Y/Y"
      ]
    },
    {
      "id": "processing_servicing",
      "label": "Processing and servicing costs",
      "value": 255,
      "valueText": "($255M)",
      "type": "cost",
      "col": 2,
      "order": 5,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "credit_losses",
      "label": "Provision for credit losses",
      "value": 201,
      "valueText": "($201M)",
      "type": "cost",
      "col": 2,
      "order": 6,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "funding_costs",
      "label": "Funding costs",
      "value": 182,
      "valueText": "($182M)",
      "type": "cost",
      "col": 2,
      "order": 7,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 424,
      "valueText": "($424M)",
      "type": "cost",
      "col": 3,
      "order": 8,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "operating_loss",
      "label": "Operating loss",
      "value": 53,
      "valueText": "($53M)",
      "type": "cost",
      "col": 3,
      "order": 9,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "(3%) Y/Y",
        "+2pp Y/Y"
      ]
    },
    {
      "id": "technology_product",
      "label": "Tech & product development",
      "value": 138,
      "valueText": "($138M)",
      "type": "cost",
      "col": 4,
      "order": 10,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "sales_marketing",
      "label": "Sales & marketing",
      "value": 127,
      "valueText": "($127M)",
      "type": "cost",
      "col": 4,
      "order": 11,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "ga",
      "label": "General & administrative",
      "value": 99,
      "valueText": "($99M)",
      "type": "cost",
      "col": 4,
      "order": 12,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "customer_service",
      "label": "Customer service & operations",
      "value": 54,
      "valueText": "($54M)",
      "type": "cost",
      "col": 4,
      "order": 13,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "other_opex",
      "label": "Other",
      "value": 6,
      "valueText": "($6M)",
      "type": "cost",
      "col": 4,
      "order": 14,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    }
  ],
  "links": [
    {
      "source": "transaction_revenue",
      "target": "revenue",
      "value": 683,
      "sourceWidth": 219,
      "targetWidth": 219,
      "y0": 549.5,
      "y1": 758.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#f2b5d0"
    },
    {
      "source": "interest_revenue",
      "target": "revenue",
      "value": 273,
      "sourceWidth": 89,
      "targetWidth": 86,
      "y0": 852.5,
      "y1": 911.0,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#f2b5d0"
    },
    {
      "source": "consumer_revenue",
      "target": "revenue",
      "value": 53,
      "sourceWidth": 18,
      "targetWidth": 18,
      "y0": 1053.0,
      "y1": 963.0,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#f2b5d0"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 371,
      "sourceWidth": 119,
      "targetWidth": 119,
      "y0": 708.5,
      "y1": 594.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "processing_servicing",
      "value": 255,
      "sourceWidth": 81,
      "targetWidth": 82,
      "y0": 808.5,
      "y1": 1057.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "revenue",
      "target": "credit_losses",
      "value": 201,
      "sourceWidth": 64,
      "targetWidth": 64,
      "y0": 881.0,
      "y1": 1190.0,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "revenue",
      "target": "funding_costs",
      "value": 182,
      "sourceWidth": 59,
      "targetWidth": 59,
      "y0": 942.5,
      "y1": 1316.5,
      "sourceOrder": 3,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 371,
      "sourceWidth": 119,
      "targetWidth": 119,
      "y0": 594.5,
      "y1": 688.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_loss",
      "target": "operating_expenses",
      "value": 53,
      "sourceWidth": 17,
      "targetWidth": 17,
      "y0": 816.5,
      "y1": 756.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "technology_product",
      "value": 138,
      "sourceWidth": 44,
      "targetWidth": 45,
      "y0": 651.0,
      "y1": 361.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "sales_marketing",
      "value": 127,
      "sourceWidth": 41,
      "targetWidth": 41,
      "y0": 693.5,
      "y1": 582.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 99,
      "sourceWidth": 31,
      "targetWidth": 32,
      "y0": 729.5,
      "y1": 804.0,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "customer_service",
      "value": 54,
      "sourceWidth": 18,
      "targetWidth": 18,
      "y0": 754.0,
      "y1": 1027.0,
      "sourceOrder": 3,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "other_opex",
      "value": 6,
      "sourceWidth": 2,
      "targetWidth": 2.5,
      "y0": 764.0,
      "y1": 1228.25,
      "sourceOrder": 4,
      "targetOrder": 0,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "nodes": {
      "transaction_revenue": {
        "x": 372,
        "y": 440,
        "width": 73,
        "height": 219
      },
      "interest_revenue": {
        "x": 372,
        "y": 808,
        "width": 73,
        "height": 89
      },
      "consumer_revenue": {
        "x": 372,
        "y": 1044,
        "width": 73,
        "height": 18
      },
      "revenue": {
        "x": 839,
        "y": 649,
        "width": 73,
        "height": 323
      },
      "gross_profit": {
        "x": 1305,
        "y": 535,
        "width": 73,
        "height": 119
      },
      "processing_servicing": {
        "x": 1305,
        "y": 1016,
        "width": 73,
        "height": 82
      },
      "credit_losses": {
        "x": 1305,
        "y": 1158,
        "width": 73,
        "height": 64
      },
      "funding_costs": {
        "x": 1305,
        "y": 1287,
        "width": 73,
        "height": 59
      },
      "operating_expenses": {
        "x": 1772,
        "y": 629,
        "width": 73,
        "height": 136
      },
      "operating_loss": {
        "x": 1665,
        "y": 808,
        "width": 73,
        "height": 17
      },
      "technology_product": {
        "x": 2239,
        "y": 339,
        "width": 73,
        "height": 45
      },
      "sales_marketing": {
        "x": 2239,
        "y": 562,
        "width": 73,
        "height": 41
      },
      "ga": {
        "x": 2239,
        "y": 788,
        "width": 73,
        "height": 32
      },
      "customer_service": {
        "x": 2239,
        "y": 1018,
        "width": 73,
        "height": 18
      },
      "other_opex": {
        "x": 2239,
        "y": 1227,
        "width": 73,
        "height": 2.5
      }
    },
    "labels": {
      "transaction_revenue": {
        "blocks": [
          {
            "x": 216,
            "top": 499,
            "anchor": "middle",
            "lineGap": 13,
            "lines": [
              {
                "text": "Transaction",
                "size": 39,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "revenue",
                "size": 39,
                "weight": 800,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 409,
            "top": 339,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              },
              {
                "text": "+8% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "interest_revenue": {
        "blocks": [
          {
            "x": 214,
            "top": 826,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Interest",
                "size": 39,
                "weight": 800,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 409,
            "top": 704,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              },
              {
                "text": "+1% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "consumer_revenue": {
        "blocks": [
          {
            "x": 210,
            "top": 1001,
            "anchor": "middle",
            "lineGap": 13,
            "lines": [
              {
                "text": "Consumer",
                "size": 39,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "Revenue",
                "size": 39,
                "weight": 800,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 409,
            "top": 941,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              },
              {
                "text": "New",
                "size": 27,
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
            "x": 876,
            "top": 493,
            "anchor": "middle",
            "lineGap": 12,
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
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "gross_profit": {
        "blocks": [
          {
            "x": 1344,
            "top": 327,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Transaction",
                "size": 39,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "margin dollars",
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
                "text": "+32% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "processing_servicing": {
        "blocks": [
          {
            "x": 1509,
            "top": 993,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Processing and",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "servicing costs",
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
      "credit_losses": {
        "blocks": [
          {
            "x": 1508,
            "top": 1135,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Provision for",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "credit losses",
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
      "funding_costs": {
        "blocks": [
          {
            "x": 1508,
            "top": 1271,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Funding costs",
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
      "operating_expenses": {
        "blocks": [
          {
            "x": 1810,
            "top": 461,
            "anchor": "middle",
            "lineGap": 13,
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
      "operating_loss": {
        "blocks": [
          {
            "x": 1701,
            "top": 836,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Operating loss",
                "size": 39,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "(3%) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              },
              {
                "text": "+2pp Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "technology_product": {
        "blocks": [
          {
            "x": 2492,
            "top": 302,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Tech & product",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "development",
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
      "sales_marketing": {
        "blocks": [
          {
            "x": 2492,
            "top": 517,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Sales &",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "marketing",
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
      "ga": {
        "blocks": [
          {
            "x": 2483,
            "top": 740,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "General &",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "administrative",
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
      "customer_service": {
        "blocks": [
          {
            "x": 2483,
            "top": 964,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Customer service",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "& operations",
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
      "other_opex": {
        "blocks": [
          {
            "x": 2483,
            "top": 1188,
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
                "size": 31,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      }
    }
  },
  "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\"><rect x=\"62\" y=\"1145\" width=\"190\" height=\"159\" rx=\"31\" fill=\"#fbb1d0\"/><text x=\"157.0\" y=\"1191\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#000000\">GMV</text><text data-operating-metric=\"gmv\" x=\"157.0\" y=\"1232\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" fill=\"#000000\">$36.1B</text><text x=\"157.0\" y=\"1271\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"400\" fill=\"#000000\">+11% Y/Y LfL</text><rect x=\"262\" y=\"1145\" width=\"379\" height=\"159\" rx=\"31\" fill=\"#fbb1d0\"/><text x=\"451.5\" y=\"1191\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#000000\">Active Consumers</text><text data-operating-metric=\"active_consumers\" x=\"451.5\" y=\"1232\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" fill=\"#000000\">122M</text><text x=\"451.5\" y=\"1271\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"400\" fill=\"#000000\">+7% Y/Y</text><rect x=\"650\" y=\"1145\" width=\"249\" height=\"159\" rx=\"31\" fill=\"#fbb1d0\"/><text x=\"774.5\" y=\"1191\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#000000\">Merchants</text><text data-operating-metric=\"merchants\" x=\"774.5\" y=\"1232\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" fill=\"#000000\">1,350K</text><text x=\"774.5\" y=\"1271\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"400\" fill=\"#000000\">+59% Y/Y</text><text x=\"123\" y=\"1350\" text-anchor=\"start\" font-size=\"28\" font-weight=\"400\" fill=\"#777777\">GMV = Gross Merchandise Value</text><text x=\"2097\" y=\"1331\" text-anchor=\"start\" font-size=\"28\" font-weight=\"400\" fill=\"#777777\">Adjusted for the sale of</text><text x=\"2097\" y=\"1370\" text-anchor=\"start\" font-size=\"28\" font-weight=\"400\" fill=\"#777777\">Klarna Checkout (KCO)</text></g>",
  "rasterAnnotations": [
    {
      "src": "data/assets/raster-annotations/klarna/company-logo-klarna-q3-fy26.png",
      "x": 584,
      "y": 242,
      "width": 560,
      "height": 241,
      "clearance": true
    }
  ],
  "operatingMetrics": [
    {
      "id": "gmv",
      "value": "36.1",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$36.1B"
    },
    {
      "id": "active_consumers",
      "value": "122000000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "122M"
    },
    {
      "id": "merchants",
      "value": "1350000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "1,350K"
    }
  ],
  "i18n": {
    "preservedAnnotationText": [
      "Klarna Checkout (KCO)"
    ],
    "zh": {
      "name": "Klarna · 2026 财年第三季度",
      "meta": {
        "title": "Klarna 2026 财年第三季度利润表",
        "period": "2026 财年第三季度"
      },
      "nodes": {
        "transaction_revenue": {
          "label": "交易收入",
          "notes": [
            "同比 +8%"
          ]
        },
        "interest_revenue": {
          "label": "利息收入",
          "notes": [
            "同比 +1%"
          ]
        },
        "consumer_revenue": {
          "label": "消费者收入",
          "notes": [
            "新增"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +12%"
          ]
        },
        "gross_profit": {
          "label": "交易利润额",
          "notes": [
            "同比 +32%"
          ]
        },
        "processing_servicing": {
          "label": "处理及服务成本",
          "notes": []
        },
        "credit_losses": {
          "label": "信用损失拨备",
          "notes": []
        },
        "funding_costs": {
          "label": "融资成本",
          "notes": []
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "operating_loss": {
          "label": "营业亏损",
          "notes": [
            "同比 (3%)",
            "同比 +2 个百分点"
          ]
        },
        "technology_product": {
          "label": "技术与产品开发",
          "notes": []
        },
        "sales_marketing": {
          "label": "销售与市场营销",
          "notes": []
        },
        "ga": {
          "label": "一般及行政费用",
          "notes": []
        },
        "customer_service": {
          "label": "客户服务与运营",
          "notes": []
        },
        "other_opex": {
          "label": "其他",
          "notes": []
        }
      },
      "layout": {
        "labels": {
          "transaction_revenue": {
            "blocks": [
              {
                "x": 216,
                "top": 499,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "交易",
                    "size": 39,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "收入",
                    "size": 39,
                    "weight": 800,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 409,
                "top": 339,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  },
                  {
                    "text": "同比 +8%",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "interest_revenue": {
            "blocks": [
              {
                "x": 214,
                "top": 826,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "利息收入",
                    "size": 39,
                    "weight": 800,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 409,
                "top": 704,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  },
                  {
                    "text": "同比 +1%",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "consumer_revenue": {
            "blocks": [
              {
                "x": 210,
                "top": 1001,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "消费者",
                    "size": 39,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "收入",
                    "size": 39,
                    "weight": 800,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 409,
                "top": 941,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  },
                  {
                    "text": "新增",
                    "size": 27,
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
                "x": 876,
                "top": 493,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "收入",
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
                    "text": "同比 +12%",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "gross_profit": {
            "blocks": [
              {
                "x": 1344,
                "top": 327,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "交易",
                    "size": 39,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "利润额",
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
                    "text": "同比 +32%",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "processing_servicing": {
            "blocks": [
              {
                "x": 1509,
                "top": 993,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "处理及服务",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "成本",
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
          "credit_losses": {
            "blocks": [
              {
                "x": 1508,
                "top": 1135,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "信用损失",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "拨备",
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
          "funding_costs": {
            "blocks": [
              {
                "x": 1508,
                "top": 1271,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "融资成本",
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
          "operating_expenses": {
            "blocks": [
              {
                "x": 1810,
                "top": 461,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "营业",
                    "size": 39,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "费用",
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
          "operating_loss": {
            "blocks": [
              {
                "x": 1701,
                "top": 836,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "营业亏损",
                    "size": 39,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "同比 (3%)",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  },
                  {
                    "text": "同比 +2 个百分点",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "technology_product": {
            "blocks": [
              {
                "x": 2492,
                "top": 302,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "技术与产品",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "开发",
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
          "sales_marketing": {
            "blocks": [
              {
                "x": 2492,
                "top": 517,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "销售与",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "市场营销",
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
          "ga": {
            "blocks": [
              {
                "x": 2483,
                "top": 740,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "一般及",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "行政费用",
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
          "customer_service": {
            "blocks": [
              {
                "x": 2483,
                "top": 964,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "客户服务",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "与运营",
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
          "other_opex": {
            "blocks": [
              {
                "x": 2483,
                "top": 1188,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "其他",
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
          }
        }
      },
      "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\"><rect x=\"62\" y=\"1145\" width=\"190\" height=\"159\" rx=\"31\" fill=\"#fbb1d0\"/><text x=\"157.0\" y=\"1191\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#000000\">GMV</text><text data-operating-metric=\"gmv\" x=\"157.0\" y=\"1232\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" fill=\"#000000\">$36.1B</text><text x=\"157.0\" y=\"1271\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"400\" fill=\"#000000\">可比口径同比 +11%</text><rect x=\"262\" y=\"1145\" width=\"379\" height=\"159\" rx=\"31\" fill=\"#fbb1d0\"/><text x=\"451.5\" y=\"1191\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#000000\">活跃消费者</text><text data-operating-metric=\"active_consumers\" x=\"451.5\" y=\"1232\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" fill=\"#000000\">122M</text><text x=\"451.5\" y=\"1271\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"400\" fill=\"#000000\">同比 +7%</text><rect x=\"650\" y=\"1145\" width=\"249\" height=\"159\" rx=\"31\" fill=\"#fbb1d0\"/><text x=\"774.5\" y=\"1191\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#000000\">商户</text><text data-operating-metric=\"merchants\" x=\"774.5\" y=\"1232\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" fill=\"#000000\">1,350K</text><text x=\"774.5\" y=\"1271\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"400\" fill=\"#000000\">同比 +59%</text><text x=\"123\" y=\"1350\" text-anchor=\"start\" font-size=\"28\" font-weight=\"400\" fill=\"#777777\">GMV = 商品交易总额</text><text x=\"2097\" y=\"1331\" text-anchor=\"start\" font-size=\"28\" font-weight=\"400\" fill=\"#777777\">已按出售事项调整</text><text x=\"2097\" y=\"1370\" text-anchor=\"start\" font-size=\"28\" font-weight=\"400\" fill=\"#777777\">Klarna Checkout (KCO)</text></g>"
    }
  }
};
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
