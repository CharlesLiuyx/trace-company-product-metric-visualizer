/* MercadoLibre Q3 FY26 Sankey View Adapter. */
(function () {
  'use strict';
  const d = {
  "key": "mercadolibre-q3-fy26",
  "name": "MercadoLibre Q3 FY26 Income Statement",
  "company": "MercadoLibre",
  "meta": {
    "company": "MercadoLibre",
    "title": "MercadoLibre Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/mercadolibre-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1334,
    "titleY": 198,
    "titleSize": 124,
    "titleWeight": 800,
    "titleTextLength": 2460,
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
    "subtitleColor": "#696969",
    "noteColor": "#696969",
    "palette": {
      "source": {
        "node": "#edc949",
        "label": "#929000"
      },
      "hub": {
        "node": "#2b3780",
        "label": "#2b3780"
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
      "source": "#efdfa6",
      "hub": "#2b3780",
      "profit": "#99cd99",
      "cost": "#e08585"
    },
    "linkOpacity": 1,
    "labelYOffset": 0,
    "type": {
      "name": 40,
      "value": 39,
      "note": 29,
      "lineGap": 9
    }
  },
  "annotationsSvg": "\n      <g font-family=\"Noto Sans,Arial,sans-serif\" font-weight=\"400\" fill=\"#696969\">\n        <text x=\"312\" y=\"534\" text-anchor=\"middle\" font-size=\"24\">Intermediation services,</text>\n        <text x=\"312\" y=\"565\" text-anchor=\"middle\" font-size=\"24\">advertising sales</text>\n        <text x=\"360\" y=\"766\" text-anchor=\"middle\" font-size=\"24\">Product sales</text>\n        <text x=\"360\" y=\"796\" text-anchor=\"middle\" font-size=\"24\">+ shipping fees</text>\n        <text x=\"287\" y=\"994\" text-anchor=\"middle\" font-size=\"23\">Payment solution, installments, credit</text>\n        <text x=\"287\" y=\"1025\" text-anchor=\"middle\" font-size=\"23\">&amp; debit card fees, insurtech fees</text>\n        <text x=\"333\" y=\"1289\" text-anchor=\"middle\" font-size=\"24\">Interest earned on loans</text>\n        <text x=\"333\" y=\"1320\" text-anchor=\"middle\" font-size=\"24\">+ credit card transactions</text>\n      </g>",
  "rasterAnnotations": [
    {
      "key": "corporate-handshake",
      "href": "data/assets/raster-annotations/mercadolibre/q2-fy26/corporate-handshake.png",
      "x": 1155,
      "y": 245,
      "width": 242,
      "height": 168
    },
    {
      "key": "commerce-brand",
      "href": "data/assets/raster-annotations/mercadolibre/q2-fy26/commerce-brand.png",
      "x": 72,
      "y": 392,
      "width": 432,
      "height": 112
    },
    {
      "key": "ads-brand",
      "href": "data/assets/raster-annotations/mercadolibre/q2-fy26/ads-brand.png",
      "x": 238,
      "y": 574,
      "width": 151,
      "height": 43
    },
    {
      "key": "envios-brand",
      "href": "data/assets/raster-annotations/mercadolibre/q2-fy26/envios-brand.png",
      "x": 222,
      "y": 668,
      "width": 259,
      "height": 72
    },
    {
      "key": "pago-brand",
      "href": "data/assets/raster-annotations/mercadolibre/q2-fy26/pago-brand.png",
      "x": 71,
      "y": 851,
      "width": 432,
      "height": 115
    },
    {
      "key": "credito-brand",
      "href": "data/assets/raster-annotations/mercadolibre/q2-fy26/credito-brand.png",
      "x": 72,
      "y": 1157,
      "width": 429,
      "height": 113
    }
  ],
  "layout": {
    "scale": 34.5,
    "nodes": {
      "marketplace": {
        "x": 530,
        "y": 441,
        "width": 68,
        "height": 161
      },
      "shipping": {
        "x": 530,
        "y": 726,
        "width": 68,
        "height": 53
      },
      "payments": {
        "x": 530,
        "y": 897,
        "width": 68,
        "height": 75
      },
      "pos": {
        "x": 530,
        "y": 1091,
        "width": 68,
        "height": 2
      },
      "credit": {
        "x": 530,
        "y": 1196,
        "width": 68,
        "height": 84
      },
      "commerce": {
        "x": 884,
        "y": 548,
        "width": 68,
        "height": 212
      },
      "fintech": {
        "x": 884,
        "y": 943,
        "width": 68,
        "height": 159
      },
      "revenue": {
        "x": 1237,
        "y": 635,
        "width": 68,
        "height": 373
      },
      "gross_profit": {
        "x": 1593,
        "y": 545,
        "width": 68,
        "height": 152
      },
      "cost_of_revenue": {
        "x": 1591,
        "y": 880,
        "width": 68,
        "height": 220
      },
      "operating_profit": {
        "x": 1944,
        "y": 463,
        "width": 68,
        "height": 23
      },
      "operating_expenses": {
        "x": 1944,
        "y": 667,
        "width": 68,
        "height": 129
      },
      "net_profit": {
        "x": 2297,
        "y": 364,
        "width": 68,
        "height": 16
      },
      "tax": {
        "x": 2297,
        "y": 526,
        "width": 68,
        "height": 5
      },
      "other": {
        "x": 2297,
        "y": 618,
        "width": 68,
        "height": 2
      },
      "sm": {
        "x": 2297,
        "y": 706,
        "width": 68,
        "height": 43
      },
      "product_development": {
        "x": 2297,
        "y": 875,
        "width": 68,
        "height": 14
      },
      "ga": {
        "x": 2297,
        "y": 1015,
        "width": 68,
        "height": 26
      },
      "provision_doubtful": {
        "x": 2297,
        "y": 1227,
        "width": 68,
        "height": 46
      }
    },
    "labels": {
      "marketplace": {
        "blocks": [
          {
            "x": 569,
            "top": 350,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#929000"
              },
              {
                "text": "+42% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#696969"
              }
            ]
          }
        ]
      },
      "shipping": {
        "blocks": [
          {
            "x": 569,
            "top": 628,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#80bd01"
              },
              {
                "text": "+67% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#696969"
              }
            ]
          }
        ]
      },
      "payments": {
        "blocks": [
          {
            "x": 569,
            "top": 805,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#009ee0"
              },
              {
                "text": "+29% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#696969"
              }
            ]
          }
        ]
      },
      "pos": {
        "blocks": [
          {
            "x": 564,
            "top": 993,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#009ee0"
              },
              {
                "text": "+0% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#696969"
              }
            ]
          },
          {
            "x": 374,
            "top": 1075,
            "anchor": "middle",
            "semanticRole": "source-positioned-name",
            "lines": [
              {
                "text": "Point of sales devices",
                "size": 24,
                "weight": 400,
                "color": "#696969",
                "font": "Noto Sans,Arial,sans-serif"
              }
            ]
          }
        ]
      },
      "credit": {
        "blocks": [
          {
            "x": 569,
            "top": 1103,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#00c8a1"
              },
              {
                "text": "+58% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#696969"
              }
            ]
          }
        ]
      },
      "commerce": {
        "blocks": [
          {
            "x": 914,
            "top": 397,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Commerce",
                "size": 40,
                "weight": 800,
                "color": "#929000"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#929000"
              },
              {
                "text": "+47% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#696969"
              }
            ]
          }
        ]
      },
      "fintech": {
        "blocks": [
          {
            "x": 920,
            "top": 1115,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Fintech",
                "size": 40,
                "weight": 800,
                "color": "#009ee0"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#009ee0"
              },
              {
                "text": "+42% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#696969"
              }
            ]
          }
        ]
      },
      "revenue": {
        "blocks": [
          {
            "x": 1272,
            "top": 487,
            "anchor": "middle",
            "lineGap": 9,
            "lines": [
              {
                "text": "Net Revenue",
                "size": 40,
                "weight": 800,
                "color": "#2b3780"
              },
              {
                "text": "$value",
                "size": 39,
                "weight": 400,
                "color": "#2b3780"
              },
              {
                "text": "+45% Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#696969"
              }
            ]
          }
        ]
      },
      "gross_profit": {
        "blocks": [
          {
            "x": 1624,
            "top": 354,
            "anchor": "middle",
            "lineGap": 9,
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
                "text": "41% margin",
                "size": 29,
                "weight": 400,
                "color": "#696969"
              },
              {
                "text": "(3pp) Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#696969"
              }
            ]
          }
        ]
      },
      "cost_of_revenue": {
        "blocks": [
          {
            "x": 1621,
            "top": 1115,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Cost of",
                "size": 36,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "revenue",
                "size": 36,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 37,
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
            "x": 1976,
            "top": 274,
            "anchor": "middle",
            "lineGap": 9,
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
                "text": "6% margin",
                "size": 29,
                "weight": 400,
                "color": "#696969"
              },
              {
                "text": "(3pp) Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#696969"
              }
            ]
          }
        ]
      },
      "operating_expenses": {
        "blocks": [
          {
            "x": 1966,
            "top": 815,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Operating",
                "size": 38,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "expenses",
                "size": 38,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 38,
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
            "x": 2480,
            "top": 299,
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
                "text": "4% margin",
                "size": 29,
                "weight": 400,
                "color": "#696969"
              },
              {
                "text": "(2pp) Y/Y",
                "size": 29,
                "weight": 400,
                "color": "#696969"
              }
            ]
          }
        ]
      },
      "tax": {
        "blocks": [
          {
            "x": 2479,
            "top": 483,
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
                "size": 31,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "other": {
        "blocks": [
          {
            "x": 2479,
            "top": 578,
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
                "size": 31,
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
            "x": 2480,
            "top": 686,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Sales &",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "Marketing",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "product_development": {
        "blocks": [
          {
            "x": 2482,
            "top": 839,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Product",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "Development",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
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
            "x": 2480,
            "top": 995,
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
                "text": "Admin",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              }
            ]
          }
        ]
      },
      "provision_doubtful": {
        "blocks": [
          {
            "x": 2480,
            "top": 1161,
            "anchor": "middle",
            "lineGap": 8,
            "lines": [
              {
                "text": "Provision",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "doubtful",
                "size": 32,
                "weight": 800,
                "color": "#941100"
              },
              {
                "text": "$value",
                "size": 30,
                "weight": 400,
                "color": "#941100"
              },
              {
                "text": "Interest margin",
                "size": 29,
                "weight": 400,
                "color": "#696969"
              },
              {
                "text": "after losses 20%",
                "size": 29,
                "weight": 400,
                "color": "#696969"
              }
            ]
          }
        ]
      }
    }
  },
  "nodes": [
    {
      "id": "marketplace",
      "col": 0,
      "order": 0,
      "type": "source",
      "label": "Intermediation services and advertising sales",
      "value": 4.6,
      "valueText": "$4.6B",
      "color": "#edc949",
      "labelColor": "#929000",
      "linkTint": "#efdfa6",
      "notes": [
        "+42% Y/Y"
      ]
    },
    {
      "id": "shipping",
      "col": 0,
      "order": 1,
      "type": "source",
      "label": "Product sales and shipping fees",
      "value": 1.5,
      "valueText": "$1.5B",
      "color": "#80bd01",
      "labelColor": "#80bd01",
      "linkTint": "#bfd985",
      "notes": [
        "+67% Y/Y"
      ]
    },
    {
      "id": "payments",
      "col": 0,
      "order": 2,
      "type": "source",
      "label": "Payment solution, installments, credit & debit card fees, insurtech fees",
      "value": 2.2,
      "valueText": "$2.2B",
      "color": "#009ee0",
      "labelColor": "#009ee0",
      "linkTint": "#85cbe9",
      "notes": [
        "+29% Y/Y"
      ]
    },
    {
      "id": "pos",
      "col": 0,
      "order": 3,
      "type": "source",
      "label": "Point of sales devices",
      "value": 0.017,
      "valueText": "$17M",
      "color": "#009ee0",
      "labelColor": "#009ee0",
      "linkTint": "#85cbe9",
      "notes": [
        "+0% Y/Y"
      ]
    },
    {
      "id": "credit",
      "col": 0,
      "order": 4,
      "type": "source",
      "label": "Interest earned on loans and credit card transactions",
      "value": 2.4,
      "valueText": "$2.4B",
      "color": "#00c8a1",
      "labelColor": "#00c8a1",
      "linkTint": "#85dfcd",
      "notes": [
        "+58% Y/Y"
      ]
    },
    {
      "id": "commerce",
      "col": 1,
      "order": 0,
      "type": "hub",
      "label": "Commerce",
      "value": 6.1,
      "valueText": "$6.1B",
      "color": "#edc949",
      "labelColor": "#929000",
      "linkTint": "#efdfa6",
      "notes": [
        "+47% Y/Y"
      ]
    },
    {
      "id": "fintech",
      "col": 1,
      "order": 1,
      "type": "hub",
      "label": "Fintech",
      "value": 4.6,
      "valueText": "$4.6B",
      "color": "#009ee0",
      "labelColor": "#009ee0",
      "linkTint": "#85cbe9",
      "notes": [
        "+42% Y/Y"
      ]
    },
    {
      "id": "revenue",
      "col": 2,
      "order": 0,
      "type": "hub",
      "label": "Net Revenue",
      "value": 10.8,
      "valueText": "$10.8B",
      "color": "#2b3780",
      "labelColor": "#2b3780",
      "linkTint": "#2b3780",
      "notes": [
        "+45% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "col": 3,
      "order": 0,
      "type": "profit",
      "label": "Gross profit",
      "value": 4.4,
      "valueText": "$4.4B",
      "notes": [
        "41% margin",
        "(3pp) Y/Y"
      ],
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "linkTint": "#99cd99"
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
      "value": 6.4,
      "valueText": "($6.4B)",
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    },
    {
      "id": "operating_profit",
      "col": 4,
      "order": 0,
      "type": "profit",
      "label": "Operating profit",
      "value": 0.7,
      "valueText": "$0.7B",
      "notes": [
        "6% margin",
        "(3pp) Y/Y"
      ],
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "linkTint": "#99cd99"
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
      "value": 3.7,
      "valueText": "($3.7B)",
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    },
    {
      "id": "net_profit",
      "col": 5,
      "order": 0,
      "type": "profit",
      "label": "Net profit",
      "value": 0.4,
      "valueText": "$0.4B",
      "notes": [
        "4% margin",
        "(2pp) Y/Y"
      ],
      "color": "#2ca02c",
      "labelColor": "#008f51",
      "linkTint": "#99cd99"
    },
    {
      "id": "tax",
      "col": 5,
      "order": 1,
      "type": "cost",
      "label": "Tax",
      "value": 0.2,
      "valueText": "($0.2B)",
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    },
    {
      "id": "other",
      "col": 5,
      "order": 2,
      "type": "cost",
      "label": "Other",
      "value": 0.1,
      "valueText": "($0.1B)",
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    },
    {
      "id": "sm",
      "col": 5,
      "order": 3,
      "type": "cost",
      "label": [
        "Sales &",
        "Marketing"
      ],
      "value": 1.2,
      "valueText": "($1.2B)",
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    },
    {
      "id": "product_development",
      "col": 5,
      "order": 4,
      "type": "cost",
      "label": [
        "Product",
        "Development"
      ],
      "value": 0.8,
      "valueText": "($0.8B)",
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    },
    {
      "id": "ga",
      "col": 5,
      "order": 5,
      "type": "cost",
      "label": [
        "General &",
        "Admin"
      ],
      "value": 0.4,
      "valueText": "($0.4B)",
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    },
    {
      "id": "provision_doubtful",
      "col": 5,
      "order": 6,
      "type": "cost",
      "label": [
        "Provision",
        "doubtful"
      ],
      "value": 1.3,
      "valueText": "($1.3B)",
      "notes": [
        "Interest margin after losses 20%"
      ],
      "color": "#cc0000",
      "labelColor": "#941100",
      "linkTint": "#e08585"
    }
  ],
  "links": [
    {
      "source": "marketplace",
      "target": "commerce",
      "value": 4.6,
      "width": 161,
      "sourceWidth": 161,
      "targetWidth": 160,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#efdfa6"
    },
    {
      "source": "shipping",
      "target": "commerce",
      "value": 1.5,
      "width": 53,
      "sourceWidth": 53,
      "targetWidth": 52,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#bfd985"
    },
    {
      "source": "payments",
      "target": "fintech",
      "value": 2.2,
      "width": 75,
      "sourceWidth": 75,
      "targetWidth": 74,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#85cbe9"
    },
    {
      "source": "pos",
      "target": "fintech",
      "value": 0.017,
      "width": 2,
      "sourceWidth": 2,
      "targetWidth": 2,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#85cbe9"
    },
    {
      "source": "credit",
      "target": "fintech",
      "value": 2.4,
      "width": 84,
      "sourceWidth": 84,
      "targetWidth": 83,
      "sourceOrder": 0,
      "targetOrder": 2,
      "linkTint": "#85dfcd"
    },
    {
      "source": "commerce",
      "target": "revenue",
      "value": 6.1,
      "width": 212,
      "sourceWidth": 212,
      "targetWidth": 213,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#efdfa6"
    },
    {
      "source": "fintech",
      "target": "revenue",
      "value": 4.6,
      "width": 159,
      "sourceWidth": 159,
      "targetWidth": 160,
      "sourceOrder": 0,
      "targetOrder": 1,
      "linkTint": "#85cbe9"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 4.4,
      "width": 152,
      "sourceWidth": 152,
      "targetWidth": 152,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "revenue",
      "target": "cost_of_revenue",
      "value": 6.4,
      "width": 221,
      "sourceWidth": 221,
      "targetWidth": 220,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 0.7,
      "width": 24,
      "sourceWidth": 24,
      "targetWidth": 23,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 3.7,
      "width": 128,
      "sourceWidth": 128,
      "targetWidth": 129,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 0.4,
      "width": 16,
      "sourceWidth": 16,
      "targetWidth": 16,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#99cd99"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 0.2,
      "width": 5,
      "sourceWidth": 5,
      "targetWidth": 5,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_profit",
      "target": "other",
      "value": 0.1,
      "width": 2,
      "sourceWidth": 2,
      "targetWidth": 2,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "sm",
      "value": 1.2,
      "width": 43,
      "sourceWidth": 43,
      "targetWidth": 43,
      "sourceOrder": 0,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "product_development",
      "value": 0.8,
      "width": 13,
      "sourceWidth": 13,
      "targetWidth": 14,
      "sourceOrder": 1,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "ga",
      "value": 0.4,
      "width": 26,
      "sourceWidth": 26,
      "targetWidth": 26,
      "sourceOrder": 2,
      "targetOrder": 0,
      "linkTint": "#e08585"
    },
    {
      "source": "operating_expenses",
      "target": "provision_doubtful",
      "value": 1.3,
      "width": 47,
      "sourceWidth": 47,
      "targetWidth": 46,
      "sourceOrder": 3,
      "targetOrder": 0,
      "linkTint": "#e08585"
    }
  ],
  "i18n": {
    "zh": {
      "name": "美客多 · 2026 财年第三季度",
      "meta": {
        "title": "美客多 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "titleSize": 112,
        "titleTextLength": 1500
      },
      "annotationsSvg": "\n      <g font-family=\"Noto Sans,Arial,sans-serif\" font-weight=\"400\" fill=\"#696969\">\n        <text x=\"312\" y=\"534\" text-anchor=\"middle\" font-size=\"24\">撮合服务、</text>\n        <text x=\"312\" y=\"565\" text-anchor=\"middle\" font-size=\"24\">广告销售</text>\n        <text x=\"360\" y=\"766\" text-anchor=\"middle\" font-size=\"24\">商品销售</text>\n        <text x=\"360\" y=\"796\" text-anchor=\"middle\" font-size=\"24\">+ 配送费</text>\n        <text x=\"287\" y=\"994\" text-anchor=\"middle\" font-size=\"21\">支付解决方案、分期、信用卡</text>\n        <text x=\"287\" y=\"1025\" text-anchor=\"middle\" font-size=\"21\">及借记卡手续费、保险科技费</text>\n        <text x=\"333\" y=\"1289\" text-anchor=\"middle\" font-size=\"24\">贷款利息收入</text>\n        <text x=\"333\" y=\"1320\" text-anchor=\"middle\" font-size=\"24\">+ 信用卡交易</text>\n      </g>",
      "nodes": {
        "marketplace": {
          "label": "撮合服务与广告销售",
          "notes": [
            "同比 +42%"
          ]
        },
        "shipping": {
          "label": "商品销售与配送费",
          "notes": [
            "同比 +67%"
          ]
        },
        "payments": {
          "label": "支付解决方案、分期、信用卡及借记卡手续费、保险科技费",
          "notes": [
            "同比 +29%"
          ]
        },
        "pos": {
          "label": "销售点设备",
          "notes": [
            "同比 +0%"
          ]
        },
        "credit": {
          "label": "贷款与信用卡交易利息收入",
          "notes": [
            "同比 +58%"
          ]
        },
        "commerce": {
          "label": "电商",
          "notes": [
            "同比 +47%"
          ]
        },
        "fintech": {
          "label": "金融科技",
          "notes": [
            "同比 +42%"
          ]
        },
        "revenue": {
          "label": "净收入",
          "notes": [
            "同比 +45%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 41%",
            "同比 (3 个百分点)"
          ]
        },
        "cost_of_revenue": {
          "label": "收入成本"
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 6%",
            "同比 (3 个百分点)"
          ]
        },
        "operating_expenses": {
          "label": "运营费用"
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 4%",
            "同比 (2 个百分点)"
          ]
        },
        "tax": {
          "label": "税费"
        },
        "other": {
          "label": "其他"
        },
        "sm": {
          "label": "销售与营销"
        },
        "product_development": {
          "label": "产品开发"
        },
        "ga": {
          "label": "管理费用"
        },
        "provision_doubtful": {
          "label": "坏账准备",
          "notes": [
            "损失后利息利润率 20%"
          ]
        }
      },
      "layout": {
        "labels": {
          "marketplace": {
            "blocks": [
              {
                "x": 569,
                "top": 350,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#929000"
                  },
                  {
                    "text": "同比 +42%",
                    "size": 29,
                    "weight": 400,
                    "color": "#696969"
                  }
                ]
              }
            ]
          },
          "shipping": {
            "blocks": [
              {
                "x": 569,
                "top": 628,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#80bd01"
                  },
                  {
                    "text": "同比 +67%",
                    "size": 29,
                    "weight": 400,
                    "color": "#696969"
                  }
                ]
              }
            ]
          },
          "payments": {
            "blocks": [
              {
                "x": 569,
                "top": 805,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#009ee0"
                  },
                  {
                    "text": "同比 +29%",
                    "size": 29,
                    "weight": 400,
                    "color": "#696969"
                  }
                ]
              }
            ]
          },
          "pos": {
            "blocks": [
              {
                "x": 564,
                "top": 993,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#009ee0"
                  },
                  {
                    "text": "同比 +0%",
                    "size": 29,
                    "weight": 400,
                    "color": "#696969"
                  }
                ]
              },
              {
                "x": 374,
                "top": 1075,
                "anchor": "middle",
                "semanticRole": "source-positioned-name",
                "lines": [
                  {
                    "text": "销售点设备",
                    "size": 24,
                    "weight": 400,
                    "color": "#696969"
                  }
                ]
              }
            ]
          },
          "credit": {
            "blocks": [
              {
                "x": 569,
                "top": 1103,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#00c8a1"
                  },
                  {
                    "text": "同比 +58%",
                    "size": 29,
                    "weight": 400,
                    "color": "#696969"
                  }
                ]
              }
            ]
          },
          "commerce": {
            "blocks": [
              {
                "x": 914,
                "top": 397,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "电商",
                    "size": 40,
                    "weight": 800,
                    "color": "#929000"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#929000"
                  },
                  {
                    "text": "同比 +47%",
                    "size": 29,
                    "weight": 400,
                    "color": "#696969"
                  }
                ]
              }
            ]
          },
          "fintech": {
            "blocks": [
              {
                "x": 920,
                "top": 1115,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "金融科技",
                    "size": 40,
                    "weight": 800,
                    "color": "#009ee0"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#009ee0"
                  },
                  {
                    "text": "同比 +42%",
                    "size": 29,
                    "weight": 400,
                    "color": "#696969"
                  }
                ]
              }
            ]
          },
          "revenue": {
            "blocks": [
              {
                "x": 1272,
                "top": 487,
                "anchor": "middle",
                "lineGap": 9,
                "lines": [
                  {
                    "text": "净收入",
                    "size": 40,
                    "weight": 800,
                    "color": "#2b3780"
                  },
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400,
                    "color": "#2b3780"
                  },
                  {
                    "text": "同比 +45%",
                    "size": 29,
                    "weight": 400,
                    "color": "#696969"
                  }
                ]
              }
            ]
          },
          "gross_profit": {
            "blocks": [
              {
                "x": 1624,
                "top": 354,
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
                    "text": "利润率 41%",
                    "size": 29,
                    "weight": 400,
                    "color": "#696969"
                  },
                  {
                    "text": "同比 (3 个百分点)",
                    "size": 29,
                    "weight": 400,
                    "color": "#696969"
                  }
                ]
              }
            ]
          },
          "cost_of_revenue": {
            "blocks": [
              {
                "x": 1621,
                "top": 1115,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "收入",
                    "size": 36,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "成本",
                    "size": 36,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 37,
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
                "x": 1976,
                "top": 274,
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
                    "text": "利润率 6%",
                    "size": 29,
                    "weight": 400,
                    "color": "#696969"
                  },
                  {
                    "text": "同比 (3 个百分点)",
                    "size": 29,
                    "weight": 400,
                    "color": "#696969"
                  }
                ]
              }
            ]
          },
          "operating_expenses": {
            "blocks": [
              {
                "x": 1966,
                "top": 815,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "运营",
                    "size": 38,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "费用",
                    "size": 38,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 38,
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
                "x": 2480,
                "top": 299,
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
                    "text": "利润率 4%",
                    "size": 29,
                    "weight": 400,
                    "color": "#696969"
                  },
                  {
                    "text": "同比 (2 个百分点)",
                    "size": 29,
                    "weight": 400,
                    "color": "#696969"
                  }
                ]
              }
            ]
          },
          "tax": {
            "blocks": [
              {
                "x": 2479,
                "top": 483,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "税费",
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
          "other": {
            "blocks": [
              {
                "x": 2479,
                "top": 578,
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
                    "size": 31,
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
                "x": 2480,
                "top": 686,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "销售与",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "营销",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "product_development": {
            "blocks": [
              {
                "x": 2482,
                "top": 839,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "产品",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "开发",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 30,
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
                "x": 2480,
                "top": 995,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "管理",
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
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  }
                ]
              }
            ]
          },
          "provision_doubtful": {
            "blocks": [
              {
                "x": 2480,
                "top": 1161,
                "anchor": "middle",
                "lineGap": 8,
                "lines": [
                  {
                    "text": "坏账",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "准备",
                    "size": 32,
                    "weight": 800,
                    "color": "#941100"
                  },
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400,
                    "color": "#941100"
                  },
                  {
                    "text": "损失后利息",
                    "size": 29,
                    "weight": 400,
                    "color": "#696969"
                  },
                  {
                    "text": "利润率 20%",
                    "size": 29,
                    "weight": 400,
                    "color": "#696969"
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
