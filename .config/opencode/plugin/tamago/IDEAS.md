# Tamago — idées d'évolution

Brainstorm du 2026-09-11. Aucune de ces idées n'est engagée : ce fichier sert de
backlog. Une idée retenue passe par un spec dans `docs/superpowers/specs/`
avant implémentation.

## État des lieux

Ce que Tamago fait aujourd'hui, relu le 2026-09-25 :

- Sprite en pixels 32×32 par Species et par Stage, dessiné en demi-blocs
  (`▀ ▄ █`) (`core/appearance/sprites.ts`), 5 stades pilotés par le Growth,
  l'XP fois le Pace de la Species (`core/career/stage.ts`) : egg → hatchling
  → young → adult → elder.
- 6 activités de session (`core/moment/session.ts`) : idle, thinking, working,
  waiting, hurt, sleeping. Animation des yeux et d'une "marque" à côté de la
  tête.
- Transitions et comptage purs (`core/moment/transition.ts`,
  `core/career/count.ts`), translator SDK → événements internes ciblés par
  session (`adapter/translate.ts`), persistance multi-instances avec lock et
  rename atomique (`adapter/store.ts`, `core/career/career.ts`).
- Trois surfaces Solid : sidebar (`view/sidebar.tsx`, slot `sidebar_footer`),
  carte et bestiaire en dialogues (`view/card.tsx`, `view/bestiary.tsx`), sur les
  composants partagés `view/sprite.tsx`, `view/portrait.tsx`,
  `view/dialog.tsx` et le thème en contexte (`view/theme.tsx`). Un toast à
  chaque évolution.
- Le shell ne fait que câbler (`index.tsx`) : miroir Window → signaux,
  boucles de tick et de flush, actions, dialogues, palette et slots vivent
  dans `shell/`, seule couche qui touche `api.*` et les timers.
- 20 Species tirées à l'éclosion et stockées, chacune entière (Modifiers,
  quatre corps, Signature) dans `core/creature/species/<rarity>.ts`, réunies
  par `core/creature/catalog.ts` ; le Pace de la Rarity ralentit le Growth
  (`core/career/stage.ts`) ; œuf commun à toutes ; Cue `hatched` et toast de
  révélation. La Luck des elders du Roster penche le tirage
  (`core/creature/luck.ts`).
- Feuille de huit Stats dérivée de `hatchedAt` et de la Species
  (`core/creature/sheet.ts`), qui donne le Temperament et le Behavior ;
  Vocation à partir de `young` (`core/creature/character.ts`).
- Roster de plusieurs Careers sur la machine, une active, Switch et hatch
  depuis la palette (`core/roster/roster.ts`, `adapter/store.ts`).
- Toutes les phrases lues par l'utilisateur vivent dans `core/text/` ; les
  vues et le shell n'en tiennent aucune.

Compteurs persistés dans `Career` : sessions, prompts, tools par kind
(read/edit/bash/other), filesEdited, errors, questions, plus hatchedAt,
species, name (avec sa date) et picks (vide tant qu'aucun Milestone n'existe).

## Ce que l'API OpenCode 1.18 offre et qu'on n'utilise pas

Source : `@opencode-ai/plugin/dist/tui.d.ts` et `@opencode-ai/sdk` v2. Relu le
2026-09-19 : ce qui a servi depuis a quitté la liste.

- `api.state.session` : `todo(id)`, `diff(id)` (fichiers modifiés avec
  additions/deletions), `status(id)`, `permission(id)`, `question(id)`,
  `messages(id)`. Permet de réagir à l'état de session sans lire le contenu
  des prompts. Seul `get(id)` sert aujourd'hui, pour le parent d'une session
  et le dossier du footer.
- `api.ui.DialogAlert` et `DialogSelect` : écrans modaux encore inutilisés ;
  `DialogConfirm` (hatch), `DialogPrompt` (rename) et la stack `api.ui.dialog`
  servent déjà.
- `api.attention.notify` et `api.attention.soundboard.registerPack` :
  notifications système et sons personnalisés.
