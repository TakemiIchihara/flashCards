import type { FlashcardsType } from '../../Flashcards.type'

export const reactions: FlashcardsType<'phrase'> = {
  id: 'phrases-reactions',
  kind: 'phrase',
  cards: [
    {
      id: 'phrase-really',
      word: 'Really?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Wirklich?',
          CN: '真的吗?',
          IT: 'Davvero?',
          KR: '정말요?',
          JP: '本当ですか?',
          ES: '¿De verdad?',
        },
        pronunciation: {
          CN: 'zhēn de ma',
          KR: 'jeongmallyo',
          JP: 'hontō desu ka',
        },
        usedNewWords: [
          {
            word: 'really / true',
            meaning: [
              { lang: 'DE', text: 'wirklich' },
              { lang: 'CN', text: '真', pronunciation: 'zhēn' },
              { lang: 'IT', text: 'davvero' },
              { lang: 'KR', text: '정말', pronunciation: 'jeongmal' },
              { lang: 'JP', text: '本当', pronunciation: 'hontō' },
              { lang: 'ES', text: 'de verdad' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-me-too',
      word: 'Me too',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich auch',
          CN: '我也是',
          IT: "Anch'io",
          KR: '저도요',
          JP: '私もです',
          ES: 'Yo también',
        },
        pronunciation: {
          CN: 'wǒ yě shì',
          KR: 'jeodoyo',
          JP: 'watashi mo desu',
        },
        usedNewWords: [
          {
            word: 'also / too',
            meaning: [
              { lang: 'DE', text: 'auch' },
              { lang: 'CN', text: '也', pronunciation: 'yě' },
              { lang: 'IT', text: 'anche' },
              { lang: 'KR', text: '도', pronunciation: 'do' },
              { lang: 'JP', text: 'も', pronunciation: 'mo' },
              { lang: 'ES', text: 'también' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-i-see',
      word: 'I see',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ach so',
          CN: '原来如此',
          IT: 'Ah, capisco',
          KR: '아, 그렇군요',
          JP: 'なるほど',
          ES: 'Ah, ya veo',
        },
        pronunciation: {
          CN: 'yuánlái rúcǐ',
          KR: 'a, geureokunyo',
          JP: 'naruhodo',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-thats-great',
      word: "That's great!",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Das ist toll!',
          CN: '太好了!',
          IT: 'Che bello!',
          KR: '잘됐네요!',
          JP: 'よかったですね!',
          ES: '¡Genial!',
        },
        pronunciation: {
          CN: 'tài hǎo le',
          KR: 'jaldwaenneyo',
          JP: 'yokatta desu ne',
        },
        usedNewWords: [
          {
            word: 'great',
            meaning: [
              { lang: 'DE', text: 'toll' },
              { lang: 'IT', text: 'bello' },
              { lang: 'ES', text: 'genial' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-thats-too-bad',
      word: "That's too bad",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Wie schade',
          CN: '太可惜了',
          IT: 'Che peccato',
          KR: '아쉽네요',
          JP: '残念ですね',
          ES: '¡Qué pena!',
        },
        pronunciation: {
          CN: 'tài kěxī le',
          KR: 'aswimneyo',
          JP: 'zannen desu ne',
        },
        usedNewWords: [
          {
            word: 'pity',
            meaning: [
              { lang: 'DE', text: 'schade' },
              { lang: 'CN', text: '可惜', pronunciation: 'kěxī' },
              { lang: 'IT', text: 'peccato' },
              { lang: 'JP', text: '残念', pronunciation: 'zannen' },
              { lang: 'ES', text: 'pena' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-of-course',
      word: 'Of course',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Natürlich',
          CN: '当然',
          IT: 'Certo',
          KR: '물론이죠',
          JP: 'もちろんです',
          ES: 'Claro',
        },
        pronunciation: {
          CN: 'dāngrán',
          KR: 'mullonijyo',
          JP: 'mochiron desu',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-i-think-so',
      word: 'I think so',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich glaube schon',
          CN: '我觉得是',
          IT: 'Penso di sì',
          KR: '그런 것 같아요',
          JP: 'そう思います',
          ES: 'Creo que sí',
        },
        pronunciation: {
          CN: 'wǒ juéde shì',
          KR: 'geureon geot gatayo',
          JP: 'sō omoimasu',
        },
        usedNewWords: [
          {
            word: 'think',
            meaning: [
              { lang: 'DE', text: 'glauben' },
              { lang: 'CN', text: '觉得', pronunciation: 'juéde' },
              { lang: 'IT', text: 'pensare' },
              { lang: 'JP', text: '思う', pronunciation: 'omou' },
              { lang: 'ES', text: 'creer' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-i-dont-think-so',
      word: "I don't think so",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich glaube nicht',
          CN: '我不这么觉得',
          IT: 'Non credo',
          KR: '아닌 것 같아요',
          JP: 'そうは思いません',
          ES: 'Creo que no',
        },
        pronunciation: {
          CN: 'wǒ bú zhème juéde',
          KR: 'anin geot gatayo',
          JP: 'sō wa omoimasen',
        },
        usedNewWords: [
          {
            word: 'believe',
            meaning: [
              { lang: 'IT', text: 'credere' },
              { lang: 'ES', text: 'creer' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-what-do-you-think',
      word: 'What do you think?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Was meinen Sie?',
          CN: '您觉得怎么样?',
          IT: 'Cosa ne pensa?',
          KR: '어떻게 생각해요?',
          JP: 'どう思いますか?',
          ES: '¿Qué le parece?',
        },
        pronunciation: {
          CN: 'nín juéde zěnmeyàng',
          KR: 'eotteoke saenggakaeyo',
          JP: 'dō omoimasu ka',
        },
        usedNewWords: [
          {
            word: 'how / what',
            meaning: [
              { lang: 'DE', text: 'was' },
              { lang: 'CN', text: '怎么样', pronunciation: 'zěnmeyàng' },
              { lang: 'IT', text: 'cosa' },
              { lang: 'KR', text: '어떻게', pronunciation: 'eotteoke' },
              { lang: 'JP', text: 'どう', pronunciation: 'dō' },
              { lang: 'ES', text: 'qué' },
            ],
          },
          {
            word: 'think',
            meaning: [
              { lang: 'DE', text: 'meinen' },
              { lang: 'KR', text: '생각하다', pronunciation: 'saenggakada' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-sounds-good',
      word: 'Sounds good',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Klingt gut',
          CN: '好啊',
          IT: 'Va bene',
          KR: '좋아요',
          JP: 'いいですね',
          ES: 'Me parece bien',
        },
        pronunciation: {
          CN: 'hǎo a',
          KR: 'joayo',
          JP: 'ii desu ne',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-exactly',
      word: "Exactly / That's right",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Genau',
          CN: '没错',
          IT: 'Esatto',
          KR: '맞아요',
          JP: 'その通りです',
          ES: 'Exacto',
        },
        pronunciation: {
          CN: 'méi cuò',
          KR: 'majayo',
          JP: 'sono tōri desu',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-maybe',
      word: 'Maybe',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Vielleicht',
          CN: '也许',
          IT: 'Forse',
          KR: '아마도요',
          JP: 'たぶん',
          ES: 'Quizás',
        },
        pronunciation: {
          CN: 'yěxǔ',
          KR: 'amadoyo',
          JP: 'tabun',
        },
        usedNewWords: [],
      },
    },
  ],
}
