(function () {
  const d = {
    "key": "twilio-q3-fy26",
    "name": "Twilio · Q3 FY26",
    "company": "Twilio",
    "meta": {
      "company": "Twilio",
      "title": "Twilio Q3 FY26 Income Statement",
      "period": "Q3 FY26",
      "currency": "$",
      "unit": "M",
      "decimals": 0,
      "referenceImage": {
        "src": "input/processed/twilio-q3-fy26.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1333.5,
      "titleY": 199,
      "titleSize": 125,
      "titleWeight": 800,
      "hidePeriodStamp": true,
      "logoX": 575,
      "logoY": 232,
      "logoWidth": 602,
      "logoHeight": 188,
      "logoViewBox": "0 0 470 146",
      "logoSvg": "<g fill=\"#f22f46\"><circle cx=\"73\" cy=\"73\" r=\"69\"/><circle cx=\"73\" cy=\"73\" r=\"50\" fill=\"#f2f2f2\"/><circle cx=\"56\" cy=\"56\" r=\"14\"/><circle cx=\"90\" cy=\"56\" r=\"14\"/><circle cx=\"56\" cy=\"90\" r=\"14\"/><circle cx=\"90\" cy=\"90\" r=\"14\"/><text x=\"151\" y=\"115\" font-family=\"Montserrat,Arial,sans-serif\" font-size=\"112\" font-weight=\"800\" textLength=\"306\" lengthAdjust=\"spacingAndGlyphs\">twilio</text></g>"
    },
    "render": {
      "width": 2667,
      "height": 1500,
      "background": "#f2f2f2",
      "titleColor": "#155077",
      "noteColor": "#666666",
      "interfaceAudit": {
        "mode": "error"
      },
      "palette": {
        "source": {
          "node": "#001489",
          "label": "#001489"
        },
        "hub": {
          "node": "#001489",
          "label": "#001489"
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
        "source": "#858ec2",
        "hub": "#858ec2",
        "profit": "#99cd99",
        "cost": "#e08585"
      },
      "linkOpacity": 1,
      "type": {
        "name": 39,
        "value": 39,
        "note": 27,
        "lineGap": 9
      }
    },
    "nodes": [
      {
        "id": "united_states",
        "col": 0,
        "order": 0,
        "type": "source",
        "label": "United States",
        "value": 997,
        "valueText": "$997M",
        "notes": [
          "+20% Y/Y"
        ]
      },
      {
        "id": "international",
        "col": 0,
        "order": 1,
        "type": "source",
        "label": "International",
        "value": 562,
        "valueText": "$562M",
        "notes": [
          "+20% Y/Y"
        ]
      },
      {
        "id": "revenue",
        "col": 1,
        "order": 2,
        "type": "hub",
        "label": "Revenue",
        "value": 1560,
        "valueText": "$1,560M",
        "notes": [
          "+20% Y/Y"
        ]
      },
      {
        "id": "gross_profit",
        "col": 2,
        "order": 3,
        "type": "profit",
        "label": "Gross profit",
        "value": 761,
        "valueText": "$761M",
        "notes": [
          "49% margin",
          "+1pp Y/Y"
        ]
      },
      {
        "id": "cost_of_revenue",
        "col": 2,
        "order": 4,
        "type": "cost",
        "label": [
          "Cost of",
          "revenue"
        ],
        "value": 799,
        "valueText": "($799M)",
        "notes": []
      },
      {
        "id": "operating_profit",
        "col": 3,
        "order": 5,
        "type": "profit",
        "label": "Operating profit",
        "value": 149,
        "valueText": "$149M",
        "notes": [
          "10% margin",
          "+6pp Y/Y"
        ]
      },
      {
        "id": "operating_expenses",
        "col": 3,
        "order": 6,
        "type": "cost",
        "label": [
          "Operating",
          "expenses"
        ],
        "value": 611,
        "valueText": "($611M)",
        "notes": []
      },
      {
        "id": "tax_benefit",
        "col": 4,
        "order": 7,
        "type": "profit",
        "label": "Tax benefit",
        "value": 22,
        "valueText": "$22M",
        "notes": []
      },
      {
        "id": "net_profit",
        "col": 5,
        "order": 8,
        "type": "profit",
        "label": "Net profit",
        "value": 161,
        "valueText": "$161M",
        "notes": [
          "10% margin",
          "+7pp Y/Y"
        ]
      },
      {
        "id": "other",
        "col": 5,
        "order": 9,
        "type": "cost",
        "label": "Other",
        "value": 10,
        "valueText": "($10M)",
        "notes": []
      },
      {
        "id": "rnd",
        "col": 5,
        "order": 10,
        "type": "cost",
        "label": "R&D",
        "value": 280,
        "valueText": "($280M)",
        "notes": [
          "18% of revenue",
          "(2pp) Y/Y"
        ]
      },
      {
        "id": "sm",
        "col": 5,
        "order": 11,
        "type": "cost",
        "label": "S&M",
        "value": 217,
        "valueText": "($217M)",
        "notes": [
          "14% of revenue",
          "(3pp) Y/Y"
        ]
      },
      {
        "id": "ga",
        "col": 5,
        "order": 12,
        "type": "cost",
        "label": "G&A",
        "value": 115,
        "valueText": "($115M)",
        "notes": [
          "7% of revenue",
          "(1pp) Y/Y"
        ]
      }
    ],
    "links": [
      {
        "source": "united_states",
        "target": "revenue",
        "value": 997,
        "sourceOrder": 0,
        "targetOrder": 0,
        "sourceWidth": 237.5,
        "targetWidth": 238,
        "linkTint": "#858ec2"
      },
      {
        "source": "international",
        "target": "revenue",
        "value": 562,
        "sourceOrder": 0,
        "targetOrder": 1,
        "sourceWidth": 134,
        "targetWidth": 133.5,
        "linkTint": "#858ec2"
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 761,
        "sourceOrder": 0,
        "targetOrder": 0,
        "sourceWidth": 181.5,
        "targetWidth": 180.5,
        "linkTint": "#99cd99"
      },
      {
        "source": "revenue",
        "target": "cost_of_revenue",
        "value": 799,
        "sourceOrder": 1,
        "targetOrder": 0,
        "sourceWidth": 190,
        "targetWidth": 190,
        "linkTint": "#e08585"
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 149,
        "sourceOrder": 0,
        "targetOrder": 0,
        "sourceWidth": 35.5,
        "targetWidth": 35.5,
        "linkTint": "#99cd99"
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 611,
        "sourceOrder": 1,
        "targetOrder": 0,
        "sourceWidth": 145,
        "targetWidth": 145.5,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 139,
        "sourceOrder": 0,
        "targetOrder": 0,
        "sourceWidth": 33,
        "targetWidth": 34,
        "linkTint": "#99cd99"
      },
      {
        "source": "operating_profit",
        "target": "other",
        "value": 10,
        "sourceOrder": 1,
        "targetOrder": 0,
        "sourceWidth": 2.5,
        "targetWidth": 2.6,
        "linkTint": "#e08585"
      },
      {
        "source": "tax_benefit",
        "target": "net_profit",
        "value": 22,
        "sourceOrder": 0,
        "targetOrder": 1,
        "sourceWidth": 5,
        "targetWidth": 5,
        "linkTint": "#99cd99"
      },
      {
        "source": "operating_expenses",
        "target": "rnd",
        "value": 280,
        "sourceOrder": 0,
        "targetOrder": 0,
        "sourceWidth": 66.5,
        "targetWidth": 66,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "sm",
        "value": 217,
        "sourceOrder": 1,
        "targetOrder": 0,
        "sourceWidth": 52,
        "targetWidth": 51,
        "linkTint": "#e08585"
      },
      {
        "source": "operating_expenses",
        "target": "ga",
        "value": 115,
        "sourceOrder": 2,
        "targetOrder": 0,
        "sourceWidth": 27,
        "targetWidth": 27,
        "linkTint": "#e08585"
      }
    ],
    "layout": {
      "scale": 0.238,
      "nodes": {
        "united_states": {
          "x": 416,
          "y": 547,
          "width": 72.5,
          "height": 237.5
        },
        "international": {
          "x": 416,
          "y": 996,
          "width": 72.5,
          "height": 134
        },
        "revenue": {
          "x": 883,
          "y": 666.5,
          "width": 72.5,
          "height": 371.5
        },
        "gross_profit": {
          "x": 1350.5,
          "y": 542.5,
          "width": 72.5,
          "height": 180.5
        },
        "cost_of_revenue": {
          "x": 1350.5,
          "y": 935,
          "width": 72.5,
          "height": 190
        },
        "operating_profit": {
          "x": 1817.5,
          "y": 450.5,
          "width": 72.5,
          "height": 35.5
        },
        "operating_expenses": {
          "x": 1817.5,
          "y": 660.5,
          "width": 72.5,
          "height": 145.5
        },
        "tax_benefit": {
          "x": 2168,
          "y": 437.5,
          "width": 72.5,
          "height": 5
        },
        "net_profit": {
          "x": 2284.5,
          "y": 367.5,
          "width": 72.5,
          "height": 39
        },
        "other": {
          "x": 2284.5,
          "y": 561.8,
          "width": 72.5,
          "height": 2.6
        },
        "rnd": {
          "x": 2284.5,
          "y": 701,
          "width": 72.5,
          "height": 66
        },
        "sm": {
          "x": 2284.5,
          "y": 940,
          "width": 72.5,
          "height": 51
        },
        "ga": {
          "x": 2284.5,
          "y": 1170,
          "width": 72.5,
          "height": 27
        }
      },
      "labels": {
        "united_states": {
          "blocks": [
            {
              "x": 454.4270833333333,
              "top": 442.7083333333333,
              "anchor": "middle",
              "lineGap": 9.114583333333332,
              "lines": [
                {
                  "text": "$value",
                  "size": 39.0625,
                  "weight": 400
                },
                {
                  "text": "+20% Y/Y",
                  "size": 27.34375,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 216.14583333333331,
              "top": 642.3177083333333,
              "anchor": "middle",
              "lineGap": 9.114583333333332,
              "lines": [
                {
                  "text": "United States",
                  "size": 39.0625,
                  "weight": 700
                }
              ]
            }
          ]
        },
        "international": {
          "blocks": [
            {
              "x": 454.4270833333333,
              "top": 891.9270833333333,
              "anchor": "middle",
              "lineGap": 9.114583333333332,
              "lines": [
                {
                  "text": "$value",
                  "size": 39.0625,
                  "weight": 400
                },
                {
                  "text": "+20% Y/Y",
                  "size": 27.34375,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 216.14583333333331,
              "top": 1039.4531249999998,
              "anchor": "middle",
              "lineGap": 9.114583333333332,
              "lines": [
                {
                  "text": "International",
                  "size": 39.0625,
                  "weight": 700
                }
              ]
            }
          ]
        },
        "revenue": {
          "blocks": [
            {
              "x": 917.96875,
              "top": 514.3229166666666,
              "anchor": "middle",
              "lineGap": 9.114583333333332,
              "lines": [
                {
                  "text": "Revenue",
                  "size": 39.0625,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 39.0625,
                  "weight": 400
                },
                {
                  "text": "+20% Y/Y",
                  "size": 27.34375,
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
              "x": 1388.0208333333333,
              "top": 354.16666666666663,
              "anchor": "middle",
              "lineGap": 9.114583333333332,
              "lines": [
                {
                  "text": "Gross profit",
                  "size": 39.0625,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 39.0625,
                  "weight": 400
                },
                {
                  "text": "49% margin",
                  "size": 27.34375,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+1pp Y/Y",
                  "size": 27.34375,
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
              "x": 1385.4166666666665,
              "top": 1138.0208333333333,
              "anchor": "middle",
              "lineGap": 9.114583333333332,
              "lines": [
                {
                  "text": "Cost of",
                  "size": 31.25,
                  "weight": 700
                },
                {
                  "text": "revenue",
                  "size": 31.25,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 31.25,
                  "weight": 400
                }
              ]
            }
          ]
        },
        "operating_profit": {
          "blocks": [
            {
              "x": 1852.8645833333333,
              "top": 256.51041666666663,
              "anchor": "middle",
              "lineGap": 9.114583333333332,
              "lines": [
                {
                  "text": "Operating profit",
                  "size": 39.0625,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 39.0625,
                  "weight": 400
                },
                {
                  "text": "10% margin",
                  "size": 27.34375,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+6pp Y/Y",
                  "size": 27.34375,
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
              "x": 1852.8645833333333,
              "top": 819.0104166666666,
              "anchor": "middle",
              "lineGap": 9.114583333333332,
              "lines": [
                {
                  "text": "Operating",
                  "size": 39.0625,
                  "weight": 700
                },
                {
                  "text": "expenses",
                  "size": 39.0625,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 39.0625,
                  "weight": 400
                }
              ]
            }
          ]
        },
        "tax_benefit": {
          "blocks": [
            {
              "x": 2207.03125,
              "top": 453.125,
              "anchor": "middle",
              "lineGap": 9.114583333333332,
              "lines": [
                {
                  "text": "Tax benefit",
                  "size": 31.25,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 31.25,
                  "weight": 400
                }
              ]
            }
          ]
        },
        "net_profit": {
          "blocks": [
            {
              "x": 2486.9791666666665,
              "top": 325.5208333333333,
              "anchor": "middle",
              "lineGap": 9.114583333333332,
              "lines": [
                {
                  "text": "Net profit",
                  "size": 39.0625,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 39.0625,
                  "weight": 400
                },
                {
                  "text": "10% margin",
                  "size": 27.34375,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+7pp Y/Y",
                  "size": 27.34375,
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
              "x": 2486.9791666666665,
              "top": 522.1354166666666,
              "anchor": "middle",
              "lineGap": 9.114583333333332,
              "lines": [
                {
                  "text": "Other",
                  "size": 31.25,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 31.25,
                  "weight": 400
                }
              ]
            }
          ]
        },
        "rnd": {
          "blocks": [
            {
              "x": 2486.9791666666665,
              "top": 694.0104166666666,
              "anchor": "middle",
              "lineGap": 9.114583333333332,
              "lines": [
                {
                  "text": "R&D",
                  "size": 31.25,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 31.25,
                  "weight": 400
                },
                {
                  "text": "18% of revenue",
                  "size": 27.34375,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(2pp) Y/Y",
                  "size": 27.34375,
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
              "x": 2486.9791666666665,
              "top": 924.4791666666666,
              "anchor": "middle",
              "lineGap": 9.114583333333332,
              "lines": [
                {
                  "text": "S&M",
                  "size": 31.25,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 31.25,
                  "weight": 400
                },
                {
                  "text": "14% of revenue",
                  "size": 27.34375,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(3pp) Y/Y",
                  "size": 27.34375,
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
              "x": 2486.9791666666665,
              "top": 1148.4375,
              "anchor": "middle",
              "lineGap": 9.114583333333332,
              "lines": [
                {
                  "text": "G&A",
                  "size": 31.25,
                  "weight": 700
                },
                {
                  "text": "$value",
                  "size": 31.25,
                  "weight": 400
                },
                {
                  "text": "7% of revenue",
                  "size": 27.34375,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(1pp) Y/Y",
                  "size": 27.34375,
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
        "id": "dbne",
        "value": "116",
        "unit": "%",
        "currency": null,
        "comparison": "eq",
        "literal": "116%"
      }
    ],
    "annotationsSvg": "<g transform=\"scale(1.3020833333333333)\"><rect x=\"143\" y=\"887\" width=\"147\" height=\"122\" rx=\"28\" fill=\"#001489\"/><text x=\"216.5\" y=\"927\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"white\">DBNE</text><text data-operating-metric=\"dbne\" x=\"216.5\" y=\"960\" text-anchor=\"middle\" font-size=\"24\" fill=\"white\">116%</text><text x=\"216.5\" y=\"990\" text-anchor=\"middle\" font-size=\"21\" fill=\"white\">+8pp Y/Y</text><text x=\"46\" y=\"1044\" font-size=\"21\" fill=\"#666666\">DBNE = Dollar Based Net Expansion</text></g>",
    "i18n": {
      "zh": {
        "name": "Twilio · 2026 财年第三季度",
        "meta": {
          "title": "Twilio 2026 财年第三季度利润表",
          "period": "2026 财年第三季度",
          "titleSize": 114
        },
        "nodes": {
          "united_states": {
            "label": "美国",
            "notes": [
              "同比 +20%"
            ]
          },
          "international": {
            "label": "国际",
            "notes": [
              "同比 +20%"
            ]
          },
          "revenue": {
            "label": "收入",
            "notes": [
              "同比 +20%"
            ]
          },
          "gross_profit": {
            "label": "毛利润",
            "notes": [
              "利润率 49%",
              "同比 +1 个百分点"
            ]
          },
          "cost_of_revenue": {
            "label": [
              "收入",
              "成本"
            ],
            "notes": []
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 10%",
              "同比 +6 个百分点"
            ]
          },
          "operating_expenses": {
            "label": [
              "营业",
              "费用"
            ],
            "notes": []
          },
          "tax_benefit": {
            "label": "税项收益",
            "notes": []
          },
          "net_profit": {
            "label": "净利润",
            "notes": [
              "利润率 10%",
              "同比 +7 个百分点"
            ]
          },
          "other": {
            "label": "其他",
            "notes": []
          },
          "rnd": {
            "label": "研发 (R&D)",
            "notes": [
              "占收入 18%",
              "同比 (2 个百分点)"
            ]
          },
          "sm": {
            "label": "销售与市场 (S&M)",
            "notes": [
              "占收入 14%",
              "同比 (3 个百分点)"
            ]
          },
          "ga": {
            "label": "管理费用 (G&A)",
            "notes": [
              "占收入 7%",
              "同比 (1 个百分点)"
            ]
          }
        },
        "layout": {
          "labels": {
            "united_states": {
              "blocks": [
                {
                  "x": 454.4270833333333,
                  "top": 442.7083333333333,
                  "anchor": "middle",
                  "lineGap": 9.114583333333332,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39.0625,
                      "weight": 400
                    },
                    {
                      "text": "同比 +20%",
                      "size": 27.34375,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 216.14583333333331,
                  "top": 642.3177083333333,
                  "anchor": "middle",
                  "lineGap": 9.114583333333332,
                  "lines": [
                    {
                      "text": "美国",
                      "size": 39.0625,
                      "weight": 700
                    }
                  ]
                }
              ]
            },
            "international": {
              "blocks": [
                {
                  "x": 454.4270833333333,
                  "top": 891.9270833333333,
                  "anchor": "middle",
                  "lineGap": 9.114583333333332,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 39.0625,
                      "weight": 400
                    },
                    {
                      "text": "同比 +20%",
                      "size": 27.34375,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 216.14583333333331,
                  "top": 1039.4531249999998,
                  "anchor": "middle",
                  "lineGap": 9.114583333333332,
                  "lines": [
                    {
                      "text": "国际",
                      "size": 39.0625,
                      "weight": 700
                    }
                  ]
                }
              ]
            },
            "revenue": {
              "blocks": [
                {
                  "x": 917.96875,
                  "top": 514.3229166666666,
                  "anchor": "middle",
                  "lineGap": 9.114583333333332,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 39.0625,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 39.0625,
                      "weight": 400
                    },
                    {
                      "text": "同比 +20%",
                      "size": 27.34375,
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
                  "x": 1388.0208333333333,
                  "top": 354.16666666666663,
                  "anchor": "middle",
                  "lineGap": 9.114583333333332,
                  "lines": [
                    {
                      "text": "毛利润",
                      "size": 39.0625,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 39.0625,
                      "weight": 400
                    },
                    {
                      "text": "利润率 49%",
                      "size": 27.34375,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 +1 个百分点",
                      "size": 27.34375,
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
                  "x": 1385.4166666666665,
                  "top": 1138.0208333333333,
                  "anchor": "middle",
                  "lineGap": 9.114583333333332,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 31.25,
                      "weight": 700
                    },
                    {
                      "text": "成本",
                      "size": 31.25,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 31.25,
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "operating_profit": {
              "blocks": [
                {
                  "x": 1852.8645833333333,
                  "top": 256.51041666666663,
                  "anchor": "middle",
                  "lineGap": 9.114583333333332,
                  "lines": [
                    {
                      "text": "营业利润",
                      "size": 39.0625,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 39.0625,
                      "weight": 400
                    },
                    {
                      "text": "利润率 10%",
                      "size": 27.34375,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 +6 个百分点",
                      "size": 27.34375,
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
                  "x": 1852.8645833333333,
                  "top": 819.0104166666666,
                  "anchor": "middle",
                  "lineGap": 9.114583333333332,
                  "lines": [
                    {
                      "text": "营业",
                      "size": 39.0625,
                      "weight": 700
                    },
                    {
                      "text": "费用",
                      "size": 39.0625,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 39.0625,
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "tax_benefit": {
              "blocks": [
                {
                  "x": 2207.03125,
                  "top": 453.125,
                  "anchor": "middle",
                  "lineGap": 9.114583333333332,
                  "lines": [
                    {
                      "text": "税项收益",
                      "size": 31.25,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 31.25,
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "net_profit": {
              "blocks": [
                {
                  "x": 2486.9791666666665,
                  "top": 325.5208333333333,
                  "anchor": "middle",
                  "lineGap": 9.114583333333332,
                  "lines": [
                    {
                      "text": "净利润",
                      "size": 39.0625,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 39.0625,
                      "weight": 400
                    },
                    {
                      "text": "利润率 10%",
                      "size": 27.34375,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 +7 个百分点",
                      "size": 27.34375,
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
                  "x": 2486.9791666666665,
                  "top": 522.1354166666666,
                  "anchor": "middle",
                  "lineGap": 9.114583333333332,
                  "lines": [
                    {
                      "text": "其他",
                      "size": 31.25,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 31.25,
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "rnd": {
              "blocks": [
                {
                  "x": 2486.9791666666665,
                  "top": 694.0104166666666,
                  "anchor": "middle",
                  "lineGap": 9.114583333333332,
                  "lines": [
                    {
                      "text": "研发 (R&D)",
                      "size": 31.25,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 31.25,
                      "weight": 400
                    },
                    {
                      "text": "占收入 18%",
                      "size": 27.34375,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (2 个百分点)",
                      "size": 27.34375,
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
                  "x": 2486.9791666666665,
                  "top": 924.4791666666666,
                  "anchor": "middle",
                  "lineGap": 9.114583333333332,
                  "lines": [
                    {
                      "text": "销售与市场 (S&M)",
                      "size": 31.25,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 31.25,
                      "weight": 400
                    },
                    {
                      "text": "占收入 14%",
                      "size": 27.34375,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (3 个百分点)",
                      "size": 27.34375,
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
                  "x": 2486.9791666666665,
                  "top": 1148.4375,
                  "anchor": "middle",
                  "lineGap": 9.114583333333332,
                  "lines": [
                    {
                      "text": "管理费用 (G&A)",
                      "size": 31.25,
                      "weight": 700
                    },
                    {
                      "text": "$value",
                      "size": 31.25,
                      "weight": 400
                    },
                    {
                      "text": "占收入 7%",
                      "size": 27.34375,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (1 个百分点)",
                      "size": 27.34375,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            }
          }
        },
        "annotationsSvg": "<g transform=\"scale(1.3020833333333333)\"><rect x=\"143\" y=\"887\" width=\"147\" height=\"122\" rx=\"28\" fill=\"#001489\"/><text x=\"216.5\" y=\"927\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"white\">DBNE</text><text data-operating-metric=\"dbne\" x=\"216.5\" y=\"960\" text-anchor=\"middle\" font-size=\"24\" fill=\"white\">116%</text><text x=\"216.5\" y=\"990\" text-anchor=\"middle\" font-size=\"16\" fill=\"white\">同比 +8 个百分点</text><text x=\"46\" y=\"1044\" font-size=\"21\" fill=\"#666666\">DBNE = 基于美元的净扩张率</text></g>"
      }
    }
  };
  (window.DATASETS = window.DATASETS || []).push(d);
})();
