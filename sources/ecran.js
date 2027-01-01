const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)], CLE = 'demokratia-v2', calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const I = {
  d: '<path d="M4 13 16 5l12 8v3H4zM7 18h3v8H7zm7.500 0h3v8h-3zM22 18h3v8h-3zM4 27h24v3H4z"/>', p: '<path d="M26 5C14 5 6 12 6 22c0 2 .4 3.600 1 5l2-5c5 0 12-2 15-8-3 3-8 5-13 6 3-6 8-10 15-11z"/>', t: '<path fill-rule="evenodd" d="M16 3a13 13 0 1 1 0 26 13 13 0 0 1 0-26zm0 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 3a5 5 0 0 1 4.500 7.200L16 23l-4.500-5.800A5 5 0 0 1 16 10zm-2 4a1.300 1.300 0 1 0 0 2.600A1.300 1.300 0 0 0 14 14zm4 0a1.300 1.300 0 1 0 0 2.600A1.300 1.300 0 0 0 18 14z"/>' };
const ic = k => `<svg class="ic" viewBox="0 0 32 32" aria-hidden="true">${I[k]}</svg>`, NOMJ = { d: 'Démocratie', p: 'Paix sociale', t: 'Trésor' };
let S = null, E = {}, jeton = 0, debutActe = null;
const M = () => MOMENTS[S.i], dort = ms => new Promise(r => setTimeout(r, calme ? Math.min(ms, 60) : ms));
const esc = t => t.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (\d{3})/g, '$1\u00a0$2');
function sauve() { try { localStorage.setItem(CLE, JSON.stringify({ S, debutActe })); } catch (e) {} }
function lit() { try { const x = JSON.parse(localStorage.getItem(CLE)); return x && x.S && x.S.v === 1 ? x : null; } catch (e) { return null; } }
function efface() { try { localStorage.removeItem(CLE); } catch (e) {} }

/* ---- cadre ---- */
function tete() {
  const h = $('#tete'); if (!S) { h.hidden = true; return; } h.hidden = false; const m = M() || MOMENTS[25];
  const de = MOMENTS.filter(x => x.acte === m.acte);
  h.innerHTML = `<div class="ou"><b>${m.an} av. J.-C.</b><span class="frise" aria-label="Moment ${de.indexOf(m) + 1} sur ${de.length}, acte ${m.acte} sur 5">${de.map((x, i) => `<i class="${i < de.indexOf(m) ? 'pa' : x === m ? 'ici' : ''}"></i>`).join('')}</span></div>
  <ul class="jauges">${['d', 'p', 't'].map(k => `<li class="j-${k} ${k === 'p' && S.p < 25 ? 'alerte' : ''}" title="${NOMJ[k]}">${ic(k)}<span class="nj">${NOMJ[k]}</span><b id="v-${k}">${S[k]}</b>${k === 't' ? '' : `<span class="barre"><i id="b-${k}" style="width:${S[k]}%"></i></span>`}</li>`).join('')}</ul>
  <div class="outils"><button data-a="son" aria-pressed="${Son.on}">Son : ${Son.on ? 'oui' : 'non'}</button><button data-a="menu">Menu</button></div>`;
}
function fond(k) { const f = $('#fond'); if (f.dataset.k === k) return; f.dataset.k = k; const n = document.createElement('div'); n.className = 'im'; n.style.backgroundImage = `url(${IMG[k]})`; f.append(n); setTimeout(() => { while (f.children.length > 1) f.firstChild.remove(); }, calme ? 0 : 700); }
function pose(h, cl = '') { const z = $('#jeu'); z.className = cl; z.innerHTML = esc(h); document.body.className = 'e-' + (cl.split(' ')[0] || 'x'); const t = z.querySelector('h1, h2'); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } z.scrollTop = 0; const b = z.querySelector('.bas'); if (b) b.scrollTop = 0; }
const bt = (a, t, c = '') => `<button class="bt ${c}" data-a="${a}">${t}</button>`;
function etiquette(e) { return ['d', 'p', 't'].filter(k => e[k]).map(k => `<li class="${e[k] > 0 ? 'plus' : 'moins'}">${ic(k)}${NOMJ[k]} <b>${e[k] > 0 ? '+' : '−'}${Math.abs(e[k])}</b></li>`).join(''); }

/* ---- accueil ---- */
function accueil() {
  jeton++; S = null; E = {}; tete(); fond('foltz'); const sv = lit();
  pose(`<div class="acc"><h1>Demokratia</h1><p class="ac">Prends la parole devant Athènes. Convaincs la foule, et regarde le peuple décider.</p>
  <div class="act">${sv ? bt('reprendre', 'Reprendre ma partie', 'or') : ''}${bt('nouveau', 'Nouvelle partie', sv ? '' : 'or')}${bt('actes', 'Choisir un acte')}${bt('regles', 'Comment jouer')}</div>
  <footer><img src="${IMG.logo}" alt="Centre de services scolaire de Kamouraska–Rivière-du-Loup"><p><b>Mathieu Mercier</b><br>Conception</p><a href="mailto:mmercier@csskamloup.gouv.qc.ca">Me joindre</a><button class="lien" data-a="sources">Sources</button></footer></div>`, 'accueil');
}
function niveaux(acte) { E.acte = acte || 1; fond('foltz'); pose(`<div class="bas seul"><h2>Comment la foule t'écoute-t-elle ?</h2><div class="cartes trois">${NIV.map((n, i) => `<button class="carte" data-a="niv" data-v="${i}"><b>${n.nom}</b><span>${n.d}</span></button>`).join('')}</div>${bt('accueil', 'Retour', 'pale')}</div>`, 'menu'); }
function choixActe() { pose(`<div class="bas seul"><h2>Par quel acte commencer ?</h2><p>Si tu sautes un acte, les choix des actes précédents suivent la vraie histoire.</p><div class="cartes cinq">${ACTES.map(a => `<button class="carte" data-a="acte" data-v="${a.n}"><b>${a.n}. ${a.nom}</b><span>${a.an}</span></button>`).join('')}</div>${bt('accueil', 'Retour', 'pale')}</div>`, 'menu'); }
/* Point de départ vraisemblable pour qui commence au milieu : les choix de la vraie histoire. */
function depart(niv, acte) {
  S = nouvelle(Date.now() & 0xffffffff, niv); S.i = MOMENTS.findIndex(m => m.acte === acte); S.saut = acte;
  if (acte > 1) { Object.assign(S, { d: 36, p: 58 }); Object.assign(S.f, { dettes: 'effacees', garde: 1, tribus: 1 }); S.c.pay = 1; S.c.fam = -1; }
  if (acte > 2) { Object.assign(S, { d: 50, p: 60, t: 26 }); Object.assign(S.f, { flotte: 1, exil: 'Aristide', delos: 'temple', col: 1 }); S.c.ram = 1; }
  if (acte > 3) { Object.assign(S, { d: 66, p: 60, t: 14 }); Object.assign(S.f, { ephialte: 1, juges: 1, sort: 1, parthenon: 1, murs: 1, allies: 1, col: 3 }); S.c.art = 1; }
  if (acte > 4) { Object.assign(S, { d: 62, p: 46, t: 4 }); Object.assign(S.f, { samos: 'siege', abri: 1, mytilene: 1, sicile: 1 }); }
  debutActe = JSON.stringify(S); sauve(); introActe();
}
function introActe() { const a = ACTES[M().acte - 1]; debutActe = JSON.stringify(S); sauve(); tete(); fond(a.bg); pose(`<div class="bas acte"><p class="num">Acte ${a.n} sur 5 <span>${a.an} av. J.-C.</span></p><h2>${a.nom}</h2><p>${a.t}</p><p class="toi">${a.toi}</p>${bt('moment', 'Commencer l\'acte', 'or')}</div>`, 'intro'); }

