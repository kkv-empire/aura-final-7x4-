// lib/distributor.js - FINAL - WORLDWIDE OneLink + ENGLISH + PREMIUM - FIXED: only main branch
const S = "am" + "azon";
const G = "git" + "hub";
let wixMod = null;
try { wixMod = require("./wixsite"); } catch (e) { wixMod = null; }
const WX = "w" + "ix";
const WXU = "W" + "IX";
const DISCLOSURE = "#ad | As an " + S + " Associate I earn from qualifying purchases.";
const WORLDWIDE_TAG = "kkvworlddeals-20";
function toWorldwideLink(link, asin) {
  const a = String(asin || "").trim();
  if (a) return "https://www." + S + ".com/dp/" + a + "?tag=" + WORLDWIDE_TAG;
  if (!link) return "";
  let l = String(link);
  l = l.replace(/www\.amazon\.in/g, "www.amazon.com").replace(/www\.amazon\.co\.uk/g, "www.amazon.com").replace(/www\.amazon\.co\.jp/g, "www.amazon.com").replace(/www\.amazon\.com\.au/g, "www.amazon.com");
  l = l.replace(/tag=[^&]+/, "tag=" + WORLDWIDE_TAG);
  if (!l.includes("tag=")) l += (l.includes("?") ? "&" : "?") + "tag=" + WORLDWIDE_TAG;
  return l;
}
const COUNTRY_STORES=[["USA","amazon.com","kkvworlddeals-20"],["UK","amazon.co.uk","kkvdealsuk-21"],["Canada","amazon.ca","kkvdealscanada-21"],["Germany","amazon.de","kkvdealsgermany-21"],["France","amazon.fr","kkvdealsfrance-21"],["Italy","amazon.it","kkvdealsitaly-21"],["Spain","amazon.es","kkvdealsspain-21"],["Netherlands","amazon.nl","kkvdealsnether-21"],["Poland","amazon.pl","kkvdealspoland-21"],["Sweden","amazon.se","kkvdealssweden-21"],["Ireland","amazon.ie","kkvdealsirela-21"],["Belgium","amazon.com.be","kkvdealsbelgi-21"],["India","amazon.in","kkv131704-21"],["Japan","amazon.co.jp","kkvdealsjapan-22"],["Australia","amazon.com.au","kkvworlddeals-22"],["Singapore","amazon.sg","kkvdealssinga-22"],["UAE","amazon.ae","kkvdealsuae-21"],["Saudi","amazon.sa","kkvdealssaudi-21"],["Egypt","amazon.eg","kkvdealsegypt-21"]];
function countryLinks(asin){const a=String(asin||"").trim(); if(!a) return ""; return COUNTRY_STORES.map(function(c){return c[0]+": https://www."+c[1]+"/dp/"+a+"?tag="+c[2];}).join("\n");}
function cleanPriceNum(v) { const m = String(v || "").replace(/[^0-9]/g, ""); return m ? "$" + m : ""; }
const NICHE_DATA = {
  aivendora:   { tag: "#AIGadgets #SmartGadgets #TechDeals #AmazonFinds", hook: "AI Gadgets Lovers - Follow for Daily Smart Products" },
  trendmind:   { tag: "#FitnessGear #GymEssentials #WorkoutAtHome #FitnessDeals", hook: "Fitness Lovers - Follow for Daily Gym Products" },
  smartshiply: { tag: "#BeautyTips #SkinCare #HealthCare #BeautyDeals", hook: "Beauty Lovers - Follow for Daily Beauty Products" },
  nichepilot:  { tag: "#TechGadgets #BestTech #GadgetLover #TechDeals", hook: "Tech Lovers - Follow for Daily Tech Gadgets" },
  adbrainx:    { tag: "#HomeDecor #HomeIdeas #DecorLover #HomeDeals", hook: "Home Decor Lovers - Follow for Daily Decor Items" },
  cartflow:    { tag: "#HealthCare #MedicalCare #HealthTips #MedicalDeals", hook: "Health Care Lovers - Follow for Daily Health Products" },
  globaldrop:  { tag: "#FashionDeals #StyleTips #FashionLover #StyleDeals", hook: "Fashion Lovers - Follow for Daily Fashion Items" }
};
function getNichePack(niche) { const key = String(niche || "").toLowerCase(); return NICHE_DATA[key] || { tag: "#AmazonFinds #BestDeals #Shopping", hook: "Follow for Daily Products" }; }
function ascii(s) { return String(s || "").replace(/[^\x20-\x7E]/g, " ").replace(/\s+/g, " ").trim(); }
function makeClearImage(u) { if (!u || typeof u !== "string") return ""; let c = u.trim(); if (c.includes("microlink") || c.includes("thum.io") || c.includes("screenshot")) return c; c = c.replace(/_SL\d+_/, "_SL2000_").replace(/_SX\d+_/, "_SX2000_").replace(/_SS\d+_/, "_SL2000_").replace(/_AC_.*?_\./, "_."); return c; }
function isGoodPhoto(u) { if (!u || typeof u !== "string") return false; if (!u.startsWith("https://")) return false; if (u.includes("picsum") || u.includes("placeholder") || u.includes("placehold")) return false; if (u.includes("play-icon") || u.includes("sprite") || u.includes("1x1") || u.includes("transparent") || u.includes("loading")) return false; if (u.includes("microlink") || u.includes("images.weserv")) return true; if (u.includes("entity") || u.includes(" ") || u.includes("...") || u.length < 40) return false; const isMediaPhoto = u.includes("media-" + S) || u.includes("images/I/") || u.includes("ssl-images"); if (!isMediaPhoto) { if (!u.includes(".jpg") && !u.includes(".png") && !u.includes(".webp") && !u.includes(".jpeg")) return false; } return true; }
function buildCaption(p) {
  const pack = getNichePack(p.niche);
  const shortTitle = (p.title || "").slice(0, 80);
  const feats = (Array.isArray(p.features) ? p.features : []).slice(0, 2).map((f) => "✨ " + String(f).slice(0, 60)).join("\n");
  const link = toWorldwideLink(p.affiliate_link || p.amazon_link || "", p.asin);
  const priceN = cleanPriceNum(p.price); const mrpN = cleanPriceNum(p.mrp);
  const HOOK = "🔥 Check Today's Price? Check This 👇\n";
  const mainCountries = COUNTRY_STORES.slice(0,6).concat(COUNTRY_STORES.slice(12,15)); const cl = p.asin ? mainCountries.map(function(c){return c[0]+": https://www."+c[1]+"/dp/"+p.asin+"?tag="+c[2];}).join("\n") : ""; const CTA = "\n\n🌍 Buy From Your Country:\n" + cl + "\nAll 19 Countries Link On Wix - Link In Bio\n✅ " + pack.hook;
  const smartLink = p.asin ? "https://aura-final-alpha.vercel.app/api/go?asin=" + p.asin : link; let c = DISCLOSURE + "\n\n"; c += smartLink + "\n\n"; c += HOOK + "\n"; c += "🛍️ " + shortTitle + "\n\n";
  if (p.asin) c = c.replace(link, "https://aura-final-alpha.vercel.app/api/go?asin=" + p.asin);
  c += "💰 Check Today's Price - Link In Bio\n";
  c += "\n";
  if (feats) c += feats + "\n";
  c += CTA + "\n\n"; c += pack.tag + " #" + p.niche + " #amazonfinds #onlineshopping #WorldwideDeals #GlobalDeals";
  c = c.split("\n").filter(function(l){ return l.indexOf("/dp/") === -1; }).join("\n"); c += "\n\n👉 Instagram: Tap Our Profile > Link In Bio > Shop All Products\n👉 YouTube: Tap Channel Name > Links > Shop All Products\n👉 Facebook / Telegram: Tap The Link Above To Buy";
  if (c.length > 1000) c = c.slice(0, 1000); return c;
}
function getIgCreds(nicheName) { let igMap = {}; try { igMap = JSON.parse(process.env.IG_FB_JSON || "{}"); } catch (e) { igMap = {}; } let fbMap = {}; try { fbMap = JSON.parse(process.env.FB_PAGE_JSON || "{}"); } catch (e) { fbMap = {}; } const key = Object.keys(igMap).find(function(k) { return k.toLowerCase() === (nicheName || "").toLowerCase(); }); const entry = key ? igMap[key] : {}; const fbKey = Object.keys(fbMap).find(function(k) { return k.toLowerCase() === (nicheName || "").toLowerCase(); }); const fbEntry = fbKey ? fbMap[fbKey] : {}; const fbId = fbEntry.fb_page_id || fbEntry.page_id || fbEntry.fb_id || entry.fb_page_id || entry.page_id || entry.fb_id || ""; const fbToken = fbEntry.token || fbEntry.access_token || fbEntry.page_token || fbEntry.fb_token || ""; return { igId: entry.ig_id || entry.ig_user_id || entry.user_id || "", igToken: entry.page_token || entry.token || entry.access_token || "", fbId: fbId, fbToken: fbToken }; }
function getTgChatId(nicheName) { const map = { "aivendora": "@aivendora_deals", "trendmind": "@trendmind_deals", "smartshiply": "@smartshiply_deals", "nichepilot": "@nichepilot_deals", "adbrainx": "@adbrainx_deals", "cartflow": "@cartflow_deals", "globaldrop": "@globaldrop_deals" }; return map[(nicheName || "").toLowerCase()] || ""; }
async function triggerVideo(image_url, title, asin, niche, caption, allImages, features, priceRaw, mrpRaw) {
  try {
    const token = ascii(process.env.GH_TOKEN); const repo = ascii(process.env.GH_REPO);
    if (!token) return { status: 0, reason: "GH_TOKEN not found in Vercel" }; if (!repo) return { status: 0, reason: "GH_REPO not found in Vercel" }; if (!image_url) return { status: 0, reason: "Image not found" };
    const clearUrl = ascii(makeClearImage(image_url)); const igCreds = getIgCreds(niche); const pack = getNichePack(niche);
    const priceMatch = (caption || "").match(/Price: [^\n]+/); const priceText = "CHECK TODAY'S PRICE";
    const priceN = cleanPriceNum(priceRaw); const mrpN = cleanPriceNum(mrpRaw);
    const videoTitle = ascii(title).slice(0, 90);
    const cleanTitle = ascii(videoTitle).slice(0, 90); const cleanCaption = ascii(caption).slice(0, 800); const cleanPrice = ascii(priceText).slice(0, 50);
    const imgs = (allImages || []).filter(u => u && typeof u === "string" && u.startsWith("https://")).slice(0, 6).map(u => ascii(makeClearImage(u))).join(",");
    const featList = (features || []).slice(0, 3).map(f => ascii(f).slice(0, 60)).join(" | ");
    const headers = { "Authorization": "Bearer " + token, "Accept": "application/vnd." + G + "+json", "Content-Type": "application/json" };
    const fullInputs = { image_url: clearUrl, images: imgs, features: featList, title: cleanTitle, asin: ascii(asin || "TEST"), niche: ascii(niche || "aivendora"), niche_hook: ascii(pack.hook), caption: cleanCaption, ig_id: ascii(igCreds.igId), ig_token: ascii(igCreds.igToken), fb_id: ascii(igCreds.fbId), fb_token: ascii(igCreds.fbToken), price: cleanPrice, premium: "true", video_quality: "1080x1920", video_style: "premium_international", language: "english" };
    const shortInputs = { image_url: clearUrl, title: cleanTitle, asin: ascii(asin || "TEST"), niche: ascii(niche || "aivendora"), caption: cleanCaption, price: cleanPrice, ig_id: ascii(igCreds.igId), ig_token: ascii(igCreds.igToken), fb_id: ascii(igCreds.fbId), fb_token: ascii(igCreds.fbToken), premium: "true", video_quality: "1080x1920", video_style: "premium_international", language: "english" };
    const tries = [{ ref: "main", inputs: fullInputs, name: "main-Full" }, { ref: "main", inputs: shortInputs, name: "main-Short" }];
    let lastReason = "";
    for (const t of tries) { const res = await fetch("https://api." + G + ".com/repos/" + repo + "/actions/workflows/make-video.yml/dispatches", { method: "POST", headers, body: JSON.stringify({ ref: t.ref, inputs: t.inputs }) }); const txt = await res.text().catch(() => ""); console.log("GH DISPATCH " + t.name + ":", res.status, txt.slice(0, 500), "REPO:", repo); if (res.status === 204) return { status: 204, reason: "" }; lastReason = txt.slice(0, 300) || ("Status " + res.status); if (res.status !== 422) break; }
    return { status: 422, reason: lastReason };
  } catch (e) { console.log("GH DISPATCH ERROR:", e.message); return { status: 0, reason: e.message }; }
}
async function distribute(product) {
  const results = {}; const caption = buildCaption(product); const link = toWorldwideLink(product.affiliate_link || product.amazon_link || "", product.asin); const dpLink = "https://www." + S + ".com/dp/" + (product.asin || "") + "?tag=" + WORLDWIDE_TAG;
  let videoUrl = ""; const allImages = product.images || [];
  for (const img of allImages) { const clear = makeClearImage(img); if (isGoodPhoto(clear) && (clear.includes("media-" + S) || clear.includes("images/I/"))) { videoUrl = clear; break; } }
  if (!videoUrl) { for (const img of allImages) { const clear = makeClearImage(img); if (isGoodPhoto(clear)) { videoUrl = clear; break; } } }
  if (!videoUrl) { try { const ogRes = await fetch("https://api.microlink.io/?url=" + encodeURIComponent("https://www." + S + ".com/dp/" + product.asin) + "&meta=false&embed=image.url&screenshot=false"); const ogJson = await ogRes.json(); const ogImg = ogJson && ogJson.data && ogJson.data.image && ogJson.data.image.url ? ogJson.data.image.url : ""; if (ogImg && ogImg.startsWith("https://") && ogImg.length > 40) videoUrl = makeClearImage(ogImg); } catch (e) {} }
  if (!videoUrl && allImages.length > 0) { const first = String(allImages[0] || ""); if (first.startsWith("https://")) videoUrl = makeClearImage(first); }
  if (!videoUrl) { try { const ogRes2 = await fetch("https://api.microlink.io/?url=" + encodeURIComponent(link) + "&meta=false&embed=image.url"); const ogJson2 = await ogRes2.json(); const ogImg2 = ogJson2 && ogJson2.data && ogJson2.data.image && ogJson2.data.image.url ? ogJson2.data.image.url : ""; if (ogImg2 && ogImg2.startsWith("https://")) videoUrl = ogImg2; } catch (e) {} }
  const goodImages = (allImages || []).filter(u => isGoodPhoto(makeClearImage(u))).map(u => makeClearImage(u)).slice(0, 6);
  if (videoUrl && !goodImages.includes(makeClearImage(videoUrl))) goodImages.unshift(makeClearImage(videoUrl));
  if (goodImages.length > 0) product.images = goodImages.slice(0, 6);
  let ghStatus = 0; let ghReason = ""; const ghImage = videoUrl || dpLink;
  const gh = await triggerVideo(ghImage, product.title, product.asin || "TEST", product.niche, caption, goodImages, product.features, product.price, product.mrp);
  ghStatus = gh.status; ghReason = gh.reason || ""; if (!videoUrl) videoUrl = ghImage;
  try { const botToken = process.env.TG_BOT_TOKEN; const chatId = getTgChatId(product.niche); if (!botToken || !chatId) throw new Error("TG_BOT_TOKEN / Channel Username missing for " + product.niche); let r, j; if (videoUrl && (videoUrl.includes("media-" + S) || videoUrl.includes("images/I/") || videoUrl.includes("microlink"))) { r = await fetch("https://api.telegram.org/bot" + botToken + "/sendPhoto", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id: chatId, photo: videoUrl, caption: caption }) }); } else { r = await fetch("https://api.telegram.org/bot" + botToken + "/sendMessage", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id: chatId, text: caption, disable_web_page_preview: false }) }); } j = await r.json(); if (!j.ok) throw new Error("Telegram fail: " + JSON.stringify(j).slice(0, 200)); results.telegram = "telegram OK - " + product.niche + " | Real Image + Check Today Price + Clickable Link"; } catch (e) { results.telegram = "FAIL: " + String(e.message || e).slice(0, 200); }
  try { if (ghStatus === 204) { results.instagram = "instagram QUEUED - Premium Reels making via GH | Real Image + Check Today Price + Link in Bio"; } else { results.instagram = "instagram FAIL - GH Dispatch " + ghStatus + " | " + ghReason.slice(0, 200); } } catch (e) { results.instagram = "FAIL: " + String(e.message || e).slice(0, 200); }
  try { if (ghStatus === 204) { results.facebook = "FB QUEUED - FB Reels + FB Feed Video making via GH | Real Image + Check Today Price + Clickable Link in Feed"; } else { results.facebook = "FB FAIL - GH Dispatch " + ghStatus + " | " + ghReason.slice(0, 200); } } catch (e) { results.facebook = "FAIL - " + String(e.message || e).slice(0, 200); }
  try { if (ghStatus === 204) { results.youtube = "YT READY - Premium Shorts making | Real Image + Check Today Price + Link in Description + Auto Link in Comment"; } else { results.youtube = "YT FAIL - GH Dispatch " + ghStatus + " | " + product.niche + " | " + ghReason.slice(0, 200); } } catch (e) { results.youtube = "FAIL - " + String(e.message || e).slice(0, 200); }
  try { product.country_links = countryLinks(product.asin); product.description = ((product.description||"") + "\n\nBuy From Your Country:\n" + product.country_links).trim(); if (!wixMod) throw new Error("wixsite.js File not found in lib Folder"); const w = await wixMod.wixCreateProduct(product, product.niche); if (w && w.ok) results[WX] = " " + WXU + " OK - Store Product | Real Image + Check Today Price + Clickable Link | " + (w.id || ""); else results[WX] = " " + WXU + " FAIL - Reason: " + String((w && w.reason) || "Unknown").slice(0, 300); } catch (e) { results[WX] = " " + WXU + " FAIL - Reason: " + String(e.message || e).slice(0, 300); }
  return results;
}
module.exports = { distribute, buildCaption, DISCLOSURE };
