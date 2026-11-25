(function () {
  window.DATASETS = window.DATASETS || [];
  const d = {
  "key": "tencent-q3-fy26",
  "name": "Tencent · Q3 FY26",
  "company": "Tencent",
  "meta": {
    "company": "Tencent",
    "title": "Tencent Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Ending Sep. 2026",
    "currency": "",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/tencent-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 190,
    "titleSize": 126,
    "titleWeight": 800,
    "titleTextLength": 2230,
    "periodX": -1000,
    "periodY": -1000,
    "periodNoteY": -950,
    "hidePeriodStamp": true
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "allowRasterAnnotations": true,
    "titleColor": "#124f78",
    "subtitleColor": "#535353",
    "noteColor": "#535353",
    "palette": {
      "source": {
        "node": "#0c57a8",
        "label": "#0c57a8"
      },
      "hub": {
        "node": "#0c57a8",
        "label": "#0c57a8"
      },
      "profit": {
        "node": "#279321",
        "label": "#078a43"
      },
      "cost": {
        "node": "#be0005",
        "label": "#8b1000"
      }
    },
    "linkTint": {
      "source": "#0c57a8",
      "hub": null,
      "profit": "#92c68b",
      "cost": "#de8578"
    },
    "linkOpacity": 1,
    "type": {
      "name": 40,
      "value": 38,
      "note": 27,
      "lineGap": 8
    },
    "interfaceAudit": {
      "mode": "error"
    },
    "nodeWidth": 70
  },
  "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\"><text x=\"80\" y=\"285\" font-size=\"40\" font-weight=\"800\" fill=\"#016db7\">in RMB</text></g>",
  "rasterAnnotations": [
    {
      "key": "company-wordmark",
      "href": "data/assets/raster-annotations/tencent/company-wordmark.png",
      "x": 712,
      "y": 278,
      "width": 531,
      "height": 104
    },
    {
      "key": "business-gaming-cluster",
      "href": "data/assets/raster-annotations/tencent/business-gaming-cluster.png",
      "x": 42,
      "y": 444,
      "width": 214,
      "height": 119
    },
    {
      "key": "business-social-networks-cluster",
      "href": "data/assets/raster-annotations/tencent/business-social-networks-cluster.png",
      "x": 74,
      "y": 652,
      "width": 130,
      "height": 128
    },
    {
      "key": "business-marketing-services-cluster",
      "href": "data/assets/raster-annotations/tencent/business-marketing-services-cluster.png",
      "x": 80,
      "y": 833,
      "width": 126,
      "height": 119
    },
    {
      "key": "business-fintech-business-services-cluster",
      "href": "data/assets/raster-annotations/tencent/business-fintech-business-services-cluster.png",
      "x": 87,
      "y": 1048,
      "width": 121,
      "height": 118
    }
  ],
  "layout": {
    "scale": 1.89,
    "nodes": {
      "gaming": {
        "x": 505,
        "y": 433.5,
        "width": 70,
        "height": 125.5
      },
      "social_networks": {
        "x": 505,
        "y": 679.5,
        "width": 70,
        "height": 60.5
      },
      "marketing_services": {
        "x": 505,
        "y": 860.5,
        "width": 70,
        "height": 81.0
      },
      "fintech_business_services": {
        "x": 505,
        "y": 1062,
        "width": 70,
        "height": 121
      },
      "others": {
        "x": 505,
        "y": 1303,
        "width": 70,
        "height": 4
      },
      "revenue": {
        "x": 955,
        "y": 685.5,
        "width": 70,
        "height": 392.5
      },
      "gross_profit": {
        "x": 1406,
        "y": 577.5,
        "width": 70,
        "height": 220.0
      },
      "cost_of_revenue": {
        "x": 1406,
        "y": 984,
        "width": 70,
        "height": 173
      },
      "operating_profit": {
        "x": 1856,
        "y": 467.5,
        "width": 70,
        "height": 112.0
      },
      "operating_expenses": {
        "x": 1856,
        "y": 750.5,
        "width": 70,
        "height": 107.5
      },
      "investments": {
        "x": 2191,
        "y": 490.5,
        "width": 70,
        "height": 28.5
      },
      "net_profit": {
        "x": 2306,
        "y": 353,
        "width": 70,
        "height": 124
      },
      "tax": {
        "x": 2306,
        "y": 654.5,
        "width": 70,
        "height": 18.0
      },
      "rnd": {
        "x": 2306,
        "y": 799,
        "width": 70,
        "height": 62
      },
      "sm": {
        "x": 2306,
        "y": 1029.5,
        "width": 70,
        "height": 23.0
      },
      "ga": {
        "x": 2306,
        "y": 1228,
        "width": 70,
        "height": 23
      }
    },
    "labels": {
      "gaming": {
        "blocks": [
          {
            "x": 540,
            "top": 330,
            "anchor": "middle",
            "lineGap": 9.11572265625,
            "lines": [
              {
                "text": "$value",
                "size": 37.76513671875,
                "weight": 400
              },
              {
                "text": "+5% Y/Y",
                "size": 26.044921875,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 485,
            "top": 473,
            "anchor": "end",
            "lineGap": 10.41796875,
            "lines": [
              {
                "text": "Gaming",
                "size": 39.0673828125,
                "weight": 800
              }
            ]
          }
        ]
      },
      "social_networks": {
        "blocks": [
          {
            "x": 540,
            "top": 582,
            "anchor": "middle",
            "lineGap": 9.11572265625,
            "lines": [
              {
                "text": "$value",
                "size": 37.76513671875,
                "weight": 400
              },
              {
                "text": "(2%) Y/Y",
                "size": 26.044921875,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 485,
            "top": 660,
            "anchor": "end",
            "lineGap": 10.41796875,
            "lines": [
              {
                "text": "Social",
                "size": 39.0673828125,
                "weight": 800
              },
              {
                "text": "Networks",
                "size": 39.0673828125,
                "weight": 800
              }
            ]
          }
        ]
      },
      "marketing_services": {
        "blocks": [
          {
            "x": 540,
            "top": 760,
            "anchor": "middle",
            "lineGap": 9.11572265625,
            "lines": [
              {
                "text": "$value",
                "size": 37.76513671875,
                "weight": 400
              },
              {
                "text": "+19% Y/Y",
                "size": 26.044921875,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 485,
            "top": 849,
            "anchor": "end",
            "lineGap": 10.41796875,
            "lines": [
              {
                "text": "Marketing",
                "size": 39.0673828125,
                "weight": 800
              },
              {
                "text": "Services",
                "size": 39.0673828125,
                "weight": 800
              }
            ]
          }
        ]
      },
      "fintech_business_services": {
        "blocks": [
          {
            "x": 540,
            "top": 962,
            "anchor": "middle",
            "lineGap": 9.11572265625,
            "lines": [
              {
                "text": "$value",
                "size": 37.76513671875,
                "weight": 400
              },
              {
                "text": "+9% Y/Y",
                "size": 26.044921875,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 485,
            "top": 1051,
            "anchor": "end",
            "lineGap": 10.41796875,
            "lines": [
              {
                "text": "FinTech &",
                "size": 37.76513671875,
                "weight": 800
              },
              {
                "text": "Business",
                "size": 37.76513671875,
                "weight": 800
              },
              {
                "text": "Services",
                "size": 37.76513671875,
                "weight": 800
              }
            ]
          }
        ]
      },
      "others": {
        "blocks": [
          {
            "x": 540,
            "top": 1201,
            "anchor": "middle",
            "lineGap": 9.11572265625,
            "lines": [
              {
                "text": "$value",
                "size": 37.76513671875,
                "weight": 400
              },
              {
                "text": "(12%) Y/Y",
                "size": 26.044921875,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 485,
            "top": 1281,
            "anchor": "end",
            "lineGap": 10.41796875,
            "lines": [
              {
                "text": "Others",
                "size": 39.0673828125,
                "weight": 800
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 992,
            "top": 531,
            "anchor": "middle",
            "lineGap": 9.11572265625,
            "lines": [
              {
                "text": "Revenue",
                "size": 39.0673828125,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 37.76513671875,
                "weight": 400
              },
              {
                "text": "+7% Y/Y",
                "size": 26.044921875,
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
            "x": 1443,
            "top": 385,
            "anchor": "middle",
            "lineGap": 9.11572265625,
            "lines": [
              {
                "text": "Gross profit",
                "size": 37.76513671875,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 37.76513671875,
                "weight": 400
              },
              {
                "text": "56% margin",
                "size": 26.044921875,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(1pp) Y/Y",
                "size": 26.044921875,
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
            "x": 1893,
            "top": 276,
            "anchor": "middle",
            "lineGap": 9.11572265625,
            "lines": [
              {
                "text": "Operating profit",
                "size": 37.76513671875,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 37.76513671875,
                "weight": 400
              },
              {
                "text": "29% margin",
                "size": 26.044921875,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(4pp) Y/Y",
                "size": 26.044921875,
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
            "x": 2493,
            "top": 359,
            "anchor": "middle",
            "lineGap": 9.11572265625,
            "lines": [
              {
                "text": "Net profit",
                "size": 37.76513671875,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 37.76513671875,
                "weight": 400
              },
              {
                "text": "31% margin",
                "size": 26.044921875,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(2pp) Y/Y",
                "size": 26.044921875,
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
            "x": 1438,
            "top": 1167,
            "anchor": "middle",
            "lineGap": 9.11572265625,
            "lines": [
              {
                "text": "Cost of",
                "size": 36.462890625,
                "weight": 800
              },
              {
                "text": "revenue",
                "size": 36.462890625,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 37.76513671875,
                "weight": 400
              }
            ]
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1889,
            "top": 868,
            "anchor": "middle",
            "lineGap": 9.11572265625,
            "lines": [
              {
                "text": "Operating",
                "size": 36.462890625,
                "weight": 800
              },
              {
                "text": "expenses",
                "size": 36.462890625,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 37.76513671875,
                "weight": 400
              }
            ]
          }
        ]
      },
      "investments": {
        "blocks": [
          {
            "x": 2226,
            "top": 532,
            "anchor": "middle",
            "lineGap": 9.11572265625,
            "lines": [
              {
                "text": "Investments",
                "size": 29.95166015625,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 29.95166015625,
                "weight": 400
              }
            ]
          }
        ]
      },
      "tax": {
        "blocks": [
          {
            "x": 2495,
            "top": 623,
            "anchor": "middle",
            "lineGap": 9.11572265625,
            "lines": [
              {
                "text": "Tax",
                "size": 31.25390625,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31.25390625,
                "weight": 400
              }
            ]
          }
        ]
      },
      "rnd": {
        "blocks": [
          {
            "x": 2502,
            "top": 770,
            "anchor": "middle",
            "lineGap": 9.11572265625,
            "lines": [
              {
                "text": "Research &",
                "size": 31.25390625,
                "weight": 800
              },
              {
                "text": "development",
                "size": 31.25390625,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31.25390625,
                "weight": 400
              },
              {
                "text": "16% of revenue",
                "size": 26.044921875,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+4pp Y/Y",
                "size": 26.044921875,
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
            "x": 2502,
            "top": 977,
            "anchor": "middle",
            "lineGap": 9.11572265625,
            "lines": [
              {
                "text": "Sales &",
                "size": 31.25390625,
                "weight": 800
              },
              {
                "text": "marketing",
                "size": 31.25390625,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31.25390625,
                "weight": 400
              },
              {
                "text": "6% of revenue",
                "size": 26.044921875,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(0pp) Y/Y",
                "size": 26.044921875,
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
            "x": 2502,
            "top": 1190,
            "anchor": "middle",
            "lineGap": 9.11572265625,
            "lines": [
              {
                "text": "General &",
                "size": 31.25390625,
                "weight": 800
              },
              {
                "text": "admin",
                "size": 31.25390625,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31.25390625,
                "weight": 400
              },
              {
                "text": "6% of revenue",
                "size": 26.044921875,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(0pp) Y/Y",
                "size": 26.044921875,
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
      "id": "gaming",
      "col": 0,
      "order": 0,
      "type": "source",
      "label": "Gaming",
      "value": 66.5,
      "notes": [
        "+5% Y/Y"
      ],
      "color": "#f8b62d",
      "labelColor": "#f8b62d",
      "linkTint": "#f4d799",
      "valueText": "66.5B"
    },
    {
      "id": "social_networks",
      "col": 0,
      "order": 1,
      "type": "source",
      "label": [
        "Social",
        "Networks"
      ],
      "value": 31.8,
      "notes": [
        "(2%) Y/Y"
      ],
      "color": "#0052d9",
      "labelColor": "#0052d9",
      "linkTint": "#85aae6",
      "valueText": "31.8B"
    },
    {
      "id": "marketing_services",
      "col": 0,
      "order": 2,
      "type": "source",
      "label": [
        "Marketing",
        "Services"
      ],
      "value": 43.0,
      "notes": [
        "+19% Y/Y"
      ],
      "color": "#80a813",
      "labelColor": "#80a813",
      "linkTint": "#bfd18e",
      "valueText": "43.0B"
    },
    {
      "id": "fintech_business_services",
      "col": 0,
      "order": 3,
      "type": "source",
      "label": [
        "FinTech &",
        "Business",
        "Services"
      ],
      "value": 63.7,
      "notes": [
        "+9% Y/Y"
      ],
      "color": "#f97a66",
      "labelColor": "#f97a66",
      "linkTint": "#f4bcb3",
      "valueText": "63.7B"
    },
    {
      "id": "others",
      "col": 0,
      "order": 4,
      "type": "source",
      "label": "Others",
      "value": 2.3,
      "notes": [
        "(12%) Y/Y"
      ],
      "color": "#535353",
      "labelColor": "#535353",
      "linkTint": "#b9b9b9",
      "valueText": "2.3B"
    },
    {
      "id": "revenue",
      "col": 1,
      "order": 0,
      "type": "hub",
      "label": "Revenue",
      "value": 207.3,
      "notes": [
        "+7% Y/Y"
      ],
      "color": "#016db7",
      "labelColor": "#016db7",
      "valueText": "207.3B"
    },
    {
      "id": "gross_profit",
      "col": 2,
      "order": 0,
      "type": "profit",
      "label": "Gross profit",
      "value": 115.9,
      "notes": [
        "56% margin",
        "(1pp) Y/Y"
      ],
      "color": "#2ca02c",
      "labelColor": "#009657",
      "linkTint": "#99cd99",
      "valueText": "115.9B"
    },
    {
      "id": "cost_of_revenue",
      "col": 2,
      "order": 1,
      "type": "cost",
      "label": [
        "Cost of",
        "revenue"
      ],
      "value": 91.4,
      "color": "#cc0000",
      "labelColor": "#9b1700",
      "linkTint": "#e08585",
      "valueText": "(91.4B)",
      "notes": []
    },
    {
      "id": "operating_profit",
      "col": 3,
      "order": 1,
      "type": "profit",
      "label": "Operating profit",
      "value": 59.1,
      "notes": [
        "29% margin",
        "(4pp) Y/Y"
      ],
      "color": "#2ca02c",
      "labelColor": "#009657",
      "linkTint": "#99cd99",
      "valueText": "59.1B"
    },
    {
      "id": "operating_expenses",
      "col": 3,
      "order": 2,
      "type": "cost",
      "label": [
        "Operating",
        "expenses"
      ],
      "value": 56.7,
      "color": "#cc0000",
      "labelColor": "#9b1700",
      "linkTint": "#e08585",
      "valueText": "(56.7B)",
      "notes": []
    },
    {
      "id": "investments",
      "col": 4,
      "order": 0,
      "type": "profit",
      "label": "Investments",
      "value": 15.0,
      "color": "#2ca02c",
      "labelColor": "#009657",
      "linkTint": "#99cd99",
      "valueText": "15.0B",
      "notes": []
    },
    {
      "id": "net_profit",
      "col": 5,
      "order": 0,
      "type": "profit",
      "label": "Net profit",
      "value": 65.1,
      "notes": [
        "31% margin",
        "(2pp) Y/Y"
      ],
      "color": "#2ca02c",
      "labelColor": "#009657",
      "linkTint": "#99cd99",
      "valueText": "65.1B"
    },
    {
      "id": "tax",
      "col": 5,
      "order": 1,
      "type": "cost",
      "label": "Tax",
      "value": 9.1,
      "color": "#cc0000",
      "labelColor": "#9b1700",
      "linkTint": "#e08585",
      "valueText": "(9.1B)",
      "notes": []
    },
    {
      "id": "rnd",
      "col": 5,
      "order": 2,
      "type": "cost",
      "label": [
        "Research &",
        "development"
      ],
      "value": 32.4,
      "notes": [
        "16% of revenue",
        "+4pp Y/Y"
      ],
      "color": "#cc0000",
      "labelColor": "#9b1700",
      "linkTint": "#e08585",
      "valueText": "(32.4B)"
    },
    {
      "id": "sm",
      "col": 5,
      "order": 3,
      "type": "cost",
      "label": [
        "Sales &",
        "marketing"
      ],
      "value": 12.1,
      "notes": [
        "6% of revenue",
        "(0pp) Y/Y"
      ],
      "color": "#cc0000",
      "labelColor": "#9b1700",
      "linkTint": "#e08585",
      "valueText": "(12.1B)"
    },
    {
      "id": "ga",
      "col": 5,
      "order": 4,
      "type": "cost",
      "label": [
        "General &",
        "admin"
      ],
      "value": 11.7,
      "notes": [
        "6% of revenue",
        "(0pp) Y/Y"
      ],
      "color": "#cc0000",
      "labelColor": "#9b1700",
      "linkTint": "#e08585",
      "valueText": "(11.7B)"
    }
  ],
  "links": [
    {
      "source": "gaming",
      "target": "revenue",
      "value": 66.5,
      "sourceWidth": 125.5,
      "targetWidth": 125.5,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "social_networks",
      "target": "revenue",
      "value": 31.8,
      "sourceWidth": 60.5,
      "targetWidth": 60.5,
      "sourceOrder": 0,
      "targetOrder": 1
    },
    {
      "source": "marketing_services",
      "target": "revenue",
      "value": 43.0,
      "sourceWidth": 81.0,
      "targetWidth": 81,
      "sourceOrder": 0,
      "targetOrder": 2
    },
    {
      "source": "fintech_business_services",
      "target": "revenue",
      "value": 63.7,
      "sourceWidth": 121,
      "targetWidth": 121.5,
      "sourceOrder": 0,
      "targetOrder": 3
    },
    {
      "source": "others",
      "target": "revenue",
      "value": 2.3,
      "sourceWidth": 4,
      "targetWidth": 4,
      "sourceOrder": 0,
      "targetOrder": 4,
      "linkTint": "#b3b3b3"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 115.9,
      "sourceWidth": 219,
      "targetWidth": 220,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 91.4,
      "sourceWidth": 173.5,
      "targetWidth": 173,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 59.1,
      "sourceWidth": 112,
      "targetWidth": 112,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 56.7,
      "sourceWidth": 108,
      "targetWidth": 107.5,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 50,
      "sourceWidth": 95,
      "targetWidth": 95,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 9.1,
      "sourceWidth": 17,
      "targetWidth": 18,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "investments",
      "target": "net_profit",
      "value": 15.0,
      "sourceWidth": 28.5,
      "targetWidth": 29,
      "sourceOrder": 0,
      "targetOrder": 1
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 32.4,
      "sourceWidth": 62,
      "targetWidth": 62,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 12.1,
      "sourceWidth": 23,
      "targetWidth": 23,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 11.7,
      "sourceWidth": 22.5,
      "targetWidth": 23,
      "sourceOrder": 2,
      "targetOrder": 0
    }
  ],
  "i18n": {
    "zh": {
      "name": "Tencent · 2026 财年第三季度",
      "meta": {
        "title": "Tencent 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月"
      },
      "nodes": {
        "gaming": {
          "label": "游戏",
          "notes": [
            "同比 +5%"
          ]
        },
        "social_networks": {
          "label": "社交网络",
          "notes": [
            "同比 (2%)"
          ]
        },
        "marketing_services": {
          "label": "营销服务",
          "notes": [
            "同比 +19%"
          ]
        },
        "fintech_business_services": {
          "label": "金融科技与企业服务",
          "notes": [
            "同比 +9%"
          ]
        },
        "others": {
          "label": "其他",
          "notes": [
            "同比 (12%)"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +7%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 56%",
            "同比 (1 个百分点)"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本",
          "notes": []
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 29%",
            "同比 (4 个百分点)"
          ]
        },
        "operating_expenses": {
          "label": "运营费用",
          "notes": []
        },
        "investments": {
          "label": "投资收益",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 31%",
            "同比 (2 个百分点)"
          ]
        },
        "tax": {
          "label": "税费",
          "notes": []
        },
        "rnd": {
          "label": "研发",
          "notes": [
            "占收入 16%",
            "同比 +4 个百分点"
          ]
        },
        "sm": {
          "label": "销售与市场",
          "notes": [
            "占收入 6%",
            "同比 (0 个百分点)"
          ]
        },
        "ga": {
          "label": "管理费用",
          "notes": [
            "占收入 6%",
            "同比 (0 个百分点)"
          ]
        }
      },
      "nonNodeMetrics": {
        "operating_other_net_loss": {
          "label": "营业内其他净损失（财报）",
          "notes": [
            "见腾讯 2026 年第三季度业绩公告第 5 页。该损失包含在原图的运营费用总额中，原图未画出独立分支。"
          ]
        }
      },
      "layout": {
        "labels": {
          "fintech_business_services": {
            "blocks": [
              {
                "x": 540,
                "top": 962,
                "anchor": "middle",
                "lineGap": 9.11572265625,
                "lines": [
                  {
                    "text": "$value",
                    "size": 37.76513671875,
                    "weight": 400
                  },
                  {
                    "text": "同比 +9%",
                    "size": 26.044921875,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 485,
                "top": 1051,
                "anchor": "end",
                "lineGap": 10.41796875,
                "lines": [
                  {
                    "text": "金融科技",
                    "size": 37.76513671875,
                    "weight": 800
                  },
                  {
                    "text": "与企业",
                    "size": 37.76513671875,
                    "weight": 800
                  },
                  {
                    "text": "服务",
                    "size": 37.76513671875,
                    "weight": 800
                  }
                ]
              }
            ]
          }
        }
      }
    }
  },
  "nonNodeMetrics": [
    {
      "id": "operating_other_net_loss",
      "label": "Other net operating loss (filing)",
      "value": 0.543,
      "notes": [
        "Tencent Q3 2026 results, p. 5. Included in the source operating expense bridge and omitted from its branch labels. https://www.tencent.com/wp-content/uploads/2026/11/E700_3Qresults.pdf"
      ],
      "representation": "data-only",
      "type": "cost",
      "valueText": "(0.543B)"
    }
  ]
};
  window.DATASETS.push(d);
})();
