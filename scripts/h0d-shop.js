// H0D Loot — public view of the exact catalogue definition used for delivery.
// Never serialize raw definitions, GM notes, sources, hidden fields or recipes.
const esc=value=>foundry.utils.escapeHTML(String(value??""));
const present=value=>value!==null&&value!==undefined&&String(value).trim()!=="";
const publicValue=value=>["string","number","boolean"].includes(typeof value)&&present(value)?String(value):null;
const categoryOf=def=>def?.kind==="object"&&def.props?.H0D_Objet_Type==="Munition"?"Munitions":
  ({weapon:"Armes",armor:"Armures",object:"Objets",resource:"Ressources"}[def?.kind]||"Autres");
const imageOf=def=>typeof def?.img==="string"&&def.img.trim()?def.img:"icons/svg/item-bag.svg";

export function merchantOfferPreview(def,builder){
  const unavailable={ready:false,category:categoryOf(def),img:imageOf(def),canonicalName:null,stats:[],texts:[]};
  if(!def||def.catalogue?.mj_seul===true||def.catalogue?.non_marchand===true)
    return {...unavailable,category:"Autres",img:"icons/svg/item-bag.svg"};
  const p=def.props??{},stats=[],texts=[];
  const stat=(label,key,suffix="")=>{
    const value=publicValue(p[key]);if(value!==null)stats.push({label,value:value+suffix});
  };
  const txt=(label,key)=>{
    const value=publicValue(p[key]);if(value!==null)texts.push({label,value});
  };
  const pair=(label,first,second,sep)=>{
    if(publicValue(p[first])!==null&&publicValue(p[second])!==null)
      stats.push({label,value:String(p[first])+sep+String(p[second])});
  };
  if(def.kind==="weapon"){
    stat("Type","H0D_Arme_Categorie");stat("Dégâts","H0D_Arme_Degats");stat("Type de dégâts","H0D_Arme_Type_Degats");
    pair("Critique","H0D_Arme_Critique_Seuil","H0D_Arme_Critique_Multiplicateur"," / ×");
    stat("Portée","H0D_Arme_Portee"," m");stat("Mains","H0D_Arme_Mains");stat("Charge","H0D_Arme_Encombrement");
    stat("Munitions","H0D_Arme_Type_Munition");stat("Élément","H0D_Arme_Element");
    txt("Effet","H0D_Arme_Effet_Special");
  }else if(def.kind==="armor"){
    stat("Type","H0D_Armure_Type");stat("Zone","H0D_Armure_Zone");stat("Bonus DEF","H0D_Armure_Bonus_Defense");
    stat("Charge","H0D_Armure_Encombrement");stat("Malus","H0D_Armure_Malus");
    txt("Description","H0D_Armure_Description");
  }else if(def.kind==="object"){
    stat("Type","H0D_Objet_Sous_Type");stat("Charge / unité","H0D_Objet_Charge_Unitaire");
    // A zero field for fractional-price ammunition can mean "not represented", not free.
    if(p.H0D_Objet_Type!=="Munition")stat("Valeur de troc","H0D_Objet_Valeur");
    stat("Utilisations max.","H0D_Objet_Utilisations_Max");
    if(p.H0D_Objet_Type==="Munition"){
      stat("Famille","H0D_Objet_Munition_Famille");stat("Bonus attaque","H0D_Objet_Munition_Bonus_Attaque");
      stat("Bonus dégâts fixe","H0D_Objet_Munition_Bonus_Degats");stat("Anti-blindage","H0D_Objet_Munition_Anti_Blindage");
      stat("Élément","H0D_Objet_Munition_Element");
      txt("Effet de munition","H0D_Objet_Munition_Effet_Court");
    }
    txt("Description","H0D_Objet_Description");txt("Effet","H0D_Objet_Effet");txt("Compatibilité","H0D_Objet_Compatibilite");
  }else if(def.kind==="resource"){
    stat("Type","H0D_Ressource_Type");stat("Qualité","H0D_Ressource_Qualite");
    stat("Charge / unité","H0D_Ressource_Charge_Unitaire");stat("Valeur de troc / unité","H0D_Ressource_Valeur_Unitaire");
    stat("Élément","H0D_Ressource_Element");txt("Usage","H0D_Ressource_Usage");
  }
  // Restrict trait display to public labels / values in the canonical table.
  const prefix={weapon:"H0D_Arme",armor:"H0D_Armure",object:"H0D_Objet",resource:"H0D_Ressource"}[def.kind];
  const table=p[prefix+"_Traits_Table"];
  const traits=[];
  if(table&&typeof table==="object"){
    for(const row of Object.values(table)){
      if(!row||typeof row!=="object"||row.$deleted===true)continue;
      const name=publicValue(row[prefix+"_Trait_Type"]);
      const custom=publicValue(row[prefix+"_Trait_Perso"]);
      const value=publicValue(row[prefix+"_Trait_Valeur"]);
      const label=custom||name;
      if(label&&label!=="aucun")traits.push(label+(value!==null&&value!=="0"?" ("+value+")":""));
    }
  }
  if(traits.length)texts.push({label:"Traits",value:traits.join(" · ")});
  let ready=false;
  try{ready=builder?.checkActorDelivery?.(def.key)?.ok===true;}catch(_error){/* Refuser si la validation échoue. */}
  return {ready,canonicalName:publicValue(def.name),category:categoryOf(def),img:imageOf(def),stats,texts};
}