- `api.keymap.registerLayer` sert pour les commandes de la palette, mais
  aucune liaison clavier (`bindings`) n'est posée.
- Slots non utilisés : `session_prompt_right`, `home_prompt_right`,
  `sidebar_content`, `app_bottom`, `home_footer`.
- Événements SDK intéressants non souscrits :
  `session.next.reasoning.started/ended`, `session.next.step.failed`,
  `vcs.branch.updated`, `lsp.updated`, `file.watcher.updated`. Les autres de
  la liste d'origine (`todo.updated`, `session.diff`, `session.compacted`,
  `session.next.retried`, `question.asked`) sont souscrits depuis.

## Idées

### 1. Bulle de dialogue

**Fait le 2026-09-14**, templates locaux et mode muet, voir
`docs/superpowers/specs/2026-09-14-tamago-bubble-design.md`. La variante LLM
ci-dessous reste une idée.

Une bulle ASCII à côté du sprite dans la sidebar, avec une queue vers la tête :

```
   .---.      .------------------.
  ( o o )  o (  Tu me laisses ?   )
   \ ^ /      '------------------'
    '-'
```

Deux sources possibles pour le texte.

**Templates locaux, zéro LLM (recommandé en première étape).** Des phrases par
activité et par événement, choisies au hasard avec un cooldown. Exemples :

| Déclencheur                              | Exemple de phrase          |
| ---------------------------------------- | -------------------------- |
| `permission_asked`                       | "Tu me laisses ?"          |
| 3 `tool_failed` en 30 s                  | "Ça s'acharne..."          |
| `session.compacted`                      | "J'ai la tête vide"        |
| réveil après `sleeping`                  | "Mmh ? Déjà ?"             |
| diff de session > N fichiers             | "C'est un gros chantier"   |
| tous les todos cochés                    | "Et voilà."                |
| évolution                                | "Je me sens... différent." |

Avantages : aucun coût, aucune latence, aucune fuite de contenu.

**Génération LLM via `api.client`.** Comme Claude Buddy. Coût en tokens et
risque d'envoyer du contexte. À réserver éventuellement à `session_idle`, avec
un résumé agrégé (compteurs, nombre de fichiers) et jamais le texte des
messages.

Décisions à prendre : durée d'affichage (opencode-pets utilise 5 s), fréquence
maximale (une bulle toutes les 10 s), retour à la ligne selon la largeur de la
sidebar, mode muet persistant via `api.kv`.

### 1b. Réponse à la permission

**Fait le 2026-09-15.** Cues `granted` et `denied`, fenêtre de 30 s, une
réponse par question, seulement si la bulle « May I? » est réellement sortie.

Quand Tamago a demandé « May I? » et que l'utilisateur répond dans les 30 s,
une seconde bulle répond à la réponse : `granted` (« Thanks! », « On it. »)
sur `once`/`always`, `denied` (« Oh. Okay. », « Fair enough. ») sur `reject`.

- `permission_replied` gagne `granted: boolean` ; `permission.replied` porte
  déjà `reply: "once" | "always" | "reject"`.
- Deux Cues de priorité 2 pour remplacer la bulle « May I? » malgré la
  fenêtre de silence ; sans question posée récemment, aucune réponse, donc pas
  de bulle à chaque permission.
- Touche `core/moment/events.ts`, `core/speech/voice.ts`, `adapter/translate.ts` et leurs
  tests ; rien dans `index.tsx` ni les vues.

### 2. Personnalité et nom

**Fait le 2026-09-15**, voir `docs/superpowers/specs/2026-09-15-tamago-character-design.md`.
Deux traits calculés, jamais stockés : Temperament par hash de `hatchedAt`,
Vocation (Craft par table de poids, Stance par ratio questions / prompts) à
partir de `young`. Surfaces : bulles, pet, carte. La sidebar ne change pas.

Aujourd'hui `name` vient des options du plugin. Tirer un tempérament à
l'éclosion (sarcastique, encourageant, stoïque) qui filtre les templates de la
bulle, stocké dans `career.json`.

Variante sans aléatoire : la personnalité dérive des compteurs réels.

