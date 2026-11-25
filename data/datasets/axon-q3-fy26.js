window.DATASETS = window.DATASETS || [];
{
const d = {
  "key": "axon-q3-fy26",
  "name": "Axon · Q3 FY26",
  "company": "Axon",
  "meta": {
    "company": "Axon",
    "title": "AXON Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Ending Sep. 2026",
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/axon-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334,
    "titleY": 199,
    "titleSize": 126,
    "titleWeight": 800,
    "titleTextLength": 2100,
    "hidePeriodStamp": true
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "nodeRadius": 0,
    "interfaceAudit": {
      "mode": "error"
    },
    "allowRasterAnnotations": true,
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
      "source": "#000000",
      "hub": "#000000",
      "profit": "#2ca02c",
      "cost": "#cc0000"
    },
    "linkOpacity": 0.45,
    "type": {
      "name": 40,
      "value": 39,
      "note": 29,
      "lineGap": 9
    }
  },
  "rasterAnnotations": [
    {
      "key": "axon-business-personal-sensors-taser-cluster-q4-fy25",
      "href": "data/assets/raster-annotations/axon/business-personal-sensors-taser-cluster-q4-fy25.png",
      "x": 65,
      "y": 442.5,
      "width": 330,
      "height": 126,
      "pairedNode": "taser"
    },
    {
      "key": "axon-company-mark-q4-fy25",
      "href": "data/assets/raster-annotations/axon/company-mark-q4-fy25.png",
      "x": 1097,
      "y": 306,
      "width": 220,
      "height": 195
    },
    {
      "key": "axon-business-platform-solutions-evidence-wordmark-q4-fy25",
      "href": "data/assets/raster-annotations/axon/business-platform-solutions-evidence-wordmark-q4-fy25.png",
      "x": 418,
      "y": 968,
      "width": 342,
      "height": 30
    }
  ],
  "nodes": [
    {
      "id": "taser",
      "label": "TASER",
      "value": 233,
      "valueText": "$233M",
      "notes": [
        "(2%) Y/Y"
      ],
      "type": "source",
      "col": 0,
      "order": 0
    },
    {
      "id": "personal_sensors",
      "label": "Personal Sensors",
      "value": 114,
      "valueText": "$114M",
      "notes": [
        "+6% Y/Y"
      ],
      "type": "source",
      "col": 0,
      "order": 1
    },
    {
      "id": "platform_solutions",
      "label": [
        "Plateform",
        "Solutions"
      ],
      "value": 125,
      "valueText": "$125M",
      "notes": [
        "+106% Y/Y"
      ],
      "type": "source",
      "col": 0,
      "order": 2
    },
    {
      "id": "connected_devices",
      "label": [
        "Connected",
        "Devices"
      ],
      "value": 472,
      "valueText": "$472M",
      "notes": [
        "+16% Y/Y"
      ],
      "type": "source",
      "col": 1,
      "order": 0
    },
    {
      "id": "software_services",
      "label": "Software & Services",
      "value": 437,
      "valueText": "$437M",
      "notes": [
        "+43% Y/Y"
      ],
      "type": "source",
      "col": 1,
      "order": 1
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 909,
      "valueText": "$909M",
      "notes": [
        "+28% Y/Y"
      ],
      "type": "hub",
      "col": 2,
      "order": 0
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 515,
      "valueText": "$515M",
      "notes": [
        "57% margin",
        "(3pp) Y/Y"
      ],
      "type": "profit",
      "col": 3,
      "order": 0
    },
    {
      "id": "cost_of_revenue",
      "label": [
        "Cost of",
        "revenue"
      ],
      "value": 394,
      "valueText": "($394M)",
      "notes": [],
      "type": "cost",
      "col": 3,
      "order": 1
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 42,
      "valueText": "$42M",
      "notes": [
        "5% margin",
        "+5pp Y/Y"
      ],
      "type": "profit",
      "col": 5,
      "order": 0
    },
    {
      "id": "operating_expenses",
      "label": [
        "Operating",
        "expenses"
      ],
      "value": 473,
      "valueText": "($473M)",
      "notes": [],
      "type": "cost",
      "col": 5,
      "order": 1
    },
    {
      "id": "products",
      "label": "Products",
      "value": 269,
      "valueText": "($269M)",
      "notes": [
        "43% gross margin"
      ],
      "type": "cost",
      "col": 4,
      "order": 1
    },
    {
      "id": "services",
      "label": "Services",
      "value": 125,
      "valueText": "($125M)",
      "notes": [
        "71% gross margin"
      ],
      "type": "cost",
      "col": 4,
      "order": 2
    },
    {
      "id": "other",
      "label": "Other",
      "value": 37,
      "valueText": "$37M",
      "notes": [],
      "type": "profit",
      "col": 6,
      "order": 1
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 57,
      "valueText": "$57M",
      "notes": [
        "6% margin",
        "+8pp Y/Y"
      ],
      "type": "profit",
      "col": 7,
      "order": 0
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 22,
      "valueText": "($22M)",
      "notes": [],
      "type": "cost",
      "col": 7,
      "order": 2
    },
    {
      "id": "sga",
      "label": "SG&A",
      "value": 280,
      "valueText": "($280M)",
      "notes": [
        "31% of revenue",
        "+6pp Y/Y"
      ],
      "type": "cost",
      "col": 7,
      "order": 1
    },
    {
      "id": "rnd",
      "label": "R&D",
      "value": 192,
      "valueText": "($192M)",
      "notes": [
        "21% of revenue",
        "(14pp) Y/Y"
      ],
      "type": "cost",
      "col": 7,
      "order": 2
    }
  ],
  "links": [
    {
      "source": "taser",
      "target": "connected_devices",
      "value": 233,
      "sourceOrder": 0,
      "targetOrder": 0,
      "y0": 505.5,
      "y1": 631,
      "sourceWidth": 91,
      "targetWidth": 90,
      "linkTint": "#000000"
    },
    {
      "source": "personal_sensors",
      "target": "connected_devices",
      "value": 114,
      "sourceOrder": 0,
      "targetOrder": 1,
      "y0": 698,
      "y1": 698.5,
      "sourceWidth": 44,
      "targetWidth": 45,
      "linkTint": "#000000"
    },
    {
      "source": "platform_solutions",
      "target": "connected_devices",
      "value": 125,
      "sourceOrder": 0,
      "targetOrder": 2,
      "y0": 863.5,
      "y1": 745,
      "sourceWidth": 49,
      "targetWidth": 48,
      "linkTint": "#000000"
    },
    {
      "source": "connected_devices",
      "target": "revenue",
      "value": 472,
      "sourceOrder": 0,
      "targetOrder": 0,
      "y0": 677.5,
      "y1": 770,
      "sourceWidth": 183,
      "targetWidth": 184,
      "linkTint": "#000000"
    },
    {
      "source": "software_services",
      "target": "revenue",
      "value": 437,
      "sourceOrder": 0,
      "targetOrder": 1,
      "y0": 1048.5,
      "y1": 947,
      "sourceWidth": 171,
      "targetWidth": 170,
      "linkTint": "#000000"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 515,
      "sourceOrder": 0,
      "targetOrder": 0,
      "y0": 778.5,
      "y1": 684,
      "sourceWidth": 201,
      "targetWidth": 200,
      "linkTint": "#2ca02c"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 394,
      "sourceOrder": 1,
      "targetOrder": 0,
      "y0": 955.5,
      "y1": 1056.5,
      "sourceWidth": 153,
      "targetWidth": 153,
      "linkTint": "#cc0000"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 42,
      "sourceOrder": 0,
      "targetOrder": 0,
      "y0": 592,
      "y1": 511,
      "sourceWidth": 16,
      "targetWidth": 16,
      "linkTint": "#2ca02c"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 473,
      "sourceOrder": 1,
      "targetOrder": 0,
      "y0": 692,
      "y1": 791.5,
      "sourceWidth": 184,
      "targetWidth": 185,
      "linkTint": "#cc0000"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 20,
      "sourceOrder": 0,
      "targetOrder": 0,
      "y0": 506.5,
      "y1": 428,
      "sourceWidth": 7,
      "targetWidth": 8,
      "linkTint": "#2ca02c"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 22,
      "sourceOrder": 1,
      "targetOrder": 0,
      "y0": 514.5,
      "y1": 640,
      "sourceWidth": 9,
      "targetWidth": 8,
      "linkTint": "#cc0000"
    },
    {
      "source": "other",
      "target": "net_profit",
      "value": 37,
      "sourceOrder": 0,
      "targetOrder": 1,
      "y0": 478.5,
      "y1": 439,
      "sourceWidth": 13,
      "targetWidth": 14,
      "linkTint": "#2ca02c"
    },
    {
      "source": "operating_expenses",
      "target": "sga",
      "value": 280,
      "sourceOrder": 0,
      "targetOrder": 0,
      "y0": 753.5,
      "y1": 883.5,
      "sourceWidth": 109,
      "targetWidth": 109,
      "linkTint": "#cc0000"
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 192,
      "sourceOrder": 1,
      "targetOrder": 0,
      "y0": 846,
      "y1": 1101,
      "sourceWidth": 76,
      "targetWidth": 76,
      "linkTint": "#cc0000"
    },
    {
      "source": "cost_of_revenue",
      "target": "products",
      "value": 269,
      "sourceOrder": 0,
      "targetOrder": 0,
      "y0": 1032,
      "y1": 1107,
      "sourceWidth": 104,
      "targetWidth": 104,
      "linkTint": "#cc0000"
    },
    {
      "source": "cost_of_revenue",
      "target": "services",
      "value": 125,
      "sourceOrder": 1,
      "targetOrder": 0,
      "y0": 1108.5,
      "y1": 1258,
      "sourceWidth": 49,
      "targetWidth": 48,
      "linkTint": "#cc0000"
    }
  ],
  "layout": {
    "scale": 0.38943894389438943,
    "nodes": {
      "taser": {
        "x": 427,
        "y": 460,
        "width": 73,
        "height": 91
      },
      "personal_sensors": {
        "x": 427,
        "y": 676,
        "width": 73,
        "height": 44
      },
      "platform_solutions": {
        "x": 427,
        "y": 839,
        "width": 73,
        "height": 49
      },
      "connected_devices": {
        "x": 801,
        "y": 586,
        "width": 72,
        "height": 183
      },
      "software_services": {
        "x": 801,
        "y": 963,
        "width": 72,
        "height": 171
      },
      "revenue": {
        "x": 1174,
        "y": 678,
        "width": 73,
        "height": 354
      },
      "gross_profit": {
        "x": 1549,
        "y": 584,
        "width": 72,
        "height": 200
      },
      "cost_of_revenue": {
        "x": 1549,
        "y": 980,
        "width": 72,
        "height": 153
      },
      "operating_profit": {
        "x": 1922,
        "y": 503,
        "width": 73,
        "height": 16
      },
      "operating_expenses": {
        "x": 1922,
        "y": 699,
        "width": 73,
        "height": 185
      },
      "products": {
        "x": 1762,
        "y": 1055,
        "width": 72,
        "height": 104
      },
      "services": {
        "x": 1762,
        "y": 1234,
        "width": 72,
        "height": 48
      },
      "other": {
        "x": 2190,
        "y": 472,
        "width": 73,
        "height": 13
      },
      "net_profit": {
        "x": 2295,
        "y": 424,
        "width": 73,
        "height": 22
      },
      "tax": {
        "x": 2295,
        "y": 636,
        "width": 73,
        "height": 8
      },
      "sga": {
        "x": 2295,
        "y": 829,
        "width": 73,
        "height": 109
      },
      "rnd": {
        "x": 2295,
        "y": 1063,
        "width": 73,
        "height": 76
      }
    },
    "labels": {
      "taser": {
        "blocks": [
          {
            "x": 467,
            "top": 366,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "(2%) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "personal_sensors": {
        "blocks": [
          {
            "x": 464,
            "top": 581,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+6% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 222,
            "top": 673,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Personal Sensors",
                "size": 39,
                "weight": 800
              }
            ]
          }
        ]
      },
      "platform_solutions": {
        "blocks": [
          {
            "x": 464,
            "top": 746,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+106% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 285,
            "top": 816,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Plateform",
                "size": 39,
                "weight": 800
              },
              {
                "text": "Solutions",
                "size": 39,
                "weight": 800
              }
            ]
          }
        ]
      },
      "connected_devices": {
        "blocks": [
          {
            "x": 836,
            "top": 388,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Connected",
                "size": 40,
                "weight": 800
              },
              {
                "text": "Devices",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+16% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "software_services": {
        "blocks": [
          {
            "x": 590,
            "top": 1009,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Software & Services",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+43% Y/Y",
                "size": 28,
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
            "x": 1209,
            "top": 531,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+28% Y/Y",
                "size": 28,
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
            "x": 1585,
            "top": 398,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Gross profit",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "57% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(3pp) Y/Y",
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
            "x": 1585,
            "top": 1149,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Cost of",
                "size": 36,
                "weight": 800
              },
              {
                "text": "revenue",
                "size": 36,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 35,
                "weight": 400
              }
            ]
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1958,
            "top": 317,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Operating profit",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "5% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+5pp Y/Y",
                "size": 28,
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
            "x": 1958,
            "top": 901,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Operating",
                "size": 36,
                "weight": 800
              },
              {
                "text": "expenses",
                "size": 36,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 35,
                "weight": 400
              }
            ]
          }
        ]
      },
      "products": {
        "blocks": [
          {
            "x": 1966,
            "top": 1050,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Products",
                "size": 32,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              },
              {
                "text": "43% gross margin",
                "size": 28,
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
            "x": 1966,
            "top": 1220,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Services",
                "size": 32,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              },
              {
                "text": "71% gross margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "other": {
        "blocks": [
          {
            "x": 2227,
            "top": 501,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Other",
                "size": 32,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              }
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2486,
            "top": 382,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Net profit",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "6% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+8pp Y/Y",
                "size": 28,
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
            "x": 2486,
            "top": 603,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Tax",
                "size": 32,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              }
            ]
          }
        ]
      },
      "sga": {
        "blocks": [
          {
            "x": 2486,
            "top": 818,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "SG&A",
                "size": 32,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              },
              {
                "text": "31% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+6pp Y/Y",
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
            "x": 2486,
            "top": 1065,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "R&D",
                "size": 32,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              },
              {
                "text": "21% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(14pp) Y/Y",
                "size": 28,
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
      "name": "Axon · 2026 财年第三季度",
      "meta": {
        "title": "Axon 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月",
        "titleSize": 108,
        "titleTextLength": 1670
      },
      "nodes": {
        "taser": {
          "label": "TASER",
          "notes": [
            "同比 (2%)"
          ]
        },
        "personal_sensors": {
          "label": "个人传感器",
          "notes": [
            "同比 +6%"
          ]
        },
        "platform_solutions": {
          "label": "平台解决方案",
          "notes": [
            "同比 +106%"
          ]
        },
        "connected_devices": {
          "label": "联网设备",
          "notes": [
            "同比 +16%"
          ]
        },
        "software_services": {
          "label": "软件与服务",
          "notes": [
            "同比 +43%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +28%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 57%",
            "同比 (3 个百分点)"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本",
          "notes": []
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 5%",
            "同比 +5 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "运营费用",
          "notes": []
        },
        "products": {
          "label": "产品",
          "notes": [
            "毛利率 43%"
          ]
        },
        "services": {
          "label": "服务",
          "notes": [
            "毛利率 71%"
          ]
        },
        "other": {
          "label": "其他",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 6%",
            "同比 +8 个百分点"
          ]
        },
        "tax": {
          "label": "税费",
          "notes": []
        },
        "sga": {
          "label": "销售、一般及行政费用",
          "notes": [
            "占收入 31%",
            "同比 +6 个百分点"
          ]
        },
        "rnd": {
          "label": "研发",
          "notes": [
            "占收入 21%",
            "同比 (14 个百分点)"
          ]
        }
      },
      "layout": {
        "labels": {
          "taser": {
            "blocks": [
              {
                "x": 467,
                "top": 366,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 (2%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "personal_sensors": {
            "blocks": [
              {
                "x": 464,
                "top": 581,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +6%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 222,
                "top": 673,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "个人传感器",
                    "size": 39,
                    "weight": 800
                  }
                ]
              }
            ]
          },
          "platform_solutions": {
            "blocks": [
              {
                "x": 464,
                "top": 746,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +106%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 285,
                "top": 840,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "平台解决方案",
                    "size": 39,
                    "weight": 800
                  }
                ]
              }
            ]
          },
          "connected_devices": {
            "blocks": [
              {
                "x": 836,
                "top": 388,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "联网设备",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +16%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "software_services": {
            "blocks": [
              {
                "x": 590,
                "top": 1009,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "软件与服务",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +43%",
                    "size": 28,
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
                "x": 1209,
                "top": 531,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +28%",
                    "size": 28,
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
                "x": 1585,
                "top": 398,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 57%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (3 个百分点)",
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
                "x": 1585,
                "top": 1149,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "收入",
                    "size": 36,
                    "weight": 800
                  },
                  {
                    "text": "成本",
                    "size": 36,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 35,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1958,
                "top": 317,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 5%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +5 个百分点",
                    "size": 28,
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
                "x": 1958,
                "top": 901,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "运营",
                    "size": 36,
                    "weight": 800
                  },
                  {
                    "text": "费用",
                    "size": 36,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 35,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "products": {
            "blocks": [
              {
                "x": 1966,
                "top": 1050,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "产品",
                    "size": 32,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  },
                  {
                    "text": "毛利率 43%",
                    "size": 28,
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
                "x": 1966,
                "top": 1220,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "服务",
                    "size": 32,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  },
                  {
                    "text": "毛利率 71%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "other": {
            "blocks": [
              {
                "x": 2227,
                "top": 501,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "其他",
                    "size": 32,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2486,
                "top": 382,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 6%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +8 个百分点",
                    "size": 28,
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
                "x": 2486,
                "top": 603,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "税费",
                    "size": 32,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "sga": {
            "blocks": [
              {
                "x": 2486,
                "top": 818,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "销售、一般及",
                    "size": 27,
                    "weight": 800
                    },
                    {
                    "text": "行政费用",
                    "size": 27,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  },
                  {
                    "text": "占收入 31%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +6 个百分点",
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
                "x": 2486,
                "top": 1065,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "研发",
                    "size": 32,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  },
                  {
                    "text": "占收入 21%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (14 个百分点)",
                    "size": 28,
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