export function renderOfferPreview(offer){
  const preview=offer.preview;
  if(!preview)return '<p class="h0d-shop-unavailable">Aperçu indisponible : rouvrir le marchand.</p>';
  const canonical=preview.canonicalName&&preview.canonicalName!==offer.name
    ?'<small class="h0d-shop-canonical">Article livré : '+esc(preview.canonicalName)+'</small>':"";
  const stats=(preview.stats||[]).map(s=>'<div><small>'+esc(s.label)+'</small><strong>'+esc(s.value)+'</strong></div>').join("");
  const texts=(preview.texts||[]).map(s=>'<p><strong>'+esc(s.label)+'</strong> — '+esc(s.value)+'</p>').join("");
  return canonical+'<div class="h0d-shop-stats">'+stats+'</div><div class="h0d-shop-text">'+texts+'</div>'+
    (preview.ready?"":'<p class="h0d-shop-unavailable">Référence non livrable pour le moment. Le MJ doit vérifier ses données.</p>');
}

export function shopOfferAvailable(card,offer,claimable){
  const validCurrency=card.paymentMode==="tokens-first"?offer.currency==="jetons":
    card.paymentMode==="resources-only"&&["jetons","ressources"].includes(offer.currency);
  return Boolean(claimable&&card.mode==="Marchand"&&card.valueBarterEnabled===true&&validCurrency&&
    Number.isSafeInteger(offer.quantity)&&offer.quantity>0&&Number.isSafeInteger(offer.perPurchase)&&offer.perPurchase>0&&
    Number.isSafeInteger(offer.price)&&offer.price>=0&&offer.preview?.ready===true);
}

export function renderShopOffers(card,{query="",category="",claimable=false}={}){
  const norm=s=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const q=norm(query).trim();
  const offers=card.offers.filter(o=>(!category||o.category===category)&&
    (!q||norm([o.name,o.preview?.canonicalName,o.category].join(" ")).includes(q)));
  return offers.map(o=>{
    const available=shopOfferAvailable(card,o,claimable);
    const stock=o.quantity>0?o.quantity+" lot(s) en stock":"Épuisé";
    const price=Number.isSafeInteger(o.price)?esc(o.price)+" "+esc(o.currency):"Prix à définir";
    const lot=Number.isSafeInteger(o.perPurchase)?o.perPurchase+" unité(s) / lot":"Lot à vérifier";
    return '<article class="h0d-shop-item"><header><img src="'+esc(o.img)+'" alt=""><div><small>'+esc(o.category)+'</small><h3>'+esc(o.name)+'</h3><span>'+esc(stock)+' · '+esc(lot)+'</span></div></header>'+
      '<div class="h0d-shop-price">'+price+'</div><details><summary>Examiner l’article</summary>'+renderOfferPreview(o)+'</details>'+
      '<button type="button" data-h0d-shop-buy="'+o.index+'" '+(available?"":"disabled")+'><i class="fa-solid fa-right-left"></i> '+(available?"Acheter / Troquer":o.quantity<=0?"Épuisé":"Indisponible")+'</button></article>';
  }).join("")||'<p>Aucune marchandise ne correspond à cette recherche.</p>';
}

