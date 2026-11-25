(function () {
const d = {
  "key": "zillow-q3-fy26",
  "name": "Zillow · Q3 FY26",
  "company": "Zillow",
  "meta": {
    "company": "Zillow",
    "title": "Zillow Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/zillow-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333,
    "titleY": 199,
    "titleSize": 123,
    "titleWeight": 800,
    "hidePeriodStamp": true
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "interfaceAudit": {
      "mode": "error"
    },
    "titleColor": "#155077",
    "noteColor": "#666666",
    "nodeRadius": 0,
    "palette": {
      "source": {
        "node": "#011751",
        "label": "#011751"
      },
      "hub": {
        "node": "#011751",
        "label": "#011751"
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
      "source": "#7984a1",
      "hub": "#7984a1",
      "profit": "#8ec88e",
      "cost": "#de7878"
    },
    "linkOpacity": 1,
    "type": {
      "name": 40,
      "value": 39,
      "note": 28,
      "lineGap": 8
    },
    "allowRasterAnnotations": true
  },
  "annotationsSvg": "<g><rect x=\"80\" y=\"1194\" width=\"165\" height=\"165\" rx=\"39\" fill=\"#011751\"/><text x=\"162.5\" y=\"1248\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"800\" fill=\"#fff\">Visits</text><text data-operating-metric=\"visits\" x=\"162.5\" y=\"1289\" text-anchor=\"middle\" font-size=\"29\" fill=\"#fff\">2.4B</text><text x=\"162.5\" y=\"1329\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">(5%) Y/Y</text></g><g><rect x=\"260\" y=\"1194\" width=\"589\" height=\"165\" rx=\"39\" fill=\"#011751\"/><text x=\"554.5\" y=\"1248\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"800\" fill=\"#fff\">Average Monthly Unique Users</text><text data-operating-metric=\"monthly-unique-users\" x=\"554.5\" y=\"1289\" text-anchor=\"middle\" font-size=\"29\" fill=\"#fff\">222M</text><text x=\"554.5\" y=\"1329\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">(3%) Y/Y</text></g>",
  "operatingMetrics": [
    {
      "id": "visits",
      "value": "2400000000",
      "literal": "2.4B",
      "unit": "count",
      "currency": null,
      "comparison": "eq"
    },
    {
      "id": "monthly-unique-users",
      "value": "222000000",
      "literal": "222M",
      "unit": "count",
      "currency": null,
      "comparison": "eq"
    }
  ],
  "rasterAnnotations": [
    {
      "key": "zillow-company-wordmark",
      "href": "data/assets/raster-annotations/zillow/company-wordmark-q1-fy26.png",
      "x": 565,
      "y": 260,
      "width": 669,
      "height": 97
    },
    {
      "key": "zillow-premier-agent-wordmark",
      "href": "data/assets/raster-annotations/zillow/premier-agent-wordmark-q1-fy26.png",
      "x": 64,
      "y": 409,
      "width": 319,
      "height": 102
    },
    {
      "key": "zillow-rentals-wordmark",
      "href": "data/assets/raster-annotations/zillow/rentals-wordmark-q1-fy26.png",
      "x": 98,
      "y": 725,
      "width": 254,
      "height": 98
    },
    {
      "key": "zillow-home-loans-wordmark",
      "href": "data/assets/raster-annotations/zillow/home-loans-wordmark-q2-fy26.png",
      "x": 86,
      "y": 939,
      "width": 304,
      "height": 88
    }
  ],
  "layout": {
    "scale": 1,
    "nodes": {
      "residential": {
        "x": 399,
        "y": 413,
        "width": 73,
        "height": 187
      },
      "rentals": {
        "x": 399,
        "y": 735,
        "width": 73,
        "height": 98
      },
      "home_loans": {
        "x": 399,
        "y": 969,
        "width": 73,
        "height": 31
      },
      "other_revenue": {
        "x": 399,
        "y": 1134,
        "width": 73,
        "height": 7
      },
      "revenue": {
        "x": 866,
        "y": 576,
        "width": 73,
        "height": 324
      },
      "gross_profit": {
        "x": 1331,
        "y": 428,
        "width": 73,
        "height": 231
      },
      "cost_of_revenue": {
        "x": 1333,
        "y": 947,
        "width": 73,
        "height": 93
      },
      "operating_loss": {
        "x": 1626,
        "y": 868,
        "width": 73,
        "height": 72
      },
      "operating_expenses": {
        "x": 1801,
        "y": 577,
        "width": 73,
        "height": 303
      },
      "ga": {
        "x": 2267,
        "y": 398,
        "width": 73,
        "height": 125
      },
      "sm": {
        "x": 2267,
        "y": 647,
        "width": 73,
        "height": 97
      },
      "product": {
        "x": 2267,
        "y": 876,
        "width": 73,
        "height": 67
      },
      "other_expense": {
        "x": 2267,
        "y": 1092,
        "width": 73,
        "height": 15
      }
    },
    "labels": {
      "residential": {
        "blocks": [
          {
            "x": 435,
            "top": 322,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "(4%) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 339,
            "top": 542,
            "anchor": "end",
            "lineGap": 11,
            "lines": [
              {
                "text": "Residential",
                "size": 40,
                "weight": 800
              }
            ],
            "semanticRole": "source-offset-side-label"
          }
        ]
      },
      "rentals": {
        "blocks": [
          {
            "x": 435,
            "top": 645,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+26% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "home_loans": {
        "blocks": [
          {
            "x": 435,
            "top": 877,
            "anchor": "middle",
            "lineGap": 12,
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
      "other_revenue": {
        "blocks": [
          {
            "x": 435,
            "top": 1042,
            "anchor": "middle",
            "lineGap": 12,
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
                "color": "#666666"
              }
            ]
          },
          {
            "x": 288,
            "top": 1122,
            "anchor": "end",
            "lineGap": 11,
            "lines": [
              {
                "text": "Other",
                "size": 40,
                "weight": 800
              }
            ],
            "semanticRole": "source-offset-side-label"
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 902,
            "top": 432,
            "anchor": "middle",
            "lineGap": 11,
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
                "text": "+7% Y/Y",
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
            "x": 1372,
            "top": 247,
            "anchor": "middle",
            "lineGap": 11,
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
                "text": "71% margin",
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
      "cost_of_revenue": {
        "blocks": [
          {
            "x": 1370,
            "top": 1063,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "Cost of",
                "size": 35,
                "weight": 800
              },
              {
                "text": "revenue",
                "size": 35,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 35,
                "weight": 400
              }
            ]
          }
        ]
      },
      "operating_loss": {
        "blocks": [
          {
            "x": 1659,
            "top": 958,
            "anchor": "middle",
            "lineGap": 11,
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
                "text": "(22%) margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(22pp) Y/Y",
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
            "x": 1837,
            "top": 418,
            "anchor": "middle",
            "lineGap": 11,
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
      "ga": {
        "blocks": [
          {
            "x": 2466,
            "top": 398,
            "anchor": "middle",
            "lineGap": 11,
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
                "text": "39% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+19pp Y/Y",
                "size": 28,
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
            "x": 2466,
            "top": 634,
            "anchor": "middle",
            "lineGap": 11,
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
                "text": "30% of revenue",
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
      "product": {
        "blocks": [
          {
            "x": 2466,
            "top": 851,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "Product",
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
                "text": "(2pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "other_expense": {
        "blocks": [
          {
            "x": 2466,
            "top": 1067,
            "anchor": "middle",
            "lineGap": 11,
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
      }
    }
  },
  "nodes": [
    {
      "id": "residential",
      "label": "Residential",
      "value": 419,
      "type": "source",
      "col": 0,
      "order": 0,
      "notes": [
        "(4%) Y/Y"
      ],
      "valueText": "$419M"
    },
    {
      "id": "rentals",
      "label": "Rentals",
      "value": 220,
      "type": "source",
      "col": 0,
      "order": 1,
      "notes": [
        "+26% Y/Y"
      ],
      "valueText": "$220M"
    },
    {
      "id": "home_loans",
      "label": "Home Loans",
      "value": 70,
      "type": "source",
      "col": 0,
      "order": 2,
      "notes": [
        "+32% Y/Y"
      ],
      "valueText": "$70M"
    },
    {
      "id": "other_revenue",
      "label": "Other",
      "value": 15,
      "type": "source",
      "col": 0,
      "order": 3,
      "notes": [
        "+7% Y/Y"
      ],
      "valueText": "$15M"
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 724,
      "type": "hub",
      "col": 1,
      "order": 4,
      "notes": [
        "+7% Y/Y"
      ],
      "valueText": "$724M"
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 516,
      "type": "profit",
      "col": 2,
      "order": 5,
      "notes": [
        "71% margin",
        "(1pp) Y/Y"
      ],
      "valueText": "$516M"
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 208,
      "type": "cost",
      "col": 2,
      "order": 6,
      "notes": [],
      "valueText": "($208M)"
    },
    {
      "id": "operating_loss",
      "label": "Operating loss",
      "value": -161,
      "type": "cost",
      "col": 3,
      "order": 7,
      "notes": [
        "(22%) margin",
        "(22pp) Y/Y"
      ],
      "valueText": "($161M)"
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 677,
      "type": "cost",
      "col": 4,
      "order": 8,
      "notes": [],
      "valueText": "($677M)"
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 279,
      "type": "cost",
      "col": 5,
      "order": 9,
      "notes": [
        "39% of revenue",
        "+19pp Y/Y"
      ],
      "valueText": "($279M)"
    },
    {
      "id": "sm",
      "label": "S&M",
      "value": 216,
      "type": "cost",
      "col": 5,
      "order": 10,
      "notes": [
        "30% of revenue",
        "(2pp) Y/Y"
      ],
      "valueText": "($216M)"
    },
    {
      "id": "product",
      "label": "Product",
      "value": 150,
      "type": "cost",
      "col": 5,
      "order": 11,
      "notes": [
        "21% of revenue",
        "(2pp) Y/Y"
      ],
      "valueText": "($150M)"
    },
    {
      "id": "other_expense",
      "label": "Other",
      "value": 32,
      "type": "cost",
      "col": 5,
      "order": 12,
      "notes": [],
      "valueText": "($32M)"
    }
  ],
  "links": [
    {
      "source": "residential",
      "target": "revenue",
      "value": 419,
      "sourceWidth": 187,
      "targetWidth": 187,
      "y0": 506.5,
      "y1": 669.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#7984a1"
    },
    {
      "source": "rentals",
      "target": "revenue",
      "value": 220,
      "sourceWidth": 98,
      "targetWidth": 98,
      "y0": 784.0,
      "y1": 812.0,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#7984a1"
    },
    {
      "source": "home_loans",
      "target": "revenue",
      "value": 70,
      "sourceWidth": 31,
      "targetWidth": 32,
      "y0": 984.5,
      "y1": 877.0,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#7984a1"
    },
    {
      "source": "other_revenue",
      "target": "revenue",
      "value": 15,
      "sourceWidth": 7,
      "targetWidth": 7,
      "y0": 1137.5,
      "y1": 896.5,
      "sourceOrder": 0,
      "targetOrder": 3,
      "linkTint": "#7984a1"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 516,
      "sourceWidth": 231,
      "targetWidth": 231,
      "y0": 691.5,
      "y1": 543.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 208,
      "sourceWidth": 93,
      "targetWidth": 93,
      "y0": 853.5,
      "y1": 993.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 516,
      "sourceWidth": 231,
      "targetWidth": 231,
      "y0": 543.5,
      "y1": 692.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_loss",
      "target": "operating_expenses",
      "value": 161,
      "sourceWidth": 72,
      "targetWidth": 72,
      "y0": 904.0,
      "y1": 844.0,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 279,
      "sourceWidth": 125,
      "targetWidth": 125,
      "y0": 639.5,
      "y1": 460.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 216,
      "sourceWidth": 97,
      "targetWidth": 97,
      "y0": 750.5,
      "y1": 695.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "product",
      "value": 150,
      "sourceWidth": 67,
      "targetWidth": 67,
      "y0": 832.5,
      "y1": 909.5,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "other_expense",
      "value": 32,
      "sourceWidth": 14,
      "targetWidth": 15,
      "y0": 873.0,
      "y1": 1099.5,
      "sourceOrder": 3,
      "targetOrder": 0,
      "linkTint": "#de7878"
    }
  ],
  "i18n": {
    "zh": {
      "name": "Zillow · 2026 财年第三季度",
      "meta": {
        "title": "Zillow 2026 财年第三季度利润表",
        "period": "2026 财年第三季度"
      },
      "nodes": {
        "residential": {
          "label": "住宅业务",
          "notes": [
            "同比 (4%)"
          ]
        },
        "rentals": {
          "label": "租赁",
          "notes": [
            "同比 +26%"
          ]
        },
        "home_loans": {
          "label": "住房贷款",
          "notes": [
            "同比 +32%"
          ]
        },
        "other_revenue": {
          "label": "其他",
          "notes": [
            "同比 +7%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +7%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "毛利率 71%",
            "同比 (1 个百分点)"
          ]
        },
        "cost_of_revenue": {
          "label": "营业成本",
          "notes": []
        },
        "operating_loss": {
          "label": "营业亏损",
          "notes": [
            "营业利润率 (22%)",
            "同比 (22 个百分点)"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "ga": {
          "label": "管理费用",
          "notes": [
            "占收入 39%",
            "同比 +19 个百分点"
          ]
        },
        "sm": {
          "label": "销售与营销费用",
          "notes": [
            "占收入 30%",
            "同比 (2 个百分点)"
          ]
        },
        "product": {
          "label": "产品费用",
          "notes": [
            "占收入 21%",
            "同比 (2 个百分点)"
          ]
        },
        "other_expense": {
          "label": "其他",
          "notes": []
        }
      },
      "layout": {
        "labels": {
          "residential": {
            "blocks": [
              {
                "x": 435,
                "top": 322,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 (4%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 339,
                "top": 542,
                "anchor": "end",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "住宅业务",
                    "size": 40,
                    "weight": 800
                  }
                ],
                "semanticRole": "source-offset-side-label"
              }
            ]
          },
          "rentals": {
            "blocks": [
              {
                "x": 435,
                "top": 645,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +26%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "home_loans": {
            "blocks": [
              {
                "x": 435,
                "top": 877,
                "anchor": "middle",
                "lineGap": 12,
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
          "other_revenue": {
            "blocks": [
              {
                "x": 435,
                "top": 1042,
                "anchor": "middle",
                "lineGap": 12,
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
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 288,
                "top": 1122,
                "anchor": "end",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "其他",
                    "size": 40,
                    "weight": 800
                  }
                ],
                "semanticRole": "source-offset-side-label"
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 902,
                "top": 432,
                "anchor": "middle",
                "lineGap": 11,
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
                    "text": "同比 +7%",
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
                "x": 1372,
                "top": 247,
                "anchor": "middle",
                "lineGap": 11,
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
                    "text": "毛利率 71%",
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
          "cost_of_revenue": {
            "blocks": [
              {
                "x": 1370,
                "top": 1063,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "收入",
                    "size": 35,
                    "weight": 800
                  },
                  {
                    "text": "成本",
                    "size": 35,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 35,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "operating_loss": {
            "blocks": [
              {
                "x": 1659,
                "top": 958,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "营业亏损",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "营业利润率 (22%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (22 个百分点)",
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
                "x": 1837,
                "top": 468,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "营业费用",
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
          "ga": {
            "blocks": [
              {
                "x": 2466,
                "top": 398,
                "anchor": "middle",
                "lineGap": 11,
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
                    "text": "占收入 39%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +19 个百分点",
                    "size": 28,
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
                "x": 2466,
                "top": 634,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "销售与营销费用",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  },
                  {
                    "text": "占收入 30%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (2 个百分点)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "product": {
            "blocks": [
              {
                "x": 2466,
                "top": 851,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "产品费用",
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
                    "text": "同比 (2 个百分点)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "other_expense": {
            "blocks": [
              {
                "x": 2466,
                "top": 1067,
                "anchor": "middle",
                "lineGap": 11,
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
          }
        }
      },
      "annotationsSvg": "<g><rect x=\"80\" y=\"1194\" width=\"165\" height=\"165\" rx=\"39\" fill=\"#011751\"/><text x=\"162.5\" y=\"1248\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"800\" fill=\"#fff\">访问次数</text><text data-operating-metric=\"visits\" x=\"162.5\" y=\"1289\" text-anchor=\"middle\" font-size=\"29\" fill=\"#fff\">2.4B</text><text x=\"162.5\" y=\"1329\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">同比 (5%)</text></g><g><rect x=\"260\" y=\"1194\" width=\"589\" height=\"165\" rx=\"39\" fill=\"#011751\"/><text x=\"554.5\" y=\"1248\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"800\" fill=\"#fff\">月均独立用户</text><text data-operating-metric=\"monthly-unique-users\" x=\"554.5\" y=\"1289\" text-anchor=\"middle\" font-size=\"29\" fill=\"#fff\">222M</text><text x=\"554.5\" y=\"1329\" text-anchor=\"middle\" font-size=\"28\" fill=\"#fff\">同比 (3%)</text></g>"
    }
  }
};
(window.DATASETS ||= []).push(d);
})();
