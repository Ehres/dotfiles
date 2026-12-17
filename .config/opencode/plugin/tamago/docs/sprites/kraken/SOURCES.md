# Sources du kraken

D'où vient chaque image de ce dossier, pour pouvoir la retoucher ou l'animer
avec pixler plus tard. Même règle que pour le chat
(`docs/sprites/cat/SOURCES.md`) : on garde l'identifiant du tirage, pas son
lien, et une retouche faite ici doit être refaite sur toute image éditée ou
animée depuis le tirage.

Un calmar géant, de face, tête en fer de lance argentée, yeux rouges et
tentacules bleu nuit, tiré à `maxColors: 16` avec des dégradés. Aucun des
quatre dessins n'est retouché.

L'âge se lit par la forme : goutte blanche aux yeux immenses pour le
hatchling, fer de lance large et tentacules courts pour le young, tête étroite
et tentacules en éventail pour l'adult, énorme tête affaissée et balafrée pour
l'elder.

Les quatre stades posent sur la ligne 31.

| Stade | Tirage | Image | Retouche locale |
| --- | --- | --- | --- |
| hatchling | `gen_64e202d8-0827-4158-91ea-e536a0a0c786` | 1 | aucune |
| young | `gen_eb711891-55b5-4dd9-9f47-7e6ec880d9a2` | 2 | aucune |
| adult | `gen_7ab619c8-a70d-41eb-a2af-82807a56a227` | 0 | aucune |
| elder | `gen_2a9d49fd-c04b-4ce5-9168-1bee2fdd630a` | 1 | aucune |

Chaque image est recadrée avec `scripts/retouch.ts frame`. Tous les tirages
sont faits à `maxColors: 16`, `transparent: true`, `count: 3`.

## Les adults écartés

- **Dôme bleu à cornes** (`gen_f9315141-d931-4873-b847-607800aa9dd0`) : trop
  proche de la pieuvre.
- **Léviathan debout** (`gen_1b70b36d-337f-481b-b6db-0d18005290f4`) : trop
  sombre, tête illisible.
- **Monstre turquoise à cornes** (`gen_8a05f57e-9af6-4f91-9880-5c561752d9df`).
- **Pieuvre féroce** (`gen_7410e9ed-9784-4e23-9644-0dc52002e12e`).

## Expressions

Les yeux de l'adult et de l'elder sont des braises d'un à trois pixels dans le
noir : leurs regards sont dessinés en rouge (`9`) sur du noir, et en rouge
éteint (`b`) quand ils se ferment.

## Palette

Choisie à la main, pour garder l'argent de l'adult et le rouge des yeux.
Réimporter avec :

```sh
node scripts/import.ts docs/sprites/kraken/{adult,hatchling,young,elder}.png --palette "#04041c,#1a1a3a,#29355a,#41547c,#6a7d9c,#93a5b8,#b4c6d2,#d8e2ea,#f2f8f8,#e8102a,#a81024,#54101f,#4a5565,#6b7c88,#98a9ad,#66403c"
```

## Prompts

**adult**

```
Kraken, menacing giant squid monster, chibi, tall pointed mantle head with small side fins, pale silver grey skin with soft gradients to dark navy, two identical big glowing red eyes, long curling dark tentacles with pale suckers spread around, symmetrical, front view, full body, thick dark outline
```

**hatchling**

```
Baby squid monster, extremely chibi, giant teardrop shaped head on tiny body, very pale silver white skin with soft grey gradients, two identical huge round glowing red eyes, a few tiny short dark tentacles, cute, symmetrical, front view, full body, thick dark outline
```

**young**

```
Young squid monster, chibi, big pointed mantle head, light silver grey skin with soft gradients to navy, two identical big round glowing red eyes, six short curling dark navy tentacles with pale suckers, symmetrical, front view, full body, thick dark outline
```

**elder**

```
Ancient giant squid monster, chibi, huge heavy sagging mantle head with bent drooping tip, scars and barnacles, faded ash grey skin with soft gradients to dark navy, two glowing red eyes under heavy brows, long limp tentacles dragging on the ground, front view, full body, thick dark outline
```
