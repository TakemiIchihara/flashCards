import type { FlashcardsType } from '../../Flashcards.type'

export const courtesy: FlashcardsType<'phrase'> = {
  id: 'phrases-courtesy',
  kind: 'phrase',
  cards: [
    {
      id: 'phrase-please',
      word: 'Please',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Bitte',
          CN: '请',
          IT: 'Per favore',
          KR: '부탁합니다',
          JP: 'お願いします',
          ES: 'Por favor',
        },
        pronunciation: { CN: 'qǐng', KR: 'butakamnida', JP: 'onegai shimasu' },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-thank-you',
      word: 'Thank you',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Danke',
          CN: '谢谢',
          IT: 'Grazie',
          KR: '감사합니다',
          JP: 'ありがとうございます',
          ES: 'Gracias',
        },
        pronunciation: {
          CN: 'xièxie',
          KR: 'gamsahamnida',
          JP: 'arigatō gozaimasu',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-thank-you-very-much',
      word: 'Thank you very much',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Vielen Dank',
          CN: '非常感谢',
          IT: 'Grazie mille',
          KR: '정말 감사합니다',
          JP: 'どうもありがとうございます',
          ES: 'Muchas gracias',
        },
        pronunciation: {
          CN: 'fēicháng gǎnxiè',
          KR: 'jeongmal gamsahamnida',
          JP: 'dōmo arigatō gozaimasu',
        },
        usedNewWords: [
          {
            word: 'thanks',
            meaning: [
              { lang: 'DE', text: 'Dank' },
              { lang: 'CN', text: '感谢', pronunciation: 'gǎnxiè' },
              { lang: 'IT', text: 'grazie' },
              { lang: 'KR', text: '감사', pronunciation: 'gamsa' },
              { lang: 'JP', text: 'ありがとう', pronunciation: 'arigatō' },
              { lang: 'ES', text: 'gracias' },
            ],
          },
          {
            word: 'very much',
            meaning: [
              { lang: 'DE', text: 'vielen' },
              { lang: 'CN', text: '非常', pronunciation: 'fēicháng' },
              { lang: 'IT', text: 'mille' },
              { lang: 'KR', text: '정말', pronunciation: 'jeongmal' },
              { lang: 'JP', text: 'どうも', pronunciation: 'dōmo' },
              { lang: 'ES', text: 'muchas' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-youre-welcome',
      word: "You're welcome",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Gern geschehen',
          CN: '不客气',
          IT: 'Prego',
          KR: '천만에요',
          JP: 'どういたしまして',
          ES: 'De nada',
        },
        pronunciation: {
          CN: 'bú kèqi',
          KR: 'cheonmaneyo',
          JP: 'dō itashimashite',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-sorry',
      word: "I'm sorry",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Es tut mir leid',
          CN: '对不起',
          IT: 'Mi dispiace',
          KR: '죄송합니다',
          JP: 'ごめんなさい',
          ES: 'Lo siento',
        },
        pronunciation: {
          CN: 'duìbuqǐ',
          KR: 'joesonghamnida',
          JP: 'gomennasai',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-excuse-me',
      word: 'Excuse me',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Entschuldigung',
          CN: '不好意思',
          IT: 'Mi scusi',
          KR: '실례합니다',
          JP: 'すみません',
          ES: 'Disculpe',
        },
        pronunciation: {
          CN: 'bù hǎoyìsi',
          KR: 'sillyehamnida',
          JP: 'sumimasen',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-no-problem',
      word: "No problem / It's okay",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Kein Problem',
          CN: '没关系',
          IT: "Non c'è problema",
          KR: '괜찮아요',
          JP: '大丈夫です',
          ES: 'No hay problema',
        },
        pronunciation: {
          CN: 'méi guānxi',
          KR: 'gwaenchanayo',
          JP: 'daijōbu desu',
        },
        usedNewWords: [
          {
            word: 'problem',
            meaning: [
              { lang: 'DE', text: 'Problem' },
              { lang: 'IT', text: 'problema' },
              { lang: 'ES', text: 'problema' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-congratulations',
      word: 'Congratulations',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Herzlichen Glückwunsch',
          CN: '恭喜',
          IT: 'Congratulazioni',
          KR: '축하합니다',
          JP: 'おめでとうございます',
          ES: '¡Felicidades!',
        },
        pronunciation: {
          CN: 'gōngxǐ',
          KR: 'chukahamnida',
          JP: 'omedetō gozaimasu',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-happy-birthday',
      word: 'Happy birthday',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Alles Gute zum Geburtstag',
          CN: '生日快乐',
          IT: 'Buon compleanno',
          KR: '생일 축하해요',
          JP: 'お誕生日おめでとう',
          ES: 'Feliz cumpleaños',
        },
        pronunciation: {
          CN: 'shēngrì kuàilè',
          KR: 'saengil chukahaeyo',
          JP: 'otanjōbi omedetō',
        },
        usedNewWords: [
          {
            word: 'birthday',
            meaning: [
              { lang: 'DE', text: 'Geburtstag' },
              { lang: 'CN', text: '生日', pronunciation: 'shēngrì' },
              { lang: 'IT', text: 'compleanno' },
              { lang: 'KR', text: '생일', pronunciation: 'saengil' },
              { lang: 'JP', text: '誕生日', pronunciation: 'tanjōbi' },
              { lang: 'ES', text: 'cumpleaños' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-enjoy-your-meal',
      word: 'Enjoy your meal',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Guten Appetit',
          CN: '请慢用',
          IT: 'Buon appetito',
          KR: '맛있게 드세요',
          JP: 'どうぞ召し上がれ',
          ES: 'Buen provecho',
        },
        pronunciation: {
          CN: 'qǐng màn yòng',
          KR: 'masitge deuseyo',
          JP: 'dōzo meshiagare',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-cheers',
      word: 'Cheers',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Prost',
          CN: '干杯',
          IT: 'Salute',
          KR: '건배',
          JP: '乾杯',
          ES: '¡Salud!',
        },
        pronunciation: { CN: 'gānbēi', KR: 'geonbae', JP: 'kanpai' },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-good-luck',
      word: 'Good luck',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Viel Glück',
          CN: '祝你好运',
          IT: 'In bocca al lupo',
          KR: '행운을 빌어요',
          JP: '頑張ってください',
          ES: 'Buena suerte',
        },
        pronunciation: {
          CN: 'zhù nǐ hǎoyùn',
          KR: 'haeng-uneul bireoyo',
          JP: 'ganbatte kudasai',
        },
        usedNewWords: [],
      },
    },
  ],
}
