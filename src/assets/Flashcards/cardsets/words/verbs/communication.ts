import type { FlashcardsType } from '@/assets/Flashcards/Flashcards.type'

export const communication: FlashcardsType<'verb'> = {
  id: 'communication',
  kind: 'verb',
  cards: [
    {
      id: 'cm-ask',
      word: 'Ask',
      head: 'Ask',
      tail: {
        translation: {
          DE: 'fragen',
          CN: '问',
          IT: 'chiedere',
          KR: '물어보다',
          JP: '聞く',
          ES: 'preguntar',
        },
        pronunciation: { CN: 'wèn', KR: 'mureoboda', JP: 'kiku' },
        examples: {
          DE: [
            {
              exPhrase: 'Darf ich Sie etwas fragen?',
              translation: 'May I ask you something?',
              usedNewWords: [
                { word: 'Darf ich', meaning: 'may I' },
                { word: 'etwas', meaning: 'something' },
              ],
            },
            {
              exPhrase: 'Fragen wir den Lehrer.',
              translation: "Let's ask the teacher.",
              usedNewWords: [{ word: 'Lehrer', meaning: 'teacher' }],
            },
            {
              exPhrase: 'Er hat mich nach meinem Namen gefragt.',
              translation: 'He asked me my name.',
              usedNewWords: [
                { word: 'nach', meaning: 'about / for' },
                { word: 'Namen', meaning: 'name' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '我可以问你一个问题吗？',
              romanized: 'Wǒ kěyǐ wèn nǐ yī gè wèntí ma?',
              translation: 'May I ask you something?',
              usedNewWords: [
                { word: '可以', meaning: 'may / can' },
                { word: '问题', meaning: 'question' },
              ],
            },
            {
              exPhrase: '我们问问老师吧。',
              romanized: 'Wǒmen wènwen lǎoshī ba.',
              translation: "Let's ask the teacher.",
              usedNewWords: [{ word: '老师', meaning: 'teacher' }],
            },
            {
              exPhrase: '他问了我的名字。',
              romanized: 'Tā wènle wǒ de míngzi.',
              translation: 'He asked me my name.',
              usedNewWords: [
                { word: '的', meaning: '(possessive)' },
                { word: '名字', meaning: 'name' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Posso chiederti una cosa?',
              translation: 'May I ask you something?',
              usedNewWords: [
                { word: 'Posso', meaning: 'may I / can I' },
                { word: 'una cosa', meaning: 'something' },
              ],
            },
            {
              exPhrase: "Chiediamo all'insegnante.",
              translation: "Let's ask the teacher.",
              usedNewWords: [{ word: 'insegnante', meaning: 'teacher' }],
            },
            {
              exPhrase: 'Mi ha chiesto il mio nome.',
              translation: 'He asked me my name.',
              usedNewWords: [{ word: 'nome', meaning: 'name' }],
            },
          ],
          KR: [
            {
              exPhrase: '뭐 하나 물어봐도 돼요?',
              romanized: 'mwo hana mureobwado dwaeyo?',
              translation: 'May I ask you something?',
              usedNewWords: [
                { word: '하나', meaning: 'one (thing)' },
                { word: '-아도 돼요?', meaning: 'is it okay if…?' },
              ],
            },
            {
              exPhrase: '선생님한테 물어봐요.',
              romanized: 'seonsaengnimhante mureobwayo.',
              translation: "Let's ask the teacher.",
              usedNewWords: [
                { word: '선생님', meaning: 'teacher' },
                { word: '한테', meaning: 'to (a person)' },
              ],
            },
            {
              exPhrase: '민수 씨가 제 이름을 물어봤어요.',
              romanized: 'minsu ssiga je ireumeul mureobwasseoyo.',
              translation: 'Minsu asked me my name.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '제', meaning: 'my' },
                { word: '이름을', meaning: 'name (object)' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: 'ちょっと聞いてもいいですか？',
              romanized: 'Chotto kiite mo ii desu ka?',
              translation: 'May I ask you something?',
              usedNewWords: [
                { word: 'ちょっと', meaning: 'a little / quickly' },
                { word: 'てもいい', meaning: 'is it okay to…' },
              ],
            },
            {
              exPhrase: '先生に聞いてみましょう。',
              romanized: 'Sensei ni kiite mimashou.',
              translation: "Let's ask the teacher.",
              usedNewWords: [{ word: '先生', meaning: 'teacher' }],
            },
            {
              exPhrase: '健太さんは私の名前を聞きました。',
              romanized: 'Kenta-san wa watashi no namae wo kikimashita.',
              translation: 'Kenta asked me my name.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '名前', meaning: 'name' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: '¿Puedo preguntarte algo?',
              translation: 'May I ask you something?',
              usedNewWords: [
                { word: 'puedo', meaning: 'may I / can I' },
                { word: 'algo', meaning: 'something' },
              ],
            },
            {
              exPhrase: 'Vamos a preguntarle al profesor.',
              translation: "Let's ask the teacher.",
              usedNewWords: [{ word: 'profesor', meaning: 'teacher' }],
            },
            {
              exPhrase: 'Me preguntó mi nombre.',
              translation: 'He asked me my name.',
              usedNewWords: [{ word: 'nombre', meaning: 'name' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'cm-answer',
      word: 'Answer',
      head: 'Answer',
      tail: {
        translation: {
          DE: 'antworten',
          CN: '回答',
          IT: 'rispondere',
          KR: '대답하다',
          JP: '答える',
          ES: 'responder',
        },
        pronunciation: { CN: 'huídá', KR: 'daedapada', JP: 'kotaeru' },
        examples: {
          DE: [
            {
              exPhrase: 'Bitte antworten Sie auf die Frage.',
              translation: 'Please answer the question.',
              usedNewWords: [
                { word: 'auf', meaning: 'to / on' },
                { word: 'Frage', meaning: 'question' },
              ],
            },
            {
              exPhrase: 'Er hat sofort geantwortet.',
              translation: 'He answered right away.',
              usedNewWords: [{ word: 'sofort', meaning: 'right away' }],
            },
            {
              exPhrase: 'Ich weiß nicht, was ich antworten soll.',
              translation: "I don't know how to answer.",
              usedNewWords: [
                { word: 'weiß', meaning: 'know' },
                { word: 'soll', meaning: 'should' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '请回答这个问题。',
              romanized: 'Qǐng huídá zhège wèntí.',
              translation: 'Please answer the question.',
              usedNewWords: [{ word: '这个', meaning: 'this' }],
            },
            {
              exPhrase: '他马上就回答了。',
              romanized: 'Tā mǎshàng jiù huídá le.',
              translation: 'He answered right away.',
              usedNewWords: [{ word: '马上', meaning: 'right away' }],
            },
            {
              exPhrase: '我不知道怎么回答。',
              romanized: 'Wǒ bù zhīdào zěnme huídá.',
              translation: "I don't know how to answer.",
              usedNewWords: [
                { word: '知道', meaning: 'know' },
                { word: '怎么', meaning: 'how' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Rispondi alla domanda, per favore.',
              translation: 'Please answer the question.',
              usedNewWords: [{ word: 'domanda', meaning: 'question' }],
            },
            {
              exPhrase: 'Ha risposto subito.',
              translation: 'He answered right away.',
              usedNewWords: [{ word: 'subito', meaning: 'right away' }],
            },
            {
              exPhrase: 'Non so cosa rispondere.',
              translation: "I don't know how to answer.",
              usedNewWords: [
                { word: 'so', meaning: '(I) know' },
                { word: 'cosa', meaning: 'what' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '질문에 대답해 주세요.',
              romanized: 'jilmune daedaphae juseyo.',
              translation: 'Please answer the question.',
              usedNewWords: [{ word: '질문', meaning: 'question' }],
            },
            {
              exPhrase: '민수 씨는 바로 대답했어요.',
              romanized: 'minsu ssineun baro daedapaesseoyo.',
              translation: 'Minsu answered right away.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '바로', meaning: 'right away' },
              ],
            },
            {
              exPhrase: '어떻게 대답해야 할지 모르겠어요.',
              romanized: 'eotteoke daedapaeya halji moreugesseoyo.',
              translation: "I don't know how to answer.",
              usedNewWords: [
                { word: '어떻게', meaning: 'how' },
                { word: '모르겠어요', meaning: "I don't know" },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '質問に答えてください。',
              romanized: 'Shitsumon ni kotaete kudasai.',
              translation: 'Please answer the question.',
              usedNewWords: [{ word: '質問', meaning: 'question' }],
            },
            {
              exPhrase: '健太さんはすぐに答えました。',
              romanized: 'Kenta-san wa sugu ni kotaemashita.',
              translation: 'Kenta answered right away.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: 'すぐに', meaning: 'right away' },
              ],
            },
            {
              exPhrase: '何と答えればいいかわかりません。',
              romanized: 'Nan to kotaereba ii ka wakarimasen.',
              translation: "I don't know how to answer.",
              usedNewWords: [{ word: 'わかりません', meaning: "I don't know" }],
            },
          ],
          ES: [
            {
              exPhrase: 'Responde a la pregunta, por favor.',
              translation: 'Please answer the question.',
              usedNewWords: [{ word: 'pregunta', meaning: 'question' }],
            },
            {
              exPhrase: 'Respondió enseguida.',
              translation: 'He answered right away.',
              usedNewWords: [{ word: 'enseguida', meaning: 'right away' }],
            },
            {
              exPhrase: 'No sé qué responder.',
              translation: "I don't know how to answer.",
              usedNewWords: [{ word: 'no sé', meaning: "I don't know" }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'cm-call',
      word: 'Call',
      head: 'Call',
      tail: {
        translation: {
          DE: 'anrufen',
          CN: '打电话',
          IT: 'chiamare',
          KR: '전화하다',
          JP: '電話する',
          ES: 'llamar',
        },
        pronunciation: {
          CN: 'dǎ diànhuà',
          KR: 'jeonhwahada',
          JP: 'denwa suru',
        },
        examples: {
          DE: [
            {
              exPhrase: 'Ich rufe dich heute Abend an.',
              translation: "I'll call you tonight.",
              usedNewWords: [{ word: 'heute Abend', meaning: 'tonight' }],
            },
            {
              exPhrase: 'Rufen Sie mich bitte morgen an.',
              translation: 'Please call me tomorrow.',
              usedNewWords: [{ word: 'mich', meaning: 'me' }],
            },
            {
              exPhrase: 'Meine Mutter hat mich gestern angerufen.',
              translation: 'My mother called me yesterday.',
              usedNewWords: [{ word: 'gestern', meaning: 'yesterday' }],
            },
          ],
          CN: [
            {
              exPhrase: '我今晚给你打电话。',
              romanized: 'Wǒ jīnwǎn gěi nǐ dǎ diànhuà.',
              translation: "I'll call you tonight.",
              usedNewWords: [
                { word: '今晚', meaning: 'tonight' },
                { word: '给', meaning: 'to (someone)' },
              ],
            },
            {
              exPhrase: '请明天给我打电话。',
              romanized: 'Qǐng míngtiān gěi wǒ dǎ diànhuà.',
              translation: 'Please call me tomorrow.',
              usedNewWords: [],
            },
            {
              exPhrase: '我妈妈昨天给我打了电话。',
              romanized: 'Wǒ māma zuótiān gěi wǒ dǎle diànhuà.',
              translation: 'My mother called me yesterday.',
              usedNewWords: [{ word: '昨天', meaning: 'yesterday' }],
            },
          ],
          IT: [
            {
              exPhrase: 'Ti chiamo stasera.',
              translation: "I'll call you tonight.",
              usedNewWords: [
                { word: 'Ti', meaning: 'you' },
                { word: 'stasera', meaning: 'tonight' },
              ],
            },
            {
              exPhrase: 'Mi chiami domani, per favore.',
              translation: 'Please call me tomorrow.',
              usedNewWords: [{ word: 'Mi', meaning: 'me' }],
            },
            {
              exPhrase: 'Mia madre mi ha chiamato ieri.',
              translation: 'My mother called me yesterday.',
              usedNewWords: [{ word: 'ieri', meaning: 'yesterday' }],
            },
          ],
          KR: [
            {
              exPhrase: '오늘 밤에 전화할게요.',
              romanized: 'oneul bame jeonhwahalgeyo.',
              translation: "I'll call you tonight.",
              usedNewWords: [{ word: '오늘 밤', meaning: 'tonight' }],
            },
            {
              exPhrase: '내일 저한테 전화해 주세요.',
              romanized: 'naeil jeohante jeonhwahae juseyo.',
              translation: 'Please call me tomorrow.',
              usedNewWords: [{ word: '저한테', meaning: 'to me' }],
            },
            {
              exPhrase: '엄마가 어제 전화했어요.',
              romanized: 'eommaga eoje jeonhwahaesseoyo.',
              translation: 'My mother called me yesterday.',
              usedNewWords: [{ word: '어제', meaning: 'yesterday' }],
            },
          ],
          JP: [
            {
              exPhrase: '今晩電話します。',
              romanized: 'Konban denwa shimasu.',
              translation: "I'll call you tonight.",
              usedNewWords: [{ word: '今晩', meaning: 'tonight' }],
            },
            {
              exPhrase: '明日電話してください。',
              romanized: 'Ashita denwa shite kudasai.',
              translation: 'Please call me tomorrow.',
              usedNewWords: [],
            },
            {
              exPhrase: '昨日、母が電話してきました。',
              romanized: 'Kinou, haha ga denwa shite kimashita.',
              translation: 'My mother called me yesterday.',
              usedNewWords: [{ word: '昨日', meaning: 'yesterday' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Te llamo esta noche.',
              translation: "I'll call you tonight.",
              usedNewWords: [{ word: 'esta noche', meaning: 'tonight' }],
            },
            {
              exPhrase: 'Llámame mañana, por favor.',
              translation: 'Please call me tomorrow.',
              usedNewWords: [{ word: 'mañana', meaning: 'tomorrow' }],
            },
            {
              exPhrase: 'Mi madre me llamó ayer.',
              translation: 'My mother called me yesterday.',
              usedNewWords: [
                { word: 'madre', meaning: 'mother' },
                { word: 'ayer', meaning: 'yesterday' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'cm-listen',
      word: 'Listen',
      head: 'Listen',
      tail: {
        translation: {
          DE: 'hören',
          CN: '听',
          IT: 'ascoltare',
          KR: '듣다',
          JP: '聞く',
          ES: 'escuchar',
        },
        pronunciation: { CN: 'tīng', KR: 'deutda', JP: 'kiku' },
        examples: {
          DE: [
            {
              exPhrase: 'Ich höre jeden Tag Musik.',
              translation: 'I listen to music every day.',
              usedNewWords: [{ word: 'Musik', meaning: 'music' }],
            },
            {
              exPhrase: 'Hören Sie bitte gut zu.',
              translation: 'Please listen carefully.',
              usedNewWords: [
                { word: 'zuhören', meaning: 'listen (to someone)' },
                { word: 'gut', meaning: 'well / carefully' },
              ],
            },
            {
              exPhrase: 'Was hörst du gerade?',
              translation: 'What are you listening to?',
              usedNewWords: [{ word: 'gerade', meaning: 'right now' }],
            },
          ],
          CN: [
            {
              exPhrase: '我每天听音乐。',
              romanized: 'Wǒ měitiān tīng yīnyuè.',
              translation: 'I listen to music every day.',
              usedNewWords: [{ word: '音乐', meaning: 'music' }],
            },
            {
              exPhrase: '请仔细听。',
              romanized: 'Qǐng zǐxì tīng.',
              translation: 'Please listen carefully.',
              usedNewWords: [{ word: '仔细', meaning: 'carefully' }],
            },
            {
              exPhrase: '你在听什么？',
              romanized: 'Nǐ zài tīng shénme?',
              translation: 'What are you listening to?',
              usedNewWords: [{ word: '在', meaning: '(in progress)' }],
            },
          ],
          IT: [
            {
              exPhrase: 'Ascolto musica ogni giorno.',
              translation: 'I listen to music every day.',
              usedNewWords: [{ word: 'musica', meaning: 'music' }],
            },
            {
              exPhrase: 'Ascolta bene, per favore.',
              translation: 'Please listen carefully.',
              usedNewWords: [],
            },
            {
              exPhrase: 'Cosa stai ascoltando?',
              translation: 'What are you listening to?',
              usedNewWords: [{ word: 'stai …-ando', meaning: 'you are …-ing' }],
            },
          ],
          KR: [
            {
              exPhrase: '저는 매일 음악을 들어요.',
              romanized: 'jeoneun maeil eumageul deureoyo.',
              translation: 'I listen to music every day.',
              usedNewWords: [{ word: '음악을', meaning: 'music (object)' }],
            },
            {
              exPhrase: '잘 들어 주세요.',
              romanized: 'jal deureo juseyo.',
              translation: 'Please listen carefully.',
              usedNewWords: [{ word: '잘', meaning: 'well / carefully' }],
            },
            {
              exPhrase: '뭐 듣고 있어요?',
              romanized: 'mwo deutgo isseoyo?',
              translation: 'What are you listening to?',
              usedNewWords: [{ word: '-고 있어요', meaning: 'is …-ing' }],
            },
          ],
          JP: [
            {
              exPhrase: '毎日音楽を聞きます。',
              romanized: 'Mainichi ongaku wo kikimasu.',
              translation: 'I listen to music every day.',
              usedNewWords: [{ word: '音楽', meaning: 'music' }],
            },
            {
              exPhrase: 'よく聞いてください。',
              romanized: 'Yoku kiite kudasai.',
              translation: 'Please listen carefully.',
              usedNewWords: [{ word: 'よく', meaning: 'well / carefully' }],
            },
            {
              exPhrase: '何を聞いていますか？',
              romanized: 'Nani wo kiiteimasu ka?',
              translation: 'What are you listening to?',
              usedNewWords: [],
            },
          ],
          ES: [
            {
              exPhrase: 'Escucho música todos los días.',
              translation: 'I listen to music every day.',
              usedNewWords: [{ word: 'música', meaning: 'music' }],
            },
            {
              exPhrase: 'Escucha bien, por favor.',
              translation: 'Please listen carefully.',
              usedNewWords: [{ word: 'bien', meaning: 'well / carefully' }],
            },
            {
              exPhrase: '¿Qué estás escuchando?',
              translation: 'What are you listening to?',
              usedNewWords: [{ word: 'qué', meaning: 'what' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'cm-understand',
      word: 'Understand',
      head: 'Understand',
      tail: {
        translation: {
          DE: 'verstehen',
          CN: '懂',
          IT: 'capire',
          KR: '이해하다',
          JP: '分かる',
          ES: 'entender',
        },
        pronunciation: { CN: 'dǒng', KR: 'ihaehada', JP: 'wakaru' },
        examples: {
          DE: [
            {
              exPhrase: 'Haben Sie das verstanden?',
              translation: 'Did you understand?',
              usedNewWords: [],
            },
            {
              exPhrase: 'Ich verstehe dieses Wort nicht.',
              translation: "I don't understand this word.",
              usedNewWords: [
                { word: 'dieses', meaning: 'this' },
                { word: 'Wort', meaning: 'word' },
              ],
            },
            {
              exPhrase: 'Jetzt verstehe ich.',
              translation: 'Now I understand.',
              usedNewWords: [{ word: 'Jetzt', meaning: 'now' }],
            },
          ],
          CN: [
            {
              exPhrase: '你懂了吗？',
              romanized: 'Nǐ dǒng le ma?',
              translation: 'Did you understand?',
              usedNewWords: [],
            },
            {
              exPhrase: '我不懂这个词。',
              romanized: 'Wǒ bù dǒng zhège cí.',
              translation: "I don't understand this word.",
              usedNewWords: [{ word: '词', meaning: 'word' }],
            },
            {
              exPhrase: '现在我明白了。',
              romanized: 'Xiànzài wǒ míngbai le.',
              translation: 'Now I understand.',
              usedNewWords: [
                { word: '现在', meaning: 'now' },
                { word: '明白', meaning: 'understand / get it' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Hai capito?',
              translation: 'Did you understand?',
              usedNewWords: [],
            },
            {
              exPhrase: 'Non capisco questa parola.',
              translation: "I don't understand this word.",
              usedNewWords: [
                { word: 'questa', meaning: 'this' },
                { word: 'parola', meaning: 'word' },
              ],
            },
            {
              exPhrase: 'Adesso capisco.',
              translation: 'Now I understand.',
              usedNewWords: [{ word: 'Adesso', meaning: 'now' }],
            },
          ],
          KR: [
            {
              exPhrase: '이해했어요?',
              romanized: 'ihaehaesseoyo?',
              translation: 'Did you understand?',
              usedNewWords: [],
            },
            {
              exPhrase: '이 단어를 이해 못 해요.',
              romanized: 'i daneoreul ihae mot haeyo.',
              translation: "I don't understand this word.",
              usedNewWords: [
                { word: '이', meaning: 'this' },
                { word: '단어를', meaning: 'word (object)' },
                { word: '못', meaning: "can't" },
              ],
            },
            {
              exPhrase: '이제 이해했어요.',
              romanized: 'ije ihaehaesseoyo.',
              translation: 'Now I understand.',
              usedNewWords: [{ word: '이제', meaning: 'now' }],
            },
          ],
          JP: [
            {
              exPhrase: '分かりましたか？',
              romanized: 'Wakarimashita ka?',
              translation: 'Did you understand?',
              usedNewWords: [],
            },
            {
              exPhrase: 'この言葉が分かりません。',
              romanized: 'Kono kotoba ga wakarimasen.',
              translation: "I don't understand this word.",
              usedNewWords: [
                { word: 'この', meaning: 'this' },
                { word: '言葉', meaning: 'word' },
              ],
            },
            {
              exPhrase: '今、分かりました。',
              romanized: 'Ima, wakarimashita.',
              translation: 'Now I understand.',
              usedNewWords: [{ word: '今', meaning: 'now' }],
            },
          ],
          ES: [
            {
              exPhrase: '¿Has entendido?',
              translation: 'Did you understand?',
              usedNewWords: [],
            },
            {
              exPhrase: 'No entiendo esta palabra.',
              translation: "I don't understand this word.",
              usedNewWords: [{ word: 'palabra', meaning: 'word' }],
            },
            {
              exPhrase: 'Ahora lo entiendo.',
              translation: 'Now I understand.',
              usedNewWords: [{ word: 'ahora', meaning: 'now' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'cm-teach',
      word: 'Teach',
      head: 'Teach',
      tail: {
        translation: {
          DE: 'unterrichten',
          CN: '教',
          IT: 'insegnare',
          KR: '가르치다',
          JP: '教える',
          ES: 'enseñar',
        },
        pronunciation: { CN: 'jiāo', KR: 'gareuchida', JP: 'oshieru' },
        examples: {
          DE: [
            {
              exPhrase: 'Sie unterrichtet Englisch an einer Schule.',
              translation: 'She teaches English at a school.',
              usedNewWords: [
                { word: 'Englisch', meaning: 'English' },
                { word: 'Schule', meaning: 'school' },
              ],
            },
            {
              exPhrase: 'Wer unterrichtet diese Klasse?',
              translation: 'Who teaches this class?',
              usedNewWords: [
                { word: 'Wer', meaning: 'who' },
                { word: 'Klasse', meaning: 'class' },
              ],
            },
            {
              exPhrase: 'Am Wochenende unterrichte ich Klavier.',
              translation: 'I teach piano on weekends.',
              usedNewWords: [{ word: 'Klavier', meaning: 'piano' }],
            },
          ],
          CN: [
            {
              exPhrase: '她在学校教英语。',
              romanized: 'Tā zài xuéxiào jiāo Yīngyǔ.',
              translation: 'She teaches English at a school.',
              usedNewWords: [
                { word: '学校', meaning: 'school' },
                { word: '英语', meaning: 'English' },
              ],
            },
            {
              exPhrase: '谁教这个班？',
              romanized: 'Shéi jiāo zhège bān?',
              translation: 'Who teaches this class?',
              usedNewWords: [
                { word: '谁', meaning: 'who' },
                { word: '班', meaning: 'class' },
              ],
            },
            {
              exPhrase: '我周末教钢琴。',
              romanized: 'Wǒ zhōumò jiāo gāngqín.',
              translation: 'I teach piano on weekends.',
              usedNewWords: [{ word: '钢琴', meaning: 'piano' }],
            },
          ],
          IT: [
            {
              exPhrase: 'Lei insegna inglese in una scuola.',
              translation: 'She teaches English at a school.',
              usedNewWords: [
                { word: 'inglese', meaning: 'English' },
                { word: 'scuola', meaning: 'school' },
              ],
            },
            {
              exPhrase: 'Chi insegna in questa classe?',
              translation: 'Who teaches this class?',
              usedNewWords: [
                { word: 'Chi', meaning: 'who' },
                { word: 'classe', meaning: 'class' },
              ],
            },
            {
              exPhrase: 'Nel fine settimana insegno pianoforte.',
              translation: 'I teach piano on weekends.',
              usedNewWords: [{ word: 'pianoforte', meaning: 'piano' }],
            },
          ],
          KR: [
            {
              exPhrase: '지은 씨는 학교에서 영어를 가르쳐요.',
              romanized: 'jieun ssineun hakgyoeseo yeongeoreul gareuchyeoyo.',
              translation: 'Jieun teaches English at a school.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '학교에서', meaning: 'at school' },
                { word: '영어를', meaning: 'English (object)' },
              ],
            },
            {
              exPhrase: '누가 이 반을 가르쳐요?',
              romanized: 'nuga i baneul gareuchyeoyo?',
              translation: 'Who teaches this class?',
              usedNewWords: [
                { word: '누가', meaning: 'who' },
                { word: '반을', meaning: 'class (object)' },
              ],
            },
            {
              exPhrase: '저는 주말에 피아노를 가르쳐요.',
              romanized: 'jeoneun jumare pianoreul gareuchyeoyo.',
              translation: 'I teach piano on weekends.',
              usedNewWords: [{ word: '피아노를', meaning: 'piano (object)' }],
            },
          ],
          JP: [
            {
              exPhrase: '由美さんは学校で英語を教えています。',
              romanized: 'Yumi-san wa gakkou de eigo wo oshieteimasu.',
              translation: 'Yumi teaches English at a school.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '学校', meaning: 'school' },
                { word: '英語', meaning: 'English' },
              ],
            },
            {
              exPhrase: '誰がこのクラスを教えていますか？',
              romanized: 'Dare ga kono kurasu wo oshieteimasu ka?',
              translation: 'Who teaches this class?',
              usedNewWords: [
                { word: '誰', meaning: 'who' },
                { word: 'クラス', meaning: 'class' },
              ],
            },
            {
              exPhrase: '週末にピアノを教えています。',
              romanized: 'Shuumatsu ni piano wo oshieteimasu.',
              translation: 'I teach piano on weekends.',
              usedNewWords: [{ word: 'ピアノ', meaning: 'piano' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Ella enseña inglés en un colegio.',
              translation: 'She teaches English at a school.',
              usedNewWords: [
                { word: 'inglés', meaning: 'English' },
                { word: 'colegio', meaning: 'school' },
              ],
            },
            {
              exPhrase: '¿Quién enseña en esta clase?',
              translation: 'Who teaches this class?',
              usedNewWords: [
                { word: 'quién', meaning: 'who' },
                { word: 'clase', meaning: 'class' },
              ],
            },
            {
              exPhrase: 'Los fines de semana enseño piano.',
              translation: 'I teach piano on weekends.',
              usedNewWords: [{ word: 'fines de semana', meaning: 'weekends' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'cm-learn',
      word: 'Learn',
      head: 'Learn',
      tail: {
        translation: {
          DE: 'lernen',
          CN: '学',
          IT: 'imparare',
          KR: '배우다',
          JP: '習う',
          ES: 'aprender',
        },
        pronunciation: { CN: 'xué', KR: 'baeuda', JP: 'narau' },
        examples: {
          DE: [
            {
              exPhrase: 'Ich lerne eine neue Sprache.',
              translation: "I'm learning a new language.",
              usedNewWords: [
                { word: 'neue', meaning: 'new' },
                { word: 'Sprache', meaning: 'language' },
              ],
            },
            {
              exPhrase: 'Wo hast du kochen gelernt?',
              translation: 'Where did you learn to cook?',
              usedNewWords: [{ word: 'Wo', meaning: 'where' }],
            },
            {
              exPhrase: 'Kinder lernen schnell.',
              translation: 'Children learn quickly.',
              usedNewWords: [
                { word: 'Kinder', meaning: 'children' },
                { word: 'schnell', meaning: 'quickly' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '我在学一门新语言。',
              romanized: 'Wǒ zài xué yī mén xīn yǔyán.',
              translation: "I'm learning a new language.",
              usedNewWords: [
                { word: '门', meaning: '(measure word for subjects)' },
                { word: '新', meaning: 'new' },
                { word: '语言', meaning: 'language' },
              ],
            },
            {
              exPhrase: '你在哪儿学的做饭？',
              romanized: 'Nǐ zài nǎr xué de zuòfàn?',
              translation: 'Where did you learn to cook?',
              usedNewWords: [{ word: '哪儿', meaning: 'where' }],
            },
            {
              exPhrase: '孩子们学得很快。',
              romanized: 'Háizimen xué de hěn kuài.',
              translation: 'Children learn quickly.',
              usedNewWords: [
                { word: '孩子们', meaning: 'children' },
                { word: '快', meaning: 'fast' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Sto imparando una nuova lingua.',
              translation: "I'm learning a new language.",
              usedNewWords: [
                { word: 'nuova', meaning: 'new' },
                { word: 'lingua', meaning: 'language' },
              ],
            },
            {
              exPhrase: 'Dove hai imparato a cucinare?',
              translation: 'Where did you learn to cook?',
              usedNewWords: [{ word: 'Dove', meaning: 'where' }],
            },
            {
              exPhrase: 'I bambini imparano in fretta.',
              translation: 'Children learn quickly.',
              usedNewWords: [
                { word: 'bambini', meaning: 'children' },
                { word: 'in fretta', meaning: 'quickly' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '저는 새로운 언어를 배우고 있어요.',
              romanized: 'jeoneun saeroun eoneoreul baeugo isseoyo.',
              translation: "I'm learning a new language.",
              usedNewWords: [
                { word: '새로운', meaning: 'new' },
                { word: '언어를', meaning: 'language (object)' },
              ],
            },
            {
              exPhrase: '요리는 어디서 배웠어요?',
              romanized: 'yorineun eodiseo baewosseoyo?',
              translation: 'Where did you learn to cook?',
              usedNewWords: [{ word: '어디서', meaning: 'where' }],
            },
            {
              exPhrase: '아이들은 빨리 배워요.',
              romanized: 'aideureun ppalli baewoyo.',
              translation: 'Children learn quickly.',
              usedNewWords: [
                { word: '아이들', meaning: 'children' },
                { word: '빨리', meaning: 'quickly' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '新しい言語を習っています。',
              romanized: 'Atarashii gengo wo naratteimasu.',
              translation: "I'm learning a new language.",
              usedNewWords: [
                { word: '新しい', meaning: 'new' },
                { word: '言語', meaning: 'language' },
              ],
            },
            {
              exPhrase: 'どこで料理を習いましたか？',
              romanized: 'Doko de ryouri wo naraimashita ka?',
              translation: 'Where did you learn to cook?',
              usedNewWords: [{ word: 'どこ', meaning: 'where' }],
            },
            {
              exPhrase: '子供は習うのが早いです。',
              romanized: 'Kodomo wa narau no ga hayai desu.',
              translation: 'Children learn quickly.',
              usedNewWords: [
                { word: '子供', meaning: 'child(ren)' },
                { word: '早い', meaning: 'quick' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'Estoy aprendiendo un idioma nuevo.',
              translation: "I'm learning a new language.",
              usedNewWords: [
                { word: 'idioma', meaning: 'language' },
                { word: 'nuevo', meaning: 'new' },
              ],
            },
            {
              exPhrase: '¿Dónde aprendiste a cocinar?',
              translation: 'Where did you learn to cook?',
              usedNewWords: [
                { word: 'dónde', meaning: 'where' },
                { word: 'cocinar', meaning: 'to cook' },
              ],
            },
            {
              exPhrase: 'Los niños aprenden rápido.',
              translation: 'Children learn quickly.',
              usedNewWords: [
                { word: 'niños', meaning: 'children' },
                { word: 'rápido', meaning: 'quickly' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'cm-help',
      word: 'Help',
      head: 'Help',
      tail: {
        translation: {
          DE: 'helfen',
          CN: '帮助',
          IT: 'aiutare',
          KR: '돕다',
          JP: '手伝う',
          ES: 'ayudar',
        },
        pronunciation: { CN: 'bāngzhù', KR: 'dopda', JP: 'tetsudau' },
        examples: {
          DE: [
            {
              exPhrase: 'Kannst du mir helfen?',
              translation: 'Can you help me?',
              usedNewWords: [{ word: 'mir', meaning: 'me' }],
            },
            {
              exPhrase: 'Ich helfe meiner Mutter in der Küche.',
              translation: 'I help my mother in the kitchen.',
              usedNewWords: [
                { word: 'Mutter', meaning: 'mother' },
                { word: 'Küche', meaning: 'kitchen' },
              ],
            },
            {
              exPhrase: 'Danke, dass du mir geholfen hast.',
              translation: 'Thank you for helping me.',
              usedNewWords: [{ word: 'Danke', meaning: 'thank you' }],
            },
          ],
          CN: [
            {
              exPhrase: '你能帮我吗？',
              romanized: 'Nǐ néng bāng wǒ ma?',
              translation: 'Can you help me?',
              usedNewWords: [{ word: '帮', meaning: 'help (spoken)' }],
            },
            {
              exPhrase: '我在厨房帮妈妈。',
              romanized: 'Wǒ zài chúfáng bāng māma.',
              translation: 'I help my mother in the kitchen.',
              usedNewWords: [
                { word: '厨房', meaning: 'kitchen' },
                { word: '妈妈', meaning: 'mom' },
              ],
            },
            {
              exPhrase: '谢谢你帮助我。',
              romanized: 'Xièxie nǐ bāngzhù wǒ.',
              translation: 'Thank you for helping me.',
              usedNewWords: [{ word: '谢谢', meaning: 'thank you' }],
            },
          ],
          IT: [
            {
              exPhrase: 'Mi puoi aiutare?',
              translation: 'Can you help me?',
              usedNewWords: [],
            },
            {
              exPhrase: 'Aiuto mia madre in cucina.',
              translation: 'I help my mother in the kitchen.',
              usedNewWords: [
                { word: 'madre', meaning: 'mother' },
                { word: 'cucina', meaning: 'kitchen' },
              ],
            },
            {
              exPhrase: 'Grazie per avermi aiutato.',
              translation: 'Thank you for helping me.',
              usedNewWords: [{ word: 'Grazie', meaning: 'thank you' }],
            },
          ],
          KR: [
            {
              exPhrase: '저 좀 도와줄 수 있어요?',
              romanized: 'jeo jom dowajul su isseoyo?',
              translation: 'Can you help me?',
              usedNewWords: [
                { word: '도와주다', meaning: 'help (someone)' },
                { word: '-ㄹ 수 있어요', meaning: 'can' },
              ],
            },
            {
              exPhrase: '저는 부엌에서 엄마를 도와요.',
              romanized: 'jeoneun bueogeseo eommareul dowayo.',
              translation: 'I help my mother in the kitchen.',
              usedNewWords: [
                { word: '부엌에서', meaning: 'in the kitchen' },
                { word: '엄마', meaning: 'mom' },
              ],
            },
            {
              exPhrase: '도와줘서 고마워요.',
              romanized: 'dowajwoseo gomawoyo.',
              translation: 'Thank you for helping me.',
              usedNewWords: [{ word: '고마워요', meaning: 'thank you' }],
            },
          ],
          JP: [
            {
              exPhrase: '手伝ってもらえますか？',
              romanized: 'Tetsudatte moraemasu ka?',
              translation: 'Can you help me?',
              usedNewWords: [],
            },
            {
              exPhrase: '台所で母を手伝います。',
              romanized: 'Daidokoro de haha wo tetsudaimasu.',
              translation: 'I help my mother in the kitchen.',
              usedNewWords: [
                { word: '台所', meaning: 'kitchen' },
                { word: '母', meaning: 'my mother' },
              ],
            },
            {
              exPhrase: '手伝ってくれてありがとう。',
              romanized: 'Tetsudatte kurete arigatou.',
              translation: 'Thank you for helping me.',
              usedNewWords: [{ word: 'ありがとう', meaning: 'thank you' }],
            },
          ],
          ES: [
            {
              exPhrase: '¿Me puedes ayudar?',
              translation: 'Can you help me?',
              usedNewWords: [{ word: 'puedes', meaning: 'can you' }],
            },
            {
              exPhrase: 'Ayudo a mi madre en la cocina.',
              translation: 'I help my mother in the kitchen.',
              usedNewWords: [
                { word: 'madre', meaning: 'mother' },
                { word: 'cocina', meaning: 'kitchen' },
              ],
            },
            {
              exPhrase: 'Gracias por ayudarme.',
              translation: 'Thank you for helping me.',
              usedNewWords: [{ word: 'gracias por', meaning: 'thank you for' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
  ],
}