/* ---- un moment ---- */
function moment() {
  jeton++; E = {}; sauve(); tete(); const m = M(), V = VOTES[m.id];
  fond(m.avant || (m.bg === 'foltz0' && S.f.parthenon ? 'foltz' : m.bg === 'klenze' && !S.f.parthenon ? 'klenze0' : m.bg === 'foltz' && !S.f.parthenon ? 'foltz0' : m.bg));
  const rp = m.rappel ? m.rappel(S) : '', intro = V ? V.intro : typeof m.intro === 'function' ? m.intro(S) : m.intro;
  pose(`${rp ? `<div class="tesson"><b>Tu avais décidé</b>${rp}</div>` : ''}<div class="bas situation"><h2>${m.titre}</h2><p>${intro}</p>${bt('jouer', V ? 'Aller à l\'assemblée' : 'Continuer', 'or')}</div>`, 'intro');
}
const JEUX = { vote: vCamp, choix: cJoue, tribus: tJoue, trier: trJoue, porte: pJoue, bataille: bJoue, tessons: osJoue, tirage: tiJoue, budget: buJoue, tribunal: juJoue };
function jouer() { Son.clic(); const m = M(); if (m.avant) fond(S.f.parthenon ? 'foltz' : 'foltz0'); JEUX[m.type](); }
async function resultat(r) {
  const j = ++jeton, m = M(), av = { d: S.d, p: S.p, t: S.t }, ch = applique(S, r), V = VOTES[m.id], n = S.liens.length; E.r = r;
  S.journal.push([m.id, r.t]); const crise = S.p <= 0; sauveApres();
  const bon = (ch.d || 0) + (ch.p || 0) >= 0; bon ? Son.gagne() : Son.perd();
  pose(`${r.lien ? `<div class="tesson"><b>La cité se souvient</b>${r.lien[0]}.</div>` : ''}<div class="bas effet"><div class="gauche"><h2>${r.titre || (V ? (r.oui ? 'L\'assemblée dit oui' : 'L\'assemblée dit non') : 'Ce qui arrive')}</h2><p>${r.t}</p>${r.note ? `<p class="note">${r.note}</p>` : ''}${r.dette ? '<p class="note">Le trésor est vide. Des gens ne sont plus payés.</p>' : ''}<ul class="eff">${etiquette(ch) || '<li>Rien ne change pour la cité</li>'}</ul></div><div class="fait"><h3>Dans les faits</h3><p>${V ? V.fait : m.fait}</p></div>${bt(crise ? 'crise' : 'suite', crise ? 'Voir la cité' : 'Continuer', 'or')}</div>`, 'res');
  await dort(350); if (j !== jeton) return;
  for (const k of ['d', 'p', 't']) if (ch[k]) { const a = $('#v-' + k), b = $('#b-' + k), li = a.closest('li'); li.classList.add(ch[k] > 0 ? 'monte' : 'baisse'); if (b) b.style.width = S[k] + '%'; const pas = 14; for (let i = 1; i <= pas; i++) { if (j !== jeton) return; a.textContent = Math.round(av[k] + (S[k] - av[k]) * i / pas); await dort(28); } setTimeout(() => li.classList.remove('monte', 'baisse'), 900); }
}
function sauveApres() { const i = S.i; S.i++; S.apres = 1; try { localStorage.setItem(CLE, JSON.stringify({ S, debutActe })); } catch (e) {} S.i = i; }
function suite() { const a = M().acte; S.i++; delete S.apres; if (S.i >= MOMENTS.length) return bilan(); M().acte !== a ? introActe() : moment(); }
function crise() { fond('peste'); pose(`<div class="bas seul"><h2>La cité se déchire</h2><p>Les Athéniens ne se parlent plus : ils se battent. Les Grecs appelaient cela la stasis, la guerre civile. C'est ce que craignait le plus une cité.</p><div class="act">${bt('refaire', 'Reprendre l\'acte ' + M().acte, 'or')}${bt('tenir', 'Continuer, avec une cité blessée')}</div></div>`, 'menu'); }

