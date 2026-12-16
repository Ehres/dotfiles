# Sources du fantôme

D'où vient chaque image de ce dossier, pour pouvoir la retoucher ou l'animer
avec pixler plus tard. Même règle que pour le chat
(`docs/sprites/cat/SOURCES.md`) : on garde l'identifiant du tirage, pas son
lien, et une retouche faite ici doit être refaite sur toute image éditée ou
animée depuis le tirage.

Un fantôme chibi, de face, aux quatre stades : un drap d'une seule pièce, tiré
à `maxColors: 16` avec des dégradés. Un premier young
(`gen_6dbd0ddb-d762-4273-8272-5000841e2fe9`) a été écarté : sa tête ronde
posée sur un cou n'avait plus la silhouette du drap.

L'âge se lit par la taille et la couleur : petite flamme bleu glacé pour le
hatchling, bleu pâle aux ombres pervenche pour le young, blanc lavande pour
l'adult, mauve fané et sourcils blancs pour l'elder.

Les quatre stades posent sur la ligne 31.

| Stade | Tirage | Image | Retouche locale |
| --- | --- | --- | --- |
| hatchling | `gen_206f3f1b-f7a7-4150-ab23-fbd4fa877414` | 1 | yeux redessinés en 3 x 4, joues, contour du bas refermé |
| young | `gen_db0d77a6-0932-4428-a285-732d87d3df49` | 2 | yeux redessinés en 4 x 5, joues, sourire de quatre pixels |
| adult | `gen_9df1c5b5-84ae-4126-8f5f-4573eb90e277` | 2 | yeux redessinés en 4 x 5, joues, contour refermé en haut et en bas, pixels bordeaux du contour passés en noir |
| elder | `gen_2a1b998f-7c81-4345-be82-1e40d9668e3b` | 0 | yeux redessinés en 4 x 5 avec reflet, sourcils épaissis, petite bouche, pixels isolés effacés |

Sur les quatre, les deux yeux sont identiques et leur reflet est du même côté.
Chaque image est ensuite recadrée avec `scripts/retouch.ts frame`. Tous les
tirages sont faits à `maxColors: 16`, `transparent: true`, `count: 3`.

## Palette

Choisie à la main : la palette déduite des quatre images donnait à l'adult le
bleu glacé des petits. Réimporter avec :

```sh
node scripts/import.ts docs/sprites/ghost/{adult,hatchling,young,elder}.png --palette "#07051f,#ecf1f6,#dcf8fb,#b7e9f0,#87c5e3,#dfd5ef,#c0adde,#a68dcb,#b6aff8,#7675bf,#c8b7c9,#a48ea7,#7a6282,#524061,#2f2546,#f39bc0"
```

Le blanc du reflet est aussi la peau de l'adult : mesurer les yeux avec
`--ink 0,e`, sans le `1`.

## Prompts

**adult**

```
Adult ghost, chibi, big round head flowing into a wide wavy sheet body with a curled trailing tail, pearly white with soft lavender gradients, pink blush, tiny smile, two identical big round black eyes with white highlights, front view facing the viewer, full body, thick dark outline
```

**hatchling**

```
Baby ghost, extremely chibi, small round wisp like a soft flame with a tiny curl on top, pale bluish white with soft gradients, no arms, tiny wavy bottom edge, pink blush, two identical huge round black eyes with white highlights, front view facing the viewer, full body, thick dark outline
```

**young**

```
Young ghost, chibi, one rounded bedsheet shape, head and body in one piece, short wavy hem, tiny stubby arms, small curled tail, luminous pale blue white with soft lavender gradients, pink blush, tiny smile, identical big round black eyes with white highlights, front view, full body, thick dark outline
```

**elder**

```
Old ghost, chibi, big round head flowing into a wide sheet body with torn ragged edges, faded greyish lavender with soft gradients, bushy white eyebrows, curled trailing tail, two identical round black eyes with white highlights, front view facing the viewer, full body, thick dark outline
```
