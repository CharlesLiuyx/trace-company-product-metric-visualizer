/* Q3 FY26 Sankey adapter measured against the Source. */
(function () {
  'use strict';
  const d = {
    "key": "arista-q3-fy26",
    "name": "Arista · Q3 FY26",
    "company": "Arista",
    "meta": {
      "company": "Arista",
      "title": "Arista Q3 FY26 Income Statement",
      "period": "Q3 FY26",
      "periodNote": "",
      "currency": "$",
      "unit": "B",
      "decimals": 1,
      "referenceImage": {
        "src": "input/processed/arista-q3-fy26.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1333.5,
      "titleY": 199,
      "titleSize": 128,
      "titleWeight": 800,
      "titleTextLength": 2100,
      "hidePeriodStamp": true,
      "logoWidth": 555,
      "logoHeight": 88,
      "logoY": 349,
      "logoViewBox": "0 0 1115 175",
      "logoSvg": "\n    <g fill=\"#16325B\">\n      <path d=\"M391.027 103.426c36.994 0 55.491-25.688 55.491-51.378 0-25.688-18.498-50.353-57.546-50.353-28.773-1.029-134.617-1.029-134.617-1.029v173.668h32.879V28.413c25.691 0 90.43 0 103.79 0 18.496 0 27.745 6.163 27.745 23.635 0 14.385-9.247 22.606-26.718 22.606h-86.315l102.761 98.648h40.078l-73.991-71.932c7.197 2.056 15.417 2.056 16.444 2.056z\"/>\n      <path d=\"M480.429.669h31.856v173.665h-31.856z\"/>\n      <path d=\"M916.137 27.387V.669h-167.824l-18.497 26.718h86.641v146.947h31.856V27.387z\"/>\n      <path d=\"M678.756 72.6h-81.182c-16.438 0-25.689-7.192-25.689-21.58 0-16.44 11.305-23.633 25.689-23.633h110.98L722.941.669H596.546c-28.775 0-52.407 21.577-52.407 51.382 0 26.715 22.608 48.294 53.434 48.294h81.182c18.5 0 28.775 8.224 28.775 23.637 0 13.357-11.305 22.608-28.775 22.608H566.748l-16.44 27.744h132.558c33.912 0 52.406-24.658 52.406-52.404 0-25.697-21.58-49.33-56.516-49.33z\"/>\n      <path d=\"M1079.523 174.334h33.912s-94.539-149.003-102.764-162.362c-9.244-15.415-25.689-14.385-34.938-1.028-7.195 11.301-102.762 162.359-102.762 162.359h33.91l31.855-51.378h68.852l17.467-27.746h-67.82l36.996-59.603z\"/>\n      <path d=\"M104.325 11.972C97.133 23.272 1.564 174.334 1.564 174.334h33.91l31.858-51.381h67.822l17.47-27.746H84.8l36.993-59.602 86.321 137.697h33.911S147.483 24.301 139.26 10.943C130.013-2.413 113.574-1.387 104.325 11.972z\"/>\n    </g>",
      "logoX": 571
    },
    "render": {
      "width": 2667,
      "height": 1500,
      "background": "#f2f2f2",
      "interfaceAudit": {
        "mode": "error"
      },
      "titleColor": "#155077",
      "subtitleColor": "#666666",
      "noteColor": "#666666",
      "nodeRadius": 0,
      "palette": {
        "source": {
          "node": "#23395d",
          "label": "#23395d"
        },
        "hub": {
          "node": "#23395d",
          "label": "#23395d"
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
        "source": "#959faf",
        "hub": "#959faf",
        "profit": "#99cd99",
        "cost": "#e08585"
      },
      "linkOpacity": 1,
      "type": {
        "name": 40,
        "value": 39,
        "note": 28,
        "lineGap": 8
      }
    },
    "layout": {
      "scale": 1,
      "nodes": {
        "product": {
          "x": 359,
          "y": 563,
          "width": 72,
          "height": 298
        },
        "service": {
          "x": 359,
          "y": 1087,
          "width": 72,
          "height": 43
        },
        "revenue": {
          "x": 826,
          "y": 663,
          "width": 72,
          "height": 343
        },
        "gross_profit": {
          "x": 1293,
          "y": 580,
          "width": 72,
          "height": 219
        },
        "cost_of_revenue": {
          "x": 1293,
          "y": 1009,
          "width": 72,
          "height": 125
        },
        "product_cor": {
          "x": 1533,
          "y": 1055,
          "width": 72,
          "height": 118
        },
        "service_cor": {
          "x": 1535,
          "y": 1248,
          "width": 72,
          "height": 7
        },
        "operating_profit": {
          "x": 1761,
          "y": 493,
          "width": 72,
          "height": 153
        },
        "operating_expenses": {
          "x": 1761,
          "y": 814,
          "width": 72,
          "height": 65
        },
        "other_income": {
          "x": 2086,
          "y": 555,
          "width": 72,
          "height": 26
        },
        "net_profit": {
          "x": 2227,
          "y": 382,
          "width": 72,
          "height": 146
        },
        "tax": {
          "x": 2227,
          "y": 723,
          "width": 72,
          "height": 33
        },
        "rnd": {
          "x": 2227,
          "y": 893,
          "width": 72,
          "height": 44
        },
        "sm": {
          "x": 2227,
          "y": 1110,
          "width": 72,
          "height": 15
        },
        "ga": {
          "x": 2227,
          "y": 1287,
          "width": 72,
          "height": 3.5
        }
      },
      "labels": {
        "product": {
          "blocks": [
            {
              "x": 395,
              "top": 473,
              "anchor": "middle",
              "parts": [
                "value"
              ],
              "valueSize": 39
            },
            {
              "x": 395,
              "top": 524,
              "anchor": "middle",
              "lines": [
                {
                  "text": "+67% Y/Y",
                  "size": 28,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 230,
              "top": 641,
              "anchor": "middle",
              "parts": [
                "name"
              ],
              "nameSize": 40,
              "semanticRole": "source-offset-label"
            },
            {
              "x": 230,
              "top": 693,
              "anchor": "middle",
              "lines": [
                {
                  "text": "61% gross margin",
                  "size": 28,
                  "color": "#777777"
                },
                {
                  "text": "(0pp) Y/Y",
                  "size": 28,
                  "color": "#777777"
                }
              ],
              "semanticRole": "source-offset-label"
            }
          ]
        },
        "service": {
          "blocks": [
            {
              "x": 395,
              "top": 994,
              "anchor": "middle",
              "parts": [
                "value"
              ],
              "valueSize": 39
            },
            {
              "x": 395,
              "top": 1045,
              "anchor": "middle",
              "lines": [
                {
                  "text": "+18% Y/Y",
                  "size": 28,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 230,
              "top": 1067,
              "anchor": "middle",
              "parts": [
                "name"
              ],
              "nameSize": 40,
              "semanticRole": "source-offset-label"
            },
            {
              "x": 230,
              "top": 1119,
              "anchor": "middle",
              "lines": [
                {
                  "text": "84% gross margin",
                  "size": 28,
                  "color": "#777777"
                },
                {
                  "text": "+2pp Y/Y",
                  "size": 28,
                  "color": "#777777"
                }
              ],
              "semanticRole": "source-offset-label"
            }
          ]
        },
        "revenue": {
          "blocks": [
            {
              "x": 866,
              "top": 517,
              "anchor": "middle",
              "parts": [
                "name",
                "value"
              ],
              "nameSize": 40,
              "valueSize": 39,
              "lineGap": 9
            },
            {
              "x": 866,
              "top": 622,
              "anchor": "middle",
              "lines": [
                {
                  "text": "+58% Y/Y",
                  "size": 28,
                  "color": "#777777"
                }
              ]
            }
          ]
        },
        "gross_profit": {
          "blocks": [
            {
              "x": 1329,
              "top": 396,
              "anchor": "middle",
              "parts": [
                "name",
                "value"
              ],
              "nameSize": 40,
              "valueSize": 39,
              "lineGap": 9
            },
            {
              "x": 1329,
              "top": 501,
              "anchor": "middle",
              "lines": [
                {
                  "text": "64% margin",
                  "size": 28,
                  "color": "#777777"
                },
                {
                  "text": "(1pp) Y/Y",
                  "size": 28,
                  "color": "#777777"
                }
              ]
            }
          ]
        },
        "cost_of_revenue": {
          "blocks": [
            {
              "x": 1329,
              "top": 1154,
              "anchor": "middle",
              "parts": [
                "name",
                "value"
              ],
              "nameSize": 34,
              "valueSize": 34,
              "lineGap": 6
            }
          ]
        },
        "product_cor": {
          "blocks": [
            {
              "x": 1638,
              "top": 1079,
              "anchor": "start",
              "parts": [
                "name",
                "value"
              ],
              "nameSize": 31,
              "valueSize": 31,
              "lineGap": 8
            }
          ]
        },
        "service_cor": {
          "blocks": [
            {
              "x": 1643,
              "top": 1217,
              "anchor": "start",
              "parts": [
                "name",
                "value"
              ],
              "nameSize": 31,
              "valueSize": 31,
              "lineGap": 8
            }
          ]
        },
        "operating_profit": {
          "blocks": [
            {
              "x": 1797,
              "top": 309,
              "anchor": "middle",
              "parts": [
                "name",
                "value"
              ],
              "nameSize": 40,
              "valueSize": 39,
              "lineGap": 9
            },
            {
              "x": 1797,
              "top": 414,
              "anchor": "middle",
              "lines": [
                {
                  "text": "45% margin",
                  "size": 28,
                  "color": "#777777"
                },
                {
                  "text": "+3pp Y/Y",
                  "size": 28,
                  "color": "#777777"
                }
              ]
            }
          ]
        },
        "operating_expenses": {
          "blocks": [
            {
              "x": 1797,
              "top": 898,
              "anchor": "middle",
              "parts": [
                "name",
                "value"
              ],
              "nameSize": 34,
              "valueSize": 34,
              "lineGap": 6
            }
          ]
        },
        "other_income": {
          "blocks": [
            {
              "x": 2122,
              "top": 598,
              "anchor": "middle",
              "parts": [
                "name",
                "value"
              ],
              "nameSize": 31,
              "valueSize": 31,
              "lineGap": 8
            }
          ]
        },
        "net_profit": {
          "blocks": [
            {
              "x": 2432,
              "top": 380,
              "anchor": "middle",
              "parts": [
                "name",
                "value"
              ],
              "nameSize": 40,
              "valueSize": 39,
              "lineGap": 9
            },
            {
              "x": 2432,
              "top": 486,
              "anchor": "middle",
              "lines": [
                {
                  "text": "43% margin",
                  "size": 28,
                  "color": "#777777"
                },
                {
                  "text": "+6pp Y/Y",
                  "size": 28,
                  "color": "#777777"
                }
              ]
            }
          ]
        },
        "tax": {
          "blocks": [
            {
              "x": 2432,
              "top": 705,
              "anchor": "middle",
              "parts": [
                "name",
                "value"
              ],
              "nameSize": 31,
              "valueSize": 31,
              "lineGap": 8
            }
          ]
        },
        "rnd": {
          "blocks": [
            {
              "x": 2438,
              "top": 880,
              "anchor": "middle",
              "parts": [
                "name",
                "value"
              ],
              "nameSize": 31,
              "valueSize": 31,
              "lineGap": 8
            },
            {
              "x": 2438,
              "top": 965,
              "anchor": "middle",
              "lines": [
                {
                  "text": "13% of revenue",
                  "size": 28,
                  "color": "#777777"
                },
                {
                  "text": "(1pp) Y/Y",
                  "size": 28,
                  "color": "#777777"
                }
              ]
            }
          ]
        },
        "sm": {
          "blocks": [
            {
              "x": 2432,
              "top": 1062,
              "anchor": "middle",
              "parts": [
                "name",
                "value"
              ],
              "nameSize": 31,
              "valueSize": 31,
              "lineGap": 8
            },
            {
              "x": 2432,
              "top": 1147,
              "anchor": "middle",
              "lines": [
                {
                  "text": "4% of revenue",
                  "size": 28,
                  "color": "#777777"
                },
                {
                  "text": "(2pp) Y/Y",
                  "size": 28,
                  "color": "#777777"
                }
              ]
            }
          ]
        },
        "ga": {
          "blocks": [
            {
              "x": 2432,
              "top": 1236,
              "anchor": "middle",
              "parts": [
                "name",
                "value"
              ],
              "nameSize": 31,
              "valueSize": 31,
              "lineGap": 8
            },
            {
              "x": 2432,
              "top": 1321,
              "anchor": "middle",
              "lines": [
                {
                  "text": "1% of revenue",
                  "size": 28,
                  "color": "#777777"
                },
                {
                  "text": "(0pp) Y/Y",
                  "size": 28,
                  "color": "#777777"
                }
              ]
            }
          ]
        }
      }
    },
    "nodes": [
      {
        "id": "product",
        "col": 0,
        "order": 0,
        "type": "source",
        "label": "Product",
        "value": 3.19,
        "notes": [
          "+67% Y/Y",
          "61% gross margin",
          "(0pp) Y/Y"
        ],
        "color": "#23395d",
        "labelColor": "#23395d",
        "linkTint": "#959faf"
      },
      {
        "id": "service",
        "col": 0,
        "order": 1,
        "type": "source",
        "label": "Service",
        "value": 0.4676,
        "notes": [
          "+18% Y/Y",
          "84% gross margin",
          "+2pp Y/Y"
        ],
        "color": "#23395d",
        "labelColor": "#23395d",
        "linkTint": "#959faf"
      },
      {
        "id": "revenue",
        "col": 1,
        "order": 0,
        "type": "hub",
        "label": "Revenue",
        "value": 3.6576,
        "notes": [
          "+58% Y/Y"
        ],
        "color": "#23395d",
        "labelColor": "#23395d"
      },
      {
        "id": "gross_profit",
        "col": 2,
        "order": 0,
        "type": "profit",
        "label": "Gross profit",
        "value": 2.3257,
        "notes": [
          "64% margin",
          "(1pp) Y/Y"
        ]
      },
      {
        "id": "cost_of_revenue",
        "col": 2,
        "order": 1,
        "type": "cost",
        "label": [
          "Cost of",
          "revenue"
        ],
        "value": 1.3319
      },
      {
        "id": "operating_profit",
        "col": 3,
        "order": 0,
        "type": "profit",
        "label": "Operating profit",
        "value": 1.6424,
        "notes": [
          "45% margin",
          "+3pp Y/Y"
        ]
      },
      {
        "id": "operating_expenses",
        "col": 3,
        "order": 1,
        "type": "cost",
        "label": [
          "Operating",
          "expenses"
        ],
        "value": 0.6833
      },
      {
        "id": "product_cor",
        "col": 3,
        "order": 2,
        "type": "cost",
        "label": "Product",
        "value": 1.2551
      },
      {
        "id": "service_cor",
        "col": 3,
        "order": 3,
        "type": "cost",
        "label": "Service",
        "value": 0.0768
      },
      {
        "id": "other_income",
        "col": 4,
        "order": 0,
        "type": "profit",
        "label": "Other",
        "value": 0.2731
      },
      {
        "id": "net_profit",
        "col": 5,
        "order": 0,
        "type": "profit",
        "label": "Net profit",
        "value": 1.5604,
        "notes": [
          "43% margin",
          "+6pp Y/Y"
        ]
      },
      {
        "id": "tax",
        "col": 5,
        "order": 1,
        "type": "cost",
        "label": "Tax",
        "value": 0.3551
      },
      {
        "id": "rnd",
        "col": 5,
        "order": 2,
        "type": "cost",
        "label": "R&D",
        "value": 0.4869,
        "notes": [
          "13% of revenue",
          "(1pp) Y/Y"
        ]
      },
      {
        "id": "sm",
        "col": 5,
        "order": 3,
        "type": "cost",
        "label": "S&M",
        "value": 0.1566,
        "notes": [
          "4% of revenue",
          "(2pp) Y/Y"
        ]
      },
      {
        "id": "ga",
        "col": 5,
        "order": 4,
        "type": "cost",
        "label": "G&A",
        "value": 0.04,
        "notes": [
          "1% of revenue",
          "(0pp) Y/Y"
        ],
        "valueText": "($40M)"
      }
    ],
    "links": [
      {
        "source": "product",
        "target": "revenue",
        "value": 3.19,
        "sourceWidth": 298,
        "targetWidth": 299,
        "y0": 712,
        "y1": 812.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#959faf"
      },
      {
        "source": "service",
        "target": "revenue",
        "value": 0.4676,
        "sourceWidth": 43,
        "targetWidth": 44,
        "y0": 1108.5,
        "y1": 984,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#959faf"
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 2.3257,
        "sourceWidth": 217,
        "targetWidth": 219,
        "y0": 771.5,
        "y1": 689.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "revenue",
        "target": "cost_of_revenue",
        "value": 1.3319,
        "sourceWidth": 126,
        "targetWidth": 125,
        "y0": 943,
        "y1": 1071.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 1.6424,
        "sourceWidth": 154,
        "targetWidth": 153,
        "y0": 657,
        "y1": 569.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 0.6833,
        "sourceWidth": 65,
        "targetWidth": 65,
        "y0": 766.5,
        "y1": 846.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "cost_of_revenue",
        "target": "product_cor",
        "value": 1.2551,
        "sourceWidth": 118,
        "targetWidth": 118,
        "y0": 1068,
        "y1": 1114,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "cost_of_revenue",
        "target": "service_cor",
        "value": 0.0768,
        "sourceWidth": 7,
        "targetWidth": 7,
        "y0": 1130.5,
        "y1": 1251.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 1.2873,
        "sourceWidth": 120,
        "targetWidth": 120,
        "y0": 553,
        "y1": 442,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#99cd99"
      },
      {
        "source": "operating_profit",
        "target": "tax",
        "value": 0.3551,
        "sourceWidth": 33,
        "targetWidth": 33,
        "y0": 629.5,
        "y1": 739.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "other_income",
        "target": "net_profit",
        "value": 0.2731,
        "sourceWidth": 26,
        "targetWidth": 26,
        "y0": 568,
        "y1": 515,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#99cd99"
      },
      {
        "source": "operating_expenses",
        "target": "rnd",
        "value": 0.4869,
        "sourceWidth": 46,
        "targetWidth": 44,
        "y0": 837,
        "y1": 915,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "sm",
        "value": 0.1566,
        "sourceWidth": 15,
        "targetWidth": 15,
        "y0": 867.5,
        "y1": 1117.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "ga",
        "value": 0.04,
        "sourceWidth": 4,
        "targetWidth": 3.5,
        "y0": 877,
        "y1": 1288.75,
        "sourceOrder": 2,
        "targetOrder": 0,
        "linkTint": "#e08585"
      }
    ],
    "i18n": {
      "zh": {
        "name": "阿里斯塔网络 · 2026 财年第三季度",
        "meta": {
          "title": "阿里斯塔网络 2026 财年第三季度利润表",
          "period": "2026 财年第三季度",
          "periodNote": "",
          "titleSize": 92,
          "titleTextLength": 1750
        },
        "nodes": {
          "product": {
            "label": "产品",
            "notes": [
              "同比 +67%",
              "毛利率 61%",
              "同比 (0 个百分点)"
            ]
          },
          "service": {
            "label": "服务",
            "notes": [
              "同比 +18%",
              "毛利率 84%",
              "同比 +2 个百分点"
            ]
          },
          "revenue": {
            "label": "收入",
            "notes": [
              "同比 +58%"
            ]
          },
          "gross_profit": {
            "label": "毛利润",
            "notes": [
              "利润率 64%",
              "同比 (1 个百分点)"
            ]
          },
          "cost_of_revenue": {
            "label": "收入成本"
          },
          "product_cor": {
            "label": "产品"
          },
          "service_cor": {
            "label": "服务"
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 45%",
              "同比 +3 个百分点"
            ]
          },
          "operating_expenses": {
            "label": "运营费用"
          },
          "other_income": {
            "label": "其他收入"
          },
          "net_profit": {
            "label": "净利润",
            "notes": [
              "利润率 43%",
              "同比 +6 个百分点"
            ]
          },
          "tax": {
            "label": "税费"
          },
          "rnd": {
            "label": "研发",
            "notes": [
              "占收入 13%",
              "同比 (1 个百分点)"
            ]
          },
          "sm": {
            "label": "销售与市场",
            "notes": [
              "占收入 4%",
              "同比 (2 个百分点)"
            ]
          },
          "ga": {
            "label": "一般及行政",
            "notes": [
              "占收入 1%",
              "同比 (0 个百分点)"
            ]
          }
        },
        "layout": {
          "labels": {
            "product": {
              "blocks": [
                {
                  "x": 395,
                  "top": 473,
                  "anchor": "middle",
                  "parts": [
                    "value"
                  ],
                  "valueSize": 39
                },
                {
                  "x": 395,
                  "top": 524,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "同比 +67%",
                      "size": 28,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 230,
                  "top": 641,
                  "anchor": "middle",
                  "parts": [
                    "name"
                  ],
                  "nameSize": 40,
                  "semanticRole": "source-offset-label"
                },
                {
                  "x": 230,
                  "top": 693,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "毛利率 61%",
                      "size": 28,
                      "color": "#777777"
                    },
                    {
                      "text": "同比 (0 个百分点)",
                      "size": 28,
                      "color": "#777777"
                    }
                  ],
                  "semanticRole": "source-offset-label"
                }
              ]
            },
            "service": {
              "blocks": [
                {
                  "x": 395,
                  "top": 994,
                  "anchor": "middle",
                  "parts": [
                    "value"
                  ],
                  "valueSize": 39
                },
                {
                  "x": 395,
                  "top": 1045,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "同比 +18%",
                      "size": 28,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 230,
                  "top": 1067,
                  "anchor": "middle",
                  "parts": [
                    "name"
                  ],
                  "nameSize": 40,
                  "semanticRole": "source-offset-label"
                },
                {
                  "x": 230,
                  "top": 1119,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "毛利率 84%",
                      "size": 28,
                      "color": "#777777"
                    },
                    {
                      "text": "同比 +2 个百分点",
                      "size": 28,
                      "color": "#777777"
                    }
                  ],
                  "semanticRole": "source-offset-label"
                }
              ]
            },
            "revenue": {
              "blocks": [
                {
                  "x": 866,
                  "top": 517,
                  "anchor": "middle",
                  "parts": [
                    "name",
                    "value"
                  ],
                  "nameSize": 40,
                  "valueSize": 39,
                  "lineGap": 9
                },
                {
                  "x": 866,
                  "top": 622,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "同比 +58%",
                      "size": 28,
                      "color": "#777777"
                    }
                  ]
                }
              ]
            },
            "gross_profit": {
              "blocks": [
                {
                  "x": 1329,
                  "top": 396,
                  "anchor": "middle",
                  "parts": [
                    "name",
                    "value"
                  ],
                  "nameSize": 40,
                  "valueSize": 39,
                  "lineGap": 9
                },
                {
                  "x": 1329,
                  "top": 501,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "利润率 64%",
                      "size": 28,
                      "color": "#777777"
                    },
                    {
                      "text": "同比 (1 个百分点)",
                      "size": 28,
                      "color": "#777777"
                    }
                  ]
                }
              ]
            },
            "cost_of_revenue": {
              "blocks": [
                {
                  "x": 1329,
                  "top": 1154,
                  "anchor": "middle",
                  "parts": [
                    "name",
                    "value"
                  ],
                  "nameSize": 34,
                  "valueSize": 34,
                  "lineGap": 6
                }
              ]
            },
            "product_cor": {
              "blocks": [
                {
                  "x": 1638,
                  "top": 1079,
                  "anchor": "start",
                  "parts": [
                    "name",
                    "value"
                  ],
                  "nameSize": 31,
                  "valueSize": 31,
                  "lineGap": 8
                }
              ]
            },
            "service_cor": {
              "blocks": [
                {
                  "x": 1643,
                  "top": 1217,
                  "anchor": "start",
                  "parts": [
                    "name",
                    "value"
                  ],
                  "nameSize": 31,
                  "valueSize": 31,
                  "lineGap": 8
                }
              ]
            },
            "operating_profit": {
              "blocks": [
                {
                  "x": 1797,
                  "top": 309,
                  "anchor": "middle",
                  "parts": [
                    "name",
                    "value"
                  ],
                  "nameSize": 40,
                  "valueSize": 39,
                  "lineGap": 9
                },
                {
                  "x": 1797,
                  "top": 414,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "利润率 45%",
                      "size": 28,
                      "color": "#777777"
                    },
                    {
                      "text": "同比 +3 个百分点",
                      "size": 28,
                      "color": "#777777"
                    }
                  ]
                }
              ]
            },
            "operating_expenses": {
              "blocks": [
                {
                  "x": 1797,
                  "top": 898,
                  "anchor": "middle",
                  "parts": [
                    "name",
                    "value"
                  ],
                  "nameSize": 34,
                  "valueSize": 34,
                  "lineGap": 6
                }
              ]
            },
            "other_income": {
              "blocks": [
                {
                  "x": 2122,
                  "top": 598,
                  "anchor": "middle",
                  "parts": [
                    "name",
                    "value"
                  ],
                  "nameSize": 31,
                  "valueSize": 31,
                  "lineGap": 8
                }
              ]
            },
            "net_profit": {
              "blocks": [
                {
                  "x": 2432,
                  "top": 380,
                  "anchor": "middle",
                  "parts": [
                    "name",
                    "value"
                  ],
                  "nameSize": 40,
                  "valueSize": 39,
                  "lineGap": 9
                },
                {
                  "x": 2432,
                  "top": 486,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "利润率 43%",
                      "size": 28,
                      "color": "#777777"
                    },
                    {
                      "text": "同比 +6 个百分点",
                      "size": 28,
                      "color": "#777777"
                    }
                  ]
                }
              ]
            },
            "tax": {
              "blocks": [
                {
                  "x": 2432,
                  "top": 705,
                  "anchor": "middle",
                  "parts": [
                    "name",
                    "value"
                  ],
                  "nameSize": 31,
                  "valueSize": 31,
                  "lineGap": 8
                }
              ]
            },
            "rnd": {
              "blocks": [
                {
                  "x": 2438,
                  "top": 880,
                  "anchor": "middle",
                  "parts": [
                    "name",
                    "value"
                  ],
                  "nameSize": 31,
                  "valueSize": 31,
                  "lineGap": 8
                },
                {
                  "x": 2438,
                  "top": 965,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "占收入 13%",
                      "size": 28,
                      "color": "#777777"
                    },
                    {
                      "text": "同比 (1 个百分点)",
                      "size": 28,
                      "color": "#777777"
                    }
                  ]
                }
              ]
            },
            "sm": {
              "blocks": [
                {
                  "x": 2432,
                  "top": 1062,
                  "anchor": "middle",
                  "parts": [
                    "name",
                    "value"
                  ],
                  "nameSize": 31,
                  "valueSize": 31,
                  "lineGap": 8
                },
                {
                  "x": 2432,
                  "top": 1147,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "占收入 4%",
                      "size": 28,
                      "color": "#777777"
                    },
                    {
                      "text": "同比 (2 个百分点)",
                      "size": 28,
                      "color": "#777777"
                    }
                  ]
                }
              ]
            },
            "ga": {
              "blocks": [
                {
                  "x": 2432,
                  "top": 1236,
                  "anchor": "middle",
                  "parts": [
                    "name",
                    "value"
                  ],
                  "nameSize": 31,
                  "valueSize": 31,
                  "lineGap": 8
                },
                {
                  "x": 2432,
                  "top": 1321,
                  "anchor": "middle",
                  "lines": [
                    {
                      "text": "占收入 1%",
                      "size": 28,
                      "color": "#777777"
                    },
                    {
                      "text": "同比 (0 个百分点)",
                      "size": 28,
                      "color": "#777777"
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
  (window.DATASETS = window.DATASETS || []).push(d);
})();
