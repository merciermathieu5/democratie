#!/usr/bin/env node
/* =========================================================================
   HARNAIS DEMOKRATIA — joue des parties complètes dans jsdom.
   Vérifie : décors par lieu, frise chronologique, options ostraka,
   réaction du personnage, récap d'acte aux intermèdes, bilans et fins.
   Lancer :  npm i jsdom  puis  node outils/harnais-demokratia.js
   ========================================================================= */
"use strict";
const path = require("path");
const { JSDOM, VirtualConsole } = require("jsdom");

let OK = 0, KO = 0;
function check(cond, msg){ if(cond){OK++;} else {KO++; console.error("  ✗ "+msg);} }

const IGNORABLE = /HTMLMediaElement|scrollTo|Not implemented|Could not load link|fonts\.googleapis/;

function charger(){
  const vc = new VirtualConsole();
  const erreurs = [];
  vc.on("jsdomError", e => { if(!IGNORABLE.test(String(e.message||e))) erreurs.push(String(e.message||e)); });
  vc.on("error", m => erreurs.push(String(m)));
  return JSDOM.fromFile(path.join(__dirname, "..", "index.html"), {
    runScripts: "dangerously", resources: "usable",
    pretendToBeVisual: true, virtualConsole: vc
  }).then(dom => new Promise(res => {
    dom.window.addEventListener("load", () => res({ dom, erreurs }));
  }));
}

function strategies(){
  return {
    premier : opts => opts[0],
    dernier : opts => opts[opts.length-1],
    sage : (opts, G, T) => { // équilibre : max somme des effets, trésor pondéré
      let best=opts[0], bs=-1e9;
      opts.forEach(o=>{
        const eff=(o.opt.effets||{});
        const s=(eff.romanisation||0)+(eff.stabilite||0)+(eff.faveur||0)+(eff.tresor||0)/10-(o.opt.cout||0)/10;
        if(s>bs){bs=s;best=o;}
      });
      return best;
    },
    prudent : opts => { // protège paix sociale + soutien
      let best=opts[0], bs=-1e9;
      opts.forEach(o=>{
        const eff=(o.opt.effets||{});
        const s=(eff.stabilite||0)*2+(eff.faveur||0)*2+(eff.romanisation||0);
        if(s>bs){bs=s;best=o;}
      });
      return best;
    }
  };
}

async function partie(niveau, nomStrat, strat){
  const { dom, erreurs } = await charger();
  const w = dom.window, d = w.document;
  const G = w.STRATEGE, T = w.__STRATEGE_TEST;
  G.delaiLecture = 0;                          // pas d'attente de lecture en test

  const $  = s => d.querySelector(s);
  const $$ = s => Array.from(d.querySelectorAll(s));
  const tick = () => new Promise(r => setTimeout(r, 0));

  // --- écran d'accueil : frise absente, cartes de niveau présentes
  const cartes = $$(".diff-carte");
  check(cartes.length===3, "3 cartes de difficulté attendues");
  const idxNiveau = (G.difficultes.ordre||[]).indexOf(niveau);
  cartes[idxNiveau>=0?idxNiveau:0].click(); await tick();

  // --- intro : décor par défaut (agora), bouton Commencer
  let caseBD = $(".case");
  check(!!caseBD && caseBD.style.backgroundImage.includes("decor-agora"),
        "intro : décor agora par défaut");
  $(".actions .btn-primaire").click(); await tick();

  // --- boucle de jeu
  let decisions=0, interludesVus=0, garde=0;
  const actesVus = new Set();
  while(garde++ < 400){
    // fin de partie ?
    if($(".bilan-bas")){ break; }

    // modale de conséquences ouverte ?
    const modale = $(".modal-fond .btn-primaire");
    if(modale){
      // réaction du personnage dans la case, derrière la modale
      const p = $(".case .perso");
      check(!!p && p.classList.contains("reagit") && /-(content|inquiet)\.svg/.test(p.src),
            "réaction du personnage après le choix (étape "+T.idx+")");
      modale.click(); await tick(); continue;
    }

    // intermède d'acte ?
    const inter = $(".interlude");
    if(inter){
      interludesVus++;
      const rec = inter.querySelector(".recap-acte");
      check(!!rec, "récap d'acte présent à l'intermède ("+interludesVus+")");
      if(rec){
        check(rec.querySelectorAll(".recap-chips .chip").length>=1, "récap : au moins une pastille");
        check(!!rec.querySelector(".recap-titre") &&
              rec.querySelector(".recap-titre").textContent.indexOf("Acte")===0,
              "récap : titre de l'acte écoulé");
      }
      const b = inter.querySelector(".btn-primaire");
      if(!b) break;
      b.click(); await tick(); continue;
    }

    // écran de décision
    const boutons = $$(".options .option");
    if(boutons.length){
      const i = T.idx, e = G.etapes[i];
      actesVus.add(e.acte);

      // décor attendu pour cette étape
      const attendu = "decor-"+(e.decor||"agora");
      caseBD = $(".case");
      check(caseBD.style.backgroundImage.includes(attendu),
            "décor "+attendu+" à l'étape "+e.id);

      // frise chronologique
      const fr = $(".progression.frise");
      check(!!fr, "frise présente à l'étape "+e.id);
      if(fr){
        const segs=fr.querySelectorAll(".frise-seg");
        check(segs.length===G.frise.length, "frise : "+G.frise.length+" segments");
        check(fr.querySelectorAll(".frise-seg.actuel").length===1, "frise : un seul acte actuel");
        check(fr.querySelectorAll(".fs-dots .dot").length===G.etapes.length,
              "frise : "+G.etapes.length+" points au total");
        check(fr.querySelectorAll(".fs-dots .dot.actuel").length===1, "frise : un seul point actuel");
        check(!!fr.querySelector(".frise-fin") && fr.querySelector(".frise-fin").textContent==="403",
              "frise : borne finale 403");
      }

      // choisir une option disponible selon la stratégie
      const dispo = boutons.map((b,k)=>({btn:b,opt:e.options[k]}))
                           .filter(o=>!o.btn.disabled);
      check(dispo.length>0, "au moins une option disponible à l'étape "+e.id);
      if(!dispo.length) break;
      strat(dispo, G, T).btn.click(); decisions++; await tick(); continue;
    }
    break; // écran inattendu
  }

  // --- fin de partie
  const finOK = !!$(".bilan-bas");
  check(finOK, "écran de fin atteint");
  const complet = decisions===G.etapes.length;
  check(erreurs.length===0, "aucune erreur d'exécution ("+erreurs.join(" | ")+")");
  console.log("  "+niveau+" · "+nomStrat+" : "+decisions+" décisions, "+
              interludesVus+" intermèdes, "+actesVus.size+" actes vus"+
              (complet?" → mandat complet":" → fin anticipée"));
  dom.window.close();
  return complet;
}

(async ()=>{
  const strats = strategies();
  let mandatsComplets = 0;
  for(const niveau of ["apprenti","stratege","pericles"]){
    console.log("Niveau "+niveau+" :");
    for(const [nom, fn] of Object.entries(strats)){
      if(await partie(niveau, nom, fn)) mandatsComplets++;
    }
  }
  check(mandatsComplets>0, "au moins un mandat complet (24 décisions) parmi les parties");
  console.log("\n"+OK+" vérifications réussies, "+KO+" échecs.");
  process.exit(KO?1:0);
})().catch(e=>{ console.error(e); process.exit(1); });
