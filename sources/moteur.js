const GR = ['pay', 'ram', 'art', 'fam'], GN = { pay: 'Paysans', ram: 'Rameurs', art: 'Artisans', fam: 'Grandes familles' }, GM = { pay: 14, ram: 12, art: 8, fam: 6 };
const NIV = [{ nom: 'Apprenti', d: 'La foule t\'écoute facilement.', b: 1 }, { nom: 'Orateur', d: 'Il faut bien choisir tes mots.', b: 0 }, { nom: 'Stratège', d: 'La foule se méfie de toi.', b: -1 }];
const borne = (x, a, b) => Math.max(a, Math.min(b, x));
function nouvelle(g, niv) { return { v: 1, g: g >>> 0, niv, i: 0, d: 12, p: 60, t: 16, c: { pay: 0, ram: 0, art: 0, fam: 0 }, f: { col: 0 }, liens: [], colere: 0, votes: [0, 0], juste: [0, 0], journal: [] }; }
function hasard(S) { S.g = (S.g + 0x6D2B79F5) >>> 0; let t = S.g; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
function melange(S, l) { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(hasard(S) * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; }
/* Applique un résultat et rend ce qui a changé. */
function applique(S, r) {
  const av = { d: S.d, p: S.p, t: S.t }, e = r.e || {};
  S.d = borne(S.d + (e.d || 0), 0, 100); S.p = borne(S.p + (e.p || 0), 0, 100);
  const t = S.t + (e.t || 0); if (t < 0) { S.p = borne(S.p - 4, 0, 100); r.dette = 1; } S.t = Math.max(0, t);
  for (const k in r.c || {}) S.c[k] = borne(S.c[k] + r.c[k], -2, 2);
  for (const k in r.f || {}) S.f[k] = k === 'col' ? (S.f.col || 0) + r.f.col : r.f[k];
  if (r.lien) S.liens.push(r.lien);
  return { d: S.d - av.d, p: S.p - av.p, t: S.t - av.t };
}
/* Ce que le passé ajoute ou enlève avant un vote. */
function souvenir(S, id, camp) {
  const f = S.f, l = [];
  if (id === 'garde' && f.dettes === 'effacees') l.push(['pay', 2, 'Les paysans n\'ont pas oublié que tu as effacé leurs dettes.', 'Tu as effacé les dettes', 'Les paysans t\'écoutent quand tu parles contre Pisistrate']);
  if (id === 'garde' && f.dettes === 'gardees') l.push(['pay', -1, 'Les paysans se souviennent que tu as gardé leurs dettes.', 'Tu as gardé les dettes', 'Les paysans préfèrent écouter Pisistrate']);
  if (id === 'ephialte' && f.flotte && camp === 'pour') l.push(['ram', 2, 'Les rameurs de ta flotte veulent compter dans la cité.', 'Tu as bâti une flotte', 'Les rameurs réclament plus de pouvoir']);
  if (id === 'mytilene' && f.samos === 'siege') l.push(['pay', -1, 'À Samos, tu as choisi la force. On s\'en souvient.', 'Tu as assiégé Samos', 'La foule s\'est habituée à punir les alliés']);
  if (id === 'mytilene' && f.samos === 'accord') l.push(['art', 1, 'À Samos, l\'accord a fonctionné. On s\'en souvient.', 'Tu as négocié avec Samos', 'La foule croit qu\'on peut encore pardonner']);
  if (id === 'colone' && f.sicile) l.push(['pay', -2, 'Depuis le désastre de Sicile, beaucoup ne croient plus à l\'assemblée.', 'La foule a voté l\'expédition de Sicile', 'En 411, beaucoup ne croient plus à la démocratie']);
  if (id === 'colone' && f.juges) l.push(['pay', 1, 'Ceux que tu as fait payer comme juges défendent leurs droits.', 'Tu as fait payer les juges', 'En 411, des pauvres défendent la démocratie']);
  if (id === 'amnistie' && f.trente === 'resiste') l.push(['ram', 2, 'Tu t\'es battu avec Thrasybule. On te respecte.', 'Tu as rejoint Thrasybule', 'En 403, les démocrates t\'écoutent']);
  if (id === 'amnistie' && f.trente === 'tait') l.push(['pay', -1, 'Tu t\'es tu sous les Trente. On te le reproche.', 'Tu t\'es tu sous les Trente', 'En 403, on te fait moins confiance']);
  return l.filter(x => x[2]);
}
function mains(S, id, camp, dits) {
  const V = VOTES[id], C = V.camps[camp], o = {}, sv = souvenir(S, id, camp), rep = dits.length > 1 && C.args[dits[1]].repond; let tot = 0, max = 0;
  for (const g of GR) {
    const m = (V.present && V.present[g]) || GM[g]; let n = C.b[g] + (g === 'fam' ? 0 : NIV[S.niv].b) + Math.round(S.c[g] * .7);
    for (const s of sv) if (s[0] === g) n += s[1];
    if (dits.length) n += C.args[dits[0]].e[g] || 0; if (dits.length && !rep) n += (C.riposte.e[g] || 0); if (dits.length > 1) n += C.args[dits[1]].e[g] || 0;
    o[g] = borne(n, 0, m); tot += o[g]; max += m;
  }
  return { o, tot, max, seuil: Math.floor(max / 2) + 1 };
}
function finVote(S, id, camp, dits) {
  const V = VOTES[id], m = mains(S, id, camp, dits), gagne = m.tot >= m.seuil, oui = camp === 'pour' ? gagne : !gagne, r = oui ? V.oui : V.non, col = dits.filter(i => V.camps[camp].args[i].colere).length;
  const o = { t: r.t, e: { ...r.e }, c: r.c, f: r.f, gagne, oui }; if (col) { o.e.p = (o.e.p || 0) - 5 * col; S.colere += col; o.note = 'Ta colère a divisé la cité.'; }
  for (const s of souvenir(S, id, camp)) S.liens.push([s[3], s[4]]);
  S.votes[gagne ? 0 : 1]++; return o;
}
/* Marathon : trois lignes, dix rangs. À nombre égal, l'armure des hoplites l'emporte. */
function finMarathon(l, en) {
  const g = l.map((n, i) => n >= en[i]), ailes = g[0] && g[2], nb = g.filter(x => x).length;
  if (ailes && !g[1]) return { lignes: g, t: 'Ton centre recule, mais tes ailes se referment. Les Perses sont encerclés et courent vers leurs navires. Victoire éclatante !', e: { d: 5, p: 8 } };
  if (ailes) return { lignes: g, t: 'Toute la ligne avance et les Perses reculent vers leurs navires. Victoire !', e: { d: 4, p: 6 } };
  if (nb) return { lignes: g, t: 'Une aile cède et la mêlée est terrible. Les alliés de Platée te sauvent, mais beaucoup d\'Athéniens sont morts.', e: { d: 1, p: -6 } };
  return { lignes: g, t: 'Les Perses percent partout. Il faut toute la nuit, et toute la ville, pour les repousser.', e: { p: -12 } };
}
function finTribus(erreurs) { return erreurs ? { t: 'Certaines tribus obéissent encore à une grande famille. Le mélange n\'est pas complet.', e: { d: 5, p: -3 }, c: { fam: 1 }, f: { tribus: 0 } } : { t: 'Un pêcheur, un potier et un berger votent maintenant dans la même tribu. Les grandes familles perdent leurs régions.', e: { d: 12, p: -2 }, c: { pay: 1, fam: -1 }, f: { tribus: 1 } }; }
function finTri(S, bons, n) { S.juste[0] += bons; S.juste[1] += n; return { t: bons === n ? 'Aucune erreur. On te salue dans la rue.' : bons >= n - 2 ? bons + ' bonnes réponses sur ' + n + '. Tu connais bien ta cité.' : bons + ' bonnes réponses sur ' + n + '. Il y a eu de la confusion.', e: { d: bons, p: bons === n ? 2 : bons >= n - 2 ? 0 : -3 } }; }
function finPorte(S, bons, n) { S.juste[0] += bons; S.juste[1] += n; return { t: bons === n ? 'Aucune erreur à la porte. L\'assemblée peut commencer.' : bons + ' bonnes décisions sur ' + n + '. ' + (bons < n - 2 ? 'Des gens crient à l\'injustice.' : 'Quelques protestations, puis le calme revient.'), e: { d: Math.round(bons * .7), p: bons === n ? 2 : bons < n - 2 ? -5 : -1 } }; }
function finTessons(S, c) {
  const v = [2000, 1000, 1500 + S.colere * 500]; if (c < 2) v[c] += 1500; const tot = v[0] + v[1] + v[2], noms = ['Aristide', 'Thémistocle', 'Toi'], m = v.indexOf(Math.max(...v)), part = tot >= 6000;
  if (!part) return { v, tot, t: 'Il manque des tessons. Personne ne part, et la dispute continue.', e: { p: -4, d: -1 }, f: { exil: '' } };
  if (m === 0) return { v, tot, t: 'Aristide, qu\'on surnomme « le Juste », quitte la ville pour dix ans. Thémistocle a les mains libres.', e: { d: 3, p: 2 }, f: { exil: 'Aristide' } };
  return { v, tot, t: 'Thémistocle part pour dix ans. C\'est pourtant lui qui connaît le mieux la mer.', e: { d: 2, p: 1 }, f: { exil: 'Thémistocle' } };
}
function finTirage(mode, str) {
  const a = mode === 'sort', b = str === 'vote';
  return { t: (a ? 'Le sort met des citoyens modestes au conseil. ' : 'La foule élit surtout des noms connus. Les grandes familles dominent le conseil. ') + (b ? 'Pour commander l\'armée, le peuple choisit des gens d\'expérience.' : 'Mais un potier tiré au sort commande maintenant l\'armée. Il n\'a jamais vu une bataille.'), e: { d: a ? 8 : -3, p: (b ? 2 : -7) }, c: a ? { pay: 1, fam: -1 } : { fam: 1 }, f: { sort: a ? 1 : 0 } };
}
function finBudget(S, l, allies) {
  const M = MOMENTS.find(m => m.id === 'chantiers'), cout = l.reduce((t, k) => t + M.projets.find(p => p[0] === k)[3], 0), f = { allies: allies ? 1 : 0 }, c = {}, e = { t: (allies ? 15 : 0) - cout, p: 0, d: 0 };
  for (const k of l) f[k] = 1; if (allies) { f.col = 2; e.p -= 2; }
  if (f.parthenon) { e.p += 6; c.art = 2; } if (f.odeon) e.p += 3; if (f.navires) { e.p += 1; c.ram = 1; } if (!l.length) { e.p -= 5; c.art = -1; }
  return { t: !l.length ? 'Aucun chantier. Les artisans sans travail murmurent sur l\'Agora.' : (f.parthenon ? 'Les tailleurs de marbre montent vers l\'Acropole avant l\'aube. ' : '') + (f.murs ? 'Les Longs Murs protègent de nouveau la route du port. ' : '') + (f.navires ? 'La flotte sent le bois neuf et la résine. ' : '') + (f.odeon ? 'On chante déjà dans l\'Odéon. ' : '') + (allies ? 'Mais tes alliés ont compris qui paie.' : ''), e, c, f };
}
function finTribunal(S, dits) {
  const A = MOMENTS.find(m => m.id === 'tribunal').args, base = S.f.juges ? 110 : 70, j = borne(dits.reduce((t, i) => t + A[i][1], base), 0, 501), g = j >= 251;
  return { j, base, gagne: g, t: g ? 'Acquitté ! Tes preuves ont convaincu les juges.' : 'Condamné. La pitié et les insultes ne prouvent rien.', e: g ? { d: 3, p: 3 } : { p: -4 }, f: { proces: g ? 1 : 0 }, lien: S.f.juges ? ['Tu as fait payer les juges', 'Des pauvres jugent, et ils t\'écoutent au tribunal'] : ['Tu as refusé de payer les juges', 'Au tribunal, les juges sont surtout des riches'] };
}
function portrait(S) {
  if (S.d >= 75 && S.p >= 55) return ['La voix du peuple', 'Ta famille a donné le pouvoir au peuple sans déchirer la cité. Peu d\'orateurs y sont arrivés.'];
  if (S.colere >= 4) return ['Un beau parleur', 'Tu as souvent misé sur la colère. Les Athéniens auraient dit : un démagogue.'];
  if (S.d >= 75) return ['Un ami du peuple, dans une cité divisée', 'Tu as poussé la démocratie très loin. La cité, elle, en garde des blessures.'];
  if (S.p >= 60) return ['Un sage prudent', 'Tu as gardé la paix avant tout. Le peuple, lui, aurait voulu plus de pouvoir.'];
  if (S.d >= 50) return ['Un citoyen debout', 'La démocratie a survécu, fragile et imparfaite. Comme la vraie.'];
  return ['Une démocratie à reconstruire', 'Les grandes familles ont gardé beaucoup de pouvoir. Tout est à recommencer.'];
}
if (typeof module !== 'undefined') module.exports = { nouvelle, applique, mains, finVote, finMarathon, finTribus, finTri, finPorte, finTessons, finTirage, finBudget, finTribunal, portrait, souvenir, melange, hasard };
