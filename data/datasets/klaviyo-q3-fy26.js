window.DATASETS = window.DATASETS || [];
{
  const d = {
  "key": "klaviyo-q3-fy26",
  "name": "Klaviyo · Q3 FY26",
  "company": "Klaviyo",
  "meta": {
    "company": "Klaviyo",
    "title": "Klaviyo Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "hidePeriodStamp": true,
    "currency": "$",
    "unit": "M",
    "decimals": 0,
    "referenceImage": {
      "src": "input/processed/klaviyo-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334,
    "titleY": 199,
    "titleSize": 124,
    "titleWeight": 800,
    "titleTextLength": 2179
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "nodeRadius": 0,
    "titleColor": "#155077",
    "noteColor": "#666666",
    "interfaceAudit": {
      "mode": "error"
    },
    "linkOpacity": 1,
    "allowRasterAnnotations": true
  },
  "nodes": [
    {
      "id": "us",
      "label": "United States",
      "notes": [
        "+21% Y/Y"
      ],
      "value": 224.385,
      "type": "source",
      "col": 0,
      "order": 0,
      "color": "#232426",
      "labelColor": "#222425"
    },
    {
      "id": "other_americas",
      "label": "Other Americas",
      "notes": [
        "+22% Y/Y"
      ],
      "value": 18.272,
      "type": "source",
      "col": 0,
      "order": 1,
      "color": "#232426",
      "labelColor": "#222425"
    },
    {
      "id": "americas",
      "label": "Americas",
      "notes": [
        "+21% Y/Y"
      ],
      "value": 242.657,
      "type": "source",
      "col": 1,
      "order": 2,
      "color": "#232426",
      "labelColor": "#222425"
    },
    {
      "id": "apac",
      "label": "APAC",
      "notes": [
        "+27% Y/Y"
      ],
      "value": 40.425,
      "type": "source",
      "col": 1,
      "order": 3,
      "color": "#232426",
      "labelColor": "#222425"
    },
    {
      "id": "emea",
      "label": "EMEA",
      "notes": [
        "+33% Y/Y"
      ],
      "value": 104.125,
      "type": "source",
      "col": 1,
      "order": 4,
      "color": "#232426",
      "labelColor": "#222425"
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "notes": [
        "+25% Y/Y"
      ],
      "value": 387.207,
      "type": "hub",
      "col": 2,
      "order": 5,
      "color": "#232426",
      "labelColor": "#222425"
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "notes": [
        "74% margin",
        "(1pp) Y/Y"
      ],
      "value": 287.382,
      "type": "profit",
      "col": 3,
      "order": 6,
      "color": "#2ca02c",
      "labelColor": "#008f51"
    },
    {
      "id": "cost_of_revenue",
      "label": "Cost of revenue",
      "notes": [],
      "value": 99.825,
      "type": "cost",
      "col": 3,
      "order": 7,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "operating_loss",
      "label": "Operating loss",
      "notes": [
        "(1%) margin",
        "+2pp Y/Y"
      ],
      "value": -4.489,
      "type": "cost",
      "col": 4,
      "order": 8,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "notes": [],
      "value": 291.871,
      "type": "cost",
      "col": 5,
      "order": 9,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "sm",
      "label": "S&M",
      "notes": [
        "37% of revenue",
        "(4pp) Y/Y"
      ],
      "value": 143.681,
      "type": "cost",
      "col": 6,
      "order": 10,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "rd",
      "label": "R&D",
      "notes": [
        "25% of revenue",
        "+2pp Y/Y"
      ],
      "value": 97.522,
      "type": "cost",
      "col": 6,
      "order": 11,
      "color": "#cc0000",
      "labelColor": "#941100"
    },
    {
      "id": "ga",
      "label": "G&A",
      "notes": [
        "13% of revenue",
        "(1pp) Y/Y"
      ],
      "value": 50.668,
      "type": "cost",
      "col": 6,
      "order": 12,
      "color": "#cc0000",
      "labelColor": "#941100"
    }
  ],
  "links": [
    {
      "source": "us",
      "target": "americas",
      "value": 224.385,
      "sourceWidth": 179,
      "targetWidth": 181,
      "y0": 553.5,
      "y1": 636.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8a8a8b"
    },
    {
      "source": "other_americas",
      "target": "americas",
      "value": 18.272,
      "sourceWidth": 15,
      "targetWidth": 15,
      "y0": 847.5,
      "y1": 734.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#8a8a8b"
    },
    {
      "source": "americas",
      "target": "revenue",
      "value": 242.657,
      "sourceWidth": 196,
      "targetWidth": 227,
      "y0": 644.0,
      "y1": 738.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8a8a8b"
    },
    {
      "source": "apac",
      "target": "revenue",
      "value": 40.425,
      "sourceWidth": 33,
      "targetWidth": 33,
      "y0": 964.5,
      "y1": 868.5,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#8a8a8b"
    },
    {
      "source": "emea",
      "target": "revenue",
      "value": 104.125,
      "sourceWidth": 85,
      "targetWidth": 51,
      "y0": 1186.5,
      "y1": 910.5,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#8a8a8b"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 287.382,
      "sourceWidth": 231,
      "targetWidth": 231,
      "y0": 740.5,
      "y1": 658.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#8ec88e"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 99.825,
      "sourceWidth": 80,
      "targetWidth": 80,
      "y0": 896.0,
      "y1": 1021.0,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 287.382,
      "sourceWidth": 231,
      "targetWidth": 231,
      "y0": 658.5,
      "y1": 734.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_loss",
      "target": "operating_expenses",
      "value": 4.489,
      "sourceWidth": 2.7999999999999545,
      "targetWidth": 4,
      "y0": 916.9,
      "y1": 852.0,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#de7878",
      "curve": {
        "c1x": 1921,
        "c2x": 1926
      }
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 143.681,
      "sourceWidth": 116,
      "targetWidth": 115,
      "y0": 677.0,
      "y1": 520.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "rd",
      "value": 97.522,
      "sourceWidth": 78,
      "targetWidth": 79,
      "y0": 774.0,
      "y1": 773.5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#de7878"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 50.668,
      "sourceWidth": 41,
      "targetWidth": 40,
      "y0": 833.5,
      "y1": 979.0,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#de7878"
    }
  ],
  "layout": {
    "nodes": {
      "us": {
        "x": 454,
        "y": 464,
        "width": 72,
        "height": 179
      },
      "other_americas": {
        "x": 454,
        "y": 840,
        "width": 72,
        "height": 15
      },
      "americas": {
        "x": 827,
        "y": 546,
        "width": 72,
        "height": 196
      },
      "apac": {
        "x": 827,
        "y": 948,
        "width": 72,
        "height": 33
      },
      "emea": {
        "x": 827,
        "y": 1144,
        "width": 72,
        "height": 85
      },
      "revenue": {
        "x": 1201,
        "y": 625,
        "width": 72,
        "height": 311
      },
      "gross_profit": {
        "x": 1572,
        "y": 543,
        "width": 72,
        "height": 231
      },
      "cost_of_revenue": {
        "x": 1574,
        "y": 981,
        "width": 72,
        "height": 80
      },
      "operating_loss": {
        "x": 1827,
        "y": 915.5,
        "width": 72,
        "height": 2.8
      },
      "operating_expenses": {
        "x": 1948,
        "y": 619,
        "width": 73,
        "height": 235
      },
      "sm": {
        "x": 2321,
        "y": 463,
        "width": 73,
        "height": 115
      },
      "rd": {
        "x": 2321,
        "y": 734,
        "width": 73,
        "height": 79
      },
      "ga": {
        "x": 2321,
        "y": 959,
        "width": 73,
        "height": 40
      }
    },
    "labels": {
      "us": {
        "blocks": [
          {
            "x": 494,
            "top": 365,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#222425"
              },
              {
                "text": "+21% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 440,
            "top": 526,
            "anchor": "end",
            "lineGap": 9,
            "lines": [
              {
                "text": "United States",
                "size": 40,
                "weight": 800,
                "color": "#222425"
              }
            ]
          }
        ]
      },
      "other_americas": {
        "blocks": [
          {
            "x": 494,
            "top": 740,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#222425"
              },
              {
                "text": "+22% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 430,
            "top": 823,
            "anchor": "end",
            "lineGap": 9,
            "lines": [
              {
                "text": "Other Americas",
                "size": 40,
                "weight": 800,
                "color": "#222425"
              }
            ]
          }
        ]
      },
      "apac": {
        "blocks": [
          {
            "x": 862,
            "top": 848,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#222425"
              },
              {
                "text": "+27% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 805,
            "top": 942,
            "anchor": "end",
            "lineGap": 9,
            "lines": [
              {
                "text": "APAC",
                "size": 40,
                "weight": 800,
                "color": "#222425"
              }
            ]
          }
        ]
      },
      "emea": {
        "blocks": [
          {
            "x": 862,
            "top": 1044,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#222425"
              },
              {
                "text": "+33% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 811,
            "top": 1162,
            "anchor": "end",
            "lineGap": 9,
            "lines": [
              {
                "text": "EMEA",
                "size": 36,
                "weight": 800,
                "color": "#222425"
              }
            ]
          }
        ]
      },
      "americas": {
        "blocks": [
          {
            "x": 862,
            "top": 393,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "Americas",
                "size": 40,
                "weight": 800,
                "color": "#222425"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#222425"
              },
              {
                "text": "+21% Y/Y",
                "size": 28,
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
            "x": 1234,
            "top": 474,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800,
                "color": "#222425"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#222425"
              },
              {
                "text": "+25% Y/Y",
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
            "x": 1612,
            "top": 354,
            "anchor": "middle",
            "lineGap": 10,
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
                "text": "74% margin",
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
      "cost_of_revenue": {
        "blocks": [
          {
            "x": 1612,
            "top": 1075,
            "anchor": "middle",
            "lineGap": 11,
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
                "size": 31,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "operating_loss": {
        "blocks": [
          {
            "x": 1865,
            "top": 931,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Operating",
                "size": 39,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "loss",
                "size": 39,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "(1%) margin",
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
      "operating_expenses": {
        "blocks": [
          {
            "x": 1984,
            "top": 452,
            "anchor": "middle",
            "lineGap": 11,
            "lines": [
              {
                "text": "Operating",
                "size": 39,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "expenses",
                "size": 39,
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
      "sm": {
        "blocks": [
          {
            "x": 2520,
            "top": 458,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "S&M",
                "size": 30,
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
                "text": "37% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              },
              {
                "text": "(4pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "rd": {
        "blocks": [
          {
            "x": 2520,
            "top": 699,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "R&D",
                "size": 30,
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
                "text": "25% of revenue",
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
            "x": 2520,
            "top": 939,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "G&A",
                "size": 30,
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
                "text": "13% of revenue",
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
      }
    }
  },
  "operatingMetrics": [
    {
      "id": "dbnr",
      "value": "108",
      "unit": "%",
      "currency": null,
      "comparison": "eq",
      "literal": "108%"
    },
    {
      "id": "customers_gt_50k",
      "value": "4725",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "4,725"
    }
  ],
  "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\"><rect x=\"72\" y=\"1150\" width=\"165\" height=\"165\" rx=\"31\" fill=\"#222425\"/><rect x=\"243\" y=\"1150\" width=\"325\" height=\"165\" rx=\"31\" fill=\"#222425\"/><text x=\"155\" y=\"1205\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"800\" fill=\"#ffffff\">DBNR</text><text x=\"155\" y=\"1246\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"dbnr\">108%</text><text x=\"155\" y=\"1286\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"400\" fill=\"#ffffff\">(1pp) Q/Q</text><text x=\"406\" y=\"1225\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"800\" fill=\"#ffffff\">Customers &gt; $50K</text><text x=\"354\" y=\"1266\" text-anchor=\"end\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"customers_gt_50k\">4,725</text><text x=\"358\" y=\"1266\" text-anchor=\"start\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\">(+33% Y/Y)</text><text x=\"325\" y=\"1360\" text-anchor=\"middle\" font-size=\"28\" fill=\"#666666\">DBNR = Dollar Based Net Retention</text><g transform=\"translate(116 535)\">\n        <rect x=\"0\" y=\"0\" width=\"49\" height=\"32\" fill=\"#ffffff\"/>\n        <rect x=\"0\" y=\"0\" width=\"49\" height=\"2.4615384615384617\" fill=\"#e53b4d\"/><rect x=\"0\" y=\"4.923076923076923\" width=\"49\" height=\"2.4615384615384617\" fill=\"#e53b4d\"/><rect x=\"0\" y=\"9.846153846153847\" width=\"49\" height=\"2.4615384615384617\" fill=\"#e53b4d\"/><rect x=\"0\" y=\"14.76923076923077\" width=\"49\" height=\"2.4615384615384617\" fill=\"#e53b4d\"/><rect x=\"0\" y=\"19.692307692307693\" width=\"49\" height=\"2.4615384615384617\" fill=\"#e53b4d\"/><rect x=\"0\" y=\"24.615384615384617\" width=\"49\" height=\"2.4615384615384617\" fill=\"#e53b4d\"/><rect x=\"0\" y=\"29.53846153846154\" width=\"49\" height=\"2.4615384615384617\" fill=\"#e53b4d\"/>\n        <rect x=\"0\" y=\"0\" width=\"21.07\" height=\"17.230769230769234\" fill=\"#2b5aa8\"/>\n        <g fill=\"#ffffff\" opacity=\"0.92\">\n          <circle cx=\"4\" cy=\"4\" r=\"0.8\"/><circle cx=\"7.2\" cy=\"4\" r=\"0.8\"/><circle cx=\"10.4\" cy=\"4\" r=\"0.8\"/><circle cx=\"13.600000000000001\" cy=\"4\" r=\"0.8\"/><circle cx=\"16.8\" cy=\"4\" r=\"0.8\"/><circle cx=\"20\" cy=\"4\" r=\"0.8\"/><circle cx=\"4\" cy=\"8.2\" r=\"0.8\"/><circle cx=\"7.2\" cy=\"8.2\" r=\"0.8\"/><circle cx=\"10.4\" cy=\"8.2\" r=\"0.8\"/><circle cx=\"13.600000000000001\" cy=\"8.2\" r=\"0.8\"/><circle cx=\"16.8\" cy=\"8.2\" r=\"0.8\"/><circle cx=\"20\" cy=\"8.2\" r=\"0.8\"/><circle cx=\"4\" cy=\"12.4\" r=\"0.8\"/><circle cx=\"7.2\" cy=\"12.4\" r=\"0.8\"/><circle cx=\"10.4\" cy=\"12.4\" r=\"0.8\"/><circle cx=\"13.600000000000001\" cy=\"12.4\" r=\"0.8\"/><circle cx=\"16.8\" cy=\"12.4\" r=\"0.8\"/><circle cx=\"20\" cy=\"12.4\" r=\"0.8\"/>\n        </g>\n      </g>\n      \n      <g transform=\"translate(670 378) scale(0.76)\">\n        <circle cx=\"50\" cy=\"50\" r=\"43\" fill=\"#ffffff\" stroke=\"#c9c9c9\" stroke-width=\"2\"/>\n        <ellipse cx=\"50\" cy=\"50\" rx=\"24\" ry=\"43\" fill=\"none\" stroke=\"#e1e1e1\" stroke-width=\"1.5\"/>\n        <ellipse cx=\"50\" cy=\"50\" rx=\"43\" ry=\"15\" fill=\"none\" stroke=\"#e1e1e1\" stroke-width=\"1.5\"/>\n        <path d=\"M8 50H92M50 8V92\" stroke=\"#e6e6e6\" stroke-width=\"1.2\"/>\n        <g fill=\"#2d7f39\">\n          <path d=\"M26 20C35 12 50 13 59 23C50 27 49 35 40 38C35 42 35 49 44 55C40 64 32 68 27 60C25 53 20 50 22 43C13 39 13 27 26 20Z\"/>\n          <path d=\"M45 58C53 58 61 67 57 77C49 78 44 71 45 58Z\"/>\n        </g>\n        <path d=\"M17 74C29 86 59 91 81 77\" fill=\"none\" stroke=\"#a9a9a9\" stroke-width=\"5\" opacity=\"0.65\"/>\n        <path d=\"M82 19C90 29 94 43 92 58\" fill=\"none\" stroke=\"#a9a9a9\" stroke-width=\"8\" opacity=\"0.7\"/>\n      </g>\n      \n      <g transform=\"translate(608 927) scale(0.72)\">\n        <circle cx=\"50\" cy=\"50\" r=\"43\" fill=\"#ffffff\" stroke=\"#c9c9c9\" stroke-width=\"2\"/>\n        <ellipse cx=\"50\" cy=\"50\" rx=\"24\" ry=\"43\" fill=\"none\" stroke=\"#e1e1e1\" stroke-width=\"1.5\"/>\n        <ellipse cx=\"50\" cy=\"50\" rx=\"43\" ry=\"15\" fill=\"none\" stroke=\"#e1e1e1\" stroke-width=\"1.5\"/>\n        <path d=\"M8 50H92M50 8V92\" stroke=\"#e6e6e6\" stroke-width=\"1.2\"/>\n        <g fill=\"#2d7f39\">\n            <path d=\"M26 18C39 9 58 13 70 25C62 25 55 29 49 34C42 29 33 33 29 40C23 35 18 26 26 18Z\"/>\n            <path d=\"M52 45C62 47 71 53 74 62C66 68 51 69 43 61C43 53 46 48 52 45Z\"/>\n            <path d=\"M71 25C80 29 86 36 88 45C80 45 74 39 71 25Z\" fill=\"#6ed441\"/>\n          </g>\n        <path d=\"M17 74C29 86 59 91 81 77\" fill=\"none\" stroke=\"#a9a9a9\" stroke-width=\"5\" opacity=\"0.65\"/>\n        <path d=\"M82 19C90 29 94 43 92 58\" fill=\"none\" stroke=\"#a9a9a9\" stroke-width=\"8\" opacity=\"0.7\"/>\n      </g>\n      \n      <g transform=\"translate(608 1145) scale(0.72)\">\n        <circle cx=\"50\" cy=\"50\" r=\"43\" fill=\"#ffffff\" stroke=\"#c9c9c9\" stroke-width=\"2\"/>\n        <ellipse cx=\"50\" cy=\"50\" rx=\"24\" ry=\"43\" fill=\"none\" stroke=\"#e1e1e1\" stroke-width=\"1.5\"/>\n        <ellipse cx=\"50\" cy=\"50\" rx=\"43\" ry=\"15\" fill=\"none\" stroke=\"#e1e1e1\" stroke-width=\"1.5\"/>\n        <path d=\"M8 50H92M50 8V92\" stroke=\"#e6e6e6\" stroke-width=\"1.2\"/>\n        <g fill=\"#2d7f39\">\n            <path d=\"M32 31C43 23 58 24 69 34C64 42 56 39 52 47C44 48 36 43 32 31Z\"/>\n            <path d=\"M54 48C65 46 77 52 82 63C72 74 57 72 49 62C49 56 51 52 54 48Z\"/>\n            <path d=\"M27 55C36 52 43 56 47 65C41 72 28 67 27 55Z\"/>\n          </g>\n        <path d=\"M17 74C29 86 59 91 81 77\" fill=\"none\" stroke=\"#a9a9a9\" stroke-width=\"5\" opacity=\"0.65\"/>\n        <path d=\"M82 19C90 29 94 43 92 58\" fill=\"none\" stroke=\"#a9a9a9\" stroke-width=\"8\" opacity=\"0.7\"/>\n      </g>\n\n      \n    </g>",
  "rasterAnnotations": [
    {
      "src": "data/assets/raster-annotations/klaviyo/company-logo-klaviyo-q2-fy26.png",
      "x": 953,
      "y": 248,
      "width": 577,
      "height": 182
    }
  ],
  "i18n": {
    "zh": {
      "name": "Klaviyo · 2026 财年第三季度",
      "meta": {
        "title": "Klaviyo 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "titleTextLength": 1810
      },
      "nodes": {
        "us": {
          "label": "美国",
          "notes": [
            "同比 +21%"
          ]
        },
        "other_americas": {
          "label": "美洲其他地区",
          "notes": [
            "同比 +22%"
          ]
        },
        "americas": {
          "label": "美洲",
          "notes": [
            "同比 +21%"
          ]
        },
        "apac": {
          "label": "亚太",
          "notes": [
            "同比 +27%"
          ]
        },
        "emea": {
          "label": "欧洲、中东和非洲",
          "notes": [
            "同比 +33%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +25%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 74%",
            "同比 (1 个百分点)"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本",
          "notes": []
        },
        "operating_loss": {
          "label": "营业亏损",
          "notes": [
            "利润率 (1%)",
            "同比 +2 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "sm": {
          "label": "销售与市场",
          "notes": [
            "占收入 37%",
            "同比 (4 个百分点)"
          ]
        },
        "rd": {
          "label": "研发",
          "notes": [
            "占收入 25%",
            "同比 +2 个百分点"
          ]
        },
        "ga": {
          "label": "管理费用",
          "notes": [
            "占收入 13%",
            "同比 (1 个百分点)"
          ]
        }
      },
      "layout": {
        "labels": {
          "us": {
            "blocks": [
              {
                "x": 494,
                "top": 365,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#222425"
                  },
                  {
                    "text": "同比 +21%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 440,
                "top": 526,
                "anchor": "end",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "美国",
                    "size": 40,
                    "weight": 800,
                    "color": "#222425"
                  }
                ]
              }
            ]
          },
          "other_americas": {
            "blocks": [
              {
                "x": 494,
                "top": 740,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#222425"
                  },
                  {
                    "text": "同比 +22%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 430,
                "top": 823,
                "anchor": "end",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "美洲其他地区",
                    "size": 40,
                    "weight": 800,
                    "color": "#222425"
                  }
                ]
              }
            ]
          },
          "apac": {
            "blocks": [
              {
                "x": 862,
                "top": 848,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#222425"
                  },
                  {
                    "text": "同比 +27%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 805,
                "top": 942,
                "anchor": "end",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "亚太",
                    "size": 40,
                    "weight": 800,
                    "color": "#222425"
                  }
                ]
              }
            ]
          },
          "emea": {
            "blocks": [
              {
                "x": 862,
                "top": 1044,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#222425"
                  },
                  {
                    "text": "同比 +33%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 811,
                "top": 1162,
                "anchor": "end",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "欧洲、中东和非洲",
                    "size": 36,
                    "weight": 800,
                    "color": "#222425"
                  }
                ]
              }
            ]
          },
          "americas": {
            "blocks": [
              {
                "x": 862,
                "top": 393,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "美洲",
                    "size": 40,
                    "weight": 800,
                    "color": "#222425"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#222425"
                  },
                  {
                    "text": "同比 +21%",
                    "size": 28,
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
                "x": 1234,
                "top": 474,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#222425"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#222425"
                  },
                  {
                    "text": "同比 +25%",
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
                "x": 1612,
                "top": 354,
                "anchor": "middle",
                "lineGap": 10,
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
                    "text": "利润率 74%",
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
          "cost_of_revenue": {
            "blocks": [
              {
                "x": 1612,
                "top": 1075,
                "anchor": "middle",
                "lineGap": 11,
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
                    "size": 31,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "operating_loss": {
            "blocks": [
              {
                "x": 1865,
                "top": 931,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "营业",
                    "size": 39,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "亏损",
                    "size": 39,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "利润率 (1%)",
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
          "operating_expenses": {
            "blocks": [
              {
                "x": 1984,
                "top": 452,
                "anchor": "middle",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "营业",
                    "size": 39,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "费用",
                    "size": 39,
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
          "sm": {
            "blocks": [
              {
                "x": 2520,
                "top": 458,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "销售与市场",
                    "size": 30,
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
                    "text": "占收入 37%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  },
                  {
                    "text": "同比 (4 个百分点)",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "rd": {
            "blocks": [
              {
                "x": 2520,
                "top": 699,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "研发",
                    "size": 30,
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
                    "text": "占收入 25%",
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
                "x": 2520,
                "top": 939,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "管理费用",
                    "size": 30,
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
                    "text": "占收入 13%",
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
          }
        }
      },
      "annotationsSvg": "<g font-family=\"Noto Sans,Arial,sans-serif\"><rect x=\"72\" y=\"1150\" width=\"165\" height=\"165\" rx=\"31\" fill=\"#222425\"/><rect x=\"243\" y=\"1150\" width=\"325\" height=\"165\" rx=\"31\" fill=\"#222425\"/><text x=\"155\" y=\"1205\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"800\" fill=\"#ffffff\">DBNR</text><text x=\"155\" y=\"1246\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"dbnr\">108%</text><text x=\"155\" y=\"1286\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"400\" fill=\"#ffffff\">环比 (1 个百分点)</text><text x=\"406\" y=\"1225\" text-anchor=\"middle\" font-size=\"29\" font-weight=\"800\" fill=\"#ffffff\">超过 $50K 的客户</text><text x=\"354\" y=\"1266\" text-anchor=\"end\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\" data-operating-metric=\"customers_gt_50k\">4,725</text><text x=\"358\" y=\"1266\" text-anchor=\"start\" font-size=\"29\" font-weight=\"400\" fill=\"#ffffff\">（同比 +33%）</text><text x=\"325\" y=\"1360\" text-anchor=\"middle\" font-size=\"28\" fill=\"#666666\">DBNR = 金额净留存率</text><g transform=\"translate(116 535)\">\n        <rect x=\"0\" y=\"0\" width=\"49\" height=\"32\" fill=\"#ffffff\"/>\n        <rect x=\"0\" y=\"0\" width=\"49\" height=\"2.4615384615384617\" fill=\"#e53b4d\"/><rect x=\"0\" y=\"4.923076923076923\" width=\"49\" height=\"2.4615384615384617\" fill=\"#e53b4d\"/><rect x=\"0\" y=\"9.846153846153847\" width=\"49\" height=\"2.4615384615384617\" fill=\"#e53b4d\"/><rect x=\"0\" y=\"14.76923076923077\" width=\"49\" height=\"2.4615384615384617\" fill=\"#e53b4d\"/><rect x=\"0\" y=\"19.692307692307693\" width=\"49\" height=\"2.4615384615384617\" fill=\"#e53b4d\"/><rect x=\"0\" y=\"24.615384615384617\" width=\"49\" height=\"2.4615384615384617\" fill=\"#e53b4d\"/><rect x=\"0\" y=\"29.53846153846154\" width=\"49\" height=\"2.4615384615384617\" fill=\"#e53b4d\"/>\n        <rect x=\"0\" y=\"0\" width=\"21.07\" height=\"17.230769230769234\" fill=\"#2b5aa8\"/>\n        <g fill=\"#ffffff\" opacity=\"0.92\">\n          <circle cx=\"4\" cy=\"4\" r=\"0.8\"/><circle cx=\"7.2\" cy=\"4\" r=\"0.8\"/><circle cx=\"10.4\" cy=\"4\" r=\"0.8\"/><circle cx=\"13.600000000000001\" cy=\"4\" r=\"0.8\"/><circle cx=\"16.8\" cy=\"4\" r=\"0.8\"/><circle cx=\"20\" cy=\"4\" r=\"0.8\"/><circle cx=\"4\" cy=\"8.2\" r=\"0.8\"/><circle cx=\"7.2\" cy=\"8.2\" r=\"0.8\"/><circle cx=\"10.4\" cy=\"8.2\" r=\"0.8\"/><circle cx=\"13.600000000000001\" cy=\"8.2\" r=\"0.8\"/><circle cx=\"16.8\" cy=\"8.2\" r=\"0.8\"/><circle cx=\"20\" cy=\"8.2\" r=\"0.8\"/><circle cx=\"4\" cy=\"12.4\" r=\"0.8\"/><circle cx=\"7.2\" cy=\"12.4\" r=\"0.8\"/><circle cx=\"10.4\" cy=\"12.4\" r=\"0.8\"/><circle cx=\"13.600000000000001\" cy=\"12.4\" r=\"0.8\"/><circle cx=\"16.8\" cy=\"12.4\" r=\"0.8\"/><circle cx=\"20\" cy=\"12.4\" r=\"0.8\"/>\n        </g>\n      </g>\n      \n      <g transform=\"translate(670 378) scale(0.76)\">\n        <circle cx=\"50\" cy=\"50\" r=\"43\" fill=\"#ffffff\" stroke=\"#c9c9c9\" stroke-width=\"2\"/>\n        <ellipse cx=\"50\" cy=\"50\" rx=\"24\" ry=\"43\" fill=\"none\" stroke=\"#e1e1e1\" stroke-width=\"1.5\"/>\n        <ellipse cx=\"50\" cy=\"50\" rx=\"43\" ry=\"15\" fill=\"none\" stroke=\"#e1e1e1\" stroke-width=\"1.5\"/>\n        <path d=\"M8 50H92M50 8V92\" stroke=\"#e6e6e6\" stroke-width=\"1.2\"/>\n        <g fill=\"#2d7f39\">\n          <path d=\"M26 20C35 12 50 13 59 23C50 27 49 35 40 38C35 42 35 49 44 55C40 64 32 68 27 60C25 53 20 50 22 43C13 39 13 27 26 20Z\"/>\n          <path d=\"M45 58C53 58 61 67 57 77C49 78 44 71 45 58Z\"/>\n        </g>\n        <path d=\"M17 74C29 86 59 91 81 77\" fill=\"none\" stroke=\"#a9a9a9\" stroke-width=\"5\" opacity=\"0.65\"/>\n        <path d=\"M82 19C90 29 94 43 92 58\" fill=\"none\" stroke=\"#a9a9a9\" stroke-width=\"8\" opacity=\"0.7\"/>\n      </g>\n      \n      <g transform=\"translate(608 927) scale(0.72)\">\n        <circle cx=\"50\" cy=\"50\" r=\"43\" fill=\"#ffffff\" stroke=\"#c9c9c9\" stroke-width=\"2\"/>\n        <ellipse cx=\"50\" cy=\"50\" rx=\"24\" ry=\"43\" fill=\"none\" stroke=\"#e1e1e1\" stroke-width=\"1.5\"/>\n        <ellipse cx=\"50\" cy=\"50\" rx=\"43\" ry=\"15\" fill=\"none\" stroke=\"#e1e1e1\" stroke-width=\"1.5\"/>\n        <path d=\"M8 50H92M50 8V92\" stroke=\"#e6e6e6\" stroke-width=\"1.2\"/>\n        <g fill=\"#2d7f39\">\n            <path d=\"M26 18C39 9 58 13 70 25C62 25 55 29 49 34C42 29 33 33 29 40C23 35 18 26 26 18Z\"/>\n            <path d=\"M52 45C62 47 71 53 74 62C66 68 51 69 43 61C43 53 46 48 52 45Z\"/>\n            <path d=\"M71 25C80 29 86 36 88 45C80 45 74 39 71 25Z\" fill=\"#6ed441\"/>\n          </g>\n        <path d=\"M17 74C29 86 59 91 81 77\" fill=\"none\" stroke=\"#a9a9a9\" stroke-width=\"5\" opacity=\"0.65\"/>\n        <path d=\"M82 19C90 29 94 43 92 58\" fill=\"none\" stroke=\"#a9a9a9\" stroke-width=\"8\" opacity=\"0.7\"/>\n      </g>\n      \n      <g transform=\"translate(608 1145) scale(0.72)\">\n        <circle cx=\"50\" cy=\"50\" r=\"43\" fill=\"#ffffff\" stroke=\"#c9c9c9\" stroke-width=\"2\"/>\n        <ellipse cx=\"50\" cy=\"50\" rx=\"24\" ry=\"43\" fill=\"none\" stroke=\"#e1e1e1\" stroke-width=\"1.5\"/>\n        <ellipse cx=\"50\" cy=\"50\" rx=\"43\" ry=\"15\" fill=\"none\" stroke=\"#e1e1e1\" stroke-width=\"1.5\"/>\n        <path d=\"M8 50H92M50 8V92\" stroke=\"#e6e6e6\" stroke-width=\"1.2\"/>\n        <g fill=\"#2d7f39\">\n            <path d=\"M32 31C43 23 58 24 69 34C64 42 56 39 52 47C44 48 36 43 32 31Z\"/>\n            <path d=\"M54 48C65 46 77 52 82 63C72 74 57 72 49 62C49 56 51 52 54 48Z\"/>\n            <path d=\"M27 55C36 52 43 56 47 65C41 72 28 67 27 55Z\"/>\n          </g>\n        <path d=\"M17 74C29 86 59 91 81 77\" fill=\"none\" stroke=\"#a9a9a9\" stroke-width=\"5\" opacity=\"0.65\"/>\n        <path d=\"M82 19C90 29 94 43 92 58\" fill=\"none\" stroke=\"#a9a9a9\" stroke-width=\"8\" opacity=\"0.7\"/>\n      </g>\n\n      \n    </g>"
    }
  }
};
  window.DATASETS.push(d);
}
