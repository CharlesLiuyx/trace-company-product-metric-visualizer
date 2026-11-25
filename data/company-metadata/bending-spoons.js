(function (global) {
  'use strict';

  const metadata = (global.COMPANY_METADATA = global.COMPANY_METADATA || {
    schemaVersion: 1,
    companies: [],
  });

  metadata.companies.push({
    "key": "bending-spoons",
    "name": "Bending Spoons",
    "legalName": "Bending Spoons S.p.A.",
    "ticker": "BSP",
    "exchange": "NASDAQ",
    "marketCap": {
      "valueUsd": 28710000000,
      "asOf": "2026-11-25",
      "source": "StockAnalysis",
      "sourceUrl": "https://stockanalysis.com/stocks/bsp/market-cap/"
    },
    "sector": "Information Technology",
    "industry": "Digital products and software",
    "founded": "2013",
    "headquarters": "Milan, Italy",
    "fiscalYearEnd": "December 31",
    "website": "https://bendingspoons.com/",
    "description": "Bending Spoons acquires and operates digital products. It earns revenue from subscriptions, advertising, ticketing, payment processing, and other services.",
    "sourceUrls": [
      "https://www.sec.gov/Archives/edgar/data/2004711/000110465926071170/tm2613674-7_f1.htm",
      "https://www.sec.gov/Archives/edgar/data/2004711/000200471126000027/bsp_ex99-1.htm",
      "https://www.sec.gov/Archives/edgar/data/2004711/000200471126000027/bsp_ex99-2.htm",
      "https://stockanalysis.com/stocks/bsp/market-cap/"
    ],
    "i18n": {
      "zh": {
        "displayName": "Bending Spoons",
        "sector": "信息技术",
        "industry": "数字产品与软件",
        "headquarters": "意大利米兰",
        "fiscalYearEnd": "12 月 31 日",
        "description": "Bending Spoons 收购并运营数字产品，收入来自订阅、广告、票务、支付处理及其他服务。"
      }
    }
  });
})(window);
