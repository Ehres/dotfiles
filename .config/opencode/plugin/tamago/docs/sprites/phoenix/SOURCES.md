# Sources du phénix

D'où vient chaque image de ce dossier, pour pouvoir la retoucher ou l'animer
avec pixler plus tard. Même règle que pour le chat
(`docs/sprites/cat/SOURCES.md`) : on garde l'identifiant du tirage, pas son
lien, et une retouche faite ici doit être refaite sur toute image éditée ou
animée depuis le tirage.

Un phénix chibi, de face, au plumage de flammes, tiré à `maxColors: 16` avec
des dégradés. Aucun des quatre dessins n'est retouché : le propriétaire a
préféré l'adult d'origine à toutes les versions aux yeux redessinés.

L'âge se lit par la silhouette : poussin doré à une seule flamme pour le
hatchling, grosse tête et ailes levées pour le young, ailes déployées pour
l'adult, corps lourd, ailes repliées et sourcils gris pour l'elder.

Les quatre stades posent sur la ligne 31.

| Stade | Tirage | Image | Retouche locale |
| --- | --- | --- | --- |
| hatchling | `gen_7f569b3f-731b-435d-8e25-ffed2acfc32f` | 2 | aucune |
| young | `gen_85198a1a-139c-41ee-b8ef-1650ac8b8aed` | 2 | aucune |
| adult | `gen_54dcbd1d-7c9d-4978-91f2-376995120eb2` | 1 | aucune |
| elder | `gen_6c00ffff-b54b-4dee-a9a2-09db0e6de7f3` | 2 | aucune |

Chaque image est recadrée avec `scripts/retouch.ts frame`. Tous les tirages
sont faits à `maxColors: 16`, `transparent: true`, `count: 3`.

## Les elders écartés

- **Cendre sombre, tête minuscule** (`gen_5b5fa5d2-53d6-45d3-8d2b-c6b51993ff74`).
- **Argent et crème** (`gen_72f4e3e9-d4b0-42a3-8d82-4af3e503a7a3`) : trop
  blanc, et rien de vieux dans la forme.
- **Voûté, ailes en cape** (`gen_42d5ed38-97cc-4d37-9234-0cdcb578eadf`, puis
  `gen_06a000d3-e295-4360-aa7b-38ff4fbb100e`) : l'allure plaisait, mais on n'y
  reconnaissait pas une tête.
- **Visage doré lisse sur un corps sombre**
  (`gen_01e0b9b4-9ac3-4428-8c94-adadf00ff75f`) : la tête n'allait pas avec le
  corps.

Ce qui a marché : demander le **même plumage de la tête à la queue**.

## Palette

Choisie à la main : la palette déduite des quatre images n'avait pas de blanc
pour le reflet du hatchling. Réimporter avec :

```sh
node scripts/import.ts docs/sprites/phoenix/{adult,hatchling,young,elder}.png --palette "#0c0613,#931116,#bd1b11,#e45a16,#f6a622,#3a0717,#dc300e,#fad039,#ee7b16,#cb6748,#fdf073,#640919,#e8996f,#f6bf89,#f3efe2,#827575"
```

## Prompts

**adult**

```
Adult phoenix, chibi, round body, flame shaped crest, vivid red orange feathers with soft gradients to gold, small wings spread wide with fiery tips, long glowing flame tail feathers, golden beak, two identical big round black eyes with white highlights, front view, full body, thick dark outline
```

**hatchling**

```
Baby phoenix chick, extremely chibi, giant round fluffy head on a tiny body, golden yellow and orange flame down with soft gradients, one small flame on its head, tiny stubby wings, small golden beak, two identical big round black eyes with white highlights, front view, full body, thick dark outline
```

**young**

```
Young phoenix, chibi, big round head, bright orange and red flame feathers with soft gradients to gold, small flame crest, short wings raised, short curled flame tail, small golden beak, two identical big round black eyes with white highlights, front view, full body, thick dark outline
```

**elder**

```
Elderly phoenix, chibi, big round head blending into a plump round body, same faded red orange feathers from head to tail with soft gradients to gold, droopy flame crest, grey eyebrows, wings drooping like a cloak, flame tail on the ground, round black eyes, front view, full body, thick dark outline
```
