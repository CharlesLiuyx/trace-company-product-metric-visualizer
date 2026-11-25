/* Arm Holdings Q2 FY27. See the matching income-statement SSOT for financial data. */
(function () {
  const d = {
    "key": "arm-q2-fy27",
    "name": "Arm Holdings · Q2 FY27",
    "company": "Arm Holdings",
    "meta": {
      "company": "Arm Holdings",
      "title": "Arm Holdings Q2 FY27 Income Statement",
      "period": "Q2 FY27",
      "periodNote": "Ending Sep. 2026",
      "currency": "$",
      "unit": "M",
      "decimals": 0,
      "referenceImage": {
        "src": "input/processed/arm-q2-fy27.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1333,
      "titleY": 197,
      "titleSize": 118,
      "titleWeight": 800,
      "titleTextLength": 2445,
      "periodX": 2397,
      "periodY": 265,
      "periodNoteY": 308
    },
    "render": {
      "width": 2667,
      "height": 1500,
      "background": "#f2f2f2",
      "titleColor": "#155077",
      "subtitleColor": "#606060",
      "noteColor": "#666666",
      "palette": {
        "source": {
          "node": "#008fbe",
          "label": "#008ebe"
        },
        "hub": {
          "node": "#008fbe",
          "label": "#008ebe"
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
        "source": "#78c0d7",
        "hub": "#78c0d7",
        "profit": "#8ec88e",
        "cost": "#de7878"
      },
      "linkOpacity": 1,
      "type": {
        "name": 39,
        "value": 39,
        "note": 28,
        "lineGap": 8
      },
      "interfaceAudit": {
        "mode": "error"
      },
      "allowRasterAnnotations": true
    },
    "rasterAnnotations": [
      {
        "key": "arm-holdings-company-wordmark-q2-fy26",
        "href": "data/assets/raster-annotations/arm-holdings/company-wordmark-q2-fy26.png",
        "x": 699,
        "y": 265,
        "width": 520,
        "height": 165,
        "clearance": true
      }
    ],
    "layout": {
      "scale": 0.206,
      "nodes": {
        "license_other": {
          "x": 296,
          "y": 629,
          "width": 73,
          "height": 159
        },
        "royalty": {
          "x": 296,
          "y": 965,
          "width": 73,
          "height": 138
        },
        "revenue_by_type": {
          "x": 607,
          "y": 713,
          "width": 73,
          "height": 297
        },
        "external_customers": {
          "x": 918,
          "y": 632,
          "width": 74,
          "height": 209
        },
        "related_parties": {
          "x": 918,
          "y": 1018,
          "width": 74,
          "height": 88
        },
        "revenue": {
          "x": 1230,
          "y": 713,
          "width": 73,
          "height": 297
        },
        "gross_profit": {
          "x": 1539,
          "y": 633,
          "width": 73,
          "height": 288
        },
        "cost_of_sales": {
          "x": 1541,
          "y": 1099,
          "width": 74,
          "height": 9
        },
        "operating_profit": {
          "x": 1853,
          "y": 553,
          "width": 73,
          "height": 41
        },
        "operating_expenses": {
          "x": 1853,
          "y": 760,
          "width": 73,
          "height": 247
        },
        "other_income": {
          "x": 2053,
          "y": 559.8,
          "width": 73,
          "height": 1.4
        },
        "net_profit": {
          "x": 2164,
          "y": 483,
          "width": 73,
          "height": 27
        },
        "tax": {
          "x": 2164,
          "y": 694,
          "width": 73,
          "height": 16
        },
        "rnd": {
          "x": 2164,
          "y": 851,
          "width": 73,
          "height": 177
        },
        "sga": {
          "x": 2164,
          "y": 1166,
          "width": 73,
          "height": 71
        }
      },
      "labels": {
        "revenue_by_type": {
          "blocks": [
            {
              "x": 640,
              "top": 565,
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
                  "size": 39,
                  "weight": 400
                },
                {
                  "text": "+27% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "external_customers": {
          "blocks": [
            {
              "x": 955,
              "top": 482,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "External Customers",
                  "size": 39,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400
                },
                {
                  "text": "+43% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "related_parties": {
          "blocks": [
            {
              "x": 957,
              "top": 1122,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Related parties",
                  "size": 39,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400
                },
                {
                  "text": "+0% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "Arm China",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "Equity method investments",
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
              "x": 1263,
              "top": 565,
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
                  "size": 39,
                  "weight": 400
                },
                {
                  "text": "+27% Y/Y",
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
              "x": 1574,
              "top": 396,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Gross",
                  "size": 39,
                  "weight": 800
                },
                {
                  "text": "profit",
                  "size": 39,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400
                },
                {
                  "text": "97% margin",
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
        "cost_of_sales": {
          "blocks": [
            {
              "x": 1578,
              "top": 1124,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Cost of sales",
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
              "x": 1887,
              "top": 313,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Operating",
                  "size": 39,
                  "weight": 800
                },
                {
                  "text": "profit",
                  "size": 39,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400
                },
                {
                  "text": "14% margin",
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
        "operating_expenses": {
          "blocks": [
            {
              "x": 1887,
              "top": 1024,
              "anchor": "middle",
              "lineGap": 8,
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
        "other_income": {
          "blocks": [
            {
              "x": 2088,
              "top": 574,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Other",
                  "size": 31,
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
        "net_profit": {
          "blocks": [
            {
              "x": 2395,
              "top": 445,
              "anchor": "middle",
              "lineGap": 8,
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
                  "text": "9% margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(12pp) Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "tax": {
          "blocks": [
            {
              "x": 2395,
              "top": 669,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Tax",
                  "size": 31,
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
        "rnd": {
          "blocks": [
            {
              "x": 2400,
              "top": 867,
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
                  "text": "59% of revenue",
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
        "sga": {
          "blocks": [
            {
              "x": 2395,
              "top": 1158,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "SG&A",
                  "size": 31,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 31,
                  "weight": 400
                },
                {
                  "text": "24% of revenue",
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
        },
        "license_other": {
          "blocks": [
            {
              "x": 335,
              "top": 534,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400
                },
                {
                  "text": "+50% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 248,
              "top": 630,
              "anchor": "end",
              "lineGap": 8,
              "lines": [
                {
                  "text": "License",
                  "size": 39,
                  "weight": 800
                },
                {
                  "text": "& Other",
                  "size": 39,
                  "weight": 800
                },
                {
                  "text": "Support &",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "Maintenance",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ],
              "semanticRole": "top-aligned-side-label"
            }
          ]
        },
        "royalty": {
          "blocks": [
            {
              "x": 334,
              "top": 870,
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
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 237,
              "top": 978,
              "anchor": "end",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Royalty",
                  "size": 39,
                  "weight": 800
                },
                {
                  "text": "Percentage",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "or fixed",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ],
              "semanticRole": "top-aligned-side-label"
            }
          ]
        }
      }
    },
    "nodes": [
      {
        "id": "license_other",
        "label": "License & Other",
        "value": 773,
        "notes": [
          "+50% Y/Y",
          "Support & Maintenance"
        ],
        "col": 0,
        "order": 0,
        "type": "source"
      },
      {
        "id": "royalty",
        "label": "Royalty",
        "value": 670,
        "notes": [
          "+8% Y/Y",
          "Percentage or fixed"
        ],
        "col": 0,
        "order": 1,
        "type": "source"
      },
      {
        "id": "revenue_by_type",
        "label": "Revenue",
        "value": 1443,
        "notes": [
          "+27% Y/Y"
        ],
        "col": 1,
        "order": 0,
        "type": "hub"
      },
      {
        "id": "external_customers",
        "label": "External Customers",
        "value": 1019,
        "notes": [
          "+43% Y/Y"
        ],
        "col": 2,
        "order": 0,
        "type": "source"
      },
      {
        "id": "related_parties",
        "label": "Related parties",
        "value": 424,
        "notes": [
          "+0% Y/Y",
          "Arm China",
          "Equity method investments"
        ],
        "col": 2,
        "order": 1,
        "type": "source"
      },
      {
        "id": "revenue",
        "label": "Revenue",
        "value": 1443,
        "notes": [
          "+27% Y/Y"
        ],
        "col": 3,
        "order": 0,
        "type": "hub"
      },
      {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 1401,
        "notes": [
          "97% margin",
          "(0pp) Y/Y"
        ],
        "col": 4,
        "order": 0,
        "type": "profit"
      },
      {
        "id": "cost_of_sales",
        "label": "Cost of sales",
        "value": 42,
        "col": 4,
        "order": 1,
        "type": "cost"
      },
      {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 201,
        "notes": [
          "14% margin",
          "(0pp) Y/Y"
        ],
        "col": 5,
        "order": 0,
        "type": "profit"
      },
      {
        "id": "operating_expenses",
        "label": "Operating expenses",
        "value": 1200,
        "col": 5,
        "order": 1,
        "type": "cost"
      },
      {
        "id": "other_income",
        "label": "Other",
        "value": 7,
        "col": 6,
        "order": 0,
        "type": "profit"
      },
      {
        "id": "net_profit",
        "label": "Net profit",
        "value": 130,
        "notes": [
          "9% margin",
          "(12pp) Y/Y"
        ],
        "col": 7,
        "order": 0,
        "type": "profit"
      },
      {
        "id": "tax",
        "label": "Tax",
        "value": 78,
        "col": 7,
        "order": 1,
        "type": "cost"
      },
      {
        "id": "rnd",
        "label": "R&D",
        "value": 857,
        "notes": [
          "59% of revenue",
          "(1pp) Y/Y"
        ],
        "col": 7,
        "order": 2,
        "type": "cost"
      },
      {
        "id": "sga",
        "label": "SG&A",
        "value": 343,
        "notes": [
          "24% of revenue",
          "+2pp Y/Y"
        ],
        "col": 7,
        "order": 3,
        "type": "cost"
      }
    ],
    "links": [
      {
        "source": "license_other",
        "target": "revenue_by_type",
        "value": 773,
        "sourceWidth": 159,
        "targetWidth": 159,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "royalty",
        "target": "revenue_by_type",
        "value": 670,
        "sourceWidth": 138,
        "targetWidth": 138,
        "sourceOrder": 0,
        "targetOrder": 1
      },
      {
        "source": "revenue_by_type",
        "target": "external_customers",
        "value": 1019,
        "sourceWidth": 209,
        "targetWidth": 209,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "revenue_by_type",
        "target": "related_parties",
        "value": 424,
        "sourceWidth": 88,
        "targetWidth": 88,
        "sourceOrder": 1,
        "targetOrder": 0
      },
      {
        "source": "external_customers",
        "target": "revenue",
        "value": 1019,
        "sourceWidth": 209,
        "targetWidth": 209,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "related_parties",
        "target": "revenue",
        "value": 424,
        "sourceWidth": 88,
        "targetWidth": 88,
        "sourceOrder": 0,
        "targetOrder": 1
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 1401,
        "sourceWidth": 288,
        "targetWidth": 288,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "revenue",
        "target": "cost_of_sales",
        "value": 42,
        "sourceWidth": 9,
        "targetWidth": 9,
        "sourceOrder": 1,
        "targetOrder": 0
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 201,
        "sourceWidth": 41,
        "targetWidth": 41,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 1200,
        "sourceWidth": 247,
        "targetWidth": 247,
        "sourceOrder": 1,
        "targetOrder": 0
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 123,
        "sourceWidth": 26,
        "targetWidth": 25.5,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "operating_profit",
        "target": "tax",
        "value": 78,
        "sourceWidth": 15,
        "targetWidth": 16,
        "sourceOrder": 1,
        "targetOrder": 0
      },
      {
        "source": "other_income",
        "target": "net_profit",
        "value": 7,
        "sourceWidth": 1.4,
        "targetWidth": 1.5,
        "sourceOrder": 0,
        "targetOrder": 1,
        "curve": {
          "c1x": 2147,
          "c2x": 2147
        }
      },
      {
        "source": "operating_expenses",
        "target": "rnd",
        "value": 857,
        "sourceWidth": 176,
        "targetWidth": 177,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "operating_expenses",
        "target": "sga",
        "value": 343,
        "sourceWidth": 71,
        "targetWidth": 71,
        "sourceOrder": 1,
        "targetOrder": 0
      }
    ],
    "i18n": {
      "zh": {
        "name": "Arm Holdings · 2027 财年第二季度",
        "meta": {
          "title": "Arm Holdings 2027 财年第二季度利润表",
          "period": "2027 财年第二季度",
          "periodNote": "截至 2026 年 9 月",
          "titleTextLength": 2260
        },
        "nodes": {
          "license_other": {
            "label": "授权及其他",
            "notes": [
              "同比 +50%",
              "支持与维护"
            ]
          },
          "royalty": {
            "label": "版税",
            "notes": [
              "同比 +8%",
              "按比例或固定金额"
            ]
          },
          "revenue_by_type": {
            "label": "收入",
            "notes": [
              "同比 +27%"
            ]
          },
          "external_customers": {
            "label": "外部客户",
            "notes": [
              "同比 +43%"
            ]
          },
          "related_parties": {
            "label": "关联方",
            "notes": [
              "同比 +0%",
              "Arm 中国",
              "权益法投资"
            ]
          },
          "revenue": {
            "label": "收入",
            "notes": [
              "同比 +27%"
            ]
          },
          "gross_profit": {
            "label": "毛利润",
            "notes": [
              "利润率 97%",
              "同比 (0 个百分点)"
            ]
          },
          "cost_of_sales": {
            "label": "销售成本"
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 14%",
              "同比 (0 个百分点)"
            ]
          },
          "operating_expenses": {
            "label": "运营费用"
          },
          "other_income": {
            "label": "其他"
          },
          "net_profit": {
            "label": "净利润",
            "notes": [
              "利润率 9%",
              "同比 (12 个百分点)"
            ]
          },
          "tax": {
            "label": "税项"
          },
          "rnd": {
            "label": "研发",
            "notes": [
              "占收入 59%",
              "同比 (1 个百分点)"
            ]
          },
          "sga": {
            "label": "销售、一般及行政",
            "notes": [
              "占收入 24%",
              "同比 +2 个百分点"
            ]
          }
        },
        "layout": {
          "labels": {
            "revenue_by_type": {
              "blocks": [
                {
                  "x": 640,
                  "top": 565,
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
                      "size": 39,
                      "weight": 400
                    },
                    {
                      "text": "同比 +27%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "external_customers": {
              "blocks": [
                {
                  "x": 955,
                  "top": 482,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "外部客户",
                      "size": 39,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400
                    },
                    {
                      "text": "同比 +43%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "related_parties": {
              "blocks": [
                {
                  "x": 957,
                  "top": 1122,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "关联方",
                      "size": 39,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400
                    },
                    {
                      "text": "同比 +0%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "Arm 中国",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "权益法投资",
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
                  "x": 1263,
                  "top": 565,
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
                      "size": 39,
                      "weight": 400
                    },
                    {
                      "text": "同比 +27%",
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
                  "x": 1574,
                  "top": 443,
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
                      "size": 39,
                      "weight": 400
                    },
                    {
                      "text": "利润率 97%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (0 个百分点)",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "cost_of_sales": {
              "blocks": [
                {
                  "x": 1578,
                  "top": 1124,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "销售成本",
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
                  "x": 1887,
                  "top": 360,
                  "anchor": "middle",
                  "lineGap": 8,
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
                      "text": "利润率 14%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (0 个百分点)",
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
                  "x": 1887,
                  "top": 1066,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "运营费用",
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
            "other_income": {
              "blocks": [
                {
                  "x": 2088,
                  "top": 574,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "其他",
                      "size": 31,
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
            "net_profit": {
              "blocks": [
                {
                  "x": 2395,
                  "top": 445,
                  "anchor": "middle",
                  "lineGap": 8,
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
                      "text": "利润率 9%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (12 个百分点)",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "tax": {
              "blocks": [
                {
                  "x": 2395,
                  "top": 669,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "税项",
                      "size": 31,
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
            "rnd": {
              "blocks": [
                {
                  "x": 2400,
                  "top": 867,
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
                      "text": "占收入 59%",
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
            "sga": {
              "blocks": [
                {
                  "x": 2395,
                  "top": 1158,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "销售、一般及行政",
                      "size": 31,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 31,
                      "weight": 400
                    },
                    {
                      "text": "占收入 24%",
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
            },
            "license_other": {
              "blocks": [
                {
                  "x": 335,
                  "top": 534,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400
                    },
                    {
                      "text": "同比 +50%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 248,
                  "top": 630,
                  "anchor": "end",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "授权",
                      "size": 39,
                      "weight": 800
                    },
                    {
                      "text": "及其他",
                      "size": 39,
                      "weight": 800
                    },
                    {
                      "text": "支持与",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "维护",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ],
                  "semanticRole": "top-aligned-side-label"
                }
              ]
            },
            "royalty": {
              "blocks": [
                {
                  "x": 334,
                  "top": 870,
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
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 237,
                  "top": 978,
                  "anchor": "end",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "版税",
                      "size": 39,
                      "weight": 800
                    },
                    {
                      "text": "按比例或",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "固定金额",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ],
                  "semanticRole": "top-aligned-side-label"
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
