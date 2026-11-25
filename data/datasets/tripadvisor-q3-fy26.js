/* Tripadvisor Q3 FY26 income statement, measured from the Source. */
{
  const d = {
    "key": "tripadvisor-q3-fy26",
    "name": "Tripadvisor · Q3 FY26",
    "company": "Tripadvisor",
    "meta": {
      "company": "Tripadvisor",
      "title": "Tripadvisor Q3 FY26 Income Statement",
      "period": "Q3 FY26",
      "currency": "$",
      "unit": "M",
      "decimals": 0,
      "referenceImage": {
        "src": "input/processed/tripadvisor-q3-fy26.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1334,
      "titleY": 199,
      "titleSize": 128,
      "titleWeight": 800,
      "titleTextLength": 2435,
      "hidePeriodStamp": true
    },
    "render": {
      "width": 2667,
      "height": 1500,
      "background": "#f2f2f2",
      "nodeRadius": 0,
      "nodeWidth": 73,
      "interfaceAudit": {
        "mode": "error"
      },
      "allowRasterAnnotations": true,
      "titleColor": "#155077",
      "noteColor": "#666666",
      "palette": {
        "source": {
          "node": "#34e0a1",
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
      "type": {
        "name": 39,
        "value": 39,
        "note": 27,
        "lineGap": 8
      }
    },
    "rasterAnnotations": [
      {
        "key": "tripadvisor-company-logo",
        "href": "data/assets/raster-annotations/tripadvisor/company-logo.png",
        "x": 521,
        "y": 255,
        "width": 654,
        "height": 160,
        "clearance": true
      },
      {
        "key": "tripadvisor-hotel-other-icon",
        "href": "data/assets/raster-annotations/tripadvisor/hotel-other-icon.png",
        "x": 107,
        "y": 475,
        "width": 117,
        "height": 110,
        "clearance": true
      },
      {
        "key": "tripadvisor-experiences-icon",
        "href": "data/assets/raster-annotations/tripadvisor/experiences-icon.png",
        "x": 235,
        "y": 471,
        "width": 115,
        "height": 122,
        "clearance": true
      }
    ],
    "layout": {
      "scale": 0.844,
      "nodes": {
        "experiences": {
          "x": 383,
          "y": 484,
          "width": 73,
          "height": 241
        },
        "hotels_other": {
          "x": 383,
          "y": 935,
          "width": 73,
          "height": 129
        },
        "revenue": {
          "x": 850,
          "y": 590,
          "width": 72,
          "height": 369
        },
        "gross_profit": {
          "x": 1317,
          "y": 486,
          "width": 73,
          "height": 336
        },
        "cost_of_revenue": {
          "x": 1317,
          "y": 1023,
          "width": 73,
          "height": 31
        },
        "operating_loss": {
          "x": 1560,
          "y": 963,
          "width": 73,
          "height": 284
        },
        "operating_expenses": {
          "x": 1785,
          "y": 589,
          "width": 72,
          "height": 621
        },
        "sm": {
          "x": 2251,
          "y": 388,
          "width": 73,
          "height": 180
        },
        "personnel": {
          "x": 2251,
          "y": 640,
          "width": 73,
          "height": 79
        },
        "technology": {
          "x": 2251,
          "y": 790,
          "width": 73,
          "height": 16
        },
        "da": {
          "x": 2251,
          "y": 881,
          "width": 73,
          "height": 14
        },
        "ga": {
          "x": 2251,
          "y": 976,
          "width": 73,
          "height": 19
        },
        "goodwill_impairment": {
          "x": 2251,
          "y": 1063,
          "width": 73,
          "height": 312
        }
      },
      "labels": {
        "experiences": {
          "blocks": [
            {
              "x": 420,
              "top": 391,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400
                },
                {
                  "text": "(3%) Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 247,
              "top": 612,
              "anchor": "middle",
              "lineGap": 6,
              "lines": [
                {
                  "text": "Experiences",
                  "size": 39,
                  "weight": 800
                }
              ],
              "semanticRole": "top-aligned-side-label"
            },
            {
              "x": 251,
              "top": 663,
              "anchor": "middle",
              "lineGap": 5,
              "lines": [
                {
                  "text": "Tours and activities",
                  "size": 26,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "marketplace",
                  "size": 26,
                  "weight": 400,
                  "color": "#666666"
                }
              ],
              "semanticRole": "note"
            }
          ]
        },
        "hotels_other": {
          "blocks": [
            {
              "x": 423,
              "top": 843,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400
                },
                {
                  "text": "(23%) Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 252,
              "top": 953,
              "anchor": "middle",
              "lineGap": 12,
              "lines": [
                {
                  "text": "Hotels",
                  "size": 39,
                  "weight": 800
                },
                {
                  "text": "& Other",
                  "size": 39,
                  "weight": 800
                }
              ]
            }
          ]
        },
        "revenue": {
          "blocks": [
            {
              "x": 889,
              "top": 446,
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
                  "text": "(11%) Y/Y",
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
              "x": 1353,
              "top": 305,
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
                  "text": "91% margin",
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
              "x": 1354,
              "top": 1075,
              "anchor": "middle",
              "lineGap": 9,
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
                }
              ]
            },
            {
              "x": 1354,
              "top": 1170,
              "anchor": "middle",
              "lineGap": 6,
              "lines": [
                {
                  "text": "$value",
                  "size": 33,
                  "weight": 400
                }
              ]
            }
          ]
        },
        "operating_loss": {
          "blocks": [
            {
              "x": 1592,
              "top": 1265,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Operating loss",
                  "size": 39,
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
        "operating_expenses": {
          "blocks": [
            {
              "x": 1822,
              "top": 448,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Operating",
                  "size": 35,
                  "weight": 800
                },
                {
                  "text": "expenses",
                  "size": 35,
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
        "sm": {
          "blocks": [
            {
              "x": 2463.0,
              "top": 420,
              "anchor": "end",
              "lineGap": 6,
              "lines": [
                {
                  "text": "S&M",
                  "size": 31,
                  "weight": 800
                }
              ]
            },
            {
              "x": 2472.0,
              "top": 420,
              "anchor": "start",
              "lineGap": 6,
              "lines": [
                {
                  "text": "$value",
                  "size": 31,
                  "weight": 400
                }
              ]
            },
            {
              "x": 2490,
              "top": 462,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "49% of revenue",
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
        },
        "personnel": {
          "blocks": [
            {
              "x": 2494.5,
              "top": 640,
              "anchor": "end",
              "lineGap": 6,
              "lines": [
                {
                  "text": "Personel",
                  "size": 31,
                  "weight": 800
                }
              ]
            },
            {
              "x": 2503.5,
              "top": 640,
              "anchor": "start",
              "lineGap": 6,
              "lines": [
                {
                  "text": "$value",
                  "size": 31,
                  "weight": 400
                }
              ]
            },
            {
              "x": 2490,
              "top": 682,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "22% of revenue",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(4pp) Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "technology": {
          "blocks": [
            {
              "x": 2516.5,
              "top": 783,
              "anchor": "end",
              "lineGap": 6,
              "lines": [
                {
                  "text": "Technology",
                  "size": 31,
                  "weight": 800
                }
              ]
            },
            {
              "x": 2525.5,
              "top": 783,
              "anchor": "start",
              "lineGap": 6,
              "lines": [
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
              "x": 2468.0,
              "top": 876,
              "anchor": "end",
              "lineGap": 6,
              "lines": [
                {
                  "text": "D&A",
                  "size": 31,
                  "weight": 800
                }
              ]
            },
            {
              "x": 2477.0,
              "top": 876,
              "anchor": "start",
              "lineGap": 6,
              "lines": [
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
              "x": 2468.0,
              "top": 975,
              "anchor": "end",
              "lineGap": 6,
              "lines": [
                {
                  "text": "G&A",
                  "size": 31,
                  "weight": 800
                }
              ]
            },
            {
              "x": 2477.0,
              "top": 975,
              "anchor": "start",
              "lineGap": 6,
              "lines": [
                {
                  "text": "$value",
                  "size": 31,
                  "weight": 400
                }
              ]
            }
          ]
        },
        "goodwill_impairment": {
          "blocks": [
            {
              "x": 2490,
              "top": 1177,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "Impairment",
                  "size": 32,
                  "weight": 800
                },
                {
                  "text": "of goodwill",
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
    "nodes": [
      {
        "id": "experiences",
        "label": "Experiences",
        "value": 285,
        "type": "source",
        "col": 0,
        "order": 0,
        "notes": [
          "(3%) Y/Y",
          "Tours and activities marketplace"
        ],
        "valueText": "$285M"
      },
      {
        "id": "hotels_other",
        "label": "Hotels & Other",
        "value": 152,
        "type": "source",
        "col": 0,
        "order": 1,
        "notes": [
          "(23%) Y/Y"
        ],
        "valueText": "$152M"
      },
      {
        "id": "revenue",
        "label": "Revenue",
        "value": 436,
        "type": "hub",
        "col": 1,
        "order": 0,
        "notes": [
          "(11%) Y/Y"
        ],
        "valueText": "$436M"
      },
      {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 399,
        "type": "profit",
        "col": 2,
        "order": 0,
        "notes": [
          "91% margin",
          "(1pp) Y/Y"
        ],
        "valueText": "$399M"
      },
      {
        "id": "cost_of_revenue",
        "label": "Cost of revenue",
        "value": 37,
        "type": "cost",
        "col": 2,
        "order": 1,
        "notes": [],
        "valueText": "($37M)"
      },
      {
        "id": "operating_loss",
        "label": "Operating loss",
        "value": -336,
        "type": "cost",
        "col": 3,
        "order": 0,
        "notes": [],
        "valueText": "($336M)"
      },
      {
        "id": "operating_expenses",
        "label": "Operating expenses",
        "value": 735,
        "type": "cost",
        "col": 4,
        "order": 0,
        "notes": [],
        "valueText": "($735M)"
      },
      {
        "id": "sm",
        "label": "S&M",
        "value": 213,
        "type": "cost",
        "col": 5,
        "order": 0,
        "notes": [
          "49% of revenue",
          "+6pp Y/Y"
        ],
        "valueText": "($213M)"
      },
      {
        "id": "personnel",
        "label": "Personel",
        "value": 94,
        "type": "cost",
        "col": 5,
        "order": 1,
        "notes": [
          "22% of revenue",
          "(4pp) Y/Y"
        ],
        "valueText": "($94M)"
      },
      {
        "id": "technology",
        "label": "Technology",
        "value": 23,
        "type": "cost",
        "col": 5,
        "order": 2,
        "notes": [],
        "valueText": "($23M)"
      },
      {
        "id": "da",
        "label": "D&A",
        "value": 19,
        "type": "cost",
        "col": 5,
        "order": 3,
        "notes": [],
        "valueText": "($19M)"
      },
      {
        "id": "ga",
        "label": "G&A",
        "value": 17,
        "type": "cost",
        "col": 5,
        "order": 4,
        "notes": [],
        "valueText": "($17M)"
      },
      {
        "id": "goodwill_impairment",
        "label": "Impairment of goodwill",
        "value": 370,
        "type": "cost",
        "col": 5,
        "order": 5,
        "notes": [],
        "valueText": "($370M)"
      }
    ],
    "links": [
      {
        "source": "experiences",
        "target": "revenue",
        "value": 285,
        "sourceWidth": 241,
        "targetWidth": 241,
        "y0": 604.5,
        "y1": 710.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#9ce9cd"
      },
      {
        "source": "hotels_other",
        "target": "revenue",
        "value": 152,
        "sourceWidth": 129,
        "targetWidth": 128,
        "y0": 999.5,
        "y1": 895.0,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#9ce9cd"
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 399,
        "sourceWidth": 337,
        "targetWidth": 336,
        "y0": 758.5,
        "y1": 654.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "revenue",
        "target": "cost_of_revenue",
        "value": 37,
        "sourceWidth": 32,
        "targetWidth": 31,
        "y0": 943.0,
        "y1": 1038.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 399,
        "sourceWidth": 336,
        "targetWidth": 338,
        "y0": 654.0,
        "y1": 758.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_loss",
        "target": "operating_expenses",
        "value": 336,
        "sourceWidth": 284,
        "targetWidth": 283,
        "y0": 1105.0,
        "y1": 1068.5,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "sm",
        "value": 213,
        "sourceWidth": 179,
        "targetWidth": 180,
        "y0": 678.5,
        "y1": 478.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "personnel",
        "value": 94,
        "sourceWidth": 80,
        "targetWidth": 79,
        "y0": 808.0,
        "y1": 679.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "technology",
        "value": 23,
        "sourceWidth": 16,
        "targetWidth": 16,
        "y0": 856.0,
        "y1": 798.0,
        "sourceOrder": 2,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "da",
        "value": 19,
        "sourceWidth": 15,
        "targetWidth": 14,
        "y0": 871.5,
        "y1": 888.0,
        "sourceOrder": 3,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "ga",
        "value": 17,
        "sourceWidth": 19,
        "targetWidth": 19,
        "y0": 888.5,
        "y1": 985.5,
        "sourceOrder": 4,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "goodwill_impairment",
        "value": 370,
        "sourceWidth": 312,
        "targetWidth": 312,
        "y0": 1054.0,
        "y1": 1219.0,
        "sourceOrder": 5,
        "targetOrder": 0,
        "linkTint": "#e08585"
      }
    ],
    "i18n": {
      "zh": {
        "name": "猫途鹰 · 2026 财年第三季度",
        "meta": {
          "title": "猫途鹰 2026 财年第三季度利润表",
          "period": "2026 财年第三季度",
          "titleTextLength": 2110
        },
        "nodes": {
          "experiences": {
            "label": "旅游体验",
            "notes": [
              "同比下降 3%",
              "旅游与活动预订平台"
            ]
          },
          "hotels_other": {
            "label": "酒店及其他",
            "notes": [
              "同比下降 23%"
            ]
          },
          "revenue": {
            "label": "营业收入",
            "notes": [
              "同比下降 11%"
            ]
          },
          "gross_profit": {
            "label": "毛利润",
            "notes": [
              "毛利率 91%",
              "同比下降 1 个百分点"
            ]
          },
          "cost_of_revenue": {
            "label": "营业成本",
            "notes": []
          },
          "operating_loss": {
            "label": "营业亏损",
            "notes": []
          },
          "operating_expenses": {
            "label": "营业费用",
            "notes": []
          },
          "sm": {
            "label": "销售与营销",
            "notes": [
              "占收入 49%",
              "同比上升 6 个百分点"
            ]
          },
          "personnel": {
            "label": "人员费用",
            "notes": [
              "占收入 22%",
              "同比下降 4 个百分点"
            ]
          },
          "technology": {
            "label": "技术",
            "notes": []
          },
          "da": {
            "label": "折旧与摊销",
            "notes": []
          },
          "ga": {
            "label": "一般及行政费用",
            "notes": []
          },
          "goodwill_impairment": {
            "label": "商誉减值",
            "notes": []
          }
        },
        "layout": {
          "labels": {
            "experiences": {
              "blocks": [
                {
                  "x": 420,
                  "top": 385,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400
                    },
                    {
                      "text": "同比下降 3%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 247,
                  "top": 612,
                  "anchor": "middle",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "旅游体验",
                      "size": 39,
                      "weight": 800
                    }
                  ],
                  "semanticRole": "top-aligned-side-label"
                },
                {
                  "x": 251,
                  "top": 663,
                  "anchor": "middle",
                  "lineGap": 5,
                  "lines": [
                    {
                      "text": "旅游与活动预订平台",
                      "size": 26,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ],
                  "semanticRole": "note"
                }
              ]
            },
            "hotels_other": {
              "blocks": [
                {
                  "x": 423,
                  "top": 843,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400
                    },
                    {
                      "text": "同比下降 23%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 252,
                  "top": 979,
                  "anchor": "middle",
                  "lineGap": 12,
                  "lines": [
                    {
                      "text": "酒店及其他",
                      "size": 36,
                      "weight": 800
                    }
                  ]
                }
              ]
            },
            "revenue": {
              "blocks": [
                {
                  "x": 889,
                  "top": 446,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "营业收入",
                      "size": 40,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400
                    },
                    {
                      "text": "同比下降 11%",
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
                  "x": 1353,
                  "top": 305,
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
                      "text": "毛利率 91%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比下降 1 个百分点",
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
                  "x": 1354,
                  "top": 1088,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "营业成本",
                      "size": 34,
                      "weight": 800
                    }
                  ]
                },
                {
                  "x": 1354,
                  "top": 1142,
                  "anchor": "middle",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 33,
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "operating_loss": {
              "blocks": [
                {
                  "x": 1592,
                  "top": 1265,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "营业亏损",
                      "size": 39,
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
            "operating_expenses": {
              "blocks": [
                {
                  "x": 1822,
                  "top": 448,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "营业费用",
                      "size": 35,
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
            "sm": {
              "blocks": [
                {
                  "x": 2494.0,
                  "top": 420,
                  "anchor": "end",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "销售与营销",
                      "size": 31,
                      "weight": 800
                    }
                  ]
                },
                {
                  "x": 2503.0,
                  "top": 420,
                  "anchor": "start",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 31,
                      "weight": 400
                    }
                  ]
                },
                {
                  "x": 2490,
                  "top": 462,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "占收入 49%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比上升 6 个百分点",
                      "size": 27,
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
                  "x": 2497.0,
                  "top": 640,
                  "anchor": "end",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "人员费用",
                      "size": 31,
                      "weight": 800
                    }
                  ]
                },
                {
                  "x": 2506.0,
                  "top": 640,
                  "anchor": "start",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 31,
                      "weight": 400
                    }
                  ]
                },
                {
                  "x": 2490,
                  "top": 682,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "占收入 22%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比下降 4 个百分点",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "technology": {
              "blocks": [
                {
                  "x": 2462.5,
                  "top": 783,
                  "anchor": "end",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "技术",
                      "size": 31,
                      "weight": 800
                    }
                  ]
                },
                {
                  "x": 2471.5,
                  "top": 783,
                  "anchor": "start",
                  "lineGap": 6,
                  "lines": [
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
                  "x": 2510.0,
                  "top": 876,
                  "anchor": "end",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "折旧与摊销",
                      "size": 31,
                      "weight": 800
                    }
                  ]
                },
                {
                  "x": 2519.0,
                  "top": 876,
                  "anchor": "start",
                  "lineGap": 6,
                  "lines": [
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
                  "x": 2492.5,
                  "top": 975,
                  "anchor": "end",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "管理费用",
                      "size": 31,
                      "weight": 800
                    }
                  ]
                },
                {
                  "x": 2501.5,
                  "top": 975,
                  "anchor": "start",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 31,
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "goodwill_impairment": {
              "blocks": [
                {
                  "x": 2490,
                  "top": 1177,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "商誉减值",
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
        }
      }
    }
  };
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
}