/* ---- l'assemblée ---- */
function vCamp() {
  const V = VOTES[M().id], ks = Object.keys(V.camps); if (ks.length === 1) return vOuvre(ks[0]);
  E.ordre = melange(S, ks); foule(null);
  pose(`<div class="haut"><h2>${V.q}</h2></div><div class="bas"><p class="cons">Quel camp défends-tu à la tribune ?</p><div class="cartes deux">${E.ordre.map(k => `<button class="carte" data-a="camp" data-v="${k}"><b>${V.camps[k].nom}</b></button>`).join('')}</div></div>`, 'vote'); foule(null);
}
function vOuvre(camp) { const m = M(); E = { camp, dits: [], ecoute: [], ordre: melange(S, [0, 1, 2, 3]) }; const V = VOTES[m.id];
  pose(`<div class="haut"><h2>${V.q}</h2><p class="cons" id="cons" aria-live="polite"></p><div class="compte"><span>Mains levées avec toi</span><b id="tot">0</b><div class="jmain"><i id="part"></i><u id="seuil"></u></div><em id="faut"></em></div></div><div id="foule" aria-hidden="true"></div><div class="groupes">${GR.map(g => `<button data-a="ecoute" data-v="${g}" class="gr g-${g}"><span>${GN[g]}</span> <b id="n-${g}"></b></button>`).join('')}</div><div id="bulle" aria-live="polite"></div><div class="bas args" id="args"></div>`, 'vote');
  const sv = souvenir(S, m.id, camp); foule(mains(S, m.id, camp, [])); vPanneau(); if (sv.length) bulle(sv[0][0], sv[0][2], 'Le passé compte');
}
function foule(x) {
  const z = $('#foule') || (() => { const d = document.createElement('div'); d.id = 'foule'; $('#jeu').prepend(d); return d; })(), m = M(), pres = (VOTES[m.id].present || {}), L = { pay: [0, 35, [5, 5, 4]], ram: [35, 30, [4, 4, 4]], art: [65, 20, [3, 3, 2]], fam: [85, 15, [2, 2, 2]] };
  if (!z.firstChild) { let h = ''; for (let r = 0; r < 3; r++) for (const g of GR) { const [x0, la, rg] = L[g], av = rg.slice(0, r).reduce((a, b) => a + b, 0), nb = rg[r]; for (let i = 0; i < nb; i++) { const id = av + i, rang = (id * 5 + 2) % GM[g], v = (id + r) % 2, hh = [62, 72, 83][r] + (id * 7 % 7) - 3; if (pres[g] && rang >= pres[g]) continue; h += `<div class="ci" data-g="${g}" data-r="${rang}" style="left:${(x0 + (i + .5 + (r % 2 ? .16 : -.1)) * la / nb + (id * 11 % 5 - 2) * .25).toFixed(2)}%;height:${hh}%;bottom:${[16, 2, -16][r]}%"><img class="b0" src="${IMG[g + '0' + v]}" alt=""><img class="b1" src="${IMG[g + '1' + v]}" alt=""></div>`; } } z.innerHTML = h; }
  if (!x) return;
  $$('#foule .ci').forEach(c => { const l = +c.dataset.r < x.o[c.dataset.g]; if (l !== c.classList.contains('leve')) { c.style.transitionDelay = (Math.random() * .35).toFixed(2) + 's'; c.classList.toggle('leve', l); } });
  for (const g of GR) { const e = $('#n-' + g); if (e) { const mx = pres[g] || GM[g]; e.textContent = x.o[g] + '/' + mx; e.parentNode.setAttribute('aria-label', `Écouter : ${GN[g]}, ${x.o[g]} mains sur ${mx}`); } }
  $('#tot').textContent = x.tot; $('#part').style.width = x.tot / x.max * 100 + '%'; $('#seuil').style.left = x.seuil / x.max * 100 + '%'; $('#faut').textContent = `Il en faut ${x.seuil} sur ${x.max}`; $('.compte').classList.toggle('ok', x.tot >= x.seuil);
}
function bulle(g, t, qui) { const b = $('#bulle'); b.className = 'on ' + (g ? 'g-' + g : 'adv'); b.innerHTML = esc(`<b>${qui || GN[g]}</b> ${t}`); }
function vPanneau() {
  const V = VOTES[M().id], C = V.camps[E.camp], n = E.dits.length;
  $('#cons').textContent = esc(n ? 'On te répond ! Choisis ton dernier argument.' : `Ton camp : ${C.nom.toLowerCase()}. Écoute deux groupes, puis choisis un argument.`);
  $$('.gr').forEach(b => { b.disabled = n > 0 || (E.ecoute.length >= 2 && !E.ecoute.includes(b.dataset.v)); b.classList.toggle('vu', E.ecoute.includes(b.dataset.v)); });
  $('#args').innerHTML = esc(E.ordre.map(i => { const a = C.args[i], d = E.dits.includes(i); return `<button class="arg" data-a="dire" data-v="${i}" ${d ? 'disabled' : ''}><span>${a.t}</span><small>${d ? 'Tu l\'as dit' : a.ton}</small></button>`; }).join(''));
}
function ecoute(g) { const V = VOTES[M().id]; if (!E.ecoute.includes(g)) { if (E.ecoute.length >= 2 || E.dits.length) return; E.ecoute.push(g); } Son.clic(); bulle(g, '« ' + V.voix[g] + ' »'); vPanneau(); }
async function dire(i) {
  if (E.occ || E.dits.includes(i)) return; E.occ = 1; const j = jeton, m = M(), V = VOTES[m.id], C = V.camps[E.camp], a = C.args[i], avant = E.dits.slice();
  $$('#args button, .gr').forEach(b => b.disabled = true); bulle(null, '« ' + a.t + ' »', 'Toi'); Son.foule(.8); E.dits.push(i);
  // d'abord l'effet de ta phrase, puis la réponse de l'adversaire
  const sans = { ...mains(S, m.id, E.camp, avant) }, o = {}; let tot = 0; for (const g of GR) { const mx = (V.present && V.present[g]) || GM[g]; o[g] = borne(sans.o[g] + (a.e[g] || 0), 0, mx); tot += o[g]; }
  if (!avant.length) { foule({ ...sans, o, tot }); await dort(1700); if (j !== jeton) return; bulle(null, '« ' + C.riposte.t + ' »', C.riposte.qui); $('#bulle').classList.add('contre'); Son.foule(1); foule(mains(S, m.id, E.camp, E.dits)); await dort(1100); if (j !== jeton) return; if (a.piege) $('#cons').textContent = esc(a.piege); vPanneau(); if (a.piege) $('#cons').textContent = esc(a.piege); E.occ = 0; return; }
  foule(mains(S, m.id, E.camp, E.dits)); if (a.repond) { await dort(900); if (j !== jeton) return; bulle(null, 'Tu as répondu à l\'attaque. Elle ne compte plus.', 'Bien répondu'); } else if (a.piege) { await dort(900); if (j !== jeton) return; bulle(null, a.piege, 'Aïe'); }
  await dort(1500); if (j !== jeton) return; const r = finVote(S, m.id, E.camp, E.dits), x = mains(S, m.id, E.camp, E.dits);
  $('#cons').textContent = 'Le vote est terminé.'; $('#args').innerHTML = esc(`<div class="verdict ${r.gagne ? 'oui' : ''}"><b>${r.gagne ? 'Tu as convaincu l\'assemblée' : x.seuil - x.tot === 1 ? 'Il te manquait une seule main' : `Il te manquait ${x.seuil - x.tot} mains`}</b>${bt('effetvote', 'Voir ce qui arrive', 'or')}</div>`); E.rv = r; r.gagne ? Son.gagne() : Son.perd(); $('#args button').focus({ preventScroll: true });
}

