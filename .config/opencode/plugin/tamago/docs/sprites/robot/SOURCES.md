# Sources du robot

D'où vient chaque image de ce dossier, pour pouvoir la retoucher ou l'animer
avec pixler plus tard. Même règle que pour le chat
(`docs/sprites/cat/SOURCES.md`) : on garde l'identifiant du tirage, pas son
lien, et une retouche faite ici doit être refaite sur toute image éditée ou
animée depuis le tirage.

Un robot de face, aux quatre stades, tiré à `maxColors: 16` avec des
dégradés. Les premiers adultes, en acier clair et tête ronde, faisaient tous
enfants : l'adult retenu est un tirage plus mûr, grand, cuirassé, gunmetal
sombre avec un cœur teal. Les trois autres stades sont des **éditions** de cet
adult (`edit` de pixler), pour garder l'acier et le teal d'un stade à l'autre.

L'âge se lit par la silhouette et la matière : grosse tête ronde gris clair
et petit corps pour le hatchling, corps compact et tête ronde pour le young,
cuirasse et épaulettes pour l'adult, rouille orange sur les épaules pour
l'elder.

Les essais d'yeux « robot » (LED teal, lentilles de caméra) ont été écartés :
les yeux restent ronds et noirs, encastrés dans une douille sombre chez le
hatchling.

Les quatre stades posent sur la ligne 31.

| Stade | Tirage | Image | Retouche locale |
| --- | --- | --- | --- |
| hatchling | `gen_53773ec4-57f3-4c03-bde0-174c37a0c773`, édition de l'adult | 0 | descendu d'un pixel |
| young | `gen_b2c6c645-7fa4-4ba3-b0a5-46bf44178b25`, édition de l'adult | 0 | descendu de deux pixels |
| adult | `gen_87e47daf-7bc9-49f0-9510-484670bfa4f7` | 2 | descendu d'un pixel, visage redessiné |
| elder | `gen_99bdf0df-87fd-4697-9754-1288b2b3e27f`, édition de l'adult | 0 | descendu d'un pixel, visage et moustache redessinés |

Les coordonnées sont en pixels, comptées à partir de 0 depuis le coin en haut
à gauche, sur le tirage avant qu'il soit descendu. Le tirage de l'adult est
fait à `maxColors: 16`, `transparent: true`, `count: 3` ; une édition rend
une seule image.

Le visage de l'adult et de l'elder ne fait que cinq pixels de large : les yeux
du tirage ne s'y lisaient pas, et aucune expression n'y tenait. Il est
redessiné à la main sur les lignes 4 à 7 du PNG : deux yeux noirs de 2 x 2,
leur reflet en haut à gauche, un nez clair entre les deux. La moustache de
l'elder, ligne 8, est rendue symétrique.

## Prompts

pixler refuse un prompt de plus de 300 caractères.

**adult** (tirage)

```
Adult robot, tall and sturdy, smaller head on a big body, broad armored shoulder plates, dark gunmetal steel with soft gradients, detailed panels and rivets, one antenna with a teal bulb, teal chest core, two identical round black eyes with white highlights, front view, full body, thick dark outline
```

**hatchling** (édition de l'adult)

```
Make this robot a baby: extremely chibi, a huge round light steel head with a short antenna and teal bulb, two big round black glass eyes set in dark metal sockets with a white glint, tiny stubby body with teal chest light, filling the frame.
```

**young** (édition de l'adult)

```
Make this robot a young robot: medium round head with two big round black eyes with white highlights, compact rounded body, small shoulder pads, short limbs, same gunmetal steel, teal core and antenna bulb, filling the frame.
```

**elder** (édition de l'adult)

```
Make this robot elderly: a white bushy moustache-like vent grille under the eyes, rust spots on the shoulders, a walking cane in one hand, dim flickering teal core, keep the same body shape, steel colors and two round black eyes.
```

La canne demandée pour l'elder se lit à peine à 32 x 32 ; la rouille et la
moustache redessinée portent l'âge.
