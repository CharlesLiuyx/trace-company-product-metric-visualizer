(() => {
  const d = {
  "key": "alibaba-q2-fy27",
  "name": "Alibaba · Q2 FY27",
  "company": "Alibaba",
  "meta": {
    "company": "Alibaba",
    "title": "Alibaba Q2 FY27 Income Statement",
    "period": "Q2 FY27",
    "periodNote": "Ending Sept. 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/alibaba-q2-fy27.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 199.22,
    "titleSize": 126.3,
    "titleWeight": 800,
    "titleTextLength": 2197.92,
    "periodX": 2468.75,
    "periodY": 302.08,
    "periodNoteY": 343.75
  },
  "render": {
    "background": "#f2f2f2",
    "titleColor": "#174f72",
    "subtitleColor": "#606060",
    "noteColor": "#777777",
    "nodeWidth": 68,
    "nodeRadius": 0,
    "palette": {
      "source": {
        "node": "#ff5a00",
        "label": "#ff5a00"
      },
      "hub": {
        "node": "#ff5a00",
        "label": "#ff5a00"
      },
      "profit": {
        "node": "#2ca02c",
        "label": "#008f51"
      },
      "cost": {
        "node": "#cc0000",
        "label": "#a21700"
      }
    },
    "linkOpacity": 1,
    "allowRasterAnnotations": true,
    "interfaceAudit": {
      "mode": "error"
    }
  },
  "nodes": [
    {
      "id": "china_ecommerce",
      "label": "China E-commerce",
      "value": 14.7,
      "notes": [
        "(5%) Y/Y"
      ],
      "valueText": "$14.7B",
      "type": "source",
      "col": 0
    },
    {
      "id": "china_quick_commerce",
      "label": "China Quick Commerce",
      "value": 8.7,
      "notes": [
        "+22% Y/Y"
      ],
      "valueText": "$8.7B",
      "type": "source",
      "col": 0
    },
    {
      "id": "international_commerce",
      "label": "International Commerce",
      "value": 6.0,
      "notes": [
        "+22% Y/Y"
      ],
      "valueText": "$6.0B",
      "type": "source",
      "col": 0
    },
    {
      "id": "cloud",
      "label": "Cloud",
      "value": 9.1,
      "notes": [
        "+53% Y/Y",
        "14% adjusted margin"
      ],
      "valueText": "$9.1B",
      "type": "source",
      "col": 0
    },
    {
      "id": "ai_apps_others",
      "label": "AI Apps & Others",
      "value": 4.9,
      "notes": [
        "+0% Y/Y",
        "(53%) adjusted margin"
      ],
      "valueText": "$4.9B",
      "type": "source",
      "col": 0
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 40.5,
      "notes": [
        "+10% Y/Y"
      ],
      "valueText": "$40.5B",
      "type": "hub",
      "col": 2
    },
    {
      "id": "intersegment_eliminations",
      "label": "Inter-segment Eliminations",
      "value": -2.9,
      "valueText": "($2.9B)",
      "type": "cost",
      "col": 2
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 15.4,
      "notes": [
        "38% margin",
        "(1pp) Y/Y"
      ],
      "valueText": "$15.4B",
      "type": "profit",
      "col": 3
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "value": 25.1,
      "valueText": "($25.1B)",
      "type": "cost",
      "col": 3
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 4.3,
      "notes": [
        "11% margin",
        "+9pp Y/Y"
      ],
      "valueText": "$4.3B",
      "type": "profit",
      "col": 4
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 11.1,
      "valueText": "($11.1B)",
      "type": "cost",
      "col": 4
    },
    {
      "id": "other_income",
      "label": "Investments & other",
      "value": 5.3,
      "valueText": "$5.3B",
      "type": "profit",
      "col": 5
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 9.6,
      "valueText": "$9.6B",
      "type": "profit",
      "col": 6
    },
    {
      "id": "sm",
      "label": "Sales & marketing",
      "value": 6.2,
      "notes": [
        "15% of revenue"
      ],
      "valueText": "($6.2B)",
      "type": "cost",
      "col": 6
    },
    {
      "id": "product_development",
      "label": "Product development",
      "value": 3.4,
      "notes": [
        "8% of revenue"
      ],
      "valueText": "($3.4B)",
      "type": "cost",
      "col": 6
    },
    {
      "id": "ga",
      "label": "General & Administrative",
      "value": 1.5,
      "notes": [
        "4% of revenue"
      ],
      "valueText": "($1.5B)",
      "type": "cost",
      "col": 6
    },
    {
      "id": "amortization_impairment",
      "label": "Amortization & impairment",
      "value": 0.1,
      "notes": [
        "0% of revenue"
      ],
      "valueText": "($0.1B)",
      "type": "cost",
      "col": 6
    },
    {
      "id": "gross_revenue",
      "label": "",
      "value": 43.4,
      "type": "source",
      "col": 1
    }
  ],
  "links": [
    {
      "source": "china_ecommerce",
      "target": "gross_revenue",
      "value": 14.7,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 114,
      "targetWidth": 114,
      "linkTint": "#f7ae85"
    },
    {
      "source": "china_quick_commerce",
      "target": "gross_revenue",
      "value": 8.7,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 68,
      "targetWidth": 67,
      "linkTint": "#f7ae85"
    },
    {
      "source": "international_commerce",
      "target": "gross_revenue",
      "value": 6.0,
      "sourceOrder": 0,
      "targetOrder": 2,
      "sourceWidth": 47,
      "targetWidth": 47,
      "linkTint": "#f7ae85"
    },
    {
      "source": "cloud",
      "target": "gross_revenue",
      "value": 9.1,
      "sourceOrder": 0,
      "targetOrder": 3,
      "sourceWidth": 71,
      "targetWidth": 71,
      "linkTint": "#f7ae85"
    },
    {
      "source": "ai_apps_others",
      "target": "gross_revenue",
      "value": 4.9,
      "sourceOrder": 0,
      "targetOrder": 4,
      "sourceWidth": 38,
      "targetWidth": 38,
      "linkTint": "#f7ae85"
    },
    {
      "source": "gross_revenue",
      "target": "revenue",
      "value": 40.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 315,
      "targetWidth": 315,
      "linkTint": "#f7ae85"
    },
    {
      "source": "gross_revenue",
      "target": "intersegment_eliminations",
      "value": 2.9,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 22,
      "targetWidth": 22,
      "linkTint": "#e08585"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 15.4,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 120,
      "targetWidth": 120,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 25.1,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 195,
      "targetWidth": 196,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 4.3,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 34,
      "targetWidth": 35,
      "linkTint": "#99cd99"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 11.1,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 86,
      "targetWidth": 88,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 4.3,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 35,
      "targetWidth": 34,
      "linkTint": "#99cd99"
    },
    {
      "source": "other_income",
      "target": "net_profit",
      "value": 5.3,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 42,
      "targetWidth": 42,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 6.2,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 49,
      "targetWidth": 48,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "product_development",
      "value": 3.4,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 26,
      "targetWidth": 28,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 1.5,
      "sourceOrder": 2,
      "targetOrder": 0,
      "sourceWidth": 11,
      "targetWidth": 13,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "amortization_impairment",
      "value": 0.1,
      "sourceOrder": 3,
      "targetOrder": 0,
      "sourceWidth": 2,
      "targetWidth": 2,
      "linkTint": "#e08585"
    }
  ],
  "layout": {
    "nodes": {
      "china_ecommerce": {
        "x": 452,
        "y": 397,
        "width": 68,
        "height": 114
      },
      "china_quick_commerce": {
        "x": 452,
        "y": 648,
        "width": 68,
        "height": 68
      },
      "international_commerce": {
        "x": 452,
        "y": 850,
        "width": 68,
        "height": 47
      },
      "cloud": {
        "x": 452,
        "y": 1048,
        "width": 68,
        "height": 71
      },
      "ai_apps_others": {
        "x": 452,
        "y": 1270,
        "width": 68,
        "height": 38
      },
      "gross_revenue": {
        "x": 803,
        "y": 671,
        "width": 68,
        "height": 337
      },
      "revenue": {
        "x": 1154,
        "y": 725,
        "width": 68,
        "height": 315
      },
      "intersegment_eliminations": {
        "x": 1154,
        "y": 1158,
        "width": 68,
        "height": 22
      },
      "gross_profit": {
        "x": 1506,
        "y": 636,
        "width": 68,
        "height": 120
      },
      "cost_of_revenue": {
        "x": 1506,
        "y": 922,
        "width": 68,
        "height": 196
      },
      "operating_profit": {
        "x": 1857,
        "y": 554,
        "width": 68,
        "height": 35
      },
      "operating_expenses": {
        "x": 1857,
        "y": 748,
        "width": 68,
        "height": 88
      },
      "other_income": {
        "x": 2078,
        "y": 586,
        "width": 68,
        "height": 42
      },
      "net_profit": {
        "x": 2207,
        "y": 492,
        "width": 68,
        "height": 76
      },
      "sm": {
        "x": 2207,
        "y": 802,
        "width": 68,
        "height": 48
      },
      "product_development": {
        "x": 2207,
        "y": 985,
        "width": 68,
        "height": 28
      },
      "ga": {
        "x": 2207,
        "y": 1163,
        "width": 68,
        "height": 13
      },
      "amortization_impairment": {
        "x": 2207,
        "y": 1337.5,
        "width": 68,
        "height": 2
      }
    },
    "labels": {
      "gross_revenue": {
        "blocks": []
      },
      "china_ecommerce": {
        "blocks": [
          {
            "x": 486.98,
            "top": 302.08,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 37.76,
                "weight": 400
              },
              {
                "text": "(5%) Y/Y",
                "size": 26.04,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "lineGap": 7.81
          },
          {
            "x": 423.18,
            "top": 406.25,
            "anchor": "end",
            "lines": [
              {
                "text": "China",
                "size": 39.06,
                "weight": 800
              },
              {
                "text": "E-commerce",
                "size": 39.06,
                "weight": 800
              }
            ],
            "lineGap": 9.11
          }
        ]
      },
      "china_quick_commerce": {
        "blocks": [
          {
            "x": 486.98,
            "top": 552.08,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 37.76,
                "weight": 400
              },
              {
                "text": "+22% Y/Y",
                "size": 26.04,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "lineGap": 7.81
          },
          {
            "x": 416.67,
            "top": 634.11,
            "anchor": "end",
            "lines": [
              {
                "text": "China Quick",
                "size": 39.06,
                "weight": 800
              },
              {
                "text": "Commerce",
                "size": 39.06,
                "weight": 800
              }
            ],
            "lineGap": 9.11
          }
        ]
      },
      "international_commerce": {
        "blocks": [
          {
            "x": 486.98,
            "top": 755.21,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 37.76,
                "weight": 400
              },
              {
                "text": "+22% Y/Y",
                "size": 26.04,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "lineGap": 7.81
          },
          {
            "x": 417.97,
            "top": 825.52,
            "anchor": "end",
            "lines": [
              {
                "text": "International",
                "size": 39.06,
                "weight": 800
              },
              {
                "text": "Commerce",
                "size": 39.06,
                "weight": 800
              }
            ],
            "lineGap": 9.11
          }
        ]
      },
      "cloud": {
        "blocks": [
          {
            "x": 486.98,
            "top": 954.43,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 37.76,
                "weight": 400
              },
              {
                "text": "+53% Y/Y",
                "size": 26.04,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "lineGap": 7.81
          },
          {
            "x": 415.36,
            "top": 1041.67,
            "anchor": "end",
            "lines": [
              {
                "text": "Cloud",
                "size": 39.06,
                "weight": 800
              },
              {
                "text": "14% adjusted margin",
                "size": 26.04,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "lineGap": 9.11
          }
        ]
      },
      "ai_apps_others": {
        "blocks": [
          {
            "x": 486.98,
            "top": 1177.08,
            "anchor": "middle",
            "lines": [
              {
                "text": "$value",
                "size": 37.76,
                "weight": 400
              },
              {
                "text": "+0% Y/Y",
                "size": 26.04,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "lineGap": 7.81
          },
          {
            "x": 423.18,
            "top": 1201.82,
            "anchor": "end",
            "lines": [
              {
                "text": "AI Apps",
                "size": 39.06,
                "weight": 800
              },
              {
                "text": "& Others",
                "size": 39.06,
                "weight": 800
              },
              {
                "text": "(53%) adjusted margin",
                "size": 26.04,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "lineGap": 9.11
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 1184.9,
            "top": 576.82,
            "anchor": "middle",
            "lines": [
              {
                "text": "Revenue",
                "size": 39.06,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 37.76,
                "weight": 400
              },
              {
                "text": "+10% Y/Y",
                "size": 26.04,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "lineGap": 7.81
          }
        ]
      },
      "gross_profit": {
        "blocks": [
          {
            "x": 1533.85,
            "top": 446.61,
            "anchor": "middle",
            "lines": [
              {
                "text": "Gross profit",
                "size": 39.06,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 37.76,
                "weight": 400
              },
              {
                "text": "38% margin",
                "size": 26.04,
                "weight": 400,
                "color": "#777777"
              },
              {
                "text": "(1pp) Y/Y",
                "size": 26.04,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "lineGap": 7.81
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1891.93,
            "top": 363.28,
            "anchor": "middle",
            "lines": [
              {
                "text": "Operating profit",
                "size": 39.06,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 37.76,
                "weight": 400
              },
              {
                "text": "11% margin",
                "size": 26.04,
                "weight": 400,
                "color": "#777777"
              },
              {
                "text": "+9pp Y/Y",
                "size": 26.04,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "lineGap": 7.81
          }
        ]
      },
      "cost_of_revenue": {
        "blocks": [
          {
            "x": 1539.06,
            "top": 1134.11,
            "anchor": "middle",
            "lines": [
              {
                "text": "Cost of",
                "size": 31.25,
                "weight": 800
              },
              {
                "text": "revenue",
                "size": 31.25,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31.25,
                "weight": 400
              }
            ],
            "lineGap": 7.81
          }
        ]
      },
      "intersegment_eliminations": {
        "blocks": [
          {
            "x": 1186.2,
            "top": 1195.31,
            "anchor": "middle",
            "lines": [
              {
                "text": "Inter-segment",
                "size": 31.25,
                "weight": 800
              },
              {
                "text": "Eliminations",
                "size": 31.25,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31.25,
                "weight": 400
              }
            ],
            "lineGap": 7.81
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1885.42,
            "top": 846.35,
            "anchor": "middle",
            "lines": [
              {
                "text": "Operating",
                "size": 31.25,
                "weight": 800
              },
              {
                "text": "expenses",
                "size": 31.25,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31.25,
                "weight": 400
              }
            ],
            "lineGap": 7.81
          }
        ]
      },
      "other_income": {
        "blocks": [
          {
            "x": 2111.98,
            "top": 641.93,
            "anchor": "middle",
            "lines": [
              {
                "text": "Investments",
                "size": 31.25,
                "weight": 800
              },
              {
                "text": "& other",
                "size": 31.25,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 31.25,
                "weight": 400
              }
            ],
            "lineGap": 7.81
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2322.92,
            "top": 486.98,
            "anchor": "start",
            "lines": [
              {
                "text": "Net profit",
                "size": 39.06,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 37.76,
                "weight": 400
              }
            ],
            "lineGap": 7.81
          }
        ]
      },
      "sm": {
        "blocks": [
          {
            "x": 2322.92,
            "top": 766.93,
            "anchor": "start",
            "lines": [
              {
                "text": "Sales &",
                "size": 29.95,
                "weight": 800
              },
              {
                "text": "marketing",
                "size": 29.95,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 28.65,
                "weight": 400
              },
              {
                "text": "15% of revenue",
                "size": 26.04,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "lineGap": 3.91
          }
        ]
      },
      "product_development": {
        "blocks": [
          {
            "x": 2322.92,
            "top": 936.2,
            "anchor": "start",
            "lines": [
              {
                "text": "Product",
                "size": 29.95,
                "weight": 800
              },
              {
                "text": "development",
                "size": 29.95,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 28.65,
                "weight": 400
              },
              {
                "text": "8% of revenue",
                "size": 26.04,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "lineGap": 3.91
          }
        ]
      },
      "ga": {
        "blocks": [
          {
            "x": 2322.92,
            "top": 1089.84,
            "anchor": "start",
            "lines": [
              {
                "text": "General &",
                "size": 29.95,
                "weight": 800
              },
              {
                "text": "Administrative",
                "size": 29.95,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 28.65,
                "weight": 400
              },
              {
                "text": "4% of revenue",
                "size": 26.04,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "lineGap": 3.91
          }
        ]
      },
      "amortization_impairment": {
        "blocks": [
          {
            "x": 2322.92,
            "top": 1242.19,
            "anchor": "start",
            "lines": [
              {
                "text": "Amortization",
                "size": 29.95,
                "weight": 800
              },
              {
                "text": "& impairment",
                "size": 29.95,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 28.65,
                "weight": 400
              },
              {
                "text": "0% of revenue",
                "size": 26.04,
                "weight": 400,
                "color": "#777777"
              }
            ],
            "lineGap": 3.91
          }
        ]
      }
    }
  },
  "rasterAnnotations": [
    {
      "key": "company-logo",
      "href": "data/assets/raster-annotations/alibaba/company-logo-alibaba-q2-fy27.png",
      "x": 672,
      "y": 311,
      "width": 680,
      "height": 102
    },
    {
      "key": "china-ecommerce-brands",
      "href": "data/assets/raster-annotations/alibaba/china-ecommerce-brands-alibaba-q2-fy27.png",
      "x": 7,
      "y": 464,
      "width": 137,
      "height": 118
    },
    {
      "key": "china-quick-commerce-brand",
      "href": "data/assets/raster-annotations/alibaba/china-quick-commerce-brand-alibaba-q2-fy27.png",
      "x": 5,
      "y": 594,
      "width": 137,
      "height": 64
    },
    {
      "key": "international-brands",
      "href": "data/assets/raster-annotations/alibaba/international-brands-alibaba-q2-fy27.png",
      "x": 3,
      "y": 798,
      "width": 155,
      "height": 128
    },
    {
      "key": "cloud-logo",
      "href": "data/assets/raster-annotations/alibaba/cloud-logo-alibaba-q2-fy27.png",
      "x": 5,
      "y": 1048,
      "width": 146,
      "height": 30
    },
    {
      "key": "ai-apps-brands",
      "href": "data/assets/raster-annotations/alibaba/ai-apps-brands-alibaba-q2-fy27.png",
      "x": 8,
      "y": 1208,
      "width": 195,
      "height": 90
    },
    {
      "key": "amap-logo",
      "href": "data/assets/raster-annotations/alibaba/amap-logo-alibaba-q2-fy27.png",
      "x": 27,
      "y": 1297,
      "width": 57,
      "height": 49
    }
  ],
  "i18n": {
    "zh": {
      "name": "Alibaba · 2027 财年第二季度",
      "meta": {
        "title": "Alibaba 2027 财年第二季度利润表",
        "period": "2027 财年第二季度",
        "periodNote": "截至 2026 年 9 月",
        "titleTextLength": 1614.58
      },
      "nodes": {
        "china_ecommerce": {
          "label": "中国电子商务",
          "notes": [
            "同比 (5%)"
          ]
        },
        "china_quick_commerce": {
          "label": "中国即时零售",
          "notes": [
            "同比 +22%"
          ]
        },
        "international_commerce": {
          "label": "国际商业",
          "notes": [
            "同比 +22%"
          ]
        },
        "cloud": {
          "label": "云",
          "notes": [
            "同比 +53%",
            "调整后利润率 14%"
          ]
        },
        "ai_apps_others": {
          "label": "AI 应用及其他",
          "notes": [
            "同比 +0%",
            "调整后利润率 (53%)"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +10%"
          ]
        },
        "intersegment_eliminations": {
          "label": "分部间抵销"
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "毛利率 38%",
            "同比 (1 个百分点)"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本"
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 11%",
            "同比 +9 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用"
        },
        "other_income": {
          "label": "投资及其他"
        },
        "net_profit": {
          "label": "净利润"
        },
        "sm": {
          "label": "销售与市场",
          "notes": [
            "占收入 15%"
          ]
        },
        "product_development": {
          "label": "产品开发",
          "notes": [
            "占收入 8%"
          ]
        },
        "ga": {
          "label": "一般及行政",
          "notes": [
            "占收入 4%"
          ]
        },
        "amortization_impairment": {
          "label": "摊销与减值",
          "notes": [
            "占收入 0%"
          ]
        }
      },
      "layout": {
        "labels": {
          "gross_revenue": {
            "blocks": []
          },
          "china_ecommerce": {
            "blocks": [
              {
                "x": 486.98,
                "top": 302.08,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 37.76,
                    "weight": 400
                  },
                  {
                    "text": "同比 (5%)",
                    "size": 26.04,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "lineGap": 7.81
              },
              {
                "x": 423.18,
                "top": 406.25,
                "anchor": "end",
                "lines": [
                  {
                    "text": "中国",
                    "size": 39.06,
                    "weight": 800
                  },
                  {
                    "text": "电子商务",
                    "size": 39.06,
                    "weight": 800
                  }
                ],
                "lineGap": 9.11
              }
            ]
          },
          "china_quick_commerce": {
            "blocks": [
              {
                "x": 486.98,
                "top": 552.08,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 37.76,
                    "weight": 400
                  },
                  {
                    "text": "同比 +22%",
                    "size": 26.04,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "lineGap": 7.81
              },
              {
                "x": 416.67,
                "top": 634.11,
                "anchor": "end",
                "lines": [
                  {
                    "text": "中国",
                    "size": 39.06,
                    "weight": 800
                  },
                  {
                    "text": "即时零售",
                    "size": 39.06,
                    "weight": 800
                  }
                ],
                "lineGap": 9.11
              }
            ]
          },
          "international_commerce": {
            "blocks": [
              {
                "x": 486.98,
                "top": 755.21,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 37.76,
                    "weight": 400
                  },
                  {
                    "text": "同比 +22%",
                    "size": 26.04,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "lineGap": 7.81
              },
              {
                "x": 417.97,
                "top": 850.26,
                "anchor": "end",
                "lines": [
                  {
                    "text": "国际商业",
                    "size": 39.06,
                    "weight": 800
                  }
                ],
                "lineGap": 9.11
              }
            ]
          },
          "cloud": {
            "blocks": [
              {
                "x": 486.98,
                "top": 954.43,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 37.76,
                    "weight": 400
                  },
                  {
                    "text": "同比 +53%",
                    "size": 26.04,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "lineGap": 7.81
              },
              {
                "x": 415.36,
                "top": 1041.67,
                "anchor": "end",
                "lines": [
                  {
                    "text": "云",
                    "size": 39.06,
                    "weight": 800
                  },
                  {
                    "text": "调整后利润率 14%",
                    "size": 26.04,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "lineGap": 9.11
              }
            ]
          },
          "ai_apps_others": {
            "blocks": [
              {
                "x": 486.98,
                "top": 1177.08,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "$value",
                    "size": 37.76,
                    "weight": 400
                  },
                  {
                    "text": "同比 +0%",
                    "size": 26.04,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "lineGap": 7.81
              },
              {
                "x": 423.18,
                "top": 1201.82,
                "anchor": "end",
                "lines": [
                  {
                    "text": "AI 应用",
                    "size": 39.06,
                    "weight": 800
                  },
                  {
                    "text": "及其他",
                    "size": 39.06,
                    "weight": 800
                  },
                  {
                    "text": "调整后利润率 (53%)",
                    "size": 26.04,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "lineGap": 9.11
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 1184.9,
                "top": 576.82,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "收入",
                    "size": 39.06,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 37.76,
                    "weight": 400
                  },
                  {
                    "text": "同比 +10%",
                    "size": 26.04,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "lineGap": 7.81
              }
            ]
          },
          "gross_profit": {
            "blocks": [
              {
                "x": 1533.85,
                "top": 446.61,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 39.06,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 37.76,
                    "weight": 400
                  },
                  {
                    "text": "毛利率 38%",
                    "size": 26.04,
                    "weight": 400,
                    "color": "#777777"
                  },
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 26.04,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "lineGap": 7.81
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1891.93,
                "top": 363.28,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 39.06,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 37.76,
                    "weight": 400
                  },
                  {
                    "text": "利润率 11%",
                    "size": 26.04,
                    "weight": 400,
                    "color": "#777777"
                  },
                  {
                    "text": "同比 +9 个百分点",
                    "size": 26.04,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "lineGap": 7.81
              }
            ]
          },
          "cost_of_revenue": {
            "blocks": [
              {
                "x": 1539.06,
                "top": 1134.11,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "收入",
                    "size": 31.25,
                    "weight": 800
                  },
                  {
                    "text": "成本",
                    "size": 31.25,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31.25,
                    "weight": 400
                  }
                ],
                "lineGap": 7.81
              }
            ]
          },
          "intersegment_eliminations": {
            "blocks": [
              {
                "x": 1186.2,
                "top": 1195.31,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "分部间抵销",
                    "size": 31.25,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31.25,
                    "weight": 400
                  }
                ],
                "lineGap": 7.81
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "x": 1885.42,
                "top": 846.35,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "营业费用",
                    "size": 31.25,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31.25,
                    "weight": 400
                  }
                ],
                "lineGap": 7.81
              }
            ]
          },
          "other_income": {
            "blocks": [
              {
                "x": 2111.98,
                "top": 641.93,
                "anchor": "middle",
                "lines": [
                  {
                    "text": "投资及其他",
                    "size": 31.25,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 31.25,
                    "weight": 400
                  }
                ],
                "lineGap": 7.81
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2322.92,
                "top": 486.98,
                "anchor": "start",
                "lines": [
                  {
                    "text": "净利润",
                    "size": 39.06,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 37.76,
                    "weight": 400
                  }
                ],
                "lineGap": 7.81
              }
            ]
          },
          "sm": {
            "blocks": [
              {
                "x": 2322.92,
                "top": 777.34,
                "anchor": "start",
                "lines": [
                  {
                    "text": "销售与",
                    "size": 29.95,
                    "weight": 800
                  },
                  {
                    "text": "市场",
                    "size": 29.95,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 28.65,
                    "weight": 400
                  },
                  {
                    "text": "占收入 15%",
                    "size": 26.04,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "lineGap": 3.91
              }
            ]
          },
          "product_development": {
            "blocks": [
              {
                "x": 2322.92,
                "top": 946.61,
                "anchor": "start",
                "lines": [
                  {
                    "text": "产品",
                    "size": 29.95,
                    "weight": 800
                  },
                  {
                    "text": "开发",
                    "size": 29.95,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 28.65,
                    "weight": 400
                  },
                  {
                    "text": "占收入 8%",
                    "size": 26.04,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "lineGap": 3.91
              }
            ]
          },
          "ga": {
            "blocks": [
              {
                "x": 2322.92,
                "top": 1100.26,
                "anchor": "start",
                "lines": [
                  {
                    "text": "一般及",
                    "size": 29.95,
                    "weight": 800
                  },
                  {
                    "text": "行政",
                    "size": 29.95,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 28.65,
                    "weight": 400
                  },
                  {
                    "text": "占收入 4%",
                    "size": 26.04,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "lineGap": 3.91
              }
            ]
          },
          "amortization_impairment": {
            "blocks": [
              {
                "x": 2322.92,
                "top": 1252.6,
                "anchor": "start",
                "lines": [
                  {
                    "text": "摊销与",
                    "size": 29.95,
                    "weight": 800
                  },
                  {
                    "text": "减值",
                    "size": 29.95,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 28.65,
                    "weight": 400
                  },
                  {
                    "text": "占收入 0%",
                    "size": 26.04,
                    "weight": 400,
                    "color": "#777777"
                  }
                ],
                "lineGap": 3.91
              }
            ]
          }
        }
      }
    }
  }
};
  (window.DATASETS ||= []).push(d);
})();
