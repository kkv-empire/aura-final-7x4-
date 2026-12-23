// api/go.js - Ek link, click karne wale ke country ka Amazon khulta hai
const STORES = {
  US: ["amazon.com", "kkvworlddeals-20"],
  GB: ["amazon.co.uk", "kkvdealsuk-21"],
  CA: ["amazon.ca", "kkvdealscanada-21"],
  DE: ["amazon.de", "kkvdealsgermany-21"],
  FR: ["amazon.fr", "kkvdealsfrance-21"],
  IT: ["amazon.it", "kkvdealsitaly-21"],
  ES: ["amazon.es", "kkvdealsspain-21"],
  NL: ["amazon.nl", "kkvdealsnether-21"],
  PL: ["amazon.pl", "kkvdealspoland-21"],
  SE: ["amazon.se", "kkvdealssweden-21"],
  IE: ["amazon.ie", "kkvdealsirela-21"],
  BE: ["amazon.com.be", "kkvdealsbelgi-21"],
  IN: ["amazon.in", "kkv131704-21"],
  JP: ["amazon.co.jp", "kkvdealsjapan-22"],
  AU: ["amazon.com.au", "kkvworlddeals-22"],
  SG: ["amazon.sg", "kkvdealssinga-22"],
  AE: ["amazon.ae", "kkvdealsuae-21"],
  SA: ["amazon.sa", "kkvdealssaudi-21"],
  EG: ["amazon.eg", "kkvdealsegypt-21"]
};
module.exports = (req, res) => {
  const asin = String((req.query && req.query.asin) || "").replace(/[^A-Z0-9]/gi, "").slice(0, 10);
  const forced = String((req.query && req.query.c) || "").toUpperCase();
  const country = forced || String(req.headers["x-vercel-ip-country"] || "US").toUpperCase();
  const store = STORES[country] || STORES.US;
  if (!asin) { res.status(400).send("Product code missing"); return; }
  res.writeHead(302, { Location: "https://www." + store[0] + "/dp/" + asin + "?tag=" + store[1] });
  res.end();
};
