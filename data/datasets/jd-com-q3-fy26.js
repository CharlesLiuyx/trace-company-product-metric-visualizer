(function () {
  window.DATASETS = window.DATASETS || [];
  const d = {
  "key": "jd-com-q3-fy26",
  "name": "JD.com · Q3 FY26",
  "company": "JD.com",
  "meta": {
    "company": "JD.com",
    "title": "JD.com Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/jd-com-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1328.29,
    "titleY": 203,
    "titleSize": 128,
    "titleWeight": 800,
    "titleTextLength": 2161.73,
    "hidePeriodStamp": true
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "nodeWidth": 72.5,
    "allowRasterAnnotations": true,
    "titleColor": "#155077",
    "subtitleColor": "#686868",
    "noteColor": "#686868",
    "palette": {
      "source": {
        "node": "#666666",
        "label": "#5e5e5e"
      },
      "hub": {
        "node": "#666666",
        "label": "#5e5e5e"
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
      "source": "#b3b3b3",
      "hub": "#b3b3b3",
      "profit": "#99cd99",
      "cost": "#e08585"
    },
    "linkOpacity": 1,
    "type": {
      "name": 39,
      "value": 38,
      "note": 28,
      "lineGap": 7
    },
    "interfaceAudit": {
      "mode": "error"
    }
  },
  "nodes": [
    {
      "id": "jd_retail",
      "col": 0,
      "order": 0,
      "type": "source",
      "label": "JD Retail",
      "value": 38.477,
      "notes": [
        "+3% Y/Y",
        "6% operating margin",
        "(0pp) Y/Y"
      ]
    },
    {
      "id": "jd_logistics",
      "col": 0,
      "order": 1,
      "type": "source",
      "label": "JD Logistics",
      "value": 9.539,
      "notes": [
        "+16% Y/Y",
        "3% operating margin",
        "+1pp Y/Y"
      ]
    },
    {
      "id": "new_businesses",
      "col": 0,
      "order": 2,
      "type": "source",
      "label": "New businesses",
      "value": 1.168,
      "notes": [
        "(50%) Y/Y",
        "(123%) operating margin",
        "(22pp) Y/Y"
      ]
    },
    {
      "id": "gross_revenue",
      "col": 1,
      "order": 0,
      "type": "hub",
      "label": "",
      "value": 49.184
    },
    {
      "id": "revenue",
      "col": 2,
      "order": 0,
      "type": "hub",
      "label": "Revenue",
      "value": 46.177,
      "notes": [
        "+4% Y/Y"
      ]
    },
    {
      "id": "intersegment_eliminations",
      "col": 2,
      "order": 1,
      "type": "cost",
      "label": [
        "Intrasegment",
        "eliminations"
      ],
      "value": 3.007
    },
    {
      "id": "gross_profit",
      "col": 3,
      "order": 0,
      "type": "profit",
      "label": "Gross profit",
      "value": 8.347,
      "notes": [
        "18% margin",
        "+1pp Y/Y"
      ]
    },
    {
      "id": "cost_of_revenue",
      "col": 3,
      "order": 1,
      "type": "cost",
      "label": [
        "Cost of",
        "revenue"
      ],
      "value": 37.83
    },
    {
      "id": "operating_profit",
      "col": 4,
      "order": 0,
      "type": "profit",
      "label": "Operating profit",
      "value": 0.769,
      "notes": [
        "2% margin",
        "+2pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "col": 4,
      "order": 1,
      "type": "cost",
      "label": [
        "Operating",
        "expenses"
      ],
      "value": 7.578
    },
    {
      "id": "other_income",
      "col": 5,
      "order": 0,
      "type": "profit",
      "label": "Other",
      "value": 0.568
    },
    {
      "id": "net_profit",
      "col": 6,
      "order": 0,
      "type": "profit",
      "label": "Net profit",
      "value": 1.093,
      "notes": [
        "2% marginpp Y/Y"
      ]
    },
    {
      "id": "tax",
      "col": 6,
      "order": 1,
      "type": "cost",
      "label": "Tax",
      "value": 0.244
    },
    {
      "id": "fulfillment",
      "col": 6,
      "order": 2,
      "type": "cost",
      "label": "Fulfillment",
      "value": 3.526
    },
    {
      "id": "marketing",
      "col": 6,
      "order": 3,
      "type": "cost",
      "label": "Marketing",
      "value": 2.317
    },
    {
      "id": "rnd",
      "col": 6,
      "order": 4,
      "type": "cost",
      "label": "R&D",
      "value": 1.153
    },
    {
      "id": "ga",
      "col": 6,
      "order": 5,
      "type": "cost",
      "label": [
        "General &",
        "admin"
      ],
      "value": 0.499
    },
    {
      "id": "other_operating",
      "col": 6,
      "order": 6,
      "type": "cost",
      "label": "Other",
      "value": 0.083,
      "color": "#eed3e6"
    }
  ],
  "links": [
    {
      "source": "jd_retail",
      "target": "gross_revenue",
      "value": 38.477,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 313,
      "targetWidth": 313
    },
    {
      "source": "jd_logistics",
      "target": "gross_revenue",
      "value": 9.539,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 79,
      "targetWidth": 78
    },
    {
      "source": "new_businesses",
      "target": "gross_revenue",
      "value": 1.168,
      "sourceOrder": 0,
      "targetOrder": 2,
      "sourceWidth": 10,
      "targetWidth": 9
    },
    {
      "source": "gross_revenue",
      "target": "revenue",
      "value": 46.177,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 375.5,
      "targetWidth": 375
    },
    {
      "source": "gross_revenue",
      "target": "intersegment_eliminations",
      "value": 3.007,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 24.5,
      "targetWidth": 25
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 8.347,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 67,
      "targetWidth": 68
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 37.83,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 308,
      "targetWidth": 308
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 0.769,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 6,
      "targetWidth": 6
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 7.578,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 62,
      "targetWidth": 61.5
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 0.525,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 3.7,
      "targetWidth": 4.5
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 0.244,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 2.3,
      "targetWidth": 2.5
    },
    {
      "source": "other_income",
      "target": "net_profit",
      "value": 0.568,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 4.5,
      "targetWidth": 4.5,
      "curve": {
        "c1x": 2238,
        "c2x": 2265
      }
    },
    {
      "source": "operating_expenses",
      "target": "fulfillment",
      "value": 3.526,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 28.9,
      "targetWidth": 29.0
    },
    {
      "source": "operating_expenses",
      "target": "marketing",
      "value": 2.317,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 19,
      "targetWidth": 19.0
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 1.153,
      "sourceOrder": 2,
      "targetOrder": 0,
      "sourceWidth": 9.5,
      "targetWidth": 10.0
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 0.499,
      "sourceOrder": 3,
      "targetOrder": 0,
      "sourceWidth": 3.1,
      "targetWidth": 5.0
    },
    {
      "source": "operating_expenses",
      "target": "other_operating",
      "value": 0.083,
      "sourceOrder": 4,
      "targetOrder": 0,
      "sourceWidth": 1,
      "targetWidth": 1.5
    }
  ],
  "rasterAnnotations": [
    {
      "key": "company-wordmark",
      "href": "data/assets/raster-annotations/jd-com/company-wordmark.png",
      "x": 679.98,
      "y": 238.29,
      "width": 300.39,
      "height": 235.3
    },
    {
      "key": "business-retail-jdcom",
      "href": "data/assets/raster-annotations/jd-com/business-retail-jdcom.png",
      "x": 197.23,
      "y": 691.8,
      "width": 200.36,
      "height": 76.95
    },
    {
      "key": "business-jd-health",
      "href": "data/assets/raster-annotations/jd-com/business-jd-health.png",
      "x": 138.61,
      "y": 774.13,
      "width": 249.33,
      "height": 71.46
    },
    {
      "key": "business-logistics",
      "href": "data/assets/raster-annotations/jd-com/business-logistics.png",
      "x": 76.21,
      "y": 945.43,
      "width": 296.24,
      "height": 74.41
    },
    {
      "key": "business-new-businesses-cluster",
      "href": "data/assets/raster-annotations/jd-com/business-new-businesses-cluster.png",
      "x": 45.15,
      "y": 1112.08,
      "width": 342.96,
      "height": 88.3
    }
  ],
  "layout": {
    "scale": 8.14,
    "nodes": {
      "jd_retail": {
        "x": 413,
        "y": 526,
        "width": 72.5,
        "height": 313
      },
      "jd_logistics": {
        "x": 413,
        "y": 989,
        "width": 72.5,
        "height": 79
      },
      "new_businesses": {
        "x": 413,
        "y": 1218,
        "width": 72.5,
        "height": 10
      },
      "gross_revenue": {
        "x": 787,
        "y": 640,
        "width": 72.5,
        "height": 400
      },
      "revenue": {
        "x": 1161,
        "y": 557,
        "width": 72.5,
        "height": 375
      },
      "intersegment_eliminations": {
        "x": 1161,
        "y": 1082,
        "width": 72.5,
        "height": 25
      },
      "gross_profit": {
        "x": 1535,
        "y": 477,
        "width": 72.5,
        "height": 68
      },
      "cost_of_revenue": {
        "x": 1535,
        "y": 716,
        "width": 72.5,
        "height": 308
      },
      "operating_profit": {
        "x": 1908,
        "y": 396,
        "width": 72.5,
        "height": 6
      },
      "operating_expenses": {
        "x": 1908,
        "y": 568.5,
        "width": 72.5,
        "height": 61.5
      },
      "other_income": {
        "x": 2156,
        "y": 362.5,
        "width": 72.5,
        "height": 4.5
      },
      "net_profit": {
        "x": 2281,
        "y": 308,
        "width": 72.5,
        "height": 9
      },
      "tax": {
        "x": 2281,
        "y": 526.5,
        "width": 72.5,
        "height": 2.5
      },
      "fulfillment": {
        "x": 2281,
        "y": 749.5,
        "width": 72.5,
        "height": 29.0
      },
      "marketing": {
        "x": 2281,
        "y": 917.5,
        "width": 72.5,
        "height": 19.0
      },
      "rnd": {
        "x": 2281,
        "y": 1055.5,
        "width": 72.5,
        "height": 10.0
      },
      "ga": {
        "x": 2281,
        "y": 1188.5,
        "width": 72.5,
        "height": 5.0
      },
      "other_operating": {
        "x": 2281,
        "y": 1317.5,
        "width": 72.5,
        "height": 1.5
      }
    },
    "labels": {
      "gross_revenue": {
        "blocks": []
      },
      "revenue": {
        "blocks": [
          {
            "x": 1195.46,
            "top": 411.51,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800,
                "color": "#5e5e5e"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#5e5e5e"
              },
              {
                "text": "+4% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#686868"
              }
            ]
          }
        ]
      },
      "intersegment_eliminations": {
        "blocks": [
          {
            "x": 1196.76,
            "top": 1121.23,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Intrasegment",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "eliminations",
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
      "gross_profit": {
        "blocks": [
          {
            "x": 1573.11,
            "top": 294.31,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Gross profit",
                "size": 40,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#008f51"
              },
              {
                "text": "18% margin",
                "size": 28,
                "weight": 400,
                "color": "#686868"
              },
              {
                "text": "+1pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#686868"
              }
            ]
          }
        ]
      },
      "cost_of_revenue": {
        "blocks": [
          {
            "x": 1571.81,
            "top": 1040.49,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Cost of",
                "size": 40,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "revenue",
                "size": 40,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 39,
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
            "x": 1944.25,
            "top": 210.96,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating profit",
                "size": 40,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#008f51"
              },
              {
                "text": "2% margin",
                "size": 28,
                "weight": 400,
                "color": "#686868"
              },
              {
                "text": "+2pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#686868"
              }
            ]
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1942.95,
            "top": 647.22,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "expenses",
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
      "other_income": {
        "blocks": [
          {
            "x": 2192.98,
            "top": 385.46,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Other",
                "size": 32,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 32,
                "weight": 400,
                "color": "#008f51"
              }
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2474.27,
            "top": 268.26,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Net profit",
                "size": 40,
                "weight": 800,
                "color": "#008f51"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#008f51"
              },
              {
                "text": "2% marginpp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#686868"
              }
            ]
          }
        ]
      },
      "tax": {
        "blocks": [
          {
            "x": 2474.27,
            "top": 493.55,
            "anchor": "middle",
            "lineGap": 8,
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
      "fulfillment": {
        "blocks": [
          {
            "x": 2474.27,
            "top": 726.65,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Fulfillment",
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
      "marketing": {
        "blocks": [
          {
            "x": 2474.27,
            "top": 890.74,
            "anchor": "middle",
            "lineGap": 8,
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
              }
            ]
          }
        ]
      },
      "rnd": {
        "blocks": [
          {
            "x": 2474.27,
            "top": 1022.26,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "R&D",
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
      "ga": {
        "blocks": [
          {
            "x": 2474.27,
            "top": 1131.65,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "General &",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "admin",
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
      "other_operating": {
        "blocks": [
          {
            "x": 2474.27,
            "top": 1281.41,
            "anchor": "middle",
            "lineGap": 8,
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
      "jd_retail": {
        "blocks": [
          {
            "x": 450.58,
            "top": 433.65,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#5e5e5e"
              },
              {
                "text": "+3% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#686868"
              }
            ]
          },
          {
            "x": 371.14,
            "top": 535.22,
            "anchor": "end",
            "lineGap": 8,
            "lines": [
              {
                "text": "JD Retail",
                "size": 39,
                "weight": 800,
                "color": "#5e5e5e"
              },
              {
                "text": "6% operating margin",
                "size": 28,
                "weight": 400,
                "color": "#686868"
              },
              {
                "text": "(0pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#686868"
              }
            ],
            "semanticRole": "top-aligned-side-label"
          }
        ]
      },
      "jd_logistics": {
        "blocks": [
          {
            "x": 446.67,
            "top": 895.95,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#5e5e5e"
              },
              {
                "text": "+16% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#686868"
              }
            ]
          },
          {
            "x": 365.93,
            "top": 1018.36,
            "anchor": "end",
            "lineGap": 8,
            "lines": [
              {
                "text": "3% operating margin",
                "size": 28,
                "weight": 400,
                "color": "#686868"
              },
              {
                "text": "+1pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#686868"
              }
            ]
          }
        ]
      },
      "new_businesses": {
        "blocks": [
          {
            "x": 447.97,
            "top": 1125.14,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#5e5e5e"
              },
              {
                "text": "(50%) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#686868"
              }
            ]
          },
          {
            "x": 384.16,
            "top": 1194.16,
            "anchor": "end",
            "lineGap": 8,
            "lines": [
              {
                "text": "New businesses",
                "size": 39,
                "weight": 800,
                "color": "#5e5e5e"
              },
              {
                "text": "(123%) operating margin",
                "size": 28,
                "weight": 400,
                "color": "#686868"
              },
              {
                "text": "(22pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#686868"
              }
            ],
            "semanticRole": "top-aligned-side-label"
          }
        ]
      }
    }
  },
  "i18n": {
    "zh": {
      "name": "JD.com · 2026 财年第三季度",
      "meta": {
        "title": "JD.com 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": ""
      },
      "nodes": {
        "jd_retail": {
          "label": "京东零售",
          "notes": [
            "同比 +3%",
            "营业利润率 6%",
            "同比 (0 个百分点)"
          ]
        },
        "jd_logistics": {
          "label": "京东物流",
          "notes": [
            "同比 +16%",
            "营业利润率 3%",
            "同比 +1 个百分点"
          ]
        },
        "new_businesses": {
          "label": "新业务",
          "notes": [
            "同比 (50%)",
            "营业利润率 (123%)",
            "同比 (22 个百分点)"
          ]
        },
        "gross_revenue": {
          "label": ""
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +4%"
          ]
        },
        "intersegment_eliminations": {
          "label": "分部间抵销"
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 18%",
            "同比 +1 个百分点"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本"
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 2%",
            "同比 +2 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "运营费用"
        },
        "other_income": {
          "label": "其他"
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "2%（净利率，同比缺数）"
          ]
        },
        "tax": {
          "label": "所得税"
        },
        "fulfillment": {
          "label": "履约"
        },
        "marketing": {
          "label": "营销"
        },
        "rnd": {
          "label": "研发"
        },
        "ga": {
          "label": "管理费用"
        },
        "other_operating": {
          "label": "其他"
        }
      },
      "layout": {
        "labels": {
          "gross_revenue": {
            "blocks": []
          },
          "revenue": {
            "blocks": [
              {
                "x": 1195.46,
                "top": 411.51,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#5e5e5e"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#5e5e5e"
                  },
                  {
                    "text": "同比 +4%",
                    "size": 28,
                    "weight": 400,
                    "color": "#686868"
                  }
                ]
              }
            ]
          },
          "intersegment_eliminations": {
            "blocks": [
              {
                "x": 1196.76,
                "top": 1121.23,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "分部间",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "抵销",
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
          "gross_profit": {
            "blocks": [
              {
                "x": 1573.11,
                "top": 294.31,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 40,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#008f51"
                  },
                  {
                    "text": "利润率 18%",
                    "size": 28,
                    "weight": 400,
                    "color": "#686868"
                  },
                  {
                    "text": "同比 +1 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#686868"
                  }
                ]
              }
            ]
          },
          "cost_of_revenue": {
            "blocks": [
              {
                "x": 1571.81,
                "top": 1040.49,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "成本",
                    "size": 40,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 39,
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
                "x": 1944.25,
                "top": 210.96,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 40,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#008f51"
                  },
                  {
                    "text": "利润率 2%",
                    "size": 28,
                    "weight": 400,
                    "color": "#686868"
                  },
                  {
                    "text": "同比 +2 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#686868"
                  }
                ]
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "x": 1942.95,
                "top": 647.22,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "运营",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "费用",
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
          "other_income": {
            "blocks": [
              {
                "x": 2192.98,
                "top": 385.46,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "其他",
                    "size": 32,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 32,
                    "weight": 400,
                    "color": "#008f51"
                  }
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2489.89,
                "top": 268.26,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 40,
                    "weight": 800,
                    "color": "#008f51"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#008f51"
                  },
                  {
                    "text": "2%（净利率，同比缺数）",
                    "size": 21,
                    "weight": 400,
                    "color": "#686868"
                  }
                ]
              }
            ]
          },
          "tax": {
            "blocks": [
              {
                "x": 2474.27,
                "top": 493.55,
                "anchor": "middle",
                "lineGap": 8,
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
          "fulfillment": {
            "blocks": [
              {
                "x": 2474.27,
                "top": 726.65,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "履约",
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
          "marketing": {
            "blocks": [
              {
                "x": 2474.27,
                "top": 890.74,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营销",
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
          "rnd": {
            "blocks": [
              {
                "x": 2474.27,
                "top": 1022.26,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "研发",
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
          "ga": {
            "blocks": [
              {
                "x": 2474.27,
                "top": 1131.65,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "一般及",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "行政",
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
          "other_operating": {
            "blocks": [
              {
                "x": 2474.27,
                "top": 1281.41,
                "anchor": "middle",
                "lineGap": 8,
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
          "jd_retail": {
            "blocks": [
              {
                "x": 450.58,
                "top": 433.65,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#5e5e5e"
                  },
                  {
                    "text": "同比 +3%",
                    "size": 27,
                    "weight": 400,
                    "color": "#686868"
                  }
                ]
              },
              {
                "x": 371.14,
                "top": 535.22,
                "anchor": "end",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "京东零售",
                    "size": 39,
                    "weight": 800,
                    "color": "#5e5e5e"
                  },
                  {
                    "text": "营业利润率 6%",
                    "size": 28,
                    "weight": 400,
                    "color": "#686868"
                  },
                  {
                    "text": "同比 (0 个百分点)",
                    "size": 28,
                    "weight": 400,
                    "color": "#686868"
                  }
                ],
                "semanticRole": "top-aligned-side-label"
              }
            ]
          },
          "jd_logistics": {
            "blocks": [
              {
                "x": 446.67,
                "top": 895.95,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#5e5e5e"
                  },
                  {
                    "text": "同比 +16%",
                    "size": 27,
                    "weight": 400,
                    "color": "#686868"
                  }
                ]
              },
              {
                "x": 365.93,
                "top": 1018.36,
                "anchor": "end",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业利润率 3%",
                    "size": 28,
                    "weight": 400,
                    "color": "#686868"
                  },
                  {
                    "text": "同比 +1 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#686868"
                  }
                ]
              }
            ]
          },
          "new_businesses": {
            "blocks": [
              {
                "x": 447.97,
                "top": 1125.14,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#5e5e5e"
                  },
                  {
                    "text": "同比 (50%)",
                    "size": 27,
                    "weight": 400,
                    "color": "#686868"
                  }
                ]
              },
              {
                "x": 384.16,
                "top": 1194.16,
                "anchor": "end",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "新业务",
                    "size": 39,
                    "weight": 800,
                    "color": "#5e5e5e"
                  },
                  {
                    "text": "营业利润率 (123%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#686868"
                  },
                  {
                    "text": "同比 (22 个百分点)",
                    "size": 28,
                    "weight": 400,
                    "color": "#686868"
                  }
                ],
                "semanticRole": "top-aligned-side-label"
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
