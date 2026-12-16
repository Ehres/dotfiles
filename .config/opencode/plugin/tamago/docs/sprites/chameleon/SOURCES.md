# Sources du caméléon

D'où vient chaque image de ce dossier, pour pouvoir la retoucher ou l'animer
avec pixler plus tard. Même règle que pour le chat
(`docs/sprites/cat/SOURCES.md`) : on garde l'identifiant du tirage, pas son
lien, et une retouche faite ici doit être refaite sur toute image éditée ou
animée depuis le tirage.

Un caméléon chibi, assis, un peu de trois quarts, la queue en spirale, tiré à
`maxColors: 16` avec des dégradés. Son œil gauche touche le bord de la tête :
une version de l'adult aux deux yeux jumeaux, de face, a été essayée et
écartée. Le dessin d'origine est gardé, et les expressions suivent ses yeux
inégaux.

L'âge se lit par la taille et la couleur : petit et jaune citron pour le
hatchling, vert vif pour le young, vert rayé d'orange pour l'adult, olive fané
et sourcils crème pour l'elder. Un premier hatchling en 32 x 32
(`gen_d0d1fd0e-341e-404e-9a48-720d946a0560`) ne faisait pas assez bébé.

Les quatre stades posent sur la ligne 31.

| Stade | Tirage | Image | Retouche locale |
| --- | --- | --- | --- |
| hatchling | `gen_75ba2e8f-e079-4cc6-9854-aca6c85c558c` | 2 | coquille d'œuf retirée : crâne redessiné dans la peau, avec une petite pointe de crête ; bouche passée en noir |
| young | `gen_8a4e740b-8b5a-41f8-963f-26ad26b5b5e3` | 2 | aucune |
| adult | `gen_304703e2-ee2a-49c2-95f5-53aacb8dfa35` | 2 | aucune |
| elder | `gen_5f518c71-cdd2-4414-8b48-0314e575ddde` | 0 | aucune |

Chaque image est recadrée avec `scripts/retouch.ts frame`. Les tirages sont
faits en 32 x 32, sauf le hatchling en 26 x 26, à `maxColors: 16`,
`transparent: true`, `count: 3`.

## Palette

Choisie à la main : la palette déduite des quatre images perdait l'orange de
l'adult et le rose des joues. Réimporter avec :

```sh
node scripts/import.ts docs/sprites/chameleon/{adult,hatchling,young,elder}.png --palette "#050819,#f3efc0,#e6f482,#ced65d,#aaab55,#9fe94a,#72cd46,#4db84b,#2f8a4c,#1f5a48,#e8aa50,#c4723c,#f2868f,#999f63,#6f7057,#3c4143"
```

`eyes.ts --check --ink 0,f` trouve les deux cadres de l'elder trop petits : il
suit l'ombre sous ses yeux, dessinée dans la même couleur.

## Prompts

**adult**

```
Adult chameleon, chibi, big round head with small crest, lime green skin with soft gradients, orange and yellow stripes, pale belly, big curled spiral tail at its side, pink blush, smile, two identical big round black eyes with white highlights, sitting, front view, full body, thick dark outline
```

**hatchling** — tiré en `26 × 26`

```
Newborn baby chameleon just hatched, super chibi, giant round head twice as big as its tiny bean body, cracked white eggshell worn on its head like a hat, pale lime yellow skin, stubby paws, tiny curled tail, pink blush, happy smile, huge round black eyes with white highlights, thick dark outline
```

**young**

```
Young chameleon, chibi, big round head with tiny crest, bright fresh green skin with soft gradients, few yellow stripes, pale belly, small curled spiral tail at its side, pink blush, smile, two identical big round black eyes with white highlights, sitting, front view, full body, thick dark outline
```

**elder**

```
Old chameleon, chibi, big round head with worn crest, faded olive grey green skin with soft gradients, pale dull orange stripes, bushy white eyebrows, curled spiral tail at its side, tiny mouth, two identical round black eyes with white highlights, sitting, front view, full body, thick dark outline
```
