import type { FlashcardsType } from '../../Flashcards.type'

export const greetings: FlashcardsType<'phrase'> = {
  id: 'phrases-greetings',
  name: 'Greetings & farewells',
  kind: 'phrase',
  cards: [
    {
      id: 'phrase-hello',
      word: 'Hello',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Guten Tag',
          CN: '你好',
          IT: 'Salve',
          KR: '안녕하세요',
          JP: 'こんにちは',
        },
        pronunciation: {
          CN: 'nǐ hǎo',
          KR: 'annyeonghaseyo',
          JP: 'konnichiwa',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-good-morning',
      word: 'Good morning',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Guten Morgen',
          CN: '早上好',
          IT: 'Buongiorno',
          KR: '좋은 아침이에요',
          JP: 'おはようございます',
        },
        pronunciation: {
          CN: 'zǎoshang hǎo',
          KR: 'joeun achimieyo',
          JP: 'ohayō gozaimasu',
        },
        usedNewWords: [
          {
            word: 'morning',
            meaning: [
              { lang: 'DE', text: 'Morgen' },
              { lang: 'CN', text: '早上', pronunciation: 'zǎoshang' },
              { lang: 'KR', text: '아침', pronunciation: 'achim' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-good-evening',
      word: 'Good evening',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Guten Abend',
          CN: '晚上好',
          IT: 'Buonasera',
          KR: '좋은 저녁이에요',
          JP: 'こんばんは',
        },
        pronunciation: {
          CN: 'wǎnshang hǎo',
          KR: 'joeun jeonyeogieyo',
          JP: 'konbanwa',
        },
        usedNewWords: [
          {
            word: 'evening',
            meaning: [
              { lang: 'DE', text: 'Abend' },
              { lang: 'CN', text: '晚上', pronunciation: 'wǎnshang' },
              { lang: 'IT', text: 'sera' },
              { lang: 'KR', text: '저녁', pronunciation: 'jeonyeok' },
              { lang: 'JP', text: '晩', pronunciation: 'ban' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-good-night',
      word: 'Good night',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Gute Nacht',
          CN: '晚安',
          IT: 'Buonanotte',
          KR: '안녕히 주무세요',
          JP: 'おやすみなさい',
        },
        pronunciation: {
          CN: 'wǎn ān',
          KR: 'annyeonghi jumuseyo',
          JP: 'oyasumi nasai',
        },
        usedNewWords: [
          {
            word: 'night',
            meaning: [
              { lang: 'DE', text: 'Nacht' },
              { lang: 'IT', text: 'notte' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-goodbye',
      word: 'Goodbye',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Auf Wiedersehen',
          CN: '再见',
          IT: 'Arrivederci',
          KR: '안녕히 가세요',
          JP: 'さようなら',
        },
        pronunciation: {
          CN: 'zàijiàn',
          KR: 'annyeonghi gaseyo',
          JP: 'sayōnara',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-see-you-tomorrow',
      word: 'See you tomorrow',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Bis morgen',
          CN: '明天见',
          IT: 'A domani',
          KR: '내일 봐요',
          JP: 'また明日',
        },
        pronunciation: {
          CN: 'míngtiān jiàn',
          KR: 'naeil bwayo',
          JP: 'mata ashita',
        },
        usedNewWords: [
          {
            word: 'tomorrow',
            meaning: [
              { lang: 'DE', text: 'morgen' },
              { lang: 'CN', text: '明天', pronunciation: 'míngtiān' },
              { lang: 'IT', text: 'domani' },
              { lang: 'KR', text: '내일', pronunciation: 'naeil' },
              { lang: 'JP', text: '明日', pronunciation: 'ashita' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-how-are-you',
      word: 'How are you?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Wie geht es Ihnen?',
          CN: '您好吗?',
          IT: 'Come sta?',
          KR: '잘 지내세요?',
          JP: 'お元気ですか?',
        },
        pronunciation: {
          CN: 'nín hǎo ma',
          KR: 'jal jinaeseyo',
          JP: 'ogenki desu ka',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-im-fine-thanks',
      word: "I'm fine, thank you",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Mir geht es gut, danke',
          CN: '我很好,谢谢',
          IT: 'Sto bene, grazie',
          KR: '잘 지내요, 감사합니다',
          JP: '元気です、ありがとう',
        },
        pronunciation: {
          CN: 'wǒ hěn hǎo, xièxie',
          KR: 'jal jinaeyo, gamsahamnida',
          JP: 'genki desu, arigatō',
        },
        usedNewWords: [
          {
            word: 'good / well',
            meaning: [
              { lang: 'DE', text: 'gut' },
              { lang: 'CN', text: '好', pronunciation: 'hǎo' },
              { lang: 'IT', text: 'bene' },
              { lang: 'KR', text: '잘', pronunciation: 'jal' },
              { lang: 'JP', text: '元気', pronunciation: 'genki' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-welcome',
      word: 'Welcome',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Willkommen',
          CN: '欢迎',
          IT: 'Benvenuto',
          KR: '환영합니다',
          JP: 'ようこそ',
        },
        pronunciation: {
          CN: 'huānyíng',
          KR: 'hwanyeonghamnida',
          JP: 'yōkoso',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-long-time-no-see',
      word: 'Long time no see',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Lange nicht gesehen',
          CN: '好久不见',
          IT: 'Quanto tempo',
          KR: '오랜만이에요',
          JP: 'お久しぶりです',
        },
        pronunciation: {
          CN: 'hǎojiǔ bú jiàn',
          KR: 'oraenmanieyo',
          JP: 'ohisashiburi desu',
        },
        usedNewWords: [
          { word: 'time', meaning: [{ lang: 'IT', text: 'tempo' }] },
        ],
      },
    },
  ],
}

// export const phraseDecks = [
//   greetings,
//   courtesyDeck,
//   introductionsDeck,
//   travelDeck,
// ]