- `bash` domine → "hacker"
- `read` domine → "bibliothécaire"
- `edit` domine → "scribe"
- ratio erreurs élevé → "cicatrisé"

Référence : Claude Buddy utilise 5 stats (DEBUGGING, PATIENCE, CHAOS, WISDOM,
SNARK) tirées de façon déterministe depuis l'id utilisateur, et un nom plus une
personnalité générés une fois par LLM puis persistés.

Le pet (idée 6) est le premier endroit où le tempérament se voit : chaque
tempérament a sa propre famille de réactions.

### 3. Évolutions ramifiées

**Abandonnée le 2026-09-16.** La Species (idée 12) est la seule chose qui
dessine le corps ; deux systèmes qui redessinent le corps ne cohabitent pas.
Le Craft s'exprime par la voix et la carte, éventuellement par une marque,
jamais par la forme.

### 4. Accessoires et rareté

Un chapeau ou une aura débloquée à des jalons : 1 000 outils, 100 sessions,
première session après minuit. Rendu sur la ligne 0 du sprite, à la place de la
marque actuelle.

Préalable posé le 2026-09-15 (audit) : la ligne 0 porte déjà la marque
d'Activity et le cœur du pet, et une `Frame` est une liste de chaînes
monochromes. Avant les accessoires, passer la `Frame` en segments typés (corps,
yeux, marque, accessoire) dans `core/appearance/sprites.ts`, rendus par `view/portrait.tsx`
et `view/card.tsx`. Refactor différé : rien ne le demande tant que 4 ou 10 n'est
pas retenu.

Référence : Claude Buddy a 8 chapeaux gatés par rareté (Common 60 %, Uncommon
25 %, Rare 10 %, Epic 4 %, Legendary 1 %) et une variante "shiny" à 1 % avec
shimmer arc-en-ciel. Ici on préférerait un déblocage par achievements plutôt
que par tirage.

### 5. Achievements et streaks

`Career` a déjà tous les compteurs. Ajouter `lastSeenDay`, `streak`, et une
liste d'achievements débloqués avec toast à l'obtention.

Candidats :

- "Night owl" : session après minuit
- "Centurion" : 100 prompts
- "Marathon" : session > 1 h
- "Polyglotte" : 5 extensions de fichiers différentes (nécessite d'observer
  `file.edited`)
- "Phénix" : 10 erreurs dans une session puis session idle sans erreur
- "Tool master" : tous les kinds utilisés

Attention : `core/career/career.ts` doit gérer l'union des achievements et le max des
streaks lors du merge multi-instances, ce qu'il ne fait pas aujourd'hui.

Référence : l'issue Claude Code #59081 propose streaks quotidiens, badges,
événements saisonniers et un "journal" hebdomadaire écrit par le pet.

### 6. Interaction directe (commandes)

Via `api.keymap.registerLayer`, dans la palette. **`mute`, `card` et `pet`
faits le 2026-09-15.** Le pet n'est pas une Bubble : la bulle est la voix de
la session, le pet vient de l'utilisateur, donc il se voit sur le sprite
lui-même (yeux `^ ^` et `♥` à la place de la marque, 2 s, dans toute la
fenêtre). La carte montre l'identité seule : sprite, stade, XP, âge, barre.
Les compteurs détaillés n'intéressent pas. **`rename` fait le 2026-09-15** :
le Nom vit dans la Career (`name: { value, at }`), le plus récent gagne au
merge, ce qui reste commutatif.

- ~~`tamago.pet`~~ : cœur flottant 2 s au-dessus du sprite (comme `/buddy pet`).
  Geste d'interaction pur, décidé le 2026-09-15 : il ne compte rien et ne
  change rien à la Career, Tamago n'ayant aucun besoin à satisfaire. Sa valeur
  vient de la réaction, qui doit varier selon le tempérament (idée 2) : le pet
  devient la manière de découvrir qui est son Tamago. Sans personnalité, une
  réaction unique suffit pour poser le geste.
