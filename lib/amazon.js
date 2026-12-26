// lib/amazon.js - FINAL WORLDWIDE 19 country + No Price (CHECK TODAY'S PRICE)
const S="am"+"azon";
const DOMAINS=["com","in","co.uk","de","fr","it","es","ca","com.au","co.jp","ae","sa","eg","sg","nl","pl","se","be","ie","com.br","com.mx","com.tr"];
const UA=["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36","Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17 Mobile Safari/604.1"];
const pickUA=()=>UA[Math.floor(Math.random()*UA.length)];
function cleanImages(a){const o=[];for(const u of a||[]){if(!u||typeof u!=="string"||!u.startsWith("https://"))continue;if(/play-icon|sprite|1x1|transparent|loading|placeholder|picsum|onsitego|warranty|asurion|protection-plan|squaretrade/i.test(u))continue;const c=u.replace(/_SL\d+_/,"_SL2000_").replace(/_SX\d+_/,"_SX2000_").replace(/_SS\d+_/,"_SL2000_");if(!o.includes(c))o.push(c);}return o.slice(0,6);}
function badTitle(t){return !t||t.length<10||/page not found|captcha|robot check|something went wrong|service unavailable|amazon\.com$/i.test(t);}
function domainFromLink(link){const m=String(link||"").match(/amazon\.([a-z.]+)\//i);return m?m[1].toLowerCase():null;}
function titleFrom(html){let m=html.match(/<span[^>]*id="productTitle"[^>]*>([\s\S]{0,300}?)<\/span>/);let t=m?m[1].replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim():"";if(t.length<10){m=html.match(/<title[^>]*>([\s\S]{0,300}?)<\/title>/);if(m)t=m[1].replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim().replace(/\s*:\s*Amazon\..*$/i,"").replace(/^Amazon\.[a-z.]+:\s*/i,"");}if(/captcha|robot check|enter the characters|sorry|something went wrong|page not found|404|service unavailable/i.test(t))return "";return t.slice(0,120);}
function featuresFrom(html){const i=html.indexOf("feature-bullets");const block=i>0?html.slice(i,i+12000):html;const list=[...block.matchAll(/<span class="a-list-item"[^>]*>([\s\S]{0,250}?)<\/span>/g)].map(m=>m[1].replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim());const bad=/warranty|return|refund|emi|cashback|bank offer|installation|customer care|best sellers rank|customer reviews/i;const o=[];for(const f of list){if(f.length<20||f.length>110||bad.test(f)||o.includes(f))continue;o.push(f);if(o.length>=3)break;}return o;}
function imagesFrom(html){const imgs=[];const cm=html.match(/"colorImages"\s*:\s*(\{[\s\S]{0,8000}?\})\s*,\s*"colorToAsin"/);if(cm){imgs.push(...[...cm[1].matchAll(/"hiRes"\s*:\s*"([^"]+)"/g)].map(m=>m[1]));imgs.push(...[...cm[1].matchAll(/"large"\s*:\s*"([^"]+)"/g)].map(m=>m[1]));}const dm=html.match(/data-a-dynamic-image="([^"]+)"/);if(dm){try{imgs.push(...Object.keys(JSON.parse(dm[1].replace(/&quot;/g,'"'))));}catch(e){}}if(imgs.length<3){const li=html.match(/id="landingImage"[^>]*data-old-hires="([^"]+)"/)||html.match(/data-old-hires="([^"]+)"[^>]*id="landingImage"/);if(li)imgs.push(li[1]);const ib=html.indexOf('id="imageBlock"');if(ib>0){const block=html.slice(ib,ib+30000);for(const u of [...block.matchAll(/https:\/\/m\.media-amazon\.com\/images\/I\/[A-Za-z0-9._\-+%]+?\.jpg/g)].map(m=>m[0])){if(!u.includes("_SS")&&!imgs.includes(u))imgs.push(u);if(imgs.length>=6)break;}}}return cleanImages(imgs);}
async function tryUrl(url){try{const r=await fetch(url,{headers:{"User-Agent":pickUA(),"Accept":"text/html","Accept-Language":"en-US,en;q=0.9"}});const h=await r.text();if(h&&h.length>20000&&!/captcha|robot check/i.test(h.slice(0,5000)))return h;}catch(e){}try{const r=await fetch("https://r.jina.ai/"+url,{headers:{"User-Agent":pickUA(),"X-Return-Format":"html"}});const h=await r.text();if(h&&h.length>5000)return h;}catch(e){}return "";}
async function getProduct(asin,affiliateLink){
  const first=domainFromLink(affiliateLink);
  const order=[...(first?[first]:[]),...DOMAINS.filter(d=>d!==first)];
  let title="",images=[],features=[];
  for(const d of order.slice(0,12)){
    const url="https://www."+S+"."+d+"/dp/"+asin;
    const html=await tryUrl(url); if(!html)continue;
    const t=titleFrom(html),im=imagesFrom(html),fe=featuresFrom(html);
    if(!title&&t)title=t; if(images.length<3&&im.length)images=im; if(!features.length&&fe.length)features=fe;
    if(title&&images.length>=3&&features.length)break;
    if(title&&images.length>=1&&d===first)break;
  }
  if(!images.length||badTitle(title)){try{const url="https://www."+S+".com/dp/"+asin;const r=await fetch("https://api.microlink.io/?url="+encodeURIComponent(url)+"&meta=false&embed=image.url&embed=title");const j=await r.json();if(j.data&&j.data.image&&j.data.image.url)images=[j.data.image.url];if(badTitle(title)&&j.data&&j.data.title&&!badTitle(j.data.title))title=String(j.data.title).replace(/\s*:\s*Amazon\..*$/i,"").slice(0,120);}catch(e){}}

  // Extra fallback: OG tags (Facebook/Twitter bot ko Amazon photo deta hai)
  if(!images.length||!title||title==="Best Deal Product - Check Now"){
    for(const ua of ["facebookexternalhit/1.1","Twitterbot/1.0"]){
      try{const r=await fetch("https://www."+S+".com/dp/"+asin,{headers:{"User-Agent":ua}});const h=await r.text();
        const ogi=h.match(/property="og:image"[^>]*content="([^"]+)"/)||h.match(/content="([^"]+)"[^>]*property="og:image"/);
        const ogt=h.match(/property="og:title"[^>]*content="([^"]+)"/)||h.match(/content="([^"]+)"[^>]*property="og:title"/);
        if(ogi&&!images.length)images=cleanImages([ogi[1]]);
        if(ogt&&badTitle(title)&&!badTitle(ogt[1]))title=ogt[1].replace(/\s*:\s*Amazon\..*$/i,"").slice(0,120);
        if(images.length&&title)break;
      }catch(e){}
    }
  }
  // Extra fallback: Jina markdown se photo + naam
  if(!images.length||badTitle(title)){
    try{const r=await fetch("https://r.jina.ai/https://www."+S+".com/dp/"+asin);const h=await r.text();
      // photo yaha se nahi, page ki dusri photo aa jati hai
      const tm=h.match(/^Title:\s*(.+)$/m); if(tm&&badTitle(title)&&!badTitle(tm[1]))title=tm[1].replace(/\s*:\s*Amazon\..*$/i,"").slice(0,120);
    }catch(e){}
  }
  // Extra fallback: Microlink normal
  if(!images.length||badTitle(title)){
    try{const r=await fetch("https://api.microlink.io/?url="+encodeURIComponent("https://www."+S+".com/dp/"+asin));const j=await r.json();
      if(j.data&&j.data.image&&j.data.image.url&&!images.length)images=cleanImages([j.data.image.url]);
      if(j.data&&j.data.title&&badTitle(title)&&!badTitle(j.data.title))title=String(j.data.title).replace(/\s*:\s*Amazon\..*$/i,"").slice(0,120);
    }catch(e){}
  }
  if(badTitle(title)){const slug=String(affiliateLink||"").match(/amazon\.[a-z.]+\/([^\/]+)\/dp\//i); if(slug){const t=decodeURIComponent(slug[1]).replace(/[-_]+/g," ").trim(); if(!badTitle(t))title=t.slice(0,120);}}
  if(badTitle(title))title="Best Deal Product - Check Now";
  if(!features.length)features=["Best Quality Product","Value For Money","Top Rated on Amazon"];
  const link="https://www."+S+".com/dp/"+asin+"?tag=kkvworlddeals-20";
  return {asin,title,images:cleanImages(images),price:"",mrp:"",features,amazon_link:link,affiliate_link:link};
}
module.exports={getProduct,fetchProduct:getProduct,getProductDetails:getProduct,fetchProductDetails:getProduct};
