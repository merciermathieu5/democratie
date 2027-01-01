# Demokratia

Jeu sérieux d'histoire, 1re secondaire. Réalité sociale : « Une première expérience de démocratie » (Athènes).
Conception : Mathieu Mercier.

L'élève joue une famille d'orateurs, de 594 à 403 av. J.-C. Il ne gouverne pas : il prend la parole, et l'assemblée vote.

## Jouer

Ouvrir `index.html`. Tout est dans ce seul fichier, et le jeu fonctionne hors ligne. La partie est gardée sur l'appareil.

## Contenu : 5 actes, 26 moments et un bilan

1. La naissance : les dettes (Solon), la garde de Pisistrate, les tribus de Clisthène, les institutions
2. Face aux Perses : l'entrée de la Pnyx, Marathon, l'argent des mines, l'ostracisme, Salamine, l'alliance de Délos
3. L'âge d'or : l'Aréopage, le salaire des juges, le tirage au sort, les chantiers, le tribunal, le marché
4. La guerre : Samos, Sparte, la maladie, Mytilène, la loi de 451, la Sicile
5. La chute et le retour : les Quatre-Cents, la reddition, les Trente, l'amnistie

Bilan : relier ses choix à leurs effets, comparer Athènes et le Québec, puis imprimer une page pour discuter en classe.

Trois niveaux : Apprenti, Orateur, Stratège. On peut aussi commencer par l'acte de son choix.

## Ce qui est historique et ce qui ne l'est pas

Les encadrés « Dans les faits » et les dates viennent des sources nommées dans le jeu (bouton Sources). Les mains levées, les jauges, les coûts, les dés de bataille et les paroles de la foule sont des règles de jeu ou sont inventés.

## Modifier

Les textes sont dans `sources/votes.js` et `sources/moments.js`. Ensuite : `cd sources`, puis `python3 batir.py`.
`node sim.js` simule des milliers de parties pour vérifier l'équilibre.

L'ancienne version (24 décisions) reste dans l'historique, sous l'étiquette `ancienne-version`.
