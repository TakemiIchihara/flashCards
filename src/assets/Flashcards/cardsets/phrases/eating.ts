import type { FlashcardsType } from '../../Flashcards.type'

export const eating: FlashcardsType<'phrase'> = {
  id: 'phrases-eating',
  kind: 'phrase',
  cards: [
    {
      id: 'phrase-shall-we-go-eat',
      word: 'Shall we go and eat?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Gehen wir essen?',
          CN: '我们去吃饭吧',
          IT: 'Andiamo a mangiare?',
          KR: '밥 먹으러 갈까요?',
          JP: 'ご飯を食べに行きませんか?',
          ES: '¿Vamos a comer?',
        },
        pronunciation: {
          CN: 'wǒmen qù chīfàn ba',
          KR: 'bap meogeureo galkkayo',
          JP: 'gohan o tabe ni ikimasen ka',
        },
        usedNewWords: [
          {
            word: 'eat',
            meaning: [
              { lang: 'DE', text: 'essen' },
              { lang: 'CN', text: '吃', pronunciation: 'chī' },
              { lang: 'IT', text: 'mangiare' },
              { lang: 'KR', text: '먹다', pronunciation: 'meokda' },
              { lang: 'JP', text: '食べる', pronunciation: 'taberu' },
              { lang: 'ES', text: 'comer' },
            ],
          },
          {
            word: 'meal / rice',
            meaning: [
              { lang: 'CN', text: '饭', pronunciation: 'fàn' },
              { lang: 'KR', text: '밥', pronunciation: 'bap' },
              { lang: 'JP', text: 'ご飯', pronunciation: 'gohan' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-the-menu-please',
      word: 'The menu, please',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Die Speisekarte, bitte',
          CN: '请给我菜单',
          IT: 'Il menù, per favore',
          KR: '메뉴판 주세요',
          JP: 'メニューをください',
          ES: 'La carta, por favor',
        },
        pronunciation: {
          CN: 'qǐng gěi wǒ càidān',
          KR: 'menyupan juseyo',
          JP: 'menyū o kudasai',
        },
        usedNewWords: [
          {
            word: 'menu',
            meaning: [
              { lang: 'DE', text: 'Speisekarte' },
              { lang: 'CN', text: '菜单', pronunciation: 'càidān' },
              { lang: 'IT', text: 'menù' },
              { lang: 'KR', text: '메뉴판', pronunciation: 'menyupan' },
              { lang: 'JP', text: 'メニュー', pronunciation: 'menyū' },
              { lang: 'ES', text: 'carta' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-what-do-you-recommend',
      word: 'What do you recommend?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Was empfehlen Sie?',
          CN: '您推荐什么?',
          IT: 'Cosa mi consiglia?',
          KR: '추천 메뉴가 뭐예요?',
          JP: 'おすすめは何ですか?',
          ES: '¿Qué me recomienda?',
        },
        pronunciation: {
          CN: 'nín tuījiàn shénme',
          KR: 'chucheon menyuga mwoyeyo',
          JP: 'osusume wa nan desu ka',
        },
        usedNewWords: [
          {
            word: 'recommend',
            meaning: [
              { lang: 'DE', text: 'empfehlen' },
              { lang: 'CN', text: '推荐', pronunciation: 'tuījiàn' },
              { lang: 'IT', text: 'consigliare' },
              { lang: 'KR', text: '추천', pronunciation: 'chucheon' },
              { lang: 'JP', text: 'おすすめ', pronunciation: 'osusume' },
              { lang: 'ES', text: 'recomendar' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-im-allergic-to',
      word: "I'm allergic to …",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich bin allergisch gegen …',
          CN: '我对…过敏',
          IT: 'Sono allergico/a a …',
          KR: '…알레르기가 있어요',
          JP: '…アレルギーがあります',
          ES: 'Soy alérgico/a a …',
        },
        pronunciation: {
          CN: 'wǒ duì … guòmǐn',
          KR: '… allereugiga isseoyo',
          JP: '… arerugī ga arimasu',
        },
        usedNewWords: [
          {
            word: 'allergic / allergy',
            meaning: [
              { lang: 'DE', text: 'allergisch' },
              { lang: 'CN', text: '过敏', pronunciation: 'guòmǐn' },
              { lang: 'IT', text: 'allergico' },
              { lang: 'KR', text: '알레르기', pronunciation: 'allereugi' },
              { lang: 'JP', text: 'アレルギー', pronunciation: 'arerugī' },
              { lang: 'ES', text: 'alérgico' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-i-dont-eat-meat',
      word: "I don't eat meat",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich esse kein Fleisch',
          CN: '我不吃肉',
          IT: 'Non mangio carne',
          KR: '고기는 안 먹어요',
          JP: '肉は食べません',
          ES: 'No como carne',
        },
        pronunciation: {
          CN: 'wǒ bù chī ròu',
          KR: 'gogineun an meogeoyo',
          JP: 'niku wa tabemasen',
        },
        usedNewWords: [
          {
            word: 'meat',
            meaning: [
              { lang: 'DE', text: 'Fleisch' },
              { lang: 'CN', text: '肉', pronunciation: 'ròu' },
              { lang: 'IT', text: 'carne' },
              { lang: 'KR', text: '고기', pronunciation: 'gogi' },
              { lang: 'JP', text: '肉', pronunciation: 'niku' },
              { lang: 'ES', text: 'carne' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-not-spicy-please',
      word: 'Not spicy, please',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Bitte nicht scharf',
          CN: '请不要辣',
          IT: 'Non piccante, per favore',
          KR: '안 맵게 해 주세요',
          JP: '辛くしないでください',
          ES: 'Sin picante, por favor',
        },
        pronunciation: {
          CN: 'qǐng bú yào là',
          KR: 'an maepge hae juseyo',
          JP: 'karaku shinaide kudasai',
        },
        usedNewWords: [
          {
            word: 'spicy',
            meaning: [
              { lang: 'DE', text: 'scharf' },
              { lang: 'CN', text: '辣', pronunciation: 'là' },
              { lang: 'IT', text: 'piccante' },
              { lang: 'KR', text: '맵다', pronunciation: 'maepda' },
              { lang: 'JP', text: '辛い', pronunciation: 'karai' },
              { lang: 'ES', text: 'picante' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-its-delicious',
      word: "It's delicious",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Das ist lecker',
          CN: '很好吃',
          IT: 'È buonissimo',
          KR: '맛있어요',
          JP: 'おいしいです',
          ES: 'Está riquísimo',
        },
        pronunciation: {
          CN: 'hěn hǎochī',
          KR: 'masisseoyo',
          JP: 'oishii desu',
        },
        usedNewWords: [
          {
            word: 'delicious',
            meaning: [
              { lang: 'DE', text: 'lecker' },
              { lang: 'CN', text: '好吃', pronunciation: 'hǎochī' },
              { lang: 'IT', text: 'buono' },
              { lang: 'KR', text: '맛있다', pronunciation: 'masitda' },
              { lang: 'JP', text: 'おいしい', pronunciation: 'oishii' },
              { lang: 'ES', text: 'rico' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-one-more-please',
      word: 'One more, please',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Noch eins, bitte',
          CN: '再来一个',
          IT: 'Un altro, per favore',
          KR: '하나 더 주세요',
          JP: 'もう一つください',
          ES: 'Otro, por favor',
        },
        pronunciation: {
          CN: 'zài lái yí ge',
          KR: 'hana deo juseyo',
          JP: 'mō hitotsu kudasai',
        },
        usedNewWords: [
          {
            word: 'more / again',
            meaning: [
              { lang: 'DE', text: 'noch' },
              { lang: 'CN', text: '再', pronunciation: 'zài' },
              { lang: 'IT', text: 'altro' },
              { lang: 'KR', text: '더', pronunciation: 'deo' },
              { lang: 'JP', text: 'もう', pronunciation: 'mō' },
              { lang: 'ES', text: 'otro' },
            ],
          },
          {
            word: 'one',
            meaning: [
              { lang: 'DE', text: 'eins' },
              { lang: 'CN', text: '一个', pronunciation: 'yí ge' },
              { lang: 'KR', text: '하나', pronunciation: 'hana' },
              { lang: 'JP', text: '一つ', pronunciation: 'hitotsu' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-im-full',
      word: "I'm full",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich bin satt',
          CN: '我吃饱了',
          IT: 'Sono pieno/a',
          KR: '배불러요',
          JP: 'お腹いっぱいです',
          ES: 'Estoy lleno/a',
        },
        pronunciation: {
          CN: 'wǒ chībǎo le',
          KR: 'baebulleoyo',
          JP: 'onaka ippai desu',
        },
        usedNewWords: [
          {
            word: 'full (from eating)',
            meaning: [
              { lang: 'DE', text: 'satt' },
              { lang: 'CN', text: '饱', pronunciation: 'bǎo' },
              { lang: 'IT', text: 'pieno' },
              { lang: 'KR', text: '배부르다', pronunciation: 'baebureuda' },
              { lang: 'JP', text: 'いっぱい', pronunciation: 'ippai' },
              { lang: 'ES', text: 'lleno' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-to-go-please',
      word: 'To go, please',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Zum Mitnehmen, bitte',
          CN: '我要带走',
          IT: 'Da portare via, per favore',
          KR: '포장해 주세요',
          JP: '持ち帰りでお願いします',
          ES: 'Para llevar, por favor',
        },
        pronunciation: {
          CN: 'wǒ yào dàizǒu',
          KR: 'pojanghae juseyo',
          JP: 'mochikaeri de onegai shimasu',
        },
        usedNewWords: [
          {
            word: 'take away',
            meaning: [
              { lang: 'DE', text: 'mitnehmen' },
              { lang: 'CN', text: '带走', pronunciation: 'dàizǒu' },
              { lang: 'IT', text: 'portare via' },
              { lang: 'KR', text: '포장', pronunciation: 'pojang' },
              { lang: 'JP', text: '持ち帰り', pronunciation: 'mochikaeri' },
              { lang: 'ES', text: 'para llevar' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-shall-we-split-the-bill',
      word: 'Shall we split the bill?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Zahlen wir getrennt?',
          CN: '我们分开付吧',
          IT: 'Facciamo alla romana?',
          KR: '각자 계산할까요?',
          JP: '割り勘にしましょうか?',
          ES: '¿Pagamos a medias?',
        },
        pronunciation: {
          CN: 'wǒmen fēnkāi fù ba',
          KR: 'gakja gyesanhalkkayo',
          JP: 'warikan ni shimashō ka',
        },
        usedNewWords: [
          {
            word: 'separately / split',
            meaning: [
              { lang: 'DE', text: 'getrennt' },
              { lang: 'CN', text: '分开', pronunciation: 'fēnkāi' },
              { lang: 'IT', text: 'alla romana' },
              { lang: 'KR', text: '각자', pronunciation: 'gakja' },
              { lang: 'JP', text: '割り勘', pronunciation: 'warikan' },
              { lang: 'ES', text: 'a medias' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-its-my-treat',
      word: "It's my treat",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich lade Sie ein',
          CN: '我请客',
          IT: 'Offro io',
          KR: '제가 살게요',
          JP: '私がおごります',
          ES: 'Invito yo',
        },
        pronunciation: {
          CN: 'wǒ qǐngkè',
          KR: 'jega salgeyo',
          JP: 'watashi ga ogorimasu',
        },
        usedNewWords: [
          {
            word: 'treat / invite',
            meaning: [
              { lang: 'DE', text: 'einladen' },
              { lang: 'CN', text: '请客', pronunciation: 'qǐngkè' },
              { lang: 'IT', text: 'offrire' },
              { lang: 'KR', text: '사다', pronunciation: 'sada' },
              { lang: 'JP', text: 'おごる', pronunciation: 'ogoru' },
              { lang: 'ES', text: 'invitar' },
            ],
          },
        ],
      },
    },
  ],
}
