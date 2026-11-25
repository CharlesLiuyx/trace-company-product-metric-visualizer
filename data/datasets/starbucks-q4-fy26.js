(function () {
  const icons = window.SANKEY_BUSINESS_ICONS || {};
  const annotation = (copy) => `
    <g font-family="Noto Sans,Arial,sans-serif" transform="scale(1.3020833333)">
      <g transform="translate(79 314) scale(0.90)" data-typography-role="brand">${icons.starbucksBeverage || ''}</g>
      <g transform="translate(84 573) scale(1.01)" data-typography-role="brand">${icons.starbucksFoodMuffin || ''}</g>
      <g transform="translate(109 750) scale(0.69)" data-typography-role="brand">${icons.starbucksPackagedBeverages || ''}</g>
      <g fill="#f2f2f2" text-anchor="middle">
        <rect x="21" y="927" width="292" height="115" rx="23" fill="#00643b"/>
        <text x="167" y="968" font-size="21" font-weight="800">${copy.count}</text>
        <text x="167" y="998" font-size="21" data-operating-metric="coffeehouse_count">18,176</text>
        <text x="167" y="1023" font-size="17">${copy.countYoy}</text>
        <rect x="316" y="927" width="338" height="115" rx="23" fill="#00643b"/>
        <text x="${copy.salesX}" y="970" text-anchor="start" font-size="20"><tspan font-weight="800">${copy.sales}</tspan> (</text>
        <text x="${copy.rateX}" y="970" text-anchor="start" font-size="20" data-operating-metric="same_store_sales">+8%</text>
        <text x="${copy.yoyX}" y="970" text-anchor="start" font-size="20">${copy.salesYoy}</text>
        <text x="485" y="996" font-size="17">${copy.ticket}</text>
        <text x="485" y="1019" font-size="17">${copy.transactions}</text>
      </g>
    </g>`;
  const d = {
  "key": "starbucks-q4-fy26",
  "name": "Starbucks - Q4 FY26",
  "company": "Starbucks",
  "meta": {
    "company": "Starbucks",
    "title": "Starbucks Q4 FY26 Income Statement",
    "period": "Q4 FY26",
    "periodNote": "Ending Sep. 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/starbucks-q4-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334,
    "titleY": 198,
    "titleSize": 125,
    "titleWeight": 800,
    "titleTextLength": 2350,
    "periodX": 207,
    "periodY": 267,
    "periodNoteY": 311,
    "logoX": 776,
    "logoY": 242,
    "logoWidth": 230,
    "logoHeight": 230,
    "logoViewBox": "0 0 240 240"
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "titleColor": "#155077",
    "subtitleColor": "#666666",
    "noteColor": "#666666",
    "palette": {
      "source": {
        "node": "#00704a",
        "label": "#00643b"
      },
      "hub": {
        "node": "#00704a",
        "label": "#00643b"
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
      "source": "#85b7a6",
      "hub": null,
      "profit": "#99cd99",
      "cost": "#e08585"
    },
    "linkOpacity": 1,
    "type": {
      "name": 39,
      "value": 38,
      "note": 27,
      "lineGap": 7
    },
    "interfaceAudit": {
      "mode": "error"
    }
  },
  "nodes": [
    {
      "id": "beverage",
      "type": "source",
      "label": "Beverage",
      "value": 6.6,
      "notes": [
        "(6%) Y/Y"
      ]
    },
    {
      "id": "food",
      "type": "source",
      "label": "Food",
      "value": 2.2,
      "notes": [
        "(0%) Y/Y"
      ]
    },
    {
      "id": "other_revenue",
      "type": "source",
      "label": "Other",
      "value": 0.4,
      "notes": [
        "(4%) Y/Y",
        "Packaged beverages, royalty and",
        "licensing revenue, ingredients"
      ]
    },
    {
      "id": "revenue",
      "type": "hub",
      "label": "Revenue",
      "value": 9.1412,
      "notes": [
        "(4%) Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "type": "profit",
      "label": "Gross profit",
      "value": 2.1852,
      "notes": [
        "24% margin",
        "+1pp Y/Y"
      ]
    },
    {
      "id": "store_opex",
      "type": "cost",
      "label": "Store opex",
      "value": 4.0315
    },
    {
      "id": "product_distribution",
      "type": "cost",
      "label": [
        "Product &",
        "distribution"
      ],
      "value": 2.9245
    },
    {
      "id": "other_income",
      "type": "profit",
      "label": "Other",
      "value": 0.1049
    },
    {
      "id": "operating_profit",
      "type": "profit",
      "label": "Operating profit",
      "value": 0.9918,
      "notes": [
        "11% margin",
        "+8pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "type": "cost",
      "label": [
        "Operating",
        "expenses"
      ],
      "value": 1.2983
    },
    {
      "id": "net_profit",
      "type": "profit",
      "label": "Net profit",
      "value": 0.6772,
      "notes": [
        "7% margin",
        "+6pp Y/Y"
      ]
    },
    {
      "id": "tax",
      "type": "cost",
      "label": "Tax",
      "value": 0.2517
    },
    {
      "id": "other_expense",
      "type": "cost",
      "label": "Other",
      "value": 0.0629
    },
    {
      "id": "ga",
      "type": "cost",
      "label": [
        "General &",
        "administrative"
      ],
      "value": 0.5173
    },
    {
      "id": "depreciation_amortization",
      "type": "cost",
      "label": [
        "Depreciation &",
        "amortization"
      ],
      "value": 0.3574
    },
    {
      "id": "restructuring",
      "type": "cost",
      "label": "Restructuring",
      "value": 0.2728
    },
    {
      "id": "other_opex",
      "type": "cost",
      "label": "Other opex",
      "value": 0.1508
    }
  ],
  "links": [
    {
      "source": "beverage",
      "target": "revenue",
      "value": 6.6,
      "sourceWidth": 291,
      "targetWidth": 289,
      "y0": 605.5,
      "y1": 768.5,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "food",
      "target": "revenue",
      "value": 2.2,
      "sourceWidth": 96,
      "targetWidth": 97,
      "y0": 926.0,
      "y1": 961.5,
      "sourceOrder": 0,
      "targetOrder": 1
    },
    {
      "source": "other_revenue",
      "target": "revenue",
      "value": 0.4,
      "sourceWidth": 16,
      "targetWidth": 16,
      "y0": 1104.0,
      "y1": 1018.0,
      "sourceOrder": 0,
      "targetOrder": 2
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 2.1852,
      "sourceWidth": 96,
      "targetWidth": 96,
      "y0": 672.0,
      "y1": 558.0,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "revenue",
      "target": "store_opex",
      "value": 4.0315,
      "sourceWidth": 179,
      "targetWidth": 177,
      "y0": 809.5,
      "y1": 859.5,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "revenue",
      "target": "product_distribution",
      "value": 2.9245,
      "sourceWidth": 127,
      "targetWidth": 129,
      "y0": 962.5,
      "y1": 1156.5,
      "sourceOrder": 2,
      "targetOrder": 0
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 0.8869,
      "sourceWidth": 39,
      "targetWidth": 39,
      "y0": 529.5,
      "y1": 434.5,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 1.2983,
      "sourceWidth": 57,
      "targetWidth": 56,
      "y0": 577.5,
      "y1": 676.0,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "other_income",
      "target": "operating_profit",
      "value": 0.1049,
      "sourceWidth": 5,
      "targetWidth": 5,
      "y0": 499.5,
      "y1": 456.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "curve": {
        "c1x": 1758,
        "c2x": 1758
      }
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 0.6772,
      "sourceWidth": 30,
      "targetWidth": 30,
      "y0": 430.0,
      "y1": 338.0,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 0.2517,
      "sourceWidth": 11,
      "targetWidth": 11,
      "y0": 450.5,
      "y1": 471.5,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_profit",
      "target": "other_expense",
      "value": 0.0629,
      "sourceWidth": 3,
      "targetWidth": 3,
      "y0": 457.5,
      "y1": 589.5,
      "sourceOrder": 2,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 0.5173,
      "sourceWidth": 22,
      "targetWidth": 22,
      "y0": 659.0,
      "y1": 712.0,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "depreciation_amortization",
      "value": 0.3574,
      "sourceWidth": 16,
      "targetWidth": 16,
      "y0": 678.0,
      "y1": 851.0,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "restructuring",
      "value": 0.2728,
      "sourceWidth": 12,
      "targetWidth": 12,
      "y0": 692.0,
      "y1": 1028.0,
      "sourceOrder": 2,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "other_opex",
      "value": 0.1508,
      "sourceWidth": 6,
      "targetWidth": 7,
      "y0": 701.0,
      "y1": 1201.5,
      "sourceOrder": 3,
      "targetOrder": 0
    }
  ],
  "operatingMetrics": [
    {
      "id": "coffeehouse_count",
      "value": "18176",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "18,176"
    },
    {
      "id": "same_store_sales",
      "value": "8",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "+8%"
    }
  ],
  "layout": {
    "scale": 44,
    "nodes": {
      "beverage": {
        "x": 386,
        "y": 460,
        "width": 73,
        "height": 291
      },
      "food": {
        "x": 386,
        "y": 878,
        "width": 73,
        "height": 96
      },
      "other_revenue": {
        "x": 386,
        "y": 1096,
        "width": 73,
        "height": 16
      },
      "revenue": {
        "x": 853,
        "y": 624,
        "width": 73,
        "height": 402
      },
      "gross_profit": {
        "x": 1320,
        "y": 510,
        "width": 73,
        "height": 96
      },
      "store_opex": {
        "x": 1320,
        "y": 771,
        "width": 73,
        "height": 177
      },
      "product_distribution": {
        "x": 1320,
        "y": 1092,
        "width": 73,
        "height": 129
      },
      "other_income": {
        "x": 1660,
        "y": 497,
        "width": 73,
        "height": 5
      },
      "operating_profit": {
        "x": 1787,
        "y": 415,
        "width": 73,
        "height": 44
      },
      "operating_expenses": {
        "x": 1787,
        "y": 648,
        "width": 73,
        "height": 56
      },
      "net_profit": {
        "x": 2254,
        "y": 323,
        "width": 73,
        "height": 30
      },
      "tax": {
        "x": 2254,
        "y": 466,
        "width": 73,
        "height": 11
      },
      "other_expense": {
        "x": 2254,
        "y": 588,
        "width": 73,
        "height": 3
      },
      "ga": {
        "x": 2254,
        "y": 701,
        "width": 73,
        "height": 22
      },
      "depreciation_amortization": {
        "x": 2254,
        "y": 843,
        "width": 73,
        "height": 16
      },
      "restructuring": {
        "x": 2254,
        "y": 1022,
        "width": 73,
        "height": 12
      },
      "other_opex": {
        "x": 2254,
        "y": 1198,
        "width": 73,
        "height": 7
      }
    },
    "labels": {
      "beverage": {
        "blocks": [
          {
            "x": 422,
            "top": 367,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#00643b"
              },
              {
                "text": "(6%) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 208,
            "top": 656,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Beverage",
                "size": 39,
                "weight": 800,
                "color": "#00643b"
              }
            ],
            "semanticRole": "reference-offset-side-label"
          }
        ]
      },
      "food": {
        "blocks": [
          {
            "x": 422,
            "top": 780,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#00643b"
              },
              {
                "text": "(0%) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 208,
            "top": 915,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Food",
                "size": 39,
                "weight": 800,
                "color": "#00643b"
              }
            ],
            "semanticRole": "reference-offset-side-label"
          }
        ]
      },
      "other_revenue": {
        "blocks": [
          {
            "x": 422,
            "top": 999,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "$value",
                "size": 38,
                "weight": 400,
                "color": "#00643b"
              },
              {
                "text": "(4%) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 208,
            "top": 1085,
            "anchor": "middle",
            "lineGap": 5,
            "lines": [
              {
                "text": "Other",
                "size": 39,
                "weight": 800,
                "color": "#00643b"
              },
              {
                "text": "Packaged beverages, royalty and",
                "size": 22,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "licensing revenue, ingredients",
                "size": 22,
                "weight": 400,
                "color": "#666666"
              }
            ],
            "semanticRole": "reference-offset-side-label"
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 891,
            "top": 479,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Revenue",
                "size": 38,
                "weight": 800,
                "color": "#00643b"
              },
              {
                "text": "$value",
                "size": 36,
                "weight": 400,
                "color": "#00643b"
              },
              {
                "text": "(4%) Y/Y",
                "size": 27,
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
            "x": 1357,
            "top": 320,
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
                "text": "24% margin",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+1pp Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "store_opex": {
        "blocks": [
          {
            "x": 1523,
            "top": 837,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Store opex",
                "size": 33,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "product_distribution": {
        "blocks": [
          {
            "x": 1523,
            "top": 1095,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Product &",
                "size": 33,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "distribution",
                "size": 33,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "other_income": {
        "blocks": [
          {
            "x": 1697,
            "top": 514,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Other",
                "size": 31,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#008f51"
              }
            ]
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1827,
            "top": 229,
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
                "text": "11% margin",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+8pp Y/Y",
                "size": 27,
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
            "x": 1819,
            "top": 724,
            "anchor": "middle",
            "lineGap": 8,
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
                "size": 31,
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
            "x": 2464,
            "top": 264,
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
                "text": "7% margin",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+6pp Y/Y",
                "size": 27,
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
            "x": 2462,
            "top": 456,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Tax",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "other_expense": {
        "blocks": [
          {
            "x": 2462,
            "top": 559,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Other",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "ga": {
        "blocks": [
          {
            "x": 2471,
            "top": 676,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "General &",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "administrative",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "depreciation_amortization": {
        "blocks": [
          {
            "x": 2471,
            "top": 816,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Depreciation &",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "amortization",
                "size": 31,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "restructuring": {
        "blocks": [
          {
            "x": 2471,
            "top": 984,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Restructuring",
                "size": 33,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "other_opex": {
        "blocks": [
          {
            "x": 2471,
            "top": 1150,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Other opex",
                "size": 33,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      }
    }
  },
  "i18n": {
    "zh": {
      "name": "Starbucks · 2026 财年第四季度",
      "meta": {
        "title": "Starbucks 2026 财年第四季度利润表",
        "period": "2026 财年第四季度",
        "periodNote": "截至 2026 年 9 月",
        "titleTextLength": 1870
      },
      "nodes": {
        "beverage": {
          "label": "饮品",
          "notes": [
            "同比 (6%)"
          ]
        },
        "food": {
          "label": "食品",
          "notes": [
            "同比 (0%)"
          ]
        },
        "other_revenue": {
          "label": "其他",
          "notes": [
            "同比 (4%)",
            "包装饮品、版税和",
            "授权收入、原料"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 (4%)"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "毛利率 24%",
            "同比 +1 个百分点"
          ]
        },
        "store_opex": {
          "label": "门店运营费用"
        },
        "product_distribution": {
          "label": "产品与 分销"
        },
        "other_income": {
          "label": "其他"
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "营业利润率 11%",
            "同比 +8 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "运营 费用"
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "净利率 7%",
            "同比 +6 个百分点"
          ]
        },
        "tax": {
          "label": "税费"
        },
        "other_expense": {
          "label": "其他"
        },
        "ga": {
          "label": "一般及 行政"
        },
        "depreciation_amortization": {
          "label": "折旧与 摊销"
        },
        "restructuring": {
          "label": "重组"
        },
        "other_opex": {
          "label": "其他运营费用"
        }
      },
      "layout": {
        "labels": {
          "beverage": {
            "blocks": [
              {
                "x": 422,
                "top": 367,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#00643b"
                  },
                  {
                    "text": "同比 (6%)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 208,
                "top": 656,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "饮品",
                    "size": 39,
                    "weight": 800,
                    "color": "#00643b"
                  }
                ],
                "semanticRole": "reference-offset-side-label"
              }
            ]
          },
          "food": {
            "blocks": [
              {
                "x": 422,
                "top": 780,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#00643b"
                  },
                  {
                    "text": "同比 (0%)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 208,
                "top": 915,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "食品",
                    "size": 39,
                    "weight": 800,
                    "color": "#00643b"
                  }
                ],
                "semanticRole": "reference-offset-side-label"
              }
            ]
          },
          "other_revenue": {
            "blocks": [
              {
                "x": 422,
                "top": 999,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "$value",
                    "size": 38,
                    "weight": 400,
                    "color": "#00643b"
                  },
                  {
                    "text": "同比 (4%)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 208,
                "top": 1085,
                "anchor": "middle",
                "lineGap": 5,
                "lines": [
                  {
                    "text": "其他",
                    "size": 39,
                    "weight": 800,
                    "color": "#00643b"
                  },
                  {
                    "text": "包装饮品、版税和",
                    "size": 22,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "授权收入、原料",
                    "size": 22,
                    "weight": 400,
                    "color": "#666666"
                  }
                ],
                "semanticRole": "reference-offset-side-label"
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 891,
                "top": 479,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "收入",
                    "size": 38,
                    "weight": 800,
                    "color": "#00643b"
                  },
                  {
                    "text": "$value",
                    "size": 36,
                    "weight": 400,
                    "color": "#00643b"
                  },
                  {
                    "text": "同比 (4%)",
                    "size": 27,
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
                "x": 1357,
                "top": 320,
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
                    "text": "毛利率 24%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +1 个百分点",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "store_opex": {
            "blocks": [
              {
                "x": 1523,
                "top": 837,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "门店运营费用",
                    "size": 33,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "product_distribution": {
            "blocks": [
              {
                "x": 1523,
                "top": 1095,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "产品与",
                    "size": 33,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "分销",
                    "size": 33,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "other_income": {
            "blocks": [
              {
                "x": 1697,
                "top": 514,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "其他",
                    "size": 31,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ]
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1827,
                "top": 229,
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
                    "text": "营业利润率 11%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +8 个百分点",
                    "size": 27,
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
                "x": 1819,
                "top": 724,
                "anchor": "middle",
                "lineGap": 8,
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
                    "size": 31,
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
                "x": 2464,
                "top": 264,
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
                    "text": "净利率 7%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +6 个百分点",
                    "size": 27,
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
                "x": 2462,
                "top": 456,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "税费",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "other_expense": {
            "blocks": [
              {
                "x": 2462,
                "top": 559,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "其他",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "ga": {
            "blocks": [
              {
                "x": 2471,
                "top": 676,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "一般及",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "行政",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "depreciation_amortization": {
            "blocks": [
              {
                "x": 2471,
                "top": 816,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "折旧与",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "摊销",
                    "size": 31,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "restructuring": {
            "blocks": [
              {
                "x": 2471,
                "top": 984,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "重组",
                    "size": 33,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "other_opex": {
            "blocks": [
              {
                "x": 2471,
                "top": 1150,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "其他运营费用",
                    "size": 33,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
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

  d.meta.logoSvg = icons.starbucksCompanySiren || '';
  d.annotationsSvg = annotation({
    count: 'Coffehouse count',
    countYoy: '(1%) Y/Y',
    sales: 'Same Store Sale',
    salesX: 351, rateX: 523, yoyX: 565,
    salesYoy: ') Y/Y',
    ticket: 'Ticket +5% Y/Y',
    transactions: 'Transactions +3% Y/Y',
  });
  d.i18n.zh.annotationsSvg = annotation({
    count: '门店数',
    countYoy: '同比 (1%)',
    sales: '同店销售额',
    salesX: 381, rateX: 498, yoyX: 539,
    salesYoy: ') 同比',
    ticket: '客单价同比 +5%',
    transactions: '交易量同比 +3%',
  });
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
