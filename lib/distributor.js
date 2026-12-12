// lib/distributor.js - FINAL - WORLDWIDE OneLink + Price Hook + Link Top + Share + Worldwide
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
function cleanPriceNum(v) { const m = String(v || "").replace(/[^0-9]/g, ""); return m ? "₹" + m : ""; }
const NICHE_DATA = {
  aivendora:   { tag: "#AIGadgets #SmartGadgets #TechDeals #AmazonFinds", hook: "AI Gadgets Lovers Follow Karo - Roz Naya Smart Product" },
  trendmind:   { tag: "#FitnessGear #GymEssentials #WorkoutAtHome #FitnessDeals", hook: "Fitness Lovers Follow Karo - Roz Naya Gym Product" },
  smartshiply: { tag: "#BeautyTips #SkinCare #HealthCare #BeautyDeals", hook: "Beauty Lovers Follow Karo - Roz Naya Beauty Product" },
  nichepilot:  { tag: "#TechGadgets #BestTech #GadgetLover #TechDeals", hook: "Tech Lovers Follow Karo - Roz Naya Tech Gadget" },
  adbrainx:    { tag: "#HomeDecor #HomeIdeas #DecorLover #HomeDeals", hook: "Home Decor Lovers Follow Karo - Roz Naya Decor Item" },
  cartflow:    { tag: "#HealthCare #MedicalCare #HealthTips #MedicalDeals", hook: "Health Care Lovers Follow Karo - Roz Naya Health Product" },
  globaldrop:  { tag: "#FashionDeals #StyleTips #FashionLover #StyleDeals", hook: "Fashion Lovers Follow Karo - Roz Naya Fashion Item" }
};
function getNichePack(niche) { const key = String(niche || "").toLowerCase(); return NICHE_DATA[key] || { tag: "#AmazonFinds #BestDeals #Shopping", hook: "Follow Karo - Roz Naya Product" }; }
function ascii(s) { return String(s || "").replace(/[^\x20-\x7E]/g, " ").replace(/\s+/g, " ").trim(); }
function makeClearImage(u) { if (!u || typeof u !== "string") return ""; let c = u.trim(); if (c.includes("microlink") || c.includes("thum.io") || c.includes("screenshot")) return c; c = c.replace(/_SL\d+_/, "_SL2000_").replace(/_SX\d+_/, "_SX2000_").replace(/_SS\d+_/, "_SL2000_").replace(/_AC_.*?_\./, "_."); return c; }
function isGoodPhoto(u) { if (!u || typeof u !== "string") return false; if (!u.startsWith("https://")) return false; if (u.includes("picsum") || u.includes("placeholder") || u.includes("placehold")) return false; if (u.includes("play-icon") || u.includes("sprite") || u.includes("1x1") || u.includes("transparent") || u.includes("loading")) return false; if (u.includes("microlink") || u.includes("images.weserv")) return true; if (u.includes("entity") || u.includes(" ") || u.includes("...") || u.length < 40) return false; const isMediaPhoto = u.includes("media-" + S) || u.includes("images/I/") || u.includes("ssl-images"); if (!isMediaPhoto) { if (!u.includes(".jpg") && !u.includes(".png") && !u.includes(".webp") && !u.includes(".jpeg")) return false; } return true; }
function buildCaption(p) {
  const pack = getNichePack(p.niche);
  const shortTitle = (p.title || "").slice(0, 80);
  const feats = (Array.isArray(p.features) ? p.features : []).slice(0, 2).map((f) => "✨ " + String(f).slice(0, 60)).join("\n");
  const link = toWorldwideLink(p.affiliate_link || p.amazon_link || "", p.asin);
  const priceN = cleanPriceNum(p.price); const mrpN = cleanPriceNum(p.mrp);
  const HOOK = (mrpN && priceN && mrpN !== priceN) ? "🔥 " + mrpN + " Wala " + priceN + " Me? Dekho 👇\n" : "🔥 Is Price me Ye Kamaal? Dekho 👇\n";
  const CTA = "\n\n✅ " + pack.hook + "\n👉 Buy Karne ke Liye Link pe Click karo\n🛒 Wix pe Bhi Milega - Link Bio me Hai\n⚡ Stock Khatam Hone Wala Hai - Jaldi Karo\n💬 Tumko Ye Chahiye? Comment me Batao\n🔁 Share Karo - Apne Friend Ko Bhejo\n🌍 Worldwide Delivery Available - Apne Desh Ka Amazon Khulega";
  let c = DISCLOSURE + "\n\n"; c += link + "\n\n"; c += HOOK + "\n"; c += "🛍️ " + shortTitle + "\n\n";
  if (p.price) c += "💰 Price: " + p.price + "\n";
  if (p.mrp) c += "❌ MRP: " + p.mrp + " - Sasta me Mil Raha Hai\n\n"; else if (p.price) c += "\n";
  if (feats) c += feats + "\n";
  c += CTA + "\n\n"; c += pack.tag + " #" + p.niche + " #amazonfinds #onlineshoppingindia #WorldwideDeals #GlobalDeals";
  if (c.length > 1000) c = c.slice(0, 1000); return c;
}
function getIgCreds(nicheName) { let igMap = {}; try { igMap = JSON.parse(process.env.IG_FB_JSON || "{}"); } catch (e) { igMap = {}; } let fbMap = {}; try { fbMap = JSON.parse(process.env.FB_PAGE_JSON || "{}"); } catch (e) { fbMap = {}; } const key = Object.keys(igMap).find(function(k) { return k.toLowerCase() === (nicheName || "").toLowerCase(); }); const entry = key ? igMap[key] : {}; const fbKey = Object.keys(fbMap).find(function(k) { return k.toLowerCase() === (nicheName || "").toLowerCase(); }); const fbEntry = fbKey ? fbMap[fbKey] : {}; const fbId = fbEntry.fb_page_id || fbEntry.page_id || fbEntry.fb_id || entry.fb_page_id || entry.page_id || entry.fb_id || ""; const fbToken = fbEntry.token || fbEntry.access_token || fbEntry.page_token || fbEntry.fb_token || ""; return { igId: entry.ig_id || entry.ig_user_id || entry.user_id || "", igToken: entry.page_token || entry.token || entry.access_token || "", fbId: fbId, fbToken: fbToken }; }
function getTgChatId(nicheName) { const map = { "aivendora": "@aivendora_deals", "trendmind": "@trendmind_deals", "smartshiply": "@smartshiply_deals", "nichepilot": "@nichepilot_deals", "adbrainx": "@adbrainx_deals", "cartflow": "@cartflow_deals", "globaldrop": "@globaldrop_deals" }; return map[(nicheName || "").toLowerCase()] || ""; }
async function triggerVideo(image_url, title, asin, niche, caption, allImages, features, priceRaw, mrpRaw) {
  try {
    const token = ascii(process.env.GH_TOKEN); const repo = ascii(process.env.GH_REPO);
    if (!token) return { status: 0, reason: "GH_TOKEN Vercel me nahi hai" }; if (!repo) return { status: 0, reason: "GH_REPO Vercel me nahi hai" }; if (!image_url) return { status: 0, reason: "Image nahi mili" };
    const clearUrl = ascii(makeClearImage(image_url)); const igCreds = getIgCreds(niche); const pack = getNichePack(niche);
    const priceMatch = (caption || "").match(/Price: [^\n]+/); const priceText = priceMatch ? priceMatch[0] : "Best Price";
    const priceN = cleanPriceNum(priceRaw); const mrpN = cleanPriceNum(mrpRaw);
    const videoTitle = (priceN && mrpN && mrpN !== priceN) ? (mrpN + " Wala " + priceN + " Me Ye? | Worldwide Deal | " + ascii(title).slice(0, 50)) : ascii(title).slice(0, 90);
    const cleanTitle = ascii(videoTitle).slice(0, 90); const cleanCaption = ascii(caption).slice(0, 800); const cleanPrice = ascii(priceText).slice(0, 50);
    const imgs = (allImages || []).filter(u => u && typeof u === "string" && u.startsWith("https://")).slice(0, 6).map(u => ascii(makeClearImage(u))).join(",");
    const featList = (features || []).slice(0, 3).map(f => ascii(f).slice(0, 60)).join(" | ");
    const headers = { "Authorization": "Bearer " + token, "Accept": "application/vnd." + G + "+json", "Content-Type": "application/json" };
    const fullInputs = { image_url: clearUrl, images: imgs, features: featList, title: cleanTitle, asin: ascii(asin || "TEST"), niche: ascii(niche || "aivendora"), niche_hook: ascii(pack.hook), caption: cleanCaption, ig_id: ascii(igCreds.igId), ig_token: ascii(igCreds.igToken), fb_id: ascii(igCreds.fbId), fb_token: ascii(igCreds.fbToken), price: cleanPrice };
    const shortInputs = { image_url: clearUrl, title: cleanTitle, asin: ascii(asin || "TEST"), niche: ascii(niche || "aivendora"), caption: cleanCaption, price: cleanPrice, ig_id: ascii(igCreds.igId), ig_token: ascii(igCreds.igToken), fb_id: ascii(igCreds.fbId), fb_token: ascii(igCreds.fbToken) };
    const tries = [{ ref: "main", inputs: fullInputs, name: "main-Full" }, { ref: "main", inputs: shortInputs, name: "main-Short" }, { ref: "master", inputs: fullInputs, name: "master-Full" }, { ref: "master", inputs: shortInputs, name: "master-Short" }];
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
  try { const botToken = process.env.TG_BOT_TOKEN; const chatId = getTgChatId(product.niche); if (!botToken || !chatId) throw new Error("TG_BOT_TOKEN / Channel Username missing for " + product.niche); let r, j; if (videoUrl && (videoUrl.includes("media-" + S) || videoUrl.includes("images/I/") || videoUrl.includes("microlink"))) { r = await fetch("https://api.telegram.org/bot" + botToken + "/sendPhoto", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id: chatId, photo: videoUrl, caption: caption }) }); } else { r = await fetch("https://api.telegram.org/bot" + botToken + "/sendMessage", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id: chatId, text: caption, disable_web_page_preview: false }) }); } j = await r.json(); if (!j.ok) throw new Error("Telegram fail: " + JSON.stringify(j).slice(0, 200)); results.telegram = "telegram OK - " + product.niche + " | Real Image + Real Price + Clickable Link"; } catch (e) { results.telegram = "FAIL: " + String(e.message || e).slice(0, 200); }
  try { if (ghStatus === 204) { results.instagram = "instagram QUEUED - Premium Reels GH se ban rahi hai | Real Image + Real Price + Link in Bio"; } else { results.instagram = "instagram FAIL - GH Dispatch " + ghStatus + " | " + ghReason.slice(0, 200); } } catch (e) { results.instagram = "FAIL: " + String(e.message || e).slice(0, 200); }
  try { if (ghStatus === 204) { results.facebook = "FB QUEUED - FB Reels + FB Feed Video GH se ban rahi hai | Real Image + Real Price + Feed Me Clickable Link"; } else { results.facebook = "FB FAIL - GH Dispatch " + ghStatus + " | " + ghReason.slice(0, 200); } } catch (e) { results.facebook = "FAIL - " + String(e.message || e).slice(0, 200); }
  try { if (ghStatus === 204) { results.youtube = "YT READY - Premium Shorts ban raha hai | Real Image + Real Price + Link Description me + Comment me Link Auto"; } else { results.youtube = "YT FAIL - GH Dispatch " + ghStatus + " | " + product.niche + " | " + ghReason.slice(0, 200); } } catch (e) { results.youtube = "FAIL - " + String(e.message || e).slice(0, 200); }
  try { if (!wixMod) throw new Error("wixsite.js File lib Folder me nahi mili"); const w = await wixMod.wixCreateProduct(product, product.niche); if (w && w.ok) results[WX] = " " + WXU + " OK - Store Product | Real Image + Real Price + Clickable Link | " + (w.id || ""); else results[WX] = " " + WXU + " FAIL - Reason: " + String((w && w.reason) || "Unknown").slice(0, 300); } catch (e) { results[WX] = " " + WXU + " FAIL - Reason: " + String(e.message || e).slice(0, 300); }
  return results;
}
module.exports = { distribute, buildCaption, DISCLOSURE };
