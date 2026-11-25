(function () {
  const d = {
    "key": "nvidia-q3-fy27",
    "name": "NVIDIA · Q3 FY27",
    "meta": {
      "title": "NVIDIA Q3 FY27 Income Statement",
      "period": "Q3 FY27",
      "periodNote": "Ending Oct. 2026",
      "periodX": 2468,
      "periodY": 303,
      "periodNoteY": 345,
      "titleX": 1333.5,
      "titleY": 198,
      "titleSize": 123,
      "titleTextLength": 2164,
      "currency": "$",
      "unit": "B",
      "decimals": 1,
      "referenceImage": {
        "src": "input/processed/nvidia-q3-fy27.png",
        "width": 2667,
        "height": 1500
      },
      "logoX": 1002,
      "logoY": 230,
      "logoWidth": 350,
      "logoHeight": 252,
      "logoViewBox": "0 0 350 252",
      "logoSvg": `<path d="${window.SANKEY_BRAND.nvidia}" transform="translate(21,-30) scale(10)" fill="#77b900"/>
          <text x="172" y="247" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-size="82" font-weight="800" textLength="332" lengthAdjust="spacingAndGlyphs" fill="#000000">NVIDIA<tspan font-size="24">&#174;</tspan></text>`
    },
    "nodes": [
      {
        "id": "hyperscale",
        "label": "Hyperscale",
        "value": 60.1,
        "notes": [
          "+71% Y/Y"
        ],
        "col": 0,
        "order": 0,
        "type": "source",
        "labelSide": "split-left"
      },
      {
        "id": "ai_clouds",
        "label": [
          "AI Clouds,",
          "Industrial,",
          "& Enterprise"
        ],
        "value": 47.5,
        "notes": [
          "+195% Y/Y"
        ],
        "col": 0,
        "order": 1,
        "type": "source",
        "labelSide": "split-left"
      },
      {
        "id": "data_center",
        "label": "Data Center",
        "value": 107.6,
        "notes": [
          "+110% Y/Y"
        ],
        "col": 1,
        "order": 0,
        "type": "source",
        "labelSide": "above"
      },
      {
        "id": "edge",
        "label": "Edge Computing",
        "value": 8.2,
        "notes": [
          "+42% Y/Y"
        ],
        "col": 1,
        "order": 1,
        "type": "source",
        "labelSide": "above",
        "color": "#76b900",
        "labelColor": "#76b900",
        "linkTint": "#bad785"
      },
      {
        "id": "revenue",
        "label": "Revenue",
        "value": 115.8,
        "notes": [
          "+103% Y/Y"
        ],
        "col": 2,
        "order": 0,
        "type": "hub",
        "labelSide": "above"
      },
      {
        "id": "gross_profit",
        "label": [
          "Gross",
          "profit"
        ],
        "value": 86.7,
        "notes": [
          "75% margin",
          "+1pp Y/Y"
        ],
        "col": 3,
        "order": 0,
        "type": "profit",
        "labelSide": "above"
      },
      {
        "id": "cost_of_revenue",
        "label": [
          "Cost of",
          "revenue"
        ],
        "value": 29.2,
        "col": 3,
        "order": 1,
        "type": "cost",
        "labelSide": "below"
      },
      {
        "id": "operating_profit",
        "label": [
          "Operating",
          "profit"
        ],
        "value": 77.5,
        "notes": [
          "67% margin",
          "+4pp Y/Y"
        ],
        "col": 4,
        "order": 0,
        "type": "profit",
        "labelSide": "above"
      },
      {
        "id": "operating_expenses",
        "label": [
          "Operating",
          "expenses"
        ],
        "value": 9.2,
        "col": 4,
        "order": 1,
        "type": "cost",
        "labelSide": "below"
      },
      {
        "id": "other",
        "label": "Other",
        "value": 1.5,
        "col": 5,
        "order": 0,
        "type": "profit",
        "labelSide": "above"
      },
      {
        "id": "net_profit",
        "label": [
          "Net",
          "profit"
        ],
        "value": 65.3,
        "notes": [
          "56% margin",
          "+0pp Y/Y"
        ],
        "col": 6,
        "order": 0,
        "type": "profit",
        "labelSide": "right"
      },
      {
        "id": "tax",
        "label": "Tax",
        "value": 13.7,
        "col": 6,
        "order": 1,
        "type": "cost",
        "labelSide": "right"
      },
      {
        "id": "rnd",
        "label": [
          "Research &",
          "Development"
        ],
        "value": 7.5,
        "notes": [
          "6% of revenue",
          "(2pp) Y/Y"
        ],
        "col": 6,
        "order": 2,
        "type": "cost",
        "labelSide": "right"
      },
      {
        "id": "sga",
        "label": [
          "Sales, General",
          "& Admin"
        ],
        "value": 1.7,
        "notes": [
          "1% of revenue",
          "(1pp) Y/Y"
        ],
        "col": 6,
        "order": 3,
        "type": "cost",
        "labelSide": "right"
      }
    ],
    "links": [
      {
        "source": "hyperscale",
        "target": "data_center",
        "value": 60.1,
        "sourceWidth": 236,
        "targetWidth": 235,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "ai_clouds",
        "target": "data_center",
        "value": 47.5,
        "sourceWidth": 187,
        "targetWidth": 187,
        "sourceOrder": 0,
        "targetOrder": 1
      },
      {
        "source": "data_center",
        "target": "revenue",
        "value": 107.6,
        "sourceWidth": 422,
        "targetWidth": 421,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "edge",
        "target": "revenue",
        "value": 8.2,
        "sourceWidth": 32,
        "targetWidth": 33,
        "sourceOrder": 0,
        "targetOrder": 1
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 86.7,
        "sourceWidth": 339,
        "targetWidth": 339,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "revenue",
        "target": "cost_of_revenue",
        "value": 29.2,
        "sourceWidth": 115,
        "targetWidth": 114,
        "sourceOrder": 1,
        "targetOrder": 0
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 77.5,
        "sourceWidth": 303,
        "targetWidth": 304,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 9.2,
        "sourceWidth": 36,
        "targetWidth": 36,
        "sourceOrder": 1,
        "targetOrder": 0
      },
      {
        "source": "other",
        "target": "net_profit",
        "value": 1.5,
        "sourceWidth": 6,
        "targetWidth": 6,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 63.8,
        "sourceWidth": 249,
        "targetWidth": 249,
        "sourceOrder": 0,
        "targetOrder": 1
      },
      {
        "source": "operating_profit",
        "target": "tax",
        "value": 13.7,
        "sourceWidth": 55,
        "targetWidth": 54,
        "sourceOrder": 1,
        "targetOrder": 0
      },
      {
        "source": "operating_expenses",
        "target": "rnd",
        "value": 7.5,
        "sourceWidth": 29,
        "targetWidth": 30,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "operating_expenses",
        "target": "sga",
        "value": 1.7,
        "sourceWidth": 7,
        "targetWidth": 6,
        "sourceOrder": 1,
        "targetOrder": 0
      }
    ],
    "layout": {
      "scale": 3.92,
      "nodes": {
        "hyperscale": {
          "x": 382,
          "y": 479,
          "width": 73,
          "height": 236
        },
        "ai_clouds": {
          "x": 382,
          "y": 885,
          "width": 73,
          "height": 187
        },
        "data_center": {
          "x": 756,
          "y": 582,
          "width": 72,
          "height": 422
        },
        "edge": {
          "x": 756,
          "y": 1204,
          "width": 72,
          "height": 32
        },
        "revenue": {
          "x": 1129,
          "y": 650,
          "width": 73,
          "height": 454
        },
        "gross_profit": {
          "x": 1503,
          "y": 577,
          "width": 73,
          "height": 339
        },
        "cost_of_revenue": {
          "x": 1503,
          "y": 1089,
          "width": 73,
          "height": 114
        },
        "operating_profit": {
          "x": 1877,
          "y": 504,
          "width": 73,
          "height": 304
        },
        "operating_expenses": {
          "x": 1877,
          "y": 945,
          "width": 73,
          "height": 36
        },
        "other": {
          "x": 2115,
          "y": 394,
          "width": 72,
          "height": 6
        },
        "net_profit": {
          "x": 2250,
          "y": 418,
          "width": 73,
          "height": 255
        },
        "tax": {
          "x": 2250,
          "y": 815,
          "width": 73,
          "height": 54
        },
        "rnd": {
          "x": 2250,
          "y": 996,
          "width": 73,
          "height": 30
        },
        "sga": {
          "x": 2250,
          "y": 1225,
          "width": 73,
          "height": 6
        }
      },
      "labels": {
        "hyperscale": {
          "blocks": [
            {
              "parts": [
                "name"
              ],
              "x": 320,
              "top": 573,
              "anchor": "end",
              "nameSize": 39,
              "valueSize": 40,
              "noteSize": 28,
              "lineGap": 6
            },
            {
              "parts": [
                "value",
                "notes"
              ],
              "x": 420,
              "top": 383,
              "anchor": "middle",
              "nameSize": 39,
              "valueSize": 40,
              "noteSize": 28,
              "lineGap": 6
            }
          ]
        },
        "ai_clouds": {
          "blocks": [
            {
              "parts": [
                "name"
              ],
              "x": 330,
              "top": 910,
              "anchor": "end",
              "nameSize": 39,
              "valueSize": 40,
              "noteSize": 28,
              "lineGap": 8
            },
            {
              "parts": [
                "value",
                "notes"
              ],
              "x": 420,
              "top": 787,
              "anchor": "middle",
              "nameSize": 39,
              "valueSize": 40,
              "noteSize": 28,
              "lineGap": 6
            }
          ]
        },
        "data_center": {
          "blocks": [
            {
              "parts": [
                "name",
                "value",
                "notes"
              ],
              "x": 792,
              "top": 435,
              "anchor": "middle",
              "nameSize": 39,
              "valueSize": 40,
              "noteSize": 28,
              "lineGap": 6
            }
          ],
          "icons": {
            "names": [
              "server"
            ],
            "x": 750,
            "y": 322,
            "size": 84,
            "color": "#000000",
            "strokeWidth": 2.15
          }
        },
        "edge": {
          "blocks": [
            {
              "parts": [
                "name",
                "value",
                "notes"
              ],
              "x": 795,
              "top": 1053,
              "anchor": "middle",
              "nameSize": 39,
              "valueSize": 40,
              "noteSize": 28,
              "lineGap": 6
            }
          ],
          "icons": {
            "names": [
              "controller",
              "eye",
              "car",
              "factory"
            ],
            "x": 226,
            "y": 1154,
            "size": 103,
            "gap": 23,
            "color": "#000000",
            "strokeWidth": 2.15
          }
        },
        "revenue": {
          "blocks": [
            {
              "parts": [
                "name",
                "value",
                "notes"
              ],
              "x": 1166,
              "top": 499,
              "anchor": "middle",
              "nameSize": 39,
              "valueSize": 40,
              "noteSize": 28,
              "lineGap": 6
            }
          ]
        },
        "gross_profit": {
          "blocks": [
            {
              "parts": [
                "name",
                "value",
                "notes"
              ],
              "x": 1539,
              "top": 334,
              "anchor": "middle",
              "nameSize": 39,
              "valueSize": 40,
              "noteSize": 28,
              "lineGap": 6
            }
          ]
        },
        "cost_of_revenue": {
          "blocks": [
            {
              "parts": [
                "name",
                "value"
              ],
              "x": 1540,
              "top": 1218,
              "anchor": "middle",
              "nameSize": 37,
              "valueSize": 37,
              "noteSize": 28,
              "lineGap": 6
            }
          ]
        },
        "operating_profit": {
          "blocks": [
            {
              "parts": [
                "name",
                "value",
                "notes"
              ],
              "x": 1913,
              "top": 261,
              "anchor": "middle",
              "nameSize": 39,
              "valueSize": 40,
              "noteSize": 28,
              "lineGap": 6
            }
          ]
        },
        "operating_expenses": {
          "blocks": [
            {
              "parts": [
                "name",
                "value"
              ],
              "x": 1913,
              "top": 998,
              "anchor": "middle",
              "nameSize": 37,
              "valueSize": 37,
              "noteSize": 28,
              "lineGap": 6
            }
          ]
        },
        "other": {
          "blocks": [
            {
              "parts": [
                "name",
                "value"
              ],
              "x": 2151,
              "top": 303,
              "anchor": "middle",
              "nameSize": 31,
              "valueSize": 31,
              "noteSize": 28,
              "lineGap": 4
            }
          ]
        },
        "net_profit": {
          "blocks": [
            {
              "parts": [
                "name",
                "value",
                "notes"
              ],
              "x": 2467,
              "top": 433,
              "anchor": "middle",
              "nameSize": 39,
              "valueSize": 40,
              "noteSize": 28,
              "lineGap": 6
            }
          ]
        },
        "tax": {
          "blocks": [
            {
              "parts": [
                "name",
                "value"
              ],
              "x": 2474,
              "top": 800,
              "anchor": "middle",
              "nameSize": 31,
              "valueSize": 31,
              "noteSize": 28,
              "lineGap": 4
            }
          ]
        },
        "rnd": {
          "blocks": [
            {
              "parts": [
                "name",
                "value",
                "notes"
              ],
              "x": 2476,
              "top": 962,
              "anchor": "middle",
              "nameSize": 31,
              "valueSize": 31,
              "noteSize": 28,
              "lineGap": 4
            }
          ]
        },
        "sga": {
          "blocks": [
            {
              "parts": [
                "name",
                "value",
                "notes"
              ],
              "x": 2476,
              "top": 1180,
              "anchor": "middle",
              "nameSize": 31,
              "valueSize": 31,
              "noteSize": 28,
              "lineGap": 4
            }
          ]
        }
      }
    },
    "render": {
      "background": "#f2f2f2",
      "titleColor": "#155077",
      "subtitleColor": "#666666",
      "noteColor": "#666666",
      "palette": {
        "source": {
          "node": "#008564",
          "label": "#008564"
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
        "source": "#85c1b2",
        "hub": null,
        "profit": "#99cd99",
        "cost": "#e08585"
      },
      "linkOpacity": 1,
      "interfaceAudit": {
        "mode": "error"
      }
    },
    "i18n": {
      "zh": {
        "name": "NVIDIA · 2027 财年第三季度",
        "meta": {
          "title": "NVIDIA 2027 财年第三季度利润表",
          "period": "2027 财年第三季度",
          "periodNote": "截至 2026 年 10 月",
          "titleTextLength": 1770
        },
        "nodes": {
          "hyperscale": {
            "label": "超大规模",
            "notes": [
              "同比 +71%"
            ]
          },
          "ai_clouds": {
            "label": "AI 云、工业与企业",
            "notes": [
              "同比 +195%"
            ]
          },
          "data_center": {
            "label": "数据中心",
            "notes": [
              "同比 +110%"
            ]
          },
          "edge": {
            "label": "边缘计算",
            "notes": [
              "同比 +42%"
            ]
          },
          "revenue": {
            "label": "收入",
            "notes": [
              "同比 +103%"
            ]
          },
          "gross_profit": {
            "label": "毛利润",
            "notes": [
              "利润率 75%",
              "同比 +1 个百分点"
            ]
          },
          "cost_of_revenue": {
            "label": "收入成本"
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 67%",
              "同比 +4 个百分点"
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
              "利润率 56%",
              "同比 +0 个百分点"
            ]
          },
          "tax": {
            "label": "税费"
          },
          "rnd": {
            "label": "研发",
            "notes": [
              "占收入 6%",
              "同比 (2 个百分点)"
            ]
          },
          "sga": {
            "label": "销售、一般及行政",
            "notes": [
              "占收入 1%",
              "同比 (1 个百分点)"
            ]
          }
        },
        "layout": {
          "labels": {
            "ai_clouds": {
              "blocks": [
                {
                  "parts": [
                    "name"
                  ],
                  "x": 350,
                  "top": 957,
                  "anchor": "end",
                  "nameSize": 31,
                  "valueSize": 40,
                  "noteSize": 28,
                  "lineGap": 6
                },
                {
                  "parts": [
                    "value",
                    "notes"
                  ],
                  "x": 420,
                  "top": 787,
                  "anchor": "middle",
                  "nameSize": 39,
                  "valueSize": 40,
                  "noteSize": 28,
                  "lineGap": 6
                }
              ]
            }
          }
        }
      }
    }
  };

  (window.DATASETS = window.DATASETS || []).push(d);
})();
