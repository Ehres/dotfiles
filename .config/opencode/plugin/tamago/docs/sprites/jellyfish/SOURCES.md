# Sources de la méduse

D'où vient chaque image de ce dossier, pour pouvoir la retoucher ou l'animer
avec pixler plus tard. Même règle que pour le chat
(`docs/sprites/cat/SOURCES.md`) : on garde l'identifiant du tirage, pas son
lien, et une retouche faite ici doit être refaite sur toute image éditée ou
animée depuis le tirage.

Une méduse chibi, de face, aux quatre stades : une cloche ronde et des
tentacules roses, tirée à `maxColors: 16` avec des dégradés.

L'âge se lit par la couleur et les tentacules : cloche menthe, énormes yeux et
tentacules fins pour le hatchling, turquoise et tentacules droits pour le
young, turquoise vif et tentacules bouclés pour l'adult, gris-vert fané,
sourcils blancs et tentacules mauves pour l'elder. Le hatchling est aussi
large que l'adult : pixler remplit toujours la toile.

Les quatre stades posent sur la ligne 31.

| Stade | Tirage | Image | Retouche locale |
| --- | --- | --- | --- |
| hatchling | `gen_c6136e45-3003-40e0-b135-63c91411c582` | 1 | yeux redessinés en 5 x 6, sourire ajouté |
| young | `gen_b2707b4b-0aca-4ea7-b365-fb092238e2a8` | 1 | yeux redessinés en 4 x 5, joues, sourire à la place de deux points |
| adult | `gen_2ed35c3a-7f0e-41bf-ae0d-a6b56e1a83e9` | 1 | yeux redessinés en 4 x 5, joues, sourire à la place de deux points, haut du contour refermé |
| elder | `gen_29d7e437-6eca-419f-99f0-e0dcd675ad0d` | 1 | yeux redessinés en 4 x 5, sourcils épaissis, petite bouche |

Sur les quatre, les deux yeux sont identiques et leur reflet est du même côté.
Chaque image est ensuite recadrée avec `scripts/retouch.ts frame`. Tous les
tirages sont faits à `maxColors: 16`, `transparent: true`, `count: 3`.

## Palette

Choisie à la main : la palette déduite des quatre images aplatissait le
dégradé menthe du hatchling et rendait violet vif les tentacules de l'elder.
Réimporter avec :

```sh
node scripts/import.ts docs/sprites/jellyfish/{adult,hatchling,young,elder}.png --palette "#04062e,#eff8f6,#b5fdd1,#98f7d0,#6ed9cb,#b295b8,#8af8ea,#47eaec,#3acbe2,#379fd4,#2a6dac,#f291b8,#de5f9e,#5c3f6c,#97b8b9,#667f8c"
```

Les sourcils de l'elder touchent ses yeux et sont du blanc du reflet : mesurer
les siens avec `--ink 0`.

## Prompts

**adult**

```
Adult jellyfish, chibi, big round domed bell, translucent turquoise with soft gradients and pale glowing spots, frilly rim, soft pink ruffled arms and curling tentacles below, pink blush, tiny smile, two identical big round black eyes with white highlights, front view, full body, thick dark outline
```

**hatchling**

```
Baby jellyfish, extremely chibi, one small round dome like a soft jelly drop, pale aqua mint with soft gradients, tiny wavy rim, a few very short stubby pink tentacles, pink blush, two identical huge round black eyes with white highlights, front view, full body, thick dark outline
```

**young**

```
Young jellyfish, chibi, big round domed bell, bright aqua with soft gradients and a glossy highlight, short frilly rim, six short straight pink tentacles, pink blush, small smile, two identical big round black eyes with white highlights, front view, full body, thick dark outline
```

**elder**

```
Old jellyfish, chibi, big round domed bell, faded dusty teal grey with soft gradients and pale spots, bushy white eyebrows, worn ragged rim, long thin pale mauve tentacles, tiny mouth, two identical round black eyes with white highlights, front view, full body, thick dark outline
```