- ~~`tamago.card`~~ : carte d'identité (sprite, stade, XP, âge). Les
  achievements s'y ajouteront avec l'idée 5.
- ~~`tamago.rename`~~ : `DialogPrompt`, nom stocké dans `career.json`
- ~~`tamago.mute`~~ : bulle silencieuse
- ~~`tamago.reset`~~ : remplacé par ~~`tamago.hatch`~~ et ~~`tamago.switch`~~,
  faits le 2026-09-16 (idée 12, lot 2). On n'efface jamais une Career : on en
  éclot une nouvelle à côté, si tous les Tamago de la machine sont elder.

Excellent rapport valeur/effort après la bulle.

### 7. Réactions plus fines aux événements

Enrichir le reducer et le translator :

- `question.asked` → activité "curious", yeux `? ?` (le compteur et l'attente
  existent depuis l'idée 2 ; reste la bulle)
- `session.next.retried` → activité "dizzy", yeux `@ @`
- `session.compacted` → bâillement bref
- `todo.updated` avec tout coché → célébration courte
- `session.next.reasoning.started` → "thinking" plus fiable que `prompt_sent`
- `vcs.branch.updated` → petit clin d'œil

Animations de transition : un flash `*` autour du sprite à l'évolution au lieu
du seul toast. Une animation d'éclosion au premier lancement.

### 8. Vue home enrichie

**Abandonnée le 2026-09-25.** La vue home a été supprimée (plus de
`view/home.tsx`, plus de slot `home_bottom`) : un journal enrichi
demanderait d'abord une surface pour l'accueillir.

### 9. Sons et notifications

`api.attention.soundboard.registerPack` permet un pack : bip d'éclosion, cri à
l'erreur, ronflement à l'endormissement. À limiter à l'évolution et à
`permission_asked` pour ne pas agacer. Respecter `tuiConfig.attention.enabled`.

### 10. Rendu et couleur

**Couleur : fait le 2026-09-25**, voir
`docs/superpowers/specs/2026-09-25-tamago-sprite-engine-design.md`. Chaque
Species a désormais sa propre Palette indexée, jusqu'à seize couleurs : un
pixel du corps, des yeux et d'un accessoire peuvent déjà être trois couleurs
différentes, en plus de la teinte que l'Activity applique par-dessus.

Reste ouvert : les stades supérieurs pourraient utiliser des caractères de
dessin de boîte, avec repli ASCII si nécessaire. Même préalable que l'idée 4 :
la `Frame` en segments.

### 11. Gamification : Milestones, Draws, Picks et Traits

Direction posée le 2026-09-15, précisée le même jour, voir `CONTEXT.md` et
`docs/superpowers/specs/2026-09-15-tamago-milestones-design.md`. Pas de run
par OpenCode session : une session n'a pas de fin, n'est pas comparable à une
autre et s'ouvre gratuitement.

**Le drift.** Le deck-building a été abandonné comme forme : sans run, une
carte n'a nulle part où être jouée et devient un badge. Ce qu'on garde du
genre, c'est le choix « 1 parmi 3 » et les synergies ; ce qu'on laisse, c'est
la collection comptée. Une collection, si elle revient, ce sera plusieurs
Tamago sur une machine.

**Fondations faites le 2026-09-15**, tables vides, runtime inchangé :

- `Career.picks` : un Pick par Milestone, `{ trait, at }`, le plus ancien gagne
  au merge (`core/career/pick.ts`, miroir inversé de `latest()`).
- `core/choices/milestone.ts` : Milestones calculés depuis les compteurs, par Stage ou
  par mesure (sessions, prompts, filesEdited, questions, tools, xp ; jamais
  errors).
- `core/choices/trait.ts` : Traits tenus et éligibles, synergies par `needs`.
- `core/choices/draw.ts` : Draw déterministe (FNV-1a sur `hatchedAt:milestone`,
  mulberry32, Fisher-Yates), `pending` pour la file des Milestones à offrir.

**Boucle des choix faite le 2026-09-21**, voir
`docs/superpowers/specs/2026-09-21-tamago-choices-design.md`. Quatre
Milestones, un par Évolution : hatchling, young, adult, elder. À chacun, un
Draw de trois Traits au plus parmi six, en trois familles de deux où le
second a besoin du premier : `hardy` et `unshaken`, `proud` et `boastful`,
`watchful` et `restless`. `tamago.choose` garde un Trait d'un Draw pending,
sa description dit combien de choix attendent ; le Pick voyage comme un
rename, affiché tout de suite, flushé sur disque, le plus ancien gagnant
entre fenêtres au merge. Chaque Pick marque le sprite d'un caractère. Au-delà,
un Trait prend des Cues existants, les disant lui-même pendant que la Species
et le Temperament s'y taisent, ou ouvre des Cues qui n'existaient pas :
une branche qui change, un worktree qui devient prêt, des fichiers qui
bougent hors session. Un treizième Cue, `choice`, dit qu'un choix attend :
il parle au premier calme après l'Évolution et une fois l'heure au plus,
le badge après le Nom étant le rappel permanent. La carte liste les Traits
tenus.

**Reste à faire**, dans cet ordre :

- Les Milestones par compteur (sessions, prompts, tools, etc.) plutôt que par
  seule Évolution.
- Les Milestones par événement (« premier bash après minuit »), non dérivables
  des compteurs : une map `reached` fusionnée par plus ancienne date, même forme
  que `picks`.
- D'autres Traits.
- Contraintes qui tiennent : pas de mort, jamais de retrait sur la Career,
  aucun Trait n'est une punition, pas de lecture de contenu, merge commutatif,
  pas de re-roll.

### 12. Species : créatures, rareté, roster et feuille de caractère

Brainstorm du 2026-09-15 et 2026-09-16. Une **Species** est ce qu'un Tamago
est, décidée à l'éclosion, jamais changée : un corps par Stage à partir de
hatchling (l'œuf est commun et ne révèle rien), une **Rarity** parmi common,
uncommon, rare, epic, legendary qui fixe le poids de tirage (60 / 25 / 10 /
4 / 1 au brainstorm ; expédié en 65 / 25 / 10 / 0 / 0 sur un premier œuf, la
Luck des elders ouvrant epic et legendary, voir `core/creature/luck.ts`)
et le **Pace** (1 / 0,8 / 0,5 / 0,4 / 0,25) : plus rare, plus lent à
grandir, jamais l'inverse, pour que le commun ne soit pas la punition de la
majorité. La Species est stockée dans la Career pour qu'ajouter une Species
ne réassigne jamais un Tamago existant ; une Career sans Species est le
`cat` de référence. Pas de re-roll : la seule façon d'avoir une autre Species
est un nouvel œuf, donc une nouvelle Career.

Quatre lots :

1. **Species visuelle**, **fait le 2026-09-16**, voir
   `docs/superpowers/specs/2026-09-15-tamago-species-design.md`. Table,
   tirage, stockage, Pace, Sprites de cat / owl / dragon, révélation à
   hatchling. Seul, il ne se voit qu'à une nouvelle éclosion.
2. **Roster**, **fait le 2026-09-16**, voir
   `docs/superpowers/specs/2026-09-16-tamago-roster-design.md`. L'active
   reste dans `career.json`, les Tamago au repos dans
   `roster/<hatchedAt>.json` sous le même verrou ; un Delta crédite la Career
   sous laquelle il a été gagné ; `tamago.hatch` (porte : au plus un Tamago
   sous elder) et `tamago.switch`. Rend le lot 1 jouable et donne un sens à
   la Rarity.
3. **Feuille de caractère**, **fait le 2026-09-17**, voir
   `docs/superpowers/specs/2026-09-17-tamago-character-sheet-design.md`. Huit
   Stats de 0 à 10 tirées depuis `hatchedAt` (`core/creature/sheet.ts`) : quatre Stats
   Temperament lues au maximum, quatre Stats de comportement lues en valeur,
   energy (`sleepMs`, `fastMs` / `slowMs`), chatter (`quietMs`, `bubbleMs`),
   sensitivity (`hurtMs`, `streakCount`), patience (`longWorkMs`), par un
   facteur 2^((v − 5) / 5) : moitié à 0, double à 10, `MEDIAN` à 5
   (`core/creature/behavior.ts`). La Species ajoute ses Modifiers (owl : stoic +2,
   cheerful −1, energy −2, chatter −1, patience +2 ; dragon : sarcastic +3,
   sensitivity −2, energy +2 ; cat : aucun). À Modifiers nuls, la Sheet
   redonne le Temperament historique. La carte montre les quatre Stats de
   comportement en barres.
4. **Enrichissements**, en quatre sous-lots :
   - 4a **Signature par Species**, **fait le 2026-09-17**. Chaque Species
     possède ses phrases (`core/creature/species/<rarity>.ts`). Depuis 4b, la
     Signature couvre les douze Cues et la voix tire un registre à chaque
     Cue : la Species 70 %, un Temperament au poids de sa Stat 25 %, le
     neutre 5 % ; à l'éclosion, c'est la Species qui parle.
   - 4b **Bestiaire, Luck et registres**, **fait le 2026-09-18**, voir
     `docs/superpowers/specs/2026-09-17-tamago-bestiary-design.md`. Vingt
     Species en 6/6/4/3/1 avec Modifiers, corps et Signature complète. Luck :
     les elders du Roster pèsent sur la Rarity du prochain œuf
     (`core/creature/luck.ts`), un premier œuf ne donne ni epic ni legendary.
   - 4c **vue du Roster**, **fait le 2026-09-18**, voir
     `docs/superpowers/specs/2026-09-18-tamago-roster-view-design.md`. La
     commande `roster` remplace `switch` : tous les Tamago de la machine,
     l'actif d'abord, la carte du surligné dessous, Entrée sur un Tamago au
     repos le fait passer devant. « Collection » est évité : le glossaire
     réserve Roster.
   - 4d œuf teinté par Rarity : **abandonné le 2026-09-18**. La Rarity
     s'apprend à l'éclosion, seulement ; l'œuf ne révèle rien, et c'est une
     règle, pas un manque.
   - Gardées pour plus tard, dictées le 2026-09-17 : revoir les sprites et
     leur affichage dans la barre latérale, dimensions comprises — **fait le
     2026-09-25**, voir
     `docs/superpowers/specs/2026-09-25-tamago-sprite-engine-design.md`
     (canvas 32 x 32, Palette indexée par Species, import PNG). Reste
     ouvert : du loot et des accessoires (lunettes, chapeau, baguette,
     badges) gagnés puis portés par le sprite, sur la Frame en segments —
     ils pendront désormais des Anchors que ce lot introduit (`head`, etc.)
     plutôt que de supposer une tête à place fixe dans toutes les Species :
     une tête est déclarée, non plus supposée.

   - 4e **Bestiaire**, **fait le 2026-12-29**. Il remplace la vue du Roster par
     un dialogue à deux onglets : les vingt Species, en silhouette jusqu'à
     l'éclosion, avec les Stages déjà atteints ; et « Mes Tamagos », qui garde
     la liste et le Switch. Tout se déduit du Roster, sans rien stocker
     (`core/roster/bestiary.ts`). Reste une idée : une récompense à la
     découverte d'une Species.

Contraintes qui tiennent : aucune Species n'est une punition, pas de lecture
de contenu, merge commutatif, pas de re-roll, jamais de retrait sur la Career,
donc jamais de suppression d'une Career du roster.

### 13. Language : anglais et français

**Fait le 2026-09-24**, voir
`docs/superpowers/specs/2026-09-23-tamago-language-design.md`. Tout ce que
l'utilisateur lit — bulles, carte, roster, palette, toasts, dialogues,
moods — se dit en anglais ou en français, une Language par machine, jamais
par Career. Choisie dans la palette (`tamago.language`, mémorisée via
`api.kv`) ou par défaut via `options.language`. Elle change comment une
chose est dite, jamais ce qui est dit ni qui le dit : une même occurrence
d'un Cue tire la même phrase dans les deux langues. Chaque Phrase du corpus
porte désormais `en` et `fr` obligatoires (environ 1 000 phrases écrites),
et la Species porte un genre pour l'accord ; une phrase française n'est
jamais écrite deux fois dans le catalogue.

### 14. Sprites 32 × 32 : les dessins et les dialogues

**Fait le 2026-12-18.** Le moteur (spec
`docs/superpowers/specs/2026-09-25-tamago-sprite-engine-design.md`) est
fusionné, et les vingt espèces ont leurs quatre stades dessinés en 32 × 32,
avec leurs propres expressions. Méthode, réglages et prompts dans
`docs/sprite-prompts.md` ; les PNG sources et leurs tirages dans
`docs/sprites/<espèce>/`.

Le fixture `DIALOG` est passé de 26 à 33 lignes, la hauteur de la carte la plus
haute (quatre Traits). Le vrai dialogue `xlarge` fait 116 colonnes et grandit
avec son contenu, sous une marge d'un quart du terminal. Reste ouvert :

- ~~Le roster sans limite.~~ **Fait le 2026-12-29** : la liste montre seize
  lignes à côté du sprite et défile avec le curseur, l'onglet donne la position.
  Le dialogue est `centered` (option de `api.ui.dialog.set`), ce qui rend le
  quart de marge aux terminaux bas ; la carte ne l'est pas encore.
- **Des « Zzz » sur le sprite endormi.** Aujourd'hui une créature qui dort a les
  yeux fermés (`sleeping`) et un sprite assombri (`TINT` dans
  `view/sprite.tsx`), rien au-dessus de la tête. Un petit motif de Z en pixels,
  peint comme le cœur de la caresse au-dessus de l'ancre `head` (les cinq
  lignes y sont déjà garanties libres), dans une couleur du thème : une
  fonctionnalité du moteur, pour toutes les espèces à la fois. Commencer fixe :
  la cadence `sleeping` n'a pas de `frame` exprès, pour qu'une créature
  endormie ne coûte rien, et des Z qui montent la réveilleraient.

## Ordre recommandé

1. ~~Bulle avec templates locaux, plus mode muet.~~ Fait.
1b. ~~Réponse à la permission.~~ Fait.
2. ~~Commandes dans la palette : pet, card, mute, rename.~~ Fait.
3. ~~Species visuelle (idée 12, lot 1).~~ Fait.
4. ~~Roster (idée 12, lot 2).~~ Fait.
5. ~~Feuille de caractère (idée 12, lot 3).~~ Fait.
6. ~~Gamification (idée 11) : le premier Milestone et le `DialogSelect` ; les
   Traits de Voice s'écriront contre la feuille.~~ Fait.
7. ~~Language : anglais et français (idée 13).~~ Fait.
8. ~~Mesurer le dialogue `xlarge`, régler le débordement de la carte,
   fusionner la branche `tamago-sprite-engine` (idée 14).~~ Fait.
9. ~~Dessiner les vingt espèces en 32 × 32 (idée 14).~~ Fait.
10. Achievements et streak, avec le journal (idée 8), après une semaine d'usage
   réel des Species.
11. Enrichissements Species (idée 12, lot 4), accessoires et couleur (idées 4
   et 10) sur la `Frame` en segments.

## Références

- Claude Buddy mechanics : https://claudefa.st/blog/guide/mechanics/claude-buddy
- Claude Code /buddy (DEV) : https://dev.to/raxxostudios/claude-code-buddy-the-terminal-tamagotchi-that-broke-the-internet-2lgj
- usik/tamagotchi (soins, 6 stades, branches, hooks agents) : https://github.com/usik/tamagotchi
- opencode-pets (bulles contextuelles, moods depuis SSE) : https://github.com/varoyik/opencode-pets
- Claude Code issue #59081, compagnon adaptatif : https://github.com/anthropics/claude-code/issues/59081
- opencode-better-sidebar (exemples de plugins TUI) : https://github.com/streetturtle/opencode-better-sidebar
- OpenCode issue #28902, slots TUI : https://github.com/anomalyco/opencode/issues/28902
