# 🗣️ Bibliothèque de Groupes de Parole — HDJ Santé Mentale

Cette bibliothèque rassemble **30 thèmes transdiagnostiques** et leurs **conducteurs d'animation prêts à l'emploi** (45 ou 60 min) pour animer des groupes de parole en hôpital de jour en santé mentale (hors cadre ETP formel).

- **Accès direct :** https://khalilou-59.github.io/groupes-parole-hdj/
- **Passerelles HDJ :** [🛡️ Bibliothèque ETP](https://khalilou-59.github.io/etp-hdj/) · [🎬 Bibliothèque Docu-Débats](https://khalilou-59.github.io/docu-debats-hdj/)

> ⚠️ **Règle de confidentialité (RGPD / secret professionnel) :** ce dépôt ne contient **aucune donnée patient** (uniquement des thèmes cliniques génériques, chaînes causales, questions ouvertes et repères d'animation). Le suivi des thèmes « Déjà faits » (case à cocher + date) est sauvegardé **uniquement en local dans votre navigateur** (`localStorage`). Ne jamais enregistrer de comptes-rendus nominatifs ni de notes cliniques de séance. `robots.txt` + `noindex, nofollow` actifs.

---

## Structure du dossier

- `index.html` — **Interface web de consultation et d'impression A4** (fonctionne hors-ligne en double-cliquant dessus, ou en ligne via GitHub Pages). Inclut recherche instantanée, filtres par axe clinique, par exposition émotionnelle, par vigilance HDJ, **suivi « Déjà fait » avec case à cocher, date, barre de progression et filtre `À faire / Déjà faits`**, bouton *« Piocher un thème »*, modal **Cadre du groupe** et bascule **60 min / 45 min**.
- `catalogue_parole.js` — Base de données structurée lue automatiquement par `index.html` (même sans serveur ni connexion Internet).
- `fiches/` — 30 fiches individuelles en Markdown (`01_...` à `30_...`) + `_modele_conducteur.md`.

---

## Les 5 axes cliniques (30 thèmes)

1. **Corps, rythme & quotidien** *(Doux à Modéré)* : `#01` à `#04`, `#20` à `#21` *(6 thèmes)*
2. **Émotions, pensées & charge mentale** *(Doux à Modéré)* : `#05` à `#08`, `#22` à `#24` *(7 thèmes)*
3. **Relations, limites & regard des autres** *(Modéré à Engageant)* : `#09` à `#12`, `#25` à `#27` *(7 thèmes)*
4. **Travail, identité & rétablissement** *(Engageant)* : `#13` à `#16`, `#28` à `#29` *(6 thèmes)*
5. **Médiations & brise-glace** *(Doux — médiatisé)* : `#17` à `#19`, `#30` *(4 thèmes)*

---

## Utilisation rapide avant une séance (H-10 min)

1. Ouvrir `index.html` (en ligne ou hors-ligne).
2. Filtrer par **axe**, **statut (`À faire`)** ou **niveau d'exposition** selon l'état du groupe du jour (ou cliquer sur **🎲 Piocher un thème**).
3. Vérifier l'onglet **⚠️ Vigilances & Plan B** avant de commencer.
4. Cliquer sur **🖨️ Imprimer la fiche A4** pour l'avoir sur table, puis cocher **✅ Déjà fait** après la séance.
