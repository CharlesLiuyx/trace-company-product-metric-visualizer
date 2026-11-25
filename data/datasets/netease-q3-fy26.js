(function () {
  const d = {
  "key": "netease-q3-fy26",
  "name": "NetEase · Q3 FY26",
  "company": "NetEase",
  "meta": {
    "company": "NetEase",
    "title": "NetEase Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Ending Sep. 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/netease-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334,
    "titleY": 198,
    "titleSize": 128,
    "titleWeight": 800,
    "hidePeriodStamp": true
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "nodeWidth": 72,
    "background": "#f2f2f2",
    "allowRasterAnnotations": true,
    "titleColor": "#155077",
    "subtitleColor": "#707070",
    "noteColor": "#707070",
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
        "label": "#038f51"
      },
      "cost": {
        "node": "#cc0000",
        "label": "#941100"
      }
    },
    "linkTint": {
      "source": "#858585",
      "hub": null,
      "profit": "#99cd99",
      "cost": "#e08585"
    },
    "linkOpacity": 1,
    "interfaceAudit": {
      "mode": "error"
    }
  },
  "nodes": [
    {
      "id": "games",
      "label": "Games and related value-added services",
      "value": 3.4,
      "notes": [
        "(2%) Y/Y",
        "74% gross margin"
      ],
      "type": "source",
      "col": 0,
      "order": 0,
      "color": "#000000",
      "labelColor": "#000000"
    },
    {
      "id": "cloud_music",
      "label": "Cloud Music",
      "value": 0.2903,
      "notes": [
        "(0%) Y/Y",
        "32% gross margin"
      ],
      "type": "source",
      "col": 0,
      "order": 1,
      "color": "#000000",
      "labelColor": "#000000"
    },
    {
      "id": "youdao",
      "label": "Youdao",
      "value": 0.2131,
      "notes": [
        "(12%) Y/Y",
        "49% gross margin"
      ],
      "type": "source",
      "col": 0,
      "order": 2,
      "color": "#000000",
      "labelColor": "#000000"
    },
    {
      "id": "innovative_businesses",
      "label": "Innovative Businesses & Others",
      "value": 0.2297,
      "notes": [
        "+7% Y/Y",
        "44% gross margin"
      ],
      "type": "source",
      "col": 0,
      "order": 3,
      "color": "#000000",
      "labelColor": "#000000"
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 4.154284,
      "notes": [
        "(2%) Y/Y"
      ],
      "type": "hub",
      "col": 1,
      "order": 0,
      "color": "#000000",
      "labelColor": "#000000"
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 2.840633,
      "notes": [
        "68% margin",
        "+4pp Y/Y"
      ],
      "type": "profit",
      "col": 2,
      "order": 0,
      "color": "#2ca02c",
      "labelColor": "#038f51"
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 1.313651,
      "type": "cost",
      "col": 2,
      "order": 1,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 1.406197,
      "notes": [
        "34% margin",
        "+6pp Y/Y"
      ],
      "type": "profit",
      "col": 3,
      "order": 0,
      "color": "#2ca02c",
      "labelColor": "#038f51"
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 1.434436,
      "type": "cost",
      "col": 3,
      "order": 1,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "other",
      "label": "Other",
      "value": 0.142798,
      "type": "profit",
      "col": 4,
      "order": 0,
      "valueText": "$142.798M",
      "color": "#2ca02c",
      "labelColor": "#038f51"
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 1.273061,
      "notes": [
        "31% margin",
        "(0pp) Y/Y"
      ],
      "type": "profit",
      "col": 5,
      "order": 0,
      "color": "#2ca02c",
      "labelColor": "#038f51"
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 0.275934,
      "type": "cost",
      "col": 5,
      "order": 1,
      "valueText": "($275.934M)",
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "rnd",
      "label": "R&D",
      "value": 0.700158,
      "notes": [
        "17% of revenue",
        "+1pp Y/Y"
      ],
      "type": "cost",
      "col": 5,
      "order": 2,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "sm",
      "label": "S&M",
      "value": 0.610136,
      "notes": [
        "15% of revenue",
        "(1pp) Y/Y"
      ],
      "type": "cost",
      "col": 5,
      "order": 3,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 0.124142,
      "notes": [
        "3% of revenue",
        "(1pp) Y/Y"
      ],
      "type": "cost",
      "col": 5,
      "order": 4,
      "color": "#cc0000",
      "labelColor": "#941100"
    }
  ],
  "links": [
    {
      "source": "games",
      "target": "revenue",
      "value": 3.4,
      "sourceWidth": 276,
      "targetWidth": 275,
      "y0": 624.0,
      "y1": 812.5,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "cloud_music",
      "target": "revenue",
      "value": 0.2903,
      "sourceWidth": 23,
      "targetWidth": 23,
      "y0": 903.5,
      "y1": 961.5,
      "sourceOrder": 0,
      "targetOrder": 1
    },
    {
      "source": "youdao",
      "target": "revenue",
      "value": 0.2131,
      "sourceWidth": 18,
      "targetWidth": 18,
      "y0": 1063.0,
      "y1": 982.0,
      "sourceOrder": 0,
      "targetOrder": 2
    },
    {
      "source": "innovative_businesses",
      "target": "revenue",
      "value": 0.2297,
      "sourceWidth": 19,
      "targetWidth": 19,
      "y0": 1214.5,
      "y1": 1000.5,
      "sourceOrder": 0,
      "targetOrder": 3
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 2.840633,
      "sourceWidth": 230,
      "targetWidth": 229,
      "y0": 790.0,
      "y1": 682.5,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 1.313651,
      "sourceWidth": 105,
      "targetWidth": 105,
      "y0": 957.5,
      "y1": 1067.5,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 1.406197,
      "sourceWidth": 114,
      "targetWidth": 114,
      "y0": 625.0,
      "y1": 505.0,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 1.434436,
      "sourceWidth": 115,
      "targetWidth": 116,
      "y0": 739.5,
      "y1": 846.0,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 1.130263,
      "sourceWidth": 91,
      "targetWidth": 92,
      "y0": 493.5,
      "y1": 389.0,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 0.275934,
      "sourceWidth": 23,
      "targetWidth": 22,
      "y0": 550.5,
      "y1": 694.0,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "other",
      "target": "net_profit",
      "value": 0.142798,
      "sourceWidth": 11,
      "targetWidth": 11,
      "y0": 509.5,
      "y1": 440.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "curve": {
        "c1x": 2333,
        "c2x": 2333
      }
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 0.700158,
      "sourceWidth": 57,
      "targetWidth": 57,
      "y0": 816.5,
      "y1": 901.5,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 0.610136,
      "sourceWidth": 50,
      "targetWidth": 49,
      "y0": 870.0,
      "y1": 1087.5,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 0.124142,
      "sourceWidth": 9,
      "targetWidth": 11,
      "y0": 899.5,
      "y1": 1263.5,
      "sourceOrder": 2,
      "targetOrder": 0
    }
  ],
  "rasterAnnotations": [
    {
      "key": "company-wordmark",
      "href": "data/assets/raster-annotations/netease/company-wordmark.png",
      "x": 684.0,
      "y": 248.0,
      "width": 538.0,
      "height": 130.0
    },
    {
      "key": "business-games-cluster",
      "href": "data/assets/raster-annotations/netease/business-games-cluster.png",
      "x": 1.0,
      "y": 374.0,
      "width": 468.0,
      "height": 337.0
    },
    {
      "key": "business-cloud-music",
      "href": "data/assets/raster-annotations/netease/business-cloud-music.png",
      "x": 146.0,
      "y": 793.0,
      "width": 255.0,
      "height": 122.0
    },
    {
      "key": "business-youdao-wordmark",
      "href": "data/assets/raster-annotations/netease/business-youdao-wordmark.png",
      "x": 124.0,
      "y": 969.3,
      "width": 314.0,
      "height": 98.4
    },
    {
      "key": "business-innovative-cluster",
      "href": "data/assets/raster-annotations/netease/business-innovative-cluster.png",
      "x": 53.0,
      "y": 1155.0,
      "width": 153.0,
      "height": 142.0
    }
  ],
  "layout": {
    "scale": 81,
    "nodes": {
      "games": {
        "x": 491,
        "y": 486,
        "width": 72,
        "height": 276
      },
      "cloud_music": {
        "x": 491,
        "y": 892,
        "width": 72,
        "height": 23
      },
      "youdao": {
        "x": 491,
        "y": 1054,
        "width": 72,
        "height": 18
      },
      "innovative_businesses": {
        "x": 491,
        "y": 1205,
        "width": 72,
        "height": 19
      },
      "revenue": {
        "x": 958,
        "y": 675,
        "width": 72,
        "height": 335
      },
      "gross_profit": {
        "x": 1425,
        "y": 568,
        "width": 72,
        "height": 229
      },
      "cost_of_revenue": {
        "x": 1425,
        "y": 1015,
        "width": 72,
        "height": 105
      },
      "operating_profit": {
        "x": 1893,
        "y": 448,
        "width": 72,
        "height": 114
      },
      "operating_expenses": {
        "x": 1893,
        "y": 788,
        "width": 72,
        "height": 116
      },
      "other": {
        "x": 2233,
        "y": 504,
        "width": 72,
        "height": 11
      },
      "net_profit": {
        "x": 2359,
        "y": 343,
        "width": 72,
        "height": 103
      },
      "tax": {
        "x": 2359,
        "y": 683,
        "width": 72,
        "height": 22
      },
      "rnd": {
        "x": 2359,
        "y": 873,
        "width": 72,
        "height": 57
      },
      "sm": {
        "x": 2359,
        "y": 1063,
        "width": 72,
        "height": 49
      },
      "ga": {
        "x": 2359,
        "y": 1258,
        "width": 72,
        "height": 11
      }
    },
    "labels": {
      "games": {
        "blocks": [
          {
            "x": 469,
            "top": 390,
            "anchor": "start",
            "lineGap": 6,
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
                "color": "#707070"
              }
            ]
          },
          {
            "x": 147,
            "top": 713,
            "anchor": "start",
            "lineGap": 6,
            "lines": [
              {
                "text": "74% gross margin",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "cloud_music": {
        "blocks": [
          {
            "x": 469,
            "top": 798,
            "anchor": "start",
            "lineGap": 6,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "(0%) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          },
          {
            "x": 147,
            "top": 908,
            "anchor": "start",
            "lineGap": 6,
            "lines": [
              {
                "text": "32% gross margin",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "youdao": {
        "blocks": [
          {
            "x": 469,
            "top": 960,
            "anchor": "start",
            "lineGap": 6,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "(12%) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          },
          {
            "x": 147,
            "top": 1067,
            "anchor": "start",
            "lineGap": 6,
            "lines": [
              {
                "text": "49% gross margin",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "innovative_businesses": {
        "blocks": [
          {
            "x": 469,
            "top": 1108,
            "anchor": "start",
            "lineGap": 6,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+7% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          },
          {
            "x": 147,
            "top": 1296,
            "anchor": "start",
            "lineGap": 6,
            "lines": [
              {
                "text": "44% gross margin",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          },
          {
            "x": 321,
            "top": 1146.5,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Innovative",
                "size": 38,
                "weight": 800,
                "color": "#5a5a5a"
              },
              {
                "text": "Businesses",
                "size": 38,
                "weight": 800,
                "color": "#5a5a5a"
              },
              {
                "text": "& Others",
                "size": 38,
                "weight": 800,
                "color": "#5a5a5a"
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 988,
            "top": 527,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Revenue",
                "size": 38,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              },
              {
                "text": "(2%) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "gross_profit": {
        "blocks": [
          {
            "x": 1459,
            "top": 382,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Gross profit",
                "size": 38,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              },
              {
                "text": "68% margin",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              },
              {
                "text": "+4pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "cost_of_revenue": {
        "blocks": [
          {
            "x": 1460,
            "top": 1137,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Cost of",
                "size": 34,
                "weight": 800
              },
              {
                "text": "revenue",
                "size": 34,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 34,
                "weight": 400
              }
            ]
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1926,
            "top": 263,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Operating profit",
                "size": 38,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              },
              {
                "text": "34% margin",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              },
              {
                "text": "+6pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1927,
            "top": 921,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Operating",
                "size": 34,
                "weight": 800
              },
              {
                "text": "expenses",
                "size": 34,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 34,
                "weight": 400
              }
            ]
          }
        ]
      },
      "other": {
        "blocks": [
          {
            "x": 2272,
            "top": 532,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Other",
                "size": 29,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 29,
                "weight": 400
              }
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2539,
            "top": 312,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Net profit",
                "size": 38,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              },
              {
                "text": "31% margin",
                "size": 27,
                "weight": 400,
                "color": "#707070"
              },
              {
                "text": "(0pp) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "tax": {
        "blocks": [
          {
            "x": 2539,
            "top": 656,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "Tax",
                "size": 30,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400
              }
            ]
          }
        ]
      },
      "rnd": {
        "blocks": [
          {
            "x": 2539,
            "top": 861,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "R&D",
                "size": 30,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400
              },
              {
                "text": "17% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#707070"
              },
              {
                "text": "+1pp Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "sm": {
        "blocks": [
          {
            "x": 2539,
            "top": 1044,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "S&M",
                "size": 30,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400
              },
              {
                "text": "15% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#707070"
              },
              {
                "text": "(1pp) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      },
      "ga": {
        "blocks": [
          {
            "x": 2539,
            "top": 1224,
            "anchor": "middle",
            "lineGap": 6,
            "lines": [
              {
                "text": "G&A",
                "size": 30,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400
              },
              {
                "text": "3% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#707070"
              },
              {
                "text": "(1pp) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#707070"
              }
            ]
          }
        ]
      }
    }
  },
  "i18n": {
    "zh": {
      "name": "网易 · 2026 财年第三季度",
      "meta": {
        "title": "NetEase 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月"
      },
      "nodes": {
        "games": {
          "label": "游戏及相关增值服务",
          "notes": [
            "同比 (2%)",
            "毛利率 74%"
          ]
        },
        "cloud_music": {
          "label": "云音乐",
          "notes": [
            "同比 (0%)",
            "毛利率 32%"
          ]
        },
        "youdao": {
          "label": "有道",
          "notes": [
            "同比 (12%)",
            "毛利率 49%"
          ]
        },
        "innovative_businesses": {
          "label": "创新业务及其他",
          "notes": [
            "同比 +7%",
            "毛利率 44%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 (2%)"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 68%",
            "同比 +4 个百分点"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本"
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 34%",
            "同比 +6 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "运营费用"
        },
        "other": {
          "label": "其他"
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 31%",
            "同比 (0 个百分点)"
          ]
        },
        "tax": {
          "label": "税费"
        },
        "rnd": {
          "label": "研发",
          "notes": [
            "占收入 17%",
            "同比 +1 个百分点"
          ]
        },
        "sm": {
          "label": "销售与营销",
          "notes": [
            "占收入 15%",
            "同比 (1 个百分点)"
          ]
        },
        "ga": {
          "label": "管理费用",
          "notes": [
            "占收入 3%",
            "同比 (1 个百分点)"
          ]
        }
      },
      "layout": {
        "labels": {
          "games": {
            "blocks": [
              {
                "x": 469,
                "top": 390,
                "anchor": "start",
                "lineGap": 6,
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
                    "color": "#707070"
                  }
                ]
              },
              {
                "x": 147,
                "top": 713,
                "anchor": "start",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "毛利率 74%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "cloud_music": {
            "blocks": [
              {
                "x": 469,
                "top": 798,
                "anchor": "start",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 (0%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              },
              {
                "x": 147,
                "top": 908,
                "anchor": "start",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "毛利率 32%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "youdao": {
            "blocks": [
              {
                "x": 469,
                "top": 960,
                "anchor": "start",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 (12%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              },
              {
                "x": 147,
                "top": 1067,
                "anchor": "start",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "毛利率 49%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "innovative_businesses": {
            "blocks": [
              {
                "x": 469,
                "top": 1108,
                "anchor": "start",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +7%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              },
              {
                "x": 147,
                "top": 1296,
                "anchor": "start",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "毛利率 44%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              },
              {
                "x": 321,
                "top": 1169,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "创新业务",
                    "size": 38,
                    "weight": 800,
                    "color": "#5a5a5a"
                  },
                  {
                    "text": "及其他",
                    "size": 38,
                    "weight": 800,
                    "color": "#5a5a5a"
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 988,
                "top": 527,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "收入",
                    "size": 38,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "同比 (2%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "gross_profit": {
            "blocks": [
              {
                "x": 1459,
                "top": 382,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 38,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "利润率 68%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  },
                  {
                    "text": "同比 +4 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "cost_of_revenue": {
            "blocks": [
              {
                "x": 1460,
                "top": 1137,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "收入",
                    "size": 34,
                    "weight": 800
                  },
                  {
                    "text": "成本",
                    "size": 34,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1926,
                "top": 263,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 38,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "利润率 34%",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  },
                  {
                    "text": "同比 +6 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "x": 1927,
                "top": 921,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "运营",
                    "size": 34,
                    "weight": 800
                  },
                  {
                    "text": "费用",
                    "size": 34,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "other": {
            "blocks": [
              {
                "x": 2272,
                "top": 532,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "其他",
                    "size": 29,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 29,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2539,
                "top": 312,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 38,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "利润率 31%",
                    "size": 27,
                    "weight": 400,
                    "color": "#707070"
                  },
                  {
                    "text": "同比 (0 个百分点)",
                    "size": 27,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "tax": {
            "blocks": [
              {
                "x": 2539,
                "top": 656,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "税费",
                    "size": 30,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "rnd": {
            "blocks": [
              {
                "x": 2539,
                "top": 861,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "研发",
                    "size": 30,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400
                  },
                  {
                    "text": "占收入 17%",
                    "size": 27,
                    "weight": 400,
                    "color": "#707070"
                  },
                  {
                    "text": "同比 +1 个百分点",
                    "size": 27,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "sm": {
            "blocks": [
              {
                "x": 2539,
                "top": 1044,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "销售与营销",
                    "size": 30,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400
                  },
                  {
                    "text": "占收入 15%",
                    "size": 27,
                    "weight": 400,
                    "color": "#707070"
                  },
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 27,
                    "weight": 400,
                    "color": "#707070"
                  }
                ]
              }
            ]
          },
          "ga": {
            "blocks": [
              {
                "x": 2539,
                "top": 1224,
                "anchor": "middle",
                "lineGap": 6,
                "lines": [
                  {
                    "text": "管理费用",
                    "size": 30,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400
                  },
                  {
                    "text": "占收入 3%",
                    "size": 27,
                    "weight": 400,
                    "color": "#707070"
                  },
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 27,
                    "weight": 400,
                    "color": "#707070"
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
