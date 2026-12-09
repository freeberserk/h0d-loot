import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {merchantOfferPreview,renderOfferPreview,renderShopOffers,shopOfferAvailable} from "../scripts/h0d-shop.js";
globalThis.foundry={utils:{escapeHTML:v=>String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}};
const definition={key:"fleches-renforcees",name:"Flèches renforcées (×10)",kind:"object",templateKey:"item-objet",
  props:{H0D_Objet_Type:"Munition",H0D_Objet_Quantite:"10",H0D_Objet_Charge_Unitaire:"0",H0D_Objet_Munition_Bonus_Attaque:"1",
    H0D_Objet_Munition_Famille:"Fleche",H0D_Objet_Valeur:"0",H0D_Objet_Description:"<script>test</script>",H0D_Objet_Notes:"SECRET"},
  catalogue:{pret_pour_builder:true,notes_source:"SECRET",instructions_mj:"SECRET"}};
let blocked=false,created=[],deleted=[];
const builder={checkActorDelivery:k=>({ok:!blocked&&k===definition.key,reason:"blocked"}),
  async createActorItems(k,actor,{units}){
    assert.equal(k,definition.key);assert.equal(units,5);
    created.push({k,actor,units});return [{id:"canonical-1"}];
  },
  async buildItem(){throw Error("Merchant must never update a prototype");}};
const preview=merchantOfferPreview(definition,builder);
assert.equal(preview.category,"Munitions");assert.equal(preview.ready,true);
assert.equal(preview.stats.find(s=>s.label==="Charge / unité").value,"0");
assert.equal(preview.stats.find(s=>s.label==="Bonus attaque").value,"1");
assert.ok(!preview.stats.some(s=>s.label==="Valeur de troc"));
assert.ok(!JSON.stringify(preview).includes("SECRET"));
const offer={index:0,reference:definition.key,name:"Flèches ×5",perPurchase:5,price:2,currency:"jetons",quantity:1,category:preview.category,img:preview.img,preview};
const card={mode:"Marchand",valueBarterEnabled:true,paymentMode:"tokens-first",offers:[offer]};
assert.equal(shopOfferAvailable(card,offer,true),true);
assert.equal(shopOfferAvailable(card,{...offer,quantity:0},true),false);
assert.equal(shopOfferAvailable(card,{...offer,price:null},true),false);
assert.equal(shopOfferAvailable(card,{...offer,preview:null},true),false);
assert.equal(shopOfferAvailable(card,offer,false),false);
const html=renderShopOffers(card,{query:"fleches",category:"Munitions",claimable:true});
assert.match(html,/5 unité\(s\) \/ lot/);assert.match(html,/2 jetons/);
assert.match(html,/Article livré : Flèches renforcées/);assert.match(html,/Examiner l’article/);
assert.match(html,/data-h0d-shop-buy="0"/);
assert.doesNotMatch(html,/<script>/);assert.match(html,/&lt;script&gt;/);
assert.doesNotMatch(html,/SECRET/);assert.match(renderShopOffers(card,{query:"absent"}),/Aucune marchandise/);
const restricted=merchantOfferPreview({...definition,catalogue:{mj_seul:true}},builder);
assert.equal(restricted.ready,false);assert.equal(restricted.canonicalName,null);assert.deepEqual(restricted.stats,[]);
assert.equal(merchantOfferPreview(null,builder).ready,false);
assert.equal(merchantOfferPreview(definition,null).ready,false);
const code=readFileSync(new URL("../scripts/h0d-container.js",import.meta.url),"utf8");
const start=code.indexOf("function requireMerchantDelivery("),end=code.indexOf("async function updateCards(",start);
assert.ok(start>=0&&end>start);
const game={h0dEquipmentBuilder:builder};
const api={getDefinition:k=>k===definition.key?definition:null};
const transfer=new Function("game","catalogueApi",code.slice(start,end)+";return transferOffer;")(game,()=>api);
const actor={async deleteEmbeddedDocuments(type,ids){assert.equal(type,"Item");deleted.push(...ids);}};
const delivery=await transfer(actor,offer,1,{merchant:true});
assert.equal(created.length,1);assert.equal(created[0].actor,actor);
await delivery.rollback();assert.deepEqual(deleted,["canonical-1"]);
blocked=true;await assert.rejects(transfer(actor,offer,1,{merchant:true}),/blocked/);assert.equal(created.length,1);
await assert.rejects(transfer(actor,{...offer,reference:"absent"},1,{merchant:true}),/absente/);
assert.match(code,/requireMerchantDelivery\(offer\);[\s\S]*?const paid=\[\]/);
assert.match(code,/quotedPerPurchase!==offer\.perPurchase/);
assert.match(code,/quotedPreview!==JSON\.stringify\(merchantOfferPreview/);
assert.match(code,/openMerchantShop\(\{message/);
console.log("OK : boutique, aperçu sûr, conditionnement exact, livraison directe et rollback.");
