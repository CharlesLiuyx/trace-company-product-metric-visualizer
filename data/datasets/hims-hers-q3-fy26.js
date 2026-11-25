window.DATASETS = window.DATASETS || [];
{
  const d = {
  "key": "hims-hers-q3-fy26",
  "name": "Hims & Hers · Q3 FY26",
  "company": "Hims & Hers",
  "meta": {
    "company": "Hims & Hers",
    "title": "Hims & Hers Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Quarter ended Sep. 30, 2026",
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/hims-hers-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334,
    "titleY": 198,
    "titleSize": 122,
    "titleWeight": 800,
    "titleTextLength": 2490,
    "hidePeriodStamp": true,
    "logoWidth": 700,
    "logoHeight": 145,
    "logoX": 478,
    "logoY": 263,
    "logoViewBox": "0 0 700 145",
    "logoSvg": "<text x=\"350\" y=\"119\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"139\" font-weight=\"700\" letter-spacing=\"-6\" textLength=\"665\" lengthAdjust=\"spacingAndGlyphs\" fill=\"#1a1919\">hims &amp; hers</text>"
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "titleColor": "#155077",
    "subtitleColor": "#707070",
    "noteColor": "#666666",
    "interfaceAudit": {
      "mode": "error"
    },
    "palette": {
      "source": {
        "node": "#c59661",
        "label": "#000000"
      },
      "hub": {
        "node": "#c59661",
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
      "source": "#decbb2",
      "hub": "#decbb2",
      "profit": "#9bcd9b",
      "cost": "#e08585"
    },
    "linkOpacity": 1,
    "type": {
      "name": 40,
      "value": 40,
      "note": 29,
      "lineGap": 9
    },
    "nodeWidth": 73
  },
  "nodes": [
    {
      "id": "united_states",
      "label": "United States",
      "value": 657,
      "valueText": "$657M",
      "type": "source",
      "col": 0,
      "order": 0,
      "notes": [
        "+21% Y/Y"
      ],
      "labelColor": "#000000"
    },
    {
      "id": "rest_of_world",
      "label": "Rest of World",
      "value": 233,
      "valueText": "$233M",
      "type": "source",
      "col": 0,
      "order": 1,
      "notes": [
        "+321% Y/Y"
      ],
      "labelColor": "#000000"
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 890,
      "valueText": "$890M",
      "type": "hub",
      "col": 1,
      "order": 0,
      "notes": [
        "+49% Y/Y"
      ],
      "labelColor": "#000000"
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 509,
      "valueText": "$509M",
      "type": "profit",
      "col": 2,
      "order": 0,
      "notes": [
        "57% margin",
        "(17pp) Y/Y"
      ],
      "labelColor": "#008f51"
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 381,
      "valueText": "($381M)",
      "type": "cost",
      "col": 2,
      "order": 1,
      "notes": [],
      "labelColor": "#941100"
    },
    {
      "id": "operating_loss",
      "label": "Operating loss",
      "value": 66,
      "valueText": "($66M)",
      "type": "cost",
      "col": 3,
      "order": 0,
      "notes": [
        "(7%) margin",
        "(9pp) Y/Y"
      ],
      "labelColor": "#941100"
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 575,
      "valueText": "($575M)",
      "type": "cost",
      "col": 4,
      "order": 0,
      "notes": [],
      "labelColor": "#941100"
    },
    {
      "id": "marketing",
      "label": "Marketing",
      "value": 247,
      "valueText": "($247M)",
      "type": "cost",
      "col": 5,
      "order": 0,
      "notes": [
        "28% of revenue",
        "(11pp) Y/Y"
      ],
      "labelColor": "#941100"
    },
    {
      "id": "general_admin",
      "label": "General & admin",
      "value": 151,
      "valueText": "($151M)",
      "type": "cost",
      "col": 5,
      "order": 1,
      "notes": [
        "17% of revenue",
        "+4pp Y/Y"
      ],
      "labelColor": "#941100"
    },
    {
      "id": "operations_support",
      "label": "Operations & support",
      "value": 107,
      "valueText": "($107M)",
      "type": "cost",
      "col": 5,
      "order": 2,
      "notes": [
        "12% of revenue",
        "(1pp) Y/Y"
      ],
      "labelColor": "#941100"
    },
    {
      "id": "tech_development",
      "label": "Tech & Development",
      "value": 69,
      "valueText": "($69M)",
      "type": "cost",
      "col": 5,
      "order": 3,
      "notes": [
        "8% of revenue",
        "+1pp Y/Y"
      ],
      "labelColor": "#941100"
    }
  ],
  "links": [
    {
      "source": "united_states",
      "target": "revenue",
      "value": 657,
      "sourceWidth": 306,
      "targetWidth": 306,
      "y0": 676.0,
      "y1": 780.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#dbc3a9"
    },
    {
      "source": "rest_of_world",
      "target": "revenue",
      "value": 233,
      "sourceWidth": 110,
      "targetWidth": 110,
      "y0": 1085.0,
      "y1": 988.0,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#dbc3a9"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 509,
      "sourceWidth": 238,
      "targetWidth": 238,
      "y0": 746.0,
      "y1": 635.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 381,
      "sourceWidth": 178,
      "targetWidth": 178,
      "y0": 954.0,
      "y1": 1049.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 509,
      "sourceWidth": 238,
      "targetWidth": 238,
      "y0": 635.0,
      "y1": 714.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_loss",
      "target": "operating_expenses",
      "value": 66,
      "sourceWidth": 33,
      "targetWidth": 31,
      "y0": 940.5,
      "y1": 848.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "marketing",
      "value": 247,
      "sourceWidth": 116,
      "targetWidth": 116,
      "y0": 653.0,
      "y1": 413.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "general_admin",
      "value": 151,
      "sourceWidth": 71,
      "targetWidth": 72,
      "y0": 746.5,
      "y1": 679.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "operations_support",
      "value": 107,
      "sourceWidth": 50,
      "targetWidth": 51,
      "y0": 807.0,
      "y1": 910.5,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "tech_development",
      "value": 69,
      "sourceWidth": 32,
      "targetWidth": 34,
      "y0": 848.0,
      "y1": 1112.0,
      "sourceOrder": 3,
      "targetOrder": 0,
      "linkTint": "#de7878"
    }
  ],
  "layout": {
    "nodes": {
      "united_states": {
        "x": 353,
        "y": 523,
        "width": 73,
        "height": 306
      },
      "rest_of_world": {
        "x": 353,
        "y": 1030,
        "width": 73,
        "height": 110
      },
      "revenue": {
        "x": 820,
        "y": 627,
        "width": 73,
        "height": 416
      },
      "gross_profit": {
        "x": 1287,
        "y": 516,
        "width": 73,
        "height": 238
      },
      "cost_of_revenue": {
        "x": 1287,
        "y": 960,
        "width": 73,
        "height": 178
      },
      "operating_loss": {
        "x": 1495,
        "y": 924,
        "width": 73,
        "height": 33
      },
      "operating_expenses": {
        "x": 1754,
        "y": 595,
        "width": 73,
        "height": 269
      },
      "marketing": {
        "x": 2221,
        "y": 355,
        "width": 73,
        "height": 116
      },
      "general_admin": {
        "x": 2221,
        "y": 643,
        "width": 73,
        "height": 72
      },
      "operations_support": {
        "x": 2221,
        "y": 885,
        "width": 73,
        "height": 51
      },
      "tech_development": {
        "x": 2221,
        "y": 1095,
        "width": 73,
        "height": 34
      }
    },
    "labels": {
      "united_states": {
        "blocks": [
          {
            "x": 388,
            "top": 424,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 40,
                "weight": 400,
                "color": "#000000"
              },
              {
                "text": "+21% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "lineGap": 8
          },
          {
            "x": 185,
            "top": 558,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "United",
                "size": 38,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "States",
                "size": 38,
                "weight": 800,
                "color": "#000000"
              }
            ],
            "semanticRole": "top-aligned-side-label"
          }
        ]
      },
      "rest_of_world": {
        "blocks": [
          {
            "x": 388,
            "top": 932,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 40,
                "weight": 400,
                "color": "#000000"
              },
              {
                "text": "+321% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "lineGap": 8
          },
          {
            "x": 185,
            "top": 1036,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Rest of",
                "size": 38,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "World",
                "size": 38,
                "weight": 800,
                "color": "#000000"
              }
            ],
            "semanticRole": "top-aligned-side-label"
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 853,
            "top": 477,
            "anchor": "middle",
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800,
                "color": "#000000"
              },
              {
                "text": "$value",
                "size": 40,
                "weight": 400,
                "color": "#000000"
              },
              {
                "text": "+49% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "lineGap": 8
          }
        ]
      },
      "gross_profit": {
        "blocks": [
          {
            "x": 1323,
            "top": 327,
            "anchor": "middle",
            "lines": [
              {
                "text": "Gross profit",
                "size": 40,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 40,
                "weight": 400,
                "color": "#008f51"
              },
              {
                "text": "57% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(17pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "lineGap": 8
          }
        ]
      },
      "cost_of_revenue": {
        "blocks": [
          {
            "x": 1324,
            "top": 1150,
            "anchor": "middle",
            "lines": [
              {
                "text": "Cost of",
                "size": 36,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "revenue",
                "size": 36,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 36,
                "weight": 400,
                "color": "#941100"
              }
            ],
            "lineGap": 8
          }
        ]
      },
      "operating_loss": {
        "blocks": [
          {
            "x": 1533,
            "top": 967,
            "anchor": "middle",
            "lines": [
              {
                "text": "Operating",
                "size": 40,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "loss",
                "size": 40,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 40,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "(7%) margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(9pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "lineGap": 8
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1790,
            "top": 430,
            "anchor": "middle",
            "lines": [
              {
                "text": "Operating",
                "size": 40,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "expenses",
                "size": 40,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 40,
                "weight": 400,
                "color": "#941100"
              }
            ],
            "lineGap": 8
          }
        ]
      },
      "marketing": {
        "blocks": [
          {
            "x": 2472,
            "top": 352,
            "anchor": "middle",
            "lines": [
              {
                "text": "Marketing",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 32,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "28% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(11pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "lineGap": 8
          }
        ]
      },
      "general_admin": {
        "blocks": [
          {
            "x": 2472,
            "top": 633,
            "anchor": "middle",
            "lines": [
              {
                "text": "General & admin",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 32,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "17% of revenue",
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
            ],
            "lineGap": 8
          }
        ]
      },
      "operations_support": {
        "blocks": [
          {
            "x": 2472,
            "top": 858,
            "anchor": "middle",
            "lines": [
              {
                "text": "Operations & support",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 32,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "12% of revenue",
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
            ],
            "lineGap": 8
          }
        ]
      },
      "tech_development": {
        "blocks": [
          {
            "x": 2472,
            "top": 1074,
            "anchor": "middle",
            "lines": [
              {
                "text": "Tech & Development",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 32,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "8% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+1pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "lineGap": 8
          }
        ]
      }
    }
  },
  "annotationsSvg": "\n    <defs><linearGradient id=\"hims-q3-hers-tile\" x1=\"0%\" y1=\"100%\" x2=\"100%\" y2=\"0%\">\n      <stop offset=\"0%\" stop-color=\"#63a9a5\"/><stop offset=\"100%\" stop-color=\"#a0e8c9\"/>\n    </linearGradient></defs>\n    <g data-typography-role=\"brand\">\n      <rect x=\"43\" y=\"684\" width=\"137\" height=\"136\" rx=\"30\" fill=\"#fff\"/>\n      <text x=\"111.5\" y=\"765\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"42\" font-weight=\"700\" letter-spacing=\"-3\" fill=\"#c67552\">hims</text>\n    </g>\n    <g data-typography-role=\"brand\">\n      <rect x=\"190\" y=\"685\" width=\"136\" height=\"135\" rx=\"29\" fill=\"url(#hims-q3-hers-tile)\"/>\n      <text x=\"258\" y=\"765\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"42\" font-weight=\"700\" letter-spacing=\"-3\" fill=\"#fff\">hers</text>\n    </g>\n\n    <g>\n      <rect x=\"71\" y=\"1200\" width=\"244\" height=\"151\" rx=\"29\" fill=\"#cd9357\"/>\n      <text x=\"193.0\" y=\"1252\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"800\" fill=\"#fff\">Subscribers</text>\n      <text x=\"193.0\" y=\"1291\" text-anchor=\"middle\" font-size=\"27\" fill=\"#fff\" data-operating-metric=\"subscribers\">2.8M</text>\n      <text x=\"193.0\" y=\"1325\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">+13% Y/Y</text>\n    </g>\n\n    <g>\n      <rect x=\"324\" y=\"1200\" width=\"381\" height=\"151\" rx=\"29\" fill=\"#c59661\"/>\n      <text x=\"514.5\" y=\"1252\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"800\" fill=\"#fff\">Monthly Rev. per Sub</text>\n      <text x=\"514.5\" y=\"1291\" text-anchor=\"middle\" font-size=\"27\" fill=\"#fff\" data-operating-metric=\"monthly_revenue_per_subscriber\">$105</text>\n      <text x=\"514.5\" y=\"1325\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">+30% Y/Y</text>\n    </g>",
  "operatingMetrics": [
    {
      "id": "subscribers",
      "value": "2800000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "2.8M"
    },
    {
      "id": "monthly_revenue_per_subscriber",
      "value": "0.105",
      "unit": "K",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$105"
    }
  ],
  "i18n": {
    "preservedAnnotationText": [
      "hims",
      "hers"
    ],
    "zh": {
      "name": "Hims & Hers · 2026 财年第三季度",
      "meta": {
        "title": "Hims & Hers 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月 30 日",
        "titleSize": 108,
        "titleTextLength": 1840
      },
      "nodes": {
        "united_states": {
          "label": "美国",
          "notes": [
            "同比 +21%"
          ]
        },
        "rest_of_world": {
          "label": "世界其他地区",
          "notes": [
            "同比 +321%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +49%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "毛利率 57%",
            "同比 (17 个百分点)"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本",
          "notes": []
        },
        "operating_loss": {
          "label": "营业亏损",
          "notes": [
            "利润率 (7%)",
            "同比 (9 个百分点)"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "marketing": {
          "label": "营销费用",
          "notes": [
            "占收入 28%",
            "同比 (11 个百分点)"
          ]
        },
        "general_admin": {
          "label": "一般及行政费用",
          "notes": [
            "占收入 17%",
            "同比 +4 个百分点"
          ]
        },
        "operations_support": {
          "label": "运营与支持",
          "notes": [
            "占收入 12%",
            "同比 (1 个百分点)"
          ]
        },
        "tech_development": {
          "label": "技术与开发",
          "notes": [
            "占收入 8%",
            "同比 +1 个百分点"
          ]
        }
      },
      "layout": {
        "labels": {
          "united_states": {
            "blocks": [
              {
                "x": 388,
                "top": 424,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400,
                    "color": "#000000"
                  },
                  {
                    "text": "同比 +21%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "lineGap": 8
              },
              {
                "x": 185,
                "top": 558,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "美国",
                    "size": 38,
                    "weight": 800,
                    "color": "#000000"
                  }
                ],
                "semanticRole": "top-aligned-side-label"
              }
            ]
          },
          "rest_of_world": {
            "blocks": [
              {
                "x": 388,
                "top": 932,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400,
                    "color": "#000000"
                  },
                  {
                    "text": "同比 +321%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "lineGap": 8
              },
              {
                "x": 185,
                "top": 1036,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "世界其他",
                    "size": 38,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "地区",
                    "size": 38,
                    "weight": 800,
                    "color": "#000000"
                  }
                ],
                "semanticRole": "top-aligned-side-label"
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 853,
                "top": 477,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#000000"
                  },
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400,
                    "color": "#000000"
                  },
                  {
                    "text": "同比 +49%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "lineGap": 8
              }
            ]
          },
          "gross_profit": {
            "blocks": [
              {
                "x": 1323,
                "top": 327,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 40,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400,
                    "color": "#008f51"
                  },
                  {
                    "text": "毛利率 57%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (17 个百分点)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "lineGap": 8
              }
            ]
          },
          "cost_of_revenue": {
            "blocks": [
              {
                "x": 1324,
                "top": 1150,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "收入",
                    "size": 36,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "成本",
                    "size": 36,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 36,
                    "weight": 400,
                    "color": "#941100"
                  }
                ],
                "lineGap": 8
              }
            ]
          },
          "operating_loss": {
            "blocks": [
              {
                "x": 1533,
                "top": 967,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "营业",
                    "size": 40,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "亏损",
                    "size": 40,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "利润率 (7%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (9 个百分点)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "lineGap": 8
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "x": 1790,
                "top": 430,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "营业",
                    "size": 40,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "费用",
                    "size": 40,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400,
                    "color": "#941100"
                  }
                ],
                "lineGap": 8
              }
            ]
          },
          "marketing": {
            "blocks": [
              {
                "x": 2472,
                "top": 352,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "营销费用",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 28%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (11 个百分点)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "lineGap": 8
              }
            ]
          },
          "general_admin": {
            "blocks": [
              {
                "x": 2472,
                "top": 633,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "一般及行政费用",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 17%",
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
                ],
                "lineGap": 8
              }
            ]
          },
          "operations_support": {
            "blocks": [
              {
                "x": 2472,
                "top": 858,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "运营与支持",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 12%",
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
                ],
                "lineGap": 8
              }
            ]
          },
          "tech_development": {
            "blocks": [
              {
                "x": 2472,
                "top": 1074,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "技术与开发",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 8%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +1 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "lineGap": 8
              }
            ]
          }
        }
      },
      "annotationsSvg": "\n    <defs><linearGradient id=\"hims-q3-hers-tile\" x1=\"0%\" y1=\"100%\" x2=\"100%\" y2=\"0%\">\n      <stop offset=\"0%\" stop-color=\"#63a9a5\"/><stop offset=\"100%\" stop-color=\"#a0e8c9\"/>\n    </linearGradient></defs>\n    <g data-typography-role=\"brand\">\n      <rect x=\"43\" y=\"684\" width=\"137\" height=\"136\" rx=\"30\" fill=\"#fff\"/>\n      <text x=\"111.5\" y=\"765\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"42\" font-weight=\"700\" letter-spacing=\"-3\" fill=\"#c67552\">hims</text>\n    </g>\n    <g data-typography-role=\"brand\">\n      <rect x=\"190\" y=\"685\" width=\"136\" height=\"135\" rx=\"29\" fill=\"url(#hims-q3-hers-tile)\"/>\n      <text x=\"258\" y=\"765\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"42\" font-weight=\"700\" letter-spacing=\"-3\" fill=\"#fff\">hers</text>\n    </g>\n\n    <g>\n      <rect x=\"71\" y=\"1200\" width=\"244\" height=\"151\" rx=\"29\" fill=\"#cd9357\"/>\n      <text x=\"193.0\" y=\"1252\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"800\" fill=\"#fff\">订阅用户</text>\n      <text x=\"193.0\" y=\"1291\" text-anchor=\"middle\" font-size=\"27\" fill=\"#fff\" data-operating-metric=\"subscribers\">2.8M</text>\n      <text x=\"193.0\" y=\"1325\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">同比 +13%</text>\n    </g>\n\n    <g>\n      <rect x=\"324\" y=\"1200\" width=\"381\" height=\"151\" rx=\"29\" fill=\"#c59661\"/>\n      <text x=\"514.5\" y=\"1252\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"800\" fill=\"#fff\">每位订阅用户月收入</text>\n      <text x=\"514.5\" y=\"1291\" text-anchor=\"middle\" font-size=\"27\" fill=\"#fff\" data-operating-metric=\"monthly_revenue_per_subscriber\">$105</text>\n      <text x=\"514.5\" y=\"1325\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">同比 +30%</text>\n    </g>"
    }
  }
};
  window.DATASETS.push(d);
}
