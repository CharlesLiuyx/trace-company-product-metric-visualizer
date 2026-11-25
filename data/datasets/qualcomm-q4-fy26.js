(function () {
  const icons = window.SANKEY_BUSINESS_ICONS || {};
  const icon = (name, x, y, width, height, viewBox) =>
    `<svg x="${x}" y="${y}" width="${width}" height="${height}" viewBox="${viewBox}" data-typography-role="brand">${icons[name] || ''}</svg>`;
  const definitions = (qct, qtl) => `
    <g>
      <rect x="150" y="1238" width="466" height="112" rx="29" fill="#2f4fd1"/>
      <text x="383" y="1284" text-anchor="middle" font-size="31" font-weight="800" fill="#fff">${qct}</text>
      <text x="383" y="1327" text-anchor="middle" font-size="31" font-weight="800" fill="#fff">${qtl}</text>
    </g>`;
  const brand = [
    icon('qualcommHandsetsPhone', 157, 455, 85, 103, '0 0 67 90'),
    icon('qualcommAutomotiveCar', 166, 725, 69, 67, '0 0 124 102'),
    icon('qualcommIotCluster', 164, 916, 76, 69, '0 0 114 112'),
  ].join('');
  const d = {
    "key": "qualcomm-q4-fy26",
    "name": "Qualcomm · Q4 FY26",
    "company": "Qualcomm",
    "meta": {
      "company": "Qualcomm",
      "title": "Qualcomm Q4 FY26 Income Statement",
      "period": "Q4 FY26",
      "periodNote": "Ending Sep. 2026",
      "currency": "$",
      "unit": "B",
      "decimals": 1,
      "referenceImage": {
        "src": "input/processed/qualcomm-q4-fy26.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1334,
      "titleY": 199,
      "titleSize": 128,
      "titleWeight": 800,
      "titleTextLength": 2410,
      "periodX": 2460,
      "periodY": 274,
      "periodNoteY": 316,
      "logoX": 813,
      "logoY": 270,
      "logoWidth": 589,
      "logoHeight": 116,
      "logoViewBox": "0 0 540 126"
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
          "node": "#2f4fd1",
          "label": "#2f4fd1"
        },
        "hub": {
          "node": "#2e4ed1",
          "label": "#2f4fd1"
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
        "source": "#90a0e1",
        "hub": "#90a0e1",
        "profit": "#8ec88e",
        "cost": "#de7878"
      },
      "linkOpacity": 1,
      "interfaceAudit": {
        "mode": "error"
      },
      "type": {
        "name": 40,
        "value": 39,
        "note": 28,
        "lineGap": 9
      }
    },
    "layout": {
      "scale": 34.7,
      "nodes": {
        "handsets": {
          "x": 364,
          "y": 476,
          "width": 73,
          "height": 178
        },
        "automotive": {
          "x": 364,
          "y": 792,
          "width": 73,
          "height": 69
        },
        "iot": {
          "x": 364,
          "y": 988,
          "width": 73,
          "height": 66
        },
        "qct": {
          "x": 738,
          "y": 600,
          "width": 73,
          "height": 312
        },
        "qtl": {
          "x": 738,
          "y": 1120,
          "width": 73,
          "height": 45
        },
        "revenue": {
          "x": 1112,
          "y": 680,
          "width": 72,
          "height": 357
        },
        "gross_profit": {
          "x": 1483,
          "y": 599,
          "width": 73,
          "height": 181
        },
        "cost_of_revenue": {
          "x": 1485,
          "y": 987,
          "width": 73,
          "height": 176
        },
        "operating_profit": {
          "x": 1859,
          "y": 519,
          "width": 73,
          "height": 47
        },
        "operating_expenses": {
          "x": 1859,
          "y": 726,
          "width": 73,
          "height": 135
        },
        "tax_benefit": {
          "x": 2124,
          "y": 500,
          "width": 73,
          "height": 3
        },
        "net_profit": {
          "x": 2232,
          "y": 416,
          "width": 73,
          "height": 43
        },
        "other_non_operating": {
          "x": 2232,
          "y": 655,
          "width": 73,
          "height": 6
        },
        "rnd": {
          "x": 2232,
          "y": 846,
          "width": 73,
          "height": 93
        },
        "sga": {
          "x": 2232,
          "y": 1060,
          "width": 73,
          "height": 33
        },
        "other_opex": {
          "x": 2232,
          "y": 1251,
          "width": 73,
          "height": 8
        }
      },
      "labels": {
        "handsets": {
          "blocks": [
            {
              "x": 403,
              "top": 381,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400,
                  "color": "#2f4fd1"
                },
                {
                  "text": "(26%) Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 198,
              "top": 591,
              "anchor": "middle",
              "lineGap": 9,
              "semanticRole": "source-offset-label",
              "lines": [
                {
                  "text": "Handsets",
                  "size": 40,
                  "weight": 800,
                  "color": "#2f4fd1"
                }
              ]
            }
          ]
        },
        "automotive": {
          "blocks": [
            {
              "x": 401,
              "top": 697,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400,
                  "color": "#2f4fd1"
                },
                {
                  "text": "+89% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 200,
              "top": 808,
              "anchor": "middle",
              "lineGap": 9,
              "semanticRole": "source-offset-label",
              "lines": [
                {
                  "text": "Automotive",
                  "size": 40,
                  "weight": 800,
                  "color": "#2f4fd1"
                }
              ]
            }
          ]
        },
        "iot": {
          "blocks": [
            {
              "x": 401,
              "top": 892,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 38,
                  "weight": 400,
                  "color": "#2f4fd1"
                },
                {
                  "text": "+4% Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 201,
              "top": 1004,
              "anchor": "middle",
              "lineGap": 9,
              "semanticRole": "source-offset-label",
              "lines": [
                {
                  "text": "IoT",
                  "size": 40,
                  "weight": 800,
                  "color": "#2f4fd1"
                }
              ]
            }
          ]
        },
        "qct": {
          "blocks": [
            {
              "x": 779,
              "top": 406,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "QCT",
                  "size": 40,
                  "weight": 800,
                  "color": "#2f4fd1"
                },
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#2f4fd1"
                },
                {
                  "text": "(8%) Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "24% EBIT margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "qtl": {
          "blocks": [
            {
              "x": 775,
              "top": 932,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "QTL",
                  "size": 40,
                  "weight": 800,
                  "color": "#2f4fd1"
                },
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#2f4fd1"
                },
                {
                  "text": "(7%) Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "70% EBIT margin",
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
              "x": 1150,
              "top": 530,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Revenue",
                  "size": 40,
                  "weight": 800,
                  "color": "#2f4fd1"
                },
                {
                  "text": "$value",
                  "size": 39,
                  "weight": 400,
                  "color": "#2f4fd1"
                },
                {
                  "text": "(8%) Y/Y",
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
              "x": 1519,
              "top": 358,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Gross",
                  "size": 40,
                  "weight": 800,
                  "color": "#008f51"
                },
                {
                  "text": "profit",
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
                  "text": "51% margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(5pp) Y/Y",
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
              "x": 1520,
              "top": 1179,
              "anchor": "middle",
              "lineGap": 9,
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
              "x": 1895,
              "top": 277,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Operating",
                  "size": 40,
                  "weight": 800,
                  "color": "#008f51"
                },
                {
                  "text": "profit",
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
                  "text": "13% margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(13pp) Y/Y",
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
              "x": 1895,
              "top": 877,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Operating",
                  "size": 34,
                  "weight": 800,
                  "color": "#941100"
                },
                {
                  "text": "Expenses",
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
        "tax_benefit": {
          "blocks": [
            {
              "x": 2157,
              "top": 517,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Tax benefit",
                  "size": 32,
                  "weight": 800,
                  "color": "#008000"
                },
                {
                  "text": "$value",
                  "size": 31,
                  "weight": 400,
                  "color": "#008000"
                }
              ]
            }
          ]
        },
        "net_profit": {
          "blocks": [
            {
              "x": 2455,
              "top": 382,
              "anchor": "middle",
              "lineGap": 9,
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
                  "text": "12% margin",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+40pp Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "other_non_operating": {
          "blocks": [
            {
              "x": 2450,
              "top": 622,
              "anchor": "middle",
              "lineGap": 9,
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
        "rnd": {
          "blocks": [
            {
              "x": 2450,
              "top": 838,
              "anchor": "middle",
              "lineGap": 9,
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
                  "text": "26% of revenue",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+5pp Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "sga": {
          "blocks": [
            {
              "x": 2450,
              "top": 1035,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "SG&A",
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
                  "text": "9% of revenue",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+1pp Y/Y",
                  "size": 28,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "other_opex": {
          "blocks": [
            {
              "x": 2450,
              "top": 1218,
              "anchor": "middle",
              "lineGap": 9,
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
                },
                {
                  "text": "2% of revenue",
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
        }
      }
    },
    "nodes": [
      {
        "id": "handsets",
        "label": "Handsets",
        "value": 5.137,
        "type": "source",
        "col": 0,
        "order": 0,
        "notes": [
          "(26%) Y/Y"
        ]
      },
      {
        "id": "automotive",
        "label": "Automotive",
        "value": 1.99,
        "type": "source",
        "col": 0,
        "order": 1,
        "notes": [
          "+89% Y/Y"
        ]
      },
      {
        "id": "iot",
        "label": "IoT",
        "value": 1.888,
        "type": "source",
        "col": 0,
        "order": 2,
        "notes": [
          "+4% Y/Y"
        ]
      },
      {
        "id": "qct",
        "label": "QCT",
        "value": 9.015,
        "type": "source",
        "col": 1,
        "order": 0,
        "notes": [
          "(8%) Y/Y",
          "24% EBIT margin"
        ]
      },
      {
        "id": "qtl",
        "label": "QTL",
        "value": 1.304,
        "type": "source",
        "col": 1,
        "order": 1,
        "notes": [
          "(7%) Y/Y",
          "70% EBIT margin"
        ]
      },
      {
        "id": "revenue",
        "label": "Revenue",
        "value": 10.322,
        "type": "hub",
        "col": 2,
        "order": 0,
        "notes": [
          "(8%) Y/Y"
        ]
      },
      {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 5.238,
        "type": "profit",
        "col": 3,
        "order": 0,
        "notes": [
          "51% margin",
          "(5pp) Y/Y"
        ]
      },
      {
        "id": "cost_of_revenue",
        "label": "Cost of revenue",
        "value": 5.084,
        "type": "cost",
        "col": 3,
        "order": 1,
        "notes": []
      },
      {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 1.356,
        "type": "profit",
        "col": 4,
        "order": 0,
        "notes": [
          "13% margin",
          "(13pp) Y/Y"
        ]
      },
      {
        "id": "operating_expenses",
        "label": "Operating Expenses",
        "value": 3.882,
        "type": "cost",
        "col": 4,
        "order": 1,
        "notes": []
      },
      {
        "id": "tax_benefit",
        "label": "Tax benefit",
        "value": 0.078,
        "type": "profit",
        "col": 5,
        "order": 0,
        "notes": []
      },
      {
        "id": "net_profit",
        "label": "Net profit",
        "value": 1.251,
        "type": "profit",
        "col": 6,
        "order": 0,
        "notes": [
          "12% margin",
          "+40pp Y/Y"
        ]
      },
      {
        "id": "other_non_operating",
        "label": "Other",
        "value": 0.183,
        "type": "cost",
        "col": 6,
        "order": 1,
        "notes": []
      },
      {
        "id": "rnd",
        "label": "R&D",
        "value": 2.684,
        "type": "cost",
        "col": 6,
        "order": 2,
        "notes": [
          "26% of revenue",
          "+5pp Y/Y"
        ]
      },
      {
        "id": "sga",
        "label": "SG&A",
        "value": 0.963,
        "type": "cost",
        "col": 6,
        "order": 3,
        "notes": [
          "9% of revenue",
          "+1pp Y/Y"
        ]
      },
      {
        "id": "other_opex",
        "label": "Other",
        "value": 0.235,
        "type": "cost",
        "col": 6,
        "order": 4,
        "notes": [
          "2% of revenue",
          "+2pp Y/Y"
        ]
      }
    ],
    "links": [
      {
        "source": "handsets",
        "target": "qct",
        "value": 5.137,
        "sourceWidth": 178,
        "targetWidth": 178,
        "y0": 565.0,
        "y1": 689.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#90a0e1"
      },
      {
        "source": "automotive",
        "target": "qct",
        "value": 1.99,
        "sourceWidth": 69,
        "targetWidth": 69,
        "y0": 826.5,
        "y1": 812.5,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#90a0e1"
      },
      {
        "source": "iot",
        "target": "qct",
        "value": 1.888,
        "sourceWidth": 66,
        "targetWidth": 65,
        "y0": 1021.0,
        "y1": 879.5,
        "sourceOrder": 0,
        "targetOrder": 2,
        "linkTint": "#90a0e1"
      },
      {
        "source": "qct",
        "target": "revenue",
        "value": 9.015,
        "sourceWidth": 312,
        "targetWidth": 312,
        "y0": 756.0,
        "y1": 836.0,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#90a0e1"
      },
      {
        "source": "qtl",
        "target": "revenue",
        "value": 1.304,
        "sourceWidth": 45,
        "targetWidth": 45,
        "y0": 1142.5,
        "y1": 1014.5,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#90a0e1"
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 5.238,
        "sourceWidth": 181,
        "targetWidth": 181,
        "y0": 770.5,
        "y1": 689.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#8ec88e"
      },
      {
        "source": "revenue",
        "target": "cost_of_revenue",
        "value": 5.084,
        "sourceWidth": 176,
        "targetWidth": 176,
        "y0": 949.0,
        "y1": 1075.0,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#de7878"
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 1.356,
        "sourceWidth": 47,
        "targetWidth": 47,
        "y0": 622.5,
        "y1": 542.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#8ec88e"
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 3.882,
        "sourceWidth": 134,
        "targetWidth": 135,
        "y0": 713.0,
        "y1": 793.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#de7878"
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 1.173,
        "sourceWidth": 41,
        "targetWidth": 41,
        "y0": 539.5,
        "y1": 436.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#8ec88e"
      },
      {
        "source": "operating_profit",
        "target": "other_non_operating",
        "value": 0.183,
        "sourceWidth": 6,
        "targetWidth": 6,
        "y0": 563.0,
        "y1": 658.0,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#de7878"
      },
      {
        "source": "tax_benefit",
        "target": "net_profit",
        "value": 0.078,
        "sourceWidth": 3,
        "targetWidth": 2,
        "y0": 501.5,
        "y1": 458.0,
        "sourceOrder": 0,
        "targetOrder": 1,
        "linkTint": "#8ec88e",
        "curve": {
          "c1x": 2214,
          "c2x": 2215
        }
      },
      {
        "source": "operating_expenses",
        "target": "rnd",
        "value": 2.684,
        "sourceWidth": 93,
        "targetWidth": 93,
        "y0": 772.5,
        "y1": 892.5,
        "sourceOrder": 0,
        "targetOrder": 0,
        "linkTint": "#de7878"
      },
      {
        "source": "operating_expenses",
        "target": "sga",
        "value": 0.963,
        "sourceWidth": 33,
        "targetWidth": 33,
        "y0": 835.5,
        "y1": 1076.5,
        "sourceOrder": 1,
        "targetOrder": 0,
        "linkTint": "#de7878"
      },
      {
        "source": "operating_expenses",
        "target": "other_opex",
        "value": 0.235,
        "sourceWidth": 9,
        "targetWidth": 8,
        "y0": 856.5,
        "y1": 1255.0,
        "sourceOrder": 2,
        "targetOrder": 0,
        "linkTint": "#de7878"
      }
    ],
    "i18n": {
      "zh": {
        "name": "Qualcomm · 2026 财年第四季度",
        "meta": {
          "title": "Qualcomm 2026 财年第四季度利润表",
          "titleTextLength": 2070,
          "period": "2026 财年第四季度",
          "periodNote": "截至 2026 年 9 月"
        },
        "nodes": {
          "handsets": {
            "label": "手机",
            "notes": [
              "同比 (26%)"
            ]
          },
          "automotive": {
            "label": "汽车",
            "notes": [
              "同比 +89%"
            ]
          },
          "iot": {
            "label": "物联网",
            "notes": [
              "同比 +4%"
            ]
          },
          "qct": {
            "label": "QCT",
            "notes": [
              "同比 (8%)",
              "EBIT 利润率 24%"
            ]
          },
          "qtl": {
            "label": "QTL",
            "notes": [
              "同比 (7%)",
              "EBIT 利润率 70%"
            ]
          },
          "revenue": {
            "label": "收入",
            "notes": [
              "同比 (8%)"
            ]
          },
          "gross_profit": {
            "label": "毛利润",
            "notes": [
              "利润率 51%",
              "同比 (5 个百分点)"
            ]
          },
          "cost_of_revenue": {
            "label": "收入成本",
            "notes": []
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 13%",
              "同比 (13 个百分点)"
            ]
          },
          "operating_expenses": {
            "label": "运营费用",
            "notes": []
          },
          "tax_benefit": {
            "label": "税收收益",
            "notes": []
          },
          "net_profit": {
            "label": "净利润",
            "notes": [
              "利润率 12%",
              "同比 +40 个百分点"
            ]
          },
          "other_non_operating": {
            "label": "其他",
            "notes": []
          },
          "rnd": {
            "label": "研发",
            "notes": [
              "占收入 26%",
              "同比 +5 个百分点"
            ]
          },
          "sga": {
            "label": "销售及行政",
            "notes": [
              "占收入 9%",
              "同比 +1 个百分点"
            ]
          },
          "other_opex": {
            "label": "其他",
            "notes": [
              "占收入 2%",
              "同比 +2 个百分点"
            ]
          }
        },
        "layout": {
          "labels": {
            "handsets": {
              "blocks": [
                {
                  "x": 403,
                  "top": 381,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400,
                      "color": "#2f4fd1"
                    },
                    {
                      "text": "同比 (26%)",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 198,
                  "top": 591,
                  "anchor": "middle",
                  "lineGap": 9,
                  "semanticRole": "source-offset-label",
                  "lines": [
                    {
                      "text": "手机",
                      "size": 40,
                      "weight": 800,
                      "color": "#2f4fd1"
                    }
                  ]
                }
              ]
            },
            "automotive": {
              "blocks": [
                {
                  "x": 401,
                  "top": 697,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400,
                      "color": "#2f4fd1"
                    },
                    {
                      "text": "同比 +89%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 200,
                  "top": 808,
                  "anchor": "middle",
                  "lineGap": 9,
                  "semanticRole": "source-offset-label",
                  "lines": [
                    {
                      "text": "汽车",
                      "size": 40,
                      "weight": 800,
                      "color": "#2f4fd1"
                    }
                  ]
                }
              ]
            },
            "iot": {
              "blocks": [
                {
                  "x": 401,
                  "top": 892,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 38,
                      "weight": 400,
                      "color": "#2f4fd1"
                    },
                    {
                      "text": "同比 +4%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 201,
                  "top": 1004,
                  "anchor": "middle",
                  "lineGap": 9,
                  "semanticRole": "source-offset-label",
                  "lines": [
                    {
                      "text": "物联网",
                      "size": 40,
                      "weight": 800,
                      "color": "#2f4fd1"
                    }
                  ]
                }
              ]
            },
            "qct": {
              "blocks": [
                {
                  "x": 779,
                  "top": 406,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "QCT",
                      "size": 40,
                      "weight": 800,
                      "color": "#2f4fd1"
                    },
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400,
                      "color": "#2f4fd1"
                    },
                    {
                      "text": "同比 (8%)",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "EBIT 利润率 24%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "qtl": {
              "blocks": [
                {
                  "x": 775,
                  "top": 932,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "QTL",
                      "size": 40,
                      "weight": 800,
                      "color": "#2f4fd1"
                    },
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400,
                      "color": "#2f4fd1"
                    },
                    {
                      "text": "同比 (7%)",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "EBIT 利润率 70%",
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
                  "x": 1150,
                  "top": 530,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 40,
                      "weight": 800,
                      "color": "#2f4fd1"
                    },
                    {
                      "text": "$value",
                      "size": 39,
                      "weight": 400,
                      "color": "#2f4fd1"
                    },
                    {
                      "text": "同比 (8%)",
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
                  "x": 1519,
                  "top": 387.4,
                  "anchor": "middle",
                  "lineGap": 9,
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
                      "text": "利润率 51%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (5 个百分点)",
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
                  "x": 1520,
                  "top": 1179,
                  "anchor": "middle",
                  "lineGap": 9,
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
                  "x": 1895,
                  "top": 306.4,
                  "anchor": "middle",
                  "lineGap": 9,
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
                      "text": "利润率 13%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (13 个百分点)",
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
                  "x": 1895,
                  "top": 902.8,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "运营费用",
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
            "tax_benefit": {
              "blocks": [
                {
                  "x": 2157,
                  "top": 517,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "税收收益",
                      "size": 32,
                      "weight": 800,
                      "color": "#008000"
                    },
                    {
                      "text": "$value",
                      "size": 31,
                      "weight": 400,
                      "color": "#008000"
                    }
                  ]
                }
              ]
            },
            "net_profit": {
              "blocks": [
                {
                  "x": 2455,
                  "top": 382,
                  "anchor": "middle",
                  "lineGap": 9,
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
                      "text": "利润率 12%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 +40 个百分点",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "other_non_operating": {
              "blocks": [
                {
                  "x": 2450,
                  "top": 622,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "其他",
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
            "rnd": {
              "blocks": [
                {
                  "x": 2450,
                  "top": 838,
                  "anchor": "middle",
                  "lineGap": 9,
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
                      "text": "占收入 26%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 +5 个百分点",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "sga": {
              "blocks": [
                {
                  "x": 2450,
                  "top": 1035,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "销售及行政",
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
                      "text": "占收入 9%",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 +1 个百分点",
                      "size": 28,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "other_opex": {
              "blocks": [
                {
                  "x": 2450,
                  "top": 1218,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "其他",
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
                      "text": "占收入 2%",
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
            }
          }
        }
      }
    }
  };

  d.meta.logoSvg = icons.qualcommCompanyWordmark || '';
  d.annotationsSvg = brand + definitions('QCT: CDMA Technologies', 'QTL: Technology Licensing');
  d.i18n.zh.annotationsSvg = brand + definitions('QCT：CDMA 技术', 'QTL：技术授权');
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
