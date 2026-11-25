(function () {
  'use strict';

  const d = {
    "key": "bending-spoons-q3-fy26",
    "name": "Bending Spoons · Q3 FY26",
    "company": "Bending Spoons",
    "meta": {
      "company": "Bending Spoons",
      "title": "Bending Spoons Q3 FY26 Income Statement",
      "period": "Q3 FY26",
      "hidePeriodStamp": true,
      "currency": "$",
      "unit": "M",
      "decimals": 0,
      "titleX": 1333.5,
      "titleY": 194,
      "titleSize": 114,
      "titleWeight": 800,
      "titleTextLength": 2445,
      "referenceImage": {
        "src": "input/processed/bending-spoons-q3-fy26.png",
        "width": 2667,
        "height": 1500
      }
    },
    "nodes": [
      {
        "id": "subscription",
        "label": "Subscription",
        "value": 620,
        "valueText": "$620M",
        "type": "source",
        "notes": [
          "+93% Y/Y"
        ]
      },
      {
        "id": "advertising",
        "label": "Advertising",
        "value": 79,
        "valueText": "$79M",
        "type": "source",
        "notes": [
          "+401% Y/Y"
        ]
      },
      {
        "id": "other",
        "label": "Other",
        "value": 81,
        "valueText": "$81M",
        "type": "source",
        "notes": [
          "+799% Y/Y"
        ]
      },
      {
        "id": "revenue",
        "label": "Revenue",
        "value": 780,
        "valueText": "$780M",
        "type": "hub",
        "notes": [
          "+125% Y/Y"
        ]
      },
      {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 414,
        "valueText": "$414M",
        "type": "profit",
        "notes": [
          "53% margin",
          "(14pp) Y/Y"
        ]
      },
      {
        "id": "cost_of_revenue",
        "label": "Cost of revenue",
        "value": 367,
        "valueText": "($367M)",
        "type": "cost"
      },
      {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 172,
        "valueText": "$172M",
        "type": "profit",
        "notes": [
          "22% margin",
          "(15pp) Y/Y"
        ]
      },
      {
        "id": "operating_expenses",
        "label": "Operating expenses",
        "value": 242,
        "valueText": "($242M)",
        "type": "cost"
      },
      {
        "id": "tax_benefit",
        "label": "Tax benefit",
        "value": 42,
        "valueText": "$42M",
        "type": "profit"
      },
      {
        "id": "net_profit",
        "label": "Net profit",
        "value": 90,
        "valueText": "$90M",
        "type": "profit",
        "notes": [
          "12% margin",
          "(13pp) Y/Y"
        ]
      },
      {
        "id": "interest",
        "label": "Interest",
        "value": 124,
        "valueText": "($124M)",
        "type": "cost"
      },
      {
        "id": "ga",
        "label": "G&A",
        "value": 139,
        "valueText": "($139M)",
        "type": "cost",
        "notes": [
          "18% of revenue",
          "+2pp Y/Y"
        ]
      },
      {
        "id": "sm",
        "label": "S&M",
        "value": 60,
        "valueText": "($60M)",
        "type": "cost",
        "notes": [
          "8% of revenue",
          "(0pp) Y/Y"
        ]
      },
      {
        "id": "rnd",
        "label": "R&D",
        "value": 43,
        "valueText": "($43M)",
        "type": "cost",
        "notes": [
          "6% of revenue",
          "(1pp) Y/Y"
        ]
      }
    ],
    "links": [
      {
        "source": "subscription",
        "target": "revenue",
        "value": 620,
        "sourceWidth": 260,
        "targetWidth": 258,
        "y0": 717.0,
        "y1": 845.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#858585"
      },
      {
        "source": "advertising",
        "target": "revenue",
        "value": 79,
        "sourceWidth": 33,
        "targetWidth": 33,
        "y0": 990.5,
        "y1": 990.5,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#858585"
      },
      {
        "source": "other",
        "target": "revenue",
        "value": 81,
        "sourceWidth": 34,
        "targetWidth": 35,
        "y0": 1146.0,
        "y1": 1024.5,
        "sourceOrder": 0,
        "targetOrder": 2,
        "linkTint": "#858585"
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 414,
        "sourceWidth": 173,
        "targetWidth": 172,
        "y0": 802.5,
        "y1": 690.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "revenue",
        "target": "cost_of_revenue",
        "value": 367,
        "sourceWidth": 153,
        "targetWidth": 153,
        "y0": 965.5,
        "y1": 1060.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 172,
        "sourceWidth": 71,
        "targetWidth": 72,
        "y0": 639.5,
        "y1": 569.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 242,
        "sourceWidth": 101,
        "targetWidth": 101,
        "y0": 725.5,
        "y1": 829.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 48,
        "sourceWidth": 20,
        "targetWidth": 20,
        "y0": 543.0,
        "y1": 477.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "operating_profit",
        "target": "interest",
        "value": 124,
        "sourceWidth": 52,
        "targetWidth": 53,
        "y0": 579.0,
        "y1": 674.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "tax_benefit",
        "target": "net_profit",
        "value": 42,
        "sourceWidth": 18,
        "targetWidth": 18,
        "y0": 526.0,
        "y1": 496.0,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#99cd99"
      },
      {
        "source": "operating_expenses",
        "target": "ga",
        "value": 139,
        "sourceWidth": 58,
        "targetWidth": 58,
        "y0": 808.0,
        "y1": 892.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "sm",
        "value": 60,
        "sourceWidth": 25,
        "targetWidth": 25,
        "y0": 849.5,
        "y1": 1063.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "rnd",
        "value": 43,
        "sourceWidth": 18,
        "targetWidth": 19,
        "y0": 871.0,
        "y1": 1237.5,
        "sourceOrder": 2,
        "targetOrder": 0,
        "linkTint": "#e08585"
      }
    ],
    "layout": {
      "scale": 0.418,
      "nodes": {
        "subscription": {
          "x": 363,
          "y": 587,
          "width": 73,
          "height": 260
        },
        "advertising": {
          "x": 363,
          "y": 974,
          "width": 73,
          "height": 33
        },
        "other": {
          "x": 363,
          "y": 1129,
          "width": 73,
          "height": 34
        },
        "revenue": {
          "x": 830,
          "y": 716,
          "width": 73,
          "height": 326
        },
        "gross_profit": {
          "x": 1297,
          "y": 604,
          "width": 73,
          "height": 172
        },
        "cost_of_revenue": {
          "x": 1297,
          "y": 984,
          "width": 73,
          "height": 153
        },
        "operating_profit": {
          "x": 1764,
          "y": 533,
          "width": 73,
          "height": 72
        },
        "operating_expenses": {
          "x": 1764,
          "y": 779,
          "width": 73,
          "height": 101
        },
        "tax_benefit": {
          "x": 2114,
          "y": 517,
          "width": 73,
          "height": 18
        },
        "net_profit": {
          "x": 2231,
          "y": 467,
          "width": 73,
          "height": 38
        },
        "interest": {
          "x": 2231,
          "y": 648,
          "width": 73,
          "height": 53
        },
        "ga": {
          "x": 2231,
          "y": 863,
          "width": 73,
          "height": 58
        },
        "sm": {
          "x": 2231,
          "y": 1051,
          "width": 73,
          "height": 25
        },
        "rnd": {
          "x": 2231,
          "y": 1228,
          "width": 73,
          "height": 19
        }
      },
      "labels": {
        "subscription": {
          "blocks": [
            {
              "x": 190,
              "top": 690,
              "anchor": "middle",
              "lineGap": 5,
              "lines": [
                {
                  "text": "Subscription",
                  "size": 39,
                  "weight": 800,
                  "color": "#000000"
                }
              ]
            },
            {
              "x": 398,
              "top": 493,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#000000"
                },
                {
                  "text": "+93% Y/Y",
                  "size": 26,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "advertising": {
          "blocks": [
            {
              "x": 190,
              "top": 965,
              "anchor": "middle",
              "lineGap": 5,
              "lines": [
                {
                  "text": "Advertising",
                  "size": 39,
                  "weight": 800,
                  "color": "#000000"
                }
              ]
            },
            {
              "x": 398,
              "top": 877,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#000000"
                },
                {
                  "text": "+401% Y/Y",
                  "size": 26,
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
              "x": 198,
              "top": 1123,
              "anchor": "middle",
              "lineGap": 5,
              "lines": [
                {
                  "text": "Other",
                  "size": 39,
                  "weight": 800,
                  "color": "#000000"
                }
              ]
            },
            {
              "x": 398,
              "top": 1035,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#000000"
                },
                {
                  "text": "+799% Y/Y",
                  "size": 26,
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
              "x": 866,
              "top": 568,
              "anchor": "middle",
              "lineGap": 7,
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
                  "text": "+125% Y/Y",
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
              "x": 1333,
              "top": 420,
              "anchor": "middle",
              "lineGap": 7,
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
                  "text": "53% margin",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(14pp) Y/Y",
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
              "x": 1333,
              "top": 1155,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "Cost of",
                  "size": 33,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "revenue",
                  "size": 33,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 33,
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
              "x": 1802,
              "top": 349,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "Operating profit",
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
                  "text": "22% margin",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(15pp) Y/Y",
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
              "x": 1802,
              "top": 897,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "Operating",
                  "size": 35,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "expenses",
                  "size": 35,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 35,
                  "weight": 400,
                  "color": "#941100"
                }
              ]
            }
          ]
        },
        "tax_benefit": {
          "blocks": [
            {
              "x": 2153,
              "top": 545,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "Tax benefit",
                  "size": 30,
                  "weight": 800,
                  "color": "#008f51"
                },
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
        "net_profit": {
          "blocks": [
            {
              "x": 2446,
              "top": 422,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "Net profit",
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
                  "text": "12% margin",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(13pp) Y/Y",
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
              "x": 2446,
              "top": 637,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "Interest",
                  "size": 31,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 31,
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
              "x": 2446,
              "top": 840,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "G&A",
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
                  "text": "+2pp Y/Y",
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
              "x": 2446,
              "top": 1027,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "S&M",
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
                  "text": "8% of revenue",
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
        "rnd": {
          "blocks": [
            {
              "x": 2446,
              "top": 1216,
              "anchor": "middle",
              "lineGap": 7,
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
                  "text": "6% of revenue",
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
        }
      }
    },
    "rasterAnnotations": [
      {
        "key": "company-wordmark",
        "href": "data/assets/raster-annotations/bending-spoons/company-wordmark-q3-fy26.png",
        "x": 538,
        "y": 257,
        "width": 665,
        "height": 264,
        "clearance": true
      }
    ],
    "render": {
      "background": "#f2f2f2",
      "nodeRadius": 0,
      "nodeWidth": 73,
      "interfaceAudit": {
        "mode": "error"
      },
      "titleColor": "#155077",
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
      "allowRasterAnnotations": true
    },
    "i18n": {
      "zh": {
        "name": "Bending Spoons · 2026 财年第三季度",
        "meta": {
          "title": "Bending Spoons 2026 财年第三季度利润表",
          "period": "2026 财年第三季度",
          "titleTextLength": 2269
        },
        "nodes": {
          "subscription": {
            "label": "订阅",
            "notes": [
              "同比 +93%"
            ]
          },
          "advertising": {
            "label": "广告",
            "notes": [
              "同比 +401%"
            ]
          },
          "other": {
            "label": "其他",
            "notes": [
              "同比 +799%"
            ]
          },
          "revenue": {
            "label": "收入",
            "notes": [
              "同比 +125%"
            ]
          },
          "gross_profit": {
            "label": "毛利润",
            "notes": [
              "毛利率 53%",
              "同比 (14 个百分点)"
            ]
          },
          "cost_of_revenue": {
            "label": "收入成本"
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 22%",
              "同比 (15 个百分点)"
            ]
          },
          "operating_expenses": {
            "label": "营业费用"
          },
          "tax_benefit": {
            "label": "所得税收益"
          },
          "net_profit": {
            "label": "净利润",
            "notes": [
              "利润率 12%",
              "同比 (13 个百分点)"
            ]
          },
          "interest": {
            "label": "利息"
          },
          "ga": {
            "label": "管理费用",
            "notes": [
              "占收入 18%",
              "同比 +2 个百分点"
            ]
          },
          "sm": {
            "label": "销售与市场",
            "notes": [
              "占收入 8%",
              "同比 (0 个百分点)"
            ]
          },
          "rnd": {
            "label": "研发",
            "notes": [
              "占收入 6%",
              "同比 (1 个百分点)"
            ]
          }
        },
        "layout": {
          "labels": {
            "subscription": {
              "blocks": [
                {
                  "x": 190,
                  "top": 690,
                  "anchor": "middle",
                  "lineGap": 5,
                  "lines": [
                    {
                      "text": "订阅",
                      "size": 39,
                      "weight": 800,
                      "color": "#000000"
                    }
                  ]
                },
                {
                  "x": 398,
                  "top": 493,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400,
                      "color": "#000000"
                    },
                    {
                      "text": "同比 +93%",
                      "size": 26,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "advertising": {
              "blocks": [
                {
                  "x": 190,
                  "top": 965,
                  "anchor": "middle",
                  "lineGap": 5,
                  "lines": [
                    {
                      "text": "广告",
                      "size": 39,
                      "weight": 800,
                      "color": "#000000"
                    }
                  ]
                },
                {
                  "x": 398,
                  "top": 877,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400,
                      "color": "#000000"
                    },
                    {
                      "text": "同比 +401%",
                      "size": 26,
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
                  "x": 198,
                  "top": 1123,
                  "anchor": "middle",
                  "lineGap": 5,
                  "lines": [
                    {
                      "text": "其他",
                      "size": 39,
                      "weight": 800,
                      "color": "#000000"
                    }
                  ]
                },
                {
                  "x": 398,
                  "top": 1035,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400,
                      "color": "#000000"
                    },
                    {
                      "text": "同比 +799%",
                      "size": 26,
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
                  "x": 866,
                  "top": 568,
                  "anchor": "middle",
                  "lineGap": 7,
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
                      "text": "同比 +125%",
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
                  "x": 1333,
                  "top": 420,
                  "anchor": "middle",
                  "lineGap": 7,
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
                      "text": "毛利率 53%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (14 个百分点)",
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
                  "x": 1333,
                  "top": 1155,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 33,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "成本",
                      "size": 33,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "$value",
                      "size": 33,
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
                  "x": 1802,
                  "top": 349,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "营业利润",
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
                      "text": "利润率 22%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (15 个百分点)",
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
                  "x": 1802,
                  "top": 897,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "营业",
                      "size": 35,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "费用",
                      "size": 35,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "$value",
                      "size": 35,
                      "weight": 400,
                      "color": "#941100"
                    }
                  ]
                }
              ]
            },
            "tax_benefit": {
              "blocks": [
                {
                  "x": 2153,
                  "top": 545,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "所得税收益",
                      "size": 30,
                      "weight": 800,
                      "color": "#008f51"
                    },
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
            "net_profit": {
              "blocks": [
                {
                  "x": 2446,
                  "top": 422,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "净利润",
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
                      "text": "利润率 12%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (13 个百分点)",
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
                  "x": 2446,
                  "top": 637,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "利息",
                      "size": 31,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "$value",
                      "size": 31,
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
                  "x": 2446,
                  "top": 840,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "管理费用",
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
                      "text": "同比 +2 个百分点",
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
                  "x": 2446,
                  "top": 1027,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "销售与市场",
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
                      "text": "占收入 8%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (0 个百分点)",
                      "size": 27,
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
                  "x": 2446,
                  "top": 1216,
                  "anchor": "middle",
                  "lineGap": 7,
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
                      "text": "占收入 6%",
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
            }
          }
        }
      }
    }
  };

  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