/** Read the newest card from the ChatMessage; do not read private merchant flags on the player client. */
export async function openMerchantShop({message,getCard,trade,claimable}){
  let card=getCard(message);
  if(!card||card.mode!=="Marchand")return;
  const content=document.createElement("div"); // v14 requires attribute-free root
  content.innerHTML='<div class="h0d-shop-root"><header class="h0d-shop-header"><h2>'+esc(card.name)+'</h2><p>Consultez les marchandises avant de choisir un lot. Le prix et le paiement sont contrôlés par le MJ.</p></header>'+
    '<div class="h0d-shop-filters"><input type="search" data-h0d-shop-search placeholder="Rechercher un article…" aria-label="Rechercher un article"><select data-h0d-shop-category aria-label="Catégorie"><option value="">Toutes les catégories</option></select><button type="button" data-h0d-shop-refresh title="Actualiser le stock"><i class="fa-solid fa-rotate"></i> Actualiser</button></div>'+
    '<div class="h0d-shop-items" data-h0d-shop-items></div></div>';
  let hookId=null,root=null,busy=false;
  const refresh=()=>{
    if(!root)return;
    const latest=getCard(message);
    if(!latest||latest.mode!=="Marchand"){root.querySelector("[data-h0d-shop-items]").textContent="Marchand indisponible.";return;}
    card=latest;
    const select=root.querySelector("[data-h0d-shop-category]"),selected=select.value;
    const cats=[...new Set(card.offers.map(o=>o.category))].sort();
    select.innerHTML='<option value="">Toutes les catégories</option>'+cats.map(cat=>'<option value="'+esc(cat)+'">'+esc(cat)+'</option>').join("");
    select.value=cats.includes(selected)?selected:"";
    root.querySelector("[data-h0d-shop-items]").innerHTML=renderShopOffers(card,{
      query:root.querySelector("[data-h0d-shop-search]").value,category:select.value,claimable:claimable()&&!busy
    });
  };
  try{
    await foundry.applications.api.DialogV2.wait({
      window:{title:"H0D — Boutique",resizable:true},position:{width:850},content,rejectClose:false,
      render:(_event,dialog)=>{
        root=dialog.element?.querySelector(".h0d-shop-root");
        if(!root)return;
        root.querySelector("[data-h0d-shop-search]").addEventListener("input",refresh);
        root.querySelector("[data-h0d-shop-category]").addEventListener("change",refresh);
        root.addEventListener("click",async event=>{
          if(event.target.closest("[data-h0d-shop-refresh]")){refresh();return;}
          const buy=event.target.closest("[data-h0d-shop-buy]");
          if(!buy||busy)return;
          event.preventDefault();
          // The displayed quote is retained; the GM rechecks it against the current stock.
          const index=Number(buy.dataset.h0dShopBuy);
          const offer=card.offers.find(o=>o.index===index);
          if(!offer||!shopOfferAvailable(card,offer,claimable())){refresh();return;}
          const quotedCard=card;
          busy=true;refresh();
          try{await trade(quotedCard,index);}
          catch(error){ui.notifications?.warn("H0D : "+String(error?.message||error));}
          finally{busy=false;refresh();}
        });
        if(hookId!==null)Hooks.off("updateChatMessage",hookId);
        hookId=Hooks.on("updateChatMessage",updated=>{if(updated.id===message.id)refresh();});
        refresh();
      },
      buttons:[{action:"close",label:"Fermer",default:true}]
    });
  }finally{if(hookId!==null)Hooks.off("updateChatMessage",hookId);}
}
