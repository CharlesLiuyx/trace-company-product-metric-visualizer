/* Booking Q3 FY26: Source layout and reported values. */
{
const d = {
  "key": "booking-q3-fy26",
  "name": "Booking Holdings · Q3 FY26",
  "company": "Booking Holdings",
  "meta": {
    "company": "Booking Holdings",
    "title": "Booking Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Quarter ended September 30, 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/booking-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334,
    "titleY": 198,
    "titleSize": 124,
    "titleWeight": 800,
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
        "node": "#00b0f0",
        "label": "#00a9e8"
      },
      "hub": {
        "node": "#00b0f0",
        "label": "#00a9e8"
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
      "source": "#85d3f0",
      "hub": "#85d3f0",
      "profit": "#99cd99",
      "cost": "#e08585"
    },
    "linkOpacity": 1,
    "type": {
      "name": 40,
      "value": 39,
      "note": 27,
      "lineGap": 8
    }
  },
  "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\">\n<rect x=\"99\" y=\"1202\" width=\"305\" height=\"150\" rx=\"27\" fill=\"#002a6e\"/>\n<text x=\"251.5\" y=\"1254\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"800\" fill=\"#ffffff\">Gross bookings</text>\n<text data-operating-metric=\"gross_bookings\" x=\"251.5\" y=\"1293\" text-anchor=\"middle\" font-size=\"27\" fill=\"#ffffff\">$54.5B</text>\n<text x=\"251.5\" y=\"1325\" text-anchor=\"middle\" font-size=\"23\" fill=\"#ffffff\">+10% Y/Y</text>\n<rect x=\"414\" y=\"1202\" width=\"332\" height=\"152\" rx=\"27\" fill=\"#002a6e\"/>\n<text x=\"580.0\" y=\"1254\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"800\" fill=\"#ffffff\">Nights booked</text>\n<text data-operating-metric=\"nights_booked\" x=\"580.0\" y=\"1293\" text-anchor=\"middle\" font-size=\"27\" fill=\"#ffffff\">345M</text>\n<text x=\"580.0\" y=\"1325\" text-anchor=\"middle\" font-size=\"23\" fill=\"#ffffff\">+7% Y/Y</text>\n</g>",
  "rasterAnnotations": [
    {
      "key": "booking-company-logo",
      "href": "data/assets/raster-annotations/booking/company-logo.png",
      "x": 778,
      "y": 295,
      "width": 626,
      "height": 160
    },
    {
      "key": "booking-merchant-brands",
      "href": "data/assets/raster-annotations/booking/merchant-brands.png",
      "x": 0,
      "y": 482,
      "width": 180,
      "height": 220
    },
    {
      "key": "booking-agency-brand",
      "href": "data/assets/raster-annotations/booking/agency-brand.png",
      "x": 8,
      "y": 813,
      "width": 174,
      "height": 176
    },
    {
      "key": "booking-advertising-brands",
      "href": "data/assets/raster-annotations/booking/advertising-brands.png",
      "x": 0,
      "y": 1055,
      "width": 184,
      "height": 154
    }
  ],
  "layout": {
    "scale": 31.25,
    "nodes": {
      "merchant": {
        "x": 462,
        "y": 478,
        "width": 72,
        "height": 219
      },
      "agency": {
        "x": 462,
        "y": 867,
        "width": 72,
        "height": 77
      },
      "advertising_other": {
        "x": 462,
        "y": 1111,
        "width": 72,
        "height": 11
      },
      "revenue": {
        "x": 1084,
        "y": 666,
        "width": 73,
        "height": 306
      },
      "eliminations": {
        "x": 1330,
        "y": 1095,
        "width": 73,
        "height": 28
      },
      "operating_profit": {
        "x": 1702,
        "y": 478,
        "width": 73,
        "height": 107
      },
      "operating_expenses": {
        "x": 1707,
        "y": 862,
        "width": 73,
        "height": 171
      },
      "net_profit": {
        "x": 2330,
        "y": 298,
        "width": 73,
        "height": 85
      },
      "tax": {
        "x": 2330,
        "y": 551,
        "width": 73,
        "height": 22
      },
      "marketing": {
        "x": 2330,
        "y": 643,
        "width": 73,
        "height": 81
      },
      "sales": {
        "x": 2330,
        "y": 818,
        "width": 73,
        "height": 34
      },
      "personnel": {
        "x": 2330,
        "y": 964,
        "width": 73,
        "height": 29
      },
      "ga": {
        "x": 2330,
        "y": 1103,
        "width": 73,
        "height": 10
      },
      "info_tech": {
        "x": 2330,
        "y": 1208,
        "width": 73,
        "height": 9
      },
      "da": {
        "x": 2330,
        "y": 1314,
        "width": 73,
        "height": 6
      }
    },
    "labels": {
      "merchant": {
        "blocks": [
          {
            "x": 498,
            "top": 383,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+14% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          },
          {
            "x": 414,
            "top": 530,
            "anchor": "end",
            "lineGap": 8,
            "lines": [
              {
                "text": "Merchant",
                "size": 39,
                "weight": 800
              }
            ],
            "semanticRole": "source-offset-side-label"
          },
          {
            "x": 440,
            "top": 589,
            "anchor": "end",
            "lineGap": 6,
            "lines": [
              {
                "text": "Commissions,",
                "size": 25,
                "weight": 400,
                "color": "#777777"
              },
              {
                "text": "payments, insurance",
                "size": 25,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "semanticRole": "source-offset-side-label"
          }
        ]
      },
      "agency": {
        "blocks": [
          {
            "x": 498,
            "top": 772,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "(4%) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          },
          {
            "x": 398,
            "top": 877,
            "anchor": "end",
            "lineGap": 8,
            "lines": [
              {
                "text": "Agency",
                "size": 39,
                "weight": 800
              }
            ],
            "semanticRole": "source-offset-side-label"
          }
        ]
      },
      "advertising_other": {
        "blocks": [
          {
            "x": 498,
            "top": 1015,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+8% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          },
          {
            "x": 420,
            "top": 1071,
            "anchor": "end",
            "lineGap": 8,
            "lines": [
              {
                "text": "Advertising",
                "size": 39,
                "weight": 800
              },
              {
                "text": "& Other",
                "size": 39,
                "weight": 800
              }
            ],
            "semanticRole": "source-offset-side-label"
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 1119,
            "top": 518,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Revenue",
                "size": 39,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "(1%) Y/Y",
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
            "x": 1739,
            "top": 288,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Operating profit",
                "size": 39,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "38% margin",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              },
              {
                "text": "(0pp) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2515,
            "top": 288,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Net profit",
                "size": 39,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "31% margin",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              },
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
      "eliminations": {
        "blocks": [
          {
            "x": 1367,
            "top": 1139,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Eliminations",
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
      "operating_expenses": {
        "blocks": [
          {
            "x": 1743,
            "top": 1051,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Operating",
                "size": 32,
                "weight": 800
              },
              {
                "text": "expenses",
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
      "tax": {
        "blocks": [
          {
            "x": 2512,
            "top": 522,
            "anchor": "middle",
            "lineGap": 7,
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
      "marketing": {
        "blocks": [
          {
            "x": 2519,
            "top": 646,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Marketing",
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
      "sales": {
        "blocks": [
          {
            "x": 2519,
            "top": 792,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Sales",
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
      "personnel": {
        "blocks": [
          {
            "x": 2519,
            "top": 939,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Personnel",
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
      "ga": {
        "blocks": [
          {
            "x": 2519,
            "top": 1070,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "G&A",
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
      "info_tech": {
        "blocks": [
          {
            "x": 2519,
            "top": 1172,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Info Tech",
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
      "da": {
        "blocks": [
          {
            "x": 2519,
            "top": 1274,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "D&A",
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
      }
    }
  },
  "links": [
    {
      "source": "merchant",
      "target": "revenue",
      "value": 6.998,
      "sourceWidth": 219,
      "targetWidth": 218,
      "y0": 587.5,
      "y1": 775.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#85d3f0"
    },
    {
      "source": "agency",
      "target": "revenue",
      "value": 2.463,
      "sourceWidth": 77,
      "targetWidth": 77,
      "y0": 905.5,
      "y1": 922.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#85d3f0"
    },
    {
      "source": "advertising_other",
      "target": "revenue",
      "value": 0.332,
      "sourceWidth": 11,
      "targetWidth": 11,
      "y0": 1116.5,
      "y1": 966.5,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#85d3f0"
    },
    {
      "source": "revenue",
      "target": "operating_profit",
      "value": 3.418,
      "sourceWidth": 107,
      "targetWidth": 107,
      "y0": 719.5,
      "y1": 531.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "operating_expenses",
      "value": 5.475,
      "sourceWidth": 171,
      "targetWidth": 171,
      "y0": 858.5,
      "y1": 947.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "revenue",
      "target": "eliminations",
      "value": 0.9,
      "sourceWidth": 28,
      "targetWidth": 28,
      "y0": 958.0,
      "y1": 1109.0,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 2.712,
      "sourceWidth": 85,
      "targetWidth": 85,
      "y0": 520.5,
      "y1": 340.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 0.706,
      "sourceWidth": 22,
      "targetWidth": 22,
      "y0": 574.0,
      "y1": 562.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "marketing",
      "value": 2.588,
      "sourceWidth": 81,
      "targetWidth": 81,
      "y0": 902.5,
      "y1": 683.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "sales",
      "value": 1.097,
      "sourceWidth": 34,
      "targetWidth": 34,
      "y0": 960.0,
      "y1": 835.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "personnel",
      "value": 0.944,
      "sourceWidth": 29,
      "targetWidth": 29,
      "y0": 991.5,
      "y1": 978.5,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 0.338,
      "sourceWidth": 10,
      "targetWidth": 10,
      "y0": 1011.0,
      "y1": 1108.0,
      "sourceOrder": 3,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "info_tech",
      "value": 0.302,
      "sourceWidth": 10,
      "targetWidth": 9,
      "y0": 1021.0,
      "y1": 1212.5,
      "sourceOrder": 4,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "da",
      "value": 0.183,
      "sourceWidth": 7,
      "targetWidth": 6,
      "y0": 1029.5,
      "y1": 1317.0,
      "sourceOrder": 5,
      "targetOrder": 0,
      "linkTint": "#e08585"
    }
  ],
  "nodes": [
    {
      "id": "merchant",
      "label": "Merchant",
      "value": 6.998,
      "notes": [
        "+14% Y/Y",
        "Commissions, payments, insurance"
      ],
      "type": "source",
      "col": 0,
      "order": 0
    },
    {
      "id": "agency",
      "label": "Agency",
      "value": 2.463,
      "notes": [
        "(4%) Y/Y"
      ],
      "type": "source",
      "col": 0,
      "order": 1
    },
    {
      "id": "advertising_other",
      "label": "Advertising & Other",
      "value": 0.332,
      "notes": [
        "+8% Y/Y"
      ],
      "type": "source",
      "col": 0,
      "order": 2
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 8.893,
      "notes": [
        "(1%) Y/Y"
      ],
      "type": "hub",
      "col": 1,
      "order": 0
    },
    {
      "id": "eliminations",
      "label": "Eliminations",
      "value": 0.9,
      "notes": [],
      "type": "cost",
      "col": 2,
      "order": 0
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 3.418,
      "notes": [
        "38% margin",
        "(0pp) Y/Y"
      ],
      "type": "profit",
      "col": 3,
      "order": 0
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 5.475,
      "notes": [],
      "type": "cost",
      "col": 3,
      "order": 1
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 2.717,
      "notes": [
        "31% margin",
        "+0pp Y/Y"
      ],
      "type": "profit",
      "col": 4,
      "order": 0
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 0.706,
      "notes": [],
      "type": "cost",
      "col": 4,
      "order": 1
    },
    {
      "id": "marketing",
      "label": "Marketing",
      "value": 2.588,
      "notes": [],
      "type": "cost",
      "col": 4,
      "order": 2
    },
    {
      "id": "sales",
      "label": "Sales",
      "value": 1.097,
      "notes": [],
      "type": "cost",
      "col": 4,
      "order": 3
    },
    {
      "id": "personnel",
      "label": "Personnel",
      "value": 0.944,
      "notes": [],
      "type": "cost",
      "col": 4,
      "order": 4
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 0.338,
      "notes": [],
      "type": "cost",
      "col": 4,
      "order": 5
    },
    {
      "id": "info_tech",
      "label": "Info Tech",
      "value": 0.302,
      "notes": [],
      "type": "cost",
      "col": 4,
      "order": 6
    },
    {
      "id": "da",
      "label": "D&A",
      "value": 0.183,
      "notes": [],
      "type": "cost",
      "col": 4,
      "order": 7
    }
  ],
  "operatingMetrics": [
    {
      "id": "gross_bookings",
      "value": "54.5",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$54.5B"
    },
    {
      "id": "nights_booked",
      "value": "345000000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "345M"
    }
  ],
  "i18n": {
    "zh": {
      "name": "缤客控股 · 2026 财年第三季度",
      "meta": {
        "title": "缤客控股 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月 30 日的季度"
      },
      "nodes": {
        "merchant": {
          "label": "商户",
          "notes": [
            "同比 +14%",
            "佣金、支付、保险"
          ]
        },
        "agency": {
          "label": "代理",
          "notes": [
            "同比 (4%)"
          ]
        },
        "advertising_other": {
          "label": "广告及其他",
          "notes": [
            "同比 +8%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 (1%)"
          ]
        },
        "eliminations": {
          "label": "收入抵减",
          "notes": []
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 38%",
            "同比 (0 个百分点)"
          ]
        },
        "operating_expenses": {
          "label": "运营费用",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 31%",
            "同比 +0 个百分点"
          ]
        },
        "tax": {
          "label": "税项",
          "notes": []
        },
        "marketing": {
          "label": "营销",
          "notes": []
        },
        "sales": {
          "label": "销售",
          "notes": []
        },
        "personnel": {
          "label": "人员",
          "notes": []
        },
        "ga": {
          "label": "管理费用",
          "notes": []
        },
        "info_tech": {
          "label": "信息技术",
          "notes": []
        },
        "da": {
          "label": "折旧与摊销",
          "notes": []
        }
      },
      "layout": {
        "labels": {
          "merchant": {
            "blocks": [
              {
                "x": 498,
                "top": 383,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +14%",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              },
              {
                "x": 414,
                "top": 530,
                "anchor": "end",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "商户",
                    "size": 39,
                    "weight": 800
                  }
                ],
                "semanticRole": "source-offset-side-label"
              },
              {
                "x": 440,
                "top": 589,
                "anchor": "end",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "佣金、支付、保险",
                    "size": 25,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "semanticRole": "source-offset-side-label"
              }
            ]
          },
          "agency": {
            "blocks": [
              {
                "x": 498,
                "top": 772,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 (4%)",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              },
              {
                "x": 398,
                "top": 877,
                "anchor": "end",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "代理",
                    "size": 39,
                    "weight": 800
                  }
                ],
                "semanticRole": "source-offset-side-label"
              }
            ]
          },
          "advertising_other": {
            "blocks": [
              {
                "x": 498,
                "top": 1015,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +8%",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              },
              {
                "x": 420,
                "top": 1071,
                "anchor": "end",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "广告及其他",
                    "size": 39,
                    "weight": 800
                  }
                ],
                "semanticRole": "source-offset-side-label"
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 1119,
                "top": 518,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "收入",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 (1%)",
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
                "x": 1739,
                "top": 288,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 38%",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  },
                  {
                    "text": "同比 (0 个百分点)",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2515,
                "top": 288,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 31%",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  },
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
          "eliminations": {
            "blocks": [
              {
                "x": 1367,
                "top": 1139,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "收入抵减",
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
          "operating_expenses": {
            "blocks": [
              {
                "x": 1743,
                "top": 1051,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "运营费用",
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
          "tax": {
            "blocks": [
              {
                "x": 2512,
                "top": 522,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "税项",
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
          "marketing": {
            "blocks": [
              {
                "x": 2519,
                "top": 646,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "营销",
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
          "sales": {
            "blocks": [
              {
                "x": 2519,
                "top": 792,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "销售",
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
          "personnel": {
            "blocks": [
              {
                "x": 2519,
                "top": 939,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "人员",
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
          "ga": {
            "blocks": [
              {
                "x": 2519,
                "top": 1070,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "管理费用",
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
          "info_tech": {
            "blocks": [
              {
                "x": 2519,
                "top": 1172,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "信息技术",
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
          "da": {
            "blocks": [
              {
                "x": 2519,
                "top": 1274,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "折旧与摊销",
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
          }
        }
      },
      "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\">\n<rect x=\"99\" y=\"1202\" width=\"305\" height=\"150\" rx=\"27\" fill=\"#002a6e\"/>\n<text x=\"251.5\" y=\"1254\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"800\" fill=\"#ffffff\">总预订额</text>\n<text data-operating-metric=\"gross_bookings\" x=\"251.5\" y=\"1293\" text-anchor=\"middle\" font-size=\"27\" fill=\"#ffffff\">$54.5B</text>\n<text x=\"251.5\" y=\"1325\" text-anchor=\"middle\" font-size=\"23\" fill=\"#ffffff\">同比 +10%</text>\n<rect x=\"414\" y=\"1202\" width=\"332\" height=\"152\" rx=\"27\" fill=\"#002a6e\"/>\n<text x=\"580.0\" y=\"1254\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"800\" fill=\"#ffffff\">预订间夜数</text>\n<text data-operating-metric=\"nights_booked\" x=\"580.0\" y=\"1293\" text-anchor=\"middle\" font-size=\"27\" fill=\"#ffffff\">345M</text>\n<text x=\"580.0\" y=\"1325\" text-anchor=\"middle\" font-size=\"23\" fill=\"#ffffff\">同比 +7%</text>\n</g>"
    }
  }
};
window.DATASETS = window.DATASETS || [];
window.DATASETS.push(d);
}
