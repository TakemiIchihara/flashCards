import type { FlashcardsType } from '@/assets/Flashcards/Flashcards.type'

export const food: FlashcardsType<'noun'> = {
  id: 'noun-food',
  kind: 'noun',
  cards: [
    // ---------- Drinks ----------
    {
      id: 'food-water',
      word: 'water',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Wasser',
          CN: '水',
          IT: 'acqua',
          KR: '물',
          JP: '水',
        },
        pronunciation: { CN: 'shuǐ', KR: 'mul', JP: 'mizu' },
        gender: { DE: 'n', IT: 'f' },
      },
    },
    {
      id: 'food-coffee',
      word: 'coffee',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Kaffee',
          CN: '咖啡',
          IT: 'caffè',
          KR: '커피',
          JP: 'コーヒー',
        },
        pronunciation: { CN: 'kāfēi', KR: 'keopi', JP: 'kōhī' },
        gender: { DE: 'm', IT: 'm' },
      },
    },
    {
      id: 'food-tea',
      word: 'tea',
      masteryLevel: 1,
      tail: {
        translation: { DE: 'Tee', CN: '茶', IT: 'tè', KR: '차', JP: 'お茶' },
        pronunciation: { CN: 'chá', KR: 'cha', JP: 'ocha' },
        gender: { DE: 'm', IT: 'm' },
      },
    },
    {
      id: 'food-milk',
      word: 'milk',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Milch',
          CN: '牛奶',
          IT: 'latte',
          KR: '우유',
          JP: '牛乳',
        },
        pronunciation: { CN: 'niúnǎi', KR: 'uyu', JP: 'gyūnyū' },
        gender: { DE: 'f', IT: 'm' },
      },
    },
    {
      id: 'food-juice',
      word: 'juice',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Saft',
          CN: '果汁',
          IT: 'succo',
          KR: '주스',
          JP: 'ジュース',
        },
        pronunciation: { CN: 'guǒzhī', KR: 'juseu', JP: 'jūsu' },
        gender: { DE: 'm', IT: 'm' },
        plural: { DE: 'Säfte', IT: 'succhi' },
      },
    },
    {
      id: 'food-beer',
      word: 'beer',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Bier',
          CN: '啤酒',
          IT: 'birra',
          KR: '맥주',
          JP: 'ビール',
        },
        pronunciation: { CN: 'píjiǔ', KR: 'maekju', JP: 'bīru' },
        gender: { DE: 'n', IT: 'f' },
        plural: { DE: 'Biere', IT: 'birre' },
      },
    },
    {
      id: 'food-wine',
      word: 'wine',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Wein',
          CN: '葡萄酒',
          IT: 'vino',
          KR: '와인',
          JP: 'ワイン',
        },
        pronunciation: { CN: 'pútaojiǔ', KR: 'wain', JP: 'wain' },
        gender: { DE: 'm', IT: 'm' },
        plural: { DE: 'Weine', IT: 'vini' },
      },
    },
    // ---------- Food ----------
    {
      id: 'food-bread',
      word: 'bread',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Brot',
          CN: '面包',
          IT: 'pane',
          KR: '빵',
          JP: 'パン',
        },
        pronunciation: { CN: 'miànbāo', KR: 'ppang', JP: 'pan' },
        gender: { DE: 'n', IT: 'm' },
        plural: { DE: 'Brote', IT: 'pani' },
      },
    },
    {
      id: 'food-rice',
      word: 'rice',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Reis',
          CN: '米饭',
          IT: 'riso',
          KR: '밥',
          JP: 'ご飯',
        },
        pronunciation: { CN: 'mǐfàn', KR: 'bap', JP: 'gohan' },
        gender: { DE: 'm', IT: 'm' },
      },
    },
    {
      id: 'food-egg',
      word: 'egg',
      masteryLevel: 1,
      tail: {
        translation: { DE: 'Ei', CN: '鸡蛋', IT: 'uovo', KR: '계란', JP: '卵' },
        pronunciation: { CN: 'jīdàn', KR: 'gyeran', JP: 'tamago' },
        gender: { DE: 'n', IT: 'm' },
        plural: { DE: 'Eier', IT: 'uova' },
      },
    },
    {
      id: 'food-meat',
      word: 'meat',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Fleisch',
          CN: '肉',
          IT: 'carne',
          KR: '고기',
          JP: '肉',
        },
        pronunciation: { CN: 'ròu', KR: 'gogi', JP: 'niku' },
        gender: { DE: 'n', IT: 'f' },
      },
    },
    {
      id: 'food-fish',
      word: 'fish',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Fisch',
          CN: '鱼',
          IT: 'pesce',
          KR: '생선',
          JP: '魚',
        },
        pronunciation: { CN: 'yú', KR: 'saengseon', JP: 'sakana' },
        gender: { DE: 'm', IT: 'm' },
        plural: { DE: 'Fische', IT: 'pesci' },
      },
    },
    {
      id: 'food-vegetables',
      word: 'vegetables',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Gemüse',
          CN: '蔬菜',
          IT: 'verdura',
          KR: '채소',
          JP: '野菜',
        },
        pronunciation: { CN: 'shūcài', KR: 'chaeso', JP: 'yasai' },
        gender: { DE: 'n', IT: 'f' },
        plural: { IT: 'verdure' },
      },
    },
    {
      id: 'food-fruit',
      word: 'fruit',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Obst',
          CN: '水果',
          IT: 'frutta',
          KR: '과일',
          JP: '果物',
        },
        pronunciation: { CN: 'shuǐguǒ', KR: 'gwail', JP: 'kudamono' },
        gender: { DE: 'n', IT: 'f' },
      },
    },
    {
      id: 'food-apple',
      word: 'apple',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Apfel',
          CN: '苹果',
          IT: 'mela',
          KR: '사과',
          JP: 'りんご',
        },
        pronunciation: { CN: 'píngguǒ', KR: 'sagwa', JP: 'ringo' },
        gender: { DE: 'm', IT: 'f' },
        plural: { DE: 'Äpfel', IT: 'mele' },
      },
    },
    {
      id: 'food-salt',
      word: 'salt',
      masteryLevel: 1,
      tail: {
        translation: { DE: 'Salz', CN: '盐', IT: 'sale', KR: '소금', JP: '塩' },
        pronunciation: { CN: 'yán', KR: 'sogeum', JP: 'shio' },
        gender: { DE: 'n', IT: 'm' },
      },
    },
    {
      id: 'food-sugar',
      word: 'sugar',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Zucker',
          CN: '糖',
          IT: 'zucchero',
          KR: '설탕',
          JP: '砂糖',
        },
        pronunciation: { CN: 'táng', KR: 'seoltang', JP: 'satō' },
        gender: { DE: 'm', IT: 'm' },
      },
    },
    // ---------- Meals ----------
    {
      id: 'food-breakfast',
      word: 'breakfast',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Frühstück',
          CN: '早饭',
          IT: 'colazione',
          KR: '아침밥',
          JP: '朝ご飯',
        },
        pronunciation: { CN: 'zǎofàn', KR: 'achimbap', JP: 'asagohan' },
        gender: { DE: 'n', IT: 'f' },
        plural: { DE: 'Frühstücke', IT: 'colazioni' },
      },
    },
    {
      id: 'food-lunch',
      word: 'lunch',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Mittagessen',
          CN: '午饭',
          IT: 'pranzo',
          KR: '점심',
          JP: '昼ご飯',
        },
        pronunciation: { CN: 'wǔfàn', KR: 'jeomsim', JP: 'hirugohan' },
        gender: { DE: 'n', IT: 'm' },
        plural: { IT: 'pranzi' },
      },
    },
    {
      id: 'food-dinner',
      word: 'dinner',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Abendessen',
          CN: '晚饭',
          IT: 'cena',
          KR: '저녁',
          JP: '晩ご飯',
        },
        pronunciation: { CN: 'wǎnfàn', KR: 'jeonyeok', JP: 'bangohan' },
        gender: { DE: 'n', IT: 'f' },
        plural: { IT: 'cene' },
      },
    },
  ],
}
