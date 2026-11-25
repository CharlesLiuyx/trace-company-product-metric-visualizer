(function () {
  'use strict';
  const d = {
  "key": "ubisoft-h1-fy27",
  "name": "Ubisoft · H1 FY27",
  "company": "Ubisoft",
  "meta": {
    "company": "Ubisoft",
    "title": "Ubisoft H1 FY27 Income Statement",
    "period": "H1 FY27",
    "periodNote": "Ending Sept. 2026",
    "currency": "€",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/ubisoft-h1-fy27.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 199,
    "titleSize": 125,
    "titleWeight": 800,
    "titleTextLength": 2179,
    "periodX": 2499,
    "periodY": 319,
    "periodNoteY": 361
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "interfaceAudit": {
      "mode": "error"
    },
    "allowRasterAnnotations": true,
    "titleColor": "#155077",
    "subtitleColor": "#666666",
    "noteColor": "#666666",
    "palette": {
      "source": {
        "node": "#308ac7",
        "label": "#308ac7"
      },
      "hub": {
        "node": "#000000",
        "label": "#000000"
      },
      "cost": {
        "node": "#cc0000",
        "label": "#941100"
      },
      "profit": {
        "node": "#2ca02c",
        "label": "#008f51"
      }
    },
    "linkOpacity": 1,
    "type": {
      "name": 39,
      "value": 39,
      "note": 27,
      "lineGap": 10
    }
  },
  "annotationsSvg": "<rect x=\"102\" y=\"1238\" width=\"490\" height=\"74\" rx=\"24\" fill=\"#308ac7\"/><text x=\"147\" y=\"1288\" font-size=\"28\" font-weight=\"750\" fill=\"#fff\">Net bookings</text><text data-operating-metric=\"net_bookings\" x=\"339\" y=\"1288\" font-size=\"28\" fill=\"#fff\">$645M</text><text x=\"433\" y=\"1288\" font-size=\"28\" fill=\"#fff\">-17% Y/Y</text><text x=\"354\" y=\"1349\" text-anchor=\"middle\" font-size=\"28\" fill=\"#666\">Revenue breakdown based on net bookings</text>",
  "rasterAnnotations": [
    {
      "key": "company-logo",
      "href": "data/assets/raster-annotations/ubisoft/company-logo-h1-fy27.png",
      "x": 607,
      "y": 239,
      "width": 302,
      "height": 273,
      "clearance": true
    },
    {
      "key": "console-icons",
      "href": "data/assets/raster-annotations/ubisoft/console-icons-h1-fy27.png",
      "x": 23,
      "y": 449,
      "width": 188,
      "height": 182,
      "clearance": true
    },
    {
      "key": "pc-icon",
      "href": "data/assets/raster-annotations/ubisoft/pc-icon-h1-fy27.png",
      "x": 91,
      "y": 778,
      "width": 80,
      "height": 81,
      "clearance": true
    },
    {
      "key": "mobile-icons",
      "href": "data/assets/raster-annotations/ubisoft/mobile-icons-h1-fy27.png",
      "x": 55,
      "y": 967,
      "width": 179,
      "height": 94,
      "clearance": true
    }
  ],
  "operatingMetrics": [
    {
      "id": "net_bookings",
      "value": "645",
      "unit": "M",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$645M"
    }
  ],
  "nodes": [
    {
      "id": "consoles",
      "label": "Consoles",
      "value": 323,
      "type": "source",
      "col": 0,
      "order": 0,
      "notes": [
        "(17%) Y/Y"
      ],
      "valueText": "€323M"
    },
    {
      "id": "pc",
      "label": "PC",
      "value": 202,
      "type": "source",
      "col": 0,
      "order": 1,
      "notes": [
        "+34% Y/Y"
      ],
      "valueText": "€202M"
    },
    {
      "id": "mobile",
      "label": "Mobile",
      "value": 94,
      "type": "source",
      "col": 0,
      "order": 2,
      "notes": [
        "+105% Y/Y"
      ],
      "valueText": "€94M"
    },
    {
      "id": "other_platform",
      "label": "Other",
      "value": 54,
      "type": "source",
      "col": 0,
      "order": 3,
      "notes": [
        "(26%) Y/Y"
      ],
      "valueText": "€54M"
    },
    {
      "id": "platform",
      "label": "Revenue",
      "value": 674,
      "type": "hub",
      "col": 1,
      "order": 4,
      "notes": [
        "+2% Y/Y"
      ],
      "valueText": "€674M"
    },
    {
      "id": "back_catalog",
      "label": "Back Catalog",
      "value": 331,
      "type": "hub",
      "col": 2,
      "order": 5,
      "notes": [
        "(18%) Y/Y"
      ],
      "valueText": "€331M"
    },
    {
      "id": "new_titles",
      "label": "New Titles",
      "value": 343,
      "type": "hub",
      "col": 2,
      "order": 6,
      "notes": [
        "+35% Y/Y"
      ],
      "valueText": "€343M"
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 674,
      "type": "hub",
      "col": 3,
      "order": 7,
      "notes": [
        "+2% Y/Y"
      ],
      "valueText": "€674M"
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 595,
      "type": "profit",
      "col": 4,
      "order": 8,
      "notes": [
        "88% margin",
        "+1pp Y/Y"
      ],
      "valueText": "€595M"
    },
    {
      "id": "cost_of_sales",
      "label": "Cost of sales",
      "value": 79,
      "type": "cost",
      "col": 4,
      "order": 9,
      "notes": [],
      "valueText": "(€79M)"
    },
    {
      "id": "operating_loss",
      "label": "Operating loss",
      "value": -189,
      "type": "cost",
      "col": 5,
      "order": 10,
      "notes": [
        "(28%) margin",
        "(10pp) Y/Y"
      ],
      "valueText": "(€189M)"
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 784,
      "type": "cost",
      "col": 6,
      "order": 11,
      "notes": [],
      "valueText": "(€784M)"
    },
    {
      "id": "rd",
      "label": "R&D",
      "value": 462,
      "type": "cost",
      "col": 7,
      "order": 12,
      "notes": [
        "69% of revenue",
        "+3pp Y/Y"
      ],
      "valueText": "(€462M)"
    },
    {
      "id": "marketing",
      "label": "Marketing",
      "value": 149,
      "type": "cost",
      "col": 7,
      "order": 13,
      "notes": [
        "22% of revenue",
        "+2pp Y/Y"
      ],
      "valueText": "(€149M)"
    },
    {
      "id": "admin",
      "label": "Admin.",
      "value": 124,
      "type": "cost",
      "col": 7,
      "order": 14,
      "notes": [
        "18% of revenue",
        "(1pp) Y/Y"
      ],
      "valueText": "(€124M)"
    },
    {
      "id": "other_expense",
      "label": "Other",
      "value": 49,
      "type": "cost",
      "col": 7,
      "order": 15,
      "notes": [
        "7% of revenue",
        "+6pp Y/Y"
      ],
      "valueText": "(€49M)"
    }
  ],
  "links": [
    {
      "source": "consoles",
      "target": "platform",
      "value": 323,
      "sourceWidth": 143,
      "targetWidth": 143,
      "y0": 549.5,
      "y1": 767.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#9bc2df"
    },
    {
      "source": "pc",
      "target": "platform",
      "value": 202,
      "sourceWidth": 89,
      "targetWidth": 89,
      "y0": 813.5,
      "y1": 883.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#9bc2df"
    },
    {
      "source": "mobile",
      "target": "platform",
      "value": 94,
      "sourceWidth": 41,
      "targetWidth": 41,
      "y0": 1013.5,
      "y1": 948.5,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#9bc2df"
    },
    {
      "source": "other_platform",
      "target": "platform",
      "value": 54,
      "sourceWidth": 25,
      "targetWidth": 23,
      "y0": 1193.5,
      "y1": 980.5,
      "sourceOrder": 0,
      "targetOrder": 3,
      "linkTint": "#9bc2df"
    },
    {
      "source": "platform",
      "target": "back_catalog",
      "value": 331,
      "sourceWidth": 146,
      "targetWidth": 146,
      "y0": 769.0,
      "y1": 685.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#858585"
    },
    {
      "source": "platform",
      "target": "new_titles",
      "value": 343,
      "sourceWidth": 150,
      "targetWidth": 151,
      "y0": 917.0,
      "y1": 1008.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#858585"
    },
    {
      "source": "back_catalog",
      "target": "revenue",
      "value": 331,
      "sourceWidth": 146,
      "targetWidth": 146,
      "y0": 685.0,
      "y1": 768.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#858585"
    },
    {
      "source": "new_titles",
      "target": "revenue",
      "value": 343,
      "sourceWidth": 151,
      "targetWidth": 150,
      "y0": 1008.5,
      "y1": 916.0,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#858585"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 595,
      "sourceWidth": 261,
      "targetWidth": 263,
      "y0": 825.5,
      "y1": 745.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_sales",
      "value": 79,
      "sourceWidth": 35,
      "targetWidth": 35,
      "y0": 973.5,
      "y1": 1049.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 595,
      "sourceWidth": 263,
      "targetWidth": 263,
      "y0": 745.5,
      "y1": 821.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_loss",
      "target": "operating_expenses",
      "value": 189,
      "sourceWidth": 84,
      "targetWidth": 83,
      "y0": 1023.0,
      "y1": 994.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "rd",
      "value": 462,
      "sourceWidth": 204,
      "targetWidth": 204,
      "y0": 792.0,
      "y1": 660.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "marketing",
      "value": 149,
      "sourceWidth": 66,
      "targetWidth": 66,
      "y0": 927.0,
      "y1": 893.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "admin",
      "value": 124,
      "sourceWidth": 54,
      "targetWidth": 55,
      "y0": 987.0,
      "y1": 1073.5,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "other_expense",
      "value": 49,
      "sourceWidth": 22,
      "targetWidth": 22,
      "y0": 1025.0,
      "y1": 1237.0,
      "sourceOrder": 3,
      "targetOrder": 0,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "nodes": {
      "consoles": {
        "x": 417,
        "y": 478,
        "width": 73,
        "height": 143
      },
      "pc": {
        "x": 417,
        "y": 769,
        "width": 73,
        "height": 89
      },
      "mobile": {
        "x": 417,
        "y": 993,
        "width": 73,
        "height": 41
      },
      "other_platform": {
        "x": 417,
        "y": 1181,
        "width": 73,
        "height": 25
      },
      "platform": {
        "x": 728,
        "y": 696,
        "width": 73,
        "height": 296
      },
      "back_catalog": {
        "x": 1039,
        "y": 612,
        "width": 73,
        "height": 146
      },
      "new_titles": {
        "x": 1039,
        "y": 933,
        "width": 73,
        "height": 151
      },
      "revenue": {
        "x": 1351,
        "y": 695,
        "width": 73,
        "height": 296
      },
      "gross_profit": {
        "x": 1662,
        "y": 614,
        "width": 73,
        "height": 263
      },
      "cost_of_sales": {
        "x": 1662,
        "y": 1032,
        "width": 73,
        "height": 35
      },
      "operating_loss": {
        "x": 1832,
        "y": 981,
        "width": 73,
        "height": 84
      },
      "operating_expenses": {
        "x": 1974,
        "y": 690,
        "width": 73,
        "height": 346
      },
      "rd": {
        "x": 2285,
        "y": 558,
        "width": 73,
        "height": 204
      },
      "marketing": {
        "x": 2285,
        "y": 860,
        "width": 73,
        "height": 66
      },
      "admin": {
        "x": 2285,
        "y": 1046,
        "width": 73,
        "height": 55
      },
      "other_expense": {
        "x": 2285,
        "y": 1226,
        "width": 73,
        "height": 22
      }
    },
    "labels": {
      "consoles": {
        "blocks": [
          {
            "x": 398,
            "top": 526,
            "anchor": "end",
            "lineGap": 10,
            "lines": [
              {
                "text": "Consoles",
                "size": 39,
                "weight": 800,
                "color": "#308ac7"
              }
            ]
          },
          {
            "x": 453,
            "top": 387,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#308ac7"
              },
              {
                "text": "(17%) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "pc": {
        "blocks": [
          {
            "x": 395,
            "top": 790,
            "anchor": "end",
            "lineGap": 10,
            "lines": [
              {
                "text": "PC",
                "size": 39,
                "weight": 800,
                "color": "#308ac7"
              }
            ]
          },
          {
            "x": 453,
            "top": 677,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#308ac7"
              },
              {
                "text": "+34% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "mobile": {
        "blocks": [
          {
            "x": 398,
            "top": 990,
            "anchor": "end",
            "lineGap": 10,
            "lines": [
              {
                "text": "Mobile",
                "size": 39,
                "weight": 800,
                "color": "#308ac7"
              }
            ]
          },
          {
            "x": 453,
            "top": 901,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#308ac7"
              },
              {
                "text": "+105% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "other_platform": {
        "blocks": [
          {
            "x": 398,
            "top": 1170,
            "anchor": "end",
            "lineGap": 10,
            "lines": [
              {
                "text": "Other",
                "size": 39,
                "weight": 800,
                "color": "#308ac7"
              }
            ]
          },
          {
            "x": 453,
            "top": 1089,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#308ac7"
              },
              {
                "text": "(26%) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "platform": {
        "blocks": [
          {
            "x": 767,
            "top": 554,
            "anchor": "middle",
            "lineGap": 10,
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
                "text": "+2% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "back_catalog": {
        "blocks": [
          {
            "x": 1077,
            "top": 464,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Back Catalog",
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
                "text": "(18%) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "new_titles": {
        "blocks": [
          {
            "x": 1076,
            "top": 1102,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "New Titles",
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
                "text": "+35% Y/Y",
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
            "x": 1387,
            "top": 551,
            "anchor": "middle",
            "lineGap": 10,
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
                "text": "+2% Y/Y",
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
            "x": 1698,
            "top": 432,
            "anchor": "middle",
            "lineGap": 10,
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
                "text": "88% margin",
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
      "cost_of_sales": {
        "blocks": [
          {
            "x": 1697,
            "top": 1088,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Cost of",
                "size": 39,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "sales",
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
            "x": 1875,
            "top": 1087,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Operating",
                "size": 39,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "loss",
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
                "text": "(28%) margin",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(10pp) Y/Y",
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
            "x": 2010,
            "top": 538,
            "anchor": "middle",
            "lineGap": 10,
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
      "rd": {
        "blocks": [
          {
            "x": 2499,
            "top": 589,
            "anchor": "middle",
            "lineGap": 8,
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
                "text": "69% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+3pp Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "marketing": {
        "blocks": [
          {
            "x": 2503,
            "top": 831,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Marketing",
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
                "text": "22% of revenue",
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
      "admin": {
        "blocks": [
          {
            "x": 2499,
            "top": 1017,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Admin.",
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
                "text": "18% of revenue",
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
      "other_expense": {
        "blocks": [
          {
            "x": 2500,
            "top": 1204,
            "anchor": "middle",
            "lineGap": 8,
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
              },
              {
                "text": "7% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+6pp Y/Y",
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
  "i18n": {
    "zh": {
      "name": "育碧 · 2027 财年上半年",
      "meta": {
        "title": "育碧 2027 财年上半年利润表",
        "period": "2027 财年上半年",
        "periodNote": "截至 2026 年 9 月",
        "titleTextLength": 1770
      },
      "nodes": {
        "consoles": {
          "label": "主机",
          "notes": [
            "同比 (17%)"
          ]
        },
        "pc": {
          "label": "PC",
          "notes": [
            "同比 +34%"
          ]
        },
        "mobile": {
          "label": "移动端",
          "notes": [
            "同比 +105%"
          ]
        },
        "other_platform": {
          "label": "其他",
          "notes": [
            "同比 (26%)"
          ]
        },
        "platform": {
          "label": "收入",
          "notes": [
            "同比 +2%"
          ]
        },
        "back_catalog": {
          "label": "旧作",
          "notes": [
            "同比 (18%)"
          ]
        },
        "new_titles": {
          "label": "新作",
          "notes": [
            "同比 +35%"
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
            "利润率 88%",
            "同比 +1 个百分点"
          ]
        },
        "cost_of_sales": {
          "label": "销售成本",
          "notes": []
        },
        "operating_loss": {
          "label": "营业亏损",
          "notes": [
            "利润率 (28%)",
            "同比 (10 个百分点)"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "rd": {
          "label": "研发",
          "notes": [
            "占收入 69%",
            "同比 +3 个百分点"
          ]
        },
        "marketing": {
          "label": "营销",
          "notes": [
            "占收入 22%",
            "同比 +2 个百分点"
          ]
        },
        "admin": {
          "label": "管理",
          "notes": [
            "占收入 18%",
            "同比 (1 个百分点)"
          ]
        },
        "other_expense": {
          "label": "其他",
          "notes": [
            "占收入 7%",
            "同比 +6 个百分点"
          ]
        }
      },
      "layout": {
        "labels": {
          "consoles": {
            "blocks": [
              {
                "x": 398,
                "top": 526,
                "anchor": "end",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "主机",
                    "size": 39,
                    "weight": 800,
                    "color": "#308ac7"
                  }
                ]
              },
              {
                "x": 453,
                "top": 387,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#308ac7"
                  },
                  {
                    "text": "同比 (17%)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "pc": {
            "blocks": [
              {
                "x": 395,
                "top": 790,
                "anchor": "end",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "PC",
                    "size": 39,
                    "weight": 800,
                    "color": "#308ac7"
                  }
                ]
              },
              {
                "x": 453,
                "top": 677,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#308ac7"
                  },
                  {
                    "text": "同比 +34%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "mobile": {
            "blocks": [
              {
                "x": 398,
                "top": 990,
                "anchor": "end",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "移动端",
                    "size": 39,
                    "weight": 800,
                    "color": "#308ac7"
                  }
                ]
              },
              {
                "x": 453,
                "top": 901,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#308ac7"
                  },
                  {
                    "text": "同比 +105%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "other_platform": {
            "blocks": [
              {
                "x": 398,
                "top": 1170,
                "anchor": "end",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "其他",
                    "size": 39,
                    "weight": 800,
                    "color": "#308ac7"
                  }
                ]
              },
              {
                "x": 453,
                "top": 1089,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#308ac7"
                  },
                  {
                    "text": "同比 (26%)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "platform": {
            "blocks": [
              {
                "x": 767,
                "top": 554,
                "anchor": "middle",
                "lineGap": 10,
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
                    "text": "同比 +2%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "back_catalog": {
            "blocks": [
              {
                "x": 1077,
                "top": 464,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "旧作",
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
                    "text": "同比 (18%)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "new_titles": {
            "blocks": [
              {
                "x": 1076,
                "top": 1102,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "新作",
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
                    "text": "同比 +35%",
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
                "x": 1387,
                "top": 551,
                "anchor": "middle",
                "lineGap": 10,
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
                    "text": "同比 +2%",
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
                "x": 1698,
                "top": 432,
                "anchor": "middle",
                "lineGap": 10,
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
                    "weight": 400,
                    "color": "#008f51"
                  },
                  {
                    "text": "利润率 88%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +1 个百分点",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "cost_of_sales": {
            "blocks": [
              {
                "x": 1697,
                "top": 1088,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "销售",
                    "size": 39,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "成本",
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
                "x": 1875,
                "top": 1087,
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
                    "text": "利润率 (28%)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (10 个百分点)",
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
                "x": 2010,
                "top": 538,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "营业费用",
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
          "rd": {
            "blocks": [
              {
                "x": 2499,
                "top": 589,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "研发",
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
                    "text": "占收入 69%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +3 个百分点",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "marketing": {
            "blocks": [
              {
                "x": 2503,
                "top": 831,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营销",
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
                    "text": "占收入 22%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +2 个百分点",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "admin": {
            "blocks": [
              {
                "x": 2499,
                "top": 1017,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "管理",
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
                    "text": "占收入 18%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  },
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
          "other_expense": {
            "blocks": [
              {
                "x": 2500,
                "top": 1204,
                "anchor": "middle",
                "lineGap": 8,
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
                  },
                  {
                    "text": "占收入 7%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +6 个百分点",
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
      "annotationsSvg": "<rect x=\"102\" y=\"1238\" width=\"490\" height=\"74\" rx=\"24\" fill=\"#308ac7\"/><text x=\"147\" y=\"1288\" font-size=\"28\" font-weight=\"750\" fill=\"#fff\">净预订额</text><text data-operating-metric=\"net_bookings\" x=\"297\" y=\"1288\" font-size=\"28\" fill=\"#fff\">$645M</text><text x=\"398\" y=\"1288\" font-size=\"28\" fill=\"#fff\">同比 -17%</text><text x=\"354\" y=\"1349\" text-anchor=\"middle\" font-size=\"28\" fill=\"#666\">收入按净预订额的平台分布拆分</text>"
    }
  }
};
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
