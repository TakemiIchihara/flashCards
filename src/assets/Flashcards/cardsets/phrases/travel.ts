import type { FlashcardsType } from '../../Flashcards.type'

export const travel: FlashcardsType<'phrase'> = {
  id: 'phrases-travel',
  kind: 'phrase',
  cards: [
    {
      id: 'phrase-where-is-the-toilet',
      word: 'Where is the toilet?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Wo ist die Toilette?',
          CN: '洗手间在哪里?',
          IT: "Dov'è il bagno?",
          KR: '화장실이 어디예요?',
          JP: 'トイレはどこですか?',
          ES: '¿Dónde está el baño?',
        },
        pronunciation: {
          CN: 'xǐshǒujiān zài nǎlǐ',
          KR: 'hwajangsiri eodiyeyo',
          JP: 'toire wa doko desu ka',
        },
        usedNewWords: [
          {
            word: 'where',
            meaning: [
              { lang: 'DE', text: 'wo' },
              { lang: 'CN', text: '哪里', pronunciation: 'nǎlǐ' },
              { lang: 'IT', text: 'dove' },
              { lang: 'KR', text: '어디', pronunciation: 'eodi' },
              { lang: 'JP', text: 'どこ', pronunciation: 'doko' },
              { lang: 'ES', text: 'dónde' },
            ],
          },
          {
            word: 'toilet',
            meaning: [
              { lang: 'DE', text: 'Toilette' },
              { lang: 'CN', text: '洗手间', pronunciation: 'xǐshǒujiān' },
              { lang: 'IT', text: 'bagno' },
              { lang: 'KR', text: '화장실', pronunciation: 'hwajangsil' },
              { lang: 'JP', text: 'トイレ', pronunciation: 'toire' },
              { lang: 'ES', text: 'baño' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-where-is-the-station',
      word: 'Where is the station?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Wo ist der Bahnhof?',
          CN: '车站在哪里?',
          IT: "Dov'è la stazione?",
          KR: '역이 어디예요?',
          JP: '駅はどこですか?',
          ES: '¿Dónde está la estación?',
        },
        pronunciation: {
          CN: 'chēzhàn zài nǎlǐ',
          KR: 'yeogi eodiyeyo',
          JP: 'eki wa doko desu ka',
        },
        usedNewWords: [
          {
            word: 'station',
            meaning: [
              { lang: 'DE', text: 'Bahnhof' },
              { lang: 'CN', text: '车站', pronunciation: 'chēzhàn' },
              { lang: 'IT', text: 'stazione' },
              { lang: 'KR', text: '역', pronunciation: 'yeok' },
              { lang: 'JP', text: '駅', pronunciation: 'eki' },
              { lang: 'ES', text: 'estación' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-im-lost',
      word: "I'm lost",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich habe mich verlaufen',
          CN: '我迷路了',
          IT: 'Mi sono perso/a',
          KR: '길을 잃었어요',
          JP: '道に迷いました',
          ES: 'Me he perdido',
        },
        pronunciation: {
          CN: 'wǒ mílù le',
          KR: 'gireul ireosseoyo',
          JP: 'michi ni mayoimashita',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-can-you-help-me',
      word: 'Can you help me?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Können Sie mir helfen?',
          CN: '您能帮我吗?',
          IT: 'Può aiutarmi?',
          KR: '도와주실 수 있어요?',
          JP: '手伝っていただけますか?',
          ES: '¿Puede ayudarme?',
        },
        pronunciation: {
          CN: 'nín néng bāng wǒ ma',
          KR: 'dowajusil su isseoyo',
          JP: 'tetsudatte itadakemasu ka',
        },
        usedNewWords: [
          {
            word: 'help',
            meaning: [
              { lang: 'DE', text: 'helfen' },
              { lang: 'CN', text: '帮', pronunciation: 'bāng' },
              { lang: 'IT', text: 'aiutare' },
              { lang: 'KR', text: '도와', pronunciation: 'dowa' },
              { lang: 'JP', text: '手伝う', pronunciation: 'tetsudau' },
              { lang: 'ES', text: 'ayudar' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-how-much-is-this',
      word: 'How much is this?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Wie viel kostet das?',
          CN: '这个多少钱?',
          IT: 'Quanto costa?',
          KR: '이거 얼마예요?',
          JP: 'これはいくらですか?',
          ES: '¿Cuánto cuesta?',
        },
        pronunciation: {
          CN: 'zhège duōshao qián',
          KR: 'igeo eolmayeyo',
          JP: 'kore wa ikura desu ka',
        },
        usedNewWords: [
          {
            word: 'this',
            meaning: [
              { lang: 'DE', text: 'das' },
              { lang: 'CN', text: '这个', pronunciation: 'zhège' },
              { lang: 'KR', text: '이거', pronunciation: 'igeo' },
              { lang: 'JP', text: 'これ', pronunciation: 'kore' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-table-for-two',
      word: 'A table for two, please',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Einen Tisch für zwei, bitte',
          CN: '两位',
          IT: 'Un tavolo per due, per favore',
          KR: '두 명이에요',
          JP: '二人です',
          ES: 'Una mesa para dos, por favor',
        },
        pronunciation: {
          CN: 'liǎng wèi',
          KR: 'du myeong ieyo',
          JP: 'futari desu',
        },
        usedNewWords: [
          {
            word: 'table',
            meaning: [
              { lang: 'DE', text: 'Tisch' },
              { lang: 'IT', text: 'tavolo' },
              { lang: 'ES', text: 'mesa' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-a-glass-of-water',
      word: 'I would like a glass of water',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich möchte ein Glas Wasser',
          CN: '我想要一杯水',
          IT: "Vorrei un bicchiere d'acqua",
          KR: '물 한 잔 주세요',
          JP: '水を一杯ください',
          ES: 'Quisiera un vaso de agua',
        },
        pronunciation: {
          CN: 'wǒ xiǎng yào yì bēi shuǐ',
          KR: 'mul han jan juseyo',
          JP: 'mizu o ippai kudasai',
        },
        usedNewWords: [
          {
            word: 'glass',
            meaning: [
              { lang: 'DE', text: 'Glas' },
              { lang: 'CN', text: '杯', pronunciation: 'bēi' },
              { lang: 'IT', text: 'bicchiere' },
              { lang: 'KR', text: '잔', pronunciation: 'jan' },
              { lang: 'JP', text: '杯', pronunciation: 'hai' },
              { lang: 'ES', text: 'vaso' },
            ],
          },
          {
            word: 'water',
            meaning: [
              { lang: 'DE', text: 'Wasser' },
              { lang: 'CN', text: '水', pronunciation: 'shuǐ' },
              { lang: 'IT', text: 'acqua' },
              { lang: 'KR', text: '물', pronunciation: 'mul' },
              { lang: 'JP', text: '水', pronunciation: 'mizu' },
              { lang: 'ES', text: 'agua' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-a-coffee',
      word: 'I would like a coffee',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich möchte einen Kaffee',
          CN: '我想要一杯咖啡',
          IT: 'Vorrei un caffè',
          KR: '커피 한 잔 주세요',
          JP: 'コーヒーをください',
          ES: 'Quisiera un café',
        },
        pronunciation: {
          CN: 'wǒ xiǎng yào yì bēi kāfēi',
          KR: 'keopi han jan juseyo',
          JP: 'kōhī o kudasai',
        },
        usedNewWords: [
          {
            word: 'coffee',
            meaning: [
              { lang: 'DE', text: 'Kaffee' },
              { lang: 'CN', text: '咖啡', pronunciation: 'kāfēi' },
              { lang: 'IT', text: 'caffè' },
              { lang: 'KR', text: '커피', pronunciation: 'keopi' },
              { lang: 'JP', text: 'コーヒー', pronunciation: 'kōhī' },
              { lang: 'ES', text: 'café' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-the-bill-please',
      word: 'The bill, please',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Die Rechnung, bitte',
          CN: '请结账',
          IT: 'Il conto, per favore',
          KR: '계산해 주세요',
          JP: 'お会計お願いします',
          ES: 'La cuenta, por favor',
        },
        pronunciation: {
          CN: 'qǐng jiézhàng',
          KR: 'gyesanhae juseyo',
          JP: 'okaikei onegai shimasu',
        },
        usedNewWords: [
          {
            word: 'bill',
            meaning: [
              { lang: 'DE', text: 'Rechnung' },
              { lang: 'IT', text: 'conto' },
              { lang: 'JP', text: '会計', pronunciation: 'kaikei' },
              { lang: 'ES', text: 'cuenta' },
            ],
          },
        ],
      },
    },
  ],
}
