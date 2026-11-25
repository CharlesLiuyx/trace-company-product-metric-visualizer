(function () {
  const d = {
    "key": "dell-q3-fy27",
    "name": "Dell · Q3 FY27",
    "company": "Dell",
    "meta": {
      "company": "Dell",
      "title": "DELL Q3 FY27 Income Statement",
      "period": "Q3 FY27",
      "periodNote": "Ending Oct. 2026",
      "currency": "$",
      "unit": "B",
      "decimals": 1,
      "referenceImage": {
        "src": "input/processed/dell-q3-fy27.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1333.5,
      "titleY": 199,
      "titleSize": 123,
      "titleWeight": 800,
      "titleTextLength": 2025,
      "hidePeriodStamp": true,
      "logoX": 762,
      "logoY": 233,
      "logoWidth": 578,
      "logoHeight": 193,
      "logoViewBox": "0 0 576 190",
      "logoSvg": ""
    },
    "render": {
      "width": 2667,
      "height": 1500,
      "background": "#f2f2f2",
      "titleColor": "#155077",
      "noteColor": "#666666",
      "interfaceAudit": {
        "mode": "error"
      },
      "palette": {
        "source": {
          "node": "#0075ba",
          "label": "#0075ba"
        },
        "hub": {
          "node": "#0075ba",
          "label": "#0075ba"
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
        "source": "#85bad8",
        "hub": "#85bad8",
        "profit": "#99cd99",
        "cost": "#e08585"
      },
      "linkOpacity": 1,
      "nodeWidth": 72.5
    },
    "nodes": [
      {
        "id": "server_networking",
        "label": "Server & Networking",
        "value": 22.031,
        "notes": [
          "+291% Y/Y"
        ],
        "type": "source",
        "col": 0,
        "order": 0
      },
      {
        "id": "traditional_servers_networking",
        "label": "Traditional Servers & Networking",
        "value": 15.013,
        "notes": [
          "+235% Y/Y"
        ],
        "type": "source",
        "col": 0,
        "order": 1
      },
      {
        "id": "storage",
        "label": "Storage",
        "value": 4.93,
        "notes": [
          "+24% Y/Y"
        ],
        "type": "source",
        "col": 0,
        "order": 2
      },
      {
        "id": "commercial",
        "label": "Commercial",
        "value": 11.3,
        "notes": [
          "+6% Y/Y"
        ],
        "type": "source",
        "col": 0,
        "order": 3
      },
      {
        "id": "consumer",
        "label": "Consumer",
        "value": 1.586,
        "notes": [
          "(15%) Y/Y"
        ],
        "type": "source",
        "col": 0,
        "order": 4
      },
      {
        "id": "isg",
        "label": "ISG (Infrastructure)",
        "value": 41.974,
        "notes": [
          "+198% Y/Y"
        ],
        "type": "source",
        "col": 1,
        "order": 5
      },
      {
        "id": "csg",
        "label": "CSG (Client)",
        "value": 12.886,
        "notes": [
          "+3% Y/Y"
        ],
        "type": "source",
        "col": 1,
        "order": 6
      },
      {
        "id": "other_revenue",
        "label": "Other",
        "value": 0.077,
        "notes": [
          "(82%) Y/Y"
        ],
        "type": "source",
        "col": 1,
        "order": 7,
        "color": "#ced8de"
      },
      {
        "id": "revenue",
        "label": "Revenue",
        "value": 54.937,
        "notes": [
          "+103% Y/Y"
        ],
        "type": "hub",
        "col": 2,
        "order": 8
      },
      {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 11.559,
        "notes": [
          "21% margin",
          "+0pp Y/Y"
        ],
        "type": "profit",
        "col": 3,
        "order": 9
      },
      {
        "id": "cost_of_revenue",
        "label": "Cost of revenue",
        "value": 43.378,
        "notes": [],
        "type": "cost",
        "col": 3,
        "order": 10
      },
      {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 7.442,
        "notes": [
          "14% margin",
          "+6pp Y/Y"
        ],
        "type": "profit",
        "col": 4,
        "order": 11
      },
      {
        "id": "operating_expenses",
        "label": "Operating expenses",
        "value": 4.117,
        "notes": [],
        "type": "cost",
        "col": 4,
        "order": 12
      },
      {
        "id": "net_profit",
        "label": "Net profit",
        "value": 5.673,
        "notes": [
          "10% margin",
          "+5pp Y/Y"
        ],
        "type": "profit",
        "col": 5,
        "order": 13
      },
      {
        "id": "tax",
        "label": "Tax",
        "value": 1.414,
        "notes": [],
        "type": "cost",
        "col": 5,
        "order": 14
      },
      {
        "id": "other_expense",
        "label": "Other",
        "value": 0.355,
        "notes": [],
        "type": "cost",
        "col": 5,
        "order": 15
      },
      {
        "id": "sga",
        "label": "SG&A",
        "value": 3.144,
        "notes": [
          "6% of revenue",
          "(4pp) Y/Y"
        ],
        "type": "cost",
        "col": 5,
        "order": 16
      },
      {
        "id": "rnd",
        "label": "R&D",
        "value": 0.973,
        "notes": [
          "2% of revenue",
          "(1pp) Y/Y"
        ],
        "type": "cost",
        "col": 5,
        "order": 17
      }
    ],
    "links": [
      {
        "source": "server_networking",
        "target": "isg",
        "value": 22.031,
        "sourceWidth": 156,
        "targetWidth": 156.5,
        "y0": 532.0,
        "y1": 695.75,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "traditional_servers_networking",
        "target": "isg",
        "value": 15.013,
        "sourceWidth": 107,
        "targetWidth": 106,
        "y0": 776.5,
        "y1": 827.0,
        "sourceOrder": 0,
        "targetOrder": 1
      },
      {
        "source": "storage",
        "target": "isg",
        "value": 4.93,
        "sourceWidth": 37,
        "targetWidth": 35,
        "y0": 955.5,
        "y1": 897.5,
        "sourceOrder": 0,
        "targetOrder": 2
      },
      {
        "source": "commercial",
        "target": "csg",
        "value": 11.3,
        "sourceWidth": 81,
        "targetWidth": 80,
        "y0": 1128.5,
        "y1": 1179.0,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "consumer",
        "target": "csg",
        "value": 1.586,
        "sourceWidth": 12,
        "targetWidth": 11.5,
        "y0": 1292.0,
        "y1": 1224.75,
        "sourceOrder": 0,
        "targetOrder": 1
      },
      {
        "source": "isg",
        "target": "revenue",
        "value": 41.974,
        "sourceWidth": 297.5,
        "targetWidth": 297.0,
        "y0": 766.25,
        "y1": 875.0,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "csg",
        "target": "revenue",
        "value": 12.886,
        "sourceWidth": 91.5,
        "targetWidth": 91.6,
        "y0": 1184.75,
        "y1": 1069.3,
        "sourceOrder": 0,
        "targetOrder": 1
      },
      {
        "source": "other_revenue",
        "target": "revenue",
        "value": 0.077,
        "sourceWidth": 2,
        "targetWidth": 0.9,
        "y0": 1421.0,
        "y1": 1115.55,
        "sourceOrder": 0,
        "targetOrder": 2
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 11.559,
        "sourceWidth": 81.5,
        "targetWidth": 81.6,
        "y0": 767.25,
        "y1": 655.2,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "revenue",
        "target": "cost_of_revenue",
        "value": 43.378,
        "sourceWidth": 308,
        "targetWidth": 307,
        "y0": 962.0,
        "y1": 1033.5,
        "sourceOrder": 1,
        "targetOrder": 0
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 7.442,
        "sourceWidth": 52.1,
        "targetWidth": 53.5,
        "y0": 640.45,
        "y1": 545.25,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 4.117,
        "sourceWidth": 29.5,
        "targetWidth": 28.5,
        "y0": 681.25,
        "y1": 809.25,
        "sourceOrder": 1,
        "targetOrder": 0
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 5.673,
        "sourceWidth": 40.5,
        "targetWidth": 40.0,
        "y0": 538.75,
        "y1": 433.5,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "operating_profit",
        "target": "tax",
        "value": 1.414,
        "sourceWidth": 10,
        "targetWidth": 10,
        "y0": 564.0,
        "y1": 647.0,
        "sourceOrder": 1,
        "targetOrder": 0
      },
      {
        "source": "operating_profit",
        "target": "other_expense",
        "value": 0.355,
        "sourceWidth": 3,
        "targetWidth": 2.8,
        "y0": 570.5,
        "y1": 753.9,
        "sourceOrder": 2,
        "targetOrder": 0
      },
      {
        "source": "operating_expenses",
        "target": "sga",
        "value": 3.144,
        "sourceWidth": 21.5,
        "targetWidth": 22,
        "y0": 805.75,
        "y1": 951.0,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "operating_expenses",
        "target": "rnd",
        "value": 0.973,
        "sourceWidth": 7.0,
        "targetWidth": 7,
        "y0": 820.0,
        "y1": 1120.5,
        "sourceOrder": 1,
        "targetOrder": 0
      }
    ],
    "layout": {
      "nodes": {
        "server_networking": {
          "x": 448,
          "y": 454,
          "width": 72.5,
          "height": 156
        },
        "traditional_servers_networking": {
          "x": 448,
          "y": 723,
          "width": 72.5,
          "height": 107
        },
        "storage": {
          "x": 448,
          "y": 937,
          "width": 72.5,
          "height": 37
        },
        "commercial": {
          "x": 448,
          "y": 1088,
          "width": 72.5,
          "height": 81
        },
        "consumer": {
          "x": 448,
          "y": 1286,
          "width": 72.5,
          "height": 12
        },
        "isg": {
          "x": 821,
          "y": 617.5,
          "width": 72.5,
          "height": 297.5
        },
        "csg": {
          "x": 821,
          "y": 1139,
          "width": 72.5,
          "height": 91.5
        },
        "other_revenue": {
          "x": 821,
          "y": 1420.2,
          "width": 72.5,
          "height": 1.6
        },
        "revenue": {
          "x": 1195,
          "y": 726.5,
          "width": 72.5,
          "height": 389.5
        },
        "gross_profit": {
          "x": 1569,
          "y": 614.4,
          "width": 72.5,
          "height": 81.6
        },
        "cost_of_revenue": {
          "x": 1569,
          "y": 880,
          "width": 72.5,
          "height": 307
        },
        "operating_profit": {
          "x": 1942,
          "y": 518.5,
          "width": 72.5,
          "height": 53.5
        },
        "operating_expenses": {
          "x": 1942,
          "y": 795,
          "width": 72.5,
          "height": 28.5
        },
        "net_profit": {
          "x": 2316,
          "y": 413.5,
          "width": 72.5,
          "height": 40.0
        },
        "tax": {
          "x": 2316,
          "y": 642,
          "width": 72.5,
          "height": 10
        },
        "other_expense": {
          "x": 2316,
          "y": 752.5,
          "width": 72.5,
          "height": 2.8
        },
        "sga": {
          "x": 2316,
          "y": 940,
          "width": 72.5,
          "height": 22
        },
        "rnd": {
          "x": 2316,
          "y": 1117,
          "width": 72.5,
          "height": 7
        }
      },
      "labels": {
        "server_networking": {
          "blocks": [
            {
              "x": 484.25,
              "top": 359,
              "anchor": "middle",
              "lineGap": 6,
              "lines": [
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400
                },
                {
                  "text": "+291% Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ],
              "semanticRole": "amount"
            },
            {
              "x": 414,
              "top": 487,
              "anchor": "end",
              "lineGap": 5,
              "lines": [
                {
                  "text": "Server &",
                  "size": 38,
                  "weight": 800
                },
                {
                  "text": "Networking",
                  "size": 38,
                  "weight": 800
                }
              ],
              "semanticRole": "name"
            }
          ]
        },
        "traditional_servers_networking": {
          "blocks": [
            {
              "x": 484.25,
              "top": 627,
              "anchor": "middle",
              "lineGap": 6,
              "lines": [
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400
                },
                {
                  "text": "+235% Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ],
              "semanticRole": "amount"
            },
            {
              "x": 414,
              "top": 732,
              "anchor": "end",
              "lineGap": 5,
              "lines": [
                {
                  "text": "Traditional Servers",
                  "size": 38,
                  "weight": 800
                },
                {
                  "text": "& Networking",
                  "size": 38,
                  "weight": 800
                }
              ],
              "semanticRole": "name"
            }
          ]
        },
        "storage": {
          "blocks": [
            {
              "x": 484.25,
              "top": 843,
              "anchor": "middle",
              "lineGap": 6,
              "lines": [
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400
                },
                {
                  "text": "+24% Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ],
              "semanticRole": "amount"
            },
            {
              "x": 414,
              "top": 932,
              "anchor": "end",
              "lineGap": 5,
              "lines": [
                {
                  "text": "Storage",
                  "size": 38,
                  "weight": 800
                }
              ],
              "semanticRole": "name"
            }
          ]
        },
        "commercial": {
          "blocks": [
            {
              "x": 484.25,
              "top": 991,
              "anchor": "middle",
              "lineGap": 6,
              "lines": [
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400
                },
                {
                  "text": "+6% Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ],
              "semanticRole": "amount"
            },
            {
              "x": 414,
              "top": 1105,
              "anchor": "end",
              "lineGap": 5,
              "lines": [
                {
                  "text": "Commercial",
                  "size": 38,
                  "weight": 800
                }
              ],
              "semanticRole": "name"
            }
          ]
        },
        "consumer": {
          "blocks": [
            {
              "x": 484.25,
              "top": 1189,
              "anchor": "middle",
              "lineGap": 6,
              "lines": [
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400
                },
                {
                  "text": "(15%) Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ],
              "semanticRole": "amount"
            },
            {
              "x": 414,
              "top": 1269,
              "anchor": "end",
              "lineGap": 5,
              "lines": [
                {
                  "text": "Consumer",
                  "size": 38,
                  "weight": 800
                }
              ],
              "semanticRole": "name"
            }
          ]
        },
        "isg": {
          "blocks": [
            {
              "x": 857.25,
              "top": 465,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "ISG (Infrastructure)",
                  "size": 38,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400
                },
                {
                  "text": "+198% Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "csg": {
          "blocks": [
            {
              "x": 857.25,
              "top": 989,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "CSG (Client)",
                  "size": 38,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400
                },
                {
                  "text": "+3% Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "other_revenue": {
          "blocks": [
            {
              "x": 857.25,
              "top": 1270,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Other",
                  "size": 38,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400
                },
                {
                  "text": "(82%) Y/Y",
                  "size": 27,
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
              "x": 1231.25,
              "top": 578,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Revenue",
                  "size": 38,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400
                },
                {
                  "text": "+103% Y/Y",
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
              "x": 1605.25,
              "top": 429,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Gross profit",
                  "size": 38,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400
                },
                {
                  "text": "21% margin",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+0pp Y/Y",
                  "size": 27,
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
              "x": 1605.25,
              "top": 1204,
              "anchor": "middle",
              "lineGap": 12,
              "lines": [
                {
                  "text": "Cost of",
                  "size": 33,
                  "weight": 800
                },
                {
                  "text": "revenue",
                  "size": 33,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400
                }
              ]
            }
          ]
        },
        "operating_profit": {
          "blocks": [
            {
              "x": 1978.25,
              "top": 333,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Operating profit",
                  "size": 38,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400
                },
                {
                  "text": "14% margin",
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
        "operating_expenses": {
          "blocks": [
            {
              "x": 1978.25,
              "top": 840,
              "anchor": "middle",
              "lineGap": 12,
              "lines": [
                {
                  "text": "Operating",
                  "size": 33,
                  "weight": 800
                },
                {
                  "text": "expenses",
                  "size": 33,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400
                }
              ]
            }
          ]
        },
        "net_profit": {
          "blocks": [
            {
              "x": 2503,
              "top": 381,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Net profit",
                  "size": 38,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400
                },
                {
                  "text": "10% margin",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+5pp Y/Y",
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
              "x": 2503,
              "top": 610,
              "anchor": "middle",
              "lineGap": 10,
              "lines": [
                {
                  "text": "Tax",
                  "size": 30,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 30,
                  "weight": 400
                }
              ]
            }
          ]
        },
        "other_expense": {
          "blocks": [
            {
              "x": 2503,
              "top": 717,
              "anchor": "middle",
              "lineGap": 10,
              "lines": [
                {
                  "text": "Other",
                  "size": 30,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 30,
                  "weight": 400
                }
              ]
            }
          ]
        },
        "sga": {
          "blocks": [
            {
              "x": 2420,
              "top": 926,
              "anchor": "start",
              "lineGap": 6,
              "lines": [
                {
                  "text": "SG&A",
                  "size": 29,
                  "weight": 800
                }
              ],
              "semanticRole": "name"
            },
            {
              "x": 2612,
              "top": 926,
              "anchor": "end",
              "lineGap": 6,
              "lines": [
                {
                  "text": "$value",
                  "size": 29,
                  "weight": 400
                }
              ],
              "semanticRole": "amount"
            },
            {
              "x": 2514,
              "top": 968,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "6% of revenue",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(4pp) Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "rnd": {
          "blocks": [
            {
              "x": 2420,
              "top": 1106,
              "anchor": "start",
              "lineGap": 6,
              "lines": [
                {
                  "text": "R&D",
                  "size": 29,
                  "weight": 800
                }
              ],
              "semanticRole": "name"
            },
            {
              "x": 2612,
              "top": 1106,
              "anchor": "end",
              "lineGap": 6,
              "lines": [
                {
                  "text": "$value",
                  "size": 29,
                  "weight": 400
                }
              ],
              "semanticRole": "amount"
            },
            {
              "x": 2514,
              "top": 1148,
              "anchor": "middle",
              "lineGap": 7,
              "lines": [
                {
                  "text": "2% of revenue",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(1pp) Y/Y",
                  "size": 27,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        }
      },
      "scale": 7.06
    },
    "annotationsSvg": "<g text-anchor=\"middle\"><text x=\"2503\" y=\"281\" font-size=\"39\" font-weight=\"700\" fill=\"#666666\">Q3 FY27</text><text x=\"2503\" y=\"323\" font-size=\"27\" font-weight=\"400\" fill=\"#666666\">Ending Oct. 2026</text></g>",
    "i18n": {
      "zh": {
        "name": "Dell · 2027 财年第三季度",
        "meta": {
          "title": "Dell 2027 财年第三季度利润表",
          "period": "2027 财年第三季度",
          "periodNote": "截至 2026 年 10 月",
          "titleTextLength": 1600
        },
        "nodes": {
          "server_networking": {
            "label": "服务器与网络",
            "notes": [
              "同比 +291%"
            ]
          },
          "traditional_servers_networking": {
            "label": "传统服务器与网络",
            "notes": [
              "同比 +235%"
            ]
          },
          "storage": {
            "label": "存储",
            "notes": [
              "同比 +24%"
            ]
          },
          "commercial": {
            "label": "商用业务",
            "notes": [
              "同比 +6%"
            ]
          },
          "consumer": {
            "label": "消费业务",
            "notes": [
              "同比 (15%)"
            ]
          },
          "isg": {
            "label": "ISG（基础设施）",
            "notes": [
              "同比 +198%"
            ]
          },
          "csg": {
            "label": "CSG（客户端）",
            "notes": [
              "同比 +3%"
            ]
          },
          "other_revenue": {
            "label": "其他收入",
            "notes": [
              "同比 (82%)"
            ]
          },
          "revenue": {
            "label": "收入",
            "notes": [
              "同比 +103%"
            ]
          },
          "gross_profit": {
            "label": "毛利润",
            "notes": [
              "利润率 21%",
              "同比 +0 个百分点"
            ]
          },
          "cost_of_revenue": {
            "label": "收入成本",
            "notes": []
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 14%",
              "同比 +6 个百分点"
            ]
          },
          "operating_expenses": {
            "label": "运营费用",
            "notes": []
          },
          "net_profit": {
            "label": "净利润",
            "notes": [
              "利润率 10%",
              "同比 +5 个百分点"
            ]
          },
          "tax": {
            "label": "税费",
            "notes": []
          },
          "other_expense": {
            "label": "其他费用",
            "notes": []
          },
          "sga": {
            "label": "销售及管理费用",
            "notes": [
              "占收入 6%",
              "同比 (4 个百分点)"
            ]
          },
          "rnd": {
            "label": "研发费用",
            "notes": [
              "占收入 2%",
              "同比 (1 个百分点)"
            ]
          }
        },
        "layout": {
          "labels": {
            "server_networking": {
              "blocks": [
                {
                  "x": 484.25,
                  "top": 359,
                  "anchor": "middle",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400
                    },
                    {
                      "text": "同比 +291%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ],
                  "semanticRole": "amount"
                },
                {
                  "x": 414,
                  "top": 509,
                  "anchor": "end",
                  "lineGap": 5,
                  "lines": [
                    {
                      "text": "服务器与网络",
                      "size": 38,
                      "weight": 800
                    }
                  ],
                  "semanticRole": "name"
                }
              ]
            },
            "traditional_servers_networking": {
              "blocks": [
                {
                  "x": 484.25,
                  "top": 627,
                  "anchor": "middle",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400
                    },
                    {
                      "text": "同比 +235%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ],
                  "semanticRole": "amount"
                },
                {
                  "x": 414,
                  "top": 753,
                  "anchor": "end",
                  "lineGap": 5,
                  "lines": [
                    {
                      "text": "传统服务器与网络",
                      "size": 38,
                      "weight": 800
                    }
                  ],
                  "semanticRole": "name"
                }
              ]
            },
            "storage": {
              "blocks": [
                {
                  "x": 484.25,
                  "top": 843,
                  "anchor": "middle",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400
                    },
                    {
                      "text": "同比 +24%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ],
                  "semanticRole": "amount"
                },
                {
                  "x": 414,
                  "top": 932,
                  "anchor": "end",
                  "lineGap": 5,
                  "lines": [
                    {
                      "text": "存储",
                      "size": 38,
                      "weight": 800
                    }
                  ],
                  "semanticRole": "name"
                }
              ]
            },
            "commercial": {
              "blocks": [
                {
                  "x": 484.25,
                  "top": 991,
                  "anchor": "middle",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400
                    },
                    {
                      "text": "同比 +6%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ],
                  "semanticRole": "amount"
                },
                {
                  "x": 414,
                  "top": 1105,
                  "anchor": "end",
                  "lineGap": 5,
                  "lines": [
                    {
                      "text": "商用业务",
                      "size": 38,
                      "weight": 800
                    }
                  ],
                  "semanticRole": "name"
                }
              ]
            },
            "consumer": {
              "blocks": [
                {
                  "x": 484.25,
                  "top": 1189,
                  "anchor": "middle",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400
                    },
                    {
                      "text": "同比 (15%)",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ],
                  "semanticRole": "amount"
                },
                {
                  "x": 414,
                  "top": 1269,
                  "anchor": "end",
                  "lineGap": 5,
                  "lines": [
                    {
                      "text": "消费业务",
                      "size": 38,
                      "weight": 800
                    }
                  ],
                  "semanticRole": "name"
                }
              ]
            },
            "isg": {
              "blocks": [
                {
                  "x": 857.25,
                  "top": 465,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "ISG（基础设施）",
                      "size": 38,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400
                    },
                    {
                      "text": "同比 +198%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "csg": {
              "blocks": [
                {
                  "x": 857.25,
                  "top": 989,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "CSG（客户端）",
                      "size": 38,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400
                    },
                    {
                      "text": "同比 +3%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "other_revenue": {
              "blocks": [
                {
                  "x": 857.25,
                  "top": 1270,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "其他收入",
                      "size": 38,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400
                    },
                    {
                      "text": "同比 (82%)",
                      "size": 27,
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
                  "x": 1231.25,
                  "top": 578,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 38,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400
                    },
                    {
                      "text": "同比 +103%",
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
                  "x": 1605.25,
                  "top": 429,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "毛利润",
                      "size": 38,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400
                    },
                    {
                      "text": "利润率 21%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 +0 个百分点",
                      "size": 27,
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
                  "x": 1605.25,
                  "top": 1204,
                  "anchor": "middle",
                  "lineGap": 12,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 33,
                      "weight": 800
                    },
                    {
                      "text": "成本",
                      "size": 33,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "operating_profit": {
              "blocks": [
                {
                  "x": 1978.25,
                  "top": 333,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "营业利润",
                      "size": 38,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400
                    },
                    {
                      "text": "利润率 14%",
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
            "operating_expenses": {
              "blocks": [
                {
                  "x": 1978.25,
                  "top": 840,
                  "anchor": "middle",
                  "lineGap": 12,
                  "lines": [
                    {
                      "text": "运营",
                      "size": 33,
                      "weight": 800
                    },
                    {
                      "text": "费用",
                      "size": 33,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "net_profit": {
              "blocks": [
                {
                  "x": 2503,
                  "top": 381,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "净利润",
                      "size": 38,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400
                    },
                    {
                      "text": "利润率 10%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 +5 个百分点",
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
                  "x": 2503,
                  "top": 610,
                  "anchor": "middle",
                  "lineGap": 10,
                  "lines": [
                    {
                      "text": "税费",
                      "size": 30,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 30,
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "other_expense": {
              "blocks": [
                {
                  "x": 2503,
                  "top": 717,
                  "anchor": "middle",
                  "lineGap": 10,
                  "lines": [
                    {
                      "text": "其他费用",
                      "size": 30,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 30,
                      "weight": 400
                    }
                  ]
                }
              ]
            },
            "sga": {
              "blocks": [
                {
                  "x": 2420,
                  "top": 926,
                  "anchor": "start",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "销管",
                      "size": 29,
                      "weight": 800
                    }
                  ],
                  "semanticRole": "name"
                },
                {
                  "x": 2612,
                  "top": 926,
                  "anchor": "end",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 29,
                      "weight": 400
                    }
                  ],
                  "semanticRole": "amount"
                },
                {
                  "x": 2514,
                  "top": 968,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "占收入 6%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (4 个百分点)",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "rnd": {
              "blocks": [
                {
                  "x": 2420,
                  "top": 1106,
                  "anchor": "start",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "研发",
                      "size": 29,
                      "weight": 800
                    }
                  ],
                  "semanticRole": "name"
                },
                {
                  "x": 2612,
                  "top": 1106,
                  "anchor": "end",
                  "lineGap": 6,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 29,
                      "weight": 400
                    }
                  ],
                  "semanticRole": "amount"
                },
                {
                  "x": 2514,
                  "top": 1148,
                  "anchor": "middle",
                  "lineGap": 7,
                  "lines": [
                    {
                      "text": "占收入 2%",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (1 个百分点)",
                      "size": 27,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            }
          }
        },
        "annotationsSvg": "<g text-anchor=\"middle\"><text x=\"2478\" y=\"281\" font-size=\"35\" font-weight=\"700\" fill=\"#666666\">2027 财年第三季度</text><text x=\"2478\" y=\"323\" font-size=\"27\" font-weight=\"400\" fill=\"#666666\">截至 2026 年 10 月</text></g>"
      }
    }
  };
  d.meta.logoSvg = (window.SANKEY_BUSINESS_ICONS || {}).dellLogo || "";
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
