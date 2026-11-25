/* Coupang Q3 FY26 income statement, in USD billions. */
(function () {
  const noteColor = '#666666';
  const brown = '#894f24';
  const green = '#2ca02c';
  const red = '#cc0000';
  const brownLink = '#c2a995';
  const greenLink = '#99cd99';
  const redLink = '#e08585';

  const en = {
    product_commerce: {
      label: ['Product', 'Commerce'],
      notes: ['+5% Y/Y', '5% adjusted margin', '(4pp) Y/Y', 'Core retail', 'Marketplace', 'Rocket Fresh'],
    },
    developing_offerings: {
      label: ['Developing', 'Offerings'],
      notes: ['+23% Y/Y', '(17%) adjusted margin', '+6pp Y/Y'],
    },
    revenue: { label: 'Revenue', notes: ['+7% Y/Y', '+11% Y/Y fxn'] },
    gross_profit: { label: 'Gross profit', notes: ['26% margin', '(4pp) Y/Y'] },
    cost_of_revenue: { label: ['Cost of', 'revenue'] },
    operating_expenses: { label: ['Operating', 'expenses'] },
    operating_loss: { label: ['Operating', 'loss'], notes: ['(5%) of revenue', '(6pp) Y/Y'] },
  };
  const zh = {
    product_commerce: {
      label: ['产品', '商业'],
      notes: ['同比 +5%', '调整后利润率 5%', '同比 (4 个百分点)', '核心零售', '平台业务', '火箭生鲜'],
    },
    developing_offerings: {
      label: ['培育中', '业务'],
      notes: ['同比 +23%', '调整后利润率 (17%)', '同比 +6 个百分点'],
    },
    revenue: { label: '收入', notes: ['同比 +7%', '按固定汇率同比 +11%'] },
    gross_profit: { label: '毛利润', notes: ['利润率 26%', '同比 (4 个百分点)'] },
    cost_of_revenue: { label: ['收入', '成本'] },
    operating_expenses: { label: ['运营', '费用'] },
    operating_loss: { label: ['营业', '亏损'], notes: ['占收入 (5%)', '同比 (6 个百分点)'] },
  };

  const name = (label, size = 40) => [].concat(label).map((text) => ({ text, size, weight: 800 }));
  const amount = (size = 39) => ({ text: '$value', size });
  const note = (text) => ({ text, size: 28, color: noteColor });
  const block = (x, top, lines, options = {}) => ({ x, top, anchor: 'middle', lineGap: 8, lines, ...options });

  const labels = (copy) => ({
    product_commerce: {
      blocks: [
        block(478, 368, [amount(), note(copy.product_commerce.notes[0])]),
        block(252, 485, [...name(copy.product_commerce.label), ...copy.product_commerce.notes.slice(1, 3).map(note)]),
        block(252, 693, copy.product_commerce.notes.slice(3).map(note), { semanticRole: 'note' }),
      ],
    },
    developing_offerings: {
      blocks: [
        block(478, 910, [amount(), note(copy.developing_offerings.notes[0])]),
        block(252, 991, [...name(copy.developing_offerings.label), ...copy.developing_offerings.notes.slice(1).map(note)]),
      ],
    },
    revenue: { blocks: [block(1101, 413, [...name(copy.revenue.label), amount(), ...copy.revenue.notes.map(note)])] },
    gross_profit: {
      blocks: [block(1721, 260, [...name(copy.gross_profit.label), amount(), ...copy.gross_profit.notes.map(note)])],
    },
    cost_of_revenue: {
      blocks: [block(1721, 1115, [...name(copy.cost_of_revenue.label, 34), amount(34)])],
    },
    operating_expenses: {
      blocks: [block(2533, 545, [...name(copy.operating_expenses.label, 38), amount(38)])],
    },
    operating_loss: {
      blocks: [block(2093, 772, [...name(copy.operating_loss.label), amount(), ...copy.operating_loss.notes.map(note)])],
    },
  });

  const kpi = (isZh) => `
    <g fill="#ffffff">
      <rect x="64" y="1249" width="737" height="111" rx="31" data-annotation-clearance="customer-metrics" fill="${brown}"/>
      <text x="448" text-anchor="end" y="1294" font-size="29" font-weight="800">${isZh ? '活跃客户' : 'Active Customers'}</text>
      <text data-operating-metric="active_customers" x="456" y="1294" font-size="29">25.2M</text>
      <text x="554" y="1294" font-size="29">${isZh ? '（同比 +2%）' : '(+2% Y/Y)'}</text>
      <text x="560" text-anchor="end" y="1336" font-size="29" font-weight="800">${isZh ? '每位活跃客户收入' : 'Revenue per Active Customers'}</text>
      <text data-operating-metric="revenue_per_active_customer" x="568" y="1336" font-size="29">$332</text>
      <text x="644" y="1336" font-size="29">${isZh ? '（同比 +3%）' : '(+3% Y/Y)'}</text>
    </g>`;

  const d = {
    key: 'coupang-q3-fy26',
    name: 'Coupang · Q3 FY26',
    company: 'Coupang',
    meta: {
      company: 'Coupang',
      title: 'Coupang Q3 FY26 Income Statement',
      period: 'Q3 FY26',
      periodNote: 'Q3 FY26 (Source-stated)',
      currency: '$',
      unit: 'B',
      decimals: 1,
      referenceImage: { src: 'input/processed/coupang-q3-fy26.png', width: 2667, height: 1500 },
      titleX: 1334,
      titleY: 199,
      titleSize: 128,
      titleWeight: 800,
      titleTextLength: 2260,
      hidePeriodStamp: true,
    },
    render: {
      width: 2667,
      height: 1500,
      background: '#f2f2f2',
      nodeRadius: 0,
      interfaceAudit: { mode: 'error' },
      allowRasterAnnotations: true,
      titleColor: '#155077',
      subtitleColor: noteColor,
      noteColor,
      palette: {
        source: { node: brown, label: brown },
        hub: { node: brown, label: brown },
        profit: { node: green, label: '#008f51' },
        cost: { node: red, label: '#941100' },
      },
      linkTint: { source: brownLink, hub: brownLink, profit: greenLink, cost: redLink },
      linkOpacity: 1,
      type: { name: 40, value: 39, note: 28, lineGap: 8 },
    },
    operatingMetrics: [
      { id: 'active_customers', value: '25200000', unit: 'count', currency: null, comparison: 'eq', literal: '25.2M' },
      { id: 'revenue_per_active_customer', value: '0.332', unit: 'K', currency: 'USD', comparison: 'eq', literal: '$332' },
    ],
    annotationsSvg: kpi(false),
    rasterAnnotations: [
      {
        key: 'coupang-wordmark-q3-fy26',
        href: 'data/assets/raster-annotations/coupang/wordmark-q3-fy26.png',
        x: 565, y: 255, width: 570, height: 137, clearance: true,
      },
      {
        key: 'coupang-developing-offerings-brands',
        href: 'data/assets/raster-annotations/coupang/developing-offerings-brands.png',
        x: 132, y: 881, width: 272, height: 96, clearance: true,
      },
    ],
    layout: {
      scale: 39,
      nodes: {
        product_commerce: { x: 442, y: 466, width: 73, height: 299 },
        developing_offerings: { x: 442, y: 1010, width: 73, height: 91 },
        revenue: { x: 1065, y: 599, width: 73, height: 391 },
        gross_profit: { x: 1687, y: 446, width: 73, height: 101 },
        cost_of_revenue: { x: 1687, y: 808, width: 73, height: 290 },
        operating_loss: { x: 2060, y: 737, width: 73, height: 18 },
        operating_expenses: { x: 2310, y: 561, width: 73, height: 117 },
      },
      labels: labels(en),
    },
    nodes: [
      { id: 'product_commerce', col: 0, order: 0, type: 'source', value: 7.6, ...en.product_commerce },
      { id: 'developing_offerings', col: 0, order: 1, type: 'source', value: 2.3, ...en.developing_offerings },
      { id: 'revenue', col: 1, order: 0, type: 'hub', value: 10, valueText: '$10.0B', ...en.revenue },
      { id: 'gross_profit', col: 2, order: 0, type: 'profit', value: 2.6, ...en.gross_profit },
      { id: 'cost_of_revenue', col: 2, order: 1, type: 'cost', value: 7.4, ...en.cost_of_revenue },
      { id: 'operating_loss', col: 3, order: 0, type: 'cost', value: -0.5, ...en.operating_loss },
      { id: 'operating_expenses', col: 4, order: 0, type: 'cost', value: 3, valueText: '($3.0B)', ...en.operating_expenses },
    ],
    links: [
      { source: 'product_commerce', target: 'revenue', value: 7.6, sourceWidth: 299, targetWidth: 299, y0: 615.5, y1: 748.5, sourceOrder: 0, targetOrder: 0, linkTint: brownLink },
      { source: 'developing_offerings', target: 'revenue', value: 2.3, sourceWidth: 91, targetWidth: 92, y0: 1055.5, y1: 944, sourceOrder: 0, targetOrder: 1, linkTint: brownLink },
      { source: 'revenue', target: 'gross_profit', value: 2.6, width: 101, y0: 649.5, y1: 496.5, sourceOrder: 0, targetOrder: 0, linkTint: greenLink },
      { source: 'revenue', target: 'cost_of_revenue', value: 7.4, width: 290, y0: 845, y1: 953, sourceOrder: 1, targetOrder: 0, linkTint: redLink },
      { source: 'gross_profit', target: 'operating_expenses', value: 2.6, width: 101, y0: 496.5, y1: 611.5, sourceOrder: 0, targetOrder: 0, linkTint: redLink },
      { source: 'operating_loss', target: 'operating_expenses', value: 0.5, sourceWidth: 18, targetWidth: 16, y0: 746, y1: 670, sourceOrder: 0, targetOrder: 1, linkTint: redLink },
    ],
    i18n: {
      zh: {
        name: '酷澎 · 2026 财年第三季度',
        meta: {
          title: '酷澎 2026 财年第三季度利润表',
          period: '2026 财年第三季度',
          periodNote: '2026 财年第三季度（原图标注）',
          titleSize: 112,
          titleTextLength: 1540,
        },
        annotationsSvg: kpi(true),
        nodes: zh,
        layout: { labels: labels(zh) },
      },
    },
  };

  window.DATASETS = window.DATASETS || [];
  window.DATASETS.push(d);
})();
