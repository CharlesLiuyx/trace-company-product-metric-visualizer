(function () {
  const d = {
  "key": "rbi-q3-fy26",
  "name": "RBI · Q3 FY26",
  "company": "Restaurant Brands International",
  "meta": {
    "company": "Restaurant Brands International",
    "title": "RBI Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "",
    "hidePeriodStamp": true,
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/rbi-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1335,
    "titleY": 198,
    "titleSize": 118,
    "titleWeight": 800,
    "titleTextLength": 1925
  },
  "render": {
    "background": "#f0f0f0",
    "titleColor": "#155077",
    "noteColor": "#777777",
    "allowRasterAnnotations": true,
    "nodeRadius": 0,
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
    "linkOpacity": 1,
    "interfaceAudit": {
      "mode": "error"
    }
  },
  "rasterAnnotations": [
    {
      "key": "rbi-logo",
      "href": "data/assets/raster-annotations/rbi/rbi-logo.png",
      "x": 710,
      "y": 224,
      "width": 224,
      "height": 251
    },
    {
      "key": "tim-hortons-logo",
      "href": "data/assets/raster-annotations/rbi/tim-hortons-logo.png",
      "x": 130,
      "y": 397,
      "width": 201,
      "height": 116
    },
    {
      "key": "burger-king-logo",
      "href": "data/assets/raster-annotations/rbi/burger-king-logo.png",
      "x": 145,
      "y": 540,
      "width": 178,
      "height": 191
    },
    {
      "key": "popeyes-logo",
      "href": "data/assets/raster-annotations/rbi/popeyes-logo.png",
      "x": 133,
      "y": 757,
      "width": 202,
      "height": 163
    },
    {
      "key": "firehouse-subs-logo",
      "href": "data/assets/raster-annotations/rbi/firehouse-subs-logo.png",
      "x": 90,
      "y": 965,
      "width": 279,
      "height": 90
    }
  ],
  "nodes": [
    {
      "id": "tim_hortons",
      "label": "Tim Hortons",
      "value": 1.136,
      "notes": [
        "+1% Y/Y"
      ],
      "type": "source",
      "col": 0,
      "order": 0,
      "color": "#d6001c",
      "labelColor": "#d6001c"
    },
    {
      "id": "burger_king",
      "label": "Burger King",
      "value": 0.396,
      "notes": [
        "+2% Y/Y"
      ],
      "type": "source",
      "col": 0,
      "order": 1,
      "color": "#5e2751",
      "labelColor": "#5e2751"
    },
    {
      "id": "popeyes",
      "label": "Popeyes",
      "value": 0.204,
      "notes": [
        "+1% Y/Y"
      ],
      "type": "source",
      "col": 0,
      "order": 2,
      "color": "#ff7c00",
      "labelColor": "#ff7c00"
    },
    {
      "id": "firehouse_subs",
      "label": "Firehouse Subs",
      "value": 0.065,
      "notes": [
        "+8% Y/Y"
      ],
      "type": "source",
      "col": 0,
      "order": 3,
      "color": "#ffa300",
      "labelColor": "#ffa300"
    },
    {
      "id": "international",
      "label": "International",
      "value": 0.289,
      "notes": [
        "+8% Y/Y"
      ],
      "type": "source",
      "col": 0,
      "order": 4,
      "color": "#000000",
      "labelColor": "#000000"
    },
    {
      "id": "restaurant_holdings",
      "label": "Restaurant Holdings",
      "value": 0.487,
      "notes": [
        "+6% Y/Y"
      ],
      "type": "source",
      "col": 0,
      "order": 5,
      "color": "#000000",
      "labelColor": "#000000"
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 2.525,
      "notes": [
        "+3% Y/Y"
      ],
      "type": "hub",
      "col": 1,
      "order": 6,
      "color": "#000000",
      "labelColor": "#000000"
    },
    {
      "id": "supply_chain_sales",
      "label": "Supply chain sales",
      "value": 0.78,
      "notes": [
        "+8% Y/Y"
      ],
      "type": "hub",
      "col": 2,
      "order": 7,
      "color": "#000000",
      "labelColor": "#000000"
    },
    {
      "id": "company_restaurant",
      "label": "Company restaurant",
      "value": 0.608,
      "notes": [
        "+3% Y/Y"
      ],
      "type": "hub",
      "col": 2,
      "order": 8,
      "color": "#000000",
      "labelColor": "#000000"
    },
    {
      "id": "franchise_property_rev",
      "label": "Franchise & property",
      "value": 0.814,
      "notes": [
        "+4% Y/Y"
      ],
      "type": "hub",
      "col": 2,
      "order": 9,
      "color": "#000000",
      "labelColor": "#000000"
    },
    {
      "id": "advertising",
      "label": "Advertising revenue",
      "value": 0.323,
      "notes": [
        "+1% Y/Y"
      ],
      "type": "hub",
      "col": 2,
      "order": 10,
      "color": "#000000",
      "labelColor": "#000000"
    },
    {
      "id": "reported_revenue",
      "label": "Revenue",
      "value": 2.525,
      "notes": [
        "+3% Y/Y"
      ],
      "type": "hub",
      "col": 3,
      "order": 11,
      "color": "#000000",
      "labelColor": "#000000"
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 0.696,
      "notes": [
        "28% margin",
        "+0pp Y/Y"
      ],
      "type": "profit",
      "col": 4,
      "order": 12,
      "color": "#2ca02c",
      "labelColor": "#008f51"
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 1.829,
      "notes": [],
      "type": "cost",
      "col": 4,
      "order": 13,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 0.704,
      "notes": [
        "28% margin",
        "+10pp Y/Y"
      ],
      "type": "profit",
      "col": 5,
      "order": 14,
      "color": "#2ca02c",
      "labelColor": "#008f51"
    },
    {
      "id": "other_nonoperating",
      "label": "Other",
      "value": 0.1,
      "notes": [],
      "type": "profit",
      "col": 4,
      "order": 15,
      "color": "#2ca02c",
      "labelColor": "#008f51"
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 0.1,
      "notes": [],
      "type": "cost",
      "col": 5,
      "order": 16,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "supply_chain_costs",
      "label": "Supply chain costs",
      "value": 0.618,
      "notes": [],
      "type": "cost",
      "col": 5,
      "order": 17,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "company_restaurants",
      "label": "Company restaurants",
      "value": 0.509,
      "notes": [],
      "type": "cost",
      "col": 5,
      "order": 18,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "franchise_expenses",
      "label": "Franchise expenses",
      "value": 0.505,
      "notes": [],
      "type": "cost",
      "col": 5,
      "order": 19,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 0.183,
      "notes": [],
      "type": "cost",
      "col": 5,
      "order": 20,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "other",
      "label": "Other",
      "value": 0.014,
      "valueText": "($14M)",
      "notes": [],
      "type": "cost",
      "col": 5,
      "order": 21,
      "color": "#cc0000",
      "labelColor": "#941100"
    }
  ],
  "links": [
    {
      "source": "tim_hortons",
      "target": "revenue",
      "value": 1.136,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 144,
      "targetWidth": 144,
      "y0": 435,
      "y1": 709,
      "linkTint": {
        "left": "#e48592",
        "right": "#e48592"
      }
    },
    {
      "source": "burger_king",
      "target": "revenue",
      "value": 0.396,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 50,
      "targetWidth": 51,
      "y0": 666,
      "y1": 806.5,
      "linkTint": {
        "left": "#af97a9",
        "right": "#af97a9"
      }
    },
    {
      "source": "popeyes",
      "target": "revenue",
      "value": 0.204,
      "sourceOrder": 0,
      "targetOrder": 2,
      "sourceWidth": 27,
      "targetWidth": 25,
      "y0": 837.5,
      "y1": 844.5,
      "linkTint": {
        "left": "#f7bc85",
        "right": "#f7bc85"
      }
    },
    {
      "source": "firehouse_subs",
      "target": "revenue",
      "value": 0.065,
      "sourceOrder": 0,
      "targetOrder": 3,
      "sourceWidth": 8,
      "targetWidth": 9,
      "y0": 988,
      "y1": 861.5,
      "linkTint": {
        "left": "#f7ce85",
        "right": "#f7ce85"
      }
    },
    {
      "source": "international",
      "target": "revenue",
      "value": 0.289,
      "sourceOrder": 0,
      "targetOrder": 4,
      "sourceWidth": 37,
      "targetWidth": 36,
      "y0": 1144.5,
      "y1": 884,
      "linkTint": {
        "left": "#858585",
        "right": "#858585"
      }
    },
    {
      "source": "restaurant_holdings",
      "target": "revenue",
      "value": 0.487,
      "sourceOrder": 0,
      "targetOrder": 5,
      "sourceWidth": 55,
      "targetWidth": 55,
      "y0": 1323.5,
      "y1": 929.5,
      "linkTint": {
        "left": "#858585",
        "right": "#858585"
      }
    },
    {
      "source": "revenue",
      "target": "supply_chain_sales",
      "value": 0.78,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 99,
      "targetWidth": 99,
      "y0": 686.5,
      "y1": 407.5,
      "linkTint": {
        "left": "#858585",
        "right": "#858585"
      }
    },
    {
      "source": "supply_chain_sales",
      "target": "reported_revenue",
      "value": 0.78,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 99,
      "targetWidth": 99,
      "y0": 407.5,
      "y1": 681.5,
      "linkTint": {
        "left": "#858585",
        "right": "#858585"
      }
    },
    {
      "source": "revenue",
      "target": "company_restaurant",
      "value": 0.608,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 77,
      "targetWidth": 78,
      "y0": 774.5,
      "y1": 706,
      "linkTint": {
        "left": "#858585",
        "right": "#858585"
      }
    },
    {
      "source": "company_restaurant",
      "target": "reported_revenue",
      "value": 0.608,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 78,
      "targetWidth": 77,
      "y0": 706,
      "y1": 769.5,
      "linkTint": {
        "left": "#858585",
        "right": "#858585"
      }
    },
    {
      "source": "revenue",
      "target": "franchise_property_rev",
      "value": 0.814,
      "sourceOrder": 2,
      "targetOrder": 0,
      "sourceWidth": 104,
      "targetWidth": 103,
      "y0": 865,
      "y1": 1025.5,
      "linkTint": {
        "left": "#858585",
        "right": "#858585"
      }
    },
    {
      "source": "franchise_property_rev",
      "target": "reported_revenue",
      "value": 0.814,
      "sourceOrder": 0,
      "targetOrder": 2,
      "sourceWidth": 103,
      "targetWidth": 104,
      "y0": 1025.5,
      "y1": 860,
      "linkTint": {
        "left": "#858585",
        "right": "#858585"
      }
    },
    {
      "source": "revenue",
      "target": "advertising",
      "value": 0.323,
      "sourceOrder": 3,
      "targetOrder": 0,
      "sourceWidth": 40,
      "targetWidth": 41,
      "y0": 937,
      "y1": 1308.5,
      "linkTint": {
        "left": "#858585",
        "right": "#858585"
      }
    },
    {
      "source": "advertising",
      "target": "reported_revenue",
      "value": 0.323,
      "sourceOrder": 0,
      "targetOrder": 3,
      "sourceWidth": 41,
      "targetWidth": 40,
      "y0": 1308.5,
      "y1": 932,
      "linkTint": {
        "left": "#858585",
        "right": "#858585"
      }
    },
    {
      "source": "reported_revenue",
      "target": "operating_profit",
      "value": 0.696,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 89,
      "targetWidth": 88,
      "y0": 678.5,
      "y1": 569,
      "linkTint": {
        "left": "#99cd99",
        "right": "#99cd99"
      }
    },
    {
      "source": "reported_revenue",
      "target": "operating_expenses",
      "value": 1.829,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 229,
      "targetWidth": 230,
      "y0": 837.5,
      "y1": 921,
      "linkTint": {
        "left": "#e08585",
        "right": "#e08585"
      }
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 0.596,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 72,
      "targetWidth": 72,
      "y0": 561,
      "y1": 457,
      "linkTint": {
        "left": "#99cd99",
        "right": "#99cd99"
      }
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 0.1,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 16,
      "targetWidth": 16,
      "y0": 605,
      "y1": 665,
      "linkTint": {
        "left": "#e08585",
        "right": "#e08585"
      }
    },
    {
      "source": "other_nonoperating",
      "target": "net_profit",
      "value": 0.1,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 18,
      "targetWidth": 18,
      "y0": 551,
      "y1": 502,
      "linkTint": {
        "left": "#99cd99",
        "right": "#99cd99"
      }
    },
    {
      "source": "operating_expenses",
      "target": "supply_chain_costs",
      "value": 0.618,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 78,
      "targetWidth": 79,
      "y0": 845,
      "y1": 824.5,
      "linkTint": {
        "left": "#e08585",
        "right": "#e08585"
      }
    },
    {
      "source": "operating_expenses",
      "target": "company_restaurants",
      "value": 0.509,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 64,
      "targetWidth": 64,
      "y0": 916,
      "y1": 977,
      "linkTint": {
        "left": "#e08585",
        "right": "#e08585"
      }
    },
    {
      "source": "operating_expenses",
      "target": "franchise_expenses",
      "value": 0.505,
      "sourceOrder": 2,
      "targetOrder": 0,
      "sourceWidth": 64,
      "targetWidth": 64,
      "y0": 980,
      "y1": 1125,
      "linkTint": {
        "left": "#e08585",
        "right": "#e08585"
      }
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 0.183,
      "sourceOrder": 3,
      "targetOrder": 0,
      "sourceWidth": 23.5,
      "targetWidth": 24,
      "y0": 1023.75,
      "y1": 1252,
      "linkTint": {
        "left": "#e08585",
        "right": "#e08585"
      }
    },
    {
      "source": "operating_expenses",
      "target": "other",
      "value": 0.014,
      "sourceOrder": 4,
      "targetOrder": 0,
      "sourceWidth": 2.5,
      "targetWidth": 2.5,
      "y0": 1036.75,
      "y1": 1357.75,
      "linkTint": {
        "left": "#e08585",
        "right": "#e08585"
      }
    }
  ],
  "nonNodeMetrics": [
    {
      "id": "cost_of_revenue",
      "value": 0,
      "representation": "data-only"
    },
    {
      "id": "gross_profit",
      "value": 2.525,
      "representation": "data-only"
    }
  ],
  "layout": {
    "scale": 126,
    "nodes": {
      "tim_hortons": {
        "x": 409,
        "y": 363,
        "width": 73,
        "height": 144
      },
      "burger_king": {
        "x": 409,
        "y": 641,
        "width": 73,
        "height": 50
      },
      "popeyes": {
        "x": 409,
        "y": 824,
        "width": 73,
        "height": 27
      },
      "firehouse_subs": {
        "x": 409,
        "y": 984,
        "width": 73,
        "height": 8
      },
      "international": {
        "x": 409,
        "y": 1126,
        "width": 73,
        "height": 37
      },
      "restaurant_holdings": {
        "x": 409,
        "y": 1296,
        "width": 73,
        "height": 55
      },
      "revenue": {
        "x": 782,
        "y": 637,
        "width": 73,
        "height": 320
      },
      "supply_chain_sales": {
        "x": 1156,
        "y": 358,
        "width": 73,
        "height": 99
      },
      "company_restaurant": {
        "x": 1156,
        "y": 667,
        "width": 73,
        "height": 78
      },
      "franchise_property_rev": {
        "x": 1156,
        "y": 974,
        "width": 73,
        "height": 103
      },
      "advertising": {
        "x": 1156,
        "y": 1288,
        "width": 73,
        "height": 41
      },
      "reported_revenue": {
        "x": 1530,
        "y": 632,
        "width": 73,
        "height": 320
      },
      "operating_profit": {
        "x": 1904,
        "y": 525,
        "width": 73,
        "height": 88
      },
      "operating_expenses": {
        "x": 1904,
        "y": 806,
        "width": 73,
        "height": 232
      },
      "net_profit": {
        "x": 2277,
        "y": 421,
        "width": 73,
        "height": 90
      },
      "other_nonoperating": {
        "x": 2169,
        "y": 542,
        "width": 73,
        "height": 18
      },
      "tax": {
        "x": 2277,
        "y": 657,
        "width": 73,
        "height": 16
      },
      "supply_chain_costs": {
        "x": 2277,
        "y": 785,
        "width": 73,
        "height": 79
      },
      "company_restaurants": {
        "x": 2277,
        "y": 945,
        "width": 73,
        "height": 64
      },
      "franchise_expenses": {
        "x": 2277,
        "y": 1093,
        "width": 73,
        "height": 64
      },
      "ga": {
        "x": 2277,
        "y": 1240,
        "width": 73,
        "height": 24
      },
      "other": {
        "x": 2277,
        "y": 1356.5,
        "width": 73,
        "height": 2.5
      }
    },
    "labels": {
      "tim_hortons": {
        "blocks": [
          {
            "x": 443,
            "top": 270,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#d6001c"
              }
            ]
          },
          {
            "x": 443,
            "top": 322,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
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
      "burger_king": {
        "blocks": [
          {
            "x": 445,
            "top": 547,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#5e2751"
              }
            ]
          },
          {
            "x": 445,
            "top": 600,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+2% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "popeyes": {
        "blocks": [
          {
            "x": 447,
            "top": 732,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#ff7c00"
              }
            ]
          },
          {
            "x": 447,
            "top": 783,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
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
      "firehouse_subs": {
        "blocks": [
          {
            "x": 445,
            "top": 896,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#ffa300"
              }
            ]
          },
          {
            "x": 445,
            "top": 945,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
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
      "international": {
        "blocks": [
          {
            "x": 234,
            "top": 1121,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "International",
                "size": 39,
                "weight": 700,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 445,
            "top": 1034,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 445,
            "top": 1086,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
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
      "restaurant_holdings": {
        "blocks": [
          {
            "x": 246,
            "top": 1242,
            "anchor": "middle",
            "semanticRole": "top-aligned-side-label",
            "lines": [
              {
                "text": "Restaurant",
                "size": 39,
                "weight": 700,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 246,
            "top": 1296,
            "anchor": "middle",
            "semanticRole": "top-aligned-side-label",
            "lines": [
              {
                "text": "Holdings",
                "size": 39,
                "weight": 700,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 445,
            "top": 1203,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 445,
            "top": 1254,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+6% Y/Y",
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
            "x": 818,
            "top": 491,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Revenue",
                "size": 39,
                "weight": 700,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 818,
            "top": 544,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 818,
            "top": 595,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+3% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "supply_chain_sales": {
        "blocks": [
          {
            "x": 1190,
            "top": 212,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Supply chain sales",
                "size": 39,
                "weight": 700,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 1190,
            "top": 266,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 1190,
            "top": 318,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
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
      "company_restaurant": {
        "blocks": [
          {
            "x": 1190,
            "top": 468,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Company",
                "size": 39,
                "weight": 700,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 1190,
            "top": 522,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "restaurant",
                "size": 39,
                "weight": 700,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 1190,
            "top": 574,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 1190,
            "top": 626,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+3% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "franchise_property_rev": {
        "blocks": [
          {
            "x": 1193,
            "top": 777,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Franchise",
                "size": 39,
                "weight": 700,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 1193,
            "top": 831,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "& property",
                "size": 39,
                "weight": 700,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 1193,
            "top": 884,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 1193,
            "top": 936,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+4% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "advertising": {
        "blocks": [
          {
            "x": 1193,
            "top": 1090,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Advertising",
                "size": 39,
                "weight": 700,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 1193,
            "top": 1142,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "revenue",
                "size": 39,
                "weight": 700,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 1193,
            "top": 1195,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 1193,
            "top": 1248,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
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
      "reported_revenue": {
        "blocks": [
          {
            "x": 1561,
            "top": 484,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Revenue",
                "size": 39,
                "weight": 700,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 1561,
            "top": 539,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#000000"
              }
            ]
          },
          {
            "x": 1561,
            "top": 590,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+3% Y/Y",
                "size": 27,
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
            "x": 1936,
            "top": 335,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Operating profit",
                "size": 39,
                "weight": 700,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 1936,
            "top": 389,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 1936,
            "top": 440,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "28% margin",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          },
          {
            "x": 1936,
            "top": 479,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+0pp Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1935,
            "top": 1055,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Operating",
                "size": 31,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1935,
            "top": 1100,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "expenses",
                "size": 31,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1935,
            "top": 1150,
            "anchor": "middle",
            "semanticRole": "amount",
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
      "net_profit": {
        "blocks": [
          {
            "x": 2476,
            "top": 402,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Net profit",
                "size": 39,
                "weight": 700,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 2476,
            "top": 457,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 2476,
            "top": 508,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "28% margin",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          },
          {
            "x": 2476,
            "top": 547,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+10pp Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "other_nonoperating": {
        "blocks": [
          {
            "x": 2206,
            "top": 570,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Other",
                "size": 31,
                "weight": 700,
                "color": "#008f51"
              }
            ]
          },
          {
            "x": 2206,
            "top": 612,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#008f51"
              }
            ]
          }
        ]
      },
      "tax": {
        "blocks": [
          {
            "x": 2473,
            "top": 629,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Tax",
                "size": 31,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2473,
            "top": 672,
            "anchor": "middle",
            "semanticRole": "amount",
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
      "supply_chain_costs": {
        "blocks": [
          {
            "x": 2481,
            "top": 783,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Supply chain",
                "size": 31,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2481,
            "top": 826,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "costs",
                "size": 31,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2481,
            "top": 867,
            "anchor": "middle",
            "semanticRole": "amount",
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
      "company_restaurants": {
        "blocks": [
          {
            "x": 2478,
            "top": 934,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Company",
                "size": 31,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2478,
            "top": 975,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "restaurants",
                "size": 31,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2478,
            "top": 1018,
            "anchor": "middle",
            "semanticRole": "amount",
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
      "franchise_expenses": {
        "blocks": [
          {
            "x": 2479,
            "top": 1085,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Franchise",
                "size": 31,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2479,
            "top": 1128,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "expenses",
                "size": 31,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2479,
            "top": 1169,
            "anchor": "middle",
            "semanticRole": "amount",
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
            "x": 2474,
            "top": 1215,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "G&A",
                "size": 31,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2474,
            "top": 1258,
            "anchor": "middle",
            "semanticRole": "amount",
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
      "other": {
        "blocks": [
          {
            "x": 2474,
            "top": 1311,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Other",
                "size": 31,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2474,
            "top": 1354,
            "anchor": "middle",
            "semanticRole": "amount",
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
      "name": "RBI · 2026 财年第三季度",
      "meta": {
        "title": "RBI 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "titleTextLength": 1530
      },
      "nodes": {
        "tim_hortons": {
          "label": "Tim Hortons",
          "notes": [
            "同比 +1%"
          ]
        },
        "burger_king": {
          "label": "汉堡王",
          "notes": [
            "同比 +2%"
          ]
        },
        "popeyes": {
          "label": "Popeyes",
          "notes": [
            "同比 +1%"
          ]
        },
        "firehouse_subs": {
          "label": "Firehouse Subs",
          "notes": [
            "同比 +8%"
          ]
        },
        "international": {
          "label": "国际业务",
          "notes": [
            "同比 +8%"
          ]
        },
        "restaurant_holdings": {
          "label": "餐厅控股",
          "notes": [
            "同比 +6%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +3%"
          ]
        },
        "supply_chain_sales": {
          "label": "供应链销售",
          "notes": [
            "同比 +8%"
          ]
        },
        "company_restaurant": {
          "label": "自营餐厅",
          "notes": [
            "同比 +3%"
          ]
        },
        "franchise_property_rev": {
          "label": "特许经营与物业",
          "notes": [
            "同比 +4%"
          ]
        },
        "advertising": {
          "label": "广告收入",
          "notes": [
            "同比 +1%"
          ]
        },
        "reported_revenue": {
          "label": "收入",
          "notes": [
            "同比 +3%"
          ]
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 28%",
            "同比 +0 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 28%",
            "同比 +10 个百分点"
          ]
        },
        "other_nonoperating": {
          "label": "其他",
          "notes": []
        },
        "tax": {
          "label": "税费",
          "notes": []
        },
        "supply_chain_costs": {
          "label": "供应链成本",
          "notes": []
        },
        "company_restaurants": {
          "label": "自营餐厅",
          "notes": []
        },
        "franchise_expenses": {
          "label": "特许经营费用",
          "notes": []
        },
        "ga": {
          "label": "管理费用",
          "notes": []
        },
        "other": {
          "label": "其他",
          "notes": []
        }
      },
      "layout": {
        "labels": {
          "tim_hortons": {
            "blocks": [
              {
                "x": 443,
                "top": 270,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#d6001c"
                  }
                ]
              },
              {
                "x": 443,
                "top": 322,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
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
          "burger_king": {
            "blocks": [
              {
                "x": 445,
                "top": 547,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#5e2751"
                  }
                ]
              },
              {
                "x": 445,
                "top": 600,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +2%",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "popeyes": {
            "blocks": [
              {
                "x": 447,
                "top": 732,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#ff7c00"
                  }
                ]
              },
              {
                "x": 447,
                "top": 783,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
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
          "firehouse_subs": {
            "blocks": [
              {
                "x": 445,
                "top": 896,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#ffa300"
                  }
                ]
              },
              {
                "x": 445,
                "top": 945,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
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
          "international": {
            "blocks": [
              {
                "x": 234,
                "top": 1121,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "国际业务",
                    "size": 39,
                    "weight": 700,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 445,
                "top": 1034,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 445,
                "top": 1086,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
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
          "restaurant_holdings": {
            "blocks": [
              {
                "x": 246,
                "top": 1242,
                "anchor": "middle",
                "semanticRole": "top-aligned-side-label",
                "lines": [
                  {
                    "text": "餐厅",
                    "size": 39,
                    "weight": 700,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 246,
                "top": 1296,
                "anchor": "middle",
                "semanticRole": "top-aligned-side-label",
                "lines": [
                  {
                    "text": "控股",
                    "size": 39,
                    "weight": 700,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 445,
                "top": 1203,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 445,
                "top": 1254,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +6%",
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
                "x": 818,
                "top": 491,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "收入",
                    "size": 39,
                    "weight": 700,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 818,
                "top": 544,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 818,
                "top": 595,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +3%",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "supply_chain_sales": {
            "blocks": [
              {
                "x": 1190,
                "top": 212,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "供应链销售",
                    "size": 39,
                    "weight": 700,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 1190,
                "top": 266,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 1190,
                "top": 318,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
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
          "company_restaurant": {
            "blocks": [
              {
                "x": 1190,
                "top": 468,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "自营",
                    "size": 39,
                    "weight": 700,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 1190,
                "top": 522,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "餐厅",
                    "size": 39,
                    "weight": 700,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 1190,
                "top": 574,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 1190,
                "top": 626,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +3%",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "franchise_property_rev": {
            "blocks": [
              {
                "x": 1193,
                "top": 777,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "特许经营",
                    "size": 39,
                    "weight": 700,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 1193,
                "top": 831,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "与物业",
                    "size": 39,
                    "weight": 700,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 1193,
                "top": 884,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 1193,
                "top": 936,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +4%",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "advertising": {
            "blocks": [
              {
                "x": 1193,
                "top": 1090,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "广告",
                    "size": 39,
                    "weight": 700,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 1193,
                "top": 1142,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "收入",
                    "size": 39,
                    "weight": 700,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 1193,
                "top": 1195,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 1193,
                "top": 1248,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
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
          "reported_revenue": {
            "blocks": [
              {
                "x": 1561,
                "top": 484,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "收入",
                    "size": 39,
                    "weight": 700,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 1561,
                "top": 539,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#000000"
                  }
                ]
              },
              {
                "x": 1561,
                "top": 590,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +3%",
                    "size": 27,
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
                "x": 1936,
                "top": 335,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 39,
                    "weight": 700,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 1936,
                "top": 389,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 1936,
                "top": 440,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "利润率 28%",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              },
              {
                "x": 1936,
                "top": 479,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +0 个百分点",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "x": 1935,
                "top": 1055,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "营业",
                    "size": 31,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1935,
                "top": 1100,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "费用",
                    "size": 31,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1935,
                "top": 1150,
                "anchor": "middle",
                "semanticRole": "amount",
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
          "net_profit": {
            "blocks": [
              {
                "x": 2476,
                "top": 402,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "净利润",
                    "size": 39,
                    "weight": 700,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 2476,
                "top": 457,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 2476,
                "top": 508,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "利润率 28%",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              },
              {
                "x": 2476,
                "top": 547,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +10 个百分点",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "other_nonoperating": {
            "blocks": [
              {
                "x": 2206,
                "top": 570,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "其他",
                    "size": 31,
                    "weight": 700,
                    "color": "#008f51"
                  }
                ]
              },
              {
                "x": 2206,
                "top": 612,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ]
              }
            ]
          },
          "tax": {
            "blocks": [
              {
                "x": 2473,
                "top": 629,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "税费",
                    "size": 31,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2473,
                "top": 672,
                "anchor": "middle",
                "semanticRole": "amount",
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
          "supply_chain_costs": {
            "blocks": [
              {
                "x": 2481,
                "top": 783,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "供应链",
                    "size": 31,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2481,
                "top": 826,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "成本",
                    "size": 31,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2481,
                "top": 867,
                "anchor": "middle",
                "semanticRole": "amount",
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
          "company_restaurants": {
            "blocks": [
              {
                "x": 2478,
                "top": 934,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "自营",
                    "size": 31,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2478,
                "top": 975,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "餐厅",
                    "size": 31,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2478,
                "top": 1018,
                "anchor": "middle",
                "semanticRole": "amount",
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
          "franchise_expenses": {
            "blocks": [
              {
                "x": 2479,
                "top": 1085,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "特许经营",
                    "size": 31,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2479,
                "top": 1128,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "费用",
                    "size": 31,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2479,
                "top": 1169,
                "anchor": "middle",
                "semanticRole": "amount",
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
                "x": 2474,
                "top": 1215,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "管理费用",
                    "size": 31,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2474,
                "top": 1258,
                "anchor": "middle",
                "semanticRole": "amount",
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
          "other": {
            "blocks": [
              {
                "x": 2474,
                "top": 1311,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "其他",
                    "size": 31,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2474,
                "top": 1354,
                "anchor": "middle",
                "semanticRole": "amount",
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
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