/* ---- choisir ---- */
function cJoue() {
  const m = M(); E.ordre = melange(S, m.options.map((_, i) => i));
  pose(`<div class="voix">${m.voix.map(([f, q, t]) => `<figure><img src="${IMG['f-' + f]}" alt=""><figcaption><b>${q}</b>« ${t} »</figcaption></figure>`).join('')}</div><div class="bas"><div class="cartes ${m.options.length > 2 ? 'trois' : 'deux'}">${E.ordre.map(i => `<button class="carte" data-a="option" data-v="${i}"><b>${m.options[i].l}</b></button>`).join('')}</div></div>`, 'choix');
}
async function option(i) { const m = M(), r = m.options[i].r(S); if (m.navale && r.bat != null) { const j = ++jeton; await combat('tri', 'phe', [4, 4, 4], [5, 5, 5], [0, 1, 2].map(k => k < r.bat), j); if (j !== jeton) return; E.rv = r; $('#jeu .bas').innerHTML = bt('effetvote', 'Voir ce qui arrive', 'or'); return; } resultat(r); }

/* ---- batailles ---- */
function champ(a, b, na, nb) { const li = (k, n, c) => Array.from({ length: n }, (_, i) => `<img src="${IMG['t-' + k]}" alt="" class="${c}" style="--i:${i}">`).join(''); return `<div class="champ ${a}">${[0, 1, 2].map(l => `<div class="ligne" data-l="${l}"><div class="nous">${li(a, na[l], 's')}</div><div class="eux">${li(b, nb[l], 's')}</div></div>`).join('')}</div>`; }
function bJoue() { if (!E.l) E.l = [3, 4, 3]; const m = M(), n = E.l.reduce((a, b) => a + b, 0);
  pose(`${champ('hop', 'per', E.l, m.ennemi)}<div class="bas bata"><p class="cons">${n < 10 ? `Il te reste ${10 - n} rang${10 - n > 1 ? 's' : ''} à placer.` : 'Tes dix rangs sont placés.'} Il faut au moins un rang par ligne.</p><div class="lignes">${['Aile gauche', 'Centre', 'Aile droite'].map((t, i) => `<div class="regle"><b>${t}</b><button data-a="moins" data-v="${i}" aria-label="Enlever un rang, ${t}" ${E.l[i] < 2 ? 'disabled' : ''}>−</button><output>${E.l[i]}</output><button data-a="plus" data-v="${i}" aria-label="Ajouter un rang, ${t}" ${n > 9 || E.l[i] > 7 ? 'disabled' : ''}>+</button><small>contre ${m.ennemi[i]}</small></div>`).join('')}</div>${`<button class="bt or" data-a="charge" ${n < 10 ? 'disabled' : ''}>Charger !</button>`}</div>`, 'guerre'); }
async function combat(a, b, na, nb, g, j) {
  pose(`${champ(a, b, na, nb)}<div class="bas bata"><p class="cons">${a === 'tri' ? 'Les navires avancent…' : 'Les hoplites courent vers les Perses…'}</p></div>`, 'guerre'); const c = $('.champ'); await dort(400); if (j !== jeton) return; c.classList.add('charge'); Son.pas(); await dort(1300); if (j !== jeton) return;
  c.classList.add('choc'); for (let k = 0; k < 4; k++) { Son.choc(); $$('.ligne').forEach(l => { const p = document.createElement('i'); p.className = 'eclat'; p.style.top = 20 + Math.random() * 50 + '%'; p.style.left = 46 + Math.random() * 8 + '%'; l.append(p); }); await dort(330); if (j !== jeton) return; }
  c.classList.remove('choc'); $$('.ligne').forEach((l, i) => l.classList.add(g[i] ? 'gagne' : 'perdu')); Son.foule(1); await dort(1700);
}
async function charge() { const j = ++jeton, m = M(), r = finMarathon(E.l, m.ennemi); await combat('hop', 'per', E.l, m.ennemi, r.lignes, j); if (j !== jeton) return; if (E.l[1] < 5 && r.lignes[0] && r.lignes[2] && !r.lignes[1]) $('.champ').classList.add('encercle'); await dort(900); if (j !== jeton) return; E.rv = r; $('#jeu .bas').innerHTML = bt('effetvote', 'Voir ce qui arrive', 'or'); }

