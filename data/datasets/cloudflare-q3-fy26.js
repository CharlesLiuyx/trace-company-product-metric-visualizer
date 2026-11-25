(function () {
  const d = {
  "key": "cloudflare-q3-fy26",
  "name": "Cloudflare · Q3 FY26",
  "company": "Cloudflare",
  "meta": {
    "company": "Cloudflare",
    "title": "Cloudflare Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Quarter ended Sep. 30, 2026",
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/cloudflare-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334,
    "titleY": 197,
    "titleSize": 123,
    "titleWeight": 800,
    "periodX": -1000,
    "periodY": -1000,
    "periodNoteY": -950,
    "hidePeriodStamp": true,
    "titleTextLength": 2372
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "titleColor": "#155077",
    "subtitleColor": "#707070",
    "noteColor": "#707070",
    "palette": {
      "source": {
        "node": "#f48120",
        "label": "#f38120"
      },
      "hub": {
        "node": "#f48120",
        "label": "#f38120"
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
      "source": "#f2bf93",
      "hub": "#f2bf93",
      "profit": "#99cd99",
      "cost": "#e08585"
    },
    "linkOpacity": 1,
    "type": {
      "name": 40,
      "value": 39,
      "note": 28,
      "lineGap": 8
    },
    "allowRasterAnnotations": true,
    "interfaceAudit": {
      "mode": "error"
    }
  },
  "nodes": [
    {
      "id": "united_states",
      "label": "United States",
      "value": 407.912,
      "type": "source",
      "notes": [
        "+44% Y/Y"
      ],
      "col": 0,
      "order": 0
    },
    {
      "id": "emea",
      "label": "EMEA",
      "value": 202.235,
      "type": "source",
      "notes": [
        "+32% Y/Y"
      ],
      "col": 0,
      "order": 1
    },
    {
      "id": "apac",
      "label": "APAC",
      "value": 111.655,
      "type": "source",
      "notes": [
        "+32% Y/Y"
      ],
      "col": 0,
      "order": 2
    },
    {
      "id": "other",
      "label": "Other",
      "value": 60.711,
      "type": "source",
      "notes": [
        "+46% Y/Y"
      ],
      "col": 0,
      "order": 3
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 782.513,
      "type": "hub",
      "notes": [
        "+39% Y/Y"
      ],
      "col": 1,
      "order": 0
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 557.234,
      "type": "profit",
      "notes": [
        "71% margin",
        "(3pp) Y/Y"
      ],
      "col": 2,
      "order": 0
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 225.279,
      "type": "cost",
      "notes": [],
      "col": 2,
      "order": 1
    },
    {
      "id": "operating_loss",
      "label": "Operating loss",
      "value": 67.926,
      "type": "cost",
      "notes": [
        "(9%) margin",
        "(2pp) Y/Y"
      ],
      "col": 3,
      "order": 0
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 625.16,
      "type": "cost",
      "notes": [],
      "col": 4,
      "order": 0
    },
    {
      "id": "sm",
      "label": "S&M",
      "value": 337.987,
      "type": "cost",
      "notes": [
        "43% of revenue",
        "+1pp Y/Y"
      ],
      "col": 5,
      "order": 0
    },
    {
      "id": "rnd",
      "label": "R&D",
      "value": 168.204,
      "type": "cost",
      "notes": [
        "21% of revenue",
        "(0pp) Y/Y"
      ],
      "col": 5,
      "order": 1
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 107.951,
      "type": "cost",
      "notes": [
        "14% of revenue",
        "(3pp) Y/Y"
      ],
      "col": 5,
      "order": 2
    },
    {
      "id": "restructuring",
      "label": "Restructuring",
      "value": 11.018,
      "type": "cost",
      "notes": [
        "1% of revenue",
        "+1pp Y/Y"
      ],
      "col": 5,
      "order": 3
    }
  ],
  "links": [
    {
      "source": "united_states",
      "target": "revenue",
      "value": 407.912,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 180,
      "targetWidth": 180,
      "linkTint": "#f2bf93"
    },
    {
      "source": "emea",
      "target": "revenue",
      "value": 202.235,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 89,
      "targetWidth": 89,
      "linkTint": "#f2bf93"
    },
    {
      "source": "apac",
      "target": "revenue",
      "value": 111.655,
      "sourceOrder": 0,
      "targetOrder": 2,
      "sourceWidth": 49,
      "targetWidth": 49,
      "linkTint": "#f2bf93"
    },
    {
      "source": "other",
      "target": "revenue",
      "value": 60.711,
      "sourceOrder": 0,
      "targetOrder": 3,
      "sourceWidth": 28,
      "targetWidth": 28,
      "linkTint": "#f2bf93"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 557.234,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 245,
      "targetWidth": 245,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 225.279,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 101,
      "targetWidth": 100,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 557.234,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 245,
      "targetWidth": 246,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_loss",
      "target": "operating_expenses",
      "value": 67.926,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 30,
      "targetWidth": 31,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 337.987,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 148,
      "targetWidth": 150,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 168.204,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 75,
      "targetWidth": 74,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 107.951,
      "sourceOrder": 2,
      "targetOrder": 0,
      "sourceWidth": 48,
      "targetWidth": 49,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "restructuring",
      "value": 11.018,
      "sourceOrder": 3,
      "targetOrder": 0,
      "sourceWidth": 6,
      "targetWidth": 5,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "scale": 0.442,
    "nodes": {
      "united_states": {
        "x": 403,
        "y": 375,
        "width": 73,
        "height": 180
      },
      "emea": {
        "x": 403,
        "y": 682,
        "width": 73,
        "height": 89
      },
      "apac": {
        "x": 403,
        "y": 899,
        "width": 73,
        "height": 49
      },
      "other": {
        "x": 403,
        "y": 1080,
        "width": 73,
        "height": 28
      },
      "revenue": {
        "x": 870,
        "y": 590,
        "width": 73,
        "height": 346
      },
      "gross_profit": {
        "x": 1352,
        "y": 476,
        "width": 73,
        "height": 245
      },
      "cost_of_revenue": {
        "x": 1352,
        "y": 931,
        "width": 73,
        "height": 100
      },
      "operating_loss": {
        "x": 1592,
        "y": 942,
        "width": 73,
        "height": 30
      },
      "operating_expenses": {
        "x": 1805,
        "y": 590,
        "width": 73,
        "height": 277
      },
      "sm": {
        "x": 2271,
        "y": 420,
        "width": 73,
        "height": 150
      },
      "rnd": {
        "x": 2271,
        "y": 738,
        "width": 73,
        "height": 74
      },
      "ga": {
        "x": 2271,
        "y": 964,
        "width": 73,
        "height": 49
      },
      "restructuring": {
        "x": 2271,
        "y": 1180,
        "width": 73,
        "height": 5
      }
    },
    "labels": {
      "united_states": {
        "blocks": [
          {
            "x": 272,
            "top": 419,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "United",
                "size": 38,
                "weight": 800
              },
              {
                "text": "States",
                "size": 38,
                "weight": 800
              }
            ]
          },
          {
            "x": 440,
            "top": 283,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+44% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "emea": {
        "blocks": [
          {
            "x": 274,
            "top": 703.5,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "EMEA",
                "size": 38,
                "weight": 800
              }
            ]
          },
          {
            "x": 440,
            "top": 590,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+32% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "apac": {
        "blocks": [
          {
            "x": 276,
            "top": 900.5,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "APAC",
                "size": 38,
                "weight": 800
              }
            ]
          },
          {
            "x": 440,
            "top": 806,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+32% Y/Y",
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
            "x": 279,
            "top": 1071,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Other",
                "size": 38,
                "weight": 800
              }
            ]
          },
          {
            "x": 440,
            "top": 989,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+46% Y/Y",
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
            "x": 905,
            "top": 445,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Revenue",
                "size": 39,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              },
              {
                "text": "+39% Y/Y",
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
            "x": 1393,
            "top": 294,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Gross profit",
                "size": 39,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              },
              {
                "text": "71% margin",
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
            "x": 1388,
            "top": 1052,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Cost of",
                "size": 39,
                "weight": 800
              },
              {
                "text": "revenue",
                "size": 39,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              }
            ]
          }
        ]
      },
      "operating_loss": {
        "blocks": [
          {
            "x": 1636,
            "top": 994,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating",
                "size": 39,
                "weight": 800
              },
              {
                "text": "loss",
                "size": 39,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              },
              {
                "text": "(9%) margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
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
      "operating_expenses": {
        "blocks": [
          {
            "x": 1845,
            "top": 431,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating",
                "size": 39,
                "weight": 800
              },
              {
                "text": "expenses",
                "size": 39,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 38,
                "weight": 400
              }
            ]
          }
        ]
      },
      "sm": {
        "blocks": [
          {
            "x": 2456,
            "top": 440,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "S&M",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              },
              {
                "text": "43% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+1pp Y/Y",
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
            "x": 2456,
            "top": 706,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "R&D",
                "size": 31,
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
                "text": "(0pp) Y/Y",
                "size": 28,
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
            "x": 2456,
            "top": 936,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "G&A",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              },
              {
                "text": "14% of revenue",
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
      "restructuring": {
        "blocks": [
          {
            "x": 2456,
            "top": 1154,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Restructuring",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              },
              {
                "text": "1% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+1pp Y/Y",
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
  "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\" fill=\"#ffffff\"><rect data-annotation-clearance=\"\" x=\"110\" y=\"1154\" width=\"165\" height=\"165\" rx=\"42\" fill=\"#f38120\"/><rect data-annotation-clearance=\"\" x=\"278\" y=\"1152\" width=\"346\" height=\"165\" rx=\"34\" fill=\"#f38120\"/><text x=\"192\" y=\"1209\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" >DBNR</text><text x=\"192\" y=\"1250\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" data-operating-metric=\"dbnr\">122%</text><text x=\"192\" y=\"1289\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"400\" >+3pp Y/Y</text><text x=\"451\" y=\"1226\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" >Customers &gt; $100K</text><text x=\"397\" y=\"1268\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" data-operating-metric=\"customers_over_100k\">5,006</text><text x=\"502\" y=\"1268\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" >+25% Y/Y</text><text x=\"367\" y=\"1355\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"400\" fill=\"#666666\">DBNR = Dollar Based Net Retention</text></g>",
  "rasterAnnotations": [
    {
      "src": "data/assets/raster-annotations/cloudflare/cloud-q2-fy26.png",
      "x": 917,
      "y": 212,
      "width": 263,
      "height": 120
    },
    {
      "src": "data/assets/raster-annotations/cloudflare/wordmark-q2-fy26.png",
      "x": 639,
      "y": 349,
      "width": 553,
      "height": 46
    }
  ],
  "operatingMetrics": [
    {
      "id": "dbnr",
      "value": "122",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "122%"
    },
    {
      "id": "customers_over_100k",
      "value": "5006",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "5,006"
    }
  ],
  "i18n": {
    "zh": {
      "name": "Cloudflare · 2026 财年第三季度",
      "meta": {
        "title": "Cloudflare 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月 30 日",
        "titleSize": 112,
        "titleTextLength": 1580
      },
      "nodes": {
        "united_states": {
          "label": "美国",
          "notes": [
            "同比 +44%"
          ]
        },
        "emea": {
          "label": "欧洲、中东和非洲",
          "notes": [
            "同比 +32%"
          ]
        },
        "apac": {
          "label": "亚太",
          "notes": [
            "同比 +32%"
          ]
        },
        "other": {
          "label": "其他",
          "notes": [
            "同比 +46%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +39%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 71%",
            "同比 −3 个百分点"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本",
          "notes": []
        },
        "operating_loss": {
          "label": "营业亏损",
          "notes": [
            "利润率 (9%)",
            "同比 −2 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "sm": {
          "label": "销售与营销",
          "notes": [
            "占收入 43%",
            "同比 +1 个百分点"
          ]
        },
        "rnd": {
          "label": "研发",
          "notes": [
            "占收入 21%",
            "同比 0 个百分点"
          ]
        },
        "ga": {
          "label": "管理费用",
          "notes": [
            "占收入 14%",
            "同比 −3 个百分点"
          ]
        },
        "restructuring": {
          "label": "重组费用",
          "notes": [
            "占收入 1%",
            "同比 +1 个百分点"
          ]
        }
      },
      "layout": {
        "labels": {
          "united_states": {
            "blocks": [
              {
                "x": 272,
                "top": 442,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "美国",
                    "size": 38,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 440,
                "top": 283,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +44%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "emea": {
            "blocks": [
              {
                "x": 274,
                "top": 680.5,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "欧洲、中东",
                    "size": 38,
                    "weight": 800
                  },
                  {
                    "text": "和非洲",
                    "size": 38,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 440,
                "top": 590,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +32%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "apac": {
            "blocks": [
              {
                "x": 276,
                "top": 900.5,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "亚太",
                    "size": 38,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 440,
                "top": 806,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +32%",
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
                "x": 279,
                "top": 1071,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "其他",
                    "size": 38,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 440,
                "top": 989,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +46%",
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
                "x": 905,
                "top": 445,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "收入",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "同比 +39%",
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
                "x": 1393,
                "top": 294,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "利润率 71%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 −3 个百分点",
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
                "x": 1388,
                "top": 1052,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "收入",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "成本",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "operating_loss": {
            "blocks": [
              {
                "x": 1636,
                "top": 994,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "亏损",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "利润率 (9%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 −2 个百分点",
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
                "x": 1845,
                "top": 431,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "费用",
                    "size": 39,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "sm": {
            "blocks": [
              {
                "x": 2456,
                "top": 440,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "销售与营销",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  },
                  {
                    "text": "占收入 43%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +1 个百分点",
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
                "x": 2456,
                "top": 706,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "研发",
                    "size": 31,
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
                    "text": "同比 0 个百分点",
                    "size": 28,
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
                "x": 2456,
                "top": 936,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "管理费用",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  },
                  {
                    "text": "占收入 14%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 −3 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "restructuring": {
            "blocks": [
              {
                "x": 2456,
                "top": 1154,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "重组费用",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  },
                  {
                    "text": "占收入 1%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +1 个百分点",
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
      "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\" fill=\"#ffffff\"><rect data-annotation-clearance=\"\" x=\"110\" y=\"1154\" width=\"165\" height=\"165\" rx=\"42\" fill=\"#f38120\"/><rect data-annotation-clearance=\"\" x=\"278\" y=\"1152\" width=\"346\" height=\"165\" rx=\"34\" fill=\"#f38120\"/><text x=\"192\" y=\"1209\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" >DBNR</text><text x=\"192\" y=\"1250\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" data-operating-metric=\"dbnr\">122%</text><text x=\"192\" y=\"1289\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"400\" >同比 +3 个百分点</text><text x=\"451\" y=\"1226\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"800\" >年化收入超 10 万美元的客户</text><text x=\"397\" y=\"1268\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" data-operating-metric=\"customers_over_100k\">5,006</text><text x=\"502\" y=\"1268\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" >同比 +25%</text><text x=\"367\" y=\"1355\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"400\" fill=\"#666666\">DBNR = 美元净留存率</text></g>"
    }
  }
};
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
