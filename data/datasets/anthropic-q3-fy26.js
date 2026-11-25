(function () {
  const d = {
  "key": "anthropic-q3-fy26",
  "company": "Anthropic",
  "name": "Anthropic · Q3 FY26",
  "meta": {
    "company": "Anthropic",
    "title": "Anthropic Q3 FY26 Income Statement",
    "titleX": 1333.5,
    "titleY": 175,
    "titleSize": 124,
    "titleWeight": 800,
    "titleTextLength": 2349,
    "period": "Q3 FY26",
    "periodNote": "Ending September 2026",
    "hidePeriodStamp": true,
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/anthropic-q3-fy26.png",
      "width": 2667,
      "height": 1500
    }
  },
  "nodes": [
    {
      "id": "consumption",
      "label": "Consumption-based",
      "value": 13.2,
      "notes": [
        "+1,060% Y/Y",
        "Token usage across APIs & apps",
        "78% of revenue"
      ],
      "valueText": "$13.2B",
      "type": "source",
      "order": 0,
      "col": 0
    },
    {
      "id": "subscription",
      "label": "Subscription-based",
      "value": 3.7,
      "notes": [
        "+1,448% Y/Y",
        "Fixed-fee Claude plans",
        "22% of revenue"
      ],
      "valueText": "$3.7B",
      "type": "source",
      "order": 1,
      "col": 0
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 17,
      "notes": [
        "+1,127% Y/Y"
      ],
      "valueText": "$17.0B",
      "type": "hub",
      "order": 2,
      "col": 1
    },
    {
      "id": "operating_loss",
      "label": "Operating loss",
      "value": -0.6,
      "notes": [
        "(3%) margin",
        "+220pp Y/Y"
      ],
      "valueText": "($0.6B)",
      "type": "cost",
      "order": 3,
      "col": 2
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 17.5,
      "notes": [],
      "valueText": "($17.5B)",
      "type": "cost",
      "order": 4,
      "col": 3
    },
    {
      "id": "compute",
      "label": "Compute & infrastructure",
      "value": 9.9,
      "notes": [
        "58% of revenue",
        "(90pp) Y/Y"
      ],
      "valueText": "($9.9B)",
      "type": "cost",
      "order": 5,
      "col": 4
    },
    {
      "id": "personnel",
      "label": "Personnel",
      "value": 1.7,
      "notes": [
        "10% of revenue",
        "(25pp) Y/Y"
      ],
      "valueText": "($1.7B)",
      "type": "cost",
      "order": 6,
      "col": 4
    },
    {
      "id": "sales",
      "label": "Sales, marketing & partnerships",
      "value": 2.4,
      "notes": [
        "14% of revenue",
        "(1pp) Y/Y"
      ],
      "valueText": "($2.4B)",
      "type": "cost",
      "order": 7,
      "col": 4
    },
    {
      "id": "other",
      "label": "Other operating & administrative",
      "value": 3.6,
      "notes": [
        "21% of revenue",
        "(104pp) Y/Y"
      ],
      "valueText": "($3.6B)",
      "type": "cost",
      "order": 8,
      "col": 4
    }
  ],
  "links": [
    {
      "source": "consumption",
      "target": "revenue",
      "value": 13.2,
      "sourceWidth": 324.5,
      "targetWidth": 324.5,
      "y0": 590.75,
      "y1": 726.75,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#dbbfb2"
    },
    {
      "source": "subscription",
      "target": "revenue",
      "value": 3.7,
      "sourceWidth": 91,
      "targetWidth": 90.5,
      "y0": 1019.5,
      "y1": 934.25,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#dbbfb2"
    },
    {
      "source": "revenue",
      "target": "operating_expenses",
      "value": 17,
      "sourceWidth": 415,
      "targetWidth": 415,
      "y0": 772,
      "y1": 840.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_loss",
      "target": "operating_expenses",
      "value": 0.6,
      "sourceWidth": 14,
      "targetWidth": 14,
      "y0": 1101,
      "y1": 1055,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "compute",
      "value": 9.9,
      "sourceWidth": 241,
      "targetWidth": 241.5,
      "y0": 753.5,
      "y1": 456.25,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "personnel",
      "value": 1.7,
      "sourceWidth": 41.5,
      "targetWidth": 41.5,
      "y0": 894.75,
      "y1": 747.25,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "sales",
      "value": 2.4,
      "sourceWidth": 58.5,
      "targetWidth": 57,
      "y0": 944.75,
      "y1": 956,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "other",
      "value": 3.6,
      "sourceWidth": 88,
      "targetWidth": 87.5,
      "y0": 1018,
      "y1": 1188.25,
      "sourceOrder": 3,
      "targetOrder": 0,
      "linkTint": "#e08585"
    }
  ],
  "nonNodeMetrics": [
    {
      "id": "gross_profit",
      "representation": "data-only"
    },
    {
      "id": "gross_stage_cost",
      "representation": "data-only"
    }
  ],
  "layout": {
    "scale": 24.41176470588235,
    "nodes": {
      "consumption": {
        "x": 392,
        "y": 428.5,
        "height": 324.5,
        "width": 73
      },
      "subscription": {
        "x": 392,
        "y": 974,
        "height": 91,
        "width": 73
      },
      "revenue": {
        "x": 1014.5,
        "y": 564.5,
        "height": 415,
        "width": 73
      },
      "operating_loss": {
        "x": 1367.5,
        "y": 1094,
        "height": 14,
        "width": 73
      },
      "operating_expenses": {
        "x": 1637.5,
        "y": 633,
        "height": 429,
        "width": 73
      },
      "compute": {
        "x": 2260.5,
        "y": 335.5,
        "height": 241.5,
        "width": 73
      },
      "personnel": {
        "x": 2260.5,
        "y": 726.5,
        "height": 41.5,
        "width": 73
      },
      "sales": {
        "x": 2260.5,
        "y": 927.5,
        "height": 57,
        "width": 73
      },
      "other": {
        "x": 2260.5,
        "y": 1144.5,
        "height": 87.5,
        "width": 73
      }
    },
    "labels": {
      "consumption": {
        "blocks": [
          {
            "x": 429,
            "top": 336,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#d97757"
              }
            ]
          },
          {
            "x": 429,
            "top": 389,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "+1,060% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 204,
            "top": 465,
            "anchor": "middle",
            "lineGap": 13,
            "semanticRole": "centered-side-label",
            "lines": [
              {
                "text": "Consumption",
                "size": 49,
                "weight": 700,
                "color": "#cc7c5e"
              },
              {
                "text": "-based",
                "size": 49,
                "weight": 700,
                "color": "#cc7c5e"
              },
              {
                "text": "Token usage",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "across APIs & apps",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "78% of revenue",
                "size": 37,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "subscription": {
        "blocks": [
          {
            "x": 429,
            "top": 879,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#d97757"
              }
            ]
          },
          {
            "x": 429,
            "top": 932,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "+1,448% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 204,
            "top": 958,
            "anchor": "middle",
            "lineGap": 14,
            "lines": [
              {
                "text": "Subscription",
                "size": 49,
                "weight": 700,
                "color": "#cc7c5e"
              },
              {
                "text": "-based",
                "size": 49,
                "weight": 700,
                "color": "#cc7c5e"
              }
            ],
            "semanticRole": "centered-side-label"
          },
          {
            "x": 204,
            "top": 1081,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Fixed-fee Claude plans",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "semanticRole": "note"
          },
          {
            "x": 204,
            "top": 1121,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "22% of revenue",
                "size": 37,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "semanticRole": "note"
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 1050,
            "top": 427,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 700,
                "color": "#d97757"
              }
            ]
          },
          {
            "x": 1050,
            "top": 470,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#d97757"
              }
            ]
          },
          {
            "x": 1050,
            "top": 523,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "+1,127% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "operating_loss": {
        "blocks": [
          {
            "x": 1403,
            "top": 1124,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "Operating",
                "size": 40,
                "weight": 700,
                "color": "#941100"
              },
              {
                "text": "loss",
                "size": 40,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1403,
            "top": 1229,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1403,
            "top": 1280,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "(3%) margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+220pp Y/Y",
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
            "x": 1671,
            "top": 473,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "Operating",
                "size": 40,
                "weight": 700,
                "color": "#941100"
              },
              {
                "text": "expenses",
                "size": 40,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 1671,
            "top": 578,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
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
      "compute": {
        "blocks": [
          {
            "x": 2495,
            "top": 365,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Compute &",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              },
              {
                "text": "infrastructure",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2495,
            "top": 449,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "$value",
                "size": 32,
                "weight": 400,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2495,
            "top": 491,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "58% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(90pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "personnel": {
        "blocks": [
          {
            "x": 2484,
            "top": 648,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Personnel",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2484,
            "top": 693,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "$value",
                "size": 32,
                "weight": 400,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2484,
            "top": 734,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "10% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(25pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "sales": {
        "blocks": [
          {
            "x": 2486,
            "top": 881,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Sales, marketing &",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              },
              {
                "text": "partnerships",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2486,
            "top": 965,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "$value",
                "size": 32,
                "weight": 400,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2486,
            "top": 1007,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "14% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(1pp) Y/Y",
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
            "x": 2486,
            "top": 1145,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Other operating &",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              },
              {
                "text": "administrative",
                "size": 32,
                "weight": 700,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2486,
            "top": 1229,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "$value",
                "size": 32,
                "weight": 400,
                "color": "#941100"
              }
            ]
          },
          {
            "x": 2486,
            "top": 1272,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "21% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(104pp) Y/Y",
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
  "operatingMetrics": [
    {
      "id": "customers",
      "literal": "11,900+",
      "value": "11900",
      "unit": "count",
      "currency": null,
      "comparison": "gte"
    },
    {
      "id": "nrr",
      "literal": "900%",
      "value": "900",
      "unit": "%",
      "currency": null,
      "comparison": "eq"
    }
  ],
  "annotationsSvg": "<g fill=\"#cc7c5e\"><rect x=\"57\" y=\"1193\" width=\"466\" height=\"165\" rx=\"42\"/><rect x=\"534\" y=\"1193\" width=\"332\" height=\"165\" rx=\"42\"/></g><g fill=\"white\"><text x=\"290\" y=\"1245\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\">Customers &gt;$100K TTM</text><text x=\"290\" y=\"1287\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" data-operating-metric=\"customers\">11,900+</text><text x=\"290\" y=\"1329\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\">+1,153% Y/Y</text><text x=\"700\" y=\"1245\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\">Net Revenue</text><text x=\"700\" y=\"1287\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\">Retention</text><text x=\"700\" y=\"1329\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" data-operating-metric=\"nrr\">900%</text></g>",
  "rasterAnnotations": [
    {
      "key": "claude-logo-q3-fy26",
      "href": "data/assets/raster-annotations/anthropic/claude-logo-q3-fy26.png",
      "x": 950,
      "y": 218,
      "width": 194,
      "height": 193,
      "clearance": true
    }
  ],
  "render": {
    "background": "#f2f2f2",
    "nodeWidth": 73,
    "nodeRadius": 0,
    "titleColor": "#154e70",
    "noteColor": "#666666",
    "labelYOffset": 0,
    "linkOpacity": 1,
    "allowRasterAnnotations": true,
    "interfaceAudit": {
      "mode": "error"
    },
    "palette": {
      "source": {
        "node": "#c18064",
        "label": "#d97757"
      },
      "hub": {
        "node": "#c18064",
        "label": "#d97757"
      },
      "cost": {
        "node": "#cc0000",
        "label": "#941100"
      }
    }
  },
  "i18n": {
    "zh": {
      "name": "Anthropic · 2026 财年第三季度",
      "meta": {
        "title": "Anthropic 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月",
        "titleSize": 113,
        "titleTextLength": 2110
      },
      "nodes": {
        "consumption": {
          "label": "按使用量付费",
          "notes": [
            "同比 +1,060%",
            "API 和应用的 Token 用量",
            "占收入 78%"
          ]
        },
        "subscription": {
          "label": "订阅付费",
          "notes": [
            "同比 +1,448%",
            "Claude 固定费用套餐",
            "占收入 22%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +1,127%"
          ]
        },
        "operating_loss": {
          "label": "营业亏损",
          "notes": [
            "利润率 (3%)",
            "同比 +220 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "compute": {
          "label": "计算与基础设施",
          "notes": [
            "占收入 58%",
            "同比 (90 个百分点)"
          ]
        },
        "personnel": {
          "label": "人员",
          "notes": [
            "占收入 10%",
            "同比 (25 个百分点)"
          ]
        },
        "sales": {
          "label": "销售、营销与合作伙伴",
          "notes": [
            "占收入 14%",
            "同比 (1 个百分点)"
          ]
        },
        "other": {
          "label": "其他营业与管理费用",
          "notes": [
            "占收入 21%",
            "同比 (104 个百分点)"
          ]
        }
      },
      "layout": {
        "labels": {
          "consumption": {
            "blocks": [
              {
                "x": 429,
                "top": 336,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#d97757"
                  }
                ]
              },
              {
                "x": 429,
                "top": 389,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "同比 +1,060%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 204,
                "top": 465,
                "anchor": "middle",
                "lineGap": 13,
                "semanticRole": "centered-side-label",
                "lines": [
                  {
                    "text": "按使用量",
                    "size": 49,
                    "weight": 700,
                    "color": "#cc7c5e"
                  },
                  {
                    "text": "付费",
                    "size": 49,
                    "weight": 700,
                    "color": "#cc7c5e"
                  },
                  {
                    "text": "API 和应用的",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "Token 用量",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "占收入 78%",
                    "size": 37,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "subscription": {
            "blocks": [
              {
                "x": 429,
                "top": 879,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#d97757"
                  }
                ]
              },
              {
                "x": 429,
                "top": 932,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "同比 +1,448%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 204,
                "top": 958,
                "anchor": "middle",
                "lineGap": 14,
                "lines": [
                  {
                    "text": "订阅",
                    "size": 49,
                    "weight": 700,
                    "color": "#cc7c5e"
                  },
                  {
                    "text": "付费",
                    "size": 49,
                    "weight": 700,
                    "color": "#cc7c5e"
                  }
                ],
                "semanticRole": "centered-side-label"
              },
              {
                "x": 204,
                "top": 1081,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "Claude 固定费用套餐",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "semanticRole": "note"
              },
              {
                "x": 204,
                "top": 1121,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "占收入 22%",
                    "size": 37,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "semanticRole": "note"
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 1050,
                "top": 427,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 700,
                    "color": "#d97757"
                  }
                ]
              },
              {
                "x": 1050,
                "top": 470,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#d97757"
                  }
                ]
              },
              {
                "x": 1050,
                "top": 523,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "同比 +1,127%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "operating_loss": {
            "blocks": [
              {
                "x": 1403,
                "top": 1124,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "营业",
                    "size": 40,
                    "weight": 700,
                    "color": "#941100"
                  },
                  {
                    "text": "亏损",
                    "size": 40,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1403,
                "top": 1229,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1403,
                "top": 1280,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "利润率 (3%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +220 个百分点",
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
                "x": 1671,
                "top": 473,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "营业",
                    "size": 40,
                    "weight": 700,
                    "color": "#941100"
                  },
                  {
                    "text": "费用",
                    "size": 40,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 1671,
                "top": 578,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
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
          "compute": {
            "blocks": [
              {
                "x": 2495,
                "top": 365,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "计算与",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  },
                  {
                    "text": "基础设施",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2495,
                "top": 449,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2495,
                "top": 491,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "占收入 58%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (90 个百分点)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "personnel": {
            "blocks": [
              {
                "x": 2484,
                "top": 648,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "人员",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2484,
                "top": 693,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2484,
                "top": 734,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "占收入 10%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (25 个百分点)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "sales": {
            "blocks": [
              {
                "x": 2486,
                "top": 881,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "销售、营销与",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  },
                  {
                    "text": "合作伙伴",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2486,
                "top": 965,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2486,
                "top": 1007,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "占收入 14%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (1 个百分点)",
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
                "x": 2486,
                "top": 1145,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "其他营业与",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  },
                  {
                    "text": "管理费用",
                    "size": 32,
                    "weight": 700,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2486,
                "top": 1229,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              },
              {
                "x": 2486,
                "top": 1272,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "占收入 21%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (104 个百分点)",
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
      "annotationsSvg": "<g fill=\"#cc7c5e\"><rect x=\"57\" y=\"1193\" width=\"466\" height=\"165\" rx=\"42\"/><rect x=\"534\" y=\"1193\" width=\"332\" height=\"165\" rx=\"42\"/></g><g fill=\"white\"><text x=\"290\" y=\"1245\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\">客户 TTM 收入 &gt;$100K</text><text x=\"290\" y=\"1287\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" data-operating-metric=\"customers\">11,900+</text><text x=\"290\" y=\"1329\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\">同比 +1,153%</text><text x=\"700\" y=\"1245\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\">净收入</text><text x=\"700\" y=\"1287\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\">留存率</text><text x=\"700\" y=\"1329\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"400\" data-operating-metric=\"nrr\">900%</text></g>"
    }
  }
};
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
