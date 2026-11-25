window.DATASETS = window.DATASETS || [];

(() => {
  const d = {
    "key": "celsius-q3-fy26",
    "name": "Celsius · Q3 FY26",
    "company": "Celsius",
    "meta": {
      "company": "Celsius",
      "title": "Celsius Q3 FY26 Income Statement",
      "period": "Q3 FY26",
      "currency": "$",
      "unit": "M",
      "decimals": 0,
      "referenceImage": {
        "src": "input/processed/celsius-q3-fy26.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1334,
      "titleY": 198,
      "titleSize": 128,
      "titleWeight": 800,
      "titleTextLength": 2160,
      "hidePeriodStamp": true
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
          "node": "#f6780d",
          "label": "#f6780d"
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
        "source": "#f3b47f",
        "hub": "#787878",
        "profit": "#8ec88e",
        "cost": "#de7878"
      },
      "linkOpacity": 1,
      "type": {
        "name": 40,
        "value": 40,
        "note": 29,
        "lineGap": 8
      }
    },
    "rasterAnnotations": [
      {
        "key": "company-logo",
        "href": "data/assets/raster-annotations/celsius-q2-fy26/company-logo.png",
        "x": 574,
        "y": 254,
        "width": 694,
        "height": 245
      },
      {
        "key": "celsius-product-cluster",
        "href": "data/assets/raster-annotations/celsius-q2-fy26/celsius-product-cluster.png",
        "x": 23,
        "y": 442,
        "width": 314,
        "height": 216
      },
      {
        "key": "pepsico-wordmark",
        "href": "data/assets/raster-annotations/celsius-q2-fy26/pepsico-wordmark.png",
        "x": 23,
        "y": 740,
        "width": 335,
        "height": 59
      },
      {
        "key": "costco-wordmark",
        "href": "data/assets/raster-annotations/celsius-q2-fy26/costco-wordmark.png",
        "x": 20,
        "y": 983,
        "width": 346,
        "height": 107
      }
    ],
    "layout": {
      "scale": 0.418,
      "nodes": {
        "pepsico": {
          "x": 386,
          "y": 642,
          "width": 72,
          "height": 230
        },
        "costco": {
          "x": 386,
          "y": 1019,
          "width": 72,
          "height": 36
        },
        "all_others": {
          "x": 386,
          "y": 1180,
          "width": 72,
          "height": 90
        },
        "revenue_by_customer": {
          "x": 698,
          "y": 753,
          "width": 72,
          "height": 355
        },
        "north_america": {
          "x": 1009,
          "y": 647,
          "width": 72,
          "height": 338
        },
        "international": {
          "x": 1009,
          "y": 1212,
          "width": 72,
          "height": 17
        },
        "revenue": {
          "x": 1320,
          "y": 754,
          "width": 72,
          "height": 354
        },
        "gross_profit": {
          "x": 1629,
          "y": 650,
          "width": 72,
          "height": 166
        },
        "cost_of_revenue": {
          "x": 1632,
          "y": 1082,
          "width": 72,
          "height": 190
        },
        "operating_profit": {
          "x": 1943,
          "y": 574,
          "width": 72,
          "height": 72
        },
        "operating_expenses": {
          "x": 1943,
          "y": 813,
          "width": 72,
          "height": 94
        },
        "net_profit": {
          "x": 2255,
          "y": 478,
          "width": 72,
          "height": 53
        },
        "tax": {
          "x": 2255,
          "y": 705,
          "width": 72,
          "height": 15
        },
        "other_nonoperating": {
          "x": 2255,
          "y": 821,
          "width": 72,
          "height": 4
        },
        "sga": {
          "x": 2255,
          "y": 944,
          "width": 72,
          "height": 92
        },
        "distributor_termination_fees": {
          "x": 2255,
          "y": 1199,
          "width": 72,
          "height": 2
        }
      },
      "labels": {
        "pepsico": {
          "blocks": [
            {
              "x": 430,
              "top": 548,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#f6780d"
                },
                {
                  "text": "+113% Y/Y",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "costco": {
          "blocks": [
            {
              "x": 424,
              "top": 922,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#f6780d"
                },
                {
                  "text": "+7% Y/Y",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "all_others": {
          "blocks": [
            {
              "x": 426,
              "top": 1083,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400,
                  "color": "#f6780d"
                },
                {
                  "text": "(45%) Y/Y",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 279,
              "top": 1200.5,
              "anchor": "end",
              "lineGap": 8,
              "lines": [
                {
                  "text": "All Others",
                  "size": 40,
                  "weight": 800,
                  "color": "#f6780d"
                }
              ]
            }
          ]
        },
        "revenue_by_customer": {
          "blocks": [
            {
              "x": 731,
              "top": 601,
              "anchor": "middle",
              "lineGap": 7,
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
                  "text": "+17% Y/Y",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "north_america": {
          "blocks": [
            {
              "x": 1050,
              "top": 500,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "North America",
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
                  "text": "+15% Y/Y",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "international": {
          "blocks": [
            {
              "x": 1048,
              "top": 1246,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "International",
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
                  "text": "+76% Y/Y",
                  "size": 29,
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
              "x": 1363,
              "top": 603,
              "anchor": "middle",
              "lineGap": 7,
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
                  "text": "+17% Y/Y",
                  "size": 29,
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
              "x": 1665,
              "top": 467,
              "anchor": "middle",
              "lineGap": 7,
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
                  "text": "47% margin",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(5pp) Y/Y",
                  "size": 29,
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
              "x": 1665,
              "top": 1288,
              "anchor": "middle",
              "lineGap": 5,
              "lines": [
                {
                  "text": "Cost of",
                  "size": 34,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "revenue",
                  "size": 34,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 34,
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
              "x": 1981,
              "top": 388,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "Operating profit",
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
                  "text": "20% margin",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+31pp Y/Y",
                  "size": 29,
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
              "x": 1982,
              "top": 924,
              "anchor": "middle",
              "lineGap": 5,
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
                  "size": 34,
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
              "x": 2482,
              "top": 448,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "Net profit",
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
                  "text": "15% margin",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+23pp Y/Y",
                  "size": 29,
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
              "x": 2482,
              "top": 676,
              "anchor": "middle",
              "lineGap": 5,
              "lines": [
                {
                  "text": "Tax",
                  "size": 32,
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
        "other_nonoperating": {
          "blocks": [
            {
              "x": 2482,
              "top": 788,
              "anchor": "middle",
              "lineGap": 5,
              "lines": [
                {
                  "text": "Other",
                  "size": 32,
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
        "sga": {
          "blocks": [
            {
              "x": 2486,
              "top": 932,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "SG&A expenses",
                  "size": 34,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 34,
                  "weight": 400,
                  "color": "#941100"
                },
                {
                  "text": "26% of revenue",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(2pp) Y/Y",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "distributor_termination_fees": {
          "blocks": [
            {
              "x": 2484,
              "top": 1130,
              "anchor": "middle",
              "lineGap": 5,
              "lines": [
                {
                  "text": "Distributor",
                  "size": 34,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "termination fees",
                  "size": 34,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "$value",
                  "size": 34,
                  "weight": 400,
                  "color": "#941100"
                },
                {
                  "text": "0% of revenue",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(34pp) Y/Y",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        }
      }
    },
    "nodes": [
      {
        "id": "pepsico",
        "col": 0,
        "order": 0,
        "type": "source",
        "label": "PepsiCo",
        "value": 547,
        "valueText": "$547M",
        "notes": [
          "+113% Y/Y"
        ]
      },
      {
        "id": "costco",
        "col": 0,
        "order": 1,
        "type": "source",
        "label": "Costco",
        "value": 86,
        "valueText": "$86M",
        "notes": [
          "+7% Y/Y"
        ]
      },
      {
        "id": "all_others",
        "col": 0,
        "order": 2,
        "type": "source",
        "label": "All Others",
        "value": 213,
        "valueText": "$213M",
        "notes": [
          "(45%) Y/Y"
        ]
      },
      {
        "id": "revenue_by_customer",
        "col": 1,
        "order": 3,
        "type": "hub",
        "label": "Revenue",
        "value": 847,
        "valueText": "$847M",
        "notes": [
          "+17% Y/Y"
        ]
      },
      {
        "id": "north_america",
        "col": 2,
        "order": 4,
        "type": "hub",
        "label": "North America",
        "value": 806,
        "valueText": "$806M",
        "notes": [
          "+15% Y/Y"
        ]
      },
      {
        "id": "international",
        "col": 2,
        "order": 5,
        "type": "hub",
        "label": "International",
        "value": 41,
        "valueText": "$41M",
        "notes": [
          "+76% Y/Y"
        ]
      },
      {
        "id": "revenue",
        "col": 3,
        "order": 6,
        "type": "hub",
        "label": "Revenue",
        "value": 847,
        "valueText": "$847M",
        "notes": [
          "+17% Y/Y"
        ]
      },
      {
        "id": "gross_profit",
        "col": 4,
        "order": 7,
        "type": "profit",
        "label": "Gross profit",
        "value": 396,
        "valueText": "$396M",
        "notes": [
          "47% margin",
          "(5pp) Y/Y"
        ]
      },
      {
        "id": "cost_of_revenue",
        "col": 4,
        "order": 8,
        "type": "cost",
        "label": "Cost of revenue",
        "value": 451,
        "valueText": "($451M)",
        "notes": []
      },
      {
        "id": "operating_profit",
        "col": 5,
        "order": 9,
        "type": "profit",
        "label": "Operating profit",
        "value": 172,
        "valueText": "$172M",
        "notes": [
          "20% margin",
          "+31pp Y/Y"
        ]
      },
      {
        "id": "operating_expenses",
        "col": 5,
        "order": 10,
        "type": "cost",
        "label": "Operating expenses",
        "value": 224,
        "valueText": "($224M)",
        "notes": []
      },
      {
        "id": "net_profit",
        "col": 6,
        "order": 11,
        "type": "profit",
        "label": "Net profit",
        "value": 127,
        "valueText": "$127M",
        "notes": [
          "15% margin",
          "+23pp Y/Y"
        ]
      },
      {
        "id": "tax",
        "col": 6,
        "order": 12,
        "type": "cost",
        "label": "Tax",
        "value": 36,
        "valueText": "($36M)",
        "notes": []
      },
      {
        "id": "other_nonoperating",
        "col": 6,
        "order": 13,
        "type": "cost",
        "label": "Other",
        "value": 9,
        "valueText": "($9M)",
        "notes": []
      },
      {
        "id": "sga",
        "col": 6,
        "order": 14,
        "type": "cost",
        "label": "SG&A expenses",
        "value": 221,
        "valueText": "($221M)",
        "notes": [
          "26% of revenue",
          "(2pp) Y/Y"
        ]
      },
      {
        "id": "distributor_termination_fees",
        "col": 6,
        "order": 15,
        "type": "cost",
        "label": "Distributor termination fees",
        "value": 4,
        "valueText": "($4M)",
        "notes": [
          "0% of revenue",
          "(34pp) Y/Y"
        ]
      }
    ],
    "links": [
      {
        "source": "pepsico",
        "target": "revenue_by_customer",
        "value": 547,
        "y0": 757.0,
        "y1": 868.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "width": 230,
        "linkTint": "#f3b47f"
      },
      {
        "source": "costco",
        "target": "revenue_by_customer",
        "value": 86,
        "y0": 1037.0,
        "y1": 1001.0,
        "sourceOrder": 0,
        "targetOrder": 1,
        "width": 36,
        "linkTint": "#f3b47f"
      },
      {
        "source": "all_others",
        "target": "revenue_by_customer",
        "value": 213,
        "y0": 1225.0,
        "y1": 1063.5,
        "sourceOrder": 0,
        "targetOrder": 2,
        "sourceWidth": 90,
        "targetWidth": 89,
        "linkTint": "#f3b47f"
      },
      {
        "source": "revenue_by_customer",
        "target": "north_america",
        "value": 806,
        "y0": 922.0,
        "y1": 816.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "width": 338,
        "linkTint": "#787878"
      },
      {
        "source": "revenue_by_customer",
        "target": "international",
        "value": 41,
        "y0": 1099.5,
        "y1": 1220.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "width": 17,
        "linkTint": "#787878"
      },
      {
        "source": "north_america",
        "target": "revenue",
        "value": 806,
        "y0": 816.0,
        "y1": 922.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "sourceWidth": 338,
        "targetWidth": 337,
        "linkTint": "#787878"
      },
      {
        "source": "international",
        "target": "revenue",
        "value": 41,
        "y0": 1220.5,
        "y1": 1099.5,
        "sourceOrder": 0,
        "targetOrder": 1,
        "width": 17,
        "linkTint": "#787878"
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 396,
        "y0": 837.0,
        "y1": 733.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "width": 166,
        "linkTint": "#8ec88e"
      },
      {
        "source": "revenue",
        "target": "cost_of_revenue",
        "value": 451,
        "y0": 1014.0,
        "y1": 1177.0,
        "sourceOrder": 1,
        "targetOrder": 0,
        "sourceWidth": 188,
        "targetWidth": 190,
        "linkTint": "#de7878"
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 172,
        "y0": 686.0,
        "y1": 610.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "width": 72,
        "linkTint": "#8ec88e"
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 224,
        "y0": 769.0,
        "y1": 860.0,
        "sourceOrder": 1,
        "targetOrder": 0,
        "width": 94,
        "linkTint": "#de7878"
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 127,
        "y0": 600.5,
        "y1": 504.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "width": 53,
        "linkTint": "#8ec88e"
      },
      {
        "source": "operating_profit",
        "target": "tax",
        "value": 36,
        "y0": 634.5,
        "y1": 712.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "width": 15,
        "linkTint": "#de7878"
      },
      {
        "source": "operating_profit",
        "target": "other_nonoperating",
        "value": 9,
        "y0": 644.0,
        "y1": 823.0,
        "sourceOrder": 2,
        "targetOrder": 0,
        "width": 4,
        "linkTint": "#de7878"
      },
      {
        "source": "operating_expenses",
        "target": "sga",
        "value": 221,
        "y0": 859.0,
        "y1": 990.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "width": 92,
        "linkTint": "#de7878"
      },
      {
        "source": "operating_expenses",
        "target": "distributor_termination_fees",
        "value": 4,
        "y0": 906.0,
        "y1": 1200.0,
        "sourceOrder": 1,
        "targetOrder": 0,
        "width": 2,
        "linkTint": "#de7878"
      }
    ],
    "i18n": {
      "zh": {
        "name": "Celsius · 2026 财年第三季度",
        "meta": {
          "title": "Celsius 2026 财年第三季度利润表",
          "period": "2026 财年第三季度",
          "titleTextLength": 1960
        },
        "nodes": {
          "pepsico": {
            "label": "百事公司",
            "notes": [
              "同比 +113%"
            ]
          },
          "costco": {
            "label": "开市客",
            "notes": [
              "同比 +7%"
            ]
          },
          "all_others": {
            "label": "其他客户",
            "notes": [
              "同比 (45%)"
            ]
          },
          "revenue_by_customer": {
            "label": "收入",
            "notes": [
              "同比 +17%"
            ]
          },
          "north_america": {
            "label": "北美",
            "notes": [
              "同比 +15%"
            ]
          },
          "international": {
            "label": "国际市场",
            "notes": [
              "同比 +76%"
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
              "利润率 47%",
              "同比 (5 个百分点)"
            ]
          },
          "cost_of_revenue": {
            "label": "收入成本"
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 20%",
              "同比 +31 个百分点"
            ]
          },
          "operating_expenses": {
            "label": "营业费用"
          },
          "net_profit": {
            "label": "净利润",
            "notes": [
              "利润率 15%",
              "同比 +23 个百分点"
            ]
          },
          "tax": {
            "label": "所得税"
          },
          "other_nonoperating": {
            "label": "其他"
          },
          "sga": {
            "label": "销售、一般及行政费用",
            "notes": [
              "占收入 26%",
              "同比 (2 个百分点)"
            ]
          },
          "distributor_termination_fees": {
            "label": "经销商终止费",
            "notes": [
              "占收入 0%",
              "同比 (34 个百分点)"
            ]
          }
        },
        "layout": {
          "labels": {
            "pepsico": {
              "blocks": [
                {
                  "x": 430,
                  "top": 548,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#f6780d"
                    },
                    {
                      "text": "同比 +113%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "costco": {
              "blocks": [
                {
                  "x": 424,
                  "top": 922,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#f6780d"
                    },
                    {
                      "text": "同比 +7%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "all_others": {
              "blocks": [
                {
                  "x": 426,
                  "top": 1083,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400,
                      "color": "#f6780d"
                    },
                    {
                      "text": "同比 (45%)",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 279,
                  "top": 1200.5,
                  "anchor": "end",
                  "lineGap": 8,
                  "lines": [
                    {
                      "text": "其他客户",
                      "size": 40,
                      "weight": 800,
                      "color": "#f6780d"
                    }
                  ]
                }
              ]
            },
            "revenue_by_customer": {
              "blocks": [
                {
                  "x": 731,
                  "top": 601,
                  "anchor": "middle",
                  "lineGap": 7,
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
                      "text": "同比 +17%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "north_america": {
              "blocks": [
                {
                  "x": 1050,
                  "top": 500,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "北美",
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
                      "text": "同比 +15%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "international": {
              "blocks": [
                {
                  "x": 1048,
                  "top": 1246,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "国际市场",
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
                      "text": "同比 +76%",
                      "size": 29,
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
                  "x": 1363,
                  "top": 603,
                  "anchor": "middle",
                  "lineGap": 7,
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
                      "text": "同比 +17%",
                      "size": 29,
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
                  "x": 1665,
                  "top": 467,
                  "anchor": "middle",
                  "lineGap": 7,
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
                      "text": "利润率 47%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (5 个百分点)",
                      "size": 29,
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
                  "x": 1665,
                  "top": 1288,
                  "anchor": "middle",
                  "lineGap": 5,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 34,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "成本",
                      "size": 34,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "$value",
                      "size": 34,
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
                  "x": 1981,
                  "top": 388,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "营业利润",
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
                      "text": "利润率 20%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 +31 个百分点",
                      "size": 29,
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
                  "x": 1982,
                  "top": 924,
                  "anchor": "middle",
                  "lineGap": 5,
                  "lines": [
                    {
                      "text": "营业",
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
                      "size": 34,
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
                  "x": 2482,
                  "top": 448,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "净利润",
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
                      "text": "利润率 15%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 +23 个百分点",
                      "size": 29,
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
                  "x": 2482,
                  "top": 676,
                  "anchor": "middle",
                  "lineGap": 5,
                  "lines": [
                    {
                      "text": "所得税",
                      "size": 32,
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
            "other_nonoperating": {
              "blocks": [
                {
                  "x": 2482,
                  "top": 788,
                  "anchor": "middle",
                  "lineGap": 5,
                  "lines": [
                    {
                      "text": "其他",
                      "size": 32,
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
            "sga": {
              "blocks": [
                {
                  "x": 2486,
                  "top": 932,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "销售、一般及",
                      "size": 34,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "行政费用",
                      "size": 34,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "$value",
                      "size": 34,
                      "weight": 400,
                      "color": "#941100"
                    },
                    {
                      "text": "占收入 26%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (2 个百分点)",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "distributor_termination_fees": {
              "blocks": [
                {
                  "x": 2484,
                  "top": 1130,
                  "anchor": "middle",
                  "lineGap": 5,
                  "lines": [
                    {
                      "text": "经销商",
                      "size": 34,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "终止费",
                      "size": 34,
                      "weight": 800,
                      "color": "#941100"
                    },
                    {
                      "text": "$value",
                      "size": 34,
                      "weight": 400,
                      "color": "#941100"
                    },
                    {
                      "text": "占收入 0%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (34 个百分点)",
                      "size": 29,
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
  window.DATASETS.push(d);
})();
