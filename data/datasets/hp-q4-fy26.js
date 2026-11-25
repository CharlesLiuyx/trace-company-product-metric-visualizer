(function () {
  const d = {
  "key": "hp-q4-fy26",
  "name": "HP - Q4 FY26",
  "company": "HP",
  "meta": {
    "company": "HP",
    "title": "HP Q4 FY26 Income Statement",
    "period": "Q4 FY26",
    "periodNote": "Ending Oct. 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 3,
    "referenceImage": {
      "src": "input/processed/hp-q4-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 199,
    "titleSize": 125,
    "titleWeight": 800,
    "periodX": 2478,
    "periodY": 254,
    "periodNoteY": 296,
    "logoWidth": 240,
    "logoHeight": 240,
    "logoY": 213,
    "logoViewBox": "0 0 185 185",
    "logoSvg": "<circle cx=\"92.5\" cy=\"92.5\" r=\"92.5\" fill=\"#009bd4\"/><path fill=\"#f2f2f2\" d=\"M69 0H89L70 53H85Q106 53 97 76L76 133H56L81 65H67L42 133H22Z\"/><path fill=\"#f2f2f2\" fill-rule=\"evenodd\" d=\"M109 53H150Q174 53 165 77L149 117Q143 133 125 133H104L85 185H65ZM124 65L104 121H122L143 65Z\"/>",
    "logoX": 1078
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "titleColor": "#15527a",
    "subtitleColor": "#666666",
    "noteColor": "#666666",
    "palette": {
      "source": {
        "node": "#0b9bd4",
        "label": "#009bd8"
      },
      "hub": {
        "node": "#0b9bd4",
        "label": "#009bd8"
      },
      "profit": {
        "node": "#239d22",
        "label": "#008f47"
      },
      "cost": {
        "node": "#d30000",
        "label": "#8d1707"
      }
    },
    "linkTint": {
      "source": "#82c8df",
      "hub": "#82c8df",
      "profit": "#99d099",
      "cost": "#df7f82"
    },
    "linkOpacity": 1,
    "type": {
      "name": 39.0673828125,
      "value": 39.0673828125,
      "note": 27.34716796875,
      "lineGap": 10.41796875
    },
    "interfaceAudit": {
      "mode": "error"
    },
    "nodeWidth": 72,
    "labelYOffset": 0
  },
  "nodes": [
    {
      "id": "ps_commercial",
      "label": [
        "Personal Systems",
        "Commercial"
      ],
      "value": 8.601,
      "type": "source",
      "col": 0,
      "color": "#90a2f8",
      "labelColor": "#90a2f8",
      "notes": [
        "+23% Y/Y"
      ]
    },
    {
      "id": "ps_consumer",
      "label": [
        "Personal Systems",
        "Consumer"
      ],
      "value": 3.15,
      "type": "source",
      "col": 0,
      "color": "#40aeff",
      "labelColor": "#40aeff",
      "notes": [
        "(7%) Y/Y"
      ]
    },
    {
      "id": "printing_supplies",
      "label": [
        "Printing",
        "Supplies"
      ],
      "value": 2.717,
      "type": "source",
      "col": 0,
      "color": "#549ef8",
      "labelColor": "#549ef8",
      "notes": [
        "(2%) Y/Y"
      ]
    },
    {
      "id": "printing_commercial",
      "label": [
        "Printing",
        "Commercial"
      ],
      "value": 1.229,
      "type": "source",
      "col": 0,
      "color": "#80c9ff",
      "labelColor": "#80c9ff",
      "notes": [
        "+2% Y/Y"
      ]
    },
    {
      "id": "printing_consumer",
      "label": [
        "Printing",
        "Consumer"
      ],
      "value": 0.306,
      "type": "source",
      "col": 0,
      "color": "#026dce",
      "labelColor": "#026dce",
      "notes": [
        "(1%) Y/Y"
      ]
    },
    {
      "id": "personal_systems",
      "label": [
        "Personal",
        "Systems"
      ],
      "value": 11.751,
      "type": "source",
      "col": 1,
      "color": "#0096d6",
      "labelColor": "#0096d6",
      "notes": [
        "+14% Y/Y"
      ]
    },
    {
      "id": "printing",
      "label": "Printing",
      "value": 4.252,
      "type": "source",
      "col": 1,
      "color": "#0096d6",
      "labelColor": "#0096d6",
      "notes": [
        "(1%) Y/Y"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 16.004,
      "type": "hub",
      "col": 2,
      "color": "#0096d6",
      "notes": [
        "+9% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 2.8,
      "type": "profit",
      "col": 3,
      "color": "#2ca02c",
      "notes": [
        "17% margin",
        "(3pp) Y/Y"
      ]
    },
    {
      "id": "cost_of_revenue",
      "label": [
        "Cost of",
        "revenue"
      ],
      "value": 13.204,
      "type": "cost",
      "col": 3,
      "color": "#cc0000"
    },
    {
      "id": "operating_profit",
      "label": "Operating profit",
      "value": 0.844,
      "type": "profit",
      "col": 4,
      "color": "#2ca02c",
      "notes": [
        "5% margin",
        "(1pp) Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": [
        "Operating",
        "expenses"
      ],
      "value": 1.956,
      "type": "cost",
      "col": 4,
      "color": "#cc0000"
    },
    {
      "id": "net_profit",
      "label": "Net profit",
      "value": 0.769,
      "type": "profit",
      "col": 5,
      "color": "#2ca02c",
      "notes": [
        "5% margin",
        "(1pp) Y/Y"
      ]
    },
    {
      "id": "tax",
      "label": "Tax & other",
      "value": 0.075,
      "type": "cost",
      "col": 5,
      "color": "#cc0000"
    },
    {
      "id": "sga",
      "label": "SG&A",
      "value": 1.446,
      "type": "cost",
      "col": 5,
      "color": "#cc0000",
      "notes": [
        "9% of revenue",
        "(1pp) Y/Y"
      ]
    },
    {
      "id": "rnd",
      "label": "R&D",
      "value": 0.384,
      "type": "cost",
      "col": 5,
      "color": "#cc0000",
      "notes": [
        "2% of revenue",
        "(0pp) Y/Y"
      ]
    },
    {
      "id": "restructuring",
      "label": "Restructuring",
      "value": 0.072,
      "type": "cost",
      "col": 5,
      "color": "#cc0000",
      "notes": [
        "0% of revenue",
        "(0pp) Y/Y"
      ]
    },
    {
      "id": "other_opex",
      "label": "Other",
      "value": 0.054,
      "type": "cost",
      "col": 5,
      "color": "#cc0000",
      "notes": [
        "0% of revenue",
        "(0pp) Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "ps_commercial",
      "target": "personal_systems",
      "value": 8.601,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 229,
      "targetWidth": 228,
      "y0": 529.5,
      "y1": 659.0,
      "linkTint": {
        "left": "#c5cef4",
        "right": "#b7c9f2"
      }
    },
    {
      "source": "ps_consumer",
      "target": "personal_systems",
      "value": 3.15,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 85,
      "targetWidth": 85,
      "y0": 813.5,
      "y1": 815.5,
      "linkTint": {
        "left": "#91ccf9",
        "right": "#8ecbf6"
      }
    },
    {
      "source": "printing_supplies",
      "target": "printing",
      "value": 2.717,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 73,
      "targetWidth": 73,
      "y0": 1005.5,
      "y1": 1102.5,
      "linkTint": {
        "left": "#abcbf4",
        "right": "#9ec7f2"
      }
    },
    {
      "source": "printing_commercial",
      "target": "printing",
      "value": 1.229,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 33,
      "targetWidth": 32,
      "y0": 1157.5,
      "y1": 1155.0,
      "linkTint": {
        "left": "#b4daf9",
        "right": "#add8f6"
      }
    },
    {
      "source": "printing_consumer",
      "target": "printing",
      "value": 0.306,
      "sourceOrder": 0,
      "targetOrder": 2,
      "sourceWidth": 9,
      "targetWidth": 8,
      "y0": 1287.5,
      "y1": 1175.0,
      "linkTint": {
        "left": "#86b6e1",
        "right": "#7bb3e0"
      }
    },
    {
      "source": "personal_systems",
      "target": "revenue",
      "value": 11.751,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 313,
      "targetWidth": 313,
      "y0": 701.5,
      "y1": 817.5,
      "linkTint": {
        "left": "#85c9e4",
        "right": "#6cbfe2"
      }
    },
    {
      "source": "printing",
      "target": "revenue",
      "value": 4.252,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 113,
      "targetWidth": 113,
      "y0": 1122.5,
      "y1": 1030.5,
      "linkTint": {
        "left": "#85c9e4",
        "right": "#6cbfe2"
      }
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 2.8,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 75,
      "targetWidth": 75,
      "y0": 698.5,
      "y1": 584.5,
      "linkTint": {
        "left": "#99cd99",
        "right": "#83c483"
      }
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 13.204,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 351,
      "targetWidth": 351,
      "y0": 911.5,
      "y1": 1001.5,
      "linkTint": {
        "left": "#e08585",
        "right": "#dc6a6a"
      }
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 0.844,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 23,
      "targetWidth": 24,
      "y0": 558.5,
      "y1": 478.0,
      "linkTint": {
        "left": "#99cd99",
        "right": "#75be75"
      }
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 1.956,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 52,
      "targetWidth": 52,
      "y0": 596.0,
      "y1": 727.0,
      "linkTint": {
        "left": "#e08585",
        "right": "#da5959"
      }
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 0.769,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 21.5,
      "targetWidth": 21,
      "y0": 476.75,
      "y1": 388.5,
      "linkTint": {
        "left": "#99cd99",
        "right": "#99cd99"
      }
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 0.075,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 2.5,
      "targetWidth": 2,
      "y0": 488.75,
      "y1": 585.0,
      "linkTint": {
        "left": "#e08585",
        "right": "#e08585"
      }
    },
    {
      "source": "operating_expenses",
      "target": "sga",
      "value": 1.446,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 38.5,
      "targetWidth": 39,
      "y0": 720.25,
      "y1": 801.5,
      "linkTint": {
        "left": "#e08585",
        "right": "#e08585"
      }
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 0.384,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 10.0,
      "targetWidth": 10,
      "y0": 744.5,
      "y1": 954.0,
      "linkTint": {
        "left": "#e08585",
        "right": "#e08585"
      }
    },
    {
      "source": "operating_expenses",
      "target": "restructuring",
      "value": 0.072,
      "sourceOrder": 2,
      "targetOrder": 0,
      "sourceWidth": 1.8999999999999773,
      "targetWidth": 2.0,
      "y0": 750.45,
      "y1": 1107.5,
      "linkTint": {
        "left": "#e08585",
        "right": "#e08585"
      }
    },
    {
      "source": "operating_expenses",
      "target": "other_opex",
      "value": 0.054,
      "sourceOrder": 3,
      "targetOrder": 0,
      "sourceWidth": 1.6000000000000227,
      "targetWidth": 2.0,
      "y0": 752.2,
      "y1": 1266.5,
      "linkTint": {
        "left": "#e08585",
        "right": "#e08585"
      }
    }
  ],
  "layout": {
    "scale": 26.55,
    "nodes": {
      "ps_commercial": {
        "x": 416,
        "y": 415,
        "width": 72,
        "height": 229
      },
      "ps_consumer": {
        "x": 416,
        "y": 771,
        "width": 72,
        "height": 85
      },
      "printing_supplies": {
        "x": 416,
        "y": 969,
        "width": 72,
        "height": 73
      },
      "printing_commercial": {
        "x": 416,
        "y": 1141,
        "width": 72,
        "height": 33
      },
      "printing_consumer": {
        "x": 416,
        "y": 1283,
        "width": 72,
        "height": 9
      },
      "personal_systems": {
        "x": 790,
        "y": 545,
        "width": 72,
        "height": 313
      },
      "printing": {
        "x": 790,
        "y": 1066,
        "width": 72,
        "height": 113
      },
      "revenue": {
        "x": 1164,
        "y": 661,
        "width": 72,
        "height": 426
      },
      "gross_profit": {
        "x": 1537,
        "y": 547,
        "width": 72,
        "height": 75
      },
      "cost_of_revenue": {
        "x": 1537,
        "y": 826,
        "width": 72,
        "height": 351
      },
      "operating_profit": {
        "x": 1911,
        "y": 466,
        "width": 72,
        "height": 24
      },
      "operating_expenses": {
        "x": 1911,
        "y": 701,
        "width": 72,
        "height": 52
      },
      "net_profit": {
        "x": 2284,
        "y": 378,
        "width": 72,
        "height": 21
      },
      "tax": {
        "x": 2284,
        "y": 584,
        "width": 72,
        "height": 2
      },
      "sga": {
        "x": 2284,
        "y": 782,
        "width": 72,
        "height": 39
      },
      "rnd": {
        "x": 2284,
        "y": 949,
        "width": 72,
        "height": 10
      },
      "restructuring": {
        "x": 2284,
        "y": 1106.5,
        "width": 72,
        "height": 2.0
      },
      "other_opex": {
        "x": 2284,
        "y": 1265.5,
        "width": 72,
        "height": 2.0
      }
    },
    "labels": {
      "ps_commercial": {
        "blocks": [
          {
            "x": 390,
            "top": 482.5,
            "anchor": "end",
            "lineGap": 9,
            "lines": [
              {
                "text": "Personal Systems",
                "size": 38,
                "weight": 800
              },
              {
                "text": "Commercial",
                "size": 38,
                "weight": 800
              }
            ]
          },
          {
            "x": 451,
            "top": 321,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "$8.6B",
                "size": 38,
                "weight": 400
              },
              {
                "text": "+23% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666"
              }
            ]
          }
        ]
      },
      "ps_consumer": {
        "blocks": [
          {
            "x": 390,
            "top": 766.5,
            "anchor": "end",
            "lineGap": 9,
            "lines": [
              {
                "text": "Personal Systems",
                "size": 38,
                "weight": 800
              },
              {
                "text": "Consumer",
                "size": 38,
                "weight": 800
              }
            ]
          },
          {
            "x": 451,
            "top": 678,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "$3.2B",
                "size": 38,
                "weight": 400
              },
              {
                "text": "(7%) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666"
              }
            ]
          }
        ]
      },
      "printing_supplies": {
        "blocks": [
          {
            "x": 390,
            "top": 958.5,
            "anchor": "end",
            "lineGap": 9,
            "lines": [
              {
                "text": "Printing",
                "size": 38,
                "weight": 800
              },
              {
                "text": "Supplies",
                "size": 38,
                "weight": 800
              }
            ]
          },
          {
            "x": 451,
            "top": 874,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "$2.7B",
                "size": 38,
                "weight": 400
              },
              {
                "text": "(2%) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666"
              }
            ]
          }
        ]
      },
      "printing_commercial": {
        "blocks": [
          {
            "x": 390,
            "top": 1110.5,
            "anchor": "end",
            "lineGap": 9,
            "lines": [
              {
                "text": "Printing",
                "size": 38,
                "weight": 800
              },
              {
                "text": "Commercial",
                "size": 38,
                "weight": 800
              }
            ]
          },
          {
            "x": 451,
            "top": 1046,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "$1.2B",
                "size": 38,
                "weight": 400
              },
              {
                "text": "+2% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666"
              }
            ]
          }
        ]
      },
      "printing_consumer": {
        "blocks": [
          {
            "x": 390,
            "top": 1240.5,
            "anchor": "end",
            "lineGap": 9,
            "lines": [
              {
                "text": "Printing",
                "size": 38,
                "weight": 800
              },
              {
                "text": "Consumer",
                "size": 38,
                "weight": 800
              }
            ]
          },
          {
            "x": 451,
            "top": 1186,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "$0.3B",
                "size": 38,
                "weight": 400
              },
              {
                "text": "(1%) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666"
              }
            ]
          }
        ]
      },
      "personal_systems": {
        "blocks": [
          {
            "x": 825,
            "top": 345,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Personal",
                "size": 38,
                "weight": 800
              },
              {
                "text": "Systems",
                "size": 38,
                "weight": 800
              },
              {
                "text": "$11.8B",
                "size": 38,
                "weight": 400
              },
              {
                "text": "+14% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666"
              }
            ]
          }
        ]
      },
      "printing": {
        "blocks": [
          {
            "x": 824,
            "top": 1195,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Printing",
                "size": 38,
                "weight": 800
              },
              {
                "text": "$4.3B",
                "size": 38,
                "weight": 400
              },
              {
                "text": "(1%) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666"
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 1199,
            "top": 515,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Revenue",
                "size": 38,
                "weight": 800
              },
              {
                "text": "$16.0B",
                "size": 38,
                "weight": 400
              },
              {
                "text": "+9% Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666"
              }
            ]
          }
        ]
      },
      "gross_profit": {
        "blocks": [
          {
            "x": 1574,
            "top": 364,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Gross profit",
                "size": 38,
                "weight": 800
              },
              {
                "text": "$2.8B",
                "size": 38,
                "weight": 400
              },
              {
                "text": "17% margin",
                "size": 27,
                "weight": 400,
                "color": "#666"
              },
              {
                "text": "(3pp) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666"
              }
            ]
          }
        ]
      },
      "cost_of_revenue": {
        "blocks": [
          {
            "x": 1574,
            "top": 1192,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Cost of",
                "size": 35,
                "weight": 800
              },
              {
                "text": "revenue",
                "size": 35,
                "weight": 800
              },
              {
                "text": "($13.2B)",
                "size": 33,
                "weight": 400
              }
            ]
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1950,
            "top": 282,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating profit",
                "size": 38,
                "weight": 800
              },
              {
                "text": "$0.8B",
                "size": 38,
                "weight": 400
              },
              {
                "text": "5% margin",
                "size": 27,
                "weight": 400,
                "color": "#666"
              },
              {
                "text": "(1pp) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666"
              }
            ]
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1949,
            "top": 769,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating",
                "size": 35,
                "weight": 800
              },
              {
                "text": "expenses",
                "size": 35,
                "weight": 800
              },
              {
                "text": "($2.0B)",
                "size": 33,
                "weight": 400
              }
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2480,
            "top": 322,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Net profit",
                "size": 38,
                "weight": 800
              },
              {
                "text": "$0.8B",
                "size": 38,
                "weight": 400
              },
              {
                "text": "5% margin",
                "size": 27,
                "weight": 400,
                "color": "#666"
              },
              {
                "text": "(1pp) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666"
              }
            ]
          }
        ]
      },
      "tax": {
        "blocks": [
          {
            "x": 2480,
            "top": 549,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Tax & other",
                "size": 31,
                "weight": 800
              },
              {
                "text": "($0.1B)",
                "size": 31,
                "weight": 400
              }
            ]
          }
        ]
      },
      "sga": {
        "blocks": [
          {
            "x": 2496,
            "top": 769,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "SG&A ($1.4B)",
                "size": 31,
                "weight": 800
              },
              {
                "text": "9% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666"
              },
              {
                "text": "(1pp) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666"
              }
            ]
          }
        ]
      },
      "rnd": {
        "blocks": [
          {
            "x": 2488,
            "top": 925,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "R&D ($0.4B)",
                "size": 31,
                "weight": 800
              },
              {
                "text": "2% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666"
              },
              {
                "text": "(0pp) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666"
              }
            ]
          }
        ]
      },
      "restructuring": {
        "blocks": [
          {
            "x": 2480,
            "top": 1063,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Restructuring",
                "size": 31,
                "weight": 800
              },
              {
                "text": "($0.1B)",
                "size": 31,
                "weight": 400
              },
              {
                "text": "0% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666"
              },
              {
                "text": "(0pp) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666"
              }
            ]
          }
        ]
      },
      "other_opex": {
        "blocks": [
          {
            "x": 2480,
            "top": 1250,
            "anchor": "middle",
            "lineGap": 7,
            "lines": [
              {
                "text": "Other ($0.1B)",
                "size": 31,
                "weight": 800
              },
              {
                "text": "0% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#666"
              },
              {
                "text": "(0pp) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#666"
              }
            ]
          }
        ]
      }
    }
  },
  "i18n": {
    "zh": {
      "name": "惠普 · 2026 财年第四季度",
      "meta": {
        "title": "HP 2026 财年第四季度利润表",
        "period": "2026 财年第四季度",
        "periodNote": "截至 2026 年 10 月"
      },
      "nodes": {
        "ps_commercial": {
          "label": "商用个人系统",
          "notes": [
            "同比 +23%"
          ]
        },
        "ps_consumer": {
          "label": "消费者个人系统",
          "notes": [
            "同比 (7%)"
          ]
        },
        "printing_supplies": {
          "label": "打印耗材",
          "notes": [
            "同比 (2%)"
          ]
        },
        "printing_commercial": {
          "label": "商用打印",
          "notes": [
            "同比 +2%"
          ]
        },
        "printing_consumer": {
          "label": "消费者打印",
          "notes": [
            "同比 (1%)"
          ]
        },
        "personal_systems": {
          "label": "个人系统",
          "notes": [
            "同比 +14%"
          ]
        },
        "printing": {
          "label": "打印",
          "notes": [
            "同比 (1%)"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +9%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 17%",
            "同比 (3 个百分点)"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本",
          "notes": []
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 5%",
            "同比 (1 个百分点)"
          ]
        },
        "operating_expenses": {
          "label": "运营费用",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 5%",
            "同比 (1 个百分点)"
          ]
        },
        "tax": {
          "label": "税费及其他",
          "notes": []
        },
        "sga": {
          "label": "销管（SG&A）",
          "notes": [
            "占收入 9%",
            "同比 (1 个百分点)"
          ]
        },
        "rnd": {
          "label": "研发（R&D）",
          "notes": [
            "占收入 2%",
            "同比 (0 个百分点)"
          ]
        },
        "restructuring": {
          "label": "重组",
          "notes": [
            "占收入 0%",
            "同比 (0 个百分点)"
          ]
        },
        "other_opex": {
          "label": "其他",
          "notes": [
            "占收入 0%",
            "同比 (0 个百分点)"
          ]
        }
      },
      "layout": {
        "labels": {
          "ps_commercial": {
            "blocks": [
              {
                "x": 390,
                "top": 482.5,
                "anchor": "end",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "商用",
                    "size": 38,
                    "weight": 800
                  },
                  {
                    "text": "个人系统",
                    "size": 38,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 451,
                "top": 321,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$8.6B",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "同比 +23%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  }
                ]
              }
            ]
          },
          "ps_consumer": {
            "blocks": [
              {
                "x": 390,
                "top": 766.5,
                "anchor": "end",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "消费者",
                    "size": 38,
                    "weight": 800
                  },
                  {
                    "text": "个人系统",
                    "size": 38,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 451,
                "top": 678,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$3.2B",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "同比 (7%)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  }
                ]
              }
            ]
          },
          "printing_supplies": {
            "blocks": [
              {
                "x": 390,
                "top": 958.5,
                "anchor": "end",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "打印",
                    "size": 38,
                    "weight": 800
                  },
                  {
                    "text": "耗材",
                    "size": 38,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 451,
                "top": 874,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$2.7B",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "同比 (2%)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  }
                ]
              }
            ]
          },
          "printing_commercial": {
            "blocks": [
              {
                "x": 390,
                "top": 1110.5,
                "anchor": "end",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "商用",
                    "size": 38,
                    "weight": 800
                  },
                  {
                    "text": "打印",
                    "size": 38,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 451,
                "top": 1046,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$1.2B",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "同比 +2%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  }
                ]
              }
            ]
          },
          "printing_consumer": {
            "blocks": [
              {
                "x": 390,
                "top": 1240.5,
                "anchor": "end",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "消费者",
                    "size": 38,
                    "weight": 800
                  },
                  {
                    "text": "打印",
                    "size": 38,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 451,
                "top": 1186,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "$0.3B",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "同比 (1%)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  }
                ]
              }
            ]
          },
          "personal_systems": {
            "blocks": [
              {
                "x": 825,
                "top": 345,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "个人",
                    "size": 38,
                    "weight": 800
                  },
                  {
                    "text": "系统",
                    "size": 38,
                    "weight": 800
                  },
                  {
                    "text": "$11.8B",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "同比 +14%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  }
                ]
              }
            ]
          },
          "printing": {
            "blocks": [
              {
                "x": 824,
                "top": 1195,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "打印",
                    "size": 38,
                    "weight": 800
                  },
                  {
                    "text": "$4.3B",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "同比 (1%)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 1199,
                "top": 515,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "收入",
                    "size": 38,
                    "weight": 800
                  },
                  {
                    "text": "$16.0B",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "同比 +9%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  }
                ]
              }
            ]
          },
          "gross_profit": {
            "blocks": [
              {
                "x": 1574,
                "top": 364,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 38,
                    "weight": 800
                  },
                  {
                    "text": "$2.8B",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "利润率 17%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  },
                  {
                    "text": "同比 (3 个百分点)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  }
                ]
              }
            ]
          },
          "cost_of_revenue": {
            "blocks": [
              {
                "x": 1574,
                "top": 1192,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "收入",
                    "size": 35,
                    "weight": 800
                  },
                  {
                    "text": "成本",
                    "size": 35,
                    "weight": 800
                  },
                  {
                    "text": "($13.2B)",
                    "size": 33,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1950,
                "top": 282,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "营业利润",
                    "size": 38,
                    "weight": 800
                  },
                  {
                    "text": "$0.8B",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "利润率 5%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  },
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  }
                ]
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "x": 1949,
                "top": 769,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "运营",
                    "size": 35,
                    "weight": 800
                  },
                  {
                    "text": "费用",
                    "size": 35,
                    "weight": 800
                  },
                  {
                    "text": "($2.0B)",
                    "size": 33,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2480,
                "top": 322,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 38,
                    "weight": 800
                  },
                  {
                    "text": "$0.8B",
                    "size": 38,
                    "weight": 400
                  },
                  {
                    "text": "利润率 5%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  },
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  }
                ]
              }
            ]
          },
          "tax": {
            "blocks": [
              {
                "x": 2480,
                "top": 549,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "税费及其他",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "($0.1B)",
                    "size": 31,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "sga": {
            "blocks": [
              {
                "x": 2496,
                "top": 769,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "销管（SG&A） ($1.4B)",
                    "size": 26,
                    "weight": 800
                  },
                  {
                    "text": "占收入 9%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  },
                  {
                    "text": "同比 (1 个百分点)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  }
                ]
              }
            ]
          },
          "rnd": {
            "blocks": [
              {
                "x": 2488,
                "top": 925,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "研发（R&D） ($0.4B)",
                    "size": 26,
                    "weight": 800
                  },
                  {
                    "text": "占收入 2%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  },
                  {
                    "text": "同比 (0 个百分点)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  }
                ]
              }
            ]
          },
          "restructuring": {
            "blocks": [
              {
                "x": 2480,
                "top": 1063,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "重组",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "($0.1B)",
                    "size": 31,
                    "weight": 400
                  },
                  {
                    "text": "占收入 0%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  },
                  {
                    "text": "同比 (0 个百分点)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  }
                ]
              }
            ]
          },
          "other_opex": {
            "blocks": [
              {
                "x": 2480,
                "top": 1250,
                "anchor": "middle",
                "lineGap": 7,
                "lines": [
                  {
                    "text": "其他 ($0.1B)",
                    "size": 26,
                    "weight": 800
                  },
                  {
                    "text": "占收入 0%",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
                  },
                  {
                    "text": "同比 (0 个百分点)",
                    "size": 27,
                    "weight": 400,
                    "color": "#666"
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
