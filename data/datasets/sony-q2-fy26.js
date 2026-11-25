(function () {
function annotations(unit) {
  const wordmark = (window.SANKEY_BUSINESS_ICONS || {}).sonyCompanyWordmark || '';
  return `<g font-family="Noto Sans,Arial,sans-serif"><text x="58" y="260" font-size="40" font-weight="800" fill="#155077">${unit}</text><g transform="translate(799 352)" data-typography-role="brand">${wordmark}</g></g>`;
}
const d = {
  "key": "sony-q2-fy26",
  "name": "Sony · Q2 FY26",
  "company": "Sony",
  "meta": {
    "company": "Sony",
    "title": "Sony Q2 FY26 Income Statement",
    "period": "Q2 FY26",
    "periodNote": "Ending Sep. 2026",
    "currency": "¥",
    "unit": "B",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/sony-q2-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 199,
    "titleSize": 128,
    "titleWeight": 800,
    "titleTextLength": 2024,
    "periodX": 2483,
    "periodY": 251,
    "periodNoteY": 293
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "titleColor": "#155077",
    "subtitleColor": "#5e5e5e",
    "noteColor": "#797979",
    "interfaceAudit": {
      "mode": "error"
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
    "nodes": {
      "game_network": {
        "x": 438.5,
        "y": 408,
        "width": 73,
        "height": 114
      },
      "music": {
        "x": 438.5,
        "y": 632,
        "width": 73,
        "height": 56.5
      },
      "pictures": {
        "x": 438.5,
        "y": 800.5,
        "width": 73,
        "height": 48.5
      },
      "technology": {
        "x": 438.5,
        "y": 966,
        "width": 73,
        "height": 54
      },
      "imaging_sensing": {
        "x": 438.5,
        "y": 1124.5,
        "width": 73,
        "height": 54.5
      },
      "other_revenue": {
        "x": 438.5,
        "y": 1287.1,
        "width": 73,
        "height": 2.8
      },
      "segment_sales": {
        "x": 812.5,
        "y": 599.5,
        "width": 72.5,
        "height": 328
      },
      "revenue": {
        "x": 1186,
        "y": 668,
        "width": 73,
        "height": 323
      },
      "eliminations": {
        "x": 1186,
        "y": 1117.5,
        "width": 73,
        "height": 6
      },
      "gross_profit": {
        "x": 1560.5,
        "y": 598,
        "width": 73,
        "height": 119
      },
      "cost_of_sales": {
        "x": 1560.5,
        "y": 860,
        "width": 73,
        "height": 203.5
      },
      "operating_profit": {
        "x": 1934,
        "y": 492,
        "width": 73,
        "height": 58.5
      },
      "operating_expenses": {
        "x": 1934,
        "y": 753,
        "width": 73,
        "height": 61.5
      },
      "net_profit": {
        "x": 2307.5,
        "y": 383.5,
        "width": 72.5,
        "height": 43
      },
      "tax": {
        "x": 2307.5,
        "y": 612,
        "width": 72.5,
        "height": 16
      },
      "sga": {
        "x": 2307.5,
        "y": 841.5,
        "width": 72.5,
        "height": 61
      }
    },
    "labels": {
      "segment_sales": {
        "blocks": []
      },
      "game_network": {
        "blocks": [
          {
            "x": 474,
            "top": 313,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "color": "#d95f02",
                "weight": 400
              },
              {
                "text": "+9% Y/Y",
                "size": 27,
                "color": "#797979",
                "weight": 400
              }
            ]
          },
          {
            "x": 383,
            "top": 426,
            "anchor": "end",
            "lineGap": 9,
            "lines": [
              {
                "text": "Game & Network",
                "size": 39,
                "color": "#d95f02",
                "weight": 800
              },
              {
                "text": "18% operating margin",
                "size": 27,
                "color": "#797979",
                "weight": 400
              }
            ]
          }
        ]
      },
      "music": {
        "blocks": [
          {
            "x": 474,
            "top": 536,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "color": "#e7298a",
                "weight": 400
              },
              {
                "text": "+10% Y/Y",
                "size": 27,
                "color": "#797979",
                "weight": 400
              }
            ]
          },
          {
            "x": 383,
            "top": 629,
            "anchor": "end",
            "lineGap": 9,
            "lines": [
              {
                "text": "Music",
                "size": 39,
                "color": "#e7298a",
                "weight": 800
              },
              {
                "text": "21% operating margin",
                "size": 27,
                "color": "#797979",
                "weight": 400
              }
            ]
          }
        ]
      },
      "pictures": {
        "blocks": [
          {
            "x": 474,
            "top": 705,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "color": "#bf9b30",
                "weight": 400
              },
              {
                "text": "+48% Y/Y",
                "size": 27,
                "color": "#797979",
                "weight": 400
              }
            ]
          },
          {
            "x": 383,
            "top": 783,
            "anchor": "end",
            "lineGap": 9,
            "lines": [
              {
                "text": "Pictures",
                "size": 39,
                "color": "#bf9b30",
                "weight": 800
              },
              {
                "text": "18% operating margin",
                "size": 27,
                "color": "#797979",
                "weight": 400
              }
            ]
          }
        ]
      },
      "technology": {
        "blocks": [
          {
            "x": 474,
            "top": 870,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "color": "#27445c",
                "weight": 400
              },
              {
                "text": "(1%) Y/Y",
                "size": 27,
                "color": "#797979",
                "weight": 400
              }
            ]
          },
          {
            "x": 383,
            "top": 957,
            "anchor": "end",
            "lineGap": 9,
            "lines": [
              {
                "text": "Technology",
                "size": 39,
                "color": "#27445c",
                "weight": 800
              },
              {
                "text": "11% operating margin",
                "size": 27,
                "color": "#797979",
                "weight": 400
              }
            ]
          }
        ]
      },
      "imaging_sensing": {
        "blocks": [
          {
            "x": 474,
            "top": 1029,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "color": "#023020",
                "weight": 400
              },
              {
                "text": "(6%) Y/Y",
                "size": 27,
                "color": "#797979",
                "weight": 400
              }
            ]
          },
          {
            "x": 383,
            "top": 1107,
            "anchor": "end",
            "lineGap": 9,
            "lines": [
              {
                "text": "Imaging & Sensing",
                "size": 37,
                "color": "#023020",
                "weight": 800
              },
              {
                "text": "27% operating margin",
                "size": 27,
                "color": "#797979",
                "weight": 400
              }
            ]
          }
        ]
      },
      "other_revenue": {
        "blocks": [
          {
            "x": 474,
            "top": 1190,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "color": "#7f7f7f",
                "weight": 400
              },
              {
                "text": "+8% Y/Y",
                "size": 27,
                "color": "#797979",
                "weight": 400
              }
            ]
          },
          {
            "x": 383,
            "top": 1268,
            "anchor": "end",
            "lineGap": 9,
            "lines": [
              {
                "text": "Other",
                "size": 39,
                "color": "#7f7f7f",
                "weight": 800
              }
            ]
          }
        ]
      },
      "eliminations": {
        "blocks": [
          {
            "x": 1219,
            "top": 1140,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Elimination",
                "size": 33,
                "color": "#941100",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 32,
                "color": "#941100",
                "weight": 400
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 1219,
            "top": 519,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Sales",
                "size": 39,
                "color": "#000000",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "color": "#000000",
                "weight": 400
              },
              {
                "text": "+10% Y/Y",
                "size": 27,
                "color": "#797979",
                "weight": 400
              }
            ]
          }
        ]
      },
      "gross_profit": {
        "blocks": [
          {
            "x": 1595,
            "top": 411,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Gross profit",
                "size": 39,
                "color": "#008f51",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "color": "#008f51",
                "weight": 400
              },
              {
                "text": "37% margin",
                "size": 27,
                "color": "#797979",
                "weight": 400
              },
              {
                "text": "+5pp Y/Y",
                "size": 27,
                "color": "#797979",
                "weight": 400
              }
            ]
          }
        ]
      },
      "cost_of_sales": {
        "blocks": [
          {
            "x": 1595,
            "top": 1080,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Cost of sales",
                "size": 33,
                "color": "#941100",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 32,
                "color": "#941100",
                "weight": 400
              }
            ]
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1967,
            "top": 307,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Operating profit",
                "size": 39,
                "color": "#008f51",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "color": "#008f51",
                "weight": 400
              },
              {
                "text": "18% margin",
                "size": 27,
                "color": "#797979",
                "weight": 400
              },
              {
                "text": "+4pp Y/Y",
                "size": 27,
                "color": "#797979",
                "weight": 400
              }
            ]
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1972,
            "top": 830,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Operating",
                "size": 33,
                "color": "#941100",
                "weight": 800
              },
              {
                "text": "expenses",
                "size": 33,
                "color": "#941100",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 32,
                "color": "#941100",
                "weight": 400
              }
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2496,
            "top": 349,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Net profit",
                "size": 39,
                "color": "#008f51",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "color": "#008f51",
                "weight": 400
              },
              {
                "text": "13% margin",
                "size": 27,
                "color": "#797979",
                "weight": 400
              },
              {
                "text": "+3pp Y/Y",
                "size": 27,
                "color": "#797979",
                "weight": 400
              }
            ]
          }
        ]
      },
      "tax": {
        "blocks": [
          {
            "x": 2493,
            "top": 563,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Tax",
                "size": 33,
                "color": "#941100",
                "weight": 800
              },
              {
                "text": "& Other",
                "size": 33,
                "color": "#941100",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 32,
                "color": "#941100",
                "weight": 400
              }
            ]
          }
        ]
      },
      "sga": {
        "blocks": [
          {
            "x": 2493,
            "top": 814,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "SG&A",
                "size": 33,
                "color": "#941100",
                "weight": 800
              },
              {
                "text": "& Other",
                "size": 33,
                "color": "#941100",
                "weight": 800
              },
              {
                "text": "$value",
                "size": 32,
                "color": "#941100",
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
      "id": "game_network",
      "col": 0,
      "order": 0,
      "type": "source",
      "label": "Game & Network",
      "value": 1209,
      "valueText": "¥1,209B",
      "notes": [
        "+9% Y/Y",
        "18% operating margin"
      ],
      "color": "#d95f02",
      "labelColor": "#d95f02",
      "linkTint": "#e5a879"
    },
    {
      "id": "music",
      "col": 0,
      "order": 1,
      "type": "source",
      "label": "Music",
      "value": 598,
      "valueText": "¥598B",
      "notes": [
        "+10% Y/Y",
        "21% operating margin"
      ],
      "color": "#e7298a",
      "labelColor": "#e7298a",
      "linkTint": "#ec8dbd"
    },
    {
      "id": "pictures",
      "col": 0,
      "order": 2,
      "type": "source",
      "label": "Pictures",
      "value": 514,
      "valueText": "¥514B",
      "notes": [
        "+48% Y/Y",
        "18% operating margin"
      ],
      "color": "#bf9b30",
      "labelColor": "#bf9b30",
      "linkTint": "#d8c690"
    },
    {
      "id": "technology",
      "col": 0,
      "order": 3,
      "type": "source",
      "label": "Technology",
      "value": 568,
      "valueText": "¥568B",
      "notes": [
        "(1%) Y/Y",
        "11% operating margin"
      ],
      "color": "#27445c",
      "labelColor": "#27445c",
      "linkTint": "#8c9aa6"
    },
    {
      "id": "imaging_sensing",
      "col": 0,
      "order": 4,
      "type": "source",
      "label": "Imaging & Sensing",
      "value": 578,
      "valueText": "¥578B",
      "notes": [
        "(6%) Y/Y",
        "27% operating margin"
      ],
      "color": "#023020",
      "labelColor": "#023020",
      "linkTint": "#799088"
    },
    {
      "id": "other_revenue",
      "col": 0,
      "order": 5,
      "type": "source",
      "label": "Other",
      "value": 26,
      "valueText": "¥26B",
      "notes": [
        "+8% Y/Y"
      ],
      "color": "#838383",
      "labelColor": "#7f7f7f",
      "linkTint": "#c2c2c2"
    },
    {
      "id": "eliminations",
      "col": 2,
      "order": 6,
      "type": "cost",
      "label": "Elimination",
      "value": 62,
      "valueText": "(¥62B)",
      "notes": [],
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#de7878"
    },
    {
      "id": "revenue",
      "col": 2,
      "order": 7,
      "type": "hub",
      "label": "Sales",
      "value": 3429,
      "valueText": "¥3,429B",
      "notes": [
        "+10% Y/Y"
      ],
      "color": "#000000",
      "labelColor": "#000000",
      "linkTint": "#787878"
    },
    {
      "id": "gross_profit",
      "col": 3,
      "order": 8,
      "type": "profit",
      "label": "Gross profit",
      "value": 1267,
      "valueText": "¥1,267B",
      "notes": [
        "37% margin",
        "+5pp Y/Y"
      ],
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "linkTint": "#8ec88e"
    },
    {
      "id": "cost_of_sales",
      "col": 3,
      "order": 9,
      "type": "cost",
      "label": "Cost of sales",
      "value": 2162,
      "valueText": "(¥2,162B)",
      "notes": [],
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#de7878"
    },
    {
      "id": "operating_profit",
      "col": 4,
      "order": 10,
      "type": "profit",
      "label": "Operating profit",
      "value": 622,
      "valueText": "¥622B",
      "notes": [
        "18% margin",
        "+4pp Y/Y"
      ],
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "linkTint": "#8ec88e"
    },
    {
      "id": "operating_expenses",
      "col": 4,
      "order": 11,
      "type": "cost",
      "label": "Operating expenses",
      "value": 645,
      "valueText": "(¥645B)",
      "notes": [],
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#de7878"
    },
    {
      "id": "net_profit",
      "col": 5,
      "order": 12,
      "type": "profit",
      "label": "Net profit",
      "value": 457,
      "valueText": "¥457B",
      "notes": [
        "13% margin",
        "+3pp Y/Y"
      ],
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "linkTint": "#8ec88e"
    },
    {
      "id": "tax",
      "col": 5,
      "order": 13,
      "type": "cost",
      "label": "Tax & Other",
      "value": 165,
      "valueText": "(¥165B)",
      "notes": [],
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#de7878"
    },
    {
      "id": "sga",
      "col": 5,
      "order": 14,
      "type": "cost",
      "label": "SG&A & Other",
      "value": 645,
      "valueText": "(¥645B)",
      "notes": [],
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#de7878"
    },
    {
      "id": "segment_sales",
      "col": 1,
      "order": 0,
      "type": "hub",
      "label": "",
      "value": 3493,
      "color": "#000000",
      "linkTint": "#787878"
    }
  ],
  "links": [
    {
      "source": "game_network",
      "target": "segment_sales",
      "value": 1209,
      "sourceWidth": 114,
      "targetWidth": 113,
      "targetOrder": 0,
      "linkTint": "#e5a879"
    },
    {
      "source": "music",
      "target": "segment_sales",
      "value": 598,
      "sourceWidth": 56.5,
      "targetWidth": 56.5,
      "targetOrder": 1,
      "linkTint": "#ec8dbd"
    },
    {
      "source": "pictures",
      "target": "segment_sales",
      "value": 514,
      "sourceWidth": 48.5,
      "targetWidth": 48.5,
      "targetOrder": 2,
      "linkTint": "#d8c690"
    },
    {
      "source": "technology",
      "target": "segment_sales",
      "value": 568,
      "sourceWidth": 54,
      "targetWidth": 53,
      "targetOrder": 3,
      "linkTint": "#8c9aa6"
    },
    {
      "source": "imaging_sensing",
      "target": "segment_sales",
      "value": 578,
      "sourceWidth": 54.5,
      "targetWidth": 54.2,
      "targetOrder": 4,
      "linkTint": "#799088"
    },
    {
      "source": "other_revenue",
      "target": "segment_sales",
      "value": 26,
      "sourceWidth": 2.8,
      "targetWidth": 2.8,
      "targetOrder": 5,
      "linkTint": "#c2c2c2"
    },
    {
      "source": "segment_sales",
      "target": "revenue",
      "value": 3429,
      "sourceWidth": 322,
      "targetWidth": 323,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#787878"
    },
    {
      "source": "segment_sales",
      "target": "eliminations",
      "value": 62,
      "sourceWidth": 6,
      "targetWidth": 6,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 1267,
      "sourceWidth": 119,
      "targetWidth": 119,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "revenue",
      "target": "cost_of_sales",
      "value": 2162,
      "sourceWidth": 204,
      "targetWidth": 203.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 622,
      "sourceWidth": 58.5,
      "targetWidth": 58.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 645,
      "sourceWidth": 60.5,
      "targetWidth": 61.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 457,
      "sourceWidth": 43,
      "targetWidth": 43,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 165,
      "sourceWidth": 15.5,
      "targetWidth": 16,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "sga",
      "value": 645,
      "sourceWidth": 61.5,
      "targetWidth": 61,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#de7878"
    }
  ],
  "i18n": {
    "zh": {
      "annotationsSvg": annotations('以日元计'),
      "name": "Sony · 2026 财年第二季度",
      "meta": {
        "title": "Sony 2026 财年第二季度利润表",
        "period": "2026 财年第二季度",
        "periodNote": "截至 2026 年 9 月",
        "titleTextLength": 1660
      },
      "nodes": {
        "game_network": {
          "label": "游戏与网络",
          "notes": [
            "同比 +9%",
            "营业利润率 18%"
          ]
        },
        "music": {
          "label": "音乐",
          "notes": [
            "同比 +10%",
            "营业利润率 21%"
          ]
        },
        "pictures": {
          "label": "影视",
          "notes": [
            "同比 +48%",
            "营业利润率 18%"
          ]
        },
        "technology": {
          "label": "技术",
          "notes": [
            "同比 (1%)",
            "营业利润率 11%"
          ]
        },
        "imaging_sensing": {
          "label": "成像与传感",
          "notes": [
            "同比 (6%)",
            "营业利润率 27%"
          ]
        },
        "other_revenue": {
          "label": "其他",
          "notes": [
            "同比 +8%"
          ]
        },
        "eliminations": {
          "label": "抵销",
          "notes": []
        },
        "revenue": {
          "label": "销售额",
          "notes": [
            "同比 +10%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 37%",
            "同比 +5 个百分点"
          ]
        },
        "cost_of_sales": {
          "label": "销售成本",
          "notes": []
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 18%",
            "同比 +4 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 13%",
            "同比 +3 个百分点"
          ]
        },
        "tax": {
          "label": "税费及其他",
          "notes": []
        },
        "sga": {
          "label": "销管费用及其他",
          "notes": []
        }
      },
      "layout": {
        "labels": {
          "segment_sales": {
            "blocks": []
          },
          "game_network": {
            "blocks": [
              {
                "x": 474,
                "top": 313,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "color": "#d95f02",
                    "weight": 400
                  },
                  {
                    "text": "同比 +9%",
                    "size": 27,
                    "color": "#797979",
                    "weight": 400
                  }
                ]
              },
              {
                "x": 383,
                "top": 426,
                "anchor": "end",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "游戏与网络",
                    "size": 39,
                    "color": "#d95f02",
                    "weight": 800
                  },
                  {
                    "text": "营业利润率 18%",
                    "size": 27,
                    "color": "#797979",
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "music": {
            "blocks": [
              {
                "x": 474,
                "top": 536,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "color": "#e7298a",
                    "weight": 400
                  },
                  {
                    "text": "同比 +10%",
                    "size": 27,
                    "color": "#797979",
                    "weight": 400
                  }
                ]
              },
              {
                "x": 383,
                "top": 629,
                "anchor": "end",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "音乐",
                    "size": 39,
                    "color": "#e7298a",
                    "weight": 800
                  },
                  {
                    "text": "营业利润率 21%",
                    "size": 27,
                    "color": "#797979",
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "pictures": {
            "blocks": [
              {
                "x": 474,
                "top": 705,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "color": "#bf9b30",
                    "weight": 400
                  },
                  {
                    "text": "同比 +48%",
                    "size": 27,
                    "color": "#797979",
                    "weight": 400
                  }
                ]
              },
              {
                "x": 383,
                "top": 783,
                "anchor": "end",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "影视",
                    "size": 39,
                    "color": "#bf9b30",
                    "weight": 800
                  },
                  {
                    "text": "营业利润率 18%",
                    "size": 27,
                    "color": "#797979",
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "technology": {
            "blocks": [
              {
                "x": 474,
                "top": 870,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "color": "#27445c",
                    "weight": 400
                  },
                  {
                    "text": "同比 (1%)",
                    "size": 27,
                    "color": "#797979",
                    "weight": 400
                  }
                ]
              },
              {
                "x": 383,
                "top": 957,
                "anchor": "end",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "技术",
                    "size": 39,
                    "color": "#27445c",
                    "weight": 800
                  },
                  {
                    "text": "营业利润率 11%",
                    "size": 27,
                    "color": "#797979",
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "imaging_sensing": {
            "blocks": [
              {
                "x": 474,
                "top": 1029,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "color": "#023020",
                    "weight": 400
                  },
                  {
                    "text": "同比 (6%)",
                    "size": 27,
                    "color": "#797979",
                    "weight": 400
                  }
                ]
              },
              {
                "x": 383,
                "top": 1107,
                "anchor": "end",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "成像与传感",
                    "size": 37,
                    "color": "#023020",
                    "weight": 800
                  },
                  {
                    "text": "营业利润率 27%",
                    "size": 27,
                    "color": "#797979",
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "other_revenue": {
            "blocks": [
              {
                "x": 474,
                "top": 1190,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "color": "#7f7f7f",
                    "weight": 400
                  },
                  {
                    "text": "同比 +8%",
                    "size": 27,
                    "color": "#797979",
                    "weight": 400
                  }
                ]
              },
              {
                "x": 383,
                "top": 1268,
                "anchor": "end",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "其他",
                    "size": 39,
                    "color": "#7f7f7f",
                    "weight": 800
                  }
                ]
              }
            ]
          },
          "eliminations": {
            "blocks": [
              {
                "x": 1219,
                "top": 1140,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "抵销",
                    "size": 33,
                    "color": "#941100",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "color": "#941100",
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 1219,
                "top": 519,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "销售额",
                    "size": 39,
                    "color": "#000000",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "color": "#000000",
                    "weight": 400
                  },
                  {
                    "text": "同比 +10%",
                    "size": 27,
                    "color": "#797979",
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "gross_profit": {
            "blocks": [
              {
                "x": 1595,
                "top": 411,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 39,
                    "color": "#008f51",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "color": "#008f51",
                    "weight": 400
                  },
                  {
                    "text": "利润率 37%",
                    "size": 27,
                    "color": "#797979",
                    "weight": 400
                  },
                  {
                    "text": "同比 +5 个百分点",
                    "size": 27,
                    "color": "#797979",
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "cost_of_sales": {
            "blocks": [
              {
                "x": 1595,
                "top": 1080,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "销售成本",
                    "size": 33,
                    "color": "#941100",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "color": "#941100",
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1967,
                "top": 307,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 39,
                    "color": "#008f51",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "color": "#008f51",
                    "weight": 400
                  },
                  {
                    "text": "利润率 18%",
                    "size": 27,
                    "color": "#797979",
                    "weight": 400
                  },
                  {
                    "text": "同比 +4 个百分点",
                    "size": 27,
                    "color": "#797979",
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "x": 1972,
                "top": 842,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "营业费用",
                    "size": 33,
                    "color": "#941100",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "color": "#941100",
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2496,
                "top": 349,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 39,
                    "color": "#008f51",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "color": "#008f51",
                    "weight": 400
                  },
                  {
                    "text": "利润率 13%",
                    "size": 27,
                    "color": "#797979",
                    "weight": 400
                  },
                  {
                    "text": "同比 +3 个百分点",
                    "size": 27,
                    "color": "#797979",
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "tax": {
            "blocks": [
              {
                "x": 2497,
                "top": 575,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "税费及其他",
                    "size": 33,
                    "color": "#941100",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "color": "#941100",
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "sga": {
            "blocks": [
              {
                "x": 2497,
                "top": 826,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "销管费用及其他",
                    "size": 33,
                    "color": "#941100",
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "color": "#941100",
                    "weight": 400
                  }
                ]
              }
            ]
          }
        }
      }
    }
  },
  "annotationsSvg": annotations('in yen')
};
window.DATASETS = window.DATASETS || [];
window.DATASETS.push(d);
})();
