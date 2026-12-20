import type { FlashcardsType } from '../../Flashcards.type'

export const introductions: FlashcardsType<'phrase'> = {
  id: 'phrases-introductions',
  kind: 'phrase',
  cards: [
    {
      id: 'phrase-nice-to-meet-you',
      word: 'Nice to meet you',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Freut mich',
          CN: '很高兴认识您',
          IT: 'Piacere',
          KR: '만나서 반갑습니다',
          JP: 'はじめまして',
          ES: 'Mucho gusto',
        },
        pronunciation: {
          CN: 'hěn gāoxìng rènshi nín',
          KR: 'mannaseo bangapseumnida',
          JP: 'hajimemashite',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-whats-your-name',
      word: "What's your name?",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Wie heißen Sie?',
          CN: '您叫什么名字?',
          IT: 'Come si chiama?',
          KR: '이름이 뭐예요?',
          JP: 'お名前は?',
          ES: '¿Cómo se llama?',
        },
        pronunciation: {
          CN: 'nín jiào shénme míngzi',
          KR: 'ireumi mwoyeyo',
          JP: 'onamae wa',
        },
        usedNewWords: [
          {
            word: 'name',
            meaning: [
              { lang: 'CN', text: '名字', pronunciation: 'míngzi' },
              { lang: 'KR', text: '이름', pronunciation: 'ireum' },
              { lang: 'JP', text: '名前', pronunciation: 'namae' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-my-name-is',
      word: 'My name is …',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich heiße …',
          CN: '我叫…',
          IT: 'Mi chiamo …',
          KR: '제 이름은 …이에요',
          JP: '私は…です',
          ES: 'Me llamo …',
        },
        pronunciation: {
          CN: 'wǒ jiào …',
          KR: 'je ireumeun … ieyo',
          JP: 'watashi wa … desu',
        },
        usedNewWords: [
          {
            word: 'name',
            meaning: [{ lang: 'KR', text: '이름', pronunciation: 'ireum' }],
          },
        ],
      },
    },
    {
      id: 'phrase-im-from',
      word: "I'm from …",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich komme aus …',
          CN: '我来自…',
          IT: 'Vengo da …',
          KR: '저는 …에서 왔어요',
          JP: '…から来ました',
          ES: 'Soy de …',
        },
        pronunciation: {
          CN: 'wǒ láizì …',
          KR: 'jeoneun …eseo wasseoyo',
          JP: '…kara kimashita',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-yes',
      word: 'Yes',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ja',
          CN: '对',
          IT: 'Sì',
          KR: '네',
          JP: 'はい',
          ES: 'Sí',
        },
        pronunciation: { CN: 'duì', KR: 'ne', JP: 'hai' },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-no',
      word: 'No',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Nein',
          CN: '不是',
          IT: 'No',
          KR: '아니요',
          JP: 'いいえ',
          ES: 'No',
        },
        pronunciation: { CN: 'bú shì', KR: 'aniyo', JP: 'iie' },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-i-dont-understand',
      word: "I don't understand",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich verstehe nicht',
          CN: '我不明白',
          IT: 'Non capisco',
          KR: '이해 못 해요',
          JP: 'わかりません',
          ES: 'No entiendo',
        },
        pronunciation: {
          CN: 'wǒ bù míngbai',
          KR: 'ihae mot haeyo',
          JP: 'wakarimasen',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-i-dont-know',
      word: "I don't know",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich weiß nicht',
          CN: '我不知道',
          IT: 'Non lo so',
          KR: '모르겠어요',
          JP: 'ちょっとわかりません',
          ES: 'No lo sé',
        },
        pronunciation: {
          CN: 'wǒ bù zhīdào',
          KR: 'moreugesseoyo',
          JP: 'chotto wakarimasen',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-do-you-speak-english',
      word: 'Do you speak English?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Sprechen Sie Englisch?',
          CN: '您会说英语吗?',
          IT: 'Parla inglese?',
          KR: '영어 할 수 있어요?',
          JP: '英語を話せますか?',
          ES: '¿Habla inglés?',
        },
        pronunciation: {
          CN: 'nín huì shuō Yīngyǔ ma',
          KR: 'yeongeo hal su isseoyo',
          JP: 'eigo o hanasemasu ka',
        },
        usedNewWords: [
          {
            word: 'English',
            meaning: [
              { lang: 'DE', text: 'Englisch' },
              { lang: 'CN', text: '英语', pronunciation: 'Yīngyǔ' },
              { lang: 'IT', text: 'inglese' },
              { lang: 'KR', text: '영어', pronunciation: 'yeongeo' },
              { lang: 'JP', text: '英語', pronunciation: 'eigo' },
              { lang: 'ES', text: 'inglés' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-speak-more-slowly',
      word: 'Could you speak more slowly?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Können Sie bitte langsamer sprechen?',
          CN: '请说慢一点',
          IT: 'Può parlare più lentamente?',
          KR: '천천히 말해 주세요',
          JP: 'ゆっくり話してください',
          ES: '¿Puede hablar más despacio?',
        },
        pronunciation: {
          CN: 'qǐng shuō màn yìdiǎn',
          KR: 'cheoncheonhi malhae juseyo',
          JP: 'yukkuri hanashite kudasai',
        },
        usedNewWords: [
          {
            word: 'slowly',
            meaning: [
              { lang: 'DE', text: 'langsamer' },
              { lang: 'CN', text: '慢', pronunciation: 'màn' },
              { lang: 'IT', text: 'lentamente' },
              { lang: 'KR', text: '천천히', pronunciation: 'cheoncheonhi' },
              { lang: 'JP', text: 'ゆっくり', pronunciation: 'yukkuri' },
              { lang: 'ES', text: 'despacio' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-please-repeat',
      word: 'Could you repeat that?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Noch einmal, bitte',
          CN: '请再说一遍',
          IT: 'Può ripetere, per favore?',
          KR: '다시 말해 주세요',
          JP: 'もう一度お願いします',
          ES: '¿Puede repetirlo, por favor?',
        },
        pronunciation: {
          CN: 'qǐng zài shuō yí biàn',
          KR: 'dasi malhae juseyo',
          JP: 'mō ichido onegai shimasu',
        },
        usedNewWords: [],
      },
    },
  ],
}
