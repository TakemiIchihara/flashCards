import type { FlashcardsType } from '@/assets/Flashcards/Flashcards.type'

export const outAndAbout: FlashcardsType<'verb'> = {
  id: 'outandabout',
  kind: 'verb',
  cards: [
    {
      id: 'oa-come',
      word: 'Come',
      head: 'Come',
      tail: {
        translation: {
          DE: 'kommen',
          CN: '来',
          IT: 'venire',
          KR: '오다',
          JP: '来る',
          ES: 'venir',
        },
        pronunciation: { CN: 'lái', KR: 'oda', JP: 'kuru' },
        examples: {
          DE: [
            {
              exPhrase: 'Komm bitte her.',
              translation: 'Please come here.',
              usedNewWords: [{ word: 'her', meaning: 'here (toward me)' }],
            },
            {
              exPhrase: 'Wann kommst du zu mir?',
              translation: 'When are you coming to my place?',
              usedNewWords: [
                { word: 'Wann', meaning: 'when' },
                { word: 'zu mir', meaning: 'to my place' },
              ],
            },
            {
              exPhrase: 'Kannst du morgen kommen?',
              translation: 'Can you come tomorrow?',
              usedNewWords: [{ word: 'Kannst du', meaning: 'can you' }],
            },
          ],
          CN: [
            {
              exPhrase: '请过来。',
              romanized: 'Qǐng guòlái.',
              translation: 'Please come here.',
              usedNewWords: [{ word: '过来', meaning: 'come over' }],
            },
            {
              exPhrase: '你什么时候来我家？',
              romanized: 'Nǐ shénme shíhou lái wǒ jiā?',
              translation: 'When are you coming to my place?',
              usedNewWords: [
                { word: '什么时候', meaning: 'when' },
                { word: '家', meaning: 'home' },
              ],
            },
            {
              exPhrase: '你明天能来吗？',
              romanized: 'Nǐ míngtiān néng lái ma?',
              translation: 'Can you come tomorrow?',
              usedNewWords: [{ word: '能', meaning: 'can' }],
            },
          ],
          IT: [
            {
              exPhrase: 'Vieni qui, per favore.',
              translation: 'Please come here.',
              usedNewWords: [{ word: 'qui', meaning: 'here' }],
            },
            {
              exPhrase: 'Quando vieni a casa mia?',
              translation: 'When are you coming to my place?',
              usedNewWords: [
                { word: 'Quando', meaning: 'when' },
                { word: 'casa mia', meaning: 'my home' },
              ],
            },
            {
              exPhrase: 'Puoi venire domani?',
              translation: 'Can you come tomorrow?',
              usedNewWords: [{ word: 'Puoi', meaning: 'can you' }],
            },
          ],
          KR: [
            {
              exPhrase: '이리 오세요.',
              romanized: 'iri oseyo.',
              translation: 'Please come here.',
              usedNewWords: [{ word: '이리', meaning: 'this way / here' }],
            },
            {
              exPhrase: '언제 우리 집에 와요?',
              romanized: 'eonje uri jibe wayo?',
              translation: 'When are you coming to my place?',
              usedNewWords: [
                { word: '언제', meaning: 'when' },
                { word: '우리 집', meaning: 'my / our home' },
              ],
            },
            {
              exPhrase: '내일 올 수 있어요?',
              romanized: 'naeil ol su isseoyo?',
              translation: 'Can you come tomorrow?',
              usedNewWords: [{ word: '-ㄹ 수 있어요', meaning: 'can' }],
            },
          ],
          JP: [
            {
              exPhrase: 'こっちに来てください。',
              romanized: 'Kocchi ni kite kudasai.',
              translation: 'Please come here.',
              usedNewWords: [{ word: 'こっち', meaning: 'this way / here' }],
            },
            {
              exPhrase: 'いつ私の家に来ますか？',
              romanized: 'Itsu watashi no ie ni kimasu ka?',
              translation: 'When are you coming to my place?',
              usedNewWords: [
                { word: 'いつ', meaning: 'when' },
                { word: '家', meaning: 'home' },
              ],
            },
            {
              exPhrase: '明日来られますか？',
              romanized: 'Ashita koraremasu ka?',
              translation: 'Can you come tomorrow?',
              usedNewWords: [{ word: '来られる', meaning: 'can come' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Ven aquí, por favor.',
              translation: 'Please come here.',
              usedNewWords: [{ word: 'aquí', meaning: 'here' }],
            },
            {
              exPhrase: '¿Cuándo vienes a mi casa?',
              translation: 'When are you coming to my place?',
              usedNewWords: [
                { word: 'cuándo', meaning: 'when' },
                { word: 'mi casa', meaning: 'my place' },
              ],
            },
            {
              exPhrase: '¿Puedes venir mañana?',
              translation: 'Can you come tomorrow?',
              usedNewWords: [{ word: 'mañana', meaning: 'tomorrow' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'oa-return',
      word: 'Come back',
      head: 'Come back',
      tail: {
        translation: {
          DE: 'zurückkommen',
          CN: '回来',
          IT: 'tornare',
          KR: '돌아오다',
          JP: '帰る',
          ES: 'volver',
        },
        pronunciation: { CN: 'huílai', KR: 'doraoda', JP: 'kaeru' },
        examples: {
          DE: [
            {
              exPhrase: 'Um wie viel Uhr kommst du zurück?',
              translation: 'What time are you coming back?',
              usedNewWords: [
                { word: 'Um wie viel Uhr', meaning: 'at what time' },
              ],
            },
            {
              exPhrase: 'Ich bin gestern von meiner Reise zurückgekommen.',
              translation: 'I came back from my trip yesterday.',
              usedNewWords: [
                { word: 'gestern', meaning: 'yesterday' },
                { word: 'Reise', meaning: 'trip' },
              ],
            },
            {
              exPhrase: 'Ich komme gleich zurück.',
              translation: "I'll be right back.",
              usedNewWords: [{ word: 'gleich', meaning: 'right away / soon' }],
            },
          ],
          CN: [
            {
              exPhrase: '你几点回来？',
              romanized: 'Nǐ jǐ diǎn huílai?',
              translation: 'What time are you coming back?',
              usedNewWords: [{ word: '几点', meaning: 'what time' }],
            },
            {
              exPhrase: '我昨天旅行回来了。',
              romanized: 'Wǒ zuótiān lǚxíng huílai le.',
              translation: 'I came back from my trip yesterday.',
              usedNewWords: [
                { word: '昨天', meaning: 'yesterday' },
                { word: '旅行', meaning: 'trip / travel' },
              ],
            },
            {
              exPhrase: '我马上回来。',
              romanized: 'Wǒ mǎshàng huílai.',
              translation: "I'll be right back.",
              usedNewWords: [{ word: '马上', meaning: 'right away' }],
            },
          ],
          IT: [
            {
              exPhrase: 'A che ora torni?',
              translation: 'What time are you coming back?',
              usedNewWords: [{ word: 'A che ora', meaning: 'at what time' }],
            },
            {
              exPhrase: 'Sono tornato ieri dal viaggio.',
              translation: 'I came back from my trip yesterday.',
              usedNewWords: [
                { word: 'ieri', meaning: 'yesterday' },
                { word: 'viaggio', meaning: 'trip' },
              ],
            },
            {
              exPhrase: 'Torno subito.',
              translation: "I'll be right back.",
              usedNewWords: [{ word: 'subito', meaning: 'right away' }],
            },
          ],
          KR: [
            {
              exPhrase: '몇 시에 돌아와요?',
              romanized: 'myeot sie dorawayo?',
              translation: 'What time are you coming back?',
              usedNewWords: [{ word: '몇 시', meaning: 'what time' }],
            },
            {
              exPhrase: '어제 여행에서 돌아왔어요.',
              romanized: 'eoje yeohaengeseo dorawasseoyo.',
              translation: 'I came back from my trip yesterday.',
              usedNewWords: [
                { word: '어제', meaning: 'yesterday' },
                { word: '여행에서', meaning: 'from a trip' },
              ],
            },
            {
              exPhrase: '금방 돌아올게요.',
              romanized: 'geumbang doraolgeyo.',
              translation: "I'll be right back.",
              usedNewWords: [{ word: '금방', meaning: 'soon / right away' }],
            },
          ],
          JP: [
            {
              exPhrase: '何時に帰りますか？',
              romanized: 'Nanji ni kaerimasu ka?',
              translation: 'What time are you coming back?',
              usedNewWords: [{ word: '何時', meaning: 'what time' }],
            },
            {
              exPhrase: '昨日、旅行から帰りました。',
              romanized: 'Kinou, ryokou kara kaerimashita.',
              translation: 'I came back from my trip yesterday.',
              usedNewWords: [
                { word: '昨日', meaning: 'yesterday' },
                { word: '旅行', meaning: 'trip' },
              ],
            },
            {
              exPhrase: 'すぐ戻ります。',
              romanized: 'Sugu modorimasu.',
              translation: "I'll be right back.",
              usedNewWords: [
                { word: 'すぐ', meaning: 'right away' },
                { word: '戻る', meaning: 'come back (to where you were)' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: '¿A qué hora vuelves?',
              translation: 'What time are you coming back?',
              usedNewWords: [{ word: 'a qué hora', meaning: 'what time' }],
            },
            {
              exPhrase: 'Volví ayer del viaje.',
              translation: 'I came back from my trip yesterday.',
              usedNewWords: [
                { word: 'ayer', meaning: 'yesterday' },
                { word: 'viaje', meaning: 'trip' },
              ],
            },
            {
              exPhrase: 'Vuelvo enseguida.',
              translation: "I'll be right back.",
              usedNewWords: [{ word: 'enseguida', meaning: 'right away' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'oa-arrive',
      word: 'Arrive',
      head: 'Arrive',
      tail: {
        translation: {
          DE: 'ankommen',
          CN: '到',
          IT: 'arrivare',
          KR: '도착하다',
          JP: '着く',
          ES: 'llegar',
        },
        pronunciation: { CN: 'dào', KR: 'dochakada', JP: 'tsuku' },
        examples: {
          DE: [
            {
              exPhrase: 'Der Zug kommt um acht Uhr an.',
              translation: 'The train arrives at eight.',
              usedNewWords: [
                { word: 'Zug', meaning: 'train' },
                { word: 'acht', meaning: 'eight' },
              ],
            },
            {
              exPhrase: 'Ruf mich an, wenn du ankommst.',
              translation: 'Call me when you arrive.',
              usedNewWords: [
                { word: 'anrufen', meaning: 'call (phone)' },
                { word: 'wenn', meaning: 'when' },
              ],
            },
            {
              exPhrase: 'Wir sind spät angekommen.',
              translation: 'We arrived late.',
              usedNewWords: [
                { word: 'Wir', meaning: 'we' },
                { word: 'spät', meaning: 'late' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '火车八点到。',
              romanized: 'Huǒchē bā diǎn dào.',
              translation: 'The train arrives at eight.',
              usedNewWords: [
                { word: '火车', meaning: 'train' },
                { word: '八', meaning: 'eight' },
              ],
            },
            {
              exPhrase: '到了给我打电话。',
              romanized: 'Dàole gěi wǒ dǎ diànhuà.',
              translation: 'Call me when you arrive.',
              usedNewWords: [{ word: '打电话', meaning: 'make a phone call' }],
            },
            {
              exPhrase: '我们到晚了。',
              romanized: 'Wǒmen dào wǎn le.',
              translation: 'We arrived late.',
              usedNewWords: [{ word: '晚', meaning: 'late' }],
            },
          ],
          IT: [
            {
              exPhrase: 'Il treno arriva alle otto.',
              translation: 'The train arrives at eight.',
              usedNewWords: [
                { word: 'treno', meaning: 'train' },
                { word: 'otto', meaning: 'eight' },
              ],
            },
            {
              exPhrase: 'Chiamami quando arrivi.',
              translation: 'Call me when you arrive.',
              usedNewWords: [{ word: 'Chiamami', meaning: 'call me' }],
            },
            {
              exPhrase: 'Siamo arrivati tardi.',
              translation: 'We arrived late.',
              usedNewWords: [{ word: 'tardi', meaning: 'late' }],
            },
          ],
          KR: [
            {
              exPhrase: '기차는 여덟 시에 도착해요.',
              romanized: 'gichaneun yeodeol sie dochakaeyo.',
              translation: 'The train arrives at eight.',
              usedNewWords: [
                { word: '기차', meaning: 'train' },
                { word: '여덟 시', meaning: "eight o'clock" },
              ],
            },
            {
              exPhrase: '도착하면 전화해 주세요.',
              romanized: 'dochakamyeon jeonhwahae juseyo.',
              translation: 'Call me when you arrive.',
              usedNewWords: [
                { word: '-면', meaning: 'when / if' },
                { word: '전화하다', meaning: 'call (phone)' },
              ],
            },
            {
              exPhrase: '우리는 늦게 도착했어요.',
              romanized: 'urineun neutge dochakaesseoyo.',
              translation: 'We arrived late.',
              usedNewWords: [
                { word: '우리는', meaning: 'we' },
                { word: '늦게', meaning: 'late' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '電車は八時に着きます。',
              romanized: 'Densha wa hachiji ni tsukimasu.',
              translation: 'The train arrives at eight.',
              usedNewWords: [
                { word: '電車', meaning: 'train' },
                { word: '八時', meaning: "eight o'clock" },
              ],
            },
            {
              exPhrase: '着いたら電話してください。',
              romanized: 'Tsuitara denwa shite kudasai.',
              translation: 'Call me when you arrive.',
              usedNewWords: [
                { word: '〜たら', meaning: 'when / if' },
                { word: '電話', meaning: 'phone (call)' },
              ],
            },
            {
              exPhrase: '私たちは遅れて着きました。',
              romanized: 'Watashitachi wa okurete tsukimashita.',
              translation: 'We arrived late.',
              usedNewWords: [
                { word: '私たち', meaning: 'we' },
                { word: '遅れて', meaning: 'late' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'El tren llega a las ocho.',
              translation: 'The train arrives at eight.',
              usedNewWords: [
                { word: 'tren', meaning: 'train' },
                { word: 'a las ocho', meaning: 'at eight' },
              ],
            },
            {
              exPhrase: 'Llámame cuando llegues.',
              translation: 'Call me when you arrive.',
              usedNewWords: [{ word: 'cuando', meaning: 'when' }],
            },
            {
              exPhrase: 'Llegamos tarde.',
              translation: 'We arrived late.',
              usedNewWords: [{ word: 'tarde', meaning: 'late' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'oa-see',
      word: 'See',
      head: 'See',
      tail: {
        translation: {
          DE: 'sehen',
          CN: '看见',
          IT: 'vedere',
          KR: '보다',
          JP: '見る',
          ES: 'ver',
        },
        pronunciation: { CN: 'kànjiàn', KR: 'boda', JP: 'miru' },
        examples: {
          DE: [
            {
              exPhrase: 'Hast du den Film gesehen?',
              translation: 'Did you see the movie?',
              usedNewWords: [{ word: 'Film', meaning: 'movie' }],
            },
            {
              exPhrase: 'Von hier kann ich das Meer sehen.',
              translation: 'I can see the sea from here.',
              usedNewWords: [
                { word: 'Von hier', meaning: 'from here' },
                { word: 'Meer', meaning: 'sea' },
              ],
            },
            {
              exPhrase: 'Ich habe sie am Bahnhof gesehen.',
              translation: 'I saw her at the station.',
              usedNewWords: [{ word: 'Bahnhof', meaning: 'station' }],
            },
          ],
          CN: [
            {
              exPhrase: '你看过那部电影吗？',
              romanized: 'Nǐ kànguo nà bù diànyǐng ma?',
              translation: 'Did you see the movie?',
              usedNewWords: [
                { word: '过', meaning: '(have done before)' },
                { word: '电影', meaning: 'movie' },
              ],
            },
            {
              exPhrase: '从这里能看到大海。',
              romanized: 'Cóng zhèlǐ néng kàndào dàhǎi.',
              translation: 'I can see the sea from here.',
              usedNewWords: [
                { word: '从这里', meaning: 'from here' },
                { word: '大海', meaning: 'sea' },
              ],
            },
            {
              exPhrase: '我在车站看见了她。',
              romanized: 'Wǒ zài chēzhàn kànjiànle tā.',
              translation: 'I saw her at the station.',
              usedNewWords: [{ word: '车站', meaning: 'station' }],
            },
          ],
          IT: [
            {
              exPhrase: 'Hai visto il film?',
              translation: 'Did you see the movie?',
              usedNewWords: [{ word: 'film', meaning: 'movie' }],
            },
            {
              exPhrase: 'Da qui vedo il mare.',
              translation: 'I can see the sea from here.',
              usedNewWords: [
                { word: 'Da qui', meaning: 'from here' },
                { word: 'mare', meaning: 'sea' },
              ],
            },
            {
              exPhrase: "L'ho vista alla stazione.",
              translation: 'I saw her at the station.',
              usedNewWords: [{ word: 'stazione', meaning: 'station' }],
            },
          ],
          KR: [
            {
              exPhrase: '그 영화 봤어요?',
              romanized: 'geu yeonghwa bwasseoyo?',
              translation: 'Did you see the movie?',
              usedNewWords: [
                { word: '그', meaning: 'that' },
                { word: '영화', meaning: 'movie' },
              ],
            },
            {
              exPhrase: '여기서 바다가 보여요.',
              romanized: 'yeogiseo badaga boyeoyo.',
              translation: 'I can see the sea from here.',
              usedNewWords: [
                { word: '여기서', meaning: 'from here' },
                { word: '바다', meaning: 'sea' },
                { word: '보이다', meaning: 'be visible' },
              ],
            },
            {
              exPhrase: '역에서 그녀를 봤어요.',
              romanized: 'yeogeseo geunyeoreul bwasseoyo.',
              translation: 'I saw her at the station.',
              usedNewWords: [{ word: '역', meaning: 'station' }],
            },
          ],
          JP: [
            {
              exPhrase: 'その映画を見ましたか？',
              romanized: 'Sono eiga wo mimashita ka?',
              translation: 'Did you see the movie?',
              usedNewWords: [{ word: '映画', meaning: 'movie' }],
            },
            {
              exPhrase: 'ここから海が見えます。',
              romanized: 'Koko kara umi ga miemasu.',
              translation: 'I can see the sea from here.',
              usedNewWords: [
                { word: 'ここから', meaning: 'from here' },
                { word: '海', meaning: 'sea' },
                { word: '見える', meaning: 'be visible' },
              ],
            },
            {
              exPhrase: '駅で彼女を見ました。',
              romanized: 'Eki de kanojo wo mimashita.',
              translation: 'I saw her at the station.',
              usedNewWords: [{ word: '駅', meaning: 'station' }],
            },
          ],
          ES: [
            {
              exPhrase: '¿Has visto la película?',
              translation: 'Did you see the movie?',
              usedNewWords: [{ word: 'película', meaning: 'movie' }],
            },
            {
              exPhrase: 'Desde aquí veo el mar.',
              translation: 'I can see the sea from here.',
              usedNewWords: [
                { word: 'desde aquí', meaning: 'from here' },
                { word: 'mar', meaning: 'sea' },
              ],
            },
            {
              exPhrase: 'La vi en la estación.',
              translation: 'I saw her at the station.',
              usedNewWords: [{ word: 'estación', meaning: 'station' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'oa-look-for',
      word: 'Look for',
      head: 'Look for',
      tail: {
        translation: {
          DE: 'suchen',
          CN: '找',
          IT: 'cercare',
          KR: '찾다',
          JP: '探す',
          ES: 'buscar',
        },
        pronunciation: { CN: 'zhǎo', KR: 'chatda', JP: 'sagasu' },
        examples: {
          DE: [
            {
              exPhrase: 'Ich suche meine Schlüssel.',
              translation: "I'm looking for my keys.",
              usedNewWords: [{ word: 'Schlüssel', meaning: 'key(s)' }],
            },
            {
              exPhrase: 'Sie sucht eine neue Arbeit.',
              translation: "She's looking for a new job.",
              usedNewWords: [{ word: 'Arbeit', meaning: 'job / work' }],
            },
            {
              exPhrase: 'Was suchen Sie?',
              translation: 'What are you looking for?',
              usedNewWords: [],
            },
          ],
          CN: [
            {
              exPhrase: '我在找我的钥匙。',
              romanized: 'Wǒ zài zhǎo wǒ de yàoshi.',
              translation: "I'm looking for my keys.",
              usedNewWords: [{ word: '钥匙', meaning: 'key' }],
            },
            {
              exPhrase: '她在找新工作。',
              romanized: 'Tā zài zhǎo xīn gōngzuò.',
              translation: "She's looking for a new job.",
              usedNewWords: [{ word: '工作', meaning: 'job / work' }],
            },
            {
              exPhrase: '你在找什么？',
              romanized: 'Nǐ zài zhǎo shénme?',
              translation: 'What are you looking for?',
              usedNewWords: [],
            },
          ],
          IT: [
            {
              exPhrase: 'Sto cercando le mie chiavi.',
              translation: "I'm looking for my keys.",
              usedNewWords: [{ word: 'chiavi', meaning: 'keys' }],
            },
            {
              exPhrase: 'Lei cerca un nuovo lavoro.',
              translation: "She's looking for a new job.",
              usedNewWords: [{ word: 'lavoro', meaning: 'job / work' }],
            },
            {
              exPhrase: 'Cosa cerca?',
              translation: 'What are you looking for?',
              usedNewWords: [],
            },
          ],
          KR: [
            {
              exPhrase: '열쇠를 찾고 있어요.',
              romanized: 'yeolsoereul chatgo isseoyo.',
              translation: "I'm looking for my keys.",
              usedNewWords: [{ word: '열쇠를', meaning: 'key (object)' }],
            },
            {
              exPhrase: '지은 씨는 새 일자리를 찾고 있어요.',
              romanized: 'jieun ssineun sae iljarireul chatgo isseoyo.',
              translation: "Jieun's looking for a new job.",
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '새', meaning: 'new' },
                { word: '일자리를', meaning: 'job (object)' },
              ],
            },
            {
              exPhrase: '뭘 찾으세요?',
              romanized: 'mwol chajeuseyo?',
              translation: 'What are you looking for?',
              usedNewWords: [],
            },
          ],
          JP: [
            {
              exPhrase: '鍵を探しています。',
              romanized: 'Kagi wo sagashiteimasu.',
              translation: "I'm looking for my keys.",
              usedNewWords: [{ word: '鍵', meaning: 'key' }],
            },
            {
              exPhrase: '由美さんは新しい仕事を探しています。',
              romanized: 'Yumi-san wa atarashii shigoto wo sagashiteimasu.',
              translation: "Yumi's looking for a new job.",
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '仕事', meaning: 'job / work' },
              ],
            },
            {
              exPhrase: '何を探していますか？',
              romanized: 'Nani wo sagashiteimasu ka?',
              translation: 'What are you looking for?',
              usedNewWords: [],
            },
          ],
          ES: [
            {
              exPhrase: 'Estoy buscando mis llaves.',
              translation: "I'm looking for my keys.",
              usedNewWords: [{ word: 'llaves', meaning: 'keys' }],
            },
            {
              exPhrase: 'Ella busca un trabajo nuevo.',
              translation: "She's looking for a new job.",
              usedNewWords: [
                { word: 'trabajo', meaning: 'job' },
                { word: 'nuevo', meaning: 'new' },
              ],
            },
            {
              exPhrase: '¿Qué busca?',
              translation: 'What are you looking for?',
              usedNewWords: [{ word: 'qué', meaning: 'what' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'oa-pay',
      word: 'Pay',
      head: 'Pay',
      tail: {
        translation: {
          DE: 'bezahlen',
          CN: '付钱',
          IT: 'pagare',
          KR: '내다',
          JP: '払う',
          ES: 'pagar',
        },
        pronunciation: { CN: 'fùqián', KR: 'naeda', JP: 'harau' },
        examples: {
          DE: [
            {
              exPhrase: 'Wer bezahlt heute?',
              translation: "Who's paying today?",
              usedNewWords: [
                { word: 'Wer', meaning: 'who' },
                { word: 'heute', meaning: 'today' },
              ],
            },
            {
              exPhrase: 'Ich habe schon bezahlt.',
              translation: "I've already paid.",
              usedNewWords: [{ word: 'schon', meaning: 'already' }],
            },
            {
              exPhrase: 'Man bezahlt an der Kasse.',
              translation: 'You pay at the register.',
              usedNewWords: [
                { word: 'Man', meaning: 'one / you (in general)' },
                { word: 'Kasse', meaning: 'register / checkout' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '今天谁付钱？',
              romanized: 'Jīntiān shéi fùqián?',
              translation: "Who's paying today?",
              usedNewWords: [
                { word: '今天', meaning: 'today' },
                { word: '谁', meaning: 'who' },
              ],
            },
            {
              exPhrase: '我已经付过钱了。',
              romanized: 'Wǒ yǐjīng fùguo qián le.',
              translation: "I've already paid.",
              usedNewWords: [{ word: '已经', meaning: 'already' }],
            },
            {
              exPhrase: '在收银台付钱。',
              romanized: 'Zài shōuyíntái fùqián.',
              translation: 'You pay at the register.',
              usedNewWords: [
                { word: '收银台', meaning: 'register / checkout' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Chi paga oggi?',
              translation: "Who's paying today?",
              usedNewWords: [
                { word: 'Chi', meaning: 'who' },
                { word: 'oggi', meaning: 'today' },
              ],
            },
            {
              exPhrase: 'Ho già pagato.',
              translation: "I've already paid.",
              usedNewWords: [{ word: 'già', meaning: 'already' }],
            },
            {
              exPhrase: 'Si paga alla cassa.',
              translation: 'You pay at the register.',
              usedNewWords: [
                { word: 'Si', meaning: 'one / you (in general)' },
                { word: 'cassa', meaning: 'register / checkout' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '오늘은 누가 내요?',
              romanized: 'oneureun nuga naeyo?',
              translation: "Who's paying today?",
              usedNewWords: [
                { word: '오늘', meaning: 'today' },
                { word: '누가', meaning: 'who' },
              ],
            },
            {
              exPhrase: '벌써 냈어요.',
              romanized: 'beolsseo naesseoyo.',
              translation: "I've already paid.",
              usedNewWords: [{ word: '벌써', meaning: 'already' }],
            },
            {
              exPhrase: '계산대에서 내세요.',
              romanized: 'gyesandaeeseo naeseyo.',
              translation: 'You pay at the register.',
              usedNewWords: [
                { word: '계산대', meaning: 'register / checkout' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '今日は誰が払いますか？',
              romanized: 'Kyou wa dare ga haraimasu ka?',
              translation: "Who's paying today?",
              usedNewWords: [
                { word: '今日', meaning: 'today' },
                { word: '誰', meaning: 'who' },
              ],
            },
            {
              exPhrase: 'もう払いました。',
              romanized: 'Mou haraimashita.',
              translation: "I've already paid.",
              usedNewWords: [{ word: 'もう', meaning: 'already' }],
            },
            {
              exPhrase: 'レジで払ってください。',
              romanized: 'Reji de haratte kudasai.',
              translation: 'You pay at the register.',
              usedNewWords: [{ word: 'レジ', meaning: 'register / checkout' }],
            },
          ],
          ES: [
            {
              exPhrase: '¿Quién paga hoy?',
              translation: "Who's paying today?",
              usedNewWords: [
                { word: 'quién', meaning: 'who' },
                { word: 'hoy', meaning: 'today' },
              ],
            },
            {
              exPhrase: 'Ya he pagado.',
              translation: "I've already paid.",
              usedNewWords: [{ word: 'ya', meaning: 'already' }],
            },
            {
              exPhrase: 'Se paga en la caja.',
              translation: 'You pay at the register.',
              usedNewWords: [{ word: 'caja', meaning: 'register / checkout' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'oa-work',
      word: 'Work',
      head: 'Work',
      tail: {
        translation: {
          DE: 'arbeiten',
          CN: '工作',
          IT: 'lavorare',
          KR: '일하다',
          JP: '働く',
          ES: 'trabajar',
        },
        pronunciation: { CN: 'gōngzuò', KR: 'ilhada', JP: 'hataraku' },
        examples: {
          DE: [
            {
              exPhrase: 'Ich arbeite bei einer Bank.',
              translation: 'I work at a bank.',
              usedNewWords: [{ word: 'Bank', meaning: 'bank' }],
            },
            {
              exPhrase: 'Freitags arbeitet er von zu Hause.',
              translation: 'He works from home on Fridays.',
              usedNewWords: [
                { word: 'Freitags', meaning: 'on Fridays' },
                { word: 'von zu Hause', meaning: 'from home' },
              ],
            },
            {
              exPhrase: 'Du arbeitest zu viel.',
              translation: 'You work too much.',
              usedNewWords: [{ word: 'zu viel', meaning: 'too much' }],
            },
          ],
          CN: [
            {
              exPhrase: '我在银行工作。',
              romanized: 'Wǒ zài yínháng gōngzuò.',
              translation: 'I work at a bank.',
              usedNewWords: [{ word: '银行', meaning: 'bank' }],
            },
            {
              exPhrase: '他星期五在家工作。',
              romanized: 'Tā xīngqīwǔ zài jiā gōngzuò.',
              translation: 'He works from home on Fridays.',
              usedNewWords: [{ word: '星期五', meaning: 'Friday' }],
            },
            {
              exPhrase: '你工作太多了。',
              romanized: 'Nǐ gōngzuò tài duō le.',
              translation: 'You work too much.',
              usedNewWords: [{ word: '太多', meaning: 'too much' }],
            },
          ],
          IT: [
            {
              exPhrase: 'Lavoro in una banca.',
              translation: 'I work at a bank.',
              usedNewWords: [{ word: 'banca', meaning: 'bank' }],
            },
            {
              exPhrase: 'Il venerdì lavora da casa.',
              translation: 'He works from home on Fridays.',
              usedNewWords: [
                { word: 'venerdì', meaning: 'Friday' },
                { word: 'da casa', meaning: 'from home' },
              ],
            },
            {
              exPhrase: 'Lavori troppo.',
              translation: 'You work too much.',
              usedNewWords: [{ word: 'troppo', meaning: 'too much' }],
            },
          ],
          KR: [
            {
              exPhrase: '저는 은행에서 일해요.',
              romanized: 'jeoneun eunhaengeseo ilhaeyo.',
              translation: 'I work at a bank.',
              usedNewWords: [{ word: '은행', meaning: 'bank' }],
            },
            {
              exPhrase: '민수 씨는 금요일에 집에서 일해요.',
              romanized: 'minsu ssineun geumyoire jibeseo ilhaeyo.',
              translation: 'Minsu works from home on Fridays.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '금요일', meaning: 'Friday' },
                { word: '집에서', meaning: 'at / from home' },
              ],
            },
            {
              exPhrase: '너무 많이 일해요.',
              romanized: 'neomu mani ilhaeyo.',
              translation: 'You work too much.',
              usedNewWords: [
                { word: '너무', meaning: 'too' },
                { word: '많이', meaning: 'a lot' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '銀行で働いています。',
              romanized: 'Ginkou de hataraiteimasu.',
              translation: 'I work at a bank.',
              usedNewWords: [{ word: '銀行', meaning: 'bank' }],
            },
            {
              exPhrase: '健太さんは金曜日に家で働きます。',
              romanized: "Kenta-san wa kin'youbi ni ie de hatarakimasu.",
              translation: 'Kenta works from home on Fridays.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '金曜日', meaning: 'Friday' },
              ],
            },
            {
              exPhrase: '働きすぎですよ。',
              romanized: 'Hatarakisugi desu yo.',
              translation: 'You work too much.',
              usedNewWords: [{ word: '〜すぎ', meaning: 'too much' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Trabajo en un banco.',
              translation: 'I work at a bank.',
              usedNewWords: [{ word: 'banco', meaning: 'bank' }],
            },
            {
              exPhrase: 'Los viernes trabaja desde casa.',
              translation: 'He works from home on Fridays.',
              usedNewWords: [
                { word: 'viernes', meaning: 'Friday(s)' },
                { word: 'desde casa', meaning: 'from home' },
              ],
            },
            {
              exPhrase: 'Trabajas demasiado.',
              translation: 'You work too much.',
              usedNewWords: [{ word: 'demasiado', meaning: 'too much' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'oa-play',
      word: 'Play',
      head: 'Play',
      tail: {
        translation: {
          DE: 'spielen',
          CN: '玩',
          IT: 'giocare',
          KR: '놀다',
          JP: '遊ぶ',
          ES: 'jugar',
        },
        pronunciation: { CN: 'wán', KR: 'nolda', JP: 'asobu' },
        examples: {
          DE: [
            {
              exPhrase: 'Die Kinder spielen im Park.',
              translation: 'The children are playing in the park.',
              usedNewWords: [
                { word: 'Kinder', meaning: 'children' },
                { word: 'Park', meaning: 'park' },
              ],
            },
            {
              exPhrase: 'Lass uns draußen spielen.',
              translation: "Let's play outside.",
              usedNewWords: [{ word: 'draußen', meaning: 'outside' }],
            },
            {
              exPhrase: 'Mein Sohn spielt nach der Schule mit seinen Freunden.',
              translation: 'My son plays with his friends after school.',
              usedNewWords: [
                { word: 'Sohn', meaning: 'son' },
                { word: 'nach der Schule', meaning: 'after school' },
                { word: 'Freunden', meaning: 'friends' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '孩子们在公园里玩。',
              romanized: 'Háizimen zài gōngyuán lǐ wán.',
              translation: 'The children are playing in the park.',
              usedNewWords: [
                { word: '孩子们', meaning: 'children' },
                { word: '公园', meaning: 'park' },
              ],
            },
            {
              exPhrase: '我们去外面玩吧。',
              romanized: 'Wǒmen qù wàimiàn wán ba.',
              translation: "Let's play outside.",
              usedNewWords: [{ word: '外面', meaning: 'outside' }],
            },
            {
              exPhrase: '我儿子放学后和朋友一起玩。',
              romanized: 'Wǒ érzi fàngxué hòu hé péngyou yīqǐ wán.',
              translation: 'My son plays with his friends after school.',
              usedNewWords: [
                { word: '儿子', meaning: 'son' },
                { word: '放学后', meaning: 'after school' },
                { word: '朋友', meaning: 'friend' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'I bambini giocano nel parco.',
              translation: 'The children are playing in the park.',
              usedNewWords: [
                { word: 'bambini', meaning: 'children' },
                { word: 'parco', meaning: 'park' },
              ],
            },
            {
              exPhrase: 'Andiamo a giocare fuori.',
              translation: "Let's play outside.",
              usedNewWords: [{ word: 'fuori', meaning: 'outside' }],
            },
            {
              exPhrase: 'Mio figlio gioca con gli amici dopo la scuola.',
              translation: 'My son plays with his friends after school.',
              usedNewWords: [
                { word: 'figlio', meaning: 'son' },
                { word: 'amici', meaning: 'friends' },
                { word: 'dopo la scuola', meaning: 'after school' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '아이들이 공원에서 놀고 있어요.',
              romanized: 'aideuri gongwoneseo nolgo isseoyo.',
              translation: 'The children are playing in the park.',
              usedNewWords: [
                { word: '아이들', meaning: 'children' },
                { word: '공원에서', meaning: 'in the park' },
              ],
            },
            {
              exPhrase: '밖에서 놀아요.',
              romanized: 'bakkeseo norayo.',
              translation: "Let's play outside.",
              usedNewWords: [{ word: '밖에서', meaning: 'outside' }],
            },
            {
              exPhrase: '우리 아들은 방과 후에 친구들과 놀아요.',
              romanized: 'uri adeureun banggwa hue chingudeulgwa norayo.',
              translation: 'My son plays with his friends after school.',
              usedNewWords: [
                { word: '아들', meaning: 'son' },
                { word: '방과 후', meaning: 'after school' },
                { word: '친구들과', meaning: 'with friends' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '子供たちが公園で遊んでいます。',
              romanized: 'Kodomotachi ga kouen de asondeimasu.',
              translation: 'The children are playing in the park.',
              usedNewWords: [
                { word: '子供たち', meaning: 'children' },
                { word: '公園', meaning: 'park' },
              ],
            },
            {
              exPhrase: '外で遊びましょう。',
              romanized: 'Soto de asobimashou.',
              translation: "Let's play outside.",
              usedNewWords: [{ word: '外', meaning: 'outside' }],
            },
            {
              exPhrase: '息子は放課後、友達と遊びます。',
              romanized: 'Musuko wa houkago, tomodachi to asobimasu.',
              translation: 'My son plays with his friends after school.',
              usedNewWords: [
                { word: '息子', meaning: 'son' },
                { word: '放課後', meaning: 'after school' },
                { word: '友達', meaning: 'friend' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'Los niños juegan en el parque.',
              translation: 'The children are playing in the park.',
              usedNewWords: [
                { word: 'niños', meaning: 'children' },
                { word: 'parque', meaning: 'park' },
              ],
            },
            {
              exPhrase: 'Vamos a jugar fuera.',
              translation: "Let's play outside.",
              usedNewWords: [{ word: 'fuera', meaning: 'outside' }],
            },
            {
              exPhrase: 'Mi hijo juega con sus amigos después del colegio.',
              translation: 'My son plays with his friends after school.',
              usedNewWords: [
                { word: 'hijo', meaning: 'son' },
                { word: 'amigos', meaning: 'friends' },
                { word: 'después del colegio', meaning: 'after school' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
  ],
}
