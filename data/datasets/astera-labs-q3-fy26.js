(function () {
  const d = {
  "key": "astera-labs-q3-fy26",
  "name": "Astera Labs · Q3 FY26",
  "company": "Astera Labs",
  "meta": {
    "company": "Astera Labs",
    "title": "Astera Labs Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "hidePeriodStamp": true,
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/astera-labs-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 199,
    "titleSize": 122,
    "titleWeight": 800
  },
  "nodes": [
    {
      "id": "china",
      "label": "China",
      "value": 147,
      "type": "source",
      "col": 0,
      "order": 0,
      "notes": [
        "+91% Y/Y"
      ],
      "valueText": "$147M"
    },
    {
      "id": "singapore",
      "label": "Singapore",
      "value": 310,
      "type": "source",
      "col": 0,
      "order": 1,
      "notes": [
        "+228% Y/Y"
      ],
      "valueText": "$310M"
    },
    {
      "id": "taiwan",
      "label": "Taiwan",
      "value": 87,
      "type": "source",
      "col": 0,
      "order": 2,
      "notes": [
        "+131% Y/Y"
      ],
      "valueText": "$87M"
    },
    {
      "id": "united_states",
      "label": "United States",
      "value": 6,
      "type": "source",
      "col": 0,
      "order": 3,
      "notes": [
        "(57%) Y/Y"
      ],
      "valueText": "$6M"
    },
    {
      "id": "other",
      "label": "Other",
      "value": 35,
      "type": "source",
      "col": 0,
      "order": 4,
      "notes": [
        "+355% Y/Y"
      ],
      "valueText": "$35M"
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 585,
      "type": "hub",
      "col": 1,
      "order": 5,
      "notes": [
        "+154% Y/Y"
      ],
      "valueText": "$585M"
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 423,
      "type": "profit",
      "col": 2,
      "order": 6,
      "notes": [
        "72% margin",
        "(1pp) Y/Y"
      ],
      "valueText": "$423M"
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 162,
      "type": "cost",
      "col": 2,
      "order": 7,
      "notes": [],
      "valueText": "($162M)"
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 179,
      "type": "profit",
      "col": 3,
      "order": 8,
      "notes": [
        "31% margin",
        "+8pp Y/Y"
      ],
      "valueText": "$179M"
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 244,
      "type": "cost",
      "col": 3,
      "order": 9,
      "notes": [],
      "valueText": "($244M)"
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 183,
      "type": "profit",
      "col": 4,
      "order": 10,
      "notes": [
        "31% margin",
        "(8pp) Y/Y"
      ],
      "valueText": "$183M"
    },
    {
      "id": "interest",
      "label": "Interest",
      "value": 13,
      "type": "profit",
      "col": 4,
      "order": 11,
      "notes": [],
      "valueText": "$13M"
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 9,
      "type": "cost",
      "col": 4,
      "order": 12,
      "notes": [],
      "valueText": "($9M)"
    },
    {
      "id": "rnd",
      "label": "R&D",
      "value": 171,
      "type": "cost",
      "col": 4,
      "order": 13,
      "notes": [
        "29% of revenue",
        "(5pp) Y/Y"
      ],
      "valueText": "($171M)"
    },
    {
      "id": "sm",
      "label": "S&M",
      "value": 37,
      "type": "cost",
      "col": 4,
      "order": 14,
      "notes": [
        "6% of revenue",
        "(0pp) Y/Y"
      ],
      "valueText": "($37M)"
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 35,
      "type": "cost",
      "col": 4,
      "order": 15,
      "notes": [
        "6% of revenue",
        "(3pp) Y/Y"
      ],
      "valueText": "($35M)"
    }
  ],
  "links": [
    {
      "source": "china",
      "target": "revenue",
      "value": 147,
      "sourceWidth": 95,
      "targetWidth": 95,
      "y0": 512.5,
      "y1": 713.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#9eb4d4"
    },
    {
      "source": "singapore",
      "target": "revenue",
      "value": 310,
      "sourceWidth": 200,
      "targetWidth": 200,
      "y0": 779,
      "y1": 861,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#9eb4d4"
    },
    {
      "source": "taiwan",
      "target": "revenue",
      "value": 87,
      "sourceWidth": 57,
      "targetWidth": 56,
      "y0": 1031.5,
      "y1": 989,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#9eb4d4"
    },
    {
      "source": "united_states",
      "target": "revenue",
      "value": 6,
      "sourceWidth": 4,
      "targetWidth": 4,
      "y0": 1178,
      "y1": 1019,
      "sourceOrder": 0,
      "targetOrder": 3,
      "linkTint": "#9eb4d4"
    },
    {
      "source": "other",
      "target": "revenue",
      "value": 35,
      "sourceWidth": 24,
      "targetWidth": 22,
      "y0": 1308,
      "y1": 1032,
      "sourceOrder": 0,
      "targetOrder": 4,
      "linkTint": "#9eb4d4"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 423,
      "sourceWidth": 272,
      "targetWidth": 272,
      "y0": 802,
      "y1": 723,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 162,
      "sourceWidth": 105,
      "targetWidth": 105,
      "y0": 990.5,
      "y1": 1091.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 179,
      "sourceWidth": 115,
      "targetWidth": 116,
      "y0": 644.5,
      "y1": 524,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 244,
      "sourceWidth": 157,
      "targetWidth": 158,
      "y0": 780.5,
      "y1": 858.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 170,
      "sourceWidth": 110,
      "targetWidth": 110.5,
      "y0": 521,
      "y1": 413.75,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 9,
      "sourceWidth": 6,
      "targetWidth": 6,
      "y0": 579,
      "y1": 699,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "interest",
      "target": "net_profit",
      "value": 13,
      "sourceWidth": 8,
      "targetWidth": 8.5,
      "y0": 510,
      "y1": 473.25,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#8ec88e"
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 171,
      "sourceWidth": 110.5,
      "targetWidth": 110.5,
      "y0": 834.75,
      "y1": 883.75,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 37,
      "sourceWidth": 24,
      "targetWidth": 23.5,
      "y0": 902,
      "y1": 1096.25,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 35,
      "sourceWidth": 23.5,
      "targetWidth": 23,
      "y0": 925.75,
      "y1": 1264.5,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#de7878"
    }
  ],
  "layout": {
    "nodes": {
      "china": {
        "x": 364.5,
        "y": 465,
        "width": 73,
        "height": 95
      },
      "singapore": {
        "x": 364.5,
        "y": 679,
        "width": 73,
        "height": 200
      },
      "taiwan": {
        "x": 364.5,
        "y": 1003,
        "width": 73,
        "height": 57
      },
      "united_states": {
        "x": 364.5,
        "y": 1176,
        "width": 73,
        "height": 4
      },
      "other": {
        "x": 364.5,
        "y": 1296,
        "width": 73,
        "height": 24
      },
      "revenue": {
        "x": 831.5,
        "y": 666,
        "width": 73,
        "height": 377
      },
      "gross_profit": {
        "x": 1296,
        "y": 587,
        "width": 73,
        "height": 272
      },
      "cost_of_revenue": {
        "x": 1299,
        "y": 1039,
        "width": 73,
        "height": 105
      },
      "operating_profit": {
        "x": 1766.5,
        "y": 466,
        "width": 73,
        "height": 116
      },
      "operating_expenses": {
        "x": 1766.5,
        "y": 779.5,
        "width": 73,
        "height": 158
      },
      "net_profit": {
        "x": 2233,
        "y": 358.5,
        "width": 73,
        "height": 119
      },
      "interest": {
        "x": 2123.5,
        "y": 506,
        "width": 73,
        "height": 8
      },
      "tax": {
        "x": 2233,
        "y": 696,
        "width": 73,
        "height": 6
      },
      "rnd": {
        "x": 2233,
        "y": 828.5,
        "width": 73,
        "height": 110.5
      },
      "sm": {
        "x": 2233,
        "y": 1084.5,
        "width": 73,
        "height": 23.5
      },
      "ga": {
        "x": 2233,
        "y": 1253,
        "width": 73,
        "height": 23
      }
    },
    "labels": {
      "china": {
        "blocks": [
          {
            "x": 401,
            "top": 369,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#3c78bc"
              },
              {
                "text": "+91% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 331,
            "top": 491,
            "anchor": "end",
            "lines": [
              {
                "text": "China",
                "size": 39,
                "weight": 700,
                "color": "#3c78bc"
              }
            ]
          }
        ]
      },
      "singapore": {
        "blocks": [
          {
            "x": 401,
            "top": 583,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#3c78bc"
              },
              {
                "text": "+228% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 340,
            "top": 757.5,
            "anchor": "end",
            "lines": [
              {
                "text": "Singapore",
                "size": 39,
                "weight": 700,
                "color": "#3c78bc"
              }
            ]
          }
        ]
      },
      "taiwan": {
        "blocks": [
          {
            "x": 401,
            "top": 906,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#3c78bc"
              },
              {
                "text": "+131% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 331,
            "top": 1010,
            "anchor": "end",
            "lines": [
              {
                "text": "Taiwan",
                "size": 39,
                "weight": 700,
                "color": "#3c78bc"
              }
            ]
          }
        ]
      },
      "united_states": {
        "blocks": [
          {
            "x": 401,
            "top": 1078,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#3c78bc"
              },
              {
                "text": "(57%) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 331,
            "top": 1156.5,
            "anchor": "end",
            "lines": [
              {
                "text": "United States",
                "size": 39,
                "weight": 700,
                "color": "#3c78bc"
              }
            ]
          }
        ]
      },
      "other": {
        "blocks": [
          {
            "x": 401,
            "top": 1199,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#3c78bc"
              },
              {
                "text": "+355% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 325,
            "top": 1286.5,
            "anchor": "end",
            "lines": [
              {
                "text": "Other",
                "size": 39,
                "weight": 700,
                "color": "#3c78bc"
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 871,
            "top": 520,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Revenue",
                "size": 39,
                "weight": 700,
                "color": "#4a77b7"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#4a77b7"
              },
              {
                "text": "+154% Y/Y",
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
            "x": 1332,
            "top": 402,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Gross profit",
                "size": 39,
                "weight": 700,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#008f51"
              },
              {
                "text": "72% margin",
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
      "cost_of_revenue": {
        "blocks": [
          {
            "x": 1337,
            "top": 1160,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Cost of",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              },
              {
                "text": "revenue",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 32,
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
            "x": 1805,
            "top": 280,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Operating profit",
                "size": 39,
                "weight": 700,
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
                "text": "+8pp Y/Y",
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
            "x": 1805,
            "top": 954,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Operating",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              },
              {
                "text": "expenses",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 32,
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
            "x": 2428,
            "top": 348,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Net profit",
                "size": 39,
                "weight": 700,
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
                "text": "(8pp) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "interest": {
        "blocks": [
          {
            "x": 2162,
            "top": 531,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Interest",
                "size": 32,
                "weight": 700,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 32,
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
            "x": 2428,
            "top": 663,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Tax",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 32,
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
            "x": 2428,
            "top": 815,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "R&D",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 32,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "29% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(5pp) Y/Y",
                "size": 27,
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
            "x": 2428,
            "top": 1021,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "S&M",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 32,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "6% of revenue",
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
      "ga": {
        "blocks": [
          {
            "x": 2428,
            "top": 1227,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "G&A",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 32,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "6% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(3pp) Y/Y",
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
  "rasterAnnotations": [
    {
      "href": "data/assets/raster-annotations/astera-labs/company-logo-q2-fy26.png",
      "x": 535,
      "y": 250,
      "width": 662,
      "height": 167,
      "clearance": true
    }
  ],
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "titleColor": "#155077",
    "noteColor": "#666666",
    "allowRasterAnnotations": true,
    "interfaceAudit": {
      "mode": "error"
    },
    "palette": {
      "source": {
        "node": "#4c77b7",
        "label": "#3c78bc"
      },
      "hub": {
        "node": "#4c77b7",
        "label": "#4a77b7"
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
    "type": {
      "name": 39,
      "value": 39,
      "note": 27,
      "lineGap": 6
    }
  },
  "i18n": {
    "zh": {
      "name": "Astera Labs · 2026 财年第三季度",
      "meta": {
        "title": "Astera Labs 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "titleSize": 114
      },
      "nodes": {
        "china": {
          "label": "中国",
          "notes": [
            "同比 +91%"
          ]
        },
        "singapore": {
          "label": "新加坡",
          "notes": [
            "同比 +228%"
          ]
        },
        "taiwan": {
          "label": "台湾",
          "notes": [
            "同比 +131%"
          ]
        },
        "united_states": {
          "label": "美国",
          "notes": [
            "同比 (57%)"
          ]
        },
        "other": {
          "label": "其他",
          "notes": [
            "同比 +355%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +154%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 72%",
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
            "利润率 31%",
            "同比 +8 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 31%",
            "同比 (8 个百分点)"
          ]
        },
        "interest": {
          "label": "利息",
          "notes": []
        },
        "tax": {
          "label": "所得税",
          "notes": []
        },
        "rnd": {
          "label": "研发",
          "notes": [
            "占收入 29%",
            "同比 (5 个百分点)"
          ]
        },
        "sm": {
          "label": "销售及营销",
          "notes": [
            "占收入 6%",
            "同比 (0 个百分点)"
          ]
        },
        "ga": {
          "label": "一般及行政",
          "notes": [
            "占收入 6%",
            "同比 (3 个百分点)"
          ]
        }
      },
      "layout": {
        "labels": {
          "china": {
            "blocks": [
              {
                "x": 401,
                "top": 369,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#3c78bc"
                  },
                  {
                    "text": "同比 +91%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 331,
                "top": 491,
                "anchor": "end",
                "lines": [
                  {
                    "text": "中国",
                    "size": 39,
                    "weight": 700,
                    "color": "#3c78bc"
                  }
                ]
              }
            ]
          },
          "singapore": {
            "blocks": [
              {
                "x": 401,
                "top": 583,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#3c78bc"
                  },
                  {
                    "text": "同比 +228%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 340,
                "top": 757.5,
                "anchor": "end",
                "lines": [
                  {
                    "text": "新加坡",
                    "size": 39,
                    "weight": 700,
                    "color": "#3c78bc"
                  }
                ]
              }
            ]
          },
          "taiwan": {
            "blocks": [
              {
                "x": 401,
                "top": 906,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#3c78bc"
                  },
                  {
                    "text": "同比 +131%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 331,
                "top": 1010,
                "anchor": "end",
                "lines": [
                  {
                    "text": "台湾",
                    "size": 39,
                    "weight": 700,
                    "color": "#3c78bc"
                  }
                ]
              }
            ]
          },
          "united_states": {
            "blocks": [
              {
                "x": 401,
                "top": 1078,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#3c78bc"
                  },
                  {
                    "text": "同比 (57%)",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 331,
                "top": 1156.5,
                "anchor": "end",
                "lines": [
                  {
                    "text": "美国",
                    "size": 39,
                    "weight": 700,
                    "color": "#3c78bc"
                  }
                ]
              }
            ]
          },
          "other": {
            "blocks": [
              {
                "x": 401,
                "top": 1199,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#3c78bc"
                  },
                  {
                    "text": "同比 +355%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 325,
                "top": 1286.5,
                "anchor": "end",
                "lines": [
                  {
                    "text": "其他",
                    "size": 39,
                    "weight": 700,
                    "color": "#3c78bc"
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 871,
                "top": 520,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "收入",
                    "size": 39,
                    "weight": 700,
                    "color": "#4a77b7"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#4a77b7"
                  },
                  {
                    "text": "同比 +154%",
                    "size": 26,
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
                "x": 1332,
                "top": 402,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 39,
                    "weight": 700,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#008f51"
                  },
                  {
                    "text": "利润率 72%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 26,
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
                "x": 1337,
                "top": 1160,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "收入",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  },
                  {
                    "text": "成本",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 32,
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
                "x": 1805,
                "top": 280,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 39,
                    "weight": 700,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#008f51"
                  },
                  {
                    "text": "利润率 31%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +8 个百分点",
                    "size": 26,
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
                "x": 1805,
                "top": 954,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "营业",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  },
                  {
                    "text": "费用",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 32,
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
                "x": 2428,
                "top": 348,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 39,
                    "weight": 700,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#008f51"
                  },
                  {
                    "text": "利润率 31%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (8 个百分点)",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "interest": {
            "blocks": [
              {
                "x": 2162,
                "top": 531,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "利息",
                    "size": 32,
                    "weight": 700,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 32,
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
                "x": 2428,
                "top": 663,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "所得税",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 32,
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
                "x": 2428,
                "top": 815,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "研发",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 29%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (5 个百分点)",
                    "size": 26,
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
                "x": 2428,
                "top": 1021,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "销售及营销",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 6%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (0 个百分点)",
                    "size": 26,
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
                "x": 2428,
                "top": 1227,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "一般及行政",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 6%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (3 个百分点)",
                    "size": 26,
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
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
