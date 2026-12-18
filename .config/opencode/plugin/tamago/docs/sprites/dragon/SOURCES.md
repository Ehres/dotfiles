# Sources du dragon

D'où vient chaque image de ce dossier, pour pouvoir la retoucher ou l'animer
avec pixler plus tard. Même règle que pour le chat
(`docs/sprites/cat/SOURCES.md`) : on garde l'identifiant du tirage, pas son
lien, et une retouche faite ici doit être refaite sur toute image éditée ou
animée depuis le tirage.

Écailles cramoisies, ventre et cornes dorés, tiré à `maxColors: 16` avec des
dégradés. Le hatchling, le young et l'adult sont de face, en pied. L'elder est
un gros plan de profil sur la tête et le cou, le corps coupé par le bas : la
seule légendaire est devenue trop grande pour l'écran. Son âge se lit aux
longues cornes et à la barbe dorée.

Les quatre stades posent sur la ligne 31.

| Stade | Tirage | Image | Retouche locale |
| --- | --- | --- | --- |
| hatchling | `gen_5f824b79-2739-4561-ad9c-f1d9ae79d816` | 0 | aucune |
| young | `gen_78799c9b-4201-4f7f-8c4f-768df9228abc` | 1 | aucune |
| adult | `gen_0ba37db7-077a-4c10-be45-d944765a7107` | 2 | œil droit refait en miroir du gauche |
| elder | `gen_ec18aab2-d3da-49cf-bf9e-5c1df1e26c2d` | 2 | retourné de gauche à droite |

Chaque image est recadrée avec `scripts/retouch.ts frame`. Les colonnes 10 à 12
des lignes 8 à 10 du tirage adult sont recopiées en miroir autour de la colonne
14 : pixler n'avait dessiné qu'un œil net. L'elder est retourné en entier pour
regarder à gauche, vers le reste de l'écran. Aucun pixel n'est repeint à la main.
Tous les tirages sont faits à `maxColors: 16`, `transparent: true`, `count: 3`.

## Les tirages écartés

- **Adult à grosse tête, de trois quarts**
  (`gen_e869f45f-8985-43d8-bac3-f51efaf975c9`) : trop jeune, visages étranges.
- **Adult majestueux aux ailes immenses**
  (`gen_648947f2-279a-497d-b58d-a6216b61d649`) : gardé un temps pour l'elder.
- **Elder en pied, ailes repliées**
  (`gen_2413ba64-633e-49ff-bc61-d81008b71691`) : yeux illisibles.
- **Elder en buste de face** (`gen_fc9617d5-eeea-453b-ae5d-ae670f87128b`).

## Expressions

Les yeux de l'adult et de l'elder sont des braises d'un pixel dans une orbite
sombre, et aucun regard n'en prend plus d'un. L'œil ne bouge jamais vers le
haut, parce que la ligne au-dessus est le trait du sourcil : fermé, il s'éteint
en rouge sombre (`4`) ; la douleur le fait virer au rouge (`b`) ; content, il
brille (`9`) ; songeur, rêveur ou sarcastique, il pâlit (`5`, `6`, `7`). Les yeux de l'adult ne
glissent pas non plus de côté quand il attend : ils sont au bord du visage, et
en sortiraient. Ils y passent du doré au doré sombre (`8`). L'elder n'a qu'un
œil visible, de profil, et déclare une seule ancre `eye`.

## Palette

La palette automatique de `import.ts`, que rien n'a dû corriger. Réimporter
avec :

```sh
node scripts/import.ts docs/sprites/dragon/{adult,hatchling,young,elder}.png --palette "#060305,#3f081c,#8c102d,#af2237,#640d25,#a2561d,#c8851d,#834713,#e1a52f,#f8d84f,#ea5d14,#d93f42,#633211,#cc3e15,#f4ec85,#ea6f56"
```

## Prompts

**adult**

```
Majestic adult dragon, big head, two long curved golden horns, two identical big glowing amber eyes, dark crimson red scales with soft gradients, golden belly plates, large spread wings with orange membranes, curled spiked tail, sitting upright, symmetrical, front view, full body, thick dark outline
```

**hatchling**

```
Baby dragon, extremely chibi, giant round head on tiny body, two tiny golden horn bumps, two identical huge round bright yellow eyes with black pupils, dark crimson red scales, golden belly, tiny orange wings, short curled tail, sitting, symmetrical, front view, full body, thick dark outline
```

**young**

```
Young dragon, chibi, big head, clean simple face, two identical big round bright yellow eyes with black pupils, short golden horns, dark crimson red scales, golden belly, small orange wings, curled tail, sitting upright, symmetrical, front view, full body, thick dark outline
```

**elder**

```
Ancient noble dragon, close-up of its huge head and neck, body cut off by the bottom of the frame, three-quarter view facing right, very long curved golden horns, golden beard, big bright yellow eye, fangs, dark crimson red scales, golden throat, empty top corners, thick dark outline
```
