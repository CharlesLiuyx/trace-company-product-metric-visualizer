/* Nu Q3 FY26 income statement, based on the Source layout. */
(function () {
  const d = {
  "key": "nu-q3-fy26",
  "name": "Nu · Q3 FY26",
  "company": "Nu",
  "meta": {
    "company": "Nu",
    "title": "Nu Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Ending Sep. 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/nu-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334,
    "titleY": 198,
    "titleSize": 128,
    "titleWeight": 800,
    "hidePeriodStamp": true,
    "logoWidth": 409,
    "logoHeight": 226,
    "logoY": 237,
    "logoViewBox": "0 0 224 123.5",
    "logoSvg": "\n    <g fill=\"none\" stroke=\"#771ac9\" stroke-width=\"35\" stroke-linecap=\"butt\" stroke-linejoin=\"round\">\n      <path d=\"M25.5 115.5V58C25.5 37 40 24 58 24C79 24 87.5 39 87.5 59V115.5\"/>\n      <path d=\"M131 9.5V65C131 88 145 101 169 101C184 101 192.5 86 192.5 66V9.5\"/>\n    </g>",
    "logoX": 941
  },
  "render": {
    "width": 2667,
    "height": 1500,
    "background": "#f2f2f2",
    "nodeRadius": 0,
    "titleColor": "#155077",
    "subtitleColor": "#666666",
    "noteColor": "#666666",
    "palette": {
      "source": {
        "node": "#771ac9",
        "label": "#771ac9"
      },
      "hub": {
        "node": "#771ac9",
        "label": "#771ac9"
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
      "source": "#bb91df",
      "hub": "#bb91df",
      "profit": "#99cd99",
      "cost": "#e08585"
    },
    "linkOpacity": 1,
    "interfaceAudit": {
      "mode": "error"
    },
    "labelYOffset": 0,
    "type": {
      "name": 40,
      "value": 39,
      "note": 29,
      "lineGap": 9
    }
  },
  "nodes": [
    {
      "id": "credit_card",
      "label": "Credit card",
      "value": 1.9,
      "valueText": "$1.9B",
      "type": "source",
      "col": 0,
      "order": 0,
      "notes": [
        "+56% Y/Y"
      ]
    },
    {
      "id": "lending",
      "label": "Lending",
      "value": 1.8,
      "valueText": "$1.8B",
      "type": "source",
      "col": 0,
      "order": 1,
      "notes": [
        "+41% Y/Y"
      ]
    },
    {
      "id": "other_interest",
      "label": "Other",
      "value": 1.3,
      "valueText": "$1.3B",
      "type": "source",
      "col": 0,
      "order": 2,
      "notes": [
        "+20% Y/Y"
      ]
    },
    {
      "id": "interest_income",
      "label": "Interest income",
      "value": 5.0,
      "valueText": "$5.0B",
      "type": "source",
      "col": 1,
      "order": 0,
      "notes": [
        "+40% Y/Y"
      ]
    },
    {
      "id": "fee_commission_income",
      "label": "Fee & commission income",
      "value": 0.8,
      "valueText": "$0.8B",
      "type": "source",
      "col": 1,
      "order": 1,
      "notes": [
        "+37% Y/Y"
      ]
    },
    {
      "id": "revenue",
      "label": "Revenue",
      "value": 5.8,
      "valueText": "$5.8B",
      "type": "hub",
      "col": 2,
      "order": 0,
      "notes": [
        "+39% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "label": "Gross profit",
      "value": 2.4,
      "valueText": "$2.4B",
      "type": "profit",
      "col": 3,
      "order": 0,
      "notes": [
        "42% margin",
        "(2pp) Y/Y"
      ]
    },
    {
      "id": "interest_other",
      "label": "Interest & other",
      "value": 1.6,
      "valueText": "($1.6B)",
      "type": "cost",
      "col": 3,
      "order": 1
    },
    {
      "id": "credit_loss_allowance",
      "label": "Credit loss allowance",
      "value": 1.7,
      "valueText": "($1.7B)",
      "type": "cost",
      "col": 3,
      "order": 2
    },
    {
      "id": "transactional",
      "label": "Transactional",
      "value": 0.1,
      "valueText": "($0.1B)",
      "type": "cost",
      "col": 3,
      "order": 3
    },
    {
      "id": "pretax_income",
      "label": "Pretax income",
      "value": 1.4,
      "valueText": "$1.4B",
      "type": "profit",
      "col": 4,
      "order": 0,
      "notes": [
        "23% margin",
        "(3pp) Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "label": "Operating expenses",
      "value": 1.1,
      "valueText": "($1.1B)",
      "type": "cost",
      "col": 4,
      "order": 1
    },
    {
      "id": "net_income",
      "label": "Net income",
      "value": 1.1,
      "valueText": "$1.1B",
      "type": "profit",
      "col": 5,
      "order": 0,
      "notes": [
        "19% margin",
        "(0pp) Y/Y"
      ]
    },
    {
      "id": "tax",
      "label": "Tax",
      "value": 0.3,
      "valueText": "($0.3B)",
      "type": "cost",
      "col": 5,
      "order": 1
    },
    {
      "id": "ga",
      "label": "G&A",
      "value": 0.6,
      "valueText": "($0.6B)",
      "type": "cost",
      "col": 5,
      "order": 2,
      "notes": [
        "10% of revenue",
        "+2pp Y/Y"
      ]
    },
    {
      "id": "customer_support",
      "label": "Customer Support",
      "value": 0.2,
      "valueText": "($0.2B)",
      "type": "cost",
      "col": 5,
      "order": 3,
      "notes": [
        "4% of revenue",
        "(0pp) Y/Y"
      ]
    },
    {
      "id": "other_expenses",
      "label": "Other expenses",
      "value": 0.1,
      "valueText": "($0.1B)",
      "type": "cost",
      "col": 5,
      "order": 4,
      "notes": [
        "2% of revenue",
        "(0pp) Y/Y"
      ]
    },
    {
      "id": "marketing",
      "label": "Marketing",
      "value": 0.1,
      "valueText": "($0.1B)",
      "type": "cost",
      "col": 5,
      "order": 5,
      "notes": [
        "2% of revenue",
        "+0pp Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "credit_card",
      "target": "interest_income",
      "value": 1.9,
      "sourceWidth": 132.0,
      "targetWidth": 130.5,
      "y0": 494.5,
      "y1": 635.75,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "lending",
      "target": "interest_income",
      "value": 1.8,
      "sourceWidth": 123,
      "targetWidth": 123,
      "y0": 760.5,
      "y1": 762.5,
      "sourceOrder": 0,
      "targetOrder": 1
    },
    {
      "source": "other_interest",
      "target": "interest_income",
      "value": 1.3,
      "sourceWidth": 91.5,
      "targetWidth": 92,
      "y0": 1000.25,
      "y1": 870.0,
      "sourceOrder": 0,
      "targetOrder": 2
    },
    {
      "source": "interest_income",
      "target": "revenue",
      "value": 5.0,
      "sourceWidth": 345.5,
      "targetWidth": 345.5,
      "y0": 743.25,
      "y1": 835.25,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "fee_commission_income",
      "target": "revenue",
      "value": 0.8,
      "sourceWidth": 56.5,
      "targetWidth": 57,
      "y0": 1259.25,
      "y1": 1036.5,
      "sourceOrder": 0,
      "targetOrder": 1
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 2.4,
      "sourceWidth": 168.5,
      "targetWidth": 168.0,
      "y0": 746.75,
      "y1": 645.5,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "interest_other",
      "value": 1.6,
      "sourceWidth": 108,
      "targetWidth": 108,
      "y0": 885.0,
      "y1": 942.0,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "revenue",
      "target": "credit_loss_allowance",
      "value": 1.7,
      "sourceWidth": 115.5,
      "targetWidth": 114.5,
      "y0": 996.75,
      "y1": 1125.75,
      "sourceOrder": 2,
      "targetOrder": 0
    },
    {
      "source": "revenue",
      "target": "transactional",
      "value": 0.1,
      "sourceWidth": 10.5,
      "targetWidth": 9.5,
      "y0": 1059.75,
      "y1": 1267.25,
      "sourceOrder": 3,
      "targetOrder": 0
    },
    {
      "source": "gross_profit",
      "target": "pretax_income",
      "value": 1.4,
      "sourceWidth": 93.5,
      "targetWidth": 93.5,
      "y0": 608.25,
      "y1": 517.25,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 1.1,
      "sourceWidth": 74.5,
      "targetWidth": 74.5,
      "y0": 692.25,
      "y1": 760.25,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "pretax_income",
      "target": "net_income",
      "value": 1.1,
      "sourceWidth": 75.0,
      "targetWidth": 75.5,
      "y0": 508.0,
      "y1": 434.75,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "pretax_income",
      "target": "tax",
      "value": 0.3,
      "sourceWidth": 18.5,
      "targetWidth": 18.0,
      "y0": 554.75,
      "y1": 641.5,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 0.6,
      "sourceWidth": 41,
      "targetWidth": 41,
      "y0": 743.5,
      "y1": 786.5,
      "sourceOrder": 0,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "customer_support",
      "value": 0.2,
      "sourceWidth": 15.5,
      "targetWidth": 15.0,
      "y0": 771.75,
      "y1": 955.0,
      "sourceOrder": 1,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "other_expenses",
      "value": 0.1,
      "sourceWidth": 10.0,
      "targetWidth": 10.0,
      "y0": 784.5,
      "y1": 1119.5,
      "sourceOrder": 2,
      "targetOrder": 0
    },
    {
      "source": "operating_expenses",
      "target": "marketing",
      "value": 0.1,
      "sourceWidth": 8.0,
      "targetWidth": 8.5,
      "y0": 793.5,
      "y1": 1286.25,
      "sourceOrder": 3,
      "targetOrder": 0
    }
  ],
  "layout": {
    "nodes": {
      "credit_card": {
        "x": 367,
        "y": 428.5,
        "width": 73,
        "height": 132.0
      },
      "lending": {
        "x": 367,
        "y": 699,
        "width": 73,
        "height": 123
      },
      "other_interest": {
        "x": 367,
        "y": 954.5,
        "width": 73,
        "height": 91.5
      },
      "interest_income": {
        "x": 740.5,
        "y": 570.5,
        "width": 73,
        "height": 345.5
      },
      "fee_commission_income": {
        "x": 740.5,
        "y": 1231,
        "width": 73,
        "height": 56.5
      },
      "revenue": {
        "x": 1114.25,
        "y": 662.5,
        "width": 73,
        "height": 402.5
      },
      "gross_profit": {
        "x": 1488,
        "y": 561.5,
        "width": 73,
        "height": 168.0
      },
      "interest_other": {
        "x": 1488,
        "y": 888,
        "width": 73,
        "height": 108
      },
      "credit_loss_allowance": {
        "x": 1488,
        "y": 1068.5,
        "width": 73,
        "height": 114.5
      },
      "transactional": {
        "x": 1488,
        "y": 1262.5,
        "width": 73,
        "height": 9.5
      },
      "pretax_income": {
        "x": 1862,
        "y": 470.5,
        "width": 73,
        "height": 93.5
      },
      "operating_expenses": {
        "x": 1862,
        "y": 723,
        "width": 73,
        "height": 74.5
      },
      "net_income": {
        "x": 2235.5,
        "y": 397,
        "width": 73,
        "height": 75.5
      },
      "tax": {
        "x": 2235.5,
        "y": 632.5,
        "width": 73,
        "height": 18.0
      },
      "ga": {
        "x": 2235.5,
        "y": 766,
        "width": 73,
        "height": 41
      },
      "customer_support": {
        "x": 2235.5,
        "y": 947.5,
        "width": 73,
        "height": 15.0
      },
      "other_expenses": {
        "x": 2235.5,
        "y": 1114.5,
        "width": 73,
        "height": 10.0
      },
      "marketing": {
        "x": 2235.5,
        "y": 1282,
        "width": 73,
        "height": 8.5
      }
    },
    "labels": {
      "credit_card": {
        "blocks": [
          {
            "x": 399,
            "top": 335,
            "anchor": "middle",
            "lineGap": 13,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+56% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ]
          },
          {
            "x": 324,
            "top": 470,
            "anchor": "end",
            "lineGap": 11,
            "lines": [
              {
                "text": "Credit card",
                "size": 40,
                "weight": 800
              }
            ]
          }
        ]
      },
      "lending": {
        "blocks": [
          {
            "x": 399,
            "top": 608,
            "anchor": "middle",
            "lineGap": 13,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+41% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ]
          },
          {
            "x": 297,
            "top": 736,
            "anchor": "end",
            "lineGap": 11,
            "lines": [
              {
                "text": "Lending",
                "size": 40,
                "weight": 800
              }
            ]
          }
        ]
      },
      "other_interest": {
        "blocks": [
          {
            "x": 399,
            "top": 861,
            "anchor": "middle",
            "lineGap": 13,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+20% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ]
          },
          {
            "x": 276,
            "top": 975.8,
            "anchor": "end",
            "lineGap": 11,
            "lines": [
              {
                "text": "Other",
                "size": 40,
                "weight": 800
              }
            ]
          }
        ]
      },
      "interest_income": {
        "blocks": [
          {
            "x": 775,
            "top": 374,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Interest",
                "size": 40,
                "weight": 800
              },
              {
                "text": "income",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+40% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "fee_commission_income": {
        "blocks": [
          {
            "x": 778,
            "top": 981,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Fee &",
                "size": 40,
                "weight": 800
              },
              {
                "text": "commission",
                "size": 40,
                "weight": 800
              },
              {
                "text": "income",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+37% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 1147,
            "top": 518,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Revenue",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "+39% Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "gross_profit": {
        "blocks": [
          {
            "x": 1524,
            "top": 377,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Gross profit",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "42% margin",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              },
              {
                "text": "(2pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "pretax_income": {
        "blocks": [
          {
            "x": 1898,
            "top": 288,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Pretax income",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "23% margin",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              },
              {
                "text": "(3pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "net_income": {
        "blocks": [
          {
            "x": 2455,
            "top": 365,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Net income",
                "size": 40,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              },
              {
                "text": "19% margin",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              },
              {
                "text": "(0pp) Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "interest_other": {
        "blocks": [
          {
            "x": 1690,
            "top": 902,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Interest",
                "size": 36,
                "weight": 800
              },
              {
                "text": "& other",
                "size": 36,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 34,
                "weight": 400
              }
            ]
          }
        ]
      },
      "credit_loss_allowance": {
        "blocks": [
          {
            "x": 1690,
            "top": 1088,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Credit loss",
                "size": 36,
                "weight": 800
              },
              {
                "text": "allowance",
                "size": 36,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 34,
                "weight": 400
              }
            ]
          }
        ]
      },
      "transactional": {
        "blocks": [
          {
            "x": 1690,
            "top": 1250,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Transactional",
                "size": 36,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 34,
                "weight": 400
              }
            ]
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1895,
            "top": 818,
            "anchor": "middle",
            "lineGap": 12,
            "lines": [
              {
                "text": "Operating",
                "size": 36,
                "weight": 800
              },
              {
                "text": "expenses",
                "size": 36,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 34,
                "weight": 400
              }
            ]
          }
        ]
      },
      "tax": {
        "blocks": [
          {
            "x": 2455,
            "top": 607,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Tax",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 29,
                "weight": 400
              }
            ]
          }
        ]
      },
      "ga": {
        "blocks": [
          {
            "x": 2438,
            "top": 770,
            "anchor": "end",
            "lineGap": 9,
            "lines": [
              {
                "text": "G&A",
                "size": 31,
                "weight": 800
              }
            ]
          },
          {
            "x": 2444,
            "top": 770,
            "anchor": "start",
            "lineGap": 9,
            "lines": [
              {
                "text": "$value",
                "size": 29,
                "weight": 400
              }
            ]
          },
          {
            "x": 2455,
            "top": 812,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "10% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              },
              {
                "text": "+2pp Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "marketing": {
        "blocks": [
          {
            "x": 2483,
            "top": 1259,
            "anchor": "end",
            "lineGap": 9,
            "lines": [
              {
                "text": "Marketing",
                "size": 31,
                "weight": 800
              }
            ]
          },
          {
            "x": 2489,
            "top": 1259,
            "anchor": "start",
            "lineGap": 9,
            "lines": [
              {
                "text": "$value",
                "size": 29,
                "weight": 400
              }
            ]
          },
          {
            "x": 2455,
            "top": 1301,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "2% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              },
              {
                "text": "+0pp Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "customer_support": {
        "blocks": [
          {
            "x": 2455,
            "top": 913,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Customer Support",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 29,
                "weight": 400
              },
              {
                "text": "4% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              },
              {
                "text": "(0pp) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      },
      "other_expenses": {
        "blocks": [
          {
            "x": 2455,
            "top": 1090,
            "anchor": "middle",
            "lineGap": 10,
            "lines": [
              {
                "text": "Other expenses",
                "size": 31,
                "weight": 800
              },
              {
                "text": "$value",
                "size": 29,
                "weight": 400
              },
              {
                "text": "2% of revenue",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              },
              {
                "text": "(0pp) Y/Y",
                "size": 27,
                "weight": 400,
                "color": "#777777"
              }
            ]
          }
        ]
      }
    }
  },
  "annotationsSvg": "<g><g transform=\"translate(0 18)\"><g aria-label=\"Nu credit cards\" data-typography-role=\"brand\">\n      <defs>\n        <linearGradient id=\"nu-q3-fy26-card-purple-a\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n          <stop offset=\"0\" stop-color=\"#52237d\"/><stop offset=\"0.55\" stop-color=\"#8d28dd\"/><stop offset=\"1\" stop-color=\"#5d159f\"/>\n        </linearGradient>\n        <linearGradient id=\"nu-q3-fy26-card-purple-b\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n          <stop offset=\"0\" stop-color=\"#6622a7\"/><stop offset=\"0.6\" stop-color=\"#a83aff\"/><stop offset=\"1\" stop-color=\"#6d18b9\"/>\n        </linearGradient>\n      </defs>\n      <g transform=\"translate(171 357) rotate(27)\">\n        <rect x=\"-40\" y=\"-66\" width=\"80\" height=\"132\" rx=\"4\" fill=\"url(#nu-q3-fy26-card-purple-a)\"/>\n        <circle cx=\"-21\" cy=\"-47\" r=\"10\" fill=\"#ef3b24\"/><circle cx=\"-8\" cy=\"-47\" r=\"10\" fill=\"#f4a52d\" opacity=\"0.88\"/>\n        <rect x=\"9\" y=\"-54\" width=\"15\" height=\"12\" rx=\"2\" fill=\"#d7d7cf\" opacity=\"0.88\"/>\n        <text x=\"-27\" y=\"49\" font-size=\"18\" font-weight=\"800\" fill=\"#ffffff\">nu</text>\n      </g>\n      <g transform=\"translate(235 306) rotate(-32)\">\n        <rect x=\"-40\" y=\"-66\" width=\"80\" height=\"132\" rx=\"4\" fill=\"url(#nu-q3-fy26-card-purple-b)\"/>\n        <circle cx=\"-21\" cy=\"-47\" r=\"10\" fill=\"#ef3b24\"/><circle cx=\"-8\" cy=\"-47\" r=\"10\" fill=\"#f4a52d\" opacity=\"0.88\"/>\n        <rect x=\"9\" y=\"-54\" width=\"15\" height=\"12\" rx=\"2\" fill=\"#d7d7cf\" opacity=\"0.88\"/>\n        <text x=\"-26\" y=\"49\" font-size=\"18\" font-weight=\"800\" fill=\"#ffffff\">nu</text>\n      </g>\n    </g>\n      \n</g><g><rect data-annotation-clearance=\"true\" x=\"71\" y=\"1202\" width=\"211\" height=\"150\" rx=\"28\" fill=\"#771ac9\"/><text x=\"176.5\" y=\"1255\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">Customers</text><text data-operating-metric=\"customers\" x=\"176.5\" y=\"1294\" text-anchor=\"middle\" font-size=\"27\" fill=\"#fff\">143M</text><text x=\"176.5\" y=\"1328\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">+12% Y/Y</text></g><g><rect data-annotation-clearance=\"true\" x=\"292\" y=\"1202\" width=\"211\" height=\"150\" rx=\"28\" fill=\"#771ac9\"/><text x=\"397.5\" y=\"1255\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">Deposits</text><text data-operating-metric=\"deposits\" x=\"397.5\" y=\"1294\" text-anchor=\"middle\" font-size=\"27\" fill=\"#fff\">$47.5B</text><text x=\"397.5\" y=\"1328\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">+19% Y/Y</text></g></g>",
  "operatingMetrics": [
    {
      "id": "customers",
      "value": "143000000",
      "unit": "count",
      "currency": null,
      "comparison": "eq",
      "literal": "143M"
    },
    {
      "id": "deposits",
      "value": "47.5",
      "unit": "B",
      "currency": "USD",
      "comparison": "eq",
      "literal": "$47.5B"
    }
  ],
  "i18n": {
    "zh": {
      "name": "Nu · 2026 财年第三季度",
      "meta": {
        "title": "Nu 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月",
        "titleSize": 112
      },
      "nodes": {
        "credit_card": {
          "label": "信用卡",
          "notes": [
            "同比 +56%"
          ]
        },
        "lending": {
          "label": "贷款",
          "notes": [
            "同比 +41%"
          ]
        },
        "other_interest": {
          "label": "其他",
          "notes": [
            "同比 +20%"
          ]
        },
        "interest_income": {
          "label": "利息收入",
          "notes": [
            "同比 +40%"
          ]
        },
        "fee_commission_income": {
          "label": "手续费及佣金收入",
          "notes": [
            "同比 +37%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +39%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 42%",
            "同比 (2 个百分点)"
          ]
        },
        "interest_other": {
          "label": "利息及其他费用"
        },
        "credit_loss_allowance": {
          "label": "信用损失拨备"
        },
        "transactional": {
          "label": "交易费用"
        },
        "pretax_income": {
          "label": "税前利润",
          "notes": [
            "利润率 23%",
            "同比 (3 个百分点)"
          ]
        },
        "operating_expenses": {
          "label": "营业费用"
        },
        "net_income": {
          "label": "净利润",
          "notes": [
            "利润率 19%",
            "同比 (0 个百分点)"
          ]
        },
        "tax": {
          "label": "所得税"
        },
        "ga": {
          "label": "一般及行政费用",
          "notes": [
            "占收入 10%",
            "同比 +2 个百分点"
          ]
        },
        "customer_support": {
          "label": "客户支持",
          "notes": [
            "占收入 4%",
            "同比 (0 个百分点)"
          ]
        },
        "other_expenses": {
          "label": "其他费用",
          "notes": [
            "占收入 2%",
            "同比 (0 个百分点)"
          ]
        },
        "marketing": {
          "label": "营销费用",
          "notes": [
            "占收入 2%",
            "同比 +0 个百分点"
          ]
        }
      },
      "layout": {
        "labels": {
          "credit_card": {
            "blocks": [
              {
                "x": 399,
                "top": 335,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +56%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              },
              {
                "x": 324,
                "top": 470,
                "anchor": "end",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "信用卡",
                    "size": 40,
                    "weight": 800
                  }
                ]
              }
            ]
          },
          "lending": {
            "blocks": [
              {
                "x": 399,
                "top": 608,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +41%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              },
              {
                "x": 297,
                "top": 736,
                "anchor": "end",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "贷款",
                    "size": 40,
                    "weight": 800
                  }
                ]
              }
            ]
          },
          "other_interest": {
            "blocks": [
              {
                "x": 399,
                "top": 861,
                "anchor": "middle",
                "lineGap": 13,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +20%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              },
              {
                "x": 276,
                "top": 975.8,
                "anchor": "end",
                "lineGap": 11,
                "lines": [
                  {
                    "text": "其他",
                    "size": 40,
                    "weight": 800
                  }
                ]
              }
            ]
          },
          "interest_income": {
            "blocks": [
              {
                "x": 775,
                "top": 374,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "利息",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +40%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "fee_commission_income": {
            "blocks": [
              {
                "x": 778,
                "top": 981,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "手续费及",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "佣金",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +37%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 1147,
                "top": 518,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "收入",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "同比 +39%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "gross_profit": {
            "blocks": [
              {
                "x": 1524,
                "top": 377,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "毛利润",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 42%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  },
                  {
                    "text": "同比 (2 个百分点)",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "pretax_income": {
            "blocks": [
              {
                "x": 1898,
                "top": 288,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "税前利润",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 23%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  },
                  {
                    "text": "同比 (3 个百分点)",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "net_income": {
            "blocks": [
              {
                "x": 2455,
                "top": 365,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "净利润",
                    "size": 40,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  },
                  {
                    "text": "利润率 19%",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  },
                  {
                    "text": "同比 (0 个百分点)",
                    "size": 28,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "interest_other": {
            "blocks": [
              {
                "x": 1690,
                "top": 902,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "利息及",
                    "size": 36,
                    "weight": 800
                  },
                  {
                    "text": "其他费用",
                    "size": 36,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "credit_loss_allowance": {
            "blocks": [
              {
                "x": 1690,
                "top": 1088,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "信用损失",
                    "size": 36,
                    "weight": 800
                  },
                  {
                    "text": "拨备",
                    "size": 36,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "transactional": {
            "blocks": [
              {
                "x": 1690,
                "top": 1250,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "交易费用",
                    "size": 36,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "x": 1895,
                "top": 818,
                "anchor": "middle",
                "lineGap": 12,
                "lines": [
                  {
                    "text": "营业",
                    "size": 36,
                    "weight": 800
                  },
                  {
                    "text": "费用",
                    "size": 36,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "tax": {
            "blocks": [
              {
                "x": 2455,
                "top": 607,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "所得税",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 29,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "ga": {
            "blocks": [
              {
                "x": 2438,
                "top": 770,
                "anchor": "end",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "管理费用",
                    "size": 31,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2444,
                "top": 770,
                "anchor": "start",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "$value",
                    "size": 29,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2455,
                "top": 812,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "占收入 10%",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  },
                  {
                    "text": "同比 +2 个百分点",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "marketing": {
            "blocks": [
              {
                "x": 2483,
                "top": 1259,
                "anchor": "end",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "营销费用",
                    "size": 31,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2489,
                "top": 1259,
                "anchor": "start",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "$value",
                    "size": 29,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2455,
                "top": 1301,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "占收入 2%",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  },
                  {
                    "text": "同比 +0 个百分点",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "customer_support": {
            "blocks": [
              {
                "x": 2455,
                "top": 913,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "客户支持",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 29,
                    "weight": 400
                  },
                  {
                    "text": "占收入 4%",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  },
                  {
                    "text": "同比 (0 个百分点)",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          },
          "other_expenses": {
            "blocks": [
              {
                "x": 2455,
                "top": 1090,
                "anchor": "middle",
                "lineGap": 10,
                "lines": [
                  {
                    "text": "其他费用",
                    "size": 31,
                    "weight": 800
                  },
                  {
                    "text": "$value",
                    "size": 29,
                    "weight": 400
                  },
                  {
                    "text": "占收入 2%",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  },
                  {
                    "text": "同比 (0 个百分点)",
                    "size": 27,
                    "weight": 400,
                    "color": "#777777"
                  }
                ]
              }
            ]
          }
        }
      },
      "annotationsSvg": "<g><g transform=\"translate(0 18)\"><g aria-label=\"Nu credit cards\" data-typography-role=\"brand\">\n      <defs>\n        <linearGradient id=\"nu-q3-fy26-card-purple-a\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n          <stop offset=\"0\" stop-color=\"#52237d\"/><stop offset=\"0.55\" stop-color=\"#8d28dd\"/><stop offset=\"1\" stop-color=\"#5d159f\"/>\n        </linearGradient>\n        <linearGradient id=\"nu-q3-fy26-card-purple-b\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n          <stop offset=\"0\" stop-color=\"#6622a7\"/><stop offset=\"0.6\" stop-color=\"#a83aff\"/><stop offset=\"1\" stop-color=\"#6d18b9\"/>\n        </linearGradient>\n      </defs>\n      <g transform=\"translate(171 357) rotate(27)\">\n        <rect x=\"-40\" y=\"-66\" width=\"80\" height=\"132\" rx=\"4\" fill=\"url(#nu-q3-fy26-card-purple-a)\"/>\n        <circle cx=\"-21\" cy=\"-47\" r=\"10\" fill=\"#ef3b24\"/><circle cx=\"-8\" cy=\"-47\" r=\"10\" fill=\"#f4a52d\" opacity=\"0.88\"/>\n        <rect x=\"9\" y=\"-54\" width=\"15\" height=\"12\" rx=\"2\" fill=\"#d7d7cf\" opacity=\"0.88\"/>\n        <text x=\"-27\" y=\"49\" font-size=\"18\" font-weight=\"800\" fill=\"#ffffff\">nu</text>\n      </g>\n      <g transform=\"translate(235 306) rotate(-32)\">\n        <rect x=\"-40\" y=\"-66\" width=\"80\" height=\"132\" rx=\"4\" fill=\"url(#nu-q3-fy26-card-purple-b)\"/>\n        <circle cx=\"-21\" cy=\"-47\" r=\"10\" fill=\"#ef3b24\"/><circle cx=\"-8\" cy=\"-47\" r=\"10\" fill=\"#f4a52d\" opacity=\"0.88\"/>\n        <rect x=\"9\" y=\"-54\" width=\"15\" height=\"12\" rx=\"2\" fill=\"#d7d7cf\" opacity=\"0.88\"/>\n        <text x=\"-26\" y=\"49\" font-size=\"18\" font-weight=\"800\" fill=\"#ffffff\">nu</text>\n      </g>\n    </g>\n      \n</g><g><rect data-annotation-clearance=\"true\" x=\"71\" y=\"1202\" width=\"211\" height=\"150\" rx=\"28\" fill=\"#771ac9\"/><text x=\"176.5\" y=\"1255\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">客户</text><text data-operating-metric=\"customers\" x=\"176.5\" y=\"1294\" text-anchor=\"middle\" font-size=\"27\" fill=\"#fff\">143M</text><text x=\"176.5\" y=\"1328\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">同比 +12%</text></g><g><rect data-annotation-clearance=\"true\" x=\"292\" y=\"1202\" width=\"211\" height=\"150\" rx=\"28\" fill=\"#771ac9\"/><text x=\"397.5\" y=\"1255\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#fff\">存款</text><text data-operating-metric=\"deposits\" x=\"397.5\" y=\"1294\" text-anchor=\"middle\" font-size=\"27\" fill=\"#fff\">$47.5B</text><text x=\"397.5\" y=\"1328\" text-anchor=\"middle\" font-size=\"22\" fill=\"#fff\">同比 +19%</text></g></g>"
    }
  }
};
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
