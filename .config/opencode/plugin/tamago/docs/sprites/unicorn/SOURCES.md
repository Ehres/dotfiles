# Sources de la licorne

D'où vient chaque image de ce dossier, pour pouvoir la retoucher ou l'animer
avec pixler plus tard. Même règle que pour le chat
(`docs/sprites/cat/SOURCES.md`) : on garde l'identifiant du tirage, pas son
lien, et une retouche faite ici doit être refaite sur toute image éditée ou
animée depuis le tirage.

Robe blanche, crinière lavande aux mèches menthe, corne et sabots dorés, tirée
à `maxColors: 16` avec des dégradés. Aucun des quatre dessins n'est retouché.

La croissance se lit par la posture : couchée pour le hatchling, assise pour le
young, debout et élancée pour l'adult. L'elder garde la pose noble de l'adult,
dans une robe argentée : vieille, mais pas grabataire.

Les quatre stades posent sur la ligne 31.

| Stade | Tirage | Image | Retouche locale |
| --- | --- | --- | --- |
| hatchling | `gen_dc98a842-542b-408a-9bf2-da24b7259c1d` | 0 | aucune |
| young | `gen_2eff62ec-a605-45e0-81be-9a2f51481fda` | 2 | aucune |
| adult | `gen_6a22a445-ab49-4823-84ef-2764e1883be2` | 2 | aucune |
| elder | `gen_04a9bf5c-6c1c-43ed-ae85-12e4605409b7` | 1 | décalé d'un pixel à droite |

Chaque image est recadrée avec `scripts/retouch.ts frame`. L'elder est ensuite
décalé d'un pixel à droite, parce que la pointe de sa corne tombait dans la
case réservée aux marques (`MARK_SLOT`). Tous les tirages sont faits à
`maxColors: 16`, `transparent: true`, `count: 3`.

Le young vient du premier tirage adult, trop jeune pour une adult : son prompt
dit donc « Adult unicorn ».

## L'elder écarté

- **Dos creusé, longue barbe, gris fané**
  (`gen_fffd159b-e11a-4599-b43d-a272bf25e62d`) : trop grabataire.

## Expressions

L'adult est de profil et déclare une seule ancre `eye`. L'elder a deux yeux :
le proche, et le lointain, un seul pixel au bord du museau, à garder. L'œil
proche est un trait de deux pixels, et aucun regard n'en prend plus de deux :
plus large, il mange la tête. Fermé, il passe au violet (`3`). L'œil lointain
suit chaque regard, sauf vers la gauche, où il n'y a que du vide.

La douleur du hatchling et du young est un chevron de 3 pixels, quelle que soit
la taille de l'œil : plus grand, il prend tout le visage.

## Palette

Choisie à la main, pour garder l'argent de l'elder que la palette automatique
rosissait. Réimporter avec :

```sh
node scripts/import.ts docs/sprites/unicorn/{adult,hatchling,young,elder}.png --palette "#05041c,#2b1a3e,#4c3a68,#72508f,#8678a8,#a87ccb,#a89dc3,#ccb2e2,#cfd4e6,#f1f4f5,#94e0d2,#f6d7c0,#d493db,#efcb5b,#bb7c2d,#704c22"
```

## Prompts

**adult**

```
Majestic adult unicorn, standing tall on four long slender legs, long arched neck, small head, very long golden spiral horn, pearly white coat, very long flowing lavender mane and tail with mint and peach streaks, golden hooves, big black eye with white highlight, full body, thick dark outline
```

**hatchling**

```
Baby unicorn foal, extremely chibi, giant round head on tiny body, lying curled up, tiny golden horn bump, pearly white coat, small tuft of lavender mane with mint streak, short fluffy tail, two identical huge round black eyes with white highlights, front view, full body, thick dark outline
```

**young**

```
Adult unicorn, chibi, big round head, tall golden spiral horn, pearly white coat with soft lavender gradients, long flowing pastel rainbow mane and tail, golden hooves, two identical big round black eyes with white highlights, pink blush, sitting, front view, full body, thick dark outline
```

**elder**

```
Wise noble elder unicorn, standing proud, head held high, straight back, very long golden spiral horn, small white goatee, bright silver white coat, very long flowing silver lavender mane and tail with mint streaks, fluffy hair over golden hooves, black eye, side view, full body, thick dark outline
```
