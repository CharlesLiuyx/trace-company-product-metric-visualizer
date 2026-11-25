window.DATASETS = window.DATASETS || [];
{
const d = {
  "key": "kraft-heinz-q3-fy26",
  "name": "Kraft Heinz · Q3 FY26",
  "company": "Kraft Heinz",
  "meta": {
    "company": "Kraft Heinz",
    "period": "Q3 FY26",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "title": "Kraft Heinz Q3 FY26 Income Statement",
    "titleX": 1333.5,
    "titleY": 198,
    "titleSize": 126,
    "titleWeight": 800,
    "hidePeriodStamp": true,
    "referenceImage": {
      "src": "input/processed/kraft-heinz-q3-fy26.png",
      "width": 2667,
      "height": 1500
    }
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "allowRasterAnnotations": true,
    "interfaceAudit": {
      "mode": "error"
    },
    "titleColor": "#155077",
    "noteColor": "#666666",
    "palette": {
      "source": {
        "node": "#1d3c6d",
        "label": "#1d3c6d"
      },
      "hub": {
        "node": "#1d3c6d",
        "label": "#1d3c6d"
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
      "source": "#8796af",
      "hub": "#8796af",
      "profit": "#8ec88e",
      "cost": "#de7878"
    },
    "linkOpacity": 1,
    "type": {
      "name": 40,
      "value": 40,
      "note": 28,
      "lineGap": 10
    }
  },
  "nodes": [
    {
      "id": "north_america",
      "col": 0,
      "order": 0,
      "type": "source",
      "label": "North America",
      "value": 4.5,
      "valueText": "$4.5B",
      "notes": [
        "(3%) Y/Y"
      ]
    },
    {
      "id": "international_developed_markets",
      "col": 0,
      "order": 1,
      "type": "source",
      "label": [
        "International",
        "Developed Markets"
      ],
      "value": 0.9,
      "valueText": "$0.9B",
      "notes": [
        "(6%) Y/Y"
      ]
    },
    {
      "id": "emerging_markets",
      "col": 0,
      "order": 2,
      "type": "source",
      "label": "Emerging Markets",
      "value": 0.7,
      "valueText": "$0.7B",
      "notes": [
        "+14% Y/Y"
      ]
    },
    {
      "id": "revenue",
      "col": 1,
      "order": 3,
      "type": "hub",
      "label": "Net sales",
      "value": 6.1,
      "valueText": "$6.1B",
      "notes": [
        "(2%) Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "col": 2,
      "order": 4,
      "type": "profit",
      "label": "Gross profit",
      "value": 2.0,
      "valueText": "$2.0B",
      "notes": [
        "33% margin",
        "+1pp Y/Y"
      ]
    },
    {
      "id": "cost_of_sales",
      "col": 2,
      "order": 5,
      "type": "cost",
      "label": [
        "Cost of",
        "sales"
      ],
      "value": 4.1,
      "valueText": "($4.1B)",
      "notes": []
    },
    {
      "id": "operating_profit",
      "col": 3,
      "order": 6,
      "type": "profit",
      "label": "Operating profit",
      "value": 0.9,
      "valueText": "$0.9B",
      "notes": [
        "14% margin",
        "(2pp) Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "col": 3,
      "order": 7,
      "type": "cost",
      "label": [
        "Operating",
        "expenses"
      ],
      "value": 1.1,
      "valueText": "($1.1B)",
      "notes": []
    },
    {
      "id": "net_profit",
      "col": 4,
      "order": 8,
      "type": "profit",
      "label": "Net profit",
      "value": 0.5,
      "valueText": "$0.5B",
      "notes": [
        "9% margin",
        "(1pp) Y/Y"
      ]
    },
    {
      "id": "other",
      "col": 4,
      "order": 9,
      "type": "cost",
      "label": "Other",
      "value": 0.2,
      "valueText": "($0.2B)",
      "notes": []
    },
    {
      "id": "tax",
      "col": 4,
      "order": 10,
      "type": "cost",
      "label": "Tax",
      "value": 0.2,
      "valueText": "($0.2B)",
      "notes": []
    },
    {
      "id": "sga",
      "col": 4,
      "order": 11,
      "type": "cost",
      "label": "SG&A",
      "value": 1.0,
      "valueText": "($1.0B)",
      "notes": [
        "17% of revenue",
        "+2pp Y/Y"
      ]
    },
    {
      "id": "goodwill",
      "col": 4,
      "order": 12,
      "type": "cost",
      "label": [
        "Goodwill",
        "impairment"
      ],
      "value": 0.1,
      "valueText": "($0.1B)",
      "notes": [
        "1% of revenue",
        "+1pp Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "north_america",
      "target": "revenue",
      "value": 4.5,
      "sourceWidth": 260,
      "targetWidth": 259,
      "y0": 632.0,
      "y1": 773.5,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "international_developed_markets",
      "target": "revenue",
      "value": 0.9,
      "sourceWidth": 53,
      "targetWidth": 53,
      "y0": 925.5,
      "y1": 929.5,
      "sourceOrder": 0,
      "targetOrder": 1
    },
    {
      "source": "emerging_markets",
      "target": "revenue",
      "value": 0.7,
      "sourceWidth": 42,
      "targetWidth": 42,
      "y0": 1115.0,
      "y1": 977.0,
      "sourceOrder": 0,
      "targetOrder": 2
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 2.0,
      "sourceWidth": 115,
      "targetWidth": 115,
      "y0": 701.5,
      "y1": 560.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "revenue",
      "target": "cost_of_sales",
      "value": 4.1,
      "sourceWidth": 239,
      "targetWidth": 239,
      "y0": 878.5,
      "y1": 973.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 0.9,
      "sourceWidth": 51,
      "targetWidth": 50,
      "y0": 528.5,
      "y1": 438.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 1.1,
      "sourceWidth": 64,
      "targetWidth": 65,
      "y0": 586.0,
      "y1": 720.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 0.5,
      "sourceWidth": 31,
      "targetWidth": 31,
      "y0": 428.5,
      "y1": 349.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "operating_profit",
      "target": "other",
      "value": 0.2,
      "sourceWidth": 9.5,
      "targetWidth": 10,
      "y0": 448.75,
      "y1": 539.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 0.2,
      "sourceWidth": 9.5,
      "targetWidth": 9,
      "y0": 458.25,
      "y1": 647.5,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "sga",
      "value": 1.0,
      "sourceWidth": 61,
      "targetWidth": 61,
      "y0": 718.5,
      "y1": 889.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "goodwill",
      "value": 0.1,
      "sourceWidth": 4,
      "targetWidth": 5,
      "y0": 751.0,
      "y1": 1141.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    }
  ],
  "layout": {
    "scale": 58,
    "nodes": {
      "north_america": {
        "x": 469,
        "y": 502,
        "width": 73,
        "height": 260
      },
      "international_developed_markets": {
        "x": 469,
        "y": 899,
        "width": 73,
        "height": 53
      },
      "emerging_markets": {
        "x": 469,
        "y": 1094,
        "width": 73,
        "height": 42
      },
      "revenue": {
        "x": 936,
        "y": 644,
        "width": 73,
        "height": 354
      },
      "gross_profit": {
        "x": 1401,
        "y": 503,
        "width": 73,
        "height": 115
      },
      "cost_of_sales": {
        "x": 1404,
        "y": 854,
        "width": 73,
        "height": 239
      },
      "operating_profit": {
        "x": 1871,
        "y": 413,
        "width": 73,
        "height": 50
      },
      "operating_expenses": {
        "x": 1871,
        "y": 688,
        "width": 73,
        "height": 65
      },
      "net_profit": {
        "x": 2337,
        "y": 334,
        "width": 73,
        "height": 31
      },
      "other": {
        "x": 2337,
        "y": 534,
        "width": 73,
        "height": 10
      },
      "tax": {
        "x": 2337,
        "y": 643,
        "width": 73,
        "height": 9
      },
      "sga": {
        "x": 2337,
        "y": 859,
        "width": 73,
        "height": 61
      },
      "goodwill": {
        "x": 2337,
        "y": 1139,
        "width": 73,
        "height": 5
      }
    },
    "labels": {
      "north_america": {
        "blocks": [
          {
            "x": 505,
            "top": 411,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "$value",
                "size": 40,
                "color": "#1d3c6d"
              },
              {
                "text": "(3%) Y/Y",
                "size": 28,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 431,
            "top": 607.5,
            "anchor": "end",
            "lineGap": 10,
            "lines": [
              {
                "text": "North America",
                "size": 40,
                "color": "#1d3c6d",
                "weight": 800
              }
            ]
          }
        ]
      },
      "international_developed_markets": {
        "blocks": [
          {
            "x": 505,
            "top": 807,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "$value",
                "size": 40,
                "color": "#1d3c6d"
              },
              {
                "text": "(6%) Y/Y",
                "size": 28,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 439,
            "top": 876,
            "anchor": "end",
            "lineGap": 10,
            "lines": [
              {
                "text": "International",
                "size": 40,
                "color": "#1d3c6d",
                "weight": 800
              },
              {
                "text": "Developed Markets",
                "size": 40,
                "color": "#1d3c6d",
                "weight": 800
              }
            ]
          }
        ]
      },
      "emerging_markets": {
        "blocks": [
          {
            "x": 505,
            "top": 1002,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "$value",
                "size": 40,
                "color": "#09378b"
              },
              {
                "text": "+14% Y/Y",
                "size": 28,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 439,
            "top": 1090.5,
            "anchor": "end",
            "lineGap": 10,
            "lines": [
              {
                "text": "Emerging Markets",
                "size": 40,
                "color": "#09378b",
                "weight": 800
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 972,
            "top": 500,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Net sales",
                "size": 40,
                "color": "#1d3c6d",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 40,
                "color": "#1d3c6d"
              },
              {
                "text": "(2%) Y/Y",
                "size": 28,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "gross_profit": {
        "blocks": [
          {
            "x": 1440,
            "top": 321,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Gross profit",
                "size": 40,
                "color": "#008f51",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 40,
                "color": "#008f51"
              },
              {
                "text": "33% margin",
                "size": 28,
                "color": "#666666"
              },
              {
                "text": "+1pp Y/Y",
                "size": 28,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "cost_of_sales": {
        "blocks": [
          {
            "x": 1442,
            "top": 1114,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Cost of",
                "size": 40,
                "color": "#941100",
                "weight": 800
              },
              {
                "text": "sales",
                "size": 40,
                "color": "#941100",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 40,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1905,
            "top": 232,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Operating profit",
                "size": 40,
                "color": "#008f51",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 40,
                "color": "#008f51"
              },
              {
                "text": "14% margin",
                "size": 28,
                "color": "#666666"
              },
              {
                "text": "(2pp) Y/Y",
                "size": 28,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1905,
            "top": 774,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Operating",
                "size": 40,
                "color": "#941100",
                "weight": 800
              },
              {
                "text": "expenses",
                "size": 40,
                "color": "#941100",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 40,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2531,
            "top": 298,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Net profit",
                "size": 40,
                "color": "#008f51",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 40,
                "color": "#008f51"
              },
              {
                "text": "9% margin",
                "size": 28,
                "color": "#666666"
              },
              {
                "text": "(1pp) Y/Y",
                "size": 28,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "other": {
        "blocks": [
          {
            "x": 2531,
            "top": 506,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Other",
                "size": 32,
                "color": "#941100",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 32,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "tax": {
        "blocks": [
          {
            "x": 2531,
            "top": 614,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Tax",
                "size": 32,
                "color": "#941100",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 32,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "sga": {
        "blocks": [
          {
            "x": 2531,
            "top": 851,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "SG&A",
                "size": 32,
                "color": "#941100",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 32,
                "color": "#941100"
              },
              {
                "text": "17% of revenue",
                "size": 28,
                "color": "#666666"
              },
              {
                "text": "+2pp Y/Y",
                "size": 28,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "goodwill": {
        "blocks": [
          {
            "x": 2531,
            "top": 1082,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Goodwill",
                "size": 32,
                "color": "#941100",
                "weight": 800
              },
              {
                "text": "impairment",
                "size": 32,
                "color": "#941100",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 32,
                "color": "#941100"
              },
              {
                "text": "1% of revenue",
                "size": 28,
                "color": "#666666"
              },
              {
                "text": "+1pp Y/Y",
                "size": 28,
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
      "key": "kraft-heinz-company-logo",
      "href": "data/assets/raster-annotations/kraft-heinz/company-logo.png",
      "x": 671,
      "y": 279,
      "width": 581,
      "height": 108
    },
    {
      "key": "kraft-heinz-north-america-kool-aid",
      "href": "data/assets/raster-annotations/kraft-heinz/north-america-kool-aid.png",
      "x": 30,
      "y": 298,
      "width": 119,
      "height": 153
    },
    {
      "key": "kraft-heinz-north-america-condiments",
      "href": "data/assets/raster-annotations/kraft-heinz/north-america-condiments.png",
      "x": 159,
      "y": 309,
      "width": 151,
      "height": 126
    },
    {
      "key": "kraft-heinz-international-developed-maxwell-house",
      "href": "data/assets/raster-annotations/kraft-heinz/international-developed-maxwell-house.png",
      "x": 80,
      "y": 454,
      "width": 96,
      "height": 131
    },
    {
      "key": "kraft-heinz-emerging-markets-home-bake",
      "href": "data/assets/raster-annotations/kraft-heinz/emerging-markets-home-bake.png",
      "x": 190,
      "y": 446,
      "width": 106,
      "height": 93
    }
  ],
  "i18n": {
    "zh": {
      "name": "卡夫亨氏 · 2026 财年第三季度",
      "meta": {
        "title": "卡夫亨氏 2026 财年第三季度利润表",
        "period": "2026 财年第三季度"
      },
      "nodes": {
        "north_america": {
          "label": "北美",
          "notes": [
            "同比 (3%)"
          ]
        },
        "international_developed_markets": {
          "label": "国际发达市场",
          "notes": [
            "同比 (6%)"
          ]
        },
        "emerging_markets": {
          "label": "新兴市场",
          "notes": [
            "同比 +14%"
          ]
        },
        "revenue": {
          "label": "净销售额",
          "notes": [
            "同比 (2%)"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 33%",
            "同比 +1 个百分点"
          ]
        },
        "cost_of_sales": {
          "label": "销售成本",
          "notes": []
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 14%",
            "同比 (2 个百分点)"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 9%",
            "同比 (1 个百分点)"
          ]
        },
        "other": {
          "label": "其他",
          "notes": []
        },
        "tax": {
          "label": "所得税",
          "notes": []
        },
        "sga": {
          "label": "销售、一般及管理费用",
          "notes": [
            "占收入 17%",
            "同比 +2 个百分点"
          ]
        },
        "goodwill": {
          "label": "商誉减值",
          "notes": [
            "占收入 1%",
            "同比 +1 个百分点"
          ]
        }
      },
      "layout": {
        "labels": {
          "north_america": {
            "blocks": [
              {
                "x": 505,
                "top": 411,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "$value",
                    "size": 40,
                    "color": "#1d3c6d"
                  },
                  {
                    "text": "同比 (3%)",
                    "size": 25,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 431,
                "top": 607.5,
                "anchor": "end",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "北美",
                    "size": 40,
                    "color": "#1d3c6d",
                    "weight": 800
                  }
                ]
              }
            ]
          },
          "international_developed_markets": {
            "blocks": [
              {
                "x": 505,
                "top": 807,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "$value",
                    "size": 40,
                    "color": "#1d3c6d"
                  },
                  {
                    "text": "同比 (6%)",
                    "size": 25,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 439,
                "top": 876,
                "anchor": "end",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "国际发达",
                    "size": 40,
                    "color": "#1d3c6d",
                    "weight": 800
                  },
                  {
                    "text": "市场",
                    "size": 40,
                    "color": "#1d3c6d",
                    "weight": 800
                  }
                ]
              }
            ]
          },
          "emerging_markets": {
            "blocks": [
              {
                "x": 505,
                "top": 1002,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "$value",
                    "size": 40,
                    "color": "#09378b"
                  },
                  {
                    "text": "同比 +14%",
                    "size": 25,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 439,
                "top": 1090.5,
                "anchor": "end",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "新兴市场",
                    "size": 40,
                    "color": "#09378b",
                    "weight": 800
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 972,
                "top": 500,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "净销售额",
                    "size": 40,
                    "color": "#1d3c6d",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 40,
                    "color": "#1d3c6d"
                  },
                  {
                    "text": "同比 (2%)",
                    "size": 25,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "gross_profit": {
            "blocks": [
              {
                "x": 1440,
                "top": 321,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 40,
                    "color": "#008f51",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 40,
                    "color": "#008f51"
                  },
                  {
                    "text": "利润率 33%",
                    "size": 25,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +1 个百分点",
                    "size": 25,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "cost_of_sales": {
            "blocks": [
              {
                "x": 1442,
                "top": 1114,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "销售",
                    "size": 40,
                    "color": "#941100",
                    "weight": 800
                  },
                  {
                    "text": "成本",
                    "size": 40,
                    "color": "#941100",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 40,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1905,
                "top": 232,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 40,
                    "color": "#008f51",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 40,
                    "color": "#008f51"
                  },
                  {
                    "text": "利润率 14%",
                    "size": 25,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (2 个百分点)",
                    "size": 25,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "x": 1905,
                "top": 774,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "营业费用",
                    "size": 40,
                    "color": "#941100",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 40,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2531,
                "top": 298,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 40,
                    "color": "#008f51",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 40,
                    "color": "#008f51"
                  },
                  {
                    "text": "利润率 9%",
                    "size": 25,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 25,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "other": {
            "blocks": [
              {
                "x": 2531,
                "top": 506,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "其他",
                    "size": 32,
                    "color": "#941100",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "tax": {
            "blocks": [
              {
                "x": 2531,
                "top": 614,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "所得税",
                    "size": 32,
                    "color": "#941100",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "sga": {
            "blocks": [
              {
                "x": 2531,
                "top": 828,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "销售、一般及",
                    "size": 28,
                    "color": "#941100",
                    "weight": 800
                  },
                  {
                    "text": "管理费用",
                    "size": 28,
                    "color": "#941100",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 28,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 17%",
                    "size": 25,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +2 个百分点",
                    "size": 25,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "goodwill": {
            "blocks": [
              {
                "x": 2531,
                "top": 1082,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "商誉减值",
                    "size": 32,
                    "color": "#941100",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 1%",
                    "size": 25,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +1 个百分点",
                    "size": 25,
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
window.DATASETS.push(d);
}
