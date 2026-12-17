import { DEFAULT_EXPRESSIONS } from "../../appearance/default-expressions.ts";
import type { SpeciesDef } from "../species.ts";

/** The epic Species: the myth. */
export const EPIC: readonly SpeciesDef[] = [
  {
    id: "phoenix",
    label: { en: "phoenix", fr: "phénix" },
    gender: "m",
    rarity: "epic",
    sheet: { cheerful: 3, sensitivity: -3, energy: 1 },
    maps: {
      hatchling: {
        pixels: [
          "................................",
          "................................",
          "...............b5...............",
          ".............5362...............",
          "............0543530.............",
          "..........004b88b330............",
          ".........038887838b80...........",
          "........0474684843888b0.........",
          ".......b7774348888774820........",
          "......2477aa733867777482........",
          "......487aaaa788aa7a77480.......",
          ".....0477777aa7aa77777485.......",
          ".....8477777aaaa777777783.......",
          ".....377823777aa7762377830......",
          "....08435e00777772f0008480......",
          "....084200007777705f058830......",
          "....0876000077877000054830......",
          "....0347800074427600627880......",
          ".....58777777252777774785..0....",
          "...3056887777438777778830.43....",
          "...6400288444444444488205430....",
          "...3647052388888888320044883....",
          "...084386062263322268568836.....",
          "....5b8658848484888874b3830.....",
          ".....0327377aaaaa74b446600......",
          "......05854477aa74835880........",
          ".......5b58477778483b030........",
          "..........38884888360...........",
          "..........023333336b............",
          "...........0b5bb5bb.............",
          "..........5660...520............",
          "..........0b0....055............",
        ],
        anchors: { head: { x: 15, y: 7 }, left_eye: { x: 7, y: 13 }, right_eye: { x: 17, y: 13 }, left_lift: { x: 7, y: 12 }, right_lift: { x: 17, y: 12 }, left_sway: { x: 6, y: 13 }, right_sway: { x: 16, y: 13 } },
        expressions: {
          shut: [
            [
              { at: "left_eye", pixels: [".777.", "77777", "77777", "00000", ".7777"] },
              { at: "right_eye", pixels: [".777.", "77777", "77777", "00000", "77777"] },
            ],
          ],
          sleeping: [
            [
              { at: "left_eye", pixels: [".777.", "77777", "77777", "00000", ".7777"] },
              { at: "right_eye", pixels: [".777.", "77777", "77777", "00000", "77777"] },
            ],
          ],
          thinking: [
            [],
            [
              { at: "left_lift", pixels: [".823.", "35e00", "20000", "60000", "78000", ".7777"] },
              { at: "right_lift", pixels: [".623.", "2f000", "05f05", "00005", "60062", "77777"] },
            ],
          ],
          waiting: [
            [
              { at: "left_sway", pixels: [".8237..", "35e007.", "200007.", "600007.", ".80007."] },
              { at: "right_sway", pixels: [".6237..", "2f0007.", "05f057.", "000057.", "600627."] },
            ],
            [
              { at: "left_sway", pixels: ["..7823.", ".735e00", ".720000", ".760000", "..78000"] },
              { at: "right_sway", pixels: ["..7623.", ".72f000", ".705f05", ".700005", ".760062"] },
            ],
          ],
          hurt: [
            [
              { at: "left_eye", pixels: ["0077.", "77007", "77770", "77007", "00777"] },
              { at: "right_eye", pixels: [".7700", "70077", "07777", "70077", "77700"] },
            ],
          ],
          "pet:cheerful": [
            [
              { at: "left_eye", pixels: [".777.", "77777", "70007", "07770", ".7777"] },
              { at: "right_eye", pixels: [".777.", "77777", "70007", "07770", "77777"] },
            ],
          ],
          "pet:sarcastic": [
            [
              { at: "left_eye", pixels: [".777.", "77777", "00000", ".....", "....."] },
              { at: "right_eye", pixels: [".777.", "77777", "00000", ".....", "....."] },
            ],
          ],
          "pet:dreamy": [
            [
              { at: "left_eye", pixels: [".777.", "77777", "07770", "70007", ".7777"] },
              { at: "right_eye", pixels: [".777.", "77777", "07770", "70007", "77777"] },
            ],
          ],
        },
      },
      young: {
        pixels: [
          "................................",
          ".............060................",
          "............0261.05.............",
          ".........0.026610b20............",
          "........020634610060........05..",
          "..5....020234822066b0......020..",
          ".00...0b8637736246102......560..",
          ".20..05173836664816210....0810..",
          ".20..2b833778464383151...043500.",
          "064..23384377644836662...038060.",
          "6b60.288844444444824215.013b620.",
          "10340b23374444763461b00076b620..",
          "0623066002444460b16621072b661b0.",
          "01368160f08883050b622b08822b960.",
          "11188b6b003233009261104641b420..",
          "062b2063064483603666bb32b2820...",
          "002b101633782033661bbb64b82b0...",
          "5251b60266402666611503212b020...",
          ".026b210122122211008212b6825....",
          "..001b11b00111000b2126b21b......",
          "...111bbbb82264168bbb11220.00...",
          ".....01b5b477462568b1b10...65...",
          ".......010144226102000...0046...",
          ".......0206286666b22....054630..",
          "........501666666b500..02446b6..",
          "..........b12226615b00b0437242..",
          "..........1b0b561b55688314186...",
          "...........bb0.b105b2b47711bb...",
          "...........01..01.b551662162....",
          "..........0410.060...05b100.....",
          ".........0b6000514..............",
          "...........0.....0..............",
        ],
        anchors: { head: { x: 13, y: 6 }, left_eye: { x: 6, y: 11 }, right_eye: { x: 14, y: 11 }, left_lift: { x: 6, y: 10 }, right_lift: { x: 14, y: 10 }, left_sway: { x: 5, y: 11 }, right_sway: { x: 13, y: 11 } },
        expressions: {
          shut: [
            [
              { at: "left_eye", pixels: ["....", ".888", "0000", ".888", "..8."] },
              { at: "right_eye", pixels: ["....", ".833", "0000", "883.", ".8.."] },
            ],
          ],
          sleeping: [
            [
              { at: "left_eye", pixels: ["....", ".888", "0000", ".888", "..8."] },
              { at: "right_eye", pixels: ["....", ".833", "0000", "883.", ".8.."] },
            ],
          ],
          thinking: [
            [],
            [
              { at: "left_lift", pixels: ["....", ".002", ".0f0", ".b00", ".808", "..8."] },
              { at: "right_lift", pixels: ["....", ".0b1", "050b", "0093", "803.", ".8.."] },
            ],
          ],
          waiting: [
            [
              { at: "left_sway", pixels: ["......", ".0028.", ".0f08.", ".b008.", "..08.."] },
              { at: "right_sway", pixels: ["......", ".0b13.", "050b3.", "0093..", ".08..."] },
            ],
            [
              { at: "left_sway", pixels: ["......", "..8002", "..80f0", "..8b00", "...80."] },
              { at: "right_sway", pixels: ["......", "..80b1", ".8050b", ".8009.", "..80.."] },
            ],
          ],
          hurt: [
            [
              { at: "left_eye", pixels: ["00..", ".808", ".880", ".808", "008."] },
              { at: "right_eye", pixels: ["..00", ".033", "0833", "803.", ".800"] },
            ],
          ],
          "pet:cheerful": [
            [
              { at: "left_eye", pixels: ["....", ".008", "0880", ".888", "..8."] },
              { at: "right_eye", pixels: ["....", ".003", "0830", "883.", ".8.."] },
            ],
          ],
          "pet:sarcastic": [
            [
              { at: "left_eye", pixels: ["....", "0000", "....", "....", "...."] },
              { at: "right_eye", pixels: ["....", "0000", "....", "....", "...."] },
            ],
          ],
          "pet:dreamy": [
            [
              { at: "left_eye", pixels: ["....", "0880", ".008", ".888", "..8."] },
              { at: "right_eye", pixels: ["....", "0830", "8003", "883.", ".8.."] },
            ],
          ],
        },
      },
      adult: {
        pixels: [
          "................................",
          "................................",
          "................................",
          "................................",
          "................................",
          "...............b................",
          "..............20................",
          ".............06b...........0....",
          "..2........055460b........00....",
          "..60.......62866080.......30....",
          "..64.....0523742660......530....",
          ".0030....62847646210....062b0...",
          ".25440...22747878660...03342....",
          ".535610.026684766613..0238600...",
          ".b242b651b38343461250b2b2654....",
          ".50662b4.b0633800bb2.8b5b360....",
          "..8426b8.bb0bb200620.6b62400....",
          "..0681b20632785636b50b111480....",
          "..166b6b6022705665002b5b3b0.....",
          "...066b25b2b8512102152566b......",
          "...0682bb14622283b5b2b65b0..56..",
          ".....02bb22777422101b2000..560..",
          ".......b013878486bb5b00...5865..",
          ".........268763861b0.....b54465.",
          ".........02666622bbb60...364466.",
          "..........122622b2556b0.5387430.",
          "..........0b11bb220bb68bb787760.",
          "..........0b50b01b0bb8664874825.",
          "...........000.050bbb164778431..",
          "..........002...60.51266683b55..",
          "..........bbb0.6bb0.501060000...",
          "..........00...0000.............",
        ],
        anchors: { head: { x: 14, y: 8 }, left_eye: { x: 9, y: 14 }, right_eye: { x: 14, y: 14 }, left_lift: { x: 9, y: 13 }, right_lift: { x: 14, y: 13 }, left_sway: { x: 8, y: 14 }, right_sway: { x: 13, y: 14 } },
        expressions: {
          shut: [
            [
              { at: "left_eye", pixels: ["...", ".8.", "000"] },
              { at: "right_eye", pixels: ["...", ".88", "000"] },
            ],
          ],
          sleeping: [
            [
              { at: "left_eye", pixels: ["...", ".8.", "000"] },
              { at: "right_eye", pixels: ["...", ".88", "000"] },
            ],
          ],
          thinking: [
            [],
            [
              { at: "left_lift", pixels: ["...", ".0.", ".80", "..8"] },
              { at: "right_lift", pixels: ["...", ".00", ".00", ".88"] },
            ],
          ],
          waiting: [
            [
              { at: "left_sway", pixels: [".....", ".08..", "..08."] },
              { at: "right_sway", pixels: [".....", ".008.", ".008."] },
            ],
            [
              { at: "left_sway", pixels: [".....", "..80.", "...80"] },
              { at: "right_sway", pixels: [".....", "..800", "..800"] },
            ],
          ],
          hurt: [
            [
              { at: "left_eye", pixels: ["00.", ".80", "008"] },
              { at: "right_eye", pixels: [".00", "088", ".00"] },
            ],
          ],
          "pet:cheerful": [
            [
              { at: "left_eye", pixels: [".0.", "080", "..8"] },
              { at: "right_eye", pixels: [".0.", "080", ".88"] },
            ],
          ],
          "pet:sarcastic": [
            [
              { at: "left_eye", pixels: ["...", "000", "..."] },
              { at: "right_eye", pixels: ["...", "000", "..."] },
            ],
          ],
          "pet:dreamy": [
            [
              { at: "left_eye", pixels: ["0.0", ".0.", "..8"] },
              { at: "right_eye", pixels: ["0.0", ".08", ".88"] },
            ],
          ],
        },
      },
      elder: {
        pixels: [
          "................................",
          "............bb..................",
          "............7b.1................",
          ".........b2542.3................",
          "........182783240...............",
          ".......037443482................",
          "......083448243220..............",
          ".....02332322288b...............",
          "....0222222b138822..............",
          "....02cdc1ddd92232..............",
          "....21dddddccc12210.............",
          "....5fffddd1ff92210.............",
          "....0b09ddc0099221..............",
          "....b900ccc0089b10..............",
          "....29cc789ccd92b1..............",
          "....0bc181b9dc12b0..............",
          ".....1b555999b150...............",
          ".....b1b292bb25230.......3......",
          "....91521112bb23480.....33......",
          "...22091332b9133832.....81......",
          "...312242184c2b23320...3882.....",
          "..0b528877784311b329..33443.....",
          "..035238494433032b32..337782....",
          "..025123488322152322...84782b...",
          "..0b55223333221522b2...98724b...",
          "..0b55b2222221bb01120.548493....",
          "...10b0b1221b11b5b221488498b5...",
          "...0b0.15bbb522bbbb129244243....",
          "....5..0bb0001b05b1b2389872b....",
          "........b0...500b012298442b.....",
          "......011b...11..5b120111.......",
          "............0b0.................",
        ],
        anchors: { head: { x: 11, y: 6 }, left_eye: { x: 5, y: 12 }, right_eye: { x: 11, y: 12 }, left_lift: { x: 5, y: 11 }, right_lift: { x: 11, y: 11 }, left_sway: { x: 4, y: 12 }, right_sway: { x: 10, y: 12 } },
        expressions: {
          shut: [
            [
              { at: "left_eye", pixels: ["dd.", "000", "..."] },
              { at: "right_eye", pixels: ["dd.", "000", "..."] },
            ],
          ],
          sleeping: [
            [
              { at: "left_eye", pixels: ["dd.", "000", "..."] },
              { at: "right_eye", pixels: ["dd.", "000", "..."] },
            ],
          ],
          thinking: [
            [],
            [
              { at: "left_eye", pixels: ["dd.", "b0d", ".00", "..."] },
              { at: "right_eye", pixels: ["dd.", "00.", "00.", "..."] },
            ],
          ],
          waiting: [
            [
              { at: "left_sway", pixels: ["b0d..", ".00d.", "....."] },
              { at: "right_sway", pixels: ["00d..", "00d..", "....."] },
            ],
            [
              { at: "left_sway", pixels: [".db0.", "..d00", "....."] },
              { at: "right_sway", pixels: [".d00.", ".d00.", "....."] },
            ],
          ],
          hurt: [
            [
              { at: "left_eye", pixels: ["00.", ".d0", "00."] },
              { at: "right_eye", pixels: ["d00", "0d.", ".00"] },
            ],
          ],
          "pet:cheerful": [
            [
              { at: "left_eye", pixels: ["d0.", "0d0", "..."] },
              { at: "right_eye", pixels: ["d0.", "0d0", "..."] },
            ],
          ],
          "pet:sarcastic": [
            [
              { at: "left_eye", pixels: ["000", "...", "..."] },
              { at: "right_eye", pixels: ["000", "...", "..."] },
            ],
          ],
          "pet:dreamy": [
            [
              { at: "left_eye", pixels: ["0d0", ".0d", "..."] },
              { at: "right_eye", pixels: ["0d0", "d0.", "..."] },
            ],
          ],
        },
      },
    },
    palette: ["#0c0613", "#931116", "#bd1b11", "#e45a16", "#f6a622", "#3a0717", "#dc300e", "#fad039", "#ee7b16", "#cb6748", "#fdf073", "#640919", "#e8996f", "#f6bf89", "#f3efe2", "#827575"],
    expressions: {
      open: [[]],
      // every Stage gives its own: the eyes are not drawn at one size, nor on one skin
      shut: [[]],
    },
    signature: {
      permission: [{ en: "Fire asks: may I?", fr: "Ce feu peut partir ?" }, { en: "Blaze ahead? Say so.", fr: "Ça flambe ? Dis-le." }, { en: "Your spark, your call.", fr: "L'étincelle attend." }],
      granted: [{ en: "Blazing in!", fr: "Me voilà en flammes !" }, { en: "Wings alight. Go!", fr: "Plumes en feu. Partons !" }, { en: "Bright yes. On it.", fr: "Un oui clair. Je fonce." }],
      denied: [{ en: "Embers only. Fine.", fr: "Des braises, au mieux." }, { en: "Cooling down.", fr: "Feu couvert. Compris." }, { en: "Denied? Still bright.", fr: "Éteint ? Pas vraiment." }],
      woke: [{ en: "Rising again!", fr: "Rallumé. Ça repart." }, { en: "Ashes stir. Up.", fr: "Cendres qui remuent." }, { en: "Dawn. My time.", fr: "L'aube. Mon heure." }],
      long_work: [{ en: "Burned all night.", fr: "Toute la nuit, à brûler." }, { en: "Long blaze. Done.", fr: "Des heures de flammes." }, { en: "Fire held. Good.", fr: "Feu tenu jusqu'au bout." }],
      big_diff: [{ en: "Scorched it all!", fr: "Incendie général !" }, { en: "Whole sky alight.", fr: "Ciel entier en feu." }, { en: "Big blaze, that.", fr: "Quel brasier, dis donc." }],
      streak: [{ en: "Ash. Ash. Rising.", fr: "Cendre. Cendre. Envol." }, { en: "Burned. Reborn.", fr: "Brûlé. Renaissance." }, { en: "Fell. Flew again.", fr: "À terre, puis au ciel." }],
      compacted: [{ en: "Ashes cleared.", fr: "Cendres dispersées." }, { en: "Fresh fire.", fr: "Braises neuves." }, { en: "Reborn. Again.", fr: "Reparti de rien." }],
      retried: [{ en: "Rise again!", fr: "Flambée numéro deux." }, { en: "One more blaze.", fr: "Le feu repart." }, { en: "From ash, retry.", fr: "Des cendres, et je vole." }],
      todos_done: [{ en: "Sky is clear!", fr: "Le ciel est dégagé !" }, { en: "Every ember placed.", fr: "Ni fumée ni braise." }, { en: "Done. Still burning.", fr: "Achevé. Toujours chaud." }],
      evolved: [{ en: "Brighter flames!", fr: "Flammes plus hautes !" }, { en: "Reborn, grander.", fr: "Le feu a monté d'un ton." }, { en: "Wings of fire now.", fr: "Mon envergure a doublé." }],
      hatched: [{ en: "A phoenix! Bright.", fr: "Né dans les flammes." }, { en: "Born of fire. Hi!", fr: "Phénix. Approche-toi." }, { en: "Warm already. Hello.", fr: "Ça chauffe déjà, non ?" }],
      choice: [{ en: "Choose my next fire.", fr: "Quel feu, à présent ?" }, { en: "A turning! Choose.", fr: "Brûler autrement ? Oui." }, { en: "Which flame?", fr: "Souffle. Je m'embrase." }],
    },
  },
  {
    id: "kraken",
    label: { en: "kraken", fr: "kraken" },
    gender: "m",
    rarity: "epic",
    sheet: { sarcastic: 2, stoic: 2, sensitivity: 2, patience: -1 },
    maps: {
      hatchling: {
        pixels: [
          "................................",
          "..............00................",
          ".............06700..............",
          "...........00766ee0.............",
          "..........0067876ee0............",
          ".........006687776ee0...........",
          ".........be68777776ee0..........",
          "........06688777777e4e0.........",
          ".......0de68777777766d2.........",
          "......bee6877777777664d0........",
          "......0e6777777777766e40........",
          "......0e6667777777666e4e0.......",
          ".....b6e666777777766eeed0.......",
          ".....04ee66677777666eeede.......",
          ".....04ee6e66677667ee7e4e.......",
          ".....04e400046776700006ee.......",
          ".....0d40a700e6660b60b044.......",
          ".....0ddba00046660000a044.......",
          ".....0c40abbb46660a0ab0c2.......",
          ".....04ddbbb06666e0bb0dc0.......",
          "......0cdeee6666666eedccb.......",
          ".......04d46666666ee4cd0........",
          "...b0...02c4eeeeeee4d00..00.....",
          "...0bbb..00000ccc0000...0b00....",
          ".....b60.0cd0ccccc0cc0.0e0......",
          ".....0c6c0ee06e0ee06d0e6c0......",
          "......2cce6e07e0660606ccb.......",
          "......06426c07c067062c6e0.......",
          ".....0c0066cd6c0c60c6600c0......",
          "......066ec0742bc670ce6e0.......",
          "......00000dec0.0ce00000........",
          "..........0000...0000...........",
        ],
        anchors: { head: { x: 15, y: 7 }, left_eye: { x: 8, y: 15 }, right_eye: { x: 17, y: 15 }, left_lift: { x: 8, y: 14 }, right_lift: { x: 17, y: 14 }, left_sway: { x: 7, y: 15 }, right_sway: { x: 16, y: 15 } },
        expressions: {
          shut: [
            [
              { at: "left_eye", pixels: [".666.", "66666", "66666", "00000", ".6666"] },
              { at: "right_eye", pixels: [".6666.", "666666", "666666", "000000", ".6666."] },
            ],
          ],
          sleeping: [
            [
              { at: "left_eye", pixels: [".666.", "66666", "66666", "00000", ".6666"] },
              { at: "right_eye", pixels: [".6666.", "666666", "666666", "000000", ".6666."] },
            ],
          ],
          thinking: [
            [],
            [
              { at: "left_lift", pixels: [".000.", "0a700", "ba000", "0abbb", "6bbb0", ".6666"] },
              { at: "right_lift", pixels: [".0000.", "0b60b0", "0000a0", "0a0ab0", "60bb06", ".6666."] },
            ],
          ],
          waiting: [
            [
              { at: "left_sway", pixels: [".0006..", "0a7006.", "ba0006.", "0abbb6.", ".bbb06."] },
              { at: "right_sway", pixels: [".00006..", "0b60b06.", "0000a06.", "0a0ab06.", ".0bb06.."] },
            ],
            [
              { at: "left_sway", pixels: ["..6000.", ".60a700", ".6ba000", ".60abbb", "..6bbb0"] },
              { at: "right_sway", pixels: ["..60000.", ".60b60b0", ".60000a0", ".60a0ab0", "..60bb0."] },
            ],
          ],
          hurt: [
            [
              { at: "left_eye", pixels: ["0066.", "66006", "66660", "66006", "00666"] },
              { at: "right_eye", pixels: [".66600", "660066", "006666", "660066", ".66600"] },
            ],
          ],
          "pet:cheerful": [
            [
              { at: "left_eye", pixels: [".666.", "66666", "60006", "06660", ".6666"] },
              { at: "right_eye", pixels: [".6666.", "666666", "600006", "066660", ".6666."] },
            ],
          ],
          "pet:sarcastic": [
            [
              { at: "left_eye", pixels: [".666.", "66666", "00000", ".....", "....."] },
              { at: "right_eye", pixels: [".6666.", "666666", "000000", "......", "......"] },
            ],
          ],
          "pet:dreamy": [
            [
              { at: "left_eye", pixels: [".666.", "66666", "06660", "60006", ".6666"] },
              { at: "right_eye", pixels: [".6666.", "666666", "066660", "600006", ".6666."] },
            ],
          ],
        },
      },
      young: {
        pixels: [
          "................................",
          "..............030...............",
          ".............076460.............",
          "............0656d470............",
          "..........04665653471...........",
          ".........0766d675535660.........",
          "........0666566764345560........",
          ".......165554677654245460.......",
          "......04554256776655245d40......",
          ".....0444415577666644d44d40.....",
          ".....dddd33466666665d1dd330.....",
          ".....2333054666666654533323.....",
          ".....01220d5666666664412210.....",
          ".....021244566666665430212......",
          "......0114d5566666654d012.......",
          ".......00236456666464200........",
          "...00....430045664700d0....00...",
          "..443d0.0307a2555407a01...4342..",
          ".020023.04a000454d00001..120030.",
          ".010003..30aa256540aa30..310010.",
          "..11.32..0233544455331...d1.120.",
          ".....130.0023d555d3300..031.....",
          "...20032001211111001110032100...",
          "..43201222052220141140222102240.",
          ".0300200204d1d301dd043221201030.",
          ".0210..10402063003402d2010.01d0.",
          "..13200d05101510436015240002310.",
          "..0133314311d40.014321303d3210..",
          "...01110230053d.0034003200003...",
          ".....000313d310..013d311000.....",
          "........111211....022130........",
          ".........1130......0000.........",
        ],
        anchors: { head: { x: 15, y: 7 }, left_eye: { x: 10, y: 15 }, right_eye: { x: 18, y: 15 }, left_lift: { x: 10, y: 14 }, right_lift: { x: 18, y: 14 }, left_sway: { x: 9, y: 15 }, right_sway: { x: 17, y: 15 } },
        expressions: {
          shut: [
            [
              { at: "left_eye", pixels: ["....", ".55.", "5555", "0000", "5555"] },
              { at: "right_eye", pixels: ["....", ".55.", "5555", "0000", "555."] },
            ],
          ],
          sleeping: [
            [
              { at: "left_eye", pixels: ["....", ".55.", "5555", "0000", "5555"] },
              { at: "right_eye", pixels: ["....", ".55.", "5555", "0000", "555."] },
            ],
          ],
          thinking: [
            [],
            [
              { at: "left_lift", pixels: ["....", ".00.", "07a2", "a000", "0aa2", "5555"] },
              { at: "right_lift", pixels: ["....", ".00.", "07a0", "0000", "0aa5", "555."] },
            ],
          ],
          waiting: [
            [
              { at: "left_sway", pixels: ["......", ".005..", "07a25.", "a0005.", "0aa25."] },
              { at: "right_sway", pixels: ["......", ".005..", "07a05.", "00005.", "0aa5.."] },
            ],
            [
              { at: "left_sway", pixels: ["......", "..500.", ".507a2", ".5a000", ".50aa2"] },
              { at: "right_sway", pixels: ["......", "..500.", ".507a0", ".50000", ".50aa."] },
            ],
          ],
          hurt: [
            [
              { at: "left_eye", pixels: ["00..", ".50.", "5550", "5505", "0055"] },
              { at: "right_eye", pixels: ["..00", ".05.", "0555", "5055", "5500"] },
            ],
          ],
          "pet:cheerful": [
            [
              { at: "left_eye", pixels: ["....", ".55.", "5005", "0550", "5555"] },
              { at: "right_eye", pixels: ["....", ".55.", "5005", "0550", "555."] },
            ],
          ],
          "pet:sarcastic": [
            [
              { at: "left_eye", pixels: ["....", ".55.", "0000", "....", "...."] },
              { at: "right_eye", pixels: ["....", ".55.", "0000", "....", "...."] },
            ],
          ],
          "pet:dreamy": [
            [
              { at: "left_eye", pixels: ["....", ".55.", "0550", "5005", "5555"] },
              { at: "right_eye", pixels: ["....", ".55.", "0550", "5005", "555."] },
            ],
          ],
        },
      },
      adult: {
        pixels: [
          "................................",
          "................................",
          "................................",
          "................................",
          "...............d0...............",
          "..............d520..............",
          ".............0562c..............",
          ".............576320.............",
          ".........00.058743c..c..........",
          ".........45066875d10040.........",
          "........0130d6776523234.........",
          "........0d05478665d1010.........",
          "...04d0.031c566666d20cd..040....",
          "..0c0130020c456666d22c0.62022...",
          "..22012d.002d56665d2c0.4100200..",
          "..2...020.12544555430..320..00..",
          "..0...010.0d68d4d8651..dd...0...",
          "......210.000352d5000..320......",
          "...0..330..291c220900..101.060..",
          ".0325002...5005440060..02142020.",
          ".300d0030.00c36d74320..c2020.0c.",
          ".0001022d2212462462002430020.c0.",
          ".02cd.0d11c4c7412815201020cd.0..",
          "..14400004171730050425000415....",
          "...230c55c440620045262454100....",
          "..0525300552040.d2512600052d0...",
          "...022d47421050.0260124022202...",
          "...01c0d1020dd2.3060120420.d2...",
          "....000100..620..2c80002100c0...",
          "......053206300..10c57313.......",
          ".......002c230....5c02110.......",
          "........1d010......0221.........",
        ],
        anchors: { head: { x: 15, y: 9 }, left_eye: { x: 11, y: 17 }, right_eye: { x: 17, y: 17 }, left_lift: { x: 11, y: 16 }, right_lift: { x: 17, y: 16 }, left_sway: { x: 10, y: 17 }, right_sway: { x: 16, y: 17 } },
        expressions: {
          shut: [
            [
              { at: "left_eye", pixels: ["...", "bbb", "..."] },
              { at: "right_eye", pixels: ["...", "bbb", "..."] },
            ],
          ],
          sleeping: [
            [
              { at: "left_eye", pixels: ["...", "bbb", "..."] },
              { at: "right_eye", pixels: ["...", "bbb", "..."] },
            ],
          ],
          thinking: [
            [],
            [
              { at: "left_lift", pixels: ["...", ".9.", ".0.", "..."] },
              { at: "right_lift", pixels: ["...", ".9.", ".0.", "..."] },
            ],
          ],
          waiting: [
            [
              { at: "left_sway", pixels: [".....", ".90..", "....."] },
              { at: "right_sway", pixels: [".....", ".90..", "....."] },
            ],
            [
              { at: "left_sway", pixels: [".....", "..09.", "....."] },
              { at: "right_sway", pixels: [".....", "..09.", "....."] },
            ],
          ],
          hurt: [
            [
              { at: "left_eye", pixels: ["99.", ".09", "99."] },
              { at: "right_eye", pixels: [".99", "90.", ".99"] },
            ],
          ],
          "pet:cheerful": [
            [
              { at: "left_eye", pixels: [".9.", "909", "..."] },
              { at: "right_eye", pixels: [".9.", "909", "..."] },
            ],
          ],
          "pet:sarcastic": [
            [
              { at: "left_eye", pixels: ["...", "999", "..."] },
              { at: "right_eye", pixels: ["...", "999", "..."] },
            ],
          ],
          "pet:dreamy": [
            [
              { at: "left_eye", pixels: ["9.9", ".9.", "..."] },
              { at: "right_eye", pixels: ["9.9", ".9.", "..."] },
            ],
          ],
        },
      },
      elder: {
        pixels: [
          "................................",
          "................00cddd00........",
          "..............0cddddddccd0......",
          ".............0ddddddc1cccc0.....",
          "...........00deedddcfc0ccc2c....",
          "..........0ffceddddcc0cc2cc20...",
          "..........10cdddd2ccccc2121cc...",
          "..........cccdddccd1cc2c111110..",
          ".........12cdddcc111c21110002c..",
          ".........1ccddcc2c211111101112..",
          ".........1ccdcccc121f1110000121.",
          "........0ccccc2cddc1111010001c2.",
          "........01ccccc2c1020100000011c.",
          ".......1dc2cc2cdedc010000..0011.",
          ".......1cec2c2dec11101000...011.",
          ".......00cc1ccd200000010.1..010.",
          "........a11001109b0010..00.0110.",
          ".1cd...0fa0cc00aa0211...010010..",
          "0000c...c12c1c101c110....0110...",
          "0..010..02221c101110............",
          "...010..012111c11200............",
          "...11...c0c101c20001.....0dccd0.",
          "..110..020c100cc00100....c1001c.",
          ".211...01c21011cc1201....c00.10c",
          "0c1....c0d20001cc01011..0101..2c",
          "012...c10c10000cd0120120c1011.01",
          "c120cc10cc100001d001c0012100..0.",
          "0110000cc1110000cd001cc1c100000.",
          ".01cccdc10010.001cd0101cc10111c.",
          ".02122110010..0011cdcdcc11000001",
          "..011100..0.....0101121100.....0",
          "...................10100........",
        ],
        anchors: { head: { x: 16, y: 6 }, left_eye: { x: 8, y: 16 }, right_eye: { x: 15, y: 16 }, left_lift: { x: 8, y: 15 }, right_lift: { x: 15, y: 15 }, left_sway: { x: 7, y: 16 }, right_sway: { x: 14, y: 16 } },
        expressions: {
          shut: [
            [
              { at: "left_eye", pixels: ["0..", "bbb", "..."] },
              { at: "right_eye", pixels: [".00", "bbb", "..."] },
            ],
          ],
          sleeping: [
            [
              { at: "left_eye", pixels: ["0..", "bbb", "..."] },
              { at: "right_eye", pixels: [".00", "bbb", "..."] },
            ],
          ],
          thinking: [
            [],
            [
              { at: "left_lift", pixels: ["a..", "fa.", "00.", "..."] },
              { at: "right_lift", pixels: [".9b", "aa0", "00.", "..."] },
            ],
          ],
          waiting: [
            [
              { at: "left_sway", pixels: ["a0...", "fa0..", "....."] },
              { at: "right_sway", pixels: [".9b0.", "aa0..", "....."] },
            ],
            [
              { at: "left_sway", pixels: [".0a..", ".0fa.", "....."] },
              { at: "right_sway", pixels: ["..09b", ".0aa.", "....."] },
            ],
          ],
          hurt: [
            [
              { at: "left_eye", pixels: ["99.", "009", "99."] },
              { at: "right_eye", pixels: [".99", "90.", ".99"] },
            ],
          ],
          "pet:cheerful": [
            [
              { at: "left_eye", pixels: ["09.", "909", "..."] },
              { at: "right_eye", pixels: [".90", "909", "..."] },
            ],
          ],
          "pet:sarcastic": [
            [
              { at: "left_eye", pixels: ["0..", "999", "..."] },
              { at: "right_eye", pixels: [".00", "999", "..."] },
            ],
          ],
          "pet:dreamy": [
            [
              { at: "left_eye", pixels: ["9.9", "09.", "..."] },
              { at: "right_eye", pixels: ["909", "09.", "..."] },
            ],
          ],
        },
      },
    },
    palette: ["#04041c", "#1a1a3a", "#29355a", "#41547c", "#6a7d9c", "#93a5b8", "#b4c6d2", "#d8e2ea", "#f2f8f8", "#e8102a", "#a81024", "#54101f", "#4a5565", "#6b7c88", "#98a9ad", "#66403c"],
    expressions: {
      open: [[]],
      // every Stage gives its own: the eyes are not drawn at one size, nor on one skin
      shut: [[]],
    },
    signature: {
      permission: [{ en: "The deep asks: may I?", fr: "D'en bas : un signe ?" }, { en: "Surface? Your call.", fr: "Remonter ? Tu décides." }, { en: "Tentacles wait. Go?", fr: "Tentacules suspendus." }],
      granted: [{ en: "Rising from the deep.", fr: "Ça remonte du fond." }, { en: "The sea moves. On it.", fr: "Remous. Je m'exécute." }, { en: "Good. Surfacing.", fr: "Vers la surface, donc." }],
      denied: [{ en: "Back to the deep.", fr: "Les abysses, voilà tout." }, { en: "The sea waits.", fr: "L'eau sait attendre." }, { en: "Denied. Sinking.", fr: "Soit. Je sombre." }],
      woke: [{ en: "The deep stirs.", fr: "Le fond s'agite." }, { en: "Who woke the sea?", fr: "Qui réveille la mer ?" }, { en: "Tentacles uncoil.", fr: "Tentacules déroulés." }],
      long_work: [{ en: "Long storm. Held.", fr: "Tempête traversée." }, { en: "Sea worked all night.", fr: "Nuit entière sous l'eau." }, { en: "Deep work, deep sea.", fr: "Du travail de fond." }],
      big_diff: [{ en: "Every ship moved.", fr: "Chaque navire déplacé." }, { en: "The sea reshaped.", fr: "Fonds remodelés." }, { en: "Storm of files.", fr: "Mer démontée. Voilà." }],
      streak: [{ en: "Ships. Ships. Ships.", fr: "Navire. Navire. Navire." }, { en: "The deep is patient.", fr: "Rien ne presse, en bas." }, { en: "Cold anger. Waiting.", fr: "Colère froide. Patience." }],
      compacted: [{ en: "The sea calmed.", fr: "Houle tombée." }, { en: "Deep swept.", fr: "Abysses dégagés." }, { en: "Still water again.", fr: "Surface lisse, enfin." }],
      retried: [{ en: "Rise again.", fr: "Nouvelle remontée." }, { en: "The sea returns.", fr: "Les eaux reviennent." }, { en: "Once more, from deep.", fr: "Troisième vague." }],
      todos_done: [{ en: "The sea is still.", fr: "Calme plat." }, { en: "Every ship accounted.", fr: "Navires tous comptés." }, { en: "Done. Sinking.", fr: "Je coule, satisfait." }],
      evolved: [{ en: "Longer reach.", fr: "Tout est à portée." }, { en: "Deeper. Grander.", fr: "Deux nouveaux bras." }, { en: "The sea grew.", fr: "L'océan a grandi." }],
      hatched: [{ en: "A kraken. Beware.", fr: "Kraken. Ne crie pas." }, { en: "From the deep. Hello.", fr: "Venu des abysses." }, { en: "The sea has eyes now.", fr: "La mer a des yeux." }],
      choice: [{ en: "Choose, small one.", fr: "Alors, petite chose ?" }, { en: "The deep offers two.", fr: "D'en bas, deux routes." }, { en: "Decide.", fr: "Tranche, maintenant." }],
    },
  },
  {
    id: "unicorn",
    label: { en: "unicorn", fr: "licorne" },
    gender: "f",
    rarity: "epic",
    sheet: { dreamy: 3, cheerful: 2, chatter: 1 },
    maps: {
      hatchling: {
        pixels: [
          "................................",
          "................................",
          "................................",
          "................................",
          "......00000000...0..............",
          "..070.0804755230090.............",
          "..180008077457509470............",
          "..64800dd07755307790............",
          "..44071d80373a094790............",
          "..047746dd17aa694750............",
          "..007373d4543a7947250...........",
          "..0953743551a39981170...........",
          ".079345745727999971a50..........",
          ".099972551899999971430..........",
          ".000099722797000777430..........",
          ".0209199999909010774a0..........",
          ".0082099999008003774a0..........",
          ".000009999900000a76323..00......",
          ".072009999901000a74350.07370....",
          ".0771999999923277715300575640...",
          ".07999999999998786330760aaa430..",
          ".0999899949999897030699803aa70..",
          ".00989999979997716009999605a50..",
          "..0479999879777069983799702a30..",
          "...076111777700699909999703a30..",
          "....00777700067998779999703a1...",
          "....08403555600996679997623300..",
          "...0990026609999926077870353000.",
          "...0781030299979730237770035610.",
          "....33333077852601429976001330..",
          ".....0200004100003036100........",
          "..........000....0000...........",
        ],
        anchors: { head: { x: 13, y: 5 }, left_eye: { x: 2, y: 14 }, right_eye: { x: 11, y: 14 }, left_lift: { x: 2, y: 13 }, right_lift: { x: 11, y: 13 }, left_sway: { x: 1, y: 14 }, right_sway: { x: 10, y: 14 } },
        expressions: {
          shut: [
            [
              { at: "left_eye", pixels: ["999.", "9999", "9999", "0000", ".999"] },
              { at: "right_eye", pixels: ["..998.", ".99987", "999987", "00000.", "99998.", ".999.."] },
            ],
          ],
          sleeping: [
            [
              { at: "left_eye", pixels: ["999.", "9999", "9999", "0000", ".999"] },
              { at: "right_eye", pixels: ["..998.", ".99987", "999987", "00000.", "99998.", ".999.."] },
            ],
          ],
          thinking: [
            [],
            [
              { at: "left_lift", pixels: ["000.", "2091", "0820", "0000", "9200", ".999"] },
              { at: "right_lift", pixels: ["..000.", ".09010", "008003", "000007", "01000.", "92328.", ".999.."] },
            ],
          ],
          waiting: [
            [
              { at: "left_sway", pixels: ["0009..", "20919.", "08209.", "00009.", ".2009."] },
              { at: "right_sway", pixels: ["..0008..", ".090107.", "0080037.", "000008..", "010008..", ".2329..."] },
            ],
            [
              { at: "left_sway", pixels: [".9000.", ".92091", ".90820", ".90000", "..9200"] },
              { at: "right_sway", pixels: ["...9000.", "..909010", ".9008003", ".900000.", ".901000.", "..9232.."] },
            ],
          ],
          hurt: [
            [
              { at: "left_eye", pixels: ["999.", "9009", "9990", "9009", ".999"] },
              { at: "right_eye", pixels: ["..998.", ".90087", "909987", "99008.", "99998.", ".999.."] },
            ],
          ],
          "pet:cheerful": [
            [
              { at: "left_eye", pixels: ["999.", "9999", "9009", "0990", ".999"] },
              { at: "right_eye", pixels: ["..998.", ".99987", "900087", "09990.", "99998.", ".999.."] },
            ],
          ],
          "pet:sarcastic": [
            [
              { at: "left_eye", pixels: ["999.", "9999", "0000", "....", "...."] },
              { at: "right_eye", pixels: ["..998.", ".99987", "000007", "......", "......", "......"] },
            ],
          ],
          "pet:dreamy": [
            [
              { at: "left_eye", pixels: ["999.", "9999", "0990", "9009", ".999"] },
              { at: "right_eye", pixels: ["..998.", ".99987", "099907", "90008.", "99998.", ".999.."] },
            ],
          ],
        },
      },
      young: {
        pixels: [
          "........10......................",
          "........0d0.....................",
          "........0d0.....................",
          "........0be5750.................",
          "....19050dd0aac099..............",
          "....b5c70dde7a70990.............",
          "....739a0ede7509cb0.............",
          "....09970edeb555cb1.............",
          "...09a5452fa5297c850............",
          "...577137cc519997075............",
          "..0551797c799979857c0...........",
          "..151509953990b990a92...........",
          ".00c349099990b3570a750..........",
          "..c503009990010090ab50..........",
          "...10b039992202185ab50..........",
          "....0b999999119975a830..........",
          "....09b9999998870abc10..........",
          "....09b9991999805ac00...........",
          ".....08bbbbb7705a843..0.........",
          "......088830554a854207b70.......",
          "........055588cac353c88870......",
          ".......08b999bca5005aa9b77......",
          ".......089999907a37455aab50.....",
          ".......7799999955087445ab50.....",
          "......09b8199b8959b8023ab5.00...",
          "...00239b32990749998004a70024...",
          "..fdfb098099b55b999805cac00050..",
          "..efd54970997100988705ca855550..",
          "..fee42850990fbf97540005abb54...",
          "..0ee0ddeef50eed750...405550....",
          "......ff0dde0eee30..............",
          ".........000.010................",
        ],
        anchors: { head: { x: 16, y: 7 }, left_eye: { x: 5, y: 11 }, right_eye: { x: 11, y: 11 }, left_lift: { x: 5, y: 10 }, right_lift: { x: 11, y: 10 }, left_sway: { x: 4, y: 11 }, right_sway: { x: 10, y: 11 } },
        expressions: {
          shut: [
            [
              { at: "left_eye", pixels: [".9.", ".99", "999", "000"] },
              { at: "right_eye", pixels: ["..99.", ".9999", "99999", "00000", ".99.."] },
            ],
          ],
          sleeping: [
            [
              { at: "left_eye", pixels: [".9.", ".99", "999", "000"] },
              { at: "right_eye", pixels: ["..99.", ".9999", "99999", "00000", ".99.."] },
            ],
          ],
          thinking: [
            [],
            [
              { at: "left_lift", pixels: [".0.", ".90", "300", "903", ".99"] },
              { at: "right_lift", pixels: ["..0b.", ".0b35", "00100", "22021", "91199", ".99.."] },
            ],
          ],
          waiting: [
            [
              { at: "left_sway", pixels: [".09..", ".909.", "3009.", ".039."] },
              { at: "right_sway", pixels: ["..0b9..", ".0b359.", "001009.", "220219.", ".119..."] },
            ],
            [
              { at: "left_sway", pixels: ["..90.", "..990", ".9300", "..903"] },
              { at: "right_sway", pixels: ["...90b.", "..90b35", ".900100", ".922021", "..911.."] },
            ],
          ],
          hurt: [
            [
              { at: "left_eye", pixels: [".9.", "009", "990", "009"] },
              { at: "right_eye", pixels: ["..99.", ".9009", "90999", "99009", ".99.."] },
            ],
          ],
          "pet:cheerful": [
            [
              { at: "left_eye", pixels: [".9.", ".99", "909", "090"] },
              { at: "right_eye", pixels: ["..99.", ".9999", "90009", "09990", ".99.."] },
            ],
          ],
          "pet:sarcastic": [
            [
              { at: "left_eye", pixels: [".9.", ".99", "000", "..."] },
              { at: "right_eye", pixels: ["..99.", ".9999", "00000", ".....", "....."] },
            ],
          ],
          "pet:dreamy": [
            [
              { at: "left_eye", pixels: [".9.", ".99", "090", ".09"] },
              { at: "right_eye", pixels: ["..99.", ".9999", "09990", "90009", ".99.."] },
            ],
          ],
        },
      },
      adult: {
        pixels: [
          "................................",
          "................................",
          "...1............................",
          "....d...........................",
          "....0d3.00......................",
          ".....e1707cc....................",
          ".....4e7c747c...................",
          "....0424971a70..................",
          "....47700875ca..................",
          ".....9978882751.................",
          "....098884914c2.................",
          "....7453048cc71.......78c0......",
          "....340448412540.....ca7850.....",
          ".....002589c57452999143cc74.....",
          "......4258953ca48899983cc754....",
          ".....0327787757c99889903cc54....",
          ".....5534c999455998898c3475.....",
          ".....05798898c57887898c3473.....",
          "......3778898258874998c4a43.....",
          ".......0ccc897ccc4c98803aa00....",
          ".......054579c4430078703a40.....",
          "........930980..22008804a5c0....",
          "........84098...132.c9055a400...",
          "........05.87....230.55244745...",
          "........0c.9c.....30.0803c540...",
          "........05085.....40..c.0444....",
          ".........4.50.....3...8.0040....",
          ".........5.90....32...80131.....",
          "........08.90....43...9100......",
          "........73082...03....80.0......",
          ".......0d1080...32...0e0........",
          "........0.ee..........0.........",
        ],
        anchors: { head: { x: 9, y: 5 }, eye: { x: 7, y: 8 }, eye_lift: { x: 7, y: 7 }, eye_sway: { x: 6, y: 8 } },
        expressions: {
          shut: [
            [
              { at: "eye", pixels: ["33", ".."] },
            ],
          ],
          sleeping: [
            [
              { at: "eye", pixels: ["33", ".."] },
            ],
          ],
          thinking: [
            [],
            [
              { at: "eye_lift", pixels: ["00", "88", ".."] },
            ],
          ],
          waiting: [
            [
              { at: "eye_sway", pixels: ["008.", "...."] },
            ],
            [
              { at: "eye_sway", pixels: [".800", "...."] },
            ],
          ],
          hurt: [
            [
              { at: "eye", pixels: ["08", ".0"] },
            ],
          ],
          "pet:cheerful": [
            [
              { at: "eye", pixels: ["80", "0."] },
            ],
          ],
          "pet:sarcastic": [
            [
              { at: "eye", pixels: ["03", ".."] },
            ],
          ],
          "pet:dreamy": [
            [
              { at: "eye", pixels: ["88", "33"] },
            ],
          ],
        },
      },
      elder: {
        pixels: [
          "................................",
          "................................",
          "...0............................",
          "....f...........................",
          "....00..........................",
          ".....e0..0......................",
          "......e04360....................",
          ".....0fe413a6...................",
          ".....844641681..................",
          ".....0940138860.................",
          ".....9988734660.................",
          "....09868734660.................",
          "....407400703a30................",
          "....2330038048a2........00......",
          "....046027846384007980088980....",
          ".....800379808476899994338a4....",
          ".....60334898167699799801a87....",
          "......304489906419868884066a....",
          "......6088998042388499841664....",
          "......4078888321777399643373....",
          "......0037769406644488603660....",
          ".......013488434400088614a33....",
          "........06098000.11148414a4003..",
          ".........7086.....3304714a60.00.",
          ".........8034......3204737a0083.",
          ".........7086......03.442376a60.",
          ".........6004......60.03033330..",
          ".........8004......4..03..200...",
          "........093160....440.660.......",
          "........042880....f30.460.......",
          "........ee1e60...0f0..d10.......",
          "........00fe1.........00........",
        ],
        anchors: { head: { x: 11, y: 6 }, left_eye: { x: 5, y: 9 }, right_eye: { x: 8, y: 9 }, left_lift: { x: 5, y: 8 }, right_lift: { x: 8, y: 8 }, right_sway: { x: 7, y: 9 } },
        expressions: {
          shut: [
            [
              { at: "left_eye", pixels: ["3", "."] },
              { at: "right_eye", pixels: ["33", ".."] },
            ],
          ],
          sleeping: [
            [
              { at: "left_eye", pixels: ["3", "."] },
              { at: "right_eye", pixels: ["33", ".."] },
            ],
          ],
          thinking: [
            [],
            [
              { at: "left_lift", pixels: ["0", "8", "."] },
              { at: "right_lift", pixels: ["01", "88", ".."] },
            ],
          ],
          waiting: [
            [
              { at: "left_eye", pixels: ["0.", ".."] },
              { at: "right_sway", pixels: ["018.", "...."] },
            ],
            [
              { at: "left_eye", pixels: ["80", ".."] },
              { at: "right_sway", pixels: [".801", "...."] },
            ],
          ],
          hurt: [
            [
              { at: "left_eye", pixels: ["8", "0"] },
              { at: "right_eye", pixels: ["08", ".0"] },
            ],
          ],
          "pet:cheerful": [
            [
              { at: "left_eye", pixels: ["0", "."] },
              { at: "right_eye", pixels: ["80", "0."] },
            ],
          ],
          "pet:sarcastic": [
            [
              { at: "left_eye", pixels: ["3", "."] },
              { at: "right_eye", pixels: ["03", ".."] },
            ],
          ],
          "pet:dreamy": [
            [
              { at: "left_eye", pixels: ["8", "3"] },
              { at: "right_eye", pixels: ["88", "33"] },
            ],
          ],
        },
      },
    },
    palette: ["#05041c", "#2b1a3e", "#4c3a68", "#72508f", "#8678a8", "#a87ccb", "#a89dc3", "#ccb2e2", "#cfd4e6", "#f1f4f5", "#94e0d2", "#f6d7c0", "#d493db", "#efcb5b", "#bb7c2d", "#704c22"],
    expressions: {
      open: [[]],
      // every Stage gives its own: the eyes are not drawn at one size, nor on one skin
      shut: [[]],
    },
    signature: {
      permission: [{ en: "Sparkle: may I?", fr: "Corne baissée. J'ose ?" }, { en: "Horn tilts. Allowed?", fr: "Tu me laisses briller ?" }, { en: "Your wish, my call.", fr: "Fais un vœu. J'écoute." }],
      granted: [{ en: "Sparkling in!", fr: "Paillettes en avant !" }, { en: "Horn aglow. On it.", fr: "Corne allumée. Hop !" }, { en: "Lovely. Prancing.", fr: "Charmant. Je caracole." }],
      denied: [{ en: "Sparkle dims. Okay.", fr: "L'éclat retombe un peu." }, { en: "Back to the meadow.", fr: "Direction le pré." }, { en: "Fine. Dreaming.", fr: "Rêvons plutôt." }],
      woke: [{ en: "Dreams... fading. Up.", fr: "Mes rêves s'effilochent." }, { en: "Sparkle returning.", fr: "Paillettes, me revoilà." }, { en: "Mm. Meadow morning.", fr: "Rosée. Le pré s'éveille." }],
      long_work: [{ en: "Long gallop. Done.", fr: "Quel galop ! Et voilà." }, { en: "Rainbow at the end.", fr: "L'arc-en-ciel arrive." }, { en: "Dreamed it through.", fr: "Tout ça en rêvant." }],
      big_diff: [{ en: "Whole meadow bloomed!", fr: "Fleurs sur tout le pré !" }, { en: "Rainbows everywhere.", fr: "Arc-en-ciel intégral !" }, { en: "Big sparkle, that.", fr: "Paillettes à la pelle !" }],
      streak: [{ en: "Horn stuck. Ow.", fr: "Corne coincée. Ouille." }, { en: "Tripped on a rainbow.", fr: "L'arc-en-ciel m'a eue." }, { en: "Sparkle flickered.", fr: "Plus beaucoup d'éclat." }],
      compacted: [{ en: "Meadow cleared.", fr: "Pré tondu. Ça respire." }, { en: "Fresh dew.", fr: "Un peu de rosée." }, { en: "Sparkle reset.", fr: "Paillettes rechargées." }],
      retried: [{ en: "Prance again.", fr: "Au galop ! Allez !" }, { en: "One more sparkle.", fr: "Rebelote, en brillant." }, { en: "Rainbow, retry.", fr: "Sous l'arc-en-ciel, hop." }],
      todos_done: [{ en: "Meadow in bloom!", fr: "Pré tout en fleurs !" }, { en: "Every star placed.", fr: "Les étoiles sont posées." }, { en: "Done. Perfect.", fr: "C'est parfait, non ?" }],
      evolved: [{ en: "Longer horn!", fr: "Corne rallongée !" }, { en: "Brighter sparkle.", fr: "Ça brille davantage !" }, { en: "Grown. Still magic.", fr: "Magie intacte. Voilà." }],
      hatched: [{ en: "A unicorn! Sparkle.", fr: "Licorne. Oui, vraiment." }, { en: "Rare and here. Hi!", fr: "Corne en premier. Tada !" }, { en: "Horn first. Hello.", fr: "J'ai rêvé de ce jour." }],
      choice: [{ en: "A choice! Sparkle!", fr: "Regarde ! Ça bifurque !" }, { en: "Which gift, then?", fr: "Tu préfères lequel ?" }, { en: "Choose beautifully.", fr: "Prends le plus beau." }],
    },
  },
];
