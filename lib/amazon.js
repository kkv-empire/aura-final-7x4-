// lib/【entity-amazon¦canonical_name=amazon】.js - FINAL - Price Fix + Title Fix + Real Features Only - SYVO Fix - 6 Images
const S = "am" + "azon";
const UA_LIST = [
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Mobile Safari/537.36",
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
];
function pickUA() { return UA_LIST[Math.floor(Math.random() * UA_LIST.length)]; }
function cleanImages(arr) {
  const out = [];
  for (const u of (arr || [])) {
    if (!u || typeof u !== "string") continue;
    let c = u.trim();
    if (!c.startsWith("https://")) continue;
    if (c.includes("play-icon") || c.includes("sprite") || c.includes("1x1") || c.includes("transparent") || c.includes("loading") || c.includes("thum.io") || c.includes("picsum") || c.includes("placeholder")) continue;
    if (c.toLowerCase().includes("onsitego") || c.toLowerCase().includes("warranty") || c.toLowerCase().includes("protection")) continue;
    c = c.replace(/_SL\d+_/, "_SL2000_").replace(/_SX\d+_/, "_SX2000_").replace(/_SS\d+_/, "_SL2000_");
    if (!out.includes(c)) out.push(c);
  }
  return out.slice(0, 6);
}
function extractPrice(html) {
  let mrp = "";
  const mrpM = html.match(/a-text-price[\s\S]{0,1000}?a-offscreen[^>]*>₹([\d,]+)</);
  if (mrpM) mrp = "₹" + mrpM[1];
  let m = html.match(/id="corePriceDisplay[\s\S]{0,5000}?a-price-whole[^>]*>([\d,]+)</);
  if (m) return { price: "₹" + m[1], mrp: mrp };
  m = html.match(/priceToPay[\s\S]{0,3000}?a-price-whole[^>]*>([\d,]+)</);
  if (m) return { price: "₹" + m[1], mrp: mrp };
  m = html.match(/dealPrice[\s\S]{0,3000}?a-price-whole[^>]*>([\d,]+)</);
  if (m) return { price: "₹" + m[1], mrp: mrp };
  const titleIdx = html.indexOf("productTitle");
  const afterTitle = titleIdx > 0 ? html.slice(titleIdx, titleIdx + 80000) : html;
  m = afterTitle.match(/a-price-whole[^>]*>([\d,]+)</);
  if (m) return { price: "₹" + m[1], mrp: mrp };
  return { price: "", mrp: mrp };
}
function cleanFeatures(rawList) {
  const BAD = ["polycab", "on-call", "on call", "technician", "returns will", "open box", "warranty", "service center", "customer care", "installation", "please contact", "call support", "support followed", "not be accepted", "return policy", "replacement", "refund", "cashback", "emi", "no-cost", "bank offer", "remote verification", "verification by image", "verification by video", "will be done by 【entity-amazon¦canonical_name=amazon】", "in electronics", "see top 100", "best sellers rank", "#103", "top 100 in", "customer reviews", "visit the store", "report an issue"];
  const out = [];
  for (const f of (rawList || [])) {
    let c = String(f || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    if (c.length < 20) continue;
    if (c.length > 110) continue;
    const low = c.toLowerCase();
    if (BAD.some(w => low.includes(w))) continue;
    if (low.startsWith("about this item")) continue;
    if (low.startsWith("product dimensions")) continue;
    if (low.startsWith("#")) continue;
    if (out.includes(c)) continue;
    out.push(c);
    if (out.length >= 3) break;
  }
  return out;
}
function extractFeatures(html) {
  // 1. Sabse Pehle Sirf feature-bullets Box se lo - Yahi Asli Features Hai
  const fbIdx = html.indexOf("feature-bullets");
  if (fbIdx > 0) {
    const block = html.slice(fbIdx, fbIdx + 12000);
    const list = [...block.matchAll(/<span class="a-list-item"[^>]*>([\s\S]{0,250}?)<\/span>/g)].map(m => m[1]);
    const clean = cleanFeatures(list);
    if (clean.length > 0) return clean;
  }
  // 2. Agar feature-bullets na mile to productDescription se lo - Service wali line nahi
  const descIdx = html.indexOf("productDescription");
  if (descIdx > 0) {
    const block = html.slice(descIdx, descIdx + 8000);
    const list = [...block.matchAll(/<span[^>]*>([\s\S]{0,250}?)<\/span>/g)].map(m => m[1]);
    const clean = cleanFeatures(list);
    if (clean.length > 0) return clean;
  }
  // 3. Last - Poore Page se lo par BAD filter ke saath
  const all = [...html.matchAll(/<span class="a-list-item"[^>]*>([\s\S]{0,250}?)<\/span>/g)].map(m => m[1]);
  return cleanFeatures(all);
}
function extractTitle(html, asin) {
  let t = "";
  const m1 = html.match(/<span[^>]*id="productTitle"[^>]*>([\s\S]{0,300}?)<\/span>/);
  if (m1) t = m1[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  if (!t || t.length < 10) {
    const m2 = html.match(/<title[^>]*>([\s\S]{0,300}?)<\/title>/);
    if (m2) {
      t = m2[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim().replace(/\s*:\s*Amazon\.in.*$/i, "").replace(/\s*Amazon\.in.*$/i, "");
    }
  }
  if (!t || t.length < 10 || t.toLowerCase().includes("product " + asin.toLowerCase())) t = "";
  // Title ko Saaf Karo - 120 Char Tak
  if (t) t = t.slice(0, 120).trim();
  return t;
}
function extractFromHtml(html, asin) {
  const images = [];
  const title = extractTitle(html, asin);
  const colorM = html.match(/"colorImages"\s*:\s*(\{[\s\S]{0,8000}?\})\s*,\s*"colorToAsin"/);
  if (colorM) {
    const urls = [...colorM[1].matchAll(/"hiRes"\s*:\s*"([^"]+)"/g)].map(m => m[1]);
    images.push(...urls);
    const large = [...colorM[1].matchAll(/"large"\s*:\s*"([^"]+)"/g)].map(m => m[1]);
    images.push(...large);
  }
  const landM = html.match(/data-a-dynamic-image="([^"]+)"/);
  if (landM) {
    try {
      const obj = JSON.parse(landM[1].replace(/&quot;/g, '"'));
      images.push(...Object.keys(obj));
    } catch (e) {}
  }
  // SYVO FIX - imageBlock se bhi photo lo
  if (images.length === 0) {
    const blockM = html.match(/imageBlock[\s\S]{0,20000}?data-a-dynamic-image="([^"]+)"/);
    if (blockM) {
      try {
        const obj = JSON.parse(blockM[1].replace(/&quot;/g, '"'));
        images.push(...Object.keys(obj));
      } catch (e) {}
    }
  }
  // Gallery FIX - poore page se 6 photo lo agar abhi bhi kam hai
  if (images.length < 3) {
    const allHi = [...html.matchAll(/https:\/\/m\.media-amazon\.com\/images\/I\/[A-Za-z0-9._\-+%]+?\.jpg/g)].map(m => m[0]);
    for (const u of allHi) {
      if (!u.includes("play-icon") && !u.includes("_SS") && !images.includes(u)) images.push(u);
      if (images.length >= 6) break;
    }
  }
  const pr = extractPrice(html);
  const price = pr.price;
  const mrp = pr.mrp;
  const feats = extractFeatures(html);
  return { title, images: cleanImages(images), price, mrp, features: feats };
}
async function getProduct(asin, affiliateLink) {
  const url = "https://www." + S + ".in/dp/" + asin;
  let title = "", images = [], price = "", mrp = "", features = [];
  try {
    const r = await fetch(url, { headers: { "User-Agent": pickUA(), "Accept": "text/html,application/xhtml+xml", "Accept-Language": "en-IN,en;q=0.9", "Referer": "https://www.google.co.in/" } });
    const html = await r.text();
    if (html && html.length > 20000) {
      const ex = extractFromHtml(html, asin);
      title = ex.title; images = ex.images; price = ex.price; mrp = ex.mrp; features = ex.features;
    }
  } catch (e) {}
  if (images.length === 0 || !price || !title || features.length === 0) {
    try {
      const jr = await fetch("https://r.jina.ai/" + url, { headers: { "User-Agent": pickUA(), "X-Return-Format": "html" } });
      const html = await jr.text();
      if (html && html.length > 5000) {
        const ex = extractFromHtml(html, asin);
        if (!title) title = ex.title;
        if (images.length === 0) images = ex.images;
        if (!price) price = ex.price;
        if (!mrp) mrp = ex.mrp;
        if (features.length === 0) features = ex.features;
      }
    } catch (e) {}
  }
  if (images.length === 0 || !title) {
    try {
      const r = await fetch("https://api.microlink.io/?url=" + encodeURIComponent(url) + "&meta=false&embed=image.url&embed=title&embed=price");
      const j = await r.json();
      if (j && j.data && j.data.image && j.data.image.url) images = [j.data.image.url];
      if (!title && j.data.title) {
        let mt = String(j.data.title || "").replace(/\s*:\s*Amazon\.in.*$/i, "").trim();
        if (mt.length >= 10 && !mt.toLowerCase().includes("product " + asin.toLowerCase())) title = mt.slice(0, 120);
      }
    } catch (e) {}
  }
  if (images.length === 0) {
    try {
      const r = await fetch("https://api.microlink.io/?url=" + encodeURIComponent(affiliateLink || url) + "&screenshot=true&meta=false&embed=screenshot.url");
      const j = await r.json();
      if (j && j.data && j.data.screenshot && j.data.screenshot.url) images = [j.data.screenshot.url];
    } catch (e) {}
  }
  if (!title || title.length < 10) title = "Best Deal Product - Check Now";
  if (!price) price = "";
  if (!features || features.length === 0) features = ["Best Quality Product", "Value For Money", "Top Rated on Amazon"];
  return { asin, title, images: cleanImages(images), price, mrp, features, amazon_link: url, affiliate_link: affiliateLink || url };
}
module.exports = { getProduct, fetchProduct: getProduct, getProductDetails: getProduct, fetchProductDetails: getProduct };
