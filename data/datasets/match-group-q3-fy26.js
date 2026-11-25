(function (global) {
  const d = {
    "key": "match-group-q3-fy26",
    "name": "Match Group · Q3 FY26",
    "company": "Match Group",
    "meta": {
      "company": "Match Group",
      "title": "Match Group Q3 FY26 Income Statement",
      "period": "Q3 FY26",
      "periodNote": "Ending Sep. 2026",
      "currency": "$",
      "unit": "M",
      "decimals": 0,
      "referenceImage": {
        "src": "input/processed/match-group-q3-fy26.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1334,
      "titleY": 199,
      "titleSize": 123,
      "titleWeight": 800,
      "titleTextLength": 2508,
      "hidePeriodStamp": true
    },
    "render": {
      "width": 2667,
      "height": 1500,
      "background": "#f2f2f2",
      "nodeWidth": 73,
      "interfaceAudit": {
        "mode": "error"
      },
      "allowRasterAnnotations": true,
      "titleColor": "#155077",
      "subtitleColor": "#666666",
      "noteColor": "#666666",
      "linkOpacity": 1
    },
    "rasterAnnotations": [
      {
        "key": "match-group-company-logo-q1-fy26",
        "href": "data/assets/raster-annotations/match-group/company-logo-q1-fy26.png",
        "x": 770,
        "y": 250,
        "width": 297,
        "height": 177
      },
      {
        "key": "match-group-brand-tinder-q1-fy26",
        "href": "data/assets/raster-annotations/match-group/brand-tinder-q1-fy26.png",
        "x": 97,
        "y": 466,
        "width": 171,
        "height": 171
      },
      {
        "key": "match-group-brand-hinge-q1-fy26",
        "href": "data/assets/raster-annotations/match-group/brand-hinge-q1-fy26.png",
        "x": 114,
        "y": 818,
        "width": 137,
        "height": 137
      },
      {
        "key": "match-group-brand-evergreen-emerging-cluster-q1-fy26",
        "href": "data/assets/raster-annotations/match-group/brand-evergreen-emerging-cluster-q1-fy26.png",
        "x": 4,
        "y": 1024,
        "width": 182,
        "height": 129
      }
    ],
    "nodes": [
      {
        "id": "tinder",
        "col": 0,
        "order": 0,
        "type": "source",
        "label": "Tinder",
        "value": 493.552,
        "notes": [
          "(2%) Y/Y"
        ],
        "color": "#fd3776",
        "labelColor": "#fd3776"
      },
      {
        "id": "hinge",
        "col": 0,
        "order": 1,
        "type": "source",
        "label": "Hinge",
        "value": 220.586,
        "notes": [
          "+19% Y/Y"
        ],
        "color": "#000000",
        "labelColor": "#000000"
      },
      {
        "id": "evergreen_emerging",
        "col": 0,
        "order": 2,
        "type": "source",
        "label": "Evergreen & Emerging",
        "value": 179.302,
        "notes": [
          "(20%) Y/Y"
        ],
        "color": "#ff740f",
        "labelColor": "#ff740f"
      },
      {
        "id": "revenue",
        "col": 1,
        "order": 0,
        "type": "hub",
        "label": "Revenue",
        "value": 891.232,
        "notes": [
          "(3%) Y/Y"
        ],
        "color": "#0065ff",
        "labelColor": "#0065ff"
      },
      {
        "id": "gross_profit",
        "col": 2,
        "order": 0,
        "type": "profit",
        "label": "Gross profit",
        "value": 684.71,
        "notes": [
          "77% margin",
          "+4pp Y/Y"
        ],
        "color": "#2ca02c",
        "labelColor": "#008f51"
      },
      {
        "id": "cost_of_revenue",
        "col": 2,
        "order": 1,
        "type": "cost",
        "label": "Cost of revenue",
        "value": 206.522,
        "color": "#cc0000",
        "labelColor": "#941100"
      },
      {
        "id": "elimination",
        "col": 2,
        "order": 2,
        "type": "cost",
        "label": "Elimination",
        "value": 2.208,
        "color": "#df9e9e",
        "labelColor": "#941100"
      },
      {
        "id": "operating_profit",
        "col": 3,
        "order": 0,
        "type": "profit",
        "label": "Operating profit",
        "value": 268.569,
        "notes": [
          "30% margin",
          "+6pp Y/Y"
        ],
        "color": "#2ca02c",
        "labelColor": "#008f51"
      },
      {
        "id": "operating_expenses",
        "col": 3,
        "order": 1,
        "type": "cost",
        "label": "Operating expenses",
        "value": 416.141,
        "color": "#cc0000",
        "labelColor": "#941100"
      },
      {
        "id": "net_profit",
        "col": 4,
        "order": 0,
        "type": "profit",
        "label": "Net profit",
        "value": 174.361,
        "notes": [
          "20% margin",
          "+2pp Y/Y"
        ],
        "color": "#2ca02c",
        "labelColor": "#008f51"
      },
      {
        "id": "tax",
        "col": 4,
        "order": 1,
        "type": "cost",
        "label": "Tax",
        "value": 50.439,
        "color": "#cc0000",
        "labelColor": "#941100"
      },
      {
        "id": "other_non_operating",
        "col": 4,
        "order": 2,
        "type": "cost",
        "label": "Other",
        "value": 43.769,
        "color": "#cc0000",
        "labelColor": "#941100"
      },
      {
        "id": "sm",
        "col": 4,
        "order": 3,
        "type": "cost",
        "label": "S&M",
        "value": 185.028,
        "notes": [
          "21% of revenue",
          "+2pp Y/Y"
        ],
        "color": "#cc0000",
        "labelColor": "#941100"
      },
      {
        "id": "product",
        "col": 4,
        "order": 4,
        "type": "cost",
        "label": "Product",
        "value": 119.804,
        "notes": [
          "13% of revenue",
          "+2pp Y/Y"
        ],
        "color": "#cc0000",
        "labelColor": "#941100"
      },
      {
        "id": "ga",
        "col": 4,
        "order": 5,
        "type": "cost",
        "label": "G&A",
        "value": 92.181,
        "notes": [
          "10% of revenue",
          "(6pp) Y/Y"
        ],
        "color": "#cc0000",
        "labelColor": "#941100"
      },
      {
        "id": "da",
        "col": 4,
        "order": 6,
        "type": "cost",
        "label": "D&A",
        "value": 19.128,
        "notes": [
          "2% of revenue",
          "(0pp) Y/Y"
        ],
        "color": "#cc0000",
        "labelColor": "#941100"
      }
    ],
    "links": [
      {
        "source": "tinder",
        "target": "revenue",
        "value": 493.552,
        "sourceWidth": 239,
        "targetWidth": 238,
        "y0": 566.5,
        "y1": 708,
        "linkTint": "#f69dba"
      },
      {
        "source": "hinge",
        "target": "revenue",
        "value": 220.586,
        "sourceWidth": 107,
        "targetWidth": 107,
        "y0": 892.5,
        "y1": 880.5,
        "linkTint": "#858585"
      },
      {
        "source": "evergreen_emerging",
        "target": "revenue",
        "value": 179.302,
        "sourceWidth": 87,
        "targetWidth": 86,
        "y0": 1158.5,
        "y1": 977,
        "linkTint": "#f7b88c"
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 684.71,
        "sourceWidth": 330,
        "targetWidth": 331,
        "y0": 754,
        "y1": 674.5,
        "linkTint": "#99cd99"
      },
      {
        "source": "revenue",
        "target": "cost_of_revenue",
        "value": 206.522,
        "sourceWidth": 99.5,
        "targetWidth": 101,
        "y0": 968.75,
        "y1": 1063.5,
        "linkTint": "#e08585"
      },
      {
        "source": "revenue",
        "target": "elimination",
        "value": 2.208,
        "sourceWidth": 2,
        "targetWidth": 2.5,
        "y0": 1019.5,
        "y1": 1149.75,
        "linkTint": "#e08585",
        "curve": {
          "c1x": 1007,
          "c1y": 1019.5,
          "c2x": 1023,
          "c2y": 1149.75
        }
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 268.569,
        "sourceWidth": 130,
        "targetWidth": 130,
        "y0": 574,
        "y1": 491,
        "linkTint": "#99cd99"
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 416.141,
        "sourceWidth": 201,
        "targetWidth": 200,
        "y0": 739.5,
        "y1": 832,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 174.361,
        "sourceWidth": 85,
        "targetWidth": 85,
        "y0": 468.5,
        "y1": 358.5,
        "linkTint": "#99cd99"
      },
      {
        "source": "operating_profit",
        "target": "tax",
        "value": 50.439,
        "sourceWidth": 24,
        "targetWidth": 25,
        "y0": 523,
        "y1": 541.5,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_profit",
        "target": "other_non_operating",
        "value": 43.769,
        "sourceWidth": 21,
        "targetWidth": 22,
        "y0": 545.5,
        "y1": 665,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "sm",
        "value": 185.028,
        "sourceWidth": 89,
        "targetWidth": 90,
        "y0": 776.5,
        "y1": 843,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "product",
        "value": 119.804,
        "sourceWidth": 58,
        "targetWidth": 58,
        "y0": 850,
        "y1": 1008,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "ga",
        "value": 92.181,
        "sourceWidth": 44,
        "targetWidth": 46,
        "y0": 901,
        "y1": 1152,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "da",
        "value": 19.128,
        "sourceWidth": 9,
        "targetWidth": 9,
        "y0": 927.5,
        "y1": 1285.5,
        "linkTint": "#e08585"
      }
    ],
    "layout": {
      "scale": 0.483,
      "nodes": {
        "tinder": {
          "x": 423,
          "y": 447,
          "width": 73,
          "height": 239
        },
        "hinge": {
          "x": 423,
          "y": 839,
          "width": 73,
          "height": 107
        },
        "evergreen_emerging": {
          "x": 423,
          "y": 1115,
          "width": 73,
          "height": 87
        },
        "revenue": {
          "x": 890,
          "y": 589,
          "width": 73,
          "height": 431
        },
        "gross_profit": {
          "x": 1357,
          "y": 509,
          "width": 73,
          "height": 331
        },
        "cost_of_revenue": {
          "x": 1374,
          "y": 1013,
          "width": 73,
          "height": 101
        },
        "elimination": {
          "x": 1085,
          "y": 1148.5,
          "width": 73,
          "height": 2.5
        },
        "operating_profit": {
          "x": 1824,
          "y": 426,
          "width": 73,
          "height": 130
        },
        "operating_expenses": {
          "x": 1824,
          "y": 732,
          "width": 73,
          "height": 200
        },
        "net_profit": {
          "x": 2291,
          "y": 316,
          "width": 73,
          "height": 85
        },
        "tax": {
          "x": 2291,
          "y": 529,
          "width": 73,
          "height": 25
        },
        "other_non_operating": {
          "x": 2291,
          "y": 654,
          "width": 73,
          "height": 22
        },
        "sm": {
          "x": 2291,
          "y": 798,
          "width": 73,
          "height": 90
        },
        "product": {
          "x": 2291,
          "y": 979,
          "width": 73,
          "height": 58
        },
        "ga": {
          "x": 2291,
          "y": 1129,
          "width": 73,
          "height": 46
        },
        "da": {
          "x": 2291,
          "y": 1281,
          "width": 73,
          "height": 9
        }
      },
      "labels": {
        "tinder": {
          "blocks": [
            {
              "x": 461,
              "top": 347,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400,
                  "color": "#fd3776"
                },
                {
                  "text": "(2%) Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 406,
              "top": 544,
              "anchor": "end",
              "lineGap": 6,
              "lines": [
                {
                  "text": "Tinder",
                  "size": 38,
                  "weight": 800,
                  "color": "#fd3776"
                }
              ]
            }
          ]
        },
        "hinge": {
          "blocks": [
            {
              "x": 461,
              "top": 739,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400,
                  "color": "#000000"
                },
                {
                  "text": "+19% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 407,
              "top": 871,
              "anchor": "end",
              "lineGap": 6,
              "lines": [
                {
                  "text": "Hinge",
                  "size": 38,
                  "weight": 800,
                  "color": "#000000"
                }
              ]
            }
          ]
        },
        "evergreen_emerging": {
          "blocks": [
            {
              "x": 461,
              "top": 1017,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400,
                  "color": "#ff7d78"
                },
                {
                  "text": "(20%) Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 411,
              "top": 1115,
              "anchor": "end",
              "lineGap": 6,
              "lines": [
                {
                  "text": "Evergreen",
                  "size": 38,
                  "weight": 800,
                  "color": "#ff740f"
                },
                {
                  "text": "& Emerging",
                  "size": 38,
                  "weight": 800,
                  "color": "#ff740f"
                }
              ]
            }
          ]
        },
        "revenue": {
          "blocks": [
            {
              "x": 927,
              "top": 441,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Revenue",
                  "size": 39,
                  "weight": 800,
                  "color": "#0065ff"
                },
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400,
                  "color": "#0065ff"
                },
                {
                  "text": "(3%) Y/Y",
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
              "x": 1395,
              "top": 322,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Gross profit",
                  "size": 39,
                  "weight": 800,
                  "color": "#008f51"
                },
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400,
                  "color": "#008f51"
                },
                {
                  "text": "77% margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+4pp Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "operating_profit": {
          "blocks": [
            {
              "x": 1860,
              "top": 240,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Operating profit",
                  "size": 39,
                  "weight": 800,
                  "color": "#008f51"
                },
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400,
                  "color": "#008f51"
                },
                {
                  "text": "30% margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+6pp Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "net_profit": {
          "blocks": [
            {
              "x": 2501,
              "top": 285,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Net profit",
                  "size": 39,
                  "weight": 800,
                  "color": "#008f51"
                },
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400,
                  "color": "#008f51"
                },
                {
                  "text": "20% margin",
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
        "cost_of_revenue": {
          "blocks": [
            {
              "x": 1409,
              "top": 1127,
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
                  "size": 32,
                  "weight": 400,
                  "color": "#941100"
                }
              ]
            }
          ]
        },
        "elimination": {
          "blocks": [
            {
              "x": 1118,
              "top": 1167,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "Elimination",
                  "size": 33,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400,
                  "color": "#941100"
                }
              ]
            }
          ]
        },
        "operating_expenses": {
          "blocks": [
            {
              "x": 1859,
              "top": 947,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "Operating",
                  "size": 33,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "expenses",
                  "size": 33,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400,
                  "color": "#941100"
                }
              ]
            }
          ]
        },
        "tax": {
          "blocks": [
            {
              "x": 2499,
              "top": 504,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "Tax",
                  "size": 33,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400,
                  "color": "#941100"
                }
              ]
            }
          ]
        },
        "other_non_operating": {
          "blocks": [
            {
              "x": 2499,
              "top": 627,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "Other",
                  "size": 33,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400,
                  "color": "#941100"
                }
              ]
            }
          ]
        },
        "sm": {
          "blocks": [
            {
              "x": 2508,
              "top": 807,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "S&M ($185M)",
                  "size": 30,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "21% of revenue",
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
        "product": {
          "blocks": [
            {
              "x": 2508,
              "top": 968,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "Product ($120M)",
                  "size": 30,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "13% of revenue",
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
        "ga": {
          "blocks": [
            {
              "x": 2508,
              "top": 1118,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "G&A ($92M)",
                  "size": 30,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "10% of revenue",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(6pp) Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "da": {
          "blocks": [
            {
              "x": 2508,
              "top": 1267,
              "anchor": "middle",
              "lineGap": 8,
              "lines": [
                {
                  "text": "D&A ($19M)",
                  "size": 30,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "2% of revenue",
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
        }
      }
    },
    "i18n": {
      "zh": {
        "name": "Match Group · 2026 财年第三季度",
        "meta": {
          "title": "Match Group 2026 财年第三季度利润表",
          "titleTextLength": 2200,
          "period": "2026 财年第三季度",
          "periodNote": "截至 2026 年 9 月"
        },
        "nodes": {
          "tinder": {
            "label": "Tinder",
            "notes": [
              "同比 (2%)"
            ]
          },
          "hinge": {
            "label": "Hinge",
            "notes": [
              "同比 +19%"
            ]
          },
          "evergreen_emerging": {
            "label": "常青与新兴品牌",
            "notes": [
              "同比 (20%)"
            ]
          },
          "revenue": {
            "label": "收入",
            "notes": [
              "同比 (3%)"
            ]
          },
          "gross_profit": {
            "label": "毛利润",
            "notes": [
              "利润率 77%",
              "同比 +4 个百分点"
            ]
          },
          "cost_of_revenue": {
            "label": "收入成本"
          },
          "elimination": {
            "label": "抵销"
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 30%",
              "同比 +6 个百分点"
            ]
          },
          "operating_expenses": {
            "label": "运营费用"
          },
          "net_profit": {
            "label": "净利润",
            "notes": [
              "利润率 20%",
              "同比 +2 个百分点"
            ]
          },
          "tax": {
            "label": "税费"
          },
          "other_non_operating": {
            "label": "其他"
          },
          "sm": {
            "label": "销售与市场",
            "notes": [
              "占收入 21%",
              "同比 +2 个百分点"
            ]
          },
          "product": {
            "label": "产品开发",
            "notes": [
              "占收入 13%",
              "同比 +2 个百分点"
            ]
          },
          "ga": {
            "label": "管理费用",
            "notes": [
              "占收入 10%",
              "同比 (6 个百分点)"
            ]
          },
          "da": {
            "label": "折旧及摊销",
            "notes": [
              "占收入 2%",
              "同比 (0 个百分点)"
            ]
          }
        },
        "layout": {
          "labels": {
            "tinder": {
              "blocks": [
                {
                  "x": 461,
                  "top": 347,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400,
                      "color": "#fd3776"
                    },
                    {
                      "text": "同比 (2%)",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 406,
                  "top": 544,
                  "anchor": "end",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "Tinder",
                      "size": 38,
                      "weight": 800,
                      "color": "#fd3776"
                    }
                  ]
                }
              ]
            },
            "hinge": {
              "blocks": [
                {
                  "x": 461,
                  "top": 739,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400,
                      "color": "#000000"
                    },
                    {
                      "text": "同比 +19%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 407,
                  "top": 871,
                  "anchor": "end",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "Hinge",
                      "size": 38,
                      "weight": 800,
                      "color": "#000000"
                    }
                  ]
                }
              ]
            },
            "evergreen_emerging": {
              "blocks": [
                {
                  "x": 461,
                  "top": 1017,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400,
                      "color": "#ff7d78"
                    },
                    {
                      "text": "同比 (20%)",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 411,
                  "top": 1115,
                  "anchor": "end",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "常青与",
                      "size": 38,
                      "weight": 800,
                      "color": "#ff740f"
                    },
                    {
                      "text": "新兴品牌",
                      "size": 38,
                      "weight": 800,
                      "color": "#ff740f"
                    }
                  ]
                }
              ]
            },
            "revenue": {
              "blocks": [
                {
                  "x": 927,
                  "top": 441,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 39,
                      "weight": 800,
                      "color": "#0065ff"
                    },
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400,
                      "color": "#0065ff"
                    },
                    {
                      "text": "同比 (3%)",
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
                  "x": 1395,
                  "top": 322,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "毛利润",
                      "size": 39,
                      "weight": 800,
                      "color": "#008f51"
                    },
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400,
                      "color": "#008f51"
                    },
                    {
                      "text": "利润率 77%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 +4 个百分点",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "operating_profit": {
              "blocks": [
                {
                  "x": 1860,
                  "top": 240,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "营业利润",
                      "size": 39,
                      "weight": 800,
                      "color": "#008f51"
                    },
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400,
                      "color": "#008f51"
                    },
                    {
                      "text": "利润率 30%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 +6 个百分点",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "net_profit": {
              "blocks": [
                {
                  "x": 2501,
                  "top": 285,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "净利润",
                      "size": 39,
                      "weight": 800,
                      "color": "#008f51"
                    },
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400,
                      "color": "#008f51"
                    },
                    {
                      "text": "利润率 20%",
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
            "cost_of_revenue": {
              "blocks": [
                {
                  "x": 1409,
                  "top": 1127,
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
                      "size": 32,
                      "weight": 400,
                      "color": "#941100"
                    }
                  ]
                }
              ]
            },
            "elimination": {
              "blocks": [
                {
                  "x": 1118,
                  "top": 1167,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "抵销",
                      "size": 33,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400,
                      "color": "#941100"
                    }
                  ]
                }
              ]
            },
            "operating_expenses": {
              "blocks": [
                {
                  "x": 1859,
                  "top": 947,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "运营",
                      "size": 33,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "费用",
                      "size": 33,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400,
                      "color": "#941100"
                    }
                  ]
                }
              ]
            },
            "tax": {
              "blocks": [
                {
                  "x": 2499,
                  "top": 504,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "税费",
                      "size": 33,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400,
                      "color": "#941100"
                    }
                  ]
                }
              ]
            },
            "other_non_operating": {
              "blocks": [
                {
                  "x": 2499,
                  "top": 627,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "其他",
                      "size": 33,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400,
                      "color": "#941100"
                    }
                  ]
                }
              ]
            },
            "sm": {
              "blocks": [
                {
                  "x": 2508,
                  "top": 807,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "销售与市场 ($185M)",
                      "size": 30,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "占收入 21%",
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
            "product": {
              "blocks": [
                {
                  "x": 2508,
                  "top": 968,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "产品开发 ($120M)",
                      "size": 30,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "占收入 13%",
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
            "ga": {
              "blocks": [
                {
                  "x": 2508,
                  "top": 1118,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "管理费用 ($92M)",
                      "size": 30,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "占收入 10%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (6 个百分点)",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "da": {
              "blocks": [
                {
                  "x": 2508,
                  "top": 1267,
                  "anchor": "middle",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "折旧及摊销 ($19M)",
                      "size": 30,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "占收入 2%",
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
            }
          }
        }
      }
    }
  };
  (global.DATASETS = global.DATASETS || []).push(d);
})(window);
