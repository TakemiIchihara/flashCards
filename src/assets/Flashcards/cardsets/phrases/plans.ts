import type { FlashcardsType } from '../../Flashcards.type'

export const plans: FlashcardsType<'phrase'> = {
  id: 'phrases-plans',
  kind: 'phrase',
  cards: [
    {
      id: 'phrase-what-time-is-it',
      word: 'What time is it?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Wie spät ist es?',
          CN: '现在几点?',
          IT: 'Che ore sono?',
          KR: '지금 몇 시예요?',
          JP: '今何時ですか?',
          ES: '¿Qué hora es?',
        },
        pronunciation: {
          CN: 'xiànzài jǐ diǎn',
          KR: 'jigeum myeot siyeyo',
          JP: 'ima nanji desu ka',
        },
        usedNewWords: [
          {
            word: 'now',
            meaning: [
              { lang: 'CN', text: '现在', pronunciation: 'xiànzài' },
              { lang: 'KR', text: '지금', pronunciation: 'jigeum' },
              { lang: 'JP', text: '今', pronunciation: 'ima' },
            ],
          },
          {
            word: "o'clock / hour",
            meaning: [
              { lang: 'CN', text: '点', pronunciation: 'diǎn' },
              { lang: 'IT', text: 'ora' },
              { lang: 'KR', text: '시', pronunciation: 'si' },
              { lang: 'JP', text: '時', pronunciation: 'ji' },
              { lang: 'ES', text: 'hora' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-what-day-is-it',
      word: 'What day is it today?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Welcher Tag ist heute?',
          CN: '今天星期几?',
          IT: 'Che giorno è oggi?',
          KR: '오늘 무슨 요일이에요?',
          JP: '今日は何曜日ですか?',
          ES: '¿Qué día es hoy?',
        },
        pronunciation: {
          CN: 'jīntiān xīngqī jǐ',
          KR: 'oneul museun yoirieyo',
          JP: 'kyō wa nan-yōbi desu ka',
        },
        usedNewWords: [
          {
            word: 'today',
            meaning: [
              { lang: 'DE', text: 'heute' },
              { lang: 'CN', text: '今天', pronunciation: 'jīntiān' },
              { lang: 'IT', text: 'oggi' },
              { lang: 'KR', text: '오늘', pronunciation: 'oneul' },
              { lang: 'JP', text: '今日', pronunciation: 'kyō' },
              { lang: 'ES', text: 'hoy' },
            ],
          },
          {
            word: 'day of the week',
            meaning: [
              { lang: 'CN', text: '星期', pronunciation: 'xīngqī' },
              { lang: 'KR', text: '요일', pronunciation: 'yoil' },
              { lang: 'JP', text: '曜日', pronunciation: 'yōbi' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-are-you-free-tomorrow',
      word: 'Are you free tomorrow?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Haben Sie morgen Zeit?',
          CN: '您明天有空吗?',
          IT: 'È libero/a domani?',
          KR: '내일 시간 있어요?',
          JP: '明日、空いていますか?',
          ES: '¿Está libre mañana?',
        },
        pronunciation: {
          CN: 'nín míngtiān yǒu kòng ma',
          KR: 'naeil sigan isseoyo',
          JP: 'ashita, aite imasu ka',
        },
        usedNewWords: [
          {
            word: 'free time',
            meaning: [
              { lang: 'DE', text: 'Zeit' },
              { lang: 'CN', text: '有空', pronunciation: 'yǒu kòng' },
              { lang: 'IT', text: 'libero' },
              { lang: 'KR', text: '시간', pronunciation: 'sigan' },
              { lang: 'JP', text: '空いている', pronunciation: 'aite iru' },
              { lang: 'ES', text: 'libre' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-what-are-you-doing-this-weekend',
      word: 'What are you doing this weekend?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Was machen Sie am Wochenende?',
          CN: '您周末做什么?',
          IT: 'Cosa fa nel fine settimana?',
          KR: '주말에 뭐 해요?',
          JP: '週末は何をしますか?',
          ES: '¿Qué hace este fin de semana?',
        },
        pronunciation: {
          CN: 'nín zhōumò zuò shénme',
          KR: 'jumare mwo haeyo',
          JP: 'shūmatsu wa nani o shimasu ka',
        },
        usedNewWords: [
          {
            word: 'weekend',
            meaning: [
              { lang: 'DE', text: 'Wochenende' },
              { lang: 'CN', text: '周末', pronunciation: 'zhōumò' },
              { lang: 'IT', text: 'fine settimana' },
              { lang: 'KR', text: '주말', pronunciation: 'jumal' },
              { lang: 'JP', text: '週末', pronunciation: 'shūmatsu' },
              { lang: 'ES', text: 'fin de semana' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-when-is-good-for-you',
      word: 'When is good for you?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Wann passt es Ihnen?',
          CN: '您什么时候方便?',
          IT: 'Quando Le va bene?',
          KR: '언제가 좋아요?',
          JP: 'いつがいいですか?',
          ES: '¿Cuándo le viene bien?',
        },
        pronunciation: {
          CN: 'nín shénme shíhou fāngbiàn',
          KR: 'eonjega joayo',
          JP: 'itsu ga ii desu ka',
        },
        usedNewWords: [
          {
            word: 'when',
            meaning: [
              { lang: 'DE', text: 'wann' },
              { lang: 'CN', text: '什么时候', pronunciation: 'shénme shíhou' },
              { lang: 'IT', text: 'quando' },
              { lang: 'KR', text: '언제', pronunciation: 'eonje' },
              { lang: 'JP', text: 'いつ', pronunciation: 'itsu' },
              { lang: 'ES', text: 'cuándo' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-lets-meet-at',
      word: "Let's meet at … o'clock",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Treffen wir uns um … Uhr',
          CN: '我们…点见吧',
          IT: 'Ci vediamo alle …',
          KR: '…시에 만나요',
          JP: '…時に会いましょう',
          ES: 'Quedamos a las …',
        },
        pronunciation: {
          CN: 'wǒmen … diǎn jiàn ba',
          KR: '…sie mannayo',
          JP: '…ji ni aimashō',
        },
        usedNewWords: [
          {
            word: 'meet',
            meaning: [
              { lang: 'DE', text: 'sich treffen' },
              { lang: 'CN', text: '见', pronunciation: 'jiàn' },
              { lang: 'IT', text: 'vedersi' },
              { lang: 'KR', text: '만나다', pronunciation: 'mannada' },
              { lang: 'JP', text: '会う', pronunciation: 'au' },
              { lang: 'ES', text: 'quedar' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-where-shall-we-meet',
      word: 'Where shall we meet?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Wo treffen wir uns?',
          CN: '我们在哪儿见?',
          IT: 'Dove ci vediamo?',
          KR: '어디서 만날까요?',
          JP: 'どこで会いましょうか?',
          ES: '¿Dónde quedamos?',
        },
        pronunciation: {
          CN: 'wǒmen zài nǎr jiàn',
          KR: 'eodiseo mannalkkayo',
          JP: 'doko de aimashō ka',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-lets-go-together',
      word: "Let's go together",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Gehen wir zusammen!',
          CN: '我们一起去吧',
          IT: 'Andiamo insieme!',
          KR: '같이 가요!',
          JP: '一緒に行きましょう!',
          ES: '¡Vamos juntos!',
        },
        pronunciation: {
          CN: 'wǒmen yìqǐ qù ba',
          KR: 'gachi gayo',
          JP: 'issho ni ikimashō',
        },
        usedNewWords: [
          {
            word: 'together',
            meaning: [
              { lang: 'DE', text: 'zusammen' },
              { lang: 'CN', text: '一起', pronunciation: 'yìqǐ' },
              { lang: 'IT', text: 'insieme' },
              { lang: 'KR', text: '같이', pronunciation: 'gachi' },
              { lang: 'JP', text: '一緒に', pronunciation: 'issho ni' },
              { lang: 'ES', text: 'juntos' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-wait-a-moment',
      word: 'Wait a moment, please',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Einen Moment, bitte',
          CN: '请等一下',
          IT: 'Un momento, per favore',
          KR: '잠깐만요',
          JP: 'ちょっと待ってください',
          ES: 'Un momento, por favor',
        },
        pronunciation: {
          CN: 'qǐng děng yíxià',
          KR: 'jamkkanmanyo',
          JP: 'chotto matte kudasai',
        },
        usedNewWords: [
          {
            word: 'wait',
            meaning: [
              { lang: 'CN', text: '等', pronunciation: 'děng' },
              { lang: 'JP', text: '待つ', pronunciation: 'matsu' },
            ],
          },
          {
            word: 'moment',
            meaning: [
              { lang: 'DE', text: 'Moment' },
              { lang: 'IT', text: 'momento' },
              { lang: 'KR', text: '잠깐', pronunciation: 'jamkkan' },
              { lang: 'ES', text: 'momento' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-im-running-late',
      word: "I'm running a little late",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich komme etwas später',
          CN: '我会晚一点到',
          IT: 'Sono in ritardo',
          KR: '조금 늦을 것 같아요',
          JP: '少し遅れます',
          ES: 'Llego un poco tarde',
        },
        pronunciation: {
          CN: 'wǒ huì wǎn yìdiǎn dào',
          KR: 'jogeum neujeul geot gatayo',
          JP: 'sukoshi okuremasu',
        },
        usedNewWords: [
          {
            word: 'late',
            meaning: [
              { lang: 'DE', text: 'später' },
              { lang: 'CN', text: '晚', pronunciation: 'wǎn' },
              { lang: 'IT', text: 'in ritardo' },
              { lang: 'KR', text: '늦다', pronunciation: 'neutda' },
              { lang: 'JP', text: '遅れる', pronunciation: 'okureru' },
              { lang: 'ES', text: 'tarde' },
            ],
          },
          {
            word: 'a little',
            meaning: [
              { lang: 'DE', text: 'etwas' },
              { lang: 'CN', text: '一点', pronunciation: 'yìdiǎn' },
              { lang: 'KR', text: '조금', pronunciation: 'jogeum' },
              { lang: 'JP', text: '少し', pronunciation: 'sukoshi' },
              { lang: 'ES', text: 'un poco' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-i-cant-today',
      word: "I can't make it today",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Heute kann ich nicht',
          CN: '我今天不行',
          IT: 'Oggi non posso',
          KR: '오늘은 안 돼요',
          JP: '今日はちょっと…',
          ES: 'Hoy no puedo',
        },
        pronunciation: {
          CN: 'wǒ jīntiān bù xíng',
          KR: 'oneureun an dwaeyo',
          JP: 'kyō wa chotto…',
        },
        usedNewWords: [],
      },
    },
    {
      id: 'phrase-see-you-then',
      word: 'See you then',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Bis dann',
          CN: '到时候见',
          IT: 'Ci vediamo allora',
          KR: '그때 봐요',
          JP: 'じゃあ、また',
          ES: 'Nos vemos entonces',
        },
        pronunciation: {
          CN: 'dào shíhou jiàn',
          KR: 'geuttae bwayo',
          JP: 'jā, mata',
        },
        usedNewWords: [
          {
            word: 'then / at that time',
            meaning: [
              { lang: 'DE', text: 'dann' },
              { lang: 'CN', text: '到时候', pronunciation: 'dào shíhou' },
              { lang: 'IT', text: 'allora' },
              { lang: 'KR', text: '그때', pronunciation: 'geuttae' },
              { lang: 'ES', text: 'entonces' },
            ],
          },
        ],
      },
    },
  ],
}
