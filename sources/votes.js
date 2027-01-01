/* Les neuf séances de l'assemblée. Mains par groupe : pay /14, ram /12, art /8, fam /6. */
const VOTES = {
  garde: {
    q: 'Faut-il donner une garde armée à Pisistrate ?',
    intro: 'Pisistrate arrive blessé sur la place. Il dit que ses ennemis ont voulu le tuer. Il demande des hommes armés pour le protéger.',
    voix: { pay: 'Il nous a promis de l\'aide pour nos champs.', ram: 'Si on l\'attaque, il faut bien le protéger.', art: 'Des hommes armés en ville ? Mauvais pour le commerce.', fam: 'Avec une garde, il sera plus fort que nous tous.' },
    camps: { contre: { nom: 'Refuser la garde', b: { pay: 2, ram: 3, art: 2, fam: 5 },
      riposte: { qui: 'Un ami de Pisistrate', t: 'Et qui d\'autre aide les paysans, ici ?', e: { pay: -4 } },
      args: [
        { ton: 'Une raison', t: 'Une garde obéit à un homme, pas à la cité.', e: { art: 4, ram: 3 } },
        { ton: 'Un témoin', t: 'Le vieux Solon vous le dit : cet homme veut devenir tyran.', e: { pay: 2, art: 2, fam: 1 } },
        { ton: 'Une raison', t: 'Paysans, ce sont nos lois qui protègent vos champs, pas ses promesses.', e: { pay: 6 }, repond: 1 },
        { ton: 'La colère', t: 'Il faut être un mouton pour le croire !', e: { pay: -2, ram: -1 }, colere: 1 }] } },
    oui: { t: 'Pisistrate reçoit sa garde. Avec elle, il s\'empare de l\'Acropole et gouverne seul.', e: { d: -4, p: -4 }, f: { garde: 1 } },
    non: { t: 'Pisistrate repart sans gardes. Il reviendra des années plus tard, avec des soldats payés.', e: { d: 4, p: 1 }, f: { garde: 0 } },
    fait: 'L\'assemblée accorde la garde et Pisistrate prend le pouvoir. Chassé deux fois, il revient pour de bon en 546. Sa famille gouverne jusqu\'en 510.', src: 'Aristote, Constitution des Athéniens, 14 à 19'
  },
  flotte: {
    q: 'Que faire de l\'argent des mines ?',
    intro: 'On vient de trouver beaucoup d\'argent dans les mines du Laurion. Thémistocle veut bâtir une flotte de guerre. D\'autres veulent partager l\'argent : dix drachmes par citoyen.',
    voix: { pay: 'Dix drachmes, ça nourrit ma famille longtemps.', ram: 'Sur un navire, même un pauvre est utile. Et il est payé.', art: 'Des navires, c\'est du bois, des cordes, des voiles : du travail !', fam: 'Une flotte donnerait trop d\'importance aux pauvres.' },
    camps: {
      pour: { nom: 'Bâtir la flotte', b: { pay: 1, ram: 6, art: 3, fam: 1 },
        riposte: { qui: 'Un riche citoyen', t: 'Cet argent est à vous ! Rentrez chez vous avec dix drachmes.', e: { pay: -4, art: -1 } },
        args: [
          { ton: 'Un intérêt', t: 'Il faudra des milliers de rameurs, et ils seront payés.', e: { ram: 5, pay: 1 } },
          { ton: 'Une raison', t: 'L\'île d\'Égine nous fait la guerre. Il nous faut des navires.', e: { pay: 3, fam: 2, ram: 1, art: 1 } },
          { ton: 'Une raison', t: 'Les Perses reviendront. Dix drachmes ne sauveront pas ta maison.', e: { pay: 4, fam: 3 }, repond: 1 },
          { ton: 'La colère', t: 'Ceux qui veulent l\'argent sont des égoïstes !', e: { pay: -3, ram: 1 }, colere: 1 }] },
      contre: { nom: 'Partager l\'argent', b: { pay: 5, ram: 2, art: 2, fam: 2 },
        riposte: { qui: 'Thémistocle', t: 'Et si les Perses arrivent par la mer ?', e: { pay: -3, art: -2 } },
        args: [
          { ton: 'Un intérêt', t: 'Dix drachmes, c\'est du pain pour ta famille.', e: { pay: 5, ram: 2 } },
          { ton: 'Une raison', t: 'Bâtir des navires prendra des années et coûtera encore plus.', e: { art: 2, pay: 2, fam: 2 } },
          { ton: 'Une raison', t: 'À Marathon, nos soldats ont gagné sur la terre, sans navires.', e: { fam: 3, pay: 4 }, repond: 1 },
          { ton: 'La colère', t: 'Thémistocle veut seulement s\'enrichir !', e: { ram: 1, pay: 1 }, colere: 1 }] } },
    oui: { t: 'Les chantiers se remplissent. Des citoyens pauvres apprennent à ramer : la cité a maintenant besoin d\'eux.', e: { d: 6 }, c: { ram: 2, art: 1, fam: -1 }, f: { flotte: 1 } },
    non: { t: 'Chacun repart avec ses dix drachmes. Le port reste presque vide.', e: { d: -1, p: 2 }, c: { pay: 2, ram: -1 }, f: { flotte: 0 } },
    fait: 'L\'assemblée suit Thémistocle. Aristote parle de cent navires, Hérodote de deux cents.', src: 'Aristote, Constitution des Athéniens, 22 ; Hérodote, 7, 144'
  },
  ephialte: {
    q: 'Faut-il enlever ses pouvoirs à l\'Aréopage ?',
    intro: 'L\'Aréopage est un conseil d\'anciens magistrats, presque tous riches. Ils y siègent toute leur vie et surveillent les lois. Éphialte veut donner leurs pouvoirs au peuple.',
    voix: { pay: 'Je ne connais personne dans ce conseil. Qui m\'y défend ?', ram: 'Nous avons ramé à Salamine. Pourquoi décident-ils pour nous ?', art: 'Changer, oui. Mais qui gardera les lois ?', fam: 'Ce conseil est la mémoire de la cité.' },
    camps: {
      pour: { nom: 'Donner ces pouvoirs au peuple', b: { pay: 3, ram: 5, art: 3, fam: 0 },
        riposte: { qui: 'Un ancien magistrat', t: 'Sans nous, qui protégera les lois ?', e: { art: -4, pay: -2 } },
        args: [
          { ton: 'Un souvenir', t: 'Les rameurs de Salamine ont défendu la cité. Ils peuvent la gouverner.', e: { ram: 5, pay: 1 } },
          { ton: 'Une raison', t: 'Ils siègent à vie. Le peuple ne les choisit pas et ne peut pas les remplacer.', e: { pay: 4, art: 3 } },
          { ton: 'Une raison', t: 'Les lois resteront. Le conseil, l\'assemblée et les tribunaux les garderont.', e: { art: 4, pay: 2, fam: 1 }, repond: 1 },
          { ton: 'La colère', t: 'À bas les riches !', e: { ram: 3, pay: 1 }, colere: 1 }] },
      contre: { nom: 'Garder l\'Aréopage', b: { pay: 2, ram: 1, art: 3, fam: 6 },
        riposte: { qui: 'Éphialte', t: 'Plusieurs de ces juges ont mal géré l\'argent de la cité !', e: { pay: -3, art: -2 } },
        args: [
          { ton: 'Un souvenir', t: 'Ce conseil veille sur Athènes depuis nos ancêtres.', e: { art: 3, pay: 2 } },
          { ton: 'Une raison', t: 'Une foule peut se tromper. Il faut aussi des gens d\'expérience.', e: { art: 3, pay: 2, ram: 1 } },
          { ton: 'Une raison', t: 'Gardons le conseil, mais que le peuple surveille ses membres.', e: { pay: 4, ram: 3, art: 1 }, repond: 1 },
          { ton: 'La colère', t: 'Des rameurs ne savent pas gouverner !', e: { ram: -1, pay: -2, art: 1 }, colere: 1 }] } },
    oui: { t: 'L\'assemblée, le conseil des 500 et les tribunaux reçoivent presque tous les pouvoirs de l\'Aréopage.', e: { d: 10, p: -4 }, c: { ram: 1, fam: -2 }, f: { ephialte: 1 } },
    non: { t: 'L\'Aréopage garde ses pouvoirs. Les riches respirent, les rameurs murmurent.', e: { d: -3, p: 2 }, c: { fam: 1, ram: -1 }, f: { ephialte: 0 } },
    fait: 'La réforme passe. L\'Aréopage juge encore les meurtres et quelques affaires religieuses. Peu après, Éphialte est assassiné.', src: 'Aristote, Constitution des Athéniens, 25'
  },
  juges: {
    q: 'Faut-il payer les citoyens qui jugent les procès ?',
    intro: 'Les juges sont de simples citoyens. Mais un pauvre qui juge ne travaille pas ce jour-là. Périclès propose de leur donner un petit salaire.',
    voix: { pay: 'Le tribunal est loin. Je perds ma journée aux champs.', ram: 'Pas de travail, pas de pain. Juger, c\'est pour les riches.', art: 'L\'idée est bonne, mais avec quel argent ?', fam: 'Nous jugeons déjà très bien sans salaire.' },
    camps: {
      pour: { nom: 'Payer les juges', b: { pay: 3, ram: 5, art: 3, fam: 0 },
        riposte: { qui: 'Un riche citoyen', t: 'Et qui va payer tout cela ?', e: { art: -3, pay: -2 } },
        args: [
          { ton: 'Une raison', t: 'Un rameur qui juge perd son salaire de la journée.', e: { ram: 5, art: 2 } },
          { ton: 'Une raison', t: 'Le paysan qui vient de loin laisse son champ.', e: { pay: 5 } },
          { ton: 'Une raison', t: 'Quelques oboles par jour : le trésor peut payer.', e: { art: 4, pay: 2, fam: 1 }, repond: 1 },
          { ton: 'La colère', t: 'Assez de voir les riches juger sans nous !', e: { ram: 2, pay: 2 }, colere: 1 }] },
      contre: { nom: 'Ne pas les payer', b: { pay: 2, ram: 1, art: 3, fam: 6 },
        riposte: { qui: 'Périclès', t: 'Alors seuls les riches auront le temps de juger.', e: { pay: -3, ram: -1, art: -1 } },
        args: [
          { ton: 'L\'honneur', t: 'Juger est un honneur, pas un métier.', e: { art: 3, pay: 1 } },
          { ton: 'Une raison', t: 'Certains viendront pour l\'argent, et non pour la justice.', e: { art: 2, pay: 3 } },
          { ton: 'Une raison', t: 'Aidons seulement ceux qui viennent de loin.', e: { pay: 5, ram: 1 }, repond: 1 },
          { ton: 'La colère', t: 'Les pauvres sont incapables de juger !', e: { ram: -1, pay: -2 }, colere: 1 }] } },
    oui: { t: 'Dès l\'aube, des rameurs et des paysans font la file devant les tribunaux.', e: { d: 10, t: -6 }, c: { ram: 1, pay: 1, fam: -1 }, f: { juges: 1 } },
    non: { t: 'Rien ne change. Au tribunal, on voit surtout des gens qui n\'ont pas besoin de travailler.', e: { d: -4 }, c: { fam: 1, ram: -1 }, f: { juges: 0 } },
    fait: 'Périclès fait payer les juges. Ceux qui vont à l\'assemblée, eux, ne seront payés qu\'après 403.', src: 'Aristote, Constitution des Athéniens, 27 et 41'
  },
  mytilene: {
    q: 'Faut-il annuler l\'ordre contre Mytilène ?',
    intro: 'Mytilène, une cité alliée, s\'est révoltée et a perdu. Hier, l\'assemblée en colère a voté la mort de tous ses hommes. Un navire est parti porter l\'ordre. Ce matin, on vote de nouveau.',
    voix: { pay: 'Hier, j\'étais furieux. Cette nuit, je n\'ai pas dormi.', ram: 'Les pauvres de Mytilène ne voulaient pas de cette révolte.', art: 'Une cité détruite ne paie plus rien.', fam: 'Sans un exemple, tous nos alliés se révolteront.' },
    camps: { pour: { nom: 'Sauver la ville', b: { pay: 4, ram: 4, art: 2, fam: 1 },
      riposte: { qui: 'Cléon', t: 'Soyez durs, ou vous perdrez votre empire !', e: { pay: -3, art: -2 } },
      args: [
        { ton: 'La justice', t: 'C\'est le peuple de Mytilène qui a rendu la ville. Il ne mérite pas la mort.', e: { ram: 4, pay: 3 } },
        { ton: 'Un intérêt', t: 'Une cité morte ne paiera plus jamais de tribut.', e: { art: 4, fam: 1, pay: 1 } },
        { ton: 'Une raison', t: 'La peur de mourir n\'a jamais empêché une révolte.', e: { fam: 3, pay: 2, art: 1 }, repond: 1 },
        { ton: 'La colère', t: 'Cléon est un monstre, et vous aussi !', e: { ram: 1, pay: -1, fam: -1 }, colere: 1 }] } },
    oui: { t: 'Un second navire part à toute vitesse. Les rameurs mangent sans cesser de ramer. Ils arrivent juste à temps.', e: { d: 6, p: 4 }, f: { mytilene: 1 } },
    non: { t: 'L\'ordre est exécuté. Les alliés ont peur de toi, et ils te détestent.', e: { d: -6, p: -7, t: -4 }, f: { mytilene: 0 } },
    fait: 'L\'ordre est annulé de justesse et le second navire arrive à temps. Mais, selon Thucydide, plus de mille meneurs de la révolte sont mis à mort.', src: 'Thucydide, 3, 36 à 50'
  },
  sicile: {
    q: 'Faut-il envoyer la flotte conquérir la Sicile ?',
    intro: 'Le jeune Alcibiade promet la richesse et la gloire. Il veut une énorme expédition vers la Sicile, très loin à l\'ouest. La foule est déjà conquise. Retiens-la.',
    voix: { pay: 'Et Sparte ? Elle est tout près de mes champs.', ram: 'Des mois de salaire, et de l\'or au bout !', art: 'On va me commander des voiles et des armes.', fam: 'Qui paiera ces navires ? Nous, encore.' },
    camps: { contre: { nom: 'Retenir la foule', b: { pay: 3, ram: 0, art: 2, fam: 4 },
      riposte: { qui: 'Alcibiade', t: 'C\'est l\'audace qui a fait notre grandeur ! Voulez-vous vieillir assis ?', e: { pay: -3, art: -2 } },
      args: [
        { ton: 'Une raison', t: 'Sparte est tout près. Qui gardera la cité ?', e: { pay: 5, art: 1 } },
        { ton: 'Une raison', t: 'Cette île est grande et bien peuplée. Nous la connaissons mal.', e: { art: 3, ram: 3 } },
        { ton: 'Une raison', t: 'Il aura la gloire. C\'est toi qui vas ramer, et peut-être mourir.', e: { ram: 5, fam: 1, pay: 1 }, repond: 1 },
        { ton: 'La peur', t: 'Il faudrait une armée deux fois plus grosse !', e: { ram: -1, art: -2 }, piege: 'La foule crie : « D\'accord, doublons l\'armée ! »' }] } },
    oui: { t: 'La flotte part dans la joie. Deux ans plus tard, elle est détruite devant Syracuse. Des milliers d\'hommes ne reviendront pas.', e: { p: -12, t: -14, d: -2 }, c: { ram: -1 }, f: { sicile: 1 } },
    non: { t: 'L\'expédition est annulée. Alcibiade est furieux, mais la flotte reste au port.', e: { p: 4, t: 4, d: 3 }, f: { sicile: 0 } },
    fait: 'Pour décourager la foule, Nicias réclame une armée immense. On la lui accorde ! En 413, la flotte et l\'armée sont détruites.', src: 'Thucydide, 6, 8 à 26 et 7, 87'
  },
  colone: {
    q: 'Faut-il donner le pouvoir à quatre cents hommes ?',
    intro: 'Cette fois, l\'assemblée se réunit hors des murs, à Colone. On propose de confier la cité à un conseil de quatre cents hommes. Presque tous les rameurs sont absents : ils sont à Samos, avec la flotte.',
    present: { ram: 4 },
    voix: { pay: 'Je suis fatigué de la guerre. Qu\'on en finisse.', ram: 'Si nos frères étaient ici, personne n\'oserait !', art: 'Il paraît que la Perse paierait, si nous changions de régime.', fam: 'Il est temps que les gens sérieux gouvernent.' },
    camps: { contre: { nom: 'Défendre la démocratie', b: { pay: 3, ram: 4, art: 2, fam: 0 },
      riposte: { qui: 'Pisandre', t: 'Sans l\'argent des Perses, la cité est perdue !', e: { art: -3, pay: -3 } },
      args: [
        { ton: 'Une raison', t: 'Pourquoi nous réunir hors des murs ? On veut nous faire peur.', e: { art: 3, pay: 1, fam: 1 } },
        { ton: 'La justice', t: 'Les rameurs sont à Samos. Ne votons pas sans eux.', e: { pay: 3, art: 2 } },
        { ton: 'Une raison', t: 'Les Perses n\'ont rien donné, et rien ne prouve qu\'ils paieront.', e: { art: 4, pay: 2, fam: 1 }, repond: 1 },
        { ton: 'La colère', t: 'Traîtres ! Vous le paierez !', e: { pay: -1, art: -2 }, colere: 1 }] } },
    oui: { t: 'Les Quatre-Cents prennent le pouvoir. À Samos, les rameurs refusent d\'obéir et élisent leurs propres chefs. Le régime tombe après quatre mois.', e: { d: -18, p: -6 }, f: { coup: 1 } },
    non: { t: 'La proposition est repoussée. Les conjurés se taisent, pour l\'instant.', e: { d: 6, p: -2 }, f: { coup: 0 } },
    fait: 'L\'assemblée accepte. Les Quatre-Cents gouvernent environ quatre mois. La démocratie est rétablie en 410.', src: 'Thucydide, 8, 53 à 98'
  },
  amnistie: {
    q: 'Faut-il jurer d\'oublier le passé ?',
    intro: 'Les Trente sont tombés. Ils ont fait tuer environ 1 500 personnes. Veux-tu juger tous ceux qui les ont aidés, ou jurer de ne plus parler du passé ?',
    voix: { pay: 'Mon frère est mort. Je veux un procès.', ram: 'Je suis revenu pour vivre, pas pour me battre encore.', art: 'Si chacun se venge, la guerre recommence.', fam: 'Beaucoup d\'entre nous avaient peur, c\'est tout.' },
    camps: {
      pour: { nom: 'Jurer d\'oublier', b: { pay: 1, ram: 3, art: 3, fam: 5 },
        riposte: { qui: 'Le fils d\'une victime', t: 'Et mon père ? Qui lui rendra justice ?', e: { ram: -3, art: -2 } },
        args: [
          { ton: 'Une raison', t: 'La vengeance ramènera la guerre dans nos rues.', e: { art: 3, ram: 3 } },
          { ton: 'Une raison', t: 'La démocratie a besoin de tous ses citoyens.', e: { pay: 2, ram: 2 } },
          { ton: 'La justice', t: 'Les Trente, eux, seront jugés. Les autres jureront d\'oublier.', e: { pay: 6, ram: 1 }, repond: 1 },
          { ton: 'La colère', t: 'Cessez de pleurer vos morts !', e: { pay: -1, ram: -1 }, colere: 1 }] },
      contre: { nom: 'Juger tous leurs complices', b: { pay: 6, ram: 4, art: 1, fam: 0 },
        riposte: { qui: 'Un exilé de retour', t: 'Si nous nous vengeons, nous leur ressemblerons.', e: { ram: -3, pay: -2 } },
        args: [
          { ton: 'La justice', t: 'Pas de paix sans justice pour les morts.', e: { pay: 4, ram: 2 } },
          { ton: 'La peur', t: 'Les coupables recommenceront.', e: { art: 3, ram: 3 } },
          { ton: 'La justice', t: 'Un vrai procès pour chacun, devant des juges tirés au sort.', e: { art: 4, ram: 2, pay: 1 }, repond: 1 },
          { ton: 'La colère', t: 'Que leurs maisons brûlent !', e: { pay: 2, art: -1 }, colere: 1 }] } },
    oui: { t: 'Tous prêtent serment. Des ennemis d\'hier siègent côte à côte à l\'assemblée.', e: { d: 8, p: 14 }, f: { amnistie: 1 } },
    non: { t: 'Les procès se multiplient. Chacun a peur de son voisin, mais les victimes sont entendues.', e: { d: 3, p: -8 }, f: { amnistie: 0 } },
    fait: 'Les Athéniens jurent de ne plus rappeler les malheurs passés. Ce pardon exclut les Trente et quelques-uns de leurs hommes.', src: 'Aristote, Constitution des Athéniens, 39 et 40'
  }
};