/* ---- Clisthène ---- */
const REG = ['Ville', 'Côte', 'Intérieur'];
function tJoue() { const m = M(); if (!E.tr) { E.tr = [[], [], [], []]; E.ordre = melange(S, m.villages.map((_, i) => i)); E.sel = null; }
  const pl = E.tr.flat(), reste = E.ordre.filter(i => !pl.includes(i)), jet = (i, o) => `<button class="vil r${m.villages[i][1]} ${E.sel === i ? 'sel' : ''}" data-a="${o ? 'retire' : 'prend'}" data-v="${i}"><b>${m.villages[i][0]}</b><small>${REG[m.villages[i][1]]}</small></button>`;
  pose(`<div class="bas plein"><h2>${m.consigne}</h2><div class="reserve">${reste.map(i => jet(i)).join('') || bt('tribusfin', 'Former ces tribus', 'or')}</div><div class="tribus">${E.tr.map((t, k) => { const r = t.map(i => m.villages[i][1]), ok = t.length === 3 && new Set(r).size === 3; return `<div class="tribu ${ok ? 'ok' : ''}"><div class="tt"><b>Tribu ${k + 1}</b><span>${ok ? 'Bien mélangée' : t.length + ' sur 3'}</span></div>${t.map(i => jet(i, 1)).join('')}${t.length < 3 ? `<button class="vide" data-a="met" data-v="${k}" ${E.sel == null ? 'disabled' : ''}>${E.sel == null ? 'Choisis un village' : 'Mettre ' + m.villages[E.sel][0] + ' ici'}</button>` : ''}</div>`; }).join('')}</div></div>`, 'tri'); }

/* ---- trier ---- */
function trJoue() { const m = M(); if (!E.ord) { E.ord = melange(S, m.items.map((_, i) => i)); E.k = 0; E.bons = 0; E.rep = null; } const it = m.items[E.ord[E.k]], f = E.rep != null;
  pose(`<div class="bas plein ${m.figures ? 'fig' : ''}"><p class="num">${E.k + 1} sur ${m.items.length}</p>${m.figures ? `<img class="med" src="${IMG['f-' + it[3]]}" alt="">` : ''}<h2 class="dit">${it[0]}</h2><div class="cartes quatre">${m.cases.map((c, i) => `<button class="carte ${f ? (i === it[1] ? 'bon' : i === E.rep ? 'faux' : 'eteint') : ''}" data-a="case" data-v="${i}" ${f ? 'disabled' : ''}><b>${c[0]}</b>${c[1] ? `<span>${c[1]}</span>` : ''}</button>`).join('')}</div><div class="retro" aria-live="polite">${f ? `<p><b>${E.rep === it[1] ? 'Exact.' : 'Pas ici.'}</b> ${it[2]}</p>${bt('trisuite', E.k < m.items.length - 1 ? 'Suivant' : 'Terminer', 'or')}` : ''}</div></div>`, 'tri'); }

/* ---- la porte ---- */
function pJoue() { const m = M(); if (!E.ord) { E.ord = melange(S, m.gens.map((_, i) => i)); E.k = 0; E.bons = 0; E.rep = null; } const g = m.gens[E.ord[E.k]], f = E.rep != null, ok = f && !!g[3] === E.rep;
  pose(`<div class="porte"><img class="med" src="${IMG['f-' + g[0]]}" alt=""><div class="qui"><h2>${g[1]}</h2><p>${g[2]}</p></div><div class="regles"><b>Pour voter, il faut être</b><ul><li>un homme</li><li>libre, et non esclave</li><li>âgé de 18 ans ou plus</li><li class="cle">${m.parents === 1 ? 'né d\'un père athénien' : 'né d\'un père et d\'une mère athéniens, si on est inscrit après 451'}</li></ul></div></div><div class="bas"><p class="num">${E.k + 1} sur ${m.gens.length}</p>${f ? `<p class="retro" aria-live="polite"><b>${ok ? 'Bien jugé.' : 'Erreur à la porte.'}</b> ${g[3] ? 'Cette personne peut entrer.' : 'Cette personne ne peut pas entrer.'} ${g[4]}</p>${bt('portesuite', E.k < m.gens.length - 1 ? 'Personne suivante' : 'Fermer la porte', 'or')}` : `<div class="act">${bt('entre', 'Laisser entrer', 'or gros')}${bt('refuse', 'Refuser', 'gros')}</div>`}</div>`, 'garde'); }

