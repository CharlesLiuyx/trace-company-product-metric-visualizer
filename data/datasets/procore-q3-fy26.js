(function () {
  const d = {
  "key": "procore-q3-fy26",
  "name": "Procore · Q3 FY26",
  "company": "Procore",
  "meta": {
    "company": "Procore",
    "title": "Procore Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Ending Sep. 2026",
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/procore-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334,
    "titleY": 199,
    "titleSize": 128,
    "titleWeight": 800,
    "titleTextLength": 2200,
    "hidePeriodStamp": true
  },
  "render": {
    "background": "#f2f2f2",
    "nodeRadius": 0,
    "interfaceAudit": {
      "mode": "error"
    },
    "titleColor": "#155077",
    "subtitleColor": "#666666",
    "noteColor": "#666666",
    "palette": {
      "source": {
        "node": "#000000",
        "label": "#ff3d00"
      },
      "hub": {
        "node": "#000000",
        "label": "#ff3800"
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
      "source": "#787878",
      "hub": "#787878",
      "profit": "#8ec88e",
      "cost": "#de7878"
    },
    "linkOpacity": 1,
    "type": {
      "name": 40,
      "value": 39,
      "note": 29,
      "lineGap": 8
    },
    "allowRasterAnnotations": true
  },
  "rasterAnnotations": [
    {
      "key": "procore-company-wordmark-q2-fy26",
      "href": "data/assets/raster-annotations/procore/company-wordmark-q2-fy26.png",
      "x": 530,
      "y": 260,
      "width": 670,
      "height": 120,
      "clearance": true
    }
  ],
  "annotationsSvg": "\n <g fill=\"#fff\" text-anchor=\"middle\" font-size=\"30\">\n  <rect x=\"72\" y=\"1154\" width=\"380\" height=\"166\" rx=\"35\" fill=\"#000\" data-annotation-clearance=\"true\"/>\n  <text x=\"229\" y=\"1251\" font-weight=\"800\">Gross retention</text>\n  <text x=\"386\" y=\"1251\" data-operating-metric=\"gross_retention\">95%</text>\n  <rect x=\"466\" y=\"1150\" width=\"413\" height=\"166\" rx=\"35\" fill=\"#000\" data-annotation-clearance=\"true\"/>\n  <text x=\"672\" y=\"1204\"><tspan font-weight=\"800\">Customers</tspan> &gt; $100K</text>\n  <text x=\"672\" y=\"1245\" data-operating-metric=\"customers_gt_100k\">2,968</text>\n  <text x=\"672\" y=\"1287\">+14% Y/Y</text>\n </g>",
  "operatingMetrics": [
    {
      "id": "gross_retention",
      "value": "95",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "95%"
    },
    {
      "id": "customers_gt_100k",
      "value": "2968",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "2,968"
    }
  ],
  "nodes": [
    {
      "id": "united_states",
      "label": "United States",
      "value": 337.327,
      "type": "source",
      "notes": [
        "+17% Y/Y"
      ],
      "col": 0,
      "order": 461
    },
    {
      "id": "rest_of_world",
      "label": "Rest of World",
      "value": 64.986,
      "type": "source",
      "notes": [
        "+30% Y/Y"
      ],
      "col": 0,
      "order": 1020
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 402.313,
      "type": "hub",
      "notes": [
        "+19% Y/Y"
      ],
      "col": 1,
      "order": 585
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 323.618,
      "type": "profit",
      "notes": [
        "80% margin",
        "+1pp Y/Y"
      ],
      "col": 2,
      "order": 460
    },
    {
      "id": "cost_of_revenue",
      "label": [
        "Cost of",
        "revenue"
      ],
      "value": 78.695,
      "type": "cost",
      "notes": [],
      "col": 2,
      "order": 1034
    },
    {
      "id": "operating_loss",
      "label": [
        "Operating",
        "loss"
      ],
      "value": -7.182,
      "type": "cost",
      "notes": [
        "(2%) margin",
        "+3pp Y/Y"
      ],
      "col": 3,
      "order": 920
    },
    {
      "id": "operating_expenses",
      "label": [
        "Operating",
        "expenses"
      ],
      "value": 330.8,
      "type": "cost",
      "notes": [],
      "col": 4,
      "order": 566
    },
    {
      "id": "sm",
      "label": "S&M",
      "value": 149.971,
      "type": "cost",
      "notes": [
        "37% of revenue",
        "(5pp) Y/Y"
      ],
      "col": 5,
      "order": 355
    },
    {
      "id": "rnd",
      "label": "R&D",
      "value": 108.481,
      "type": "cost",
      "notes": [
        "27% of revenue",
        "+1pp Y/Y"
      ],
      "col": 5,
      "order": 698
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 72.348,
      "type": "cost",
      "notes": [
        "18% of revenue",
        "+2pp Y/Y"
      ],
      "col": 5,
      "order": 989
    }
  ],
  "links": [
    {
      "source": "united_states",
      "target": "revenue",
      "value": 337.327,
      "sourceWidth": 277,
      "targetWidth": 277,
      "y0": 599.5,
      "y1": 723.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#787878"
    },
    {
      "source": "rest_of_world",
      "target": "revenue",
      "value": 64.986,
      "sourceWidth": 53,
      "targetWidth": 53,
      "y0": 1046.5,
      "y1": 888.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#787878"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 323.618,
      "sourceWidth": 265,
      "targetWidth": 266,
      "y0": 717.5,
      "y1": 593,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 78.695,
      "sourceWidth": 65,
      "targetWidth": 65,
      "y0": 882.5,
      "y1": 1066.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 323.618,
      "sourceWidth": 266,
      "targetWidth": 265,
      "y0": 593,
      "y1": 698.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_loss",
      "target": "operating_expenses",
      "value": 7.182,
      "sourceWidth": 6,
      "targetWidth": 6,
      "y0": 923,
      "y1": 834,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 149.971,
      "sourceWidth": 123,
      "targetWidth": 123,
      "y0": 627.5,
      "y1": 416.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 108.481,
      "sourceWidth": 89,
      "targetWidth": 88,
      "y0": 733.5,
      "y1": 742,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 72.348,
      "sourceWidth": 59,
      "targetWidth": 59,
      "y0": 807.5,
      "y1": 1018.5,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#de7878"
    }
  ],
  "layout": {
    "nodes": {
      "united_states": {
        "x": 368,
        "y": 461,
        "width": 72,
        "height": 277
      },
      "rest_of_world": {
        "x": 368,
        "y": 1020,
        "width": 72,
        "height": 53
      },
      "revenue": {
        "x": 835,
        "y": 585,
        "width": 72,
        "height": 330
      },
      "gross_profit": {
        "x": 1302,
        "y": 460,
        "width": 72,
        "height": 266
      },
      "cost_of_revenue": {
        "x": 1302,
        "y": 1034,
        "width": 72,
        "height": 65
      },
      "operating_loss": {
        "x": 1555,
        "y": 920,
        "width": 72,
        "height": 6
      },
      "operating_expenses": {
        "x": 1769,
        "y": 566,
        "width": 73,
        "height": 271
      },
      "sm": {
        "x": 2236,
        "y": 355,
        "width": 73,
        "height": 123
      },
      "rnd": {
        "x": 2236,
        "y": 698,
        "width": 73,
        "height": 88
      },
      "ga": {
        "x": 2236,
        "y": 989,
        "width": 73,
        "height": 59
      }
    },
    "labels": {
      "united_states": {
        "blocks": [
          {
            "x": 408,
            "top": 365,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+17% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 340,
            "top": 572,
            "anchor": "end",
            "lineGap": 8,
            "lines": [
              {
                "text": "United States",
                "size": 40,
                "weight": 800
              }
            ]
          }
        ]
      },
      "rest_of_world": {
        "blocks": [
          {
            "x": 410,
            "top": 925,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+30% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 340,
            "top": 1021,
            "anchor": "end",
            "lineGap": 8,
            "lines": [
              {
                "text": "Rest of World",
                "size": 40,
                "weight": 800
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 870,
            "top": 432,
            "anchor": "middle",
            "lineGap": 8,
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
                "text": "+19% Y/Y",
                "size": 29,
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
            "x": 1337,
            "top": 272,
            "anchor": "middle",
            "lineGap": 8,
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
                "text": "80% margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+1pp Y/Y",
                "size": 29,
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
            "x": 1341,
            "top": 1113,
            "anchor": "middle",
            "lineGap": 8,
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
                "size": 34,
                "weight": 400
              }
            ]
          }
        ]
      },
      "operating_loss": {
        "blocks": [
          {
            "x": 1591,
            "top": 939,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating",
                "size": 40,
                "weight": 800
              },
              {
                "text": "loss",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "(2%) margin",
                "size": 29,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+3pp Y/Y",
                "size": 29,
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
            "x": 1811,
            "top": 402,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating",
                "size": 40,
                "weight": 800
              },
              {
                "text": "expenses",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              }
            ]
          }
        ]
      },
      "sm": {
        "blocks": [
          {
            "x": 2430,
            "top": 345,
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
                "text": "37% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(5pp) Y/Y",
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
            "x": 2427,
            "top": 676,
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
                "text": "27% of revenue",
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
      "ga": {
        "blocks": [
          {
            "x": 2427,
            "top": 989,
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
                "text": "18% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+2pp Y/Y",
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
      "name": "Procore · 2026 财年第三季度",
      "meta": {
        "title": "Procore 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月",
        "titleTextLength": 1840
      },
      "nodes": {
        "united_states": {
          "label": "美国",
          "notes": [
            "同比 +17%"
          ]
        },
        "rest_of_world": {
          "label": "世界其他地区",
          "notes": [
            "同比 +30%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +19%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 80%",
            "同比 +1 个百分点"
          ]
        },
        "cost_of_revenue": {
          "label": [
            "收入",
            "成本"
          ],
          "notes": []
        },
        "operating_loss": {
          "label": [
            "营业",
            "亏损"
          ],
          "notes": [
            "利润率 (2%)",
            "同比 +3 个百分点"
          ]
        },
        "operating_expenses": {
          "label": [
            "营业",
            "费用"
          ],
          "notes": []
        },
        "sm": {
          "label": "销售与营销",
          "notes": [
            "占收入 37%",
            "同比 (5 个百分点)"
          ]
        },
        "rnd": {
          "label": "研发",
          "notes": [
            "占收入 27%",
            "同比 +1 个百分点"
          ]
        },
        "ga": {
          "label": "一般及行政",
          "notes": [
            "占收入 18%",
            "同比 +2 个百分点"
          ]
        }
      },
      "layout": {
        "labels": {
          "united_states": {
            "blocks": [
              {
                "x": 408,
                "top": 365,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +17%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 340,
                "top": 572,
                "anchor": "end",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "美国",
                    "size": 40,
                    "weight": 800
                  }
                ]
              }
            ]
          },
          "rest_of_world": {
            "blocks": [
              {
                "x": 410,
                "top": 925,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +30%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 340,
                "top": 1021,
                "anchor": "end",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "世界其他地区",
                    "size": 40,
                    "weight": 800
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 870,
                "top": 432,
                "anchor": "middle",
                "lineGap": 8,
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
                    "text": "同比 +19%",
                    "size": 29,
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
                "x": 1337,
                "top": 272,
                "anchor": "middle",
                "lineGap": 8,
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
                    "text": "利润率 80%",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +1 个百分点",
                    "size": 29,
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
                "x": 1341,
                "top": 1113,
                "anchor": "middle",
                "lineGap": 8,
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
                    "size": 34,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "operating_loss": {
            "blocks": [
              {
                "x": 1591,
                "top": 939,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "亏损",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 (2%)",
                    "size": 29,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +3 个百分点",
                    "size": 29,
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
                "x": 1811,
                "top": 402,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "费用",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "sm": {
            "blocks": [
              {
                "x": 2430,
                "top": 345,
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
                    "text": "占收入 37%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (5 个百分点)",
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
                "x": 2427,
                "top": 676,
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
                    "text": "占收入 27%",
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
          "ga": {
            "blocks": [
              {
                "x": 2427,
                "top": 989,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "一般及行政",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  },
                  {
                    "text": "占收入 18%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +2 个百分点",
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
      "annotationsSvg": "\n <g fill=\"#fff\" text-anchor=\"middle\" font-size=\"30\">\n  <rect x=\"72\" y=\"1154\" width=\"380\" height=\"166\" rx=\"35\" fill=\"#000\" data-annotation-clearance=\"true\"/>\n  <text x=\"232\" y=\"1251\" font-weight=\"800\">毛留存率</text>\n  <text x=\"329\" y=\"1251\" data-operating-metric=\"gross_retention\">95%</text>\n  <rect x=\"466\" y=\"1150\" width=\"413\" height=\"166\" rx=\"35\" fill=\"#000\" data-annotation-clearance=\"true\"/>\n  <text x=\"672\" y=\"1204\"><tspan font-weight=\"800\">客户数</tspan> &gt; 10 万美元</text>\n  <text x=\"672\" y=\"1245\" data-operating-metric=\"customers_gt_100k\">2,968</text>\n  <text x=\"672\" y=\"1287\">同比 +14%</text>\n </g>"
    }
  }
};
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
