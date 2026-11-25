/* Amgen Q3 FY26, measured from the Source raster. */
(function () {
  const d = {
  "key": "amgen-q3-fy26",
  "name": "Amgen · Q3 FY26",
  "company": "Amgen",
  "meta": {
    "company": "Amgen",
    "title": "Amgen Q3 FY26 Income Statement",
    "period": "Q3 FY26",
    "periodNote": "Ending Sep. 2026",
    "currency": "$",
    "unit": "B",
    "decimals": 1,
    "referenceImage": {
      "src": "input/processed/amgen-q3-fy26.png",
      "width": 2667,
      "height": 1500
    },
    "titleX": 1333.5,
    "titleY": 199,
    "titleSize": 128,
    "titleWeight": 800,
    "titleTextLength": 2160,
    "hidePeriodStamp": true
  },
  "render": {
    "background": "#f2f2f2",
    "nodeRadius": 0,
    "interfaceAudit": {
      "mode": "error"
    },
    "allowRasterAnnotations": true,
    "titleColor": "#155077",
    "noteColor": "#666666",
    "palette": {
      "source": {
        "node": "#2162a5",
        "label": "#2161a4"
      },
      "hub": {
        "node": "#2162a5",
        "label": "#2161a4"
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
      "source": "#2162a5",
      "hub": "#2162a5",
      "profit": "#2ca02c",
      "cost": "#cc0000"
    },
    "linkOpacity": 0.45
  },
  "rasterAnnotations": [
    {
      "key": "amgen-company-logo",
      "href": "data/assets/raster-annotations/amgen/company-logo.png",
      "x": 756.6,
      "y": 253.9,
      "width": 560.0,
      "height": 152.4
    },
    {
      "key": "amgen-product-repatha",
      "href": "data/assets/raster-annotations/amgen/product-repatha.png",
      "x": 13.0,
      "y": 294.85,
      "width": 179.7,
      "height": 83.3,
      "pairedNode": "repatha",
      "pairedTarget": "node"
    },
    {
      "key": "amgen-product-prolia",
      "href": "data/assets/raster-annotations/amgen/product-prolia.png",
      "x": 14.3,
      "y": 415.9,
      "width": 178.4,
      "height": 91.2,
      "pairedNode": "prolia",
      "pairedTarget": "node"
    },
    {
      "key": "amgen-product-evenity",
      "href": "data/assets/raster-annotations/amgen/product-evenity.png",
      "x": 14.3,
      "y": 560.85,
      "width": 178.4,
      "height": 57.3,
      "pairedNode": "evenity",
      "pairedTarget": "node"
    },
    {
      "key": "amgen-product-blincyto",
      "href": "data/assets/raster-annotations/amgen/product-blincyto.png",
      "x": 9.1,
      "y": 690.05,
      "width": 191.4,
      "height": 72.9,
      "pairedNode": "blincyto",
      "pairedTarget": "node"
    },
    {
      "key": "amgen-product-tezspire",
      "href": "data/assets/raster-annotations/amgen/product-tezspire.png",
      "x": 7.8,
      "y": 823.75,
      "width": 191.4,
      "height": 75.5,
      "pairedNode": "tezspire",
      "pairedTarget": "node"
    },
    {
      "key": "amgen-product-tepezza",
      "href": "data/assets/raster-annotations/amgen/product-tepezza.png",
      "x": 6.5,
      "y": 921.9,
      "width": 234.4,
      "height": 117.2,
      "pairedNode": "tepezza",
      "pairedTarget": "node"
    }
  ],
  "layout": {
    "scale": 27.6,
    "nodes": {
      "repatha": {
        "x": 468,
        "y": 322,
        "width": 73,
        "height": 29
      },
      "prolia": {
        "x": 468,
        "y": 453,
        "width": 73,
        "height": 17
      },
      "evenity": {
        "x": 468,
        "y": 579,
        "width": 73,
        "height": 21
      },
      "blincyto": {
        "x": 468,
        "y": 720,
        "width": 73,
        "height": 13
      },
      "tezspire": {
        "x": 468,
        "y": 854,
        "width": 73,
        "height": 15
      },
      "tepezza": {
        "x": 468,
        "y": 973,
        "width": 73,
        "height": 15
      },
      "other_products": {
        "x": 468,
        "y": 1104,
        "width": 73,
        "height": 164
      },
      "product_sales": {
        "x": 842,
        "y": 661,
        "width": 73,
        "height": 274.5
      },
      "other_revenue": {
        "x": 842,
        "y": 1191,
        "width": 73,
        "height": 13.5
      },
      "revenue": {
        "x": 1216,
        "y": 748,
        "width": 72,
        "height": 288
      },
      "gross_profit": {
        "x": 1587,
        "y": 662,
        "width": 73,
        "height": 211
      },
      "cost_of_sales": {
        "x": 1589,
        "y": 1117,
        "width": 73,
        "height": 77
      },
      "operating_profit": {
        "x": 1963,
        "y": 581,
        "width": 73,
        "height": 102
      },
      "operating_expenses": {
        "x": 1963,
        "y": 857,
        "width": 73,
        "height": 108
      },
      "other_income": {
        "x": 2176,
        "y": 425.5,
        "width": 73,
        "height": 45.0
      },
      "net_profit": {
        "x": 2336,
        "y": 452,
        "width": 73,
        "height": 107
      },
      "interest": {
        "x": 2336,
        "y": 704.5,
        "width": 73,
        "height": 22.5
      },
      "tax": {
        "x": 2336,
        "y": 835,
        "width": 73,
        "height": 18
      },
      "rnd": {
        "x": 2336,
        "y": 982,
        "width": 73,
        "height": 60
      },
      "sga": {
        "x": 2336,
        "y": 1159,
        "width": 73,
        "height": 47
      },
      "other_opex": {
        "x": 2336,
        "y": 1314,
        "width": 73,
        "height": 2.5
      }
    },
    "labels": {
      "repatha": {
        "blocks": [
          {
            "x": 407.6,
            "top": 316.4,
            "anchor": "end",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Repatha",
                "size": 39,
                "weight": 800
              }
            ]
          },
          {
            "x": 507.9,
            "top": 238.3,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 34,
                "weight": 400
              }
            ]
          },
          {
            "x": 507.9,
            "top": 282.6,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+37% Y/Y",
                "size": 26,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "prolia": {
        "blocks": [
          {
            "x": 382.9,
            "top": 438.0,
            "anchor": "end",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Prolia",
                "size": 39,
                "weight": 800
              }
            ]
          },
          {
            "x": 510.5,
            "top": 371.1,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 34,
                "weight": 400
              }
            ]
          },
          {
            "x": 510.5,
            "top": 415.4,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "(45%) Y/Y",
                "size": 26,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "evenity": {
        "blocks": [
          {
            "x": 407.6,
            "top": 567.8,
            "anchor": "end",
            "semanticRole": "name",
            "lines": [
              {
                "text": "EVENITY",
                "size": 39,
                "weight": 800
              }
            ]
          },
          {
            "x": 507.9,
            "top": 496.2,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 34,
                "weight": 400
              }
            ]
          },
          {
            "x": 507.9,
            "top": 540.4,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+39% Y/Y",
                "size": 26,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "blincyto": {
        "blocks": [
          {
            "x": 423.2,
            "top": 705.8,
            "anchor": "end",
            "semanticRole": "name",
            "lines": [
              {
                "text": "BLINCYTO",
                "size": 39,
                "weight": 800
              }
            ]
          },
          {
            "x": 507.9,
            "top": 635.5,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 34,
                "weight": 400
              }
            ]
          },
          {
            "x": 507.9,
            "top": 679.8,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+20% Y/Y",
                "size": 26,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "tezspire": {
        "blocks": [
          {
            "x": 408.9,
            "top": 841.3,
            "anchor": "end",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Tezspire",
                "size": 39,
                "weight": 800
              }
            ]
          },
          {
            "x": 505.3,
            "top": 770.9,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 34,
                "weight": 400
              }
            ]
          },
          {
            "x": 505.3,
            "top": 815.2,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+48% Y/Y",
                "size": 26,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "tepezza": {
        "blocks": [
          {
            "x": 403.7,
            "top": 957.2,
            "anchor": "end",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Tepezza",
                "size": 39,
                "weight": 800
              }
            ]
          },
          {
            "x": 501.4,
            "top": 888.1,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 34,
                "weight": 400
              }
            ]
          },
          {
            "x": 501.4,
            "top": 932.4,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "(6%) Y/Y",
                "size": 26,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "other_products": {
        "blocks": [
          {
            "x": 384.2,
            "top": 1162.9,
            "anchor": "end",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Other",
                "size": 39,
                "weight": 800
              }
            ]
          },
          {
            "x": 500.1,
            "top": 1019.7,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 34,
                "weight": 400
              }
            ]
          },
          {
            "x": 500.1,
            "top": 1063.9,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+10% Y/Y",
                "size": 26,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "product_sales": {
        "blocks": [
          {
            "x": 876.4,
            "top": 458.4,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Product",
                "size": 39,
                "weight": 800
              }
            ]
          },
          {
            "x": 876.4,
            "top": 511.8,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "sales",
                "size": 39,
                "weight": 800
              }
            ]
          },
          {
            "x": 876.4,
            "top": 563.9,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              }
            ]
          },
          {
            "x": 876.4,
            "top": 617.3,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+8% Y/Y",
                "size": 28,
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
            "x": 877.7,
            "top": 1043.1,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Other",
                "size": 39,
                "weight": 800
              }
            ]
          },
          {
            "x": 877.7,
            "top": 1096.5,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              }
            ]
          },
          {
            "x": 877.7,
            "top": 1147.3,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+15% Y/Y",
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
            "x": 1243.6,
            "top": 600.3,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Revenue",
                "size": 39,
                "weight": 800
              }
            ]
          },
          {
            "x": 1243.6,
            "top": 652.4,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              }
            ]
          },
          {
            "x": 1243.6,
            "top": 705.8,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+8% Y/Y",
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
            "x": 1629.1,
            "top": 424.5,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Gross",
                "size": 39,
                "weight": 800
              }
            ]
          },
          {
            "x": 1629.1,
            "top": 477.9,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "profit",
                "size": 39,
                "weight": 800
              }
            ]
          },
          {
            "x": 1629.1,
            "top": 528.7,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              }
            ]
          },
          {
            "x": 1629.1,
            "top": 580.8,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "73% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 1629.1,
            "top": 618.6,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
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
      "cost_of_sales": {
        "blocks": [
          {
            "x": 1629.1,
            "top": 1211.1,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Cost of sales",
                "size": 35,
                "weight": 800
              }
            ]
          },
          {
            "x": 1629.1,
            "top": 1260.6,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 35,
                "weight": 400
              }
            ]
          }
        ]
      },
      "operating_profit": {
        "blocks": [
          {
            "x": 1998.9,
            "top": 341.2,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Operating",
                "size": 39,
                "weight": 800
              }
            ]
          },
          {
            "x": 1998.9,
            "top": 394.6,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "profit",
                "size": 39,
                "weight": 800
              }
            ]
          },
          {
            "x": 1998.9,
            "top": 445.4,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              }
            ]
          },
          {
            "x": 1998.9,
            "top": 497.5,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "36% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 1998.9,
            "top": 535.2,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+9pp Y/Y",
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
            "x": 1998.9,
            "top": 981.9,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Operating",
                "size": 35,
                "weight": 800
              }
            ]
          },
          {
            "x": 1998.9,
            "top": 1028.8,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "expenses",
                "size": 35,
                "weight": 800
              }
            ]
          },
          {
            "x": 1998.9,
            "top": 1075.7,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 35,
                "weight": 400
              }
            ]
          }
        ]
      },
      "other_income": {
        "blocks": [
          {
            "x": 2208.6,
            "top": 333.4,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Other",
                "size": 31,
                "weight": 800
              }
            ]
          },
          {
            "x": 2208.6,
            "top": 376.3,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              }
            ]
          }
        ]
      },
      "net_profit": {
        "blocks": [
          {
            "x": 2526.4,
            "top": 411.5,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Net",
                "size": 39,
                "weight": 800
              }
            ]
          },
          {
            "x": 2526.4,
            "top": 464.9,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "profit",
                "size": 39,
                "weight": 800
              }
            ]
          },
          {
            "x": 2526.4,
            "top": 515.7,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 39,
                "weight": 400
              }
            ]
          },
          {
            "x": 2526.4,
            "top": 566.5,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "37% margin",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2526.4,
            "top": 605.5,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "+4pp Y/Y",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          }
        ]
      },
      "interest": {
        "blocks": [
          {
            "x": 2521.1,
            "top": 677.2,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Interest",
                "size": 31,
                "weight": 800
              }
            ]
          },
          {
            "x": 2521.1,
            "top": 720.1,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              }
            ]
          }
        ]
      },
      "tax": {
        "blocks": [
          {
            "x": 2523.8,
            "top": 807.4,
            "anchor": "middle",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Tax",
                "size": 31,
                "weight": 800
              }
            ]
          },
          {
            "x": 2523.8,
            "top": 850.4,
            "anchor": "middle",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 31,
                "weight": 400
              }
            ]
          }
        ]
      },
      "rnd": {
        "blocks": [
          {
            "x": 2441.7,
            "top": 975.4,
            "anchor": "start",
            "semanticRole": "name",
            "lines": [
              {
                "text": "R&D",
                "size": 30,
                "weight": 800
              }
            ]
          },
          {
            "x": 2514.6,
            "top": 975.4,
            "anchor": "start",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 30,
                "weight": 400
              }
            ]
          },
          {
            "x": 2526.4,
            "top": 1017.1,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "20% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2526.4,
            "top": 1056.1,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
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
      "sga": {
        "blocks": [
          {
            "x": 2426.1,
            "top": 1135.6,
            "anchor": "start",
            "semanticRole": "name",
            "lines": [
              {
                "text": "SG&A",
                "size": 30,
                "weight": 800
              }
            ]
          },
          {
            "x": 2521.1,
            "top": 1135.6,
            "anchor": "start",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 30,
                "weight": 400
              }
            ]
          },
          {
            "x": 2526.4,
            "top": 1177.2,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "16% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2526.4,
            "top": 1216.3,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "(2pp) Y/Y",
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
            "x": 2426.1,
            "top": 1293.1,
            "anchor": "start",
            "semanticRole": "name",
            "lines": [
              {
                "text": "Other",
                "size": 30,
                "weight": 800
              }
            ]
          },
          {
            "x": 2515.9,
            "top": 1293.1,
            "anchor": "start",
            "semanticRole": "amount",
            "lines": [
              {
                "text": "$value",
                "size": 30,
                "weight": 400
              }
            ]
          },
          {
            "x": 2526.4,
            "top": 1334.8,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "1% of revenue",
                "size": 28,
                "weight": 400,
                "color": "#666666"
              }
            ]
          },
          {
            "x": 2526.4,
            "top": 1373.9,
            "anchor": "middle",
            "semanticRole": "note",
            "lines": [
              {
                "text": "(3pp) Y/Y",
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
      "id": "repatha",
      "type": "source",
      "label": "Repatha",
      "value": 1.085,
      "notes": [
        "+37% Y/Y"
      ]
    },
    {
      "id": "prolia",
      "type": "source",
      "label": "Prolia",
      "value": 0.632,
      "notes": [
        "(45%) Y/Y"
      ]
    },
    {
      "id": "evenity",
      "type": "source",
      "label": "EVENITY",
      "value": 0.751,
      "notes": [
        "+39% Y/Y"
      ]
    },
    {
      "id": "blincyto",
      "type": "source",
      "label": "BLINCYTO",
      "value": 0.496,
      "notes": [
        "+20% Y/Y"
      ]
    },
    {
      "id": "tezspire",
      "type": "source",
      "label": "Tezspire",
      "value": 0.538,
      "notes": [
        "+48% Y/Y"
      ]
    },
    {
      "id": "tepezza",
      "type": "source",
      "label": "Tepezza",
      "value": 0.526,
      "notes": [
        "(6%) Y/Y"
      ]
    },
    {
      "id": "other_products",
      "type": "source",
      "label": "Other",
      "value": 5.855,
      "notes": [
        "+10% Y/Y"
      ]
    },
    {
      "id": "product_sales",
      "type": "hub",
      "label": "Product sales",
      "value": 9.883,
      "notes": [
        "+8% Y/Y"
      ]
    },
    {
      "id": "other_revenue",
      "type": "source",
      "label": "Other",
      "value": 0.482,
      "notes": [
        "+15% Y/Y"
      ]
    },
    {
      "id": "revenue",
      "type": "hub",
      "label": "Revenue",
      "value": 10.365,
      "notes": [
        "+8% Y/Y"
      ]
    },
    {
      "id": "gross_profit",
      "type": "profit",
      "label": "Gross profit",
      "value": 7.577,
      "notes": [
        "73% margin",
        "+5pp Y/Y"
      ]
    },
    {
      "id": "cost_of_sales",
      "type": "cost",
      "label": "Cost of sales",
      "value": 2.788,
      "notes": []
    },
    {
      "id": "operating_profit",
      "type": "profit",
      "label": "Operating profit",
      "value": 3.71,
      "notes": [
        "36% margin",
        "+9pp Y/Y"
      ]
    },
    {
      "id": "operating_expenses",
      "type": "cost",
      "label": "Operating expenses",
      "value": 3.867,
      "notes": []
    },
    {
      "id": "other_income",
      "type": "profit",
      "label": "Other",
      "value": 1.629,
      "notes": []
    },
    {
      "id": "net_profit",
      "type": "profit",
      "label": "Net profit",
      "value": 3.864,
      "notes": [
        "37% margin",
        "+4pp Y/Y"
      ]
    },
    {
      "id": "interest",
      "type": "cost",
      "label": "Interest",
      "value": 0.653,
      "notes": []
    },
    {
      "id": "tax",
      "type": "cost",
      "label": "Tax",
      "value": 0.822,
      "notes": []
    },
    {
      "id": "rnd",
      "type": "cost",
      "label": "R&D",
      "value": 2.111,
      "notes": [
        "20% of revenue",
        "+0pp Y/Y"
      ]
    },
    {
      "id": "sga",
      "type": "cost",
      "label": "SG&A",
      "value": 1.68,
      "notes": [
        "16% of revenue",
        "(2pp) Y/Y"
      ]
    },
    {
      "id": "other_opex",
      "type": "cost",
      "label": "Other",
      "value": 0.076,
      "notes": [
        "1% of revenue",
        "(3pp) Y/Y"
      ]
    }
  ],
  "links": [
    {
      "source": "repatha",
      "target": "product_sales",
      "value": 1.085,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 29,
      "targetWidth": 30,
      "y0": 336.5,
      "y1": 676.0,
      "linkTint": "#2162a5"
    },
    {
      "source": "prolia",
      "target": "product_sales",
      "value": 0.632,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 17,
      "targetWidth": 17,
      "y0": 461.5,
      "y1": 699.5,
      "linkTint": "#2162a5"
    },
    {
      "source": "evenity",
      "target": "product_sales",
      "value": 0.751,
      "sourceOrder": 0,
      "targetOrder": 2,
      "sourceWidth": 21,
      "targetWidth": 21,
      "y0": 589.5,
      "y1": 718.5,
      "linkTint": "#2162a5"
    },
    {
      "source": "blincyto",
      "target": "product_sales",
      "value": 0.496,
      "sourceOrder": 0,
      "targetOrder": 3,
      "sourceWidth": 13,
      "targetWidth": 13,
      "y0": 726.5,
      "y1": 735.5,
      "linkTint": "#2162a5"
    },
    {
      "source": "tezspire",
      "target": "product_sales",
      "value": 0.538,
      "sourceOrder": 0,
      "targetOrder": 4,
      "sourceWidth": 15,
      "targetWidth": 15,
      "y0": 861.5,
      "y1": 749.5,
      "linkTint": "#2162a5"
    },
    {
      "source": "tepezza",
      "target": "product_sales",
      "value": 0.526,
      "sourceOrder": 0,
      "targetOrder": 5,
      "sourceWidth": 15,
      "targetWidth": 15,
      "y0": 980.5,
      "y1": 764.5,
      "linkTint": "#2162a5"
    },
    {
      "source": "other_products",
      "target": "product_sales",
      "value": 5.855,
      "sourceOrder": 0,
      "targetOrder": 6,
      "sourceWidth": 164,
      "targetWidth": 163.5,
      "y0": 1186.0,
      "y1": 853.75,
      "linkTint": "#2162a5"
    },
    {
      "source": "product_sales",
      "target": "revenue",
      "value": 9.883,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 274.5,
      "targetWidth": 274,
      "y0": 798.25,
      "y1": 885.0,
      "linkTint": "#2162a5"
    },
    {
      "source": "other_revenue",
      "target": "revenue",
      "value": 0.482,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 13.5,
      "targetWidth": 14,
      "y0": 1197.75,
      "y1": 1029.0,
      "linkTint": "#2162a5"
    },
    {
      "source": "revenue",
      "target": "gross_profit",
      "value": 7.577,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 210,
      "targetWidth": 211,
      "y0": 853.0,
      "y1": 767.5,
      "linkTint": "#2ca02c"
    },
    {
      "source": "revenue",
      "target": "cost_of_sales",
      "value": 2.788,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 78,
      "targetWidth": 77,
      "y0": 997.0,
      "y1": 1155.5,
      "linkTint": "#cc0000"
    },
    {
      "source": "gross_profit",
      "target": "operating_profit",
      "value": 3.71,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 103.5,
      "targetWidth": 102,
      "y0": 713.75,
      "y1": 632.0,
      "linkTint": "#2ca02c"
    },
    {
      "source": "gross_profit",
      "target": "operating_expenses",
      "value": 3.867,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 107.5,
      "targetWidth": 108,
      "y0": 819.25,
      "y1": 911.0,
      "linkTint": "#cc0000"
    },
    {
      "source": "other_income",
      "target": "net_profit",
      "value": 1.629,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 45.0,
      "targetWidth": 46,
      "y0": 448.0,
      "y1": 475.0,
      "linkTint": "#2ca02c"
    },
    {
      "source": "operating_profit",
      "target": "net_profit",
      "value": 2.235,
      "sourceOrder": 0,
      "targetOrder": 1,
      "sourceWidth": 61,
      "targetWidth": 61,
      "y0": 611.5,
      "y1": 528.5,
      "linkTint": "#2ca02c"
    },
    {
      "source": "operating_profit",
      "target": "interest",
      "value": 0.653,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 23,
      "targetWidth": 22.5,
      "y0": 653.5,
      "y1": 715.75,
      "linkTint": "#cc0000"
    },
    {
      "source": "operating_profit",
      "target": "tax",
      "value": 0.822,
      "sourceOrder": 2,
      "targetOrder": 0,
      "sourceWidth": 18,
      "targetWidth": 18,
      "y0": 674.0,
      "y1": 844.0,
      "linkTint": "#cc0000"
    },
    {
      "source": "operating_expenses",
      "target": "rnd",
      "value": 2.111,
      "sourceOrder": 0,
      "targetOrder": 0,
      "sourceWidth": 59,
      "targetWidth": 60,
      "y0": 886.5,
      "y1": 1012.0,
      "linkTint": "#cc0000"
    },
    {
      "source": "operating_expenses",
      "target": "sga",
      "value": 1.68,
      "sourceOrder": 1,
      "targetOrder": 0,
      "sourceWidth": 46.5,
      "targetWidth": 47,
      "y0": 939.25,
      "y1": 1182.5,
      "linkTint": "#cc0000"
    },
    {
      "source": "operating_expenses",
      "target": "other_opex",
      "value": 0.076,
      "sourceOrder": 2,
      "targetOrder": 0,
      "sourceWidth": 2.5,
      "targetWidth": 2.5,
      "y0": 963.75,
      "y1": 1315.25,
      "linkTint": "#cc0000"
    }
  ],
  "i18n": {
    "zh": {
      "name": "安进 · 2026 财年第三季度",
      "meta": {
        "title": "安进 2026 财年第三季度利润表",
        "period": "2026 财年第三季度",
        "periodNote": "截至 2026 年 9 月",
        "titleTextLength": 2160
      },
      "nodes": {
        "repatha": {
          "label": "Repatha",
          "notes": [
            "同比 +37%"
          ]
        },
        "prolia": {
          "label": "Prolia",
          "notes": [
            "同比 (45%)"
          ]
        },
        "evenity": {
          "label": "EVENITY",
          "notes": [
            "同比 +39%"
          ]
        },
        "blincyto": {
          "label": "BLINCYTO",
          "notes": [
            "同比 +20%"
          ]
        },
        "tezspire": {
          "label": "Tezspire",
          "notes": [
            "同比 +48%"
          ]
        },
        "tepezza": {
          "label": "Tepezza",
          "notes": [
            "同比 (6%)"
          ]
        },
        "other_products": {
          "label": "其他",
          "notes": [
            "同比 +10%"
          ]
        },
        "product_sales": {
          "label": "产品销售",
          "notes": [
            "同比 +8%"
          ]
        },
        "other_revenue": {
          "label": "其他",
          "notes": [
            "同比 +15%"
          ]
        },
        "revenue": {
          "label": "收入",
          "notes": [
            "同比 +8%"
          ]
        },
        "gross_profit": {
          "label": "毛利润",
          "notes": [
            "利润率 73%",
            "同比 +5 个百分点"
          ]
        },
        "cost_of_sales": {
          "label": "销售成本",
          "notes": []
        },
        "operating_profit": {
          "label": "营业利润",
          "notes": [
            "利润率 36%",
            "同比 +9 个百分点"
          ]
        },
        "operating_expenses": {
          "label": "营业费用",
          "notes": []
        },
        "other_income": {
          "label": "其他",
          "notes": []
        },
        "net_profit": {
          "label": "净利润",
          "notes": [
            "利润率 37%",
            "同比 +4 个百分点"
          ]
        },
        "interest": {
          "label": "利息",
          "notes": []
        },
        "tax": {
          "label": "税费",
          "notes": []
        },
        "rnd": {
          "label": "研发",
          "notes": [
            "占收入 20%",
            "同比 +0 个百分点"
          ]
        },
        "sga": {
          "label": "销售及管理",
          "notes": [
            "占收入 16%",
            "同比 (2 个百分点)"
          ]
        },
        "other_opex": {
          "label": "其他",
          "notes": [
            "占收入 1%",
            "同比 (3 个百分点)"
          ]
        }
      },
      "layout": {
        "labels": {
          "repatha": {
            "blocks": [
              {
                "x": 407.6,
                "top": 316.4,
                "anchor": "end",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "Repatha",
                    "size": 39,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 507.9,
                "top": 238.3,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 507.9,
                "top": 282.6,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +37%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "prolia": {
            "blocks": [
              {
                "x": 382.9,
                "top": 438.0,
                "anchor": "end",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "Prolia",
                    "size": 39,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 510.5,
                "top": 371.1,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 510.5,
                "top": 415.4,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 (45%)",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "evenity": {
            "blocks": [
              {
                "x": 407.6,
                "top": 567.8,
                "anchor": "end",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "EVENITY",
                    "size": 39,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 507.9,
                "top": 496.2,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 507.9,
                "top": 540.4,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +39%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "blincyto": {
            "blocks": [
              {
                "x": 423.2,
                "top": 705.8,
                "anchor": "end",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "BLINCYTO",
                    "size": 39,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 507.9,
                "top": 635.5,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 507.9,
                "top": 679.8,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +20%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "tezspire": {
            "blocks": [
              {
                "x": 408.9,
                "top": 841.3,
                "anchor": "end",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "Tezspire",
                    "size": 39,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 505.3,
                "top": 770.9,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 505.3,
                "top": 815.2,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +48%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "tepezza": {
            "blocks": [
              {
                "x": 403.7,
                "top": 957.2,
                "anchor": "end",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "Tepezza",
                    "size": 39,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 501.4,
                "top": 888.1,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 501.4,
                "top": 932.4,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 (6%)",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "other_products": {
            "blocks": [
              {
                "x": 384.2,
                "top": 1162.9,
                "anchor": "end",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "其他",
                    "size": 39,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 500.1,
                "top": 1019.7,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 34,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 500.1,
                "top": 1063.9,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +10%",
                    "size": 26,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "product_sales": {
            "blocks": [
              {
                "x": 876.4,
                "top": 458.4,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "产品",
                    "size": 39,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 876.4,
                "top": 511.8,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "销售",
                    "size": 39,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 876.4,
                "top": 563.9,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 876.4,
                "top": 617.3,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +8%",
                    "size": 28,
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
                "x": 877.7,
                "top": 1043.1,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "其他",
                    "size": 39,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 877.7,
                "top": 1096.5,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 877.7,
                "top": 1147.3,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +15%",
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
                "x": 1243.6,
                "top": 600.3,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "收入",
                    "size": 39,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 1243.6,
                "top": 652.4,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 1243.6,
                "top": 705.8,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +8%",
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
                "x": 1629.1,
                "top": 424.5,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "毛",
                    "size": 39,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 1629.1,
                "top": 477.9,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "利润",
                    "size": 39,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 1629.1,
                "top": 528.7,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 1629.1,
                "top": 580.8,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "利润率 73%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 1629.1,
                "top": 618.6,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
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
          "cost_of_sales": {
            "blocks": [
              {
                "x": 1629.1,
                "top": 1211.1,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "销售成本",
                    "size": 35,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 1629.1,
                "top": 1260.6,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 35,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "operating_profit": {
            "blocks": [
              {
                "x": 1998.9,
                "top": 341.2,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "营业",
                    "size": 39,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 1998.9,
                "top": 394.6,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "利润",
                    "size": 39,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 1998.9,
                "top": 445.4,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 1998.9,
                "top": 497.5,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "利润率 36%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 1998.9,
                "top": 535.2,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +9 个百分点",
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
                "x": 1998.9,
                "top": 981.9,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "营业",
                    "size": 35,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 1998.9,
                "top": 1028.8,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "费用",
                    "size": 35,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 1998.9,
                "top": 1075.7,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 35,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "other_income": {
            "blocks": [
              {
                "x": 2208.6,
                "top": 333.4,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "其他",
                    "size": 31,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2208.6,
                "top": 376.3,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "net_profit": {
            "blocks": [
              {
                "x": 2526.4,
                "top": 411.5,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "净",
                    "size": 39,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2526.4,
                "top": 464.9,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "利润",
                    "size": 39,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2526.4,
                "top": 515.7,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 39,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2526.4,
                "top": 566.5,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "利润率 37%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2526.4,
                "top": 605.5,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 +4 个百分点",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              }
            ]
          },
          "interest": {
            "blocks": [
              {
                "x": 2521.1,
                "top": 677.2,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "利息",
                    "size": 31,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2521.1,
                "top": 720.1,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "tax": {
            "blocks": [
              {
                "x": 2523.8,
                "top": 807.4,
                "anchor": "middle",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "税费",
                    "size": 31,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2523.8,
                "top": 850.4,
                "anchor": "middle",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 31,
                    "weight": 400
                  }
                ]
              }
            ]
          },
          "rnd": {
            "blocks": [
              {
                "x": 2441.7,
                "top": 975.4,
                "anchor": "start",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "研发",
                    "size": 30,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2514.6,
                "top": 975.4,
                "anchor": "start",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2526.4,
                "top": 1017.1,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 20%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2526.4,
                "top": 1056.1,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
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
          "sga": {
            "blocks": [
              {
                "x": 2422.2,
                "top": 1135.6,
                "anchor": "start",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "销售及管理",
                    "size": 30,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2530.3,
                "top": 1135.6,
                "anchor": "start",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2526.4,
                "top": 1177.2,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 16%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2526.4,
                "top": 1216.3,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 (2 个百分点)",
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
                "x": 2426.1,
                "top": 1293.1,
                "anchor": "start",
                "semanticRole": "name",
                "lines": [
                  {
                    "text": "其他",
                    "size": 30,
                    "weight": 800
                  }
                ]
              },
              {
                "x": 2515.9,
                "top": 1293.1,
                "anchor": "start",
                "semanticRole": "amount",
                "lines": [
                  {
                    "text": "$value",
                    "size": 30,
                    "weight": 400
                  }
                ]
              },
              {
                "x": 2526.4,
                "top": 1334.8,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "占收入 1%",
                    "size": 28,
                    "weight": 400,
                    "color": "#666666"
                  }
                ]
              },
              {
                "x": 2526.4,
                "top": 1373.9,
                "anchor": "middle",
                "semanticRole": "note",
                "lines": [
                  {
                    "text": "同比 (3 个百分点)",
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
  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
