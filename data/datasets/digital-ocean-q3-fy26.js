(function (global) {
  const d = {
  "key": "digital-ocean-q3-fy26",
  "company": "DigitalOcean",
  "name": "DigitalOcean · Q3 FY26",
  "meta": {
    "company": "DigitalOcean",
    "title": "DigitalOcean Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "hidePeriodStamp": true,
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/digital-ocean-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 197,
    "titleSize": 121,
    "titleWeight": 800,
    "titleTextLength": 2457
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "nodeWidth": 73,
    "nodeRadius": 0,
    "titleColor": "#155077",
    "noteColor": "#666666",
    "linkOpacity": 1,
    "allowRasterAnnotations": true,
    "interfaceAudit": {
      "mode": "error"
    }
  },
  "nodes": [
    {
      "id": "north_america",
      "label": "North America",
      "type": "source",
      "value": 157,
      "valueText": "$157M",
      "col": 0,
      "order": 0,
      "color": "#0080ff",
      "labelColor": "#0080ff",
      "notes": [
        "+73% Y/Y"
      ]
    },
    {
      "id": "europe",
      "label": "Europe",
      "type": "source",
      "value": 63,
      "valueText": "$63M",
      "col": 0,
      "order": 1,
      "color": "#0080ff",
      "labelColor": "#0080ff",
      "notes": [
        "+3% Y/Y"
      ]
    },
    {
      "id": "asia",
      "label": "Asia",
      "type": "source",
      "value": 73,
      "valueText": "$73M",
      "col": 0,
      "order": 2,
      "color": "#0080ff",
      "labelColor": "#0080ff",
      "notes": [
        "+39% Y/Y"
      ]
    },
    {
      "id": "other_revenue",
      "label": "Other",
      "type": "source",
      "value": 28,
      "valueText": "$28M",
      "col": 0,
      "order": 3,
      "color": "#0080ff",
      "labelColor": "#0080ff",
      "notes": [
        "+40% Y/Y"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "type": "hub",
      "value": 321,
      "valueText": "$321M",
      "col": 1,
      "order": 4,
      "color": "#0080ff",
      "labelColor": "#0080ff",
      "notes": [
        "+40% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "type": "profit",
      "value": 161,
      "valueText": "$161M",
      "col": 2,
      "order": 5,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "50% margin",
        "(9pp) Y/Y"
      ]
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "type": "cost",
      "value": 160,
      "valueText": "($160M)",
      "col": 2,
      "order": 6,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "type": "profit",
      "value": 33,
      "valueText": "$33M",
      "col": 3,
      "order": 7,
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "notes": [
        "10% margin",
        "(9pp) Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "type": "cost",
      "value": 128,
      "valueText": "($128M)",
      "col": 3,
      "order": 8,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "net_profit",
      "label": "Net loss",
      "type": "cost",
      "value": 43,
      "valueText": "($43M)",
      "col": 4,
      "order": 9,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "(13%) margin",
        "(82pp) Y/Y"
      ]
    },
    {
      "id": "other_expense",
      "label": "Other",
      "type": "cost",
      "value": 76,
      "valueText": "($76M)",
      "col": 5,
      "order": 10,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": []
    },
    {
      "id": "rd",
      "label": "R&D",
      "type": "cost",
      "value": 59,
      "valueText": "($59M)",
      "col": 5,
      "order": 11,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "18% of revenue",
        "+2pp Y/Y"
      ]
    },
    {
      "id": "ga",
      "label": "G&A",
      "type": "cost",
      "value": 45,
      "valueText": "($45M)",
      "col": 5,
      "order": 12,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "14% of revenue",
        "(0pp) Y/Y"
      ]
    },
    {
      "id": "sm",
      "label": "S&M",
      "type": "cost",
      "value": 24,
      "valueText": "($24M)",
      "col": 5,
      "order": 13,
      "color": "#cc0000",
      "labelColor": "#941100",
      "notes": [
        "8% of revenue",
        "(2pp) Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "north_america",
      "target": "revenue",
      "value": 157,
      "sourceWidth": 167,
      "targetWidth": 167,
      "y0": 490.5,
      "y1": 748.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#85bff7",
      "curve": {
        "c1x": 628.5,
        "c1y": 490.5,
        "c2x": 628.5,
        "c2y": 748.5
      }
    },
    {
      "source": "europe",
      "target": "revenue",
      "value": 63,
      "sourceWidth": 67,
      "targetWidth": 68,
      "y0": 732.5,
      "y1": 866.0,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#85bff7",
      "curve": {
        "c1x": 628.5,
        "c1y": 732.5,
        "c2x": 628.5,
        "c2y": 866.0
      }
    },
    {
      "source": "asia",
      "target": "revenue",
      "value": 73,
      "sourceWidth": 77,
      "targetWidth": 77,
      "y0": 914.5,
      "y1": 938.5,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#85bff7",
      "curve": {
        "c1x": 628.5,
        "c1y": 914.5,
        "c2x": 628.5,
        "c2y": 938.5
      }
    },
    {
      "source": "other_revenue",
      "target": "revenue",
      "value": 28,
      "sourceWidth": 29,
      "targetWidth": 30,
      "y0": 1085.5,
      "y1": 992.0,
      "sourceOrder": 0,
      "targetOrder": 3,
      "linkTint": "#85bff7",
      "curve": {
        "c1x": 628.5,
        "c1y": 1085.5,
        "c2x": 628.5,
        "c2y": 992.0
      }
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 161,
      "sourceWidth": 171,
      "targetWidth": 171,
      "y0": 750.5,
      "y1": 630.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99",
      "curve": {
        "c1x": 1095.5,
        "c1y": 750.5,
        "c2x": 1095.5,
        "c2y": 630.5
      }
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 160,
      "sourceWidth": 171,
      "targetWidth": 170,
      "y0": 921.5,
      "y1": 1010.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "curve": {
        "c1x": 1095.5,
        "c1y": 921.5,
        "c2x": 1095.5,
        "c2y": 1010.0
      }
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 33,
      "sourceWidth": 35,
      "targetWidth": 36,
      "y0": 562.5,
      "y1": 447.0,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99",
      "curve": {
        "c1x": 1563.0,
        "c1y": 562.5,
        "c2x": 1563.0,
        "c2y": 447.0
      }
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 128,
      "sourceWidth": 136,
      "targetWidth": 138,
      "y0": 648.0,
      "y1": 756.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "curve": {
        "c1x": 1563.0,
        "c1y": 648.0,
        "c2x": 1563.0,
        "c2y": 756.0
      }
    },
    {
      "source": "operating_profit",
      "target": "other_expense",
      "value": 33,
      "sourceWidth": 36,
      "targetWidth": 35,
      "y0": 447.0,
      "y1": 354.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "curve": {
        "c1x": 2030.0,
        "c1y": 447.0,
        "c2x": 2030.0,
        "c2y": 354.5
      }
    },
    {
      "source": "net_profit",
      "target": "other_expense",
      "value": 43,
      "sourceWidth": 46,
      "targetWidth": 45,
      "y0": 473.0,
      "y1": 394.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#e08585",
      "curve": {
        "c1x": 2197.5,
        "c1y": 473.0,
        "c2x": 2197.5,
        "c2y": 394.5
      }
    },
    {
      "source": "operating_expenses",
      "target": "rd",
      "value": 59,
      "sourceWidth": 63,
      "targetWidth": 63,
      "y0": 718.5,
      "y1": 752.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "curve": {
        "c1x": 2030.0,
        "c1y": 718.5,
        "c2x": 2030.0,
        "c2y": 752.5
      }
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 45,
      "sourceWidth": 49,
      "targetWidth": 48,
      "y0": 774.5,
      "y1": 950.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "curve": {
        "c1x": 2030.0,
        "c1y": 774.5,
        "c2x": 2030.0,
        "c2y": 950.0
      }
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 24,
      "sourceWidth": 26,
      "targetWidth": 26,
      "y0": 812.0,
      "y1": 1157.0,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585",
      "curve": {
        "c1x": 2030.0,
        "c1y": 812.0,
        "c2x": 2030.0,
        "c2y": 1157.0
      }
    }
  ],
  "layout": {
    "nodes": {
      "north_america": {
        "x": 359,
        "y": 407,
        "width": 73,
        "height": 167
      },
      "europe": {
        "x": 359,
        "y": 699,
        "width": 73,
        "height": 67
      },
      "asia": {
        "x": 359,
        "y": 876,
        "width": 73,
        "height": 77
      },
      "other_revenue": {
        "x": 359,
        "y": 1071,
        "width": 73,
        "height": 29
      },
      "revenue": {
        "x": 825,
        "y": 665,
        "width": 73,
        "height": 342
      },
      "gross_profit": {
        "x": 1293,
        "y": 545,
        "width": 73,
        "height": 171
      },
      "cost_of_revenue": {
        "x": 1293,
        "y": 925,
        "width": 73,
        "height": 170
      },
      "operating_profit": {
        "x": 1760,
        "y": 429,
        "width": 73,
        "height": 36
      },
      "operating_expenses": {
        "x": 1760,
        "y": 687,
        "width": 73,
        "height": 138
      },
      "net_profit": {
        "x": 2095,
        "y": 450,
        "width": 73,
        "height": 46
      },
      "other_expense": {
        "x": 2227,
        "y": 337,
        "width": 73,
        "height": 80
      },
      "rd": {
        "x": 2227,
        "y": 721,
        "width": 73,
        "height": 63
      },
      "ga": {
        "x": 2227,
        "y": 926,
        "width": 73,
        "height": 49
      },
      "sm": {
        "x": 2227,
        "y": 1144,
        "width": 73,
        "height": 26
      }
    },
    "labels": {
      "north_america": {
        "blocks": [
          {
            "x": 392,
            "top": 310,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "$value",
                "size": 40,
                "weight": 400,
                "color": "#0080ff"
              },
              {
                "text": "+73% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 300,
            "top": 436,
            "anchor": "end",
            "lineGap": 12,
            "lines": [
              {
                "text": "North",
                "size": 40,
                "weight": 800,
                "color": "#0080ff"
              },
              {
                "text": "America",
                "size": 40,
                "weight": 800,
                "color": "#0080ff"
              }
            ]
          }
        ]
      },
      "europe": {
        "blocks": [
          {
            "x": 392,
            "top": 601,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "$value",
                "size": 40,
                "weight": 400,
                "color": "#0080ff"
              },
              {
                "text": "+3% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 300,
            "top": 710.5,
            "anchor": "end",
            "lineGap": 12,
            "lines": [
              {
                "text": "Europe",
                "size": 40,
                "weight": 800,
                "color": "#0080ff"
              }
            ]
          }
        ]
      },
      "asia": {
        "blocks": [
          {
            "x": 392,
            "top": 778,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "$value",
                "size": 40,
                "weight": 400,
                "color": "#0080ff"
              },
              {
                "text": "+39% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 300,
            "top": 892.5,
            "anchor": "end",
            "lineGap": 12,
            "lines": [
              {
                "text": "Asia",
                "size": 40,
                "weight": 800,
                "color": "#0080ff"
              }
            ]
          }
        ]
      },
      "other_revenue": {
        "blocks": [
          {
            "x": 392,
            "top": 974,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "$value",
                "size": 40,
                "weight": 400,
                "color": "#0080ff"
              },
              {
                "text": "+40% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 300,
            "top": 1063.5,
            "anchor": "end",
            "lineGap": 12,
            "lines": [
              {
                "text": "Other",
                "size": 40,
                "weight": 800,
                "color": "#0080ff"
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 859,
            "top": 516,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800,
                "color": "#0080ff"
              },
              {
                "text": "$value",
                "size": 40,
                "weight": 400,
                "color": "#0080ff"
              },
              {
                "text": "+40% Y/Y",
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
            "x": 1333,
            "top": 355,
            "anchor": "middle",
            "lineGap": 12,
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
                "text": "50% margin",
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
            ]
          }
        ]
      },
      "cost_of_revenue": {
        "blocks": [
          {
            "x": 1326,
            "top": 1108,
            "anchor": "middle",
            "lineGap": 12,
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
                "size": 33,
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
            "x": 1794,
            "top": 241,
            "anchor": "middle",
            "lineGap": 12,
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
                "text": "10% margin",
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
            ]
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1794,
            "top": 836,
            "anchor": "middle",
            "lineGap": 12,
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
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2132,
            "top": 512,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Net loss",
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
                "text": "(13%) margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(82pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "other_expense": {
        "blocks": [
          {
            "x": 2424,
            "top": 333,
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
                "size": 31,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "rd": {
        "blocks": [
          {
            "x": 2440,
            "top": 700,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "R&D",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "18% of revenue",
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
            "x": 2440,
            "top": 908,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "G&A",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 31,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "14% of revenue",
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
      },
      "sm": {
        "blocks": [
          {
            "x": 2440,
            "top": 1113,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "S&M",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 31,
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
                "text": "(2pp) Y/Y",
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
  "rasterAnnotations": [
    {
      "src": "data/assets/raster-annotations/digitalocean/company-logo-digital-ocean-q3-fy26.png",
      "x": 665,
      "y": 222,
      "width": 392,
      "height": 295
    }
  ],
  "operatingMetrics": [
    {
      "id": "arr",
      "value": "1285",
      "unit": "M",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$1,285M"
    },
    {
      "id": "customer_arr_threshold",
      "value": "100",
      "unit": "K",
      "currency": "USD",
      "comparison": "gt",
      "literal": ">$100K"
    }
  ],
  "annotationsSvg": "<g><rect x=\"118\" y=\"1143\" width=\"164\" height=\"164\" rx=\"32\" fill=\"#0080ff\"/><rect x=\"289\" y=\"1143\" width=\"275\" height=\"164\" rx=\"32\" fill=\"#0080ff\"/><text x=\"200\" y=\"1198\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"800\" fill=\"#ffffff\">ARR</text><text x=\"200\" y=\"1238\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"arr\">$1,285M</text><text x=\"200\" y=\"1278\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\">+14% Y/Y</text><text x=\"427\" y=\"1198\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"800\" fill=\"#ffffff\">Customers</text><text x=\"400\" y=\"1238\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"customer_arr_threshold\">&gt;$100K</text><text x=\"490\" y=\"1238\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\">ARR</text><text x=\"427\" y=\"1278\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\">+11% Y/Y</text><text x=\"342\" y=\"1350\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"400\" fill=\"#666666\">ARR = Annual Run-Rate Revenue</text></g>",
  "i18n": {
    "preservedAnnotationText": [
      "ARR",
      ">$100K"
    ],
    "zh": {
      "name": "DigitalOcean · 2026 财年第三季度",
      "meta": {
        "title": "DigitalOcean 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "titleTextLength": 2130,
        "titleSize": 108
      },
      "nodes": {
        "north_america": {
          "label": "北美",
          "notes": [
            "同比 +73%"
          ]
        },
        "europe": {
          "label": "欧洲",
          "notes": [
            "同比 +3%"
          ]
        },
        "asia": {
          "label": "亚洲",
          "notes": [
            "同比 +39%"
          ]
        },
        "other_revenue": {
          "label": "其他地区",
          "notes": [
            "同比 +40%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +40%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 50%",
            "同比下降 9 个百分点"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本",
          "notes": []
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 10%",
            "同比下降 9 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "net_profit": {
          "label": "净亏损",
          "notes": [
            "利润率 (13%)",
            "同比下降 82 个百分点"
          ]
        },
        "other_expense": {
          "label": "其他支出",
          "notes": []
        },
        "rd": {
          "label": "研发",
          "notes": [
            "占收入 18%",
            "同比增加 2 个百分点"
          ]
        },
        "ga": {
          "label": "一般及行政费用",
          "notes": [
            "占收入 14%",
            "同比持平"
          ]
        },
        "sm": {
          "label": "销售与营销",
          "notes": [
            "占收入 8%",
            "同比下降 2 个百分点"
          ]
        }
      },
      "layout": {
        "labels": {
          "north_america": {
            "blocks": [
              {
                "x": 392,
                "top": 310,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400,
                    "color": "#0080ff"
                  },
                  {
                    "text": "同比 +73%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 300,
                "top": 468,
                "anchor": "end",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "北美",
                    "size": 40,
                    "weight": 800,
                    "color": "#0080ff"
                  }
                ]
              }
            ]
          },
          "europe": {
            "blocks": [
              {
                "x": 392,
                "top": 601,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400,
                    "color": "#0080ff"
                  },
                  {
                    "text": "同比 +3%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 300,
                "top": 710.5,
                "anchor": "end",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "欧洲",
                    "size": 40,
                    "weight": 800,
                    "color": "#0080ff"
                  }
                ]
              }
            ]
          },
          "asia": {
            "blocks": [
              {
                "x": 392,
                "top": 778,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400,
                    "color": "#0080ff"
                  },
                  {
                    "text": "同比 +39%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 300,
                "top": 892.5,
                "anchor": "end",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "亚洲",
                    "size": 40,
                    "weight": 800,
                    "color": "#0080ff"
                  }
                ]
              }
            ]
          },
          "other_revenue": {
            "blocks": [
              {
                "x": 392,
                "top": 974,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400,
                    "color": "#0080ff"
                  },
                  {
                    "text": "同比 +40%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 300,
                "top": 1063.5,
                "anchor": "end",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "其他地区",
                    "size": 40,
                    "weight": 800,
                    "color": "#0080ff"
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 859,
                "top": 516,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#0080ff"
                  },
                  {
                    "text": "$value",
                    "size": 40,
                    "weight": 400,
                    "color": "#0080ff"
                  },
                  {
                    "text": "同比 +40%",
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
                "x": 1333,
                "top": 355,
                "anchor": "middle",
                "lineGap": 12,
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
                    "text": "利润率 50%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比下降 9 个百分点",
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
                "x": 1326,
                "top": 1108,
                "anchor": "middle",
                "lineGap": 12,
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
                    "size": 33,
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
                "x": 1794,
                "top": 241,
                "anchor": "middle",
                "lineGap": 12,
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
                    "text": "利润率 10%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比下降 9 个百分点",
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
                "x": 1794,
                "top": 836,
                "anchor": "middle",
                "lineGap": 12,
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
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2132,
                "top": 512,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "净亏损",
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
                    "text": "利润率 (13%)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比下降 82 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "other_expense": {
            "blocks": [
              {
                "x": 2424,
                "top": 333,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "其他支出",
                    "size": 32,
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
          "rd": {
            "blocks": [
              {
                "x": 2440,
                "top": 700,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "研发",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 18%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比增加 2 个百分点",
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
                "x": 2440,
                "top": 908,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "一般及行政费用",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "占收入 14%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比持平",
                    "size": 28,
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
                "x": 2440,
                "top": 1113,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "销售与营销",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 31,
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
                    "text": "同比下降 2 个百分点",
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
      "annotationsSvg": "<g><rect x=\"118\" y=\"1143\" width=\"164\" height=\"164\" rx=\"32\" fill=\"#0080ff\"/><rect x=\"289\" y=\"1143\" width=\"275\" height=\"164\" rx=\"32\" fill=\"#0080ff\"/><text x=\"200\" y=\"1198\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"800\" fill=\"#ffffff\">ARR</text><text x=\"200\" y=\"1238\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"arr\">$1,285M</text><text x=\"200\" y=\"1278\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\">同比 +14%</text><text x=\"427\" y=\"1198\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"800\" fill=\"#ffffff\">客户</text><text x=\"390\" y=\"1238\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"customer_arr_threshold\">&gt;$100K</text><text x=\"482\" y=\"1238\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\">ARR</text><text x=\"427\" y=\"1278\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\">同比 +11%</text><text x=\"342\" y=\"1350\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"400\" fill=\"#666666\">ARR = 年化收入运行率</text></g>"
    }
  }
};
  global.DATASETS = global.DATASETS || [];
  global.DATASETS.push(d);
})(window);