/* ---- ostracisme ---- */
function osJoue() { const c = E.c, x = c == null ? { v: [2000, 1000, 1500 + S.colere * 500], tot: 4500 + S.colere * 500 } : E.os;
  pose(`<div class="ostra"><div class="tas">${['Aristide', 'Thémistocle', 'Toi'].map((n, i) => `<div><b>${x.v[i]}</b><div class="pile">${'<i></i>'.repeat(Math.round(x.v[i] / 250))}</div><span>${n}</span></div>`).join('')}</div><div class="tt"><span>Tessons déposés</span><b>${x.tot}</b><span>sur 6000 requis</span></div></div><div class="bas">${c == null ? `<p class="cons">Tes 1500 partisans feront comme toi.${S.colere ? ' Ta colère t\'a fait des ennemis : ton nom circule davantage.' : ' Attention, ton nom circule aussi.'}</p><div class="cartes trois"><button class="carte" data-a="grave" data-v="0"><b>Aristide</b><span>Honnête et prudent. Il ne veut pas d'une grande flotte.</span></button><button class="carte" data-a="grave" data-v="1"><b>Thémistocle</b><span>Rusé et ambitieux. Il ne parle que de navires.</span></button><button class="carte" data-a="grave" data-v="2"><b>Je ne vote pas</b><span>Sans 6000 votes, personne ne part.</span></button></div>` : bt('effetvote', 'Compter les tessons', 'or')}</div>`, 'tess'); }

/* ---- tirage au sort ---- */
const VOL = 'Agathon Bion Callias Damon Euclès Glaucon Hippias Ion Lycon Ménon Nicon Philon Simon Timon Xénon Zénon Dion Phédon Cléon Straton'.split(' '), RICHES = [2, 5, 6, 10, 18];
function tiJoue() { const p = E.pris || [], r = p.filter(i => RICHES.includes(i)).length;
  pose(`<div class="bas plein"><h2>${E.mode ? (E.mode === 'sort' ? `Le sort donne ${r} place${r > 1 ? 's' : ''} sur 8 aux grandes familles` : 'L\'élection donne 5 places sur 8 aux grandes familles') : 'Huit places, vingt volontaires'}</h2><div class="volont">${VOL.map((n, i) => `<div class="${p.includes(i) ? 'pris' : ''} ${RICHES.includes(i) ? 'riche' : ''}" style="--i:${p.indexOf(i)}"><b>${n}</b><small>${RICHES.includes(i) ? 'Grande famille' : 'Citoyen modeste'}</small></div>`).join('')}</div>${!E.mode ? `<div class="act">${bt('sort', 'Tirer au sort, avec des fèves', 'or')}${bt('vote8', 'Élire à main levée', 'or')}</div><p class="petit">La pierre à fentes que tu vois servait à tirer au sort au siècle suivant.</p>` : `<p class="cons">Il faut aussi choisir le stratège de ta tribu. Il commandera des soldats.</p><div class="act">${bt('str-sort', 'Le tirer au sort')}${bt('str-vote', 'L\'élire')}</div>`}</div>`, 'tri'); }

/* ---- chantiers ---- */
function buJoue() { const m = M(); if (!E.l) { E.l = []; E.al = false; } const cout = E.l.reduce((t, k) => t + m.projets.find(p => p[0] === k)[3], 0), dispo = S.t + (E.al ? 15 : 0), reste = dispo - cout; E.reste = reste;
  pose(`<div class="bas plein"><div class="bourse"><h2>Il te reste ${reste} talents</h2><label><input type="checkbox" data-a="allies" ${E.al ? 'checked' : ''}> <span>Prendre 15 talents dans l'argent des alliés</span></label></div><div class="cartes quatre">${m.projets.map(([k, n, d, c]) => { const on = E.l.includes(k); return `<button class="carte ${on ? 'choisi' : ''}" data-a="projet" data-v="${k}" aria-pressed="${on}" ${!on && c > reste ? 'disabled' : ''}><b>${n}</b><span>${d}</span><em>${c} talents</em></button>`; }).join('')}</div><button class="bt or" data-a="batir" ${reste < 0 ? 'disabled' : ''}>${E.l.length ? 'Lancer ces chantiers' : 'Ne rien bâtir'}</button></div>`, 'tri'); }

/* ---- tribunal ---- */
function juJoue() { const m = M(); if (!E.d) { E.d = []; E.ordre = melange(S, m.args.map((_, i) => i)); } const x = finTribunal(S, E.d), eau = 12 - 4 * E.d.length, fin = eau <= 0 || x.gagne, der = E.d[E.d.length - 1];
  pose(`<div class="bas plein juge"><div class="eau" role="img" aria-label="${eau} mesures d'eau"><i style="height:${eau / 12 * 100}%"></i></div><div class="cotej"><h2>${fin ? (x.gagne ? 'Acquitté !' : 'Condamné') : 'Que dis-tu aux juges ?'}</h2><p class="cons" aria-live="polite">${der != null ? m.args[der][2] : S.f.juges ? 'Grâce au salaire des juges, des citoyens pauvres t\'écoutent aujourd\'hui.' : 'Sans salaire, peu de pauvres sont venus juger aujourd\'hui.'}</p><div class="plaid">${E.ordre.map(i => `<button class="arg" data-a="plaide" data-v="${i}" ${E.d.includes(i) || fin ? 'disabled' : ''}><span>${m.args[i][0]}</span><small>${E.d.includes(i) ? 'Dit' : '4 mesures d\'eau'}</small></button>`).join('')}</div><div class="jmain grand"><i style="width:${x.j / 501 * 100}%"></i><u style="left:50.1%"></u></div><p><b>${x.j}</b> juges sur 501 te croient. Il t'en faut 251.</p>${fin ? bt('verdict', 'Voir ce qui arrive', 'or') : ''}</div></div>`, 'tri'); }

/* ---- bilan ---- */
function bilan() { jeton++; S.i = 25; S.fin = 1; efface(); fond(S.f.parthenon ? 'klenze' : 'klenze0'); tete(); const u = [], vus = {}; for (const l of S.liens) if (!vus[l[0]] && !vus[l[1]]) { vus[l[0]] = vus[l[1]] = 1; u.push(l); } E = { li: melange(S, u).slice(0, 4), q: 0, sel: null, faits: [], err: 0 }; E.dr = melange(S, E.li.map((_, i) => i)); E.li.length > 1 ? bLiens() : bQuebec(); }
function bLiens() { const fin = E.faits.length === E.li.length; pose(`<div class="bas plein"><h2>${fin ? 'Voilà ce que tes choix ont causé' : 'Relie chaque choix à son effet'}</h2><p class="cons" aria-live="polite">${fin ? 'Ces liens viennent de ta partie. Un autre élève en aura d\'autres.' : E.rate ? 'Ce n\'est pas cet effet-là. Essaie encore.' : 'Touche une cause à gauche, puis son effet à droite.'}</p><div class="relie"><div>${E.li.map((l, i) => `<button class="cause ${E.sel === i ? 'sel' : ''} ${E.faits.includes(i) ? 'fini f' + E.faits.indexOf(i) : ''}" data-a="cause" data-v="${i}" ${E.faits.includes(i) ? 'disabled' : ''}>${E.faits.includes(i) ? `<em>${E.faits.indexOf(i) + 1}</em>` : ''}${l[0]}</button>`).join('')}</div><div>${E.dr.map(i => `<button class="suitee ${E.faits.includes(i) ? 'fini f' + E.faits.indexOf(i) : ''}" data-a="effet" data-v="${i}" ${E.faits.includes(i) || E.sel == null ? 'disabled' : ''}>${E.faits.includes(i) ? `<em>${E.faits.indexOf(i) + 1}</em>` : ''}${E.li[i][1]}</button>`).join('')}</div></div>${fin ? bt('quebec', 'Continuer', 'or') : ''}</div>`, 'tri'); }
function bQuebec() { const q = QUEBEC[E.q], f = E.rep != null; pose(`<div class="bas plein"><p class="num">${E.q + 1} sur ${QUEBEC.length}</p><h2 class="dit">${q[0]}</h2><p class="cons">Athènes au 5e siècle avant notre ère, ou le Québec d'aujourd'hui ?</p><div class="cartes trois">${['Athènes', 'Québec', 'Les deux'].map((n, i) => `<button class="carte ${f ? (i === q[1] ? 'bon' : i === E.rep ? 'faux' : 'eteint') : ''}" data-a="lieu" data-v="${i}" ${f ? 'disabled' : ''}><b>${n}</b></button>`).join('')}</div><div class="retro" aria-live="polite">${f ? `<p><b>${E.rep === q[1] ? 'Exact.' : 'Pas tout à fait.'}</b> ${q[2]}</p>${bt('qsuite', E.q < QUEBEC.length - 1 ? 'Suivant' : 'Voir mon portrait', 'or')}` : ''}</div></div>`, 'tri'); }
function bPortrait() { const [n, t] = portrait(S), dem = S.f.amnistie; fond(S.f.parthenon ? 'klenze' : 'klenze0');
  pose(`<div class="bas plein portrait"><div><p class="num">Ta famille d'orateurs, de 594 à 403</p><h2>${n}</h2><p>${t}</p><ul class="eff">${['d', 'p'].map(k => `<li>${ic(k)}${NOMJ[k]} <b>${S[k]}</b></li>`).join('')}<li>Votes gagnés <b>${S.votes[0]} sur ${S.votes[0] + S.votes[1]}</b></li></ul></div><div class="fait"><h3>À discuter en classe</h3><ol><li>Quel choix as-tu regretté ? Pourquoi ?</li><li>La foule a-t-elle déjà pris une mauvaise décision ? Comment l'éviter ?</li><li>Peut-on parler de démocratie quand neuf habitants sur dix ne votent pas ?</li></ol></div><div class="act">${bt('imprime', 'Imprimer mon bilan', 'or')}${bt('accueil', 'Retour à l\'accueil')}</div></div>`, 'tri'); }
function imprime() { const [n, t] = portrait(S); $('#papier').innerHTML = esc(`<h1>Demokratia, mon bilan</h1><p>Nom : ______________________________ Groupe : __________</p><h2>${n}</h2><p>${t}</p><p>Démocratie : ${S.d} sur 100. Paix sociale : ${S.p} sur 100. Votes gagnés : ${S.votes[0]} sur ${S.votes[0] + S.votes[1]}.</p><h2>Ce que mes choix ont causé</h2><ul>${E.li.map(l => `<li>${l[0]}. Effet : ${(/^(Ath|Sam|Spar)/.test(l[1]) ? l[1] : l[1].charAt(0).toLowerCase() + l[1].slice(1))}.</li>`).join('')}</ul><h2>Ce qui est arrivé dans ma partie</h2><table>${S.journal.map(([id, x]) => { const m = MOMENTS.find(y => y.id === id); return `<tr><td>${m.an}</td><td>${m.titre}</td></tr>`; }).join('')}</table><h2>Mes réponses</h2><p>1. Quel choix as-tu regretté ? Pourquoi ?</p><div class="lg"></div><div class="lg"></div><p>2. La foule a-t-elle déjà pris une mauvaise décision ? Explique.</p><div class="lg"></div><div class="lg"></div><p>3. Peut-on parler de démocratie quand neuf habitants sur dix ne votent pas ?</p><div class="lg"></div><div class="lg"></div>`); window.print(); }

/* ---- fenêtres ---- */
function fen(h) { const v = $('#voile'); v.hidden = false; E.avf = document.activeElement; v.innerHTML = `<div class="fen" role="dialog" aria-modal="true">${esc(h)}</div>`; $('#cadre').inert = true; const t = v.querySelector('h2'); t.tabIndex = -1; t.focus(); }
function ferme() { $('#voile').hidden = true; $('#cadre').inert = false; if (E.avf && E.avf.isConnected) E.avf.focus(); }
const REGLES = `<h2>Comment jouer</h2><p>Tu joues une famille d'orateurs d'Athènes, de 594 à 403 avant J.-C. Le jeu compte cinq actes et 26 moments. Ta partie est gardée sur cet appareil.</p><h3>À l'assemblée</h3><p>Touche un groupe pour savoir ce qu'il veut. Tu peux en écouter deux. Choisis ensuite un argument. Un adversaire te répond, puis tu as une dernière chance de parler. Il te faut plus de la moitié des mains.</p><h3>Trois choses à surveiller</h3><ul class="jreg"><li>${ic('d')}<span><b>Démocratie</b> : le pouvoir donné au peuple.</span></li><li>${ic('p')}<span><b>Paix sociale</b> : à zéro, c'est la guerre civile.</span></li><li>${ic('t')}<span><b>Trésor</b> : l'argent de la cité, en talents.</span></li></ul><p>Crier et insulter peut lever des mains, mais la cité se divise.</p>`;
function sources() { fen(`<h2>Sources</h2><p>Les textes sont des résumés pour des élèves. Les mains levées, les dés de bataille, les coûts et les jauges sont des règles de jeu. Les paroles de la foule sont inventées. Le nombre des juges, les dates et les encadrés « Dans les faits » viennent des sources.</p><h3>Textes</h3><ul>${MOMENTS.map(m => `<li>${m.titre} : ${VOTES[m.id] ? VOTES[m.id].src : m.src}</li>`).join('')}<li>Traductions en ligne : <a href="https://classics.mit.edu/Aristotle/athenian_const.mb.txt" target="_blank" rel="noopener">Aristote</a>, <a href="https://classics.mit.edu/Thucydides/pelopwar.html" target="_blank" rel="noopener">Thucydide</a></li></ul><h3>Images</h3><p>Œuvres recadrées, puis repeintes ou redessinées numériquement. Les tableaux datent surtout du 17e au 20e siècle : ils montrent comment on a imaginé Athènes. Pour les scènes d'avant 447, le Parthénon a été retiré du tableau de Foltz et de celui de Klenze.</p><ul>${CREDITS.map(c => `<li><a href="${c.u}" target="_blank" rel="noopener">${c.n}</a>, ${c.a}, ${c.l}</li>`).join('')}</ul>${bt('ferme', 'Fermer', 'or')}`); }

/* ---- gestes ---- */
const A = {
  accueil() { ferme(); accueil(); }, nouveau() { niveaux(1); }, actes() { choixActe(); }, acte(v) { niveaux(+v); }, niv(v) { depart(+v, E.acte); },
  reprendre() { const x = lit(); S = x.S; debutActe = x.debutActe; if (S.apres) { delete S.apres; } if (S.i >= MOMENTS.length) return bilan(); const m = MOMENTS[S.i], pr = MOMENTS[S.i - 1]; !pr || pr.acte !== m.acte ? introActe() : moment(); },
  regles() { fen(REGLES + bt('ferme', 'Fermer', 'or')); }, sources, ferme, son() { Son.bascule(); tete(); },
  menu() { fen(REGLES + `<div class="act">${bt('ferme', 'Continuer', 'or')}${bt('sources', 'Sources')}${bt('accueil', 'Quitter la partie')}</div>`); },
  moment, jouer, suite, crise, effetvote() { resultat(E.rv); }, camp(v) { vOuvre(v); }, ecoute, dire(v) { dire(+v); }, option(v) { option(+v); },
  refaire() { S = JSON.parse(debutActe); S.p = Math.max(S.p, 35); introActe(); }, tenir() { S.p = 15; suite(); },
  plus(v) { E.l[v]++; bJoue(); $(`[data-a=plus][data-v="${v}"]:not(:disabled), [data-a=charge]:not(:disabled)`)?.focus(); }, moins(v) { E.l[v]--; bJoue(); $(`[data-a=moins][data-v="${v}"]:not(:disabled), [data-a=plus][data-v="${v}"]`)?.focus(); }, charge,
  prend(v) { E.sel = E.sel === +v ? null : +v; tJoue(); $(E.sel === null ? `[data-a=prend][data-v="${v}"]` : '[data-a=met]:not(:disabled)')?.focus(); }, met(v) { E.tr[v].push(E.sel); E.sel = null; Son.tesson(); tJoue(); $('[data-a=tribusfin]:not(:disabled), [data-a=prend]')?.focus(); }, retire(v) { E.tr = E.tr.map(t => t.filter(i => i !== +v)); E.sel = null; tJoue(); }, tribusfin() { resultat(finTribus(E.tr.filter(t => new Set(t.map(i => M().villages[i][1])).size < 3).length)); },
  case(v) { E.rep = +v; if (E.rep === M().items[E.ord[E.k]][1]) { E.bons++; Son.clic(); } else Son.perd(); trJoue(); $('.retro button').focus(); }, trisuite() { E.k++; E.rep = null; E.k < M().items.length ? trJoue() : resultat(finTri(S, E.bons, M().items.length)); },
  entre() { porte(true); }, refuse() { porte(false); }, portesuite() { E.k++; E.rep = null; E.k < M().gens.length ? pJoue() : resultat(finPorte(S, E.bons, M().gens.length)); },
  grave(v) { E.c = +v; E.os = finTessons(S, +v); E.rv = E.os; Son.tesson(); osJoue(); },
  sort() { const l = melange(S, VOL.map((_, i) => i)); E.mode = 'sort'; E.pris = l.slice(0, 8); Son.tesson(); tiJoue(); }, vote8() { E.mode = 'vote'; E.pris = [2, 5, 6, 10, 18, 0, 8, 12]; Son.foule(); tiJoue(); }, 'str-sort'() { resultat(finTirage(E.mode, 'sort')); }, 'str-vote'() { resultat(finTirage(E.mode, 'vote')); },
  allies() { E.al = !E.al; buJoue(); $('[data-a=allies]').focus(); }, projet(v) { E.l = E.l.includes(v) ? E.l.filter(x => x !== v) : E.l.concat(v); buJoue(); $(`[data-v=${v}]`).focus(); }, batir() { resultat(finBudget(S, E.l, E.al)); },
  plaide(v) { E.d.push(+v); Son.eau(); juJoue(); }, verdict() { resultat(finTribunal(S, E.d)); },
  cause(v) { E.sel = +v; E.rate = 0; bLiens(); $('.suitee:not(:disabled)').focus(); }, effet(v) { if (+v === E.sel) { E.faits.push(+v); E.rate = 0; Son.clic(); } else { E.rate = 1; E.err++; Son.perd(); } E.sel = null; bLiens(); }, quebec: bQuebec,
  lieu(v) { E.rep = +v; E.rep === QUEBEC[E.q][1] ? Son.clic() : Son.perd(); bQuebec(); $('.retro button').focus(); }, qsuite() { E.q++; E.rep = null; E.q < QUEBEC.length ? bQuebec() : bPortrait(); }, imprime
};
function porte(x) { const g = M().gens[E.ord[E.k]]; E.rep = x; if (!!g[3] === x) { E.bons++; Son.clic(); } else Son.perd(); pJoue(); $('.bas button').focus(); }
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const f = A[b.dataset.a]; if (f) f(b.dataset.v); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#voile').hidden) ferme(); });
window.__d = { get S() { return S; }, get E() { return E; }, va(i) { S.i = i; moment(); } };
accueil();
/* hauteur du panneau du bas : les étiquettes des groupes se posent juste au-dessus */
const obsBas = new ResizeObserver(l => $('#jeu').style.setProperty('--hb', Math.round(l[l.length - 1].target.offsetHeight) + 8 + 'px'));
new MutationObserver(() => { obsBas.disconnect(); const b = $('#jeu.vote > .bas'); if (b) obsBas.observe(b); }).observe($('#jeu'), { childList: true });
/* clavier : si le bouton actif disparaît, on passe au premier bouton utile */
new MutationObserver(() => { if (document.activeElement === document.body && $('#voile').hidden) $('#jeu .bas button:not(:disabled)')?.focus({ preventScroll: true }); }).observe($('#jeu'), { childList: true, subtree: true });
