/* Paramount Q3 FY26 Sankey adapter. */
(function () {
  const d = {
  "key": "paramount-q3-fy26",
  "name": "Paramount · Q3 FY26",
  "company": "Paramount",
  "meta": {
    "company": "Paramount",
    "title": "Paramount Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Quarter ended Sep. 30, 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/paramount-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 199,
    "titleSize": 128,
    "titleWeight": 800,
    "titleTextLength": 2435,
    "hidePeriodStamp": true
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "titleColor": "#155077",
    "noteColor": "#666666",
    "allowRasterAnnotations": true,
    "linkOpacity": 1,
    "interfaceAudit": {
      "mode": "error"
    }
  },
  "annotationsSvg": "<g><rect x=\"53\" y=\"1116\" width=\"568\" height=\"198\" rx=\"26\" fill=\"#050a38\" data-annotation-clearance=\"true\"/>\n<text x=\"337\" y=\"1164\" text-anchor=\"middle\" font-size=\"31\" font-weight=\"800\" fill=\"#ffffff\">Paramount+</text>\n<text x=\"281\" y=\"1206\" text-anchor=\"end\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">Subscribers</text><text x=\"288\" y=\"1206\" text-anchor=\"start\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"paramount_plus_subscribers\">82.2M</text><text x=\"382\" y=\"1206\" text-anchor=\"start\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">(+0.6M Q/Q)</text>\n<text x=\"286\" y=\"1248\" text-anchor=\"end\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">ARPU</text><text x=\"293\" y=\"1248\" text-anchor=\"start\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"paramount_plus_arpu_growth\">+14%</text><text x=\"377\" y=\"1248\" text-anchor=\"start\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">Y/Y</text>\n<text x=\"271\" y=\"1290\" text-anchor=\"end\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">Revenue</text><text x=\"278\" y=\"1290\" text-anchor=\"start\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"paramount_plus_revenue\">$2.1B</text><text x=\"361\" y=\"1290\" text-anchor=\"start\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">(+21% Y/Y)</text>\n<text x=\"116\" y=\"1348\" text-anchor=\"start\" font-size=\"28\" font-weight=\"400\" fill=\"#666666\">ARPU = Average Revenue Per User</text>\n</g>",
  "rasterAnnotations": [
    {
      "key": "company-wordmark",
      "href": "data/assets/raster-annotations/paramount/company-wordmark.png",
      "x": 788,
      "y": 242,
      "width": 680,
      "height": 211,
      "clearance": true
    },
    {
      "key": "business-direct-to-consumer-cluster",
      "href": "data/assets/raster-annotations/paramount/business-direct-to-consumer-cluster.png",
      "x": 19,
      "y": 281,
      "width": 191,
      "height": 199,
      "clearance": true
    },
    {
      "key": "business-filmed-entertainment-cluster",
      "href": "data/assets/raster-annotations/paramount/business-filmed-entertainment-cluster.png",
      "x": 37,
      "y": 599,
      "width": 176,
      "height": 131,
      "clearance": true
    },
    {
      "key": "business-tv-media-cluster",
      "href": "data/assets/raster-annotations/paramount/business-tv-media-cluster.png",
      "x": 24,
      "y": 929,
      "width": 181,
      "height": 151,
      "clearance": true
    }
  ],
  "layout": {
    "scale": 58,
    "nodes": {
      "direct_to_consumer": {
        "x": 443,
        "y": 385,
        "width": 72,
        "height": 145
      },
      "studios": {
        "x": 443,
        "y": 681,
        "width": 72,
        "height": 87
      },
      "tv_media": {
        "x": 443,
        "y": 918,
        "width": 72,
        "height": 175
      },
      "segment_revenue": {
        "x": 910,
        "y": 541,
        "width": 72,
        "height": 407
      },
      "revenue": {
        "x": 1377,
        "y": 622,
        "width": 72,
        "height": 406
      },
      "eliminations": {
        "x": 1377,
        "y": 1137.5,
        "width": 72,
        "height": 2
      },
      "operating_profit": {
        "x": 1844,
        "y": 546,
        "width": 72,
        "height": 21
      },
      "operating_expenses": {
        "x": 1844,
        "y": 724,
        "width": 72,
        "height": 385
      },
      "net_profit": {
        "x": 2311,
        "y": 451,
        "width": 73,
        "height": 6
      },
      "other": {
        "x": 2311,
        "y": 621,
        "width": 73,
        "height": 16
      },
      "operating": {
        "x": 2311,
        "y": 765,
        "width": 73,
        "height": 269
      },
      "sga": {
        "x": 2311,
        "y": 1110,
        "width": 73,
        "height": 83
      },
      "amortization": {
        "x": 2311,
        "y": 1263,
        "width": 73,
        "height": 22
      },
      "restructuring": {
        "x": 2311,
        "y": 1364,
        "width": 73,
        "height": 12
      }
    },
    "labels": {
      "direct_to_consumer": {
        "blocks": [
          {
            "x": 477,
            "top": 289,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "$value",
                "size": 40,
                "weight": 400,
                "color": "#060a39"
              },
              {
                "text": "+11% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 420,
            "top": 392,
            "anchor": "end",
            "lineGap": 8,
            "lines": [
              {
                "text": "Direct to",
                "size": 40,
                "weight": 800,
                "color": "#060a39"
              },
              {
                "text": "consumer",
                "size": 40,
                "weight": 800,
                "color": "#060a39"
              }
            ],
            "semanticRole": "reference-offset-side-label"
          },
          {
            "x": 420,
            "top": 495,
            "anchor": "end",
            "lineGap": 8,
            "lines": [
              {
                "text": "9% adj. margin",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "studios": {
        "blocks": [
          {
            "x": 474,
            "top": 584,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "$value",
                "size": 40,
                "weight": 400,
                "color": "#060a39"
              },
              {
                "text": "+23% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 420,
            "top": 705,
            "anchor": "end",
            "lineGap": 8,
            "lines": [
              {
                "text": "Studios",
                "size": 40,
                "weight": 800,
                "color": "#060a39"
              }
            ],
            "semanticRole": "reference-offset-side-label"
          },
          {
            "x": 420,
            "top": 757,
            "anchor": "end",
            "lineGap": 8,
            "lines": [
              {
                "text": "9% adj. margin",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "tv_media": {
        "blocks": [
          {
            "x": 477,
            "top": 823,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "$value",
                "size": 40,
                "weight": 400,
                "color": "#060a39"
              },
              {
                "text": "(7%) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 425,
            "top": 969,
            "anchor": "end",
            "lineGap": 8,
            "lines": [
              {
                "text": "TV Media",
                "size": 40,
                "weight": 800,
                "color": "#060a39"
              }
            ],
            "semanticRole": "reference-offset-side-label"
          },
          {
            "x": 425,
            "top": 1023,
            "anchor": "end",
            "lineGap": 8,
            "lines": [
              {
                "text": "34% adj. margin",
                "size": 27,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "segment_revenue": {
        "blocks": []
      },
      "revenue": {
        "blocks": [
          {
            "x": 1406,
            "top": 475,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800,
                "color": "#060a39"
              },
              {
                "text": "$value",
                "size": 40,
                "weight": 400,
                "color": "#060a39"
              },
              {
                "text": "+5% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "eliminations": {
        "blocks": [
          {
            "x": 1413,
            "top": 1157,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Eliminations",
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
            "x": 1880,
            "top": 359,
            "anchor": "middle",
            "lineGap": 10,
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
                "text": "5% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "+0pp Y/Y",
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
            "x": 1875,
            "top": 1126,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Costs and",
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
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2504,
            "top": 385,
            "anchor": "middle",
            "lineGap": 10,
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
                "text": "1% margin",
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
      "other": {
        "blocks": [
          {
            "x": 2504,
            "top": 601,
            "anchor": "middle",
            "lineGap": 10,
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
      "operating": {
        "blocks": [
          {
            "x": 2504,
            "top": 864,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Operating",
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
            ]
          }
        ]
      },
      "sga": {
        "blocks": [
          {
            "x": 2504,
            "top": 1117,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "SG&A",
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
      "amortization": {
        "blocks": [
          {
            "x": 2504,
            "top": 1232,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Amortization",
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
      "restructuring": {
        "blocks": [
          {
            "x": 2504,
            "top": 1316,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Restructuring",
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
      }
    }
  },
  "nodes": [
    {
      "id": "direct_to_consumer",
      "col": 0,
      "order": 0,
      "type": "source",
      "label": "Direct to consumer",
      "value": 2.51,
      "notes": [
        "+11% Y/Y",
        "9% adj. margin"
      ],
      "color": "#060a39",
      "labelColor": "#060a39",
      "linkTint": "#888a9f"
    },
    {
      "id": "studios",
      "col": 0,
      "order": 1,
      "type": "source",
      "label": "Studios",
      "value": 1.496,
      "notes": [
        "+23% Y/Y",
        "9% adj. margin"
      ],
      "color": "#060a39",
      "labelColor": "#060a39",
      "linkTint": "#888a9f"
    },
    {
      "id": "tv_media",
      "col": 0,
      "order": 2,
      "type": "source",
      "label": "TV Media",
      "value": 3.024,
      "notes": [
        "(7%) Y/Y",
        "34% adj. margin"
      ],
      "color": "#060a39",
      "labelColor": "#060a39",
      "linkTint": "#888a9f"
    },
    {
      "id": "segment_revenue",
      "col": 1,
      "order": 3,
      "type": "hub",
      "label": "",
      "value": 7.03,
      "notes": [],
      "color": "#060a39",
      "labelColor": "#060a39",
      "linkTint": "#888a9f"
    },
    {
      "id": "revenue",
      "col": 2,
      "order": 4,
      "type": "hub",
      "label": "Revenue",
      "value": 7.025,
      "notes": [
        "+5% Y/Y"
      ],
      "color": "#060a39",
      "labelColor": "#060a39",
      "linkTint": "#888a9f"
    },
    {
      "id": "eliminations",
      "col": 2,
      "order": 5,
      "type": "cost",
      "label": "Eliminations",
      "value": -0.005,
      "notes": [],
      "color": "#e08585",
      "labelColor": "#941100",
      "linkTint": "#e08585",
      "valueText": "($5M)"
    },
    {
      "id": "operating_profit",
      "col": 3,
      "order": 6,
      "type": "profit",
      "label": "Operating profit",
      "value": 0.368,
      "notes": [
        "5% margin",
        "+0pp Y/Y"
      ],
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "linkTint": "#99cd99"
    },
    {
      "id": "operating_expenses",
      "col": 3,
      "order": 7,
      "type": "cost",
      "label": "Costs and expenses",
      "value": 6.657,
      "notes": [],
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    },
    {
      "id": "net_profit",
      "col": 4,
      "order": 8,
      "type": "profit",
      "label": "Net profit",
      "value": 0.073,
      "notes": [
        "1% margin",
        "(1pp) Y/Y"
      ],
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "linkTint": "#99cd99"
    },
    {
      "id": "other",
      "col": 4,
      "order": 9,
      "type": "cost",
      "label": "Other",
      "value": 0.295,
      "notes": [],
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    },
    {
      "id": "operating",
      "col": 4,
      "order": 10,
      "type": "cost",
      "label": "Operating",
      "value": 4.656,
      "notes": [],
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    },
    {
      "id": "sga",
      "col": 4,
      "order": 11,
      "type": "cost",
      "label": "SG&A",
      "value": 1.443,
      "notes": [],
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    },
    {
      "id": "amortization",
      "col": 4,
      "order": 12,
      "type": "cost",
      "label": "Amortization",
      "value": 0.371,
      "notes": [],
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    },
    {
      "id": "restructuring",
      "col": 4,
      "order": 13,
      "type": "cost",
      "label": "Restructuring",
      "value": 0.187,
      "notes": [],
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    }
  ],
  "links": [
    {
      "source": "direct_to_consumer",
      "target": "segment_revenue",
      "value": 2.51,
      "y0": 457.5,
      "y1": 613.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#888a9f",
      "width": 145
    },
    {
      "source": "studios",
      "target": "segment_revenue",
      "value": 1.496,
      "y0": 724.5,
      "y1": 729.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#888a9f",
      "width": 87
    },
    {
      "source": "tv_media",
      "target": "segment_revenue",
      "value": 3.024,
      "y0": 1005.5,
      "y1": 860.5,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#888a9f",
      "width": 175
    },
    {
      "source": "segment_revenue",
      "target": "revenue",
      "value": 7.025,
      "y0": 743.5,
      "y1": 825.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#888a9f",
      "sourceWidth": 405,
      "targetWidth": 406
    },
    {
      "source": "segment_revenue",
      "target": "eliminations",
      "value": 0.005,
      "y0": 947.0,
      "y1": 1138.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "width": 2
    },
    {
      "source": "revenue",
      "target": "operating_profit",
      "value": 0.368,
      "y0": 633.0,
      "y1": 556.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99",
      "sourceWidth": 22,
      "targetWidth": 21
    },
    {
      "source": "revenue",
      "target": "operating_expenses",
      "value": 6.657,
      "y0": 836.0,
      "y1": 916.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "sourceWidth": 384,
      "targetWidth": 385
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 0.073,
      "y0": 549.0,
      "y1": 454.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99",
      "width": 6
    },
    {
      "source": "operating_profit",
      "target": "other",
      "value": 0.295,
      "y0": 559.5,
      "y1": 629.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "sourceWidth": 15,
      "targetWidth": 16
    },
    {
      "source": "operating_expenses",
      "target": "operating",
      "value": 4.656,
      "y0": 858.5,
      "y1": 899.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "width": 269
    },
    {
      "source": "operating_expenses",
      "target": "sga",
      "value": 1.443,
      "y0": 1035.0,
      "y1": 1151.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "sourceWidth": 84,
      "targetWidth": 83
    },
    {
      "source": "operating_expenses",
      "target": "amortization",
      "value": 0.371,
      "y0": 1088.0,
      "y1": 1274.0,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "width": 22
    },
    {
      "source": "operating_expenses",
      "target": "restructuring",
      "value": 0.187,
      "y0": 1104.0,
      "y1": 1370.0,
      "sourceOrder": 3,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "sourceWidth": 10,
      "targetWidth": 12
    }
  ],
  "operatingMetrics": [
    {
      "id": "paramount_plus_subscribers",
      "value": "82200000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "82.2M"
    },
    {
      "id": "paramount_plus_arpu_growth",
      "value": "14",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "+14%"
    },
    {
      "id": "paramount_plus_revenue",
      "value": "2.1",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$2.1B"
    }
  ],
  "i18n": {
    "preservedAnnotationText": [
      "Paramount+",
      "ARPU"
    ],
    "zh": {
      "name": "Paramount · 2026 财年第三季度",
      "meta": {
        "title": "Paramount 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月 30 日的季度",
        "titleTextLength": 1900
      },
      "nodes": {
        "direct_to_consumer": {
          "label": "直接面向消费者",
          "notes": [
            "同比 +11%",
            "调整后利润率 9%"
          ]
        },
        "studios": {
          "label": "制片业务",
          "notes": [
            "同比 +23%",
            "调整后利润率 9%"
          ]
        },
        "tv_media": {
          "label": "电视媒体",
          "notes": [
            "同比 (7%)",
            "调整后利润率 34%"
          ]
        },
        "segment_revenue": {
          "label": "",
          "notes": []
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +5%"
          ]
        },
        "eliminations": {
          "label": "抵销",
          "notes": []
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 5%",
            "同比 +0 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "成本和费用",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 1%",
            "同比 (1 个百分点)"
          ]
        },
        "other": {
          "label": "其他",
          "notes": []
        },
        "operating": {
          "label": "运营成本",
          "notes": []
        },
        "sga": {
          "label": "销售、一般及行政",
          "notes": []
        },
        "amortization": {
          "label": "摊销",
          "notes": []
        },
        "restructuring": {
          "label": "重组",
          "notes": []
        }
      },
      "annotationsSvg": "<g><rect x=\"53\" y=\"1116\" width=\"568\" height=\"198\" rx=\"26\" fill=\"#050a38\" data-annotation-clearance=\"true\"/>\n<text x=\"337\" y=\"1164\" text-anchor=\"middle\" font-size=\"31\" font-weight=\"800\" fill=\"#ffffff\">Paramount+</text>\n<text x=\"281\" y=\"1206\" text-anchor=\"end\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">订阅用户</text><text x=\"288\" y=\"1206\" text-anchor=\"start\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"paramount_plus_subscribers\">82.2M</text><text x=\"382\" y=\"1206\" text-anchor=\"start\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">（环比 +60 万）</text>\n<text x=\"286\" y=\"1248\" text-anchor=\"end\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">ARPU</text><text x=\"293\" y=\"1248\" text-anchor=\"start\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"paramount_plus_arpu_growth\">+14%</text><text x=\"377\" y=\"1248\" text-anchor=\"start\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">同比</text>\n<text x=\"271\" y=\"1290\" text-anchor=\"end\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">收入</text><text x=\"278\" y=\"1290\" text-anchor=\"start\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"paramount_plus_revenue\">$2.1B</text><text x=\"361\" y=\"1290\" text-anchor=\"start\" font-size=\"30\" font-weight=\"400\" fill=\"#ffffff\">（同比 +21%）</text>\n<text x=\"116\" y=\"1348\" text-anchor=\"start\" font-size=\"28\" font-weight=\"400\" fill=\"#666666\">ARPU = 每用户平均收入</text>\n</g>",
      "layout": {
        "labels": {
          "direct_to_consumer": {
            "blocks": [
              {
                "x": 477,
                "top": 289,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400,
                    "color": "#060a39"
                  },
                  {
                    "text": "同比 +11%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 420,
                "top": 392,
                "anchor": "end",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "直接面向",
                    "size": 40,
                    "weight": 800,
                    "color": "#060a39"
                  },
                  {
                    "text": "消费者",
                    "size": 40,
                    "weight": 800,
                    "color": "#060a39"
                  }
                ],
                "semanticRole": "reference-offset-side-label"
              },
              {
                "x": 420,
                "top": 495,
                "anchor": "end",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "调整后利润率 9%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "studios": {
            "blocks": [
              {
                "x": 474,
                "top": 584,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400,
                    "color": "#060a39"
                  },
                  {
                    "text": "同比 +23%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 420,
                "top": 705,
                "anchor": "end",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "制片业务",
                    "size": 40,
                    "weight": 800,
                    "color": "#060a39"
                  }
                ],
                "semanticRole": "reference-offset-side-label"
              },
              {
                "x": 420,
                "top": 757,
                "anchor": "end",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "调整后利润率 9%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "tv_media": {
            "blocks": [
              {
                "x": 477,
                "top": 823,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400,
                    "color": "#060a39"
                  },
                  {
                    "text": "同比 (7%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 425,
                "top": 969,
                "anchor": "end",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "电视媒体",
                    "size": 40,
                    "weight": 800,
                    "color": "#060a39"
                  }
                ],
                "semanticRole": "reference-offset-side-label"
              },
              {
                "x": 425,
                "top": 1023,
                "anchor": "end",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "调整后利润率 34%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "segment_revenue": {
            "blocks": []
          },
          "revenue": {
            "blocks": [
              {
                "x": 1406,
                "top": 475,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#060a39"
                  },
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400,
                    "color": "#060a39"
                  },
                  {
                    "text": "同比 +5%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "eliminations": {
            "blocks": [
              {
                "x": 1413,
                "top": 1157,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "抵销",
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
                "x": 1880,
                "top": 359,
                "anchor": "middle",
                "lineGap": 10,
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
                    "text": "利润率 5%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 +0 个百分点",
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
                "x": 1875,
                "top": 1126,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "成本和",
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
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2504,
                "top": 385,
                "anchor": "middle",
                "lineGap": 10,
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
                    "text": "利润率 1%",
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
          "other": {
            "blocks": [
              {
                "x": 2504,
                "top": 601,
                "anchor": "middle",
                "lineGap": 10,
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
          "operating": {
            "blocks": [
              {
                "x": 2504,
                "top": 864,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "运营成本",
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
                ]
              }
            ]
          },
          "sga": {
            "blocks": [
              {
                "x": 2504,
                "top": 1117,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "销售、一般及行政",
                    "size": 29,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 29,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "amortization": {
            "blocks": [
              {
                "x": 2504,
                "top": 1232,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "摊销",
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
          "restructuring": {
            "blocks": [
              {
                "x": 2504,
                "top": 1316,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "重组",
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
          }
        }
      }
    }
  }
};
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
