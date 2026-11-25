(function () {
  const d = {
  "key": "on-q3-fy26",
  "name": "On · Q3 FY26",
  "company": "On",
  "meta": {
    "company": "On",
    "title": "On Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Ending Sep. 2026",
    "currency": "CHF",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/on-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 198,
    "titleSize": 128,
    "titleWeight": 800,
    "titleTextLength": 1910,
    "hidePeriodStamp": true
  },
  "render": {
    "background": "#f2f2f2",
    "nodeWidth": 73,
    "nodeRadius": 0,
    "interfaceAudit": {
      "mode": "error"
    },
    "allowRasterAnnotations": true,
    "titleColor": "#155077",
    "noteColor": "#666666",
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
      "note": 28,
      "lineGap": 8
    }
  },
  "annotationsSvg": "<text x=\"127\" y=\"302\" fill=\"#155077\" font-size=\"39\" font-weight=\"800\">in CHF (₣)</text>",
  "rasterAnnotations": [
    {
      "key": "on-company-logo",
      "href": "data/assets/raster-annotations/on/company-logo.png",
      "x": 1278,
      "y": 236,
      "width": 179,
      "height": 290
    },
    {
      "key": "on-shoes-product",
      "href": "data/assets/raster-annotations/on/shoes-product.png",
      "x": 134,
      "y": 575,
      "width": 236,
      "height": 180
    },
    {
      "key": "on-apparel-product",
      "href": "data/assets/raster-annotations/on/apparel-product.png",
      "x": 165,
      "y": 828,
      "width": 173,
      "height": 189
    },
    {
      "key": "on-accessories-product",
      "href": "data/assets/raster-annotations/on/accessories-product.png",
      "x": 128,
      "y": 1111,
      "width": 225,
      "height": 110
    }
  ],
  "layout": {
    "nodes": {
      "shoes": {
        "x": 398,
        "y": 599,
        "width": 73,
        "height": 243
      },
      "apparel": {
        "x": 398,
        "y": 1034,
        "width": 73,
        "height": 20
      },
      "accessories": {
        "x": 398,
        "y": 1248,
        "width": 73,
        "height": 6
      },
      "revenue_by_product": {
        "x": 709,
        "y": 694,
        "width": 73,
        "height": 268
      },
      "wholesale": {
        "x": 1021,
        "y": 587,
        "width": 73,
        "height": 155
      },
      "direct_to_consumer": {
        "x": 1021,
        "y": 954,
        "width": 73,
        "height": 113
      },
      "revenue": {
        "x": 1332,
        "y": 692,
        "width": 73,
        "height": 268
      },
      "gross_profit": {
        "x": 1644,
        "y": 584,
        "width": 73,
        "height": 195
      },
      "cost_of_sales": {
        "x": 1644,
        "y": 997,
        "width": 73,
        "height": 74
      },
      "operating_profit": {
        "x": 1955,
        "y": 512,
        "width": 73,
        "height": 57
      },
      "operating_expenses": {
        "x": 1955,
        "y": 767,
        "width": 73,
        "height": 140
      },
      "net_profit": {
        "x": 2266,
        "y": 450,
        "width": 73,
        "height": 47
      },
      "other": {
        "x": 2160,
        "y": 536,
        "width": 73,
        "height": 5
      },
      "tax": {
        "x": 2266,
        "y": 686,
        "width": 73,
        "height": 14
      }
    },
    "labels": {
      "shoes": {
        "blocks": [
          {
            "x": 435,
            "top": 500,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              },
              {
                "text": "+15% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 241,
            "top": 768,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Shoes",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              }
            ]
          }
        ]
      },
      "apparel": {
        "blocks": [
          {
            "x": 432,
            "top": 937,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              },
              {
                "text": "+39% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 256,
            "top": 1018,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Apparel",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              }
            ]
          }
        ]
      },
      "accessories": {
        "blocks": [
          {
            "x": 437,
            "top": 1147,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#000000"
              },
              {
                "text": "+39% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 211,
            "top": 1224,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Accessories",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              }
            ]
          }
        ]
      },
      "revenue_by_product": {
        "blocks": [
          {
            "x": 746,
            "top": 544,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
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
                "text": "+17% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "wholesale": {
        "blocks": [
          {
            "x": 1058,
            "top": 436,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Wholesale",
                "size": 40,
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
                "text": "+12% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "direct_to_consumer": {
        "blocks": [
          {
            "x": 1059,
            "top": 1081,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Direct To Consumer",
                "size": 40,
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
                "text": "+25% Y/Y",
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
            "x": 1368,
            "top": 540,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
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
                "text": "+17% Y/Y",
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
            "x": 1683,
            "top": 394,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Gross profit",
                "size": 40,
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
                "text": "73% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+7pp Y/Y",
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
            "x": 1683,
            "top": 1086,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Cost of sales",
                "size": 34,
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
            "x": 1989,
            "top": 324,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating profit",
                "size": 40,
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
                "text": "21% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+5pp Y/Y",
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
            "x": 1989,
            "top": 921,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating",
                "size": 34,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "expenses",
                "size": 34,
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
      "net_profit": {
        "blocks": [
          {
            "x": 2460,
            "top": 408,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Net profit",
                "size": 40,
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
                "text": "17% margin",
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
      "other": {
        "blocks": [
          {
            "x": 2195,
            "top": 553,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Other",
                "size": 34,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 33,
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
            "x": 2460,
            "top": 652,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Tax",
                "size": 34,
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
      }
    }
  },
  "nodes": [
    {
      "id": "shoes",
      "label": "Shoes",
      "value": 844,
      "valueText": "₣844M",
      "type": "source",
      "col": 0,
      "order": 0,
      "notes": [
        "+15% Y/Y"
      ]
    },
    {
      "id": "apparel",
      "label": "Apparel",
      "value": 70,
      "valueText": "₣70M",
      "type": "source",
      "col": 0,
      "order": 1,
      "notes": [
        "+39% Y/Y"
      ]
    },
    {
      "id": "accessories",
      "label": "Accessories",
      "value": 18,
      "valueText": "₣18M",
      "type": "source",
      "col": 0,
      "order": 2,
      "notes": [
        "+39% Y/Y"
      ]
    },
    {
      "id": "revenue_by_product",
      "label": "Revenue",
      "value": 931,
      "valueText": "₣931M",
      "type": "hub",
      "col": 1,
      "order": 0,
      "notes": [
        "+17% Y/Y"
      ]
    },
    {
      "id": "wholesale",
      "label": "Wholesale",
      "value": 538,
      "valueText": "₣538M",
      "type": "hub",
      "col": 2,
      "order": 0,
      "notes": [
        "+12% Y/Y"
      ]
    },
    {
      "id": "direct_to_consumer",
      "label": "Direct To Consumer",
      "value": 393,
      "valueText": "₣393M",
      "type": "hub",
      "col": 2,
      "order": 1,
      "notes": [
        "+25% Y/Y"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 931,
      "valueText": "₣931M",
      "type": "hub",
      "col": 3,
      "order": 0,
      "notes": [
        "+17% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 676,
      "valueText": "₣676M",
      "type": "profit",
      "col": 4,
      "order": 0,
      "notes": [
        "73% margin",
        "+7pp Y/Y"
      ]
    },
    {
      "id": "cost_of_sales",
      "label": "Cost of sales",
      "value": 256,
      "valueText": "(₣256M)",
      "type": "cost",
      "col": 4,
      "order": 1
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 195,
      "valueText": "₣195M",
      "type": "profit",
      "col": 5,
      "order": 0,
      "notes": [
        "21% margin",
        "+5pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 481,
      "valueText": "(₣481M)",
      "type": "cost",
      "col": 5,
      "order": 1
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 163,
      "valueText": "₣163M",
      "type": "profit",
      "col": 7,
      "order": 0,
      "notes": [
        "17% margin",
        "+2pp Y/Y"
      ]
    },
    {
      "id": "other",
      "label": "Other",
      "value": 17,
      "valueText": "₣17M",
      "type": "profit",
      "col": 6,
      "order": 0
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 49,
      "valueText": "(₣49M)",
      "type": "cost",
      "col": 7,
      "order": 1
    }
  ],
  "links": [
    {
      "source": "shoes",
      "target": "revenue_by_product",
      "value": 844,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 243,
      "targetWidth": 243,
      "y0": 720.5,
      "y1": 815.5,
      "linkTint": "#787878"
    },
    {
      "source": "apparel",
      "target": "revenue_by_product",
      "value": 70,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 20,
      "targetWidth": 20,
      "y0": 1044.0,
      "y1": 947.0,
      "linkTint": "#787878"
    },
    {
      "source": "accessories",
      "target": "revenue_by_product",
      "value": 18,
      "sourceOrder": 0,
      "targetOrder": 2,
      "sourceWidth": 6,
      "targetWidth": 5,
      "y0": 1251.0,
      "y1": 959.5,
      "linkTint": "#787878"
    },
    {
      "source": "revenue_by_product",
      "target": "wholesale",
      "value": 538,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 155,
      "targetWidth": 155,
      "y0": 771.5,
      "y1": 664.5,
      "linkTint": "#787878"
    },
    {
      "source": "revenue_by_product",
      "target": "direct_to_consumer",
      "value": 393,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 113,
      "targetWidth": 113,
      "y0": 905.5,
      "y1": 1010.5,
      "linkTint": "#787878"
    },
    {
      "source": "wholesale",
      "target": "revenue",
      "value": 538,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 155,
      "targetWidth": 155,
      "y0": 664.5,
      "y1": 769.5,
      "linkTint": "#787878"
    },
    {
      "source": "direct_to_consumer",
      "target": "revenue",
      "value": 393,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 113,
      "targetWidth": 113,
      "y0": 1010.5,
      "y1": 903.5,
      "linkTint": "#787878"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 676,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 195,
      "targetWidth": 195,
      "y0": 789.5,
      "y1": 681.5,
      "linkTint": "#8ec88e"
    },
    {
      "source": "revenue",
      "target": "cost_of_sales",
      "value": 256,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 73,
      "targetWidth": 74,
      "y0": 923.5,
      "y1": 1034.0,
      "linkTint": "#de7878"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 195,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 56,
      "targetWidth": 57,
      "y0": 612.0,
      "y1": 540.5,
      "linkTint": "#8ec88e"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 481,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 139,
      "targetWidth": 140,
      "y0": 709.5,
      "y1": 837.0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 146,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 43,
      "targetWidth": 42,
      "y0": 533.5,
      "y1": 471.0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 49,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 14,
      "targetWidth": 14,
      "y0": 562.0,
      "y1": 693.0,
      "linkTint": "#de7878"
    },
    {
      "source": "other",
      "target": "net_profit",
      "value": 17,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 5,
      "targetWidth": 5,
      "y0": 538.5,
      "y1": 494.5,
      "linkTint": "#8ec88e"
    }
  ],
  "i18n": {
    "zh": {
      "name": "On · 2026 财年第三季度",
      "meta": {
        "title": "On 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月",
        "titleTextLength": 1560
      },
      "nodes": {
        "shoes": {
          "label": "鞋类",
          "notes": [
            "同比 +15%"
          ]
        },
        "apparel": {
          "label": "服装",
          "notes": [
            "同比 +39%"
          ]
        },
        "accessories": {
          "label": "配饰",
          "notes": [
            "同比 +39%"
          ]
        },
        "revenue_by_product": {
          "label": "收入",
          "notes": [
            "同比 +17%"
          ]
        },
        "wholesale": {
          "label": "批发",
          "notes": [
            "同比 +12%"
          ]
        },
        "direct_to_consumer": {
          "label": "直营消费者业务",
          "notes": [
            "同比 +25%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +17%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 73%",
            "同比 +7 个百分点"
          ]
        },
        "cost_of_sales": {
          "label": "销售成本"
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 21%",
            "同比 +5 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "运营费用"
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 17%",
            "同比 +2 个百分点"
          ]
        },
        "other": {
          "label": "其他"
        },
        "tax": {
          "label": "所得税"
        }
      },
      "layout": {
        "labels": {
          "shoes": {
            "blocks": [
              {
                "x": 435,
                "top": 500,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  },
                  {
                    "text": "同比 +15%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 241,
                "top": 768,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "鞋类",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  }
                ]
              }
            ]
          },
          "apparel": {
            "blocks": [
              {
                "x": 432,
                "top": 937,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  },
                  {
                    "text": "同比 +39%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 256,
                "top": 1018,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "服装",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  }
                ]
              }
            ]
          },
          "accessories": {
            "blocks": [
              {
                "x": 437,
                "top": 1147,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#000000"
                  },
                  {
                    "text": "同比 +39%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 211,
                "top": 1224,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "配饰",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  }
                ]
              }
            ]
          },
          "revenue_by_product": {
            "blocks": [
              {
                "x": 746,
                "top": 544,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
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
                    "text": "同比 +17%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "wholesale": {
            "blocks": [
              {
                "x": 1058,
                "top": 436,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "批发",
                    "size": 40,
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
                    "text": "同比 +12%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "direct_to_consumer": {
            "blocks": [
              {
                "x": 1059,
                "top": 1081,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "直营消费者业务",
                    "size": 40,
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
                    "text": "同比 +25%",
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
                "x": 1368,
                "top": 540,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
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
                    "text": "同比 +17%",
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
                "x": 1683,
                "top": 394,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 40,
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
                    "text": "利润率 73%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +7 个百分点",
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
                "x": 1683,
                "top": 1086,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "销售成本",
                    "size": 34,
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
                "x": 1989,
                "top": 324,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 40,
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
                    "text": "利润率 21%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +5 个百分点",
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
                "x": 1989,
                "top": 921,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "运营",
                    "size": 34,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "费用",
                    "size": 34,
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
          "net_profit": {
            "blocks": [
              {
                "x": 2460,
                "top": 408,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 40,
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
                    "text": "利润率 17%",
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
          "other": {
            "blocks": [
              {
                "x": 2195,
                "top": 553,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "其他",
                    "size": 34,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 33,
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
                "x": 2460,
                "top": 652,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "所得税",
                    "size": 34,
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
          }
        }
      },
      "annotationsSvg": "<text x=\"127\" y=\"302\" fill=\"#155077\" font-size=\"39\" font-weight=\"800\">单位为瑞士法郎 (CHF, ₣)</text>"
    }
  }
};
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
