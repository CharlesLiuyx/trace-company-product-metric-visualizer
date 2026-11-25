(function () {
  const BLUE = "#236cff";
  const logoSvg = `
    <g fill="${BLUE}">
      <rect x="0" y="2" width="28" height="107"/>
      <path d="M57.5 109 L57.5 50.5 A50.5 50.5 0 0 1 158.5 50.5 L158.5 109 L132 109 L132 50.5 A24.5 24.5 0 0 0 83 50.5 L83 109 Z"/>
      <rect x="174" y="2" width="94" height="24"/>
      <rect x="207" y="2" width="28" height="107"/>
      <path d="M286 2 L286 61 A51 51 0 0 0 388 61 L388 2 L361 2 L361 61 A24 24 0 0 1 313 61 L313 2 Z"/>
      <rect x="418" y="2" width="28" height="107"/>
      <rect x="464" y="2" width="94" height="24"/>
      <rect x="497" y="2" width="28" height="107"/>
    </g>`;
  const annotations = `
    <g font-family="Montserrat,Arial,sans-serif">
      <g data-typography-role="brand">
        <circle cx="256" cy="635" r="59" fill="#2ca01c"/>
        <g fill="none" stroke="#fff" stroke-width="9" transform="translate(109 0)">
          <circle cx="124" cy="635.5" r="15"/>
          <path d="M139 635.5 L139 672.5"/>
          <circle cx="169.5" cy="635.5" r="15"/>
          <path d="M154.5 598.5 L154.5 635.5"/>
        </g>
        <text x="208" y="723" text-anchor="middle" font-size="17" font-weight="700" textLength="35" lengthAdjust="spacingAndGlyphs">ıntuıt</text>
        <text x="260" y="742" text-anchor="middle" font-size="25" font-weight="700" textLength="140" lengthAdjust="spacingAndGlyphs">quickbooks.</text>
      </g>
      <g data-typography-role="brand">
        <circle cx="250" cy="860" r="28.5" fill="#d42b1e"/>
        <path d="M231 865.5 L245 880.5 L269 844.5" fill="none" stroke="#fff" stroke-width="11"/>
        <text x="174" y="885" text-anchor="middle" font-size="17" font-weight="700" textLength="45" lengthAdjust="spacingAndGlyphs">ıntuıt</text>
        <text x="255" y="928" text-anchor="middle" font-size="42" font-weight="700" textLength="212" lengthAdjust="spacingAndGlyphs">turbotax.</text>
      </g>
      <g data-typography-role="brand">
        <text x="633" y="1349" text-anchor="middle" font-size="17" font-weight="700" textLength="36" lengthAdjust="spacingAndGlyphs">ıntuıt</text>
        <text x="675" y="1368" text-anchor="middle" font-size="25" font-weight="700" textLength="119" lengthAdjust="spacingAndGlyphs">mailchimp</text>
      </g>
      <g data-typography-role="brand" fill="#008600">
        <text x="56" y="1105" font-size="56" font-weight="400" textLength="292" lengthAdjust="spacingAndGlyphs">credit karma</text>
        <text x="347" y="1075" font-size="12">&#8482;</text>
      </g>
    </g>`;
  const d = {
    "key": "intuit-q1-fy27",
    "name": "Intuit · Q1 FY27",
    "company": "Intuit",
    "meta": {
      "company": "Intuit",
      "title": "Intuit Q1 FY27 Income Statement",
      "period": "Q1 FY27",
      "periodNote": "Ending Oct. 2026",
      "currency": "$",
      "unit": "B",
      "decimals": 1,
      "referenceImage": {
        "src": "input/processed/intuit-q1-fy27.png",
        "width": 2667,
        "height": 1500
      },
      "titleX": 1334,
      "titleY": 197,
      "titleSize": 120,
      "titleWeight": 800,
      "titleTextLength": 2079,
      "periodX": 203,
      "periodY": 311,
      "periodNoteY": 355,
      "logoX": 702,
      "logoY": 258,
      "logoWidth": 558,
      "logoHeight": 113,
      "logoViewBox": "0 0 558 113",
      "logoSvg": logoSvg
    },
    "render": {
      "width": 2667,
      "height": 1500,
      "nodeWidth": 73,
      "background": "#f2f2f2",
      "allowRasterAnnotations": true,
      "titleColor": "#155077",
      "subtitleColor": "#5e5e5e",
      "noteColor": "#666666",
      "palette": {
        "source": {
          "node": "#236cff",
          "label": "#236cff"
        },
        "hub": {
          "node": "#236cff",
          "label": "#236cff"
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
        "source": "#95b6f7",
        "hub": "#95b6f7",
        "profit": "#99cd99",
        "cost": "#e08585"
      },
      "linkOpacity": 1,
      "interfaceAudit": {
        "mode": "error"
      },
      "type": {
        "name": 40,
        "value": 40,
        "note": 29,
        "lineGap": 9
      }
    },
    "annotationsSvg": annotations,
    "rasterAnnotations": [
      {
        "key": "mailchimp-icon",
        "href": "data/assets/raster-annotations/intuit/mailchimp-icon.png",
        "x": 619,
        "y": 1225,
        "width": 110,
        "height": 110
      }
    ],
    "layout": {
      "scale": 95,
      "nodes": {
        "turbotax": {
          "x": 387,
          "y": 909,
          "width": 73,
          "height": 20
        },
        "credit_karma": {
          "x": 387,
          "y": 1055,
          "width": 73,
          "height": 69
        },
        "protax": {
          "x": 387,
          "y": 1242,
          "width": 73,
          "height": 6
        },
        "gbs": {
          "x": 761,
          "y": 534,
          "width": 73,
          "height": 298
        },
        "consumer": {
          "x": 761,
          "y": 1019,
          "width": 73,
          "height": 92
        },
        "mailchimp": {
          "x": 761,
          "y": 1347,
          "width": 73,
          "height": 31
        },
        "revenue": {
          "x": 1134,
          "y": 611,
          "width": 73,
          "height": 420
        },
        "gross_profit": {
          "x": 1508,
          "y": 532,
          "width": 73,
          "height": 319
        },
        "cost_of_revenue": {
          "x": 1508,
          "y": 1037,
          "width": 73,
          "height": 102
        },
        "operating_profit": {
          "x": 1882,
          "y": 441,
          "width": 73,
          "height": 84
        },
        "operating_expenses": {
          "x": 1882,
          "y": 687,
          "width": 73,
          "height": 235
        },
        "other": {
          "x": 2152,
          "y": 464,
          "width": 73,
          "height": 10
        },
        "net_profit": {
          "x": 2255,
          "y": 360,
          "width": 73,
          "height": 68
        },
        "tax": {
          "x": 2255,
          "y": 574,
          "width": 73,
          "height": 26
        },
        "sm": {
          "x": 2255,
          "y": 732,
          "width": 73,
          "height": 110
        },
        "rd": {
          "x": 2255,
          "y": 917,
          "width": 73,
          "height": 76
        },
        "ga": {
          "x": 2255,
          "y": 1078,
          "width": 73,
          "height": 37
        },
        "amortization": {
          "x": 2255,
          "y": 1206,
          "width": 73,
          "height": 14
        }
      },
      "labels": {
        "gbs": {
          "blocks": [
            {
              "x": 796,
              "top": 438,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400
                },
                {
                  "text": "+15% Y/Y",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 589,
              "top": 610,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Global Business",
                  "size": 40,
                  "weight": 800
                },
                {
                  "text": "Solutions",
                  "size": 40,
                  "weight": 800
                },
                {
                  "text": "76% segment margin",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(2pp) Y/Y",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "turbotax": {
          "blocks": [
            {
              "x": 421,
              "top": 815,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400
                },
                {
                  "text": "+1% Y/Y",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "credit_karma": {
          "blocks": [
            {
              "x": 421,
              "top": 962,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400
                },
                {
                  "text": "+9% Y/Y",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "protax": {
          "blocks": [
            {
              "x": 421,
              "top": 1146,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400
                },
                {
                  "text": "+13% Y/Y",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 270,
              "top": 1224,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "ProTax",
                  "size": 40,
                  "weight": 800
                }
              ]
            }
          ]
        },
        "consumer": {
          "blocks": [
            {
              "x": 795,
              "top": 875,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Consumer",
                  "size": 40,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400
                },
                {
                  "text": "+14% Y/Y",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            },
            {
              "x": 795,
              "top": 1139,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "66% segment margin",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+0pp Y/Y",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "mailchimp": {
          "blocks": [
            {
              "x": 795,
              "top": 1251,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400
                },
                {
                  "text": "(1%) Y/Y",
                  "size": 29,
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
              "x": 1171,
              "top": 462,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Revenue",
                  "size": 40,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400
                },
                {
                  "text": "+12% Y/Y",
                  "size": 29,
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
              "x": 1545,
              "top": 344,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Gross profit",
                  "size": 40,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400
                },
                {
                  "text": "76% margin",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(1pp) Y/Y",
                  "size": 29,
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
              "x": 1544,
              "top": 1156,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Cost of",
                  "size": 32,
                  "weight": 800
                },
                {
                  "text": "revenue",
                  "size": 32,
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
              "x": 1918,
              "top": 255,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Operating profit",
                  "size": 40,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400
                },
                {
                  "text": "20% margin",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+6pp Y/Y",
                  "size": 29,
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
              "x": 1918,
              "top": 939,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Operating",
                  "size": 32,
                  "weight": 800
                },
                {
                  "text": "expenses",
                  "size": 32,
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
        "other": {
          "blocks": [
            {
              "x": 2190,
              "top": 483,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Other",
                  "size": 32,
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
              "x": 2464,
              "top": 326,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Net profit",
                  "size": 40,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 40,
                  "weight": 400
                },
                {
                  "text": "16% margin",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "+4pp Y/Y",
                  "size": 29,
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
              "x": 2454,
              "top": 547,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Tax",
                  "size": 32,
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
        "sm": {
          "blocks": [
            {
              "x": 2465,
              "top": 739,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "S&M ($1.1B)",
                  "size": 32,
                  "weight": 800
                },
                {
                  "text": "26% of revenue",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(2pp) Y/Y",
                  "size": 29,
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
              "x": 2465,
              "top": 885,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "R&D ($0.8B)",
                  "size": 32,
                  "weight": 800
                },
                {
                  "text": "18% of revenue",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(4pp) Y/Y",
                  "size": 29,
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
              "x": 2465,
              "top": 1035,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "G&A ($0.4B)",
                  "size": 32,
                  "weight": 800
                },
                {
                  "text": "9% of revenue",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(2pp) Y/Y",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                }
              ]
            }
          ]
        },
        "amortization": {
          "blocks": [
            {
              "x": 2465,
              "top": 1177,
              "anchor": "middle",
              "lineGap": 9,
              "lines": [
                {
                  "text": "Amortization",
                  "size": 32,
                  "weight": 800
                },
                {
                  "text": "$value",
                  "size": 32,
                  "weight": 400
                },
                {
                  "text": "3% of revenue",
                  "size": 29,
                  "weight": 400,
                  "color": "#666666"
                },
                {
                  "text": "(0pp) Y/Y",
                  "size": 29,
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
        "id": "gbs",
        "label": "Global Business Solutions",
        "value": 3.1,
        "type": "source",
        "valueText": "$3.1B",
        "notes": [
          "+15% Y/Y",
          "76% segment margin",
          "(2pp) Y/Y"
        ]
      },
      {
        "id": "turbotax",
        "label": "TurboTax",
        "value": 0.2,
        "type": "source",
        "valueText": "$0.2B",
        "notes": [
          "+1% Y/Y"
        ]
      },
      {
        "id": "credit_karma",
        "label": "Credit Karma",
        "value": 0.7,
        "type": "source",
        "valueText": "$0.7B",
        "notes": [
          "+9% Y/Y"
        ]
      },
      {
        "id": "protax",
        "label": "ProTax",
        "value": 0.1,
        "type": "source",
        "valueText": "$0.1B",
        "notes": [
          "+13% Y/Y"
        ]
      },
      {
        "id": "consumer",
        "label": "Consumer",
        "value": 0.9,
        "type": "source",
        "valueText": "$0.9B",
        "notes": [
          "+14% Y/Y",
          "66% segment margin",
          "+0pp Y/Y"
        ]
      },
      {
        "id": "mailchimp",
        "label": "Mailchimp",
        "value": 0.3,
        "type": "source",
        "valueText": "$0.3B",
        "notes": [
          "(1%) Y/Y"
        ]
      },
      {
        "id": "revenue",
        "label": "Revenue",
        "value": 4.4,
        "type": "hub",
        "valueText": "$4.4B",
        "notes": [
          "+12% Y/Y"
        ]
      },
      {
        "id": "gross_profit",
        "label": "Gross profit",
        "value": 3.3,
        "type": "profit",
        "valueText": "$3.3B",
        "notes": [
          "76% margin",
          "(1pp) Y/Y"
        ]
      },
      {
        "id": "cost_of_revenue",
        "label": "Cost of revenue",
        "value": 1.1,
        "type": "cost",
        "valueText": "($1.1B)"
      },
      {
        "id": "operating_profit",
        "label": "Operating profit",
        "value": 0.9,
        "type": "profit",
        "valueText": "$0.9B",
        "notes": [
          "20% margin",
          "+6pp Y/Y"
        ]
      },
      {
        "id": "operating_expenses",
        "label": "Operating expenses",
        "value": 2.4,
        "type": "cost",
        "valueText": "($2.4B)"
      },
      {
        "id": "other",
        "label": "Other",
        "value": 0.1,
        "type": "profit",
        "valueText": "$0.1B"
      },
      {
        "id": "net_profit",
        "label": "Net profit",
        "value": 0.7,
        "type": "profit",
        "valueText": "$0.7B",
        "notes": [
          "16% margin",
          "+4pp Y/Y"
        ]
      },
      {
        "id": "tax",
        "label": "Tax",
        "value": 0.3,
        "type": "cost",
        "valueText": "($0.3B)"
      },
      {
        "id": "sm",
        "label": "S&M",
        "value": 1.1,
        "type": "cost",
        "valueText": "($1.1B)",
        "notes": [
          "26% of revenue",
          "(2pp) Y/Y"
        ]
      },
      {
        "id": "rd",
        "label": "R&D",
        "value": 0.8,
        "type": "cost",
        "valueText": "($0.8B)",
        "notes": [
          "18% of revenue",
          "(4pp) Y/Y"
        ]
      },
      {
        "id": "ga",
        "label": "G&A",
        "value": 0.4,
        "type": "cost",
        "valueText": "($0.4B)",
        "notes": [
          "9% of revenue",
          "(2pp) Y/Y"
        ]
      },
      {
        "id": "amortization",
        "label": "Amortization",
        "value": 0.1,
        "type": "cost",
        "valueText": "($0.1B)",
        "notes": [
          "3% of revenue",
          "(0pp) Y/Y"
        ]
      }
    ],
    "links": [
      {
        "source": "turbotax",
        "target": "consumer",
        "value": 0.2,
        "sourceWidth": 20,
        "targetWidth": 19,
        "y0": 919.0,
        "y1": 1028.5,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "credit_karma",
        "target": "consumer",
        "value": 0.7,
        "sourceWidth": 69,
        "targetWidth": 68,
        "y0": 1089.5,
        "y1": 1072.0,
        "sourceOrder": 0,
        "targetOrder": 1
      },
      {
        "source": "protax",
        "target": "consumer",
        "value": 0.1,
        "sourceWidth": 6,
        "targetWidth": 5,
        "y0": 1245.0,
        "y1": 1108.5,
        "sourceOrder": 0,
        "targetOrder": 2
      },
      {
        "source": "gbs",
        "target": "revenue",
        "value": 3.1,
        "sourceWidth": 298,
        "targetWidth": 297,
        "y0": 683.0,
        "y1": 759.5,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "consumer",
        "target": "revenue",
        "value": 0.9,
        "sourceWidth": 92,
        "targetWidth": 93,
        "y0": 1065.0,
        "y1": 954.5,
        "sourceOrder": 0,
        "targetOrder": 1
      },
      {
        "source": "mailchimp",
        "target": "revenue",
        "value": 0.3,
        "sourceWidth": 31,
        "targetWidth": 30,
        "y0": 1362.5,
        "y1": 1016.0,
        "sourceOrder": 0,
        "targetOrder": 2
      },
      {
        "source": "revenue",
        "target": "gross_profit",
        "value": 3.3,
        "sourceWidth": 318,
        "targetWidth": 319,
        "y0": 770.0,
        "y1": 691.5,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "revenue",
        "target": "cost_of_revenue",
        "value": 1.1,
        "width": 102,
        "y0": 980.0,
        "y1": 1088.0,
        "sourceOrder": 1,
        "targetOrder": 0
      },
      {
        "source": "gross_profit",
        "target": "operating_profit",
        "value": 0.9,
        "width": 84,
        "y0": 574.0,
        "y1": 483.0,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "gross_profit",
        "target": "operating_expenses",
        "value": 2.4,
        "width": 235,
        "y0": 733.5,
        "y1": 804.5,
        "sourceOrder": 1,
        "targetOrder": 0
      },
      {
        "source": "operating_profit",
        "target": "net_profit",
        "value": 0.6,
        "width": 58,
        "y0": 470.0,
        "y1": 389.0,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "operating_profit",
        "target": "tax",
        "value": 0.3,
        "width": 26,
        "y0": 512.0,
        "y1": 587.0,
        "sourceOrder": 1,
        "targetOrder": 0
      },
      {
        "source": "other",
        "target": "net_profit",
        "value": 0.1,
        "width": 10,
        "y0": 469.0,
        "y1": 423.0,
        "sourceOrder": 0,
        "targetOrder": 1
      },
      {
        "source": "operating_expenses",
        "target": "sm",
        "value": 1.1,
        "width": 110,
        "y0": 742.0,
        "y1": 787.0,
        "sourceOrder": 0,
        "targetOrder": 0
      },
      {
        "source": "operating_expenses",
        "target": "rd",
        "value": 0.8,
        "width": 76,
        "y0": 835.0,
        "y1": 955.0,
        "sourceOrder": 1,
        "targetOrder": 0
      },
      {
        "source": "operating_expenses",
        "target": "ga",
        "value": 0.4,
        "sourceWidth": 36,
        "targetWidth": 37,
        "y0": 891.0,
        "y1": 1096.5,
        "sourceOrder": 2,
        "targetOrder": 0
      },
      {
        "source": "operating_expenses",
        "target": "amortization",
        "value": 0.1,
        "sourceWidth": 13,
        "targetWidth": 14,
        "y0": 915.5,
        "y1": 1213.0,
        "sourceOrder": 3,
        "targetOrder": 0
      }
    ],
    "i18n": {
      "preservedAnnotationText": [
        "ıntuıt",
        "quickbooks.",
        "mailchimp",
        "turbotax.",
        "credit karma"
      ],
      "zh": {
        "name": "Intuit · 2027 财年第一季度",
        "meta": {
          "title": "Intuit 2027 财年第一季度利润表",
          "period": "2027 财年第一季度",
          "periodNote": "截至 2026 年 10 月",
          "titleTextLength": 1840
        },
        "nodes": {
          "gbs": {
            "label": "全球商业解决方案",
            "notes": [
              "同比 +15%",
              "分部利润率 76%",
              "同比 (2 个百分点)"
            ]
          },
          "turbotax": {
            "label": "TurboTax",
            "notes": [
              "同比 +1%"
            ]
          },
          "credit_karma": {
            "label": "Credit Karma",
            "notes": [
              "同比 +9%"
            ]
          },
          "protax": {
            "label": "ProTax",
            "notes": [
              "同比 +13%"
            ]
          },
          "consumer": {
            "label": "消费者",
            "notes": [
              "同比 +14%",
              "分部利润率 66%",
              "同比 +0 个百分点"
            ]
          },
          "mailchimp": {
            "label": "Mailchimp",
            "notes": [
              "同比 (1%)"
            ]
          },
          "revenue": {
            "label": "收入",
            "notes": [
              "同比 +12%"
            ]
          },
          "gross_profit": {
            "label": "毛利润",
            "notes": [
              "利润率 76%",
              "同比 (1 个百分点)"
            ]
          },
          "cost_of_revenue": {
            "label": "收入成本"
          },
          "operating_profit": {
            "label": "营业利润",
            "notes": [
              "利润率 20%",
              "同比 +6 个百分点"
            ]
          },
          "operating_expenses": {
            "label": "营业费用"
          },
          "other": {
            "label": "其他"
          },
          "net_profit": {
            "label": "净利润",
            "notes": [
              "利润率 16%",
              "同比 +4 个百分点"
            ]
          },
          "tax": {
            "label": "税费"
          },
          "sm": {
            "label": "销售与市场",
            "notes": [
              "占收入 26%",
              "同比 (2 个百分点)"
            ]
          },
          "rd": {
            "label": "研发",
            "notes": [
              "占收入 18%",
              "同比 (4 个百分点)"
            ]
          },
          "ga": {
            "label": "管理费用",
            "notes": [
              "占收入 9%",
              "同比 (2 个百分点)"
            ]
          },
          "amortization": {
            "label": "摊销",
            "notes": [
              "占收入 3%",
              "同比 (0 个百分点)"
            ]
          }
        },
        "layout": {
          "labels": {
            "gbs": {
              "blocks": [
                {
                  "x": 796,
                  "top": 438,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400
                    },
                    {
                      "text": "同比 +15%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 589,
                  "top": 610,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "全球商业",
                      "size": 40,
                      "weight": 800
                    },
                    {
                      "text": "解决方案",
                      "size": 40,
                      "weight": 800
                    },
                    {
                      "text": "分部利润率 76%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (2 个百分点)",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "turbotax": {
              "blocks": [
                {
                  "x": 421,
                  "top": 815,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400
                    },
                    {
                      "text": "同比 +1%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "credit_karma": {
              "blocks": [
                {
                  "x": 421,
                  "top": 962,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400
                    },
                    {
                      "text": "同比 +9%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "protax": {
              "blocks": [
                {
                  "x": 421,
                  "top": 1146,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400
                    },
                    {
                      "text": "同比 +13%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 270,
                  "top": 1224,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "ProTax",
                      "size": 40,
                      "weight": 800
                    }
                  ]
                }
              ]
            },
            "consumer": {
              "blocks": [
                {
                  "x": 795,
                  "top": 875,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "消费者",
                      "size": 40,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400
                    },
                    {
                      "text": "同比 +14%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                },
                {
                  "x": 795,
                  "top": 1139,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "分部利润率 66%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 +0 个百分点",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "mailchimp": {
              "blocks": [
                {
                  "x": 795,
                  "top": 1251,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400
                    },
                    {
                      "text": "同比 (1%)",
                      "size": 29,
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
                  "x": 1171,
                  "top": 462,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 40,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400
                    },
                    {
                      "text": "同比 +12%",
                      "size": 29,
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
                  "x": 1545,
                  "top": 344,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "毛利润",
                      "size": 40,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400
                    },
                    {
                      "text": "利润率 76%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (1 个百分点)",
                      "size": 29,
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
                  "x": 1544,
                  "top": 1156,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "收入",
                      "size": 32,
                      "weight": 800
                    },
                    {
                      "text": "成本",
                      "size": 32,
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
                  "x": 1918,
                  "top": 255,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "营业利润",
                      "size": 40,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400
                    },
                    {
                      "text": "利润率 20%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 +6 个百分点",
                      "size": 29,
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
                  "x": 1918,
                  "top": 939,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "营业",
                      "size": 32,
                      "weight": 800
                    },
                    {
                      "text": "费用",
                      "size": 32,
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
            "other": {
              "blocks": [
                {
                  "x": 2190,
                  "top": 483,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "其他",
                      "size": 32,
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
                  "x": 2464,
                  "top": 326,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "净利润",
                      "size": 40,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 40,
                      "weight": 400
                    },
                    {
                      "text": "利润率 16%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 +4 个百分点",
                      "size": 29,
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
                  "x": 2454,
                  "top": 547,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "税费",
                      "size": 32,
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
            "sm": {
              "blocks": [
                {
                  "x": 2465,
                  "top": 739,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "销售与市场 ($1.1B)",
                      "size": 32,
                      "weight": 800
                    },
                    {
                      "text": "占收入 26%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (2 个百分点)",
                      "size": 29,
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
                  "x": 2465,
                  "top": 885,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "研发 ($0.8B)",
                      "size": 32,
                      "weight": 800
                    },
                    {
                      "text": "占收入 18%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (4 个百分点)",
                      "size": 29,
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
                  "x": 2465,
                  "top": 1035,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "管理费用 ($0.4B)",
                      "size": 32,
                      "weight": 800
                    },
                    {
                      "text": "占收入 9%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (2 个百分点)",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    }
                  ]
                }
              ]
            },
            "amortization": {
              "blocks": [
                {
                  "x": 2465,
                  "top": 1177,
                  "anchor": "middle",
                  "lineGap": 9,
                  "lines": [
                    {
                      "text": "摊销",
                      "size": 32,
                      "weight": 800
                    },
                    {
                      "text": "$value",
                      "size": 32,
                      "weight": 400
                    },
                    {
                      "text": "占收入 3%",
                      "size": 29,
                      "weight": 400,
                      "color": "#666666"
                    },
                    {
                      "text": "同比 (0 个百分点)",
                      "size": 29,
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
