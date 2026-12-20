import type { FlashcardsType } from '@/assets/Flashcards/Flashcards.type'

export const humanAction: FlashcardsType<'verb'> = {
  id: 'humanaction',
  kind: 'verb',
  cards: [
    {
      id: 'ha-go',
      word: 'Go',
      head: 'Go',
      tail: {
        translation: {
          DE: 'gehen',
          CN: '去',
          IT: 'andare',
          KR: '가다',
          JP: '行く',
          ES: 'ir',
        },
        pronunciation: { CN: 'qù', KR: 'gada', JP: 'iku' },
        examples: {
          DE: [
            {
              exPhrase: 'Ich gehe jeden Tag zur Schule.',
              translation: 'I go to school every day.',
              usedNewWords: [
                { word: 'Ich', meaning: 'I' },
                { word: 'jeden', meaning: 'every' },
                { word: 'Tag', meaning: 'day' },
                { word: 'zur', meaning: 'to the' },
                { word: 'Schule', meaning: 'school' },
              ],
            },
            {
              exPhrase: 'Sie geht am Morgen zur Arbeit.',
              translation: 'She goes to work in the morning.',
              usedNewWords: [
                { word: 'Sie', meaning: 'she' },
                { word: 'am', meaning: 'in the / at' },
                { word: 'Morgen', meaning: 'morning' },
                { word: 'Arbeit', meaning: 'work' },
              ],
            },
            {
              exPhrase: 'Lass uns jetzt nach Hause gehen.',
              translation: "Let's go home now.",
              usedNewWords: [
                { word: 'lass uns', meaning: "let's" },
                { word: 'jetzt', meaning: 'now' },
                { word: 'nach Hause', meaning: 'home (direction)' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '我每天去学校。',
              romanized: 'Wǒ měitiān qù xuéxiào.',
              translation: 'I go to school every day.',
              usedNewWords: [
                { word: '我', meaning: 'I' },
                { word: '每天', meaning: 'every day' },
                { word: '学校', meaning: 'school' },
              ],
            },
            {
              exPhrase: '她早上去上班。',
              romanized: 'Tā zǎoshang qù shàngbān.',
              translation: 'She goes to work in the morning.',
              usedNewWords: [
                { word: '她', meaning: 'she' },
                { word: '早上', meaning: 'morning' },
                { word: '上班', meaning: 'go to work' },
              ],
            },
            {
              exPhrase: '我们现在去公园吧。',
              romanized: 'Wǒmen xiànzài qù gōngyuán ba.',
              translation: "Let's go to the park now.",
              usedNewWords: [
                { word: '我们', meaning: 'we' },
                { word: '现在', meaning: 'now' },
                { word: '公园', meaning: 'park' },
                { word: '吧', meaning: '(suggestion particle)' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Vado a scuola ogni giorno.',
              translation: 'I go to school every day.',
              usedNewWords: [
                { word: 'a', meaning: 'to' },
                { word: 'scuola', meaning: 'school' },
                { word: 'ogni', meaning: 'every' },
                { word: 'giorno', meaning: 'day' },
              ],
            },
            {
              exPhrase: 'Lei va al lavoro la mattina.',
              translation: 'She goes to work in the morning.',
              usedNewWords: [
                { word: 'Lei', meaning: 'she' },
                { word: 'al', meaning: 'to the' },
                { word: 'lavoro', meaning: 'work' },
                { word: 'la', meaning: 'the (feminine)' },
                { word: 'mattina', meaning: 'morning' },
              ],
            },
            {
              exPhrase: 'Andiamo a casa adesso.',
              translation: "Let's go home now.",
              usedNewWords: [
                { word: 'casa', meaning: 'home' },
                { word: 'adesso', meaning: 'now' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '저는 매일 학교에 가요.',
              romanized: 'jeoneun maeil hakgyoe gayo.',
              translation: 'I go to school every day.',
              usedNewWords: [
                { word: '저는', meaning: 'I' },
                { word: '매일', meaning: 'every day' },
                { word: '학교에', meaning: 'to school' },
              ],
            },
            {
              exPhrase: '지은 씨는 아침에 회사에 가요.',
              romanized: 'jieun ssineun achime hoesae gayo.',
              translation: 'Jieun goes to work in the morning.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '아침에', meaning: 'in the morning' },
                { word: '회사에', meaning: 'to work / company' },
              ],
            },
            {
              exPhrase: '이제 집에 갑시다.',
              romanized: 'ije jibe gapsida.',
              translation: "Let's go home now.",
              usedNewWords: [
                { word: '이제', meaning: 'now' },
                { word: '집에', meaning: 'home / to home' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '毎日学校に行きます。',
              romanized: 'Mainichi gakkou ni ikimasu.',
              translation: 'I go to school every day.',
              usedNewWords: [
                { word: '毎日', meaning: 'every day' },
                { word: '学校', meaning: 'school' },
                { word: 'に', meaning: 'to (particle)' },
              ],
            },
            {
              exPhrase: '由美さんは朝、会社に行きます。',
              romanized: 'Yumi-san wa asa, kaisha ni ikimasu.',
              translation: 'Yumi goes to work in the morning.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '朝', meaning: 'morning' },
                { word: '会社', meaning: 'work / company' },
              ],
            },
            {
              exPhrase: '今から公園に行きましょう。',
              romanized: 'Ima kara kouen ni ikimashou.',
              translation: "Let's go to the park now.",
              usedNewWords: [
                { word: '今から', meaning: 'from now' },
                { word: '公園', meaning: 'park' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'Voy a la escuela todos los días.',
              translation: 'I go to school every day.',
              usedNewWords: [
                { word: 'escuela', meaning: 'school' },
                { word: 'todos los días', meaning: 'every day' },
              ],
            },
            {
              exPhrase: 'Ella va al trabajo por la mañana.',
              translation: 'She goes to work in the morning.',
              usedNewWords: [
                { word: 'trabajo', meaning: 'work' },
                { word: 'por la mañana', meaning: 'in the morning' },
              ],
            },
            {
              exPhrase: 'Vamos a casa ya.',
              translation: "Let's go home now.",
              usedNewWords: [
                { word: 'casa', meaning: 'home / house' },
                { word: 'ya', meaning: 'now / already' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ha-sleep',
      word: 'Sleep',
      head: 'Sleep',
      tail: {
        translation: {
          DE: 'schlafen',
          CN: '睡觉',
          IT: 'dormire',
          KR: '자다',
          JP: '寝る',
          ES: 'dormir',
        },
        pronunciation: { CN: 'shuìjiào', KR: 'jada', JP: 'neru' },
        examples: {
          DE: [
            {
              exPhrase: 'Ich schlafe jede Nacht acht Stunden.',
              translation: 'I sleep for eight hours every night.',
              usedNewWords: [
                { word: 'Nacht', meaning: 'night' },
                { word: 'acht', meaning: 'eight' },
                { word: 'Stunden', meaning: 'hours' },
              ],
            },
            {
              exPhrase: 'Das Baby schläft jetzt.',
              translation: 'The baby is sleeping now.',
              usedNewWords: [{ word: 'Das', meaning: 'the' }],
            },
            {
              exPhrase: 'Geh heute Abend früh schlafen.',
              translation: 'Go to sleep early tonight.',
              usedNewWords: [
                { word: 'heute Abend', meaning: 'tonight' },
                { word: 'früh', meaning: 'early' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '我每晚睡八个小时。',
              romanized: 'Wǒ měi wǎn shuì bā gè xiǎoshí.',
              translation: 'I sleep for eight hours every night.',
              usedNewWords: [
                { word: '每晚', meaning: 'every night' },
                { word: '八个', meaning: 'eight' },
                { word: '小时', meaning: 'hour(s)' },
              ],
            },
            {
              exPhrase: '宝宝现在在睡觉。',
              romanized: 'Bǎobao xiànzài zài shuìjiào.',
              translation: 'The baby is sleeping now.',
              usedNewWords: [
                { word: '宝宝', meaning: 'baby' },
                { word: '在', meaning: '(marks ongoing action)' },
              ],
            },
            {
              exPhrase: '今晚早点睡觉。',
              romanized: 'Jīnwǎn zǎodiǎn shuìjiào.',
              translation: 'Go to sleep early tonight.',
              usedNewWords: [
                { word: '今晚', meaning: 'tonight' },
                { word: '早点', meaning: 'early' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Dormo otto ore ogni notte.',
              translation: 'I sleep for eight hours every night.',
              usedNewWords: [
                { word: 'otto', meaning: 'eight' },
                { word: 'ore', meaning: 'hours' },
                { word: 'notte', meaning: 'night' },
              ],
            },
            {
              exPhrase: 'Il bambino sta dormendo adesso.',
              translation: 'The baby is sleeping now.',
              usedNewWords: [
                { word: 'Il', meaning: 'the (masculine)' },
                { word: 'bambino', meaning: 'baby' },
              ],
            },
            {
              exPhrase: 'Vai a dormire presto stasera.',
              translation: 'Go to sleep early tonight.',
              usedNewWords: [
                { word: 'presto', meaning: 'early' },
                { word: 'stasera', meaning: 'tonight' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '저는 매일 밤 여덟 시간 자요.',
              romanized: 'jeoneun maeil bam yeodeol sigan jayo.',
              translation: 'I sleep for eight hours every night.',
              usedNewWords: [
                { word: '매일 밤', meaning: 'every night' },
                { word: '여덟', meaning: 'eight' },
                { word: '시간', meaning: 'hour(s)' },
              ],
            },
            {
              exPhrase: '아기가 지금 자고 있어요.',
              romanized: 'agiga jigeum jago isseoyo.',
              translation: 'The baby is sleeping now.',
              usedNewWords: [
                { word: '아기', meaning: 'baby' },
                { word: '지금', meaning: 'now' },
              ],
            },
            {
              exPhrase: '오늘 밤 일찍 자세요.',
              romanized: 'oneul bam iljjik jaseyo.',
              translation: 'Go to sleep early tonight.',
              usedNewWords: [
                { word: '오늘 밤', meaning: 'tonight' },
                { word: '일찍', meaning: 'early' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '毎晩八時間寝ます。',
              romanized: 'Maiban hachijikan nemasu.',
              translation: 'I sleep for eight hours every night.',
              usedNewWords: [
                { word: '毎晩', meaning: 'every night' },
                { word: '八時間', meaning: 'eight hours' },
              ],
            },
            {
              exPhrase: '赤ちゃんは今寝ています。',
              romanized: 'Akachan wa ima neteimasu.',
              translation: 'The baby is sleeping now.',
              usedNewWords: [
                { word: '赤ちゃん', meaning: 'baby' },
                { word: '今', meaning: 'now' },
              ],
            },
            {
              exPhrase: '今夜は早く寝てください。',
              romanized: "Kon'ya wa hayaku nete kudasai.",
              translation: 'Go to sleep early tonight.',
              usedNewWords: [
                { word: '今夜', meaning: 'tonight' },
                { word: '早く', meaning: 'early' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'Duermo ocho horas cada noche.',
              translation: 'I sleep for eight hours every night.',
              usedNewWords: [
                { word: 'ocho', meaning: 'eight' },
                { word: 'horas', meaning: 'hours' },
                { word: 'cada noche', meaning: 'every night' },
              ],
            },
            {
              exPhrase: 'El bebé está durmiendo ahora.',
              translation: 'The baby is sleeping now.',
              usedNewWords: [
                { word: 'bebé', meaning: 'baby' },
                { word: 'ahora', meaning: 'now' },
              ],
            },
            {
              exPhrase: 'Vete a dormir temprano esta noche.',
              translation: 'Go to sleep early tonight.',
              usedNewWords: [
                { word: 'temprano', meaning: 'early' },
                { word: 'esta noche', meaning: 'tonight' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ha-stay',
      word: 'Stay',
      head: 'Stay',
      tail: {
        translation: {
          DE: 'bleiben',
          CN: '待',
          IT: 'rimanere',
          KR: '있다',
          JP: 'いる',
          ES: 'quedarse',
        },
        pronunciation: {
          CN: 'dāi',
          KR: 'itda',
          JP: 'iru',
        },
        examples: {
          DE: [
            {
              exPhrase: 'Bitte bleib hier bei mir.',
              translation: 'Please stay here with me.',
              usedNewWords: [
                { word: 'Bitte', meaning: 'please' },
                { word: 'hier', meaning: 'here' },
                { word: 'bei mir', meaning: 'with me' },
              ],
            },
            {
              exPhrase: 'Wir sind den ganzen Tag zu Hause geblieben.',
              translation: 'We stayed at home all day.',
              usedNewWords: [
                { word: 'Wir', meaning: 'we' },
                { word: 'den ganzen', meaning: 'the whole / all' },
                { word: 'zu Hause', meaning: 'at home' },
              ],
            },
            {
              exPhrase: 'Sie möchte noch ein bisschen bleiben.',
              translation: 'She wants to stay a little longer.',
              usedNewWords: [
                { word: 'möchte', meaning: 'wants (to)' },
                { word: 'noch', meaning: 'still / more' },
                { word: 'ein bisschen', meaning: 'a little bit' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '请待在这里陪我。',
              romanized: 'Qǐng dāi zài zhèlǐ péi wǒ.',
              translation: 'Please stay here with me.',
              usedNewWords: [
                { word: '请', meaning: 'please' },
                { word: '这里', meaning: 'here' },
                { word: '陪', meaning: 'accompany / with' },
              ],
            },
            {
              exPhrase: '我们一整天都待在家里。',
              romanized: 'Wǒmen yì zhěngtiān dōu dāi zài jiālǐ.',
              translation: 'We stayed at home all day.',
              usedNewWords: [
                { word: '一整天', meaning: 'all day' },
                { word: '都', meaning: 'all / both (emphasis)' },
                { word: '家里', meaning: 'at home' },
              ],
            },
            {
              exPhrase: '她想再待一会儿。',
              romanized: 'Tā xiǎng zài dāi yíhuìr.',
              translation: 'She wants to stay a little longer.',
              usedNewWords: [
                { word: '想', meaning: 'want' },
                { word: '再', meaning: 'more / again' },
                { word: '一会儿', meaning: 'a little while' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Per favore, rimani qui con me.',
              translation: 'Please stay here with me.',
              usedNewWords: [
                { word: 'Per favore', meaning: 'please' },
                { word: 'qui', meaning: 'here' },
                { word: 'con', meaning: 'with' },
                { word: 'me', meaning: 'me' },
              ],
            },
            {
              exPhrase: 'Siamo rimasti a casa tutto il giorno.',
              translation: 'We stayed at home all day.',
              usedNewWords: [
                { word: 'Siamo', meaning: 'we are (auxiliary)' },
                { word: 'tutto il giorno', meaning: 'all day' },
              ],
            },
            {
              exPhrase: "Lei vuole rimanere ancora un po'.",
              translation: 'She wants to stay a little longer.',
              usedNewWords: [
                { word: 'vuole', meaning: 'wants' },
                { word: "ancora un po'", meaning: 'a little longer' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '여기 저와 함께 있어 주세요.',
              romanized: 'yeogi jeowa hamkke isseo juseyo.',
              translation: 'Please stay here with me.',
              usedNewWords: [
                { word: '여기', meaning: 'here' },
                { word: '저와', meaning: 'with me' },
                { word: '함께', meaning: 'together' },
                { word: '주세요', meaning: 'please (do this for me)' },
              ],
            },
            {
              exPhrase: '우리는 하루 종일 집에 있었어요.',
              romanized: 'urineun haru jongil jibe isseosseoyo.',
              translation: 'We stayed at home all day.',
              usedNewWords: [
                { word: '우리는', meaning: 'we' },
                { word: '하루 종일', meaning: 'all day' },
              ],
            },
            {
              exPhrase: '지은 씨는 조금 더 있고 싶어해요.',
              romanized: 'jieun ssineun jogeum deo itgo sipeohaeyo.',
              translation: 'Jieun wants to stay a little longer.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '조금 더', meaning: 'a little more' },
                { word: '싶어해요', meaning: 'wants to' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: 'ここに私と一緒にいてください。',
              romanized: 'Koko ni watashi to issho ni ite kudasai.',
              translation: 'Please stay here with me.',
              usedNewWords: [
                { word: 'ここ', meaning: 'here' },
                { word: 'と一緒に', meaning: 'together with' },
                { word: 'ください', meaning: 'please' },
              ],
            },
            {
              exPhrase: '私たちは一日中家にいました。',
              romanized: 'Watashitachi wa ichinichijuu ie ni imashita.',
              translation: 'We stayed at home all day.',
              usedNewWords: [
                { word: '私たち', meaning: 'we' },
                { word: '一日中', meaning: 'all day' },
              ],
            },
            {
              exPhrase: '由美さんはもう少しいたいと思っています。',
              romanized: 'Yumi-san wa mou sukoshi itai to omotteimasu.',
              translation: 'Yumi wants to stay a little longer.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: 'もう少し', meaning: 'a little more' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'Por favor, quédate aquí conmigo.',
              translation: 'Please stay here with me.',
              usedNewWords: [
                { word: 'aquí', meaning: 'here' },
                { word: 'conmigo', meaning: 'with me' },
              ],
            },
            {
              exPhrase: 'Nos quedamos en casa todo el día.',
              translation: 'We stayed at home all day.',
              usedNewWords: [
                { word: 'en casa', meaning: 'at home' },
                { word: 'todo el día', meaning: 'all day' },
              ],
            },
            {
              exPhrase: 'Ella quiere quedarse un poco más.',
              translation: 'She wants to stay a little longer.',
              usedNewWords: [
                { word: 'querer', meaning: 'to want' },
                { word: 'un poco más', meaning: 'a little longer' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ha-talk',
      word: 'Talk',
      head: 'Talk',
      tail: {
        translation: {
          DE: 'sprechen',
          CN: '聊天',
          IT: 'parlare',
          KR: '이야기하다',
          JP: '話す',
          ES: 'hablar',
        },
        pronunciation: {
          CN: 'liáotiān',
          KR: 'iyagihada',
          JP: 'hanasu',
        },
        examples: {
          DE: [
            {
              exPhrase: 'Können wir kurz sprechen?',
              translation: 'Can we talk for a minute?',
              usedNewWords: [
                { word: 'Können', meaning: 'can' },
                { word: 'kurz', meaning: 'briefly' },
              ],
            },
            {
              exPhrase: 'Er spricht jeden Tag mit seinem Freund.',
              translation: 'He talks to his friend every day.',
              usedNewWords: [
                { word: 'Er', meaning: 'he' },
                { word: 'mit', meaning: 'with' },
                { word: 'seinem', meaning: 'his' },
                { word: 'Freund', meaning: 'friend' },
              ],
            },
            {
              exPhrase: 'Lass uns über den Plan sprechen.',
              translation: "Let's talk about the plan.",
              usedNewWords: [
                { word: 'über', meaning: 'about' },
                { word: 'den', meaning: 'the (masculine, this case)' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '我们可以聊一下吗？',
              romanized: 'Wǒmen kěyǐ liáo yīxià ma?',
              translation: 'Can we talk for a minute?',
              usedNewWords: [
                { word: '可以', meaning: 'can' },
                { word: '一下', meaning: 'for a bit / a moment' },
                { word: '吗', meaning: '(question particle)' },
              ],
            },
            {
              exPhrase: '他每天和朋友聊天。',
              romanized: 'Tā měitiān hé péngyǒu liáotiān.',
              translation: 'He talks to his friend every day.',
              usedNewWords: [
                { word: '他', meaning: 'he' },
                { word: '和', meaning: 'with' },
                { word: '朋友', meaning: 'friend' },
              ],
            },
            {
              exPhrase: '我们聊聊这个计划吧。',
              romanized: 'Wǒmen liáoliao zhège jìhuà ba.',
              translation: "Let's talk about the plan.",
              usedNewWords: [
                { word: '这个', meaning: 'this' },
                { word: '计划', meaning: 'plan' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Possiamo parlare un minuto?',
              translation: 'Can we talk for a minute?',
              usedNewWords: [
                { word: 'Possiamo', meaning: 'can we' },
                { word: 'un minuto', meaning: 'a minute' },
              ],
            },
            {
              exPhrase: 'Lui parla con il suo amico ogni giorno.',
              translation: 'He talks to his friend every day.',
              usedNewWords: [
                { word: 'Lui', meaning: 'he' },
                { word: 'il suo', meaning: 'his' },
                { word: 'amico', meaning: 'friend' },
              ],
            },
            {
              exPhrase: 'Parliamo del piano.',
              translation: "Let's talk about the plan.",
              usedNewWords: [
                { word: 'del', meaning: 'about the' },
                { word: 'piano', meaning: 'plan' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '우리 잠깐 이야기할 수 있어요?',
              romanized: 'uri jamkkan iyagihal su isseoyo?',
              translation: 'Can we talk for a minute?',
              usedNewWords: [
                { word: '우리', meaning: 'we' },
                { word: '잠깐', meaning: 'for a moment' },
                { word: '할 수 있어요', meaning: 'can (do)' },
              ],
            },
            {
              exPhrase: '민수 씨는 매일 친구와 이야기해요.',
              romanized: 'minsu ssineun maeil chinguwa iyagihaeyo.',
              translation: 'Minsu talks to his friend every day.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '친구와', meaning: 'with (his) friend' },
              ],
            },
            {
              exPhrase: '계획에 대해 이야기해요.',
              romanized: 'gyehoege daehae iyagihaeyo.',
              translation: "Let's talk about the plan.",
              usedNewWords: [
                { word: '계획', meaning: 'plan' },
                { word: '에 대해', meaning: 'about' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '少し話せますか？',
              romanized: 'Sukoshi hanasemasu ka?',
              translation: 'Can we talk for a minute?',
              usedNewWords: [
                { word: '少し', meaning: 'a little' },
                { word: 'か', meaning: '(question particle)' },
              ],
            },
            {
              exPhrase: '健太さんは毎日友達と話します。',
              romanized: 'Kenta-san wa mainichi tomodachi to hanashimasu.',
              translation: 'Kenta talks to his friend every day.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '友達', meaning: 'friend' },
                { word: 'と', meaning: 'with (particle)' },
              ],
            },
            {
              exPhrase: '計画について話しましょう。',
              romanized: 'Keikaku ni tsuite hanashimashou.',
              translation: "Let's talk about the plan.",
              usedNewWords: [
                { word: '計画', meaning: 'plan' },
                { word: 'について', meaning: 'about' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: '¿Podemos hablar un minuto?',
              translation: 'Can we talk for a minute?',
              usedNewWords: [
                { word: 'podemos', meaning: 'can we' },
                { word: 'minuto', meaning: 'minute' },
              ],
            },
            {
              exPhrase: 'Él habla con su amigo todos los días.',
              translation: 'He talks to his friend every day.',
              usedNewWords: [{ word: 'amigo', meaning: 'friend' }],
            },
            {
              exPhrase: 'Hablemos del plan.',
              translation: "Let's talk about the plan.",
              usedNewWords: [{ word: 'plan', meaning: 'plan' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ha-say',
      word: 'Say',
      head: 'Say',
      tail: {
        translation: {
          DE: 'sagen',
          CN: '说',
          IT: 'dire',
          KR: '말하다',
          JP: '言う',
          ES: 'decir',
        },
        pronunciation: { CN: 'shuō', KR: 'malhada', JP: 'iu' },
        examples: {
          DE: [
            {
              exPhrase: 'Was hast du gesagt?',
              translation: 'What did you say?',
              usedNewWords: [
                { word: 'Was', meaning: 'what' },
                { word: 'hast du', meaning: 'have you / did you' },
              ],
            },
            {
              exPhrase: 'Sie hat gesagt, dass sie müde ist.',
              translation: 'She said she was tired.',
              usedNewWords: [
                { word: 'dass', meaning: 'that' },
                { word: 'müde', meaning: 'tired' },
              ],
            },
            {
              exPhrase: 'Ich habe etwas zu sagen.',
              translation: 'I have something to say.',
              usedNewWords: [
                { word: 'habe', meaning: 'have' },
                { word: 'etwas', meaning: 'something' },
                { word: 'zu', meaning: 'to' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '你刚才说什么？',
              romanized: 'Nǐ gāngcái shuō shénme?',
              translation: 'What did you say?',
              usedNewWords: [
                { word: '你', meaning: 'you' },
                { word: '刚才', meaning: 'just now' },
                { word: '什么', meaning: 'what' },
              ],
            },
            {
              exPhrase: '她说她很累。',
              romanized: 'Tā shuō tā hěn lèi.',
              translation: 'She said she was tired.',
              usedNewWords: [
                { word: '她', meaning: 'she' },
                { word: '累', meaning: 'tired' },
              ],
            },
            {
              exPhrase: '我有些话想说。',
              romanized: 'Wǒ yǒuxiē huà xiǎng shuō.',
              translation: 'I have something to say.',
              usedNewWords: [
                { word: '有些', meaning: 'some' },
                { word: '话', meaning: 'words / things to say' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Cosa hai detto?',
              translation: 'What did you say?',
              usedNewWords: [
                { word: 'Cosa', meaning: 'what' },
                { word: 'hai', meaning: 'have you (auxiliary)' },
              ],
            },
            {
              exPhrase: 'Ha detto che era stanca.',
              translation: 'She said she was tired.',
              usedNewWords: [
                { word: 'Ha', meaning: 'has (auxiliary)' },
                { word: 'che', meaning: 'that' },
                { word: 'stanca', meaning: 'tired (fem.)' },
              ],
            },
            {
              exPhrase: 'Ho qualcosa da dire.',
              translation: 'I have something to say.',
              usedNewWords: [
                { word: 'Ho', meaning: 'I have' },
                { word: 'qualcosa', meaning: 'something' },
                { word: 'da', meaning: 'to' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '뭐라고 말했어요?',
              romanized: 'mworago malhaesseoyo?',
              translation: 'What did you say?',
              usedNewWords: [{ word: '뭐라고', meaning: 'what' }],
            },
            {
              exPhrase: '지은 씨는 피곤하다고 말했어요.',
              romanized: 'jieun ssineun pigonhadago malhaesseoyo.',
              translation: 'Jieun said she was tired.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '피곤하다', meaning: 'to be tired' },
                { word: '-다고', meaning: 'that (quoting)' },
              ],
            },
            {
              exPhrase: '저는 할 말이 있어요.',
              romanized: 'jeoneun hal mari isseoyo.',
              translation: 'I have something to say.',
              usedNewWords: [
                { word: '할 말', meaning: 'something to say' },
                { word: '있어요', meaning: 'have / there is' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '何と言いましたか？',
              romanized: 'Nani to iimashita ka?',
              translation: 'What did you say?',
              usedNewWords: [{ word: '何', meaning: 'what' }],
            },
            {
              exPhrase: '由美さんは疲れたと言いました。',
              romanized: 'Yumi-san wa tsukareta to iimashita.',
              translation: 'Yumi said she was tired.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '疲れた', meaning: 'tired' },
                { word: 'と', meaning: 'that (quoting)' },
              ],
            },
            {
              exPhrase: '言いたいことがあります。',
              romanized: 'Iitai koto ga arimasu.',
              translation: 'I have something to say.',
              usedNewWords: [
                { word: 'こと', meaning: 'thing' },
                { word: 'が', meaning: '(subject marker)' },
                { word: 'あります', meaning: 'there is / have' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: '¿Qué has dicho?',
              translation: 'What did you say?',
              usedNewWords: [{ word: 'qué', meaning: 'what' }],
            },
            {
              exPhrase: 'Dijo que estaba cansada.',
              translation: 'She said she was tired.',
              usedNewWords: [{ word: 'cansada', meaning: 'tired' }],
            },
            {
              exPhrase: 'Tengo algo que decir.',
              translation: 'I have something to say.',
              usedNewWords: [{ word: 'algo', meaning: 'something' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ha-think',
      word: 'Think',
      head: 'Think',
      tail: {
        translation: {
          DE: 'denken',
          CN: '觉得 / 想',
          IT: 'pensare',
          KR: '생각하다',
          JP: '思う / 考える',
          ES: 'pensar',
        },
        pronunciation: {
          CN: 'juéde / xiǎng',
          KR: 'saenggakhada',
          JP: 'omou / kangaeru',
        },
        examples: {
          DE: [
            {
              exPhrase: 'Ich denke, das ist eine gute Idee.',
              translation: 'I think this is a good idea.',
              usedNewWords: [
                { word: 'ist', meaning: 'is' },
                { word: 'eine', meaning: 'a' },
                { word: 'gute', meaning: 'good' },
              ],
            },
            {
              exPhrase: 'Was denkst du?',
              translation: 'What do you think?',
              usedNewWords: [],
            },
            {
              exPhrase: 'Er denkt über die Frage nach.',
              translation: 'He is thinking about the question.',
              usedNewWords: [
                { word: 'die', meaning: 'the (feminine)' },
                { word: 'Frage', meaning: 'question' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '我觉得这是个好主意。',
              romanized: 'Wǒ juéde zhè shì gè hǎo zhǔyì.',
              translation: 'I think this is a good idea.',
              usedNewWords: [
                { word: '这', meaning: 'this' },
                { word: '是', meaning: 'is' },
                { word: '个', meaning: '(measure word) a/one' },
                { word: '好', meaning: 'good' },
                { word: '主意', meaning: 'idea' },
              ],
            },
            {
              exPhrase: '你觉得怎么样？',
              romanized: 'Nǐ juéde zěnmeyàng?',
              translation: 'What do you think?',
              usedNewWords: [{ word: '怎么样', meaning: 'how / what about' }],
            },
            {
              exPhrase: '他在想这个问题。',
              romanized: 'Tā zài xiǎng zhège wèntí.',
              translation: 'He is thinking about the question.',
              usedNewWords: [{ word: '问题', meaning: 'question' }],
            },
          ],
          IT: [
            {
              exPhrase: 'Penso che questa sia una buona idea.',
              translation: 'I think this is a good idea.',
              usedNewWords: [
                { word: 'che', meaning: 'that' },
                { word: 'questa', meaning: 'this (feminine)' },
                { word: 'sia', meaning: 'is (subjunctive)' },
                { word: 'una', meaning: 'a (feminine)' },
                { word: 'buona', meaning: 'good' },
              ],
            },
            {
              exPhrase: 'Cosa pensi?',
              translation: 'What do you think?',
              usedNewWords: [],
            },
            {
              exPhrase: 'Lui sta pensando alla domanda.',
              translation: 'He is thinking about the question.',
              usedNewWords: [
                { word: 'alla', meaning: 'to the (feminine)' },
                { word: 'domanda', meaning: 'question' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '저는 이게 좋은 생각이라고 생각해요.',
              romanized: 'jeoneun ige joeun saenggagirago saenggakhaeyo.',
              translation: 'I think this is a good idea.',
              usedNewWords: [
                { word: '이게', meaning: 'this' },
                { word: '좋은', meaning: 'good' },
              ],
            },
            {
              exPhrase: '어떻게 생각해요?',
              romanized: 'eotteoke saenggakhaeyo?',
              translation: 'What do you think?',
              usedNewWords: [{ word: '어떻게', meaning: 'how' }],
            },
            {
              exPhrase: '민수 씨는 질문에 대해 생각하고 있어요.',
              romanized: 'minsu ssineun jilmune daehae saenggakhago isseoyo.',
              translation: 'Minsu is thinking about the question.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '질문', meaning: 'question' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: 'これが良い考えだと思います。',
              romanized: 'Kore ga yoi kangae da to omoimasu.',
              translation: 'I think this is a good idea.',
              usedNewWords: [
                { word: 'これ', meaning: 'this' },
                { word: '良い', meaning: 'good' },
                { word: '考え', meaning: 'idea / thought' },
                { word: 'だと', meaning: 'that (it is)' },
              ],
            },
            {
              exPhrase: 'どう思いますか？',
              romanized: 'Dou omoimasu ka?',
              translation: 'What do you think?',
              usedNewWords: [{ word: 'どう', meaning: 'how' }],
            },
            {
              exPhrase: '健太さんはその質問について考えています。',
              romanized: 'Kenta-san wa sono shitsumon ni tsuite kangaeteimasu.',
              translation: 'Kenta is thinking about the question.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: 'その', meaning: 'that / the' },
                { word: '質問', meaning: 'question' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'Pienso que es una buena idea.',
              translation: 'I think this is a good idea.',
              usedNewWords: [{ word: 'buena idea', meaning: 'good idea' }],
            },
            {
              exPhrase: '¿Qué piensas?',
              translation: 'What do you think?',
              usedNewWords: [{ word: 'qué', meaning: 'what' }],
            },
            {
              exPhrase: 'Él está pensando en la pregunta.',
              translation: 'He is thinking about the question.',
              usedNewWords: [{ word: 'pregunta', meaning: 'question' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ha-leave',
      word: 'Leave',
      head: 'Leave',
      tail: {
        translation: {
          DE: 'verlassen',
          CN: '离开',
          IT: 'lasciare',
          KR: '떠나다',
          JP: '出る',
          ES: 'irse',
        },
        pronunciation: {
          CN: 'líkāi',
          KR: 'tteonada',
          JP: 'deru',
        },
        examples: {
          DE: [
            {
              exPhrase: 'Sie hat heute Morgen früh das Haus verlassen.',
              translation: 'She left home early this morning.',
              usedNewWords: [{ word: 'Haus', meaning: 'house' }],
            },
            {
              exPhrase: 'Verlass mich nicht.',
              translation: 'Don\u2019t leave me.',
              usedNewWords: [
                { word: 'mich', meaning: 'me' },
                { word: 'nicht', meaning: 'not' },
              ],
            },
            {
              exPhrase: 'Ich muss das Meeting jetzt verlassen.',
              translation: 'I have to leave the meeting now.',
              usedNewWords: [{ word: 'muss', meaning: 'must / have to' }],
            },
          ],
          CN: [
            {
              exPhrase: '她今天早上很早就离开家了。',
              romanized: 'Tā jīntiān zǎoshang hěn zǎo jiù líkāi jiā le.',
              translation: 'She left home early this morning.',
              usedNewWords: [
                { word: '今天', meaning: 'today' },
                { word: '很', meaning: 'very' },
                { word: '早', meaning: 'early' },
                { word: '就', meaning: 'already / then' },
                { word: '家', meaning: 'home' },
                { word: '了', meaning: '(marks completed action)' },
              ],
            },
            {
              exPhrase: '别离开我。',
              romanized: 'Bié líkāi wǒ.',
              translation: 'Don\u2019t leave me.',
              usedNewWords: [{ word: '别', meaning: "don't" }],
            },
            {
              exPhrase: '我现在得离开会议了。',
              romanized: 'Wǒ xiànzài děi líkāi huìyì le.',
              translation: 'I have to leave the meeting now.',
              usedNewWords: [
                { word: '得', meaning: 'have to' },
                { word: '会议', meaning: 'meeting' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: "Ha lasciato l'ufficio presto oggi.",
              translation: 'She left the office early today.',
              usedNewWords: [
                { word: 'ufficio', meaning: 'office' },
                { word: 'presto', meaning: 'early' },
                { word: 'oggi', meaning: 'today' },
              ],
            },
            {
              exPhrase: 'Non lasciarmi.',
              translation: 'Don\u2019t leave me.',
              usedNewWords: [],
            },
            {
              exPhrase: 'Devo lasciare la riunione adesso.',
              translation: 'I have to leave the meeting now.',
              usedNewWords: [
                { word: 'Devo', meaning: 'I must' },
                { word: 'riunione', meaning: 'meeting' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '지은 씨는 오늘 아침 일찍 서울을 떠났어요.',
              romanized:
                'jieun ssineun oneul achim iljjik seoureul tteonasseoyo.',
              translation: 'Jieun left Seoul early this morning.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '오늘 아침', meaning: 'this morning' },
                { word: '서울을', meaning: 'Seoul (object)' },
              ],
            },
            {
              exPhrase: '저를 떠나지 마세요.',
              romanized: 'jeoreul tteonaji maseyo.',
              translation: 'Don\u2019t leave me.',
              usedNewWords: [
                { word: '저를', meaning: 'me (object)' },
                { word: '마세요', meaning: "don't (please)" },
              ],
            },
            {
              exPhrase: '저는 이제 떠나야 해요.',
              romanized: 'jeoneun ije tteonaya haeyo.',
              translation: 'I have to leave now.',
              usedNewWords: [
                { word: '이제', meaning: 'now' },
                { word: '-아야 해요', meaning: 'have to' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '由美さんは今朝早く家を出ました。',
              romanized: 'Yumi-san wa kesa hayaku ie wo demashita.',
              translation: 'Yumi left home early this morning.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '今朝', meaning: 'this morning' },
              ],
            },
            {
              exPhrase: '毎朝七時に家を出ます。',
              romanized: 'Maiasa shichiji ni ie wo demasu.',
              translation: 'I leave home at seven every morning.',
              usedNewWords: [
                { word: '毎朝', meaning: 'every morning' },
                { word: '七時', meaning: 'seven o\u2019clock' },
              ],
            },
            {
              exPhrase: 'そろそろ出なければなりません。',
              romanized: 'Sorosoro denakereba narimasen.',
              translation: 'I have to leave soon.',
              usedNewWords: [
                { word: 'そろそろ', meaning: 'soon / about time' },
                { word: 'なければなりません', meaning: 'have to / must' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'Hoy se fue de la oficina temprano.',
              translation: 'She left the office early today.',
              usedNewWords: [
                { word: 'oficina', meaning: 'office' },
                { word: 'temprano', meaning: 'early' },
              ],
            },
            {
              exPhrase: '¡No te vayas!',
              translation: "Don't leave!",
              usedNewWords: [],
            },
            {
              exPhrase: 'Tengo que irme de la reunión ahora.',
              translation: 'I have to leave the meeting now.',
              usedNewWords: [
                { word: 'tener que', meaning: 'to have to' },
                { word: 'reunión', meaning: 'meeting' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ha-eat',
      word: 'Eat',
      head: 'Eat',
      tail: {
        translation: {
          DE: 'essen',
          CN: '吃',
          IT: 'mangiare',
          KR: '먹다',
          JP: '食べる',
          ES: 'comer',
        },
        pronunciation: { CN: 'chī', KR: 'meokda', JP: 'taberu' },
        examples: {
          DE: [
            {
              exPhrase: 'Ich esse jeden Morgen Frühstück.',
              translation: 'I eat breakfast every morning.',
              usedNewWords: [{ word: 'Frühstück', meaning: 'breakfast' }],
            },
            {
              exPhrase: 'Wir haben gestern Abend zusammen zu Abend gegessen.',
              translation: 'We ate dinner together last night.',
              usedNewWords: [
                { word: 'gestern Abend', meaning: 'last night' },
                { word: 'zusammen', meaning: 'together' },
                { word: 'zu Abend (essen)', meaning: 'to have dinner' },
              ],
            },
            {
              exPhrase: 'Lass uns etwas essen.',
              translation: "Let's eat something.",
              usedNewWords: [],
            },
          ],
          CN: [
            {
              exPhrase: '我每天早上吃早饭。',
              romanized: 'Wǒ měitiān zǎoshang chī zǎofàn.',
              translation: 'I eat breakfast every morning.',
              usedNewWords: [{ word: '早饭', meaning: 'breakfast' }],
            },
            {
              exPhrase: '我们昨晚一起吃了晚饭。',
              romanized: 'Wǒmen zuówǎn yīqǐ chīle wǎnfàn.',
              translation: 'We ate dinner together last night.',
              usedNewWords: [
                { word: '昨晚', meaning: 'last night' },
                { word: '一起', meaning: 'together' },
                { word: '晚饭', meaning: 'dinner' },
              ],
            },
            {
              exPhrase: '我们吃点东西吧。',
              romanized: 'Wǒmen chī diǎn dōngxi ba.',
              translation: "Let's eat something.",
              usedNewWords: [
                { word: '点', meaning: 'a bit of' },
                { word: '东西', meaning: 'thing / something' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Mangio un cornetto ogni mattina.',
              translation: 'I eat a croissant every morning.',
              usedNewWords: [
                { word: 'cornetto', meaning: 'croissant' },
                { word: 'ogni mattina', meaning: 'every morning' },
              ],
            },
            {
              exPhrase: 'Abbiamo mangiato insieme ieri sera.',
              translation: 'We ate together last night.',
              usedNewWords: [
                { word: 'Abbiamo', meaning: 'we have (auxiliary)' },
                { word: 'insieme', meaning: 'together' },
                { word: 'ieri sera', meaning: 'last night' },
              ],
            },
            {
              exPhrase: 'Mangiamo qualcosa.',
              translation: "Let's eat something.",
              usedNewWords: [],
            },
          ],
          KR: [
            {
              exPhrase: '저는 매일 아침 아침을 먹어요.',
              romanized: 'jeoneun maeil achim achimeul meogeoyo.',
              translation: 'I eat breakfast every morning.',
              usedNewWords: [],
            },
            {
              exPhrase: '우리는 어젯밤에 함께 저녁을 먹었어요.',
              romanized: 'urineun eojetbame hamkke jeonyeogeul meogeosseoyo.',
              translation: 'We ate dinner together last night.',
              usedNewWords: [
                { word: '어젯밤에', meaning: 'last night' },
                { word: '저녁을', meaning: 'dinner (object)' },
              ],
            },
            {
              exPhrase: '우리 뭐 좀 먹어요.',
              romanized: 'uri mwo jom meogeoyo.',
              translation: "Let's eat something.",
              usedNewWords: [
                { word: '뭐', meaning: 'something' },
                { word: '좀', meaning: 'a bit / some' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '毎朝朝食を食べます。',
              romanized: 'Maiasa choushoku wo tabemasu.',
              translation: 'I eat breakfast every morning.',
              usedNewWords: [
                { word: '毎朝', meaning: 'every morning' },
                { word: '朝食', meaning: 'breakfast' },
              ],
            },
            {
              exPhrase: '私たちは昨夜一緒に夕食を食べました。',
              romanized:
                'Watashitachi wa sakuya issho ni yuushoku wo tabemashita.',
              translation: 'We ate dinner together last night.',
              usedNewWords: [
                { word: '昨夜', meaning: 'last night' },
                { word: '一緒に', meaning: 'together' },
                { word: '夕食', meaning: 'dinner' },
              ],
            },
            {
              exPhrase: '何か食べましょう。',
              romanized: 'Nanika tabemashou.',
              translation: "Let's eat something.",
              usedNewWords: [{ word: '何か', meaning: 'something' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Como un cruasán todas las mañanas.',
              translation: 'I eat a croissant every morning.',
              usedNewWords: [
                { word: 'cruasán', meaning: 'croissant' },
                { word: 'todas las mañanas', meaning: 'every morning' },
              ],
            },
            {
              exPhrase: 'Anoche comimos juntos.',
              translation: 'We ate together last night.',
              usedNewWords: [
                { word: 'anoche', meaning: 'last night' },
                { word: 'juntos', meaning: 'together' },
              ],
            },
            {
              exPhrase: 'Vamos a comer algo.',
              translation: "Let's eat something.",
              usedNewWords: [{ word: 'algo', meaning: 'something' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ha-want',
      word: 'Want',
      head: 'Want',
      tail: {
        translation: {
          DE: 'wollen / möchten',
          CN: '想 / 要',
          IT: 'volere',
          KR: '원하다 / 싶다',
          JP: '～たい / 欲しい',
          ES: 'querer',
        },
        pronunciation: {
          CN: 'xiǎng / yào',
          KR: 'wonhada / sipda',
          JP: '~tai / hoshii',
        },
        examples: {
          DE: [
            {
              exPhrase: 'Ich will nach Hause gehen.',
              translation: 'I want to go home.',
              usedNewWords: [],
            },
            {
              exPhrase: 'Was möchtest du essen?',
              translation: 'What do you want to eat?',
              usedNewWords: [],
            },
            {
              exPhrase: 'Er möchte eine Tasse Kaffee.',
              translation: 'He wants a cup of coffee.',
              usedNewWords: [{ word: 'eine Tasse', meaning: 'a cup (of)' }],
            },
          ],
          CN: [
            {
              exPhrase: '我要回家。',
              romanized: 'Wǒ yào huí jiā.',
              translation: 'I want to go home.',
              usedNewWords: [],
            },
            {
              exPhrase: '你想吃什么？',
              romanized: 'Nǐ xiǎng chī shénme?',
              translation: 'What do you want to eat?',
              usedNewWords: [],
            },
            {
              exPhrase: '他要一杯咖啡。',
              romanized: 'Tā yào yī bēi kāfēi.',
              translation: 'He wants a cup of coffee.',
              usedNewWords: [{ word: '一杯', meaning: 'a cup (of)' }],
            },
          ],
          IT: [
            {
              exPhrase: 'Voglio andare a casa.',
              translation: 'I want to go home.',
              usedNewWords: [],
            },
            {
              exPhrase: 'Cosa vuoi mangiare?',
              translation: 'What do you want to eat?',
              usedNewWords: [],
            },
            {
              exPhrase: 'Lui vuole una tazza di caffè.',
              translation: 'He wants a cup of coffee.',
              usedNewWords: [
                { word: 'tazza', meaning: 'cup' },
                { word: 'di', meaning: 'of' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '저는 집에 가고 싶어요.',
              romanized: 'jeoneun jibe gago sipeoyo.',
              translation: 'I want to go home.',
              usedNewWords: [],
            },
            {
              exPhrase: '뭐 먹고 싶어요?',
              romanized: 'mwo meokgo sipeoyo?',
              translation: 'What do you want to eat?',
              usedNewWords: [],
            },
            {
              exPhrase: '민수 씨는 커피 한 잔을 원해요.',
              romanized: 'minsu ssineun keopi han janeul wonhaeyo.',
              translation: 'Minsu wants a cup of coffee.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '한 잔을', meaning: 'a cup (of)' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '家に帰りたいです。',
              romanized: 'Ie ni kaeritai desu.',
              translation: 'I want to go home.',
              usedNewWords: [],
            },
            {
              exPhrase: '何を食べたいですか？',
              romanized: 'Nani wo tabetai desu ka?',
              translation: 'What do you want to eat?',
              usedNewWords: [],
            },
            {
              exPhrase: 'コーヒーが一杯欲しいです。',
              romanized: 'Koohii ga ippai hoshii desu.',
              translation: 'I want a cup of coffee.',
              usedNewWords: [{ word: '一杯', meaning: 'a cup' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Quiero ir a casa.',
              translation: 'I want to go home.',
              usedNewWords: [
                { word: 'ir', meaning: 'to go' },
                { word: 'casa', meaning: 'home' },
              ],
            },
            {
              exPhrase: '¿Qué quieres comer?',
              translation: 'What do you want to eat?',
              usedNewWords: [{ word: 'comer', meaning: 'to eat' }],
            },
            {
              exPhrase: 'Él quiere una taza de café.',
              translation: 'He wants a cup of coffee.',
              usedNewWords: [
                { word: 'taza', meaning: 'cup' },
                { word: 'café', meaning: 'coffee' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ha-like',
      word: 'Like',
      head: 'Like',
      tail: {
        translation: {
          DE: 'mögen / gern',
          CN: '喜欢',
          IT: 'piacere',
          KR: '좋아하다',
          JP: '好き',
          ES: 'gustar',
        },
        pronunciation: {
          CN: 'xǐhuan',
          KR: 'joahada',
          JP: 'suki',
        },
        examples: {
          DE: [
            {
              exPhrase: 'Ich mag dieses Buch.',
              translation: 'I like this book.',
              usedNewWords: [
                { word: 'dieses', meaning: 'this' },
                { word: 'Buch', meaning: 'book' },
              ],
            },
            {
              exPhrase: 'Magst du Kaffee?',
              translation: 'Do you like coffee?',
              usedNewWords: [],
            },
            {
              exPhrase: 'Wir sprechen gerne zusammen.',
              translation: 'We like to talk together.',
              usedNewWords: [
                { word: 'gerne', meaning: 'gladly / like to (do something)' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '我喜欢这本书。',
              romanized: 'Wǒ xǐhuan zhè běn shū.',
              translation: 'I like this book.',
              usedNewWords: [
                { word: '本', meaning: '(measure word for books)' },
                { word: '书', meaning: 'book' },
              ],
            },
            {
              exPhrase: '你喜欢咖啡吗？',
              romanized: 'Nǐ xǐhuan kāfēi ma?',
              translation: 'Do you like coffee?',
              usedNewWords: [],
            },
            {
              exPhrase: '我们喜欢一起聊天。',
              romanized: 'Wǒmen xǐhuan yīqǐ liáotiān.',
              translation: 'We like to talk together.',
              usedNewWords: [],
            },
          ],
          IT: [
            {
              exPhrase: 'Mi piace questo libro.',
              translation: 'I like this book.',
              usedNewWords: [
                { word: 'Mi', meaning: 'to me (I like)' },
                { word: 'questo', meaning: 'this (masculine)' },
                { word: 'libro', meaning: 'book' },
              ],
            },
            {
              exPhrase: 'Ti piace il caffè?',
              translation: 'Do you like coffee?',
              usedNewWords: [{ word: 'Ti', meaning: 'to you (do you like)' }],
            },
            {
              exPhrase: 'Ci piace parlare insieme.',
              translation: 'We like to talk together.',
              usedNewWords: [{ word: 'Ci', meaning: 'to us (we like)' }],
            },
          ],
          KR: [
            {
              exPhrase: '저는 이 책을 좋아해요.',
              romanized: 'jeoneun i chaegeul joahaeyo.',
              translation: 'I like this book.',
              usedNewWords: [
                { word: '이', meaning: 'this' },
                { word: '책을', meaning: 'book (object)' },
              ],
            },
            {
              exPhrase: '커피 좋아해요?',
              romanized: 'keopi joahaeyo?',
              translation: 'Do you like coffee?',
              usedNewWords: [],
            },
            {
              exPhrase: '우리는 함께 이야기하는 것을 좋아해요.',
              romanized: 'urineun hamkke iyagihaneun geoseul joahaeyo.',
              translation: 'We like to talk together.',
              usedNewWords: [
                { word: '것을', meaning: 'the act of ... (-ing)' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: 'この本が好きです。',
              romanized: 'Kono hon ga suki desu.',
              translation: 'I like this book.',
              usedNewWords: [
                { word: 'この', meaning: 'this' },
                { word: '本', meaning: 'book' },
              ],
            },
            {
              exPhrase: 'コーヒーが好きですか？',
              romanized: 'Koohii ga suki desu ka?',
              translation: 'Do you like coffee?',
              usedNewWords: [],
            },
            {
              exPhrase: '私たちは一緒に話すのが好きです。',
              romanized: 'Watashitachi wa issho ni hanasu no ga suki desu.',
              translation: 'We like to talk together.',
              usedNewWords: [
                { word: 'の', meaning: '(turns a verb into "the act of...")' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'Me gusta este libro.',
              translation: 'I like this book.',
              usedNewWords: [{ word: 'libro', meaning: 'book' }],
            },
            {
              exPhrase: '¿Te gusta el café?',
              translation: 'Do you like coffee?',
              usedNewWords: [{ word: 'café', meaning: 'coffee' }],
            },
            {
              exPhrase: 'Nos gusta charlar juntos.',
              translation: 'We like to talk together.',
              usedNewWords: [
                { word: 'charlar', meaning: 'to chat' },
                { word: 'juntos', meaning: 'together' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ha-write',
      word: 'Write',
      head: 'Write',
      tail: {
        translation: {
          DE: 'schreiben',
          CN: '写',
          IT: 'scrivere',
          KR: '쓰다',
          JP: '書く',
          ES: 'escribir',
        },
        pronunciation: { CN: 'xiě', KR: 'sseuda', JP: 'kaku' },
        examples: {
          DE: [
            {
              exPhrase: 'Ich schreibe meinem Freund einen Brief.',
              translation: 'I write a letter to my friend.',
              usedNewWords: [
                { word: 'meinem', meaning: 'my (dative)' },
                { word: 'einen', meaning: 'a (masculine, this case)' },
                { word: 'Brief', meaning: 'letter' },
              ],
            },
            {
              exPhrase: 'Er hat seinen Namen auf das Papier geschrieben.',
              translation: 'He wrote his name on the paper.',
              usedNewWords: [
                { word: 'seinen', meaning: 'his (accusative)' },
                { word: 'Namen', meaning: 'name' },
                { word: 'auf', meaning: 'on' },
                { word: 'Papier', meaning: 'paper' },
              ],
            },
            {
              exPhrase: 'Bitte schreib deine Antwort hier.',
              translation: 'Please write your answer here.',
              usedNewWords: [
                { word: 'deine', meaning: 'your' },
                { word: 'Antwort', meaning: 'answer' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '我给朋友写一封信。',
              romanized: 'Wǒ gěi péngyǒu xiě yī fēng xìn.',
              translation: 'I write a letter to my friend.',
              usedNewWords: [
                { word: '给', meaning: 'to / for' },
                { word: '一封', meaning: 'a (letter, measure word)' },
                { word: '信', meaning: 'letter' },
              ],
            },
            {
              exPhrase: '他把名字写在了纸上。',
              romanized: 'Tā bǎ míngzì xiě zàile zhǐ shàng.',
              translation: 'He wrote his name on the paper.',
              usedNewWords: [
                { word: '把', meaning: '(object-marking particle)' },
                { word: '名字', meaning: 'name' },
                { word: '纸', meaning: 'paper' },
              ],
            },
            {
              exPhrase: '请把你的答案写在这里。',
              romanized: "Qǐng bǎ nǐ de dá'àn xiě zài zhèlǐ.",
              translation: 'Please write your answer here.',
              usedNewWords: [
                { word: '你的', meaning: 'your' },
                { word: '答案', meaning: 'answer' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Scrivo una lettera al mio amico.',
              translation: 'I write a letter to my friend.',
              usedNewWords: [
                { word: 'lettera', meaning: 'letter' },
                { word: 'mio', meaning: 'my' },
              ],
            },
            {
              exPhrase: 'Ha scritto il suo nome sulla carta.',
              translation: 'He wrote his name on the paper.',
              usedNewWords: [
                { word: 'nome', meaning: 'name' },
                { word: 'sulla', meaning: 'on the' },
                { word: 'carta', meaning: 'paper' },
              ],
            },
            {
              exPhrase: 'Per favore, scrivi la tua risposta qui.',
              translation: 'Please write your answer here.',
              usedNewWords: [
                { word: 'tua', meaning: 'your' },
                { word: 'risposta', meaning: 'answer' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '저는 친구에게 편지를 써요.',
              romanized: 'jeoneun chinguege pyeonjireul sseoyo.',
              translation: 'I write a letter to my friend.',
              usedNewWords: [{ word: '편지를', meaning: 'letter (object)' }],
            },
            {
              exPhrase: '민수 씨는 종이에 이름을 썼어요.',
              romanized: 'minsu ssineun jongie ireumeul sseosseoyo.',
              translation: 'Minsu wrote his name on the paper.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '종이에', meaning: 'on the paper' },
                { word: '이름을', meaning: 'name (object)' },
              ],
            },
            {
              exPhrase: '여기에 답을 써 주세요.',
              romanized: 'yeogie dabeul sseo juseyo.',
              translation: 'Please write your answer here.',
              usedNewWords: [{ word: '답을', meaning: 'answer (object)' }],
            },
          ],
          JP: [
            {
              exPhrase: '友達に手紙を書きます。',
              romanized: 'Tomodachi ni tegami wo kakimasu.',
              translation: 'I write a letter to my friend.',
              usedNewWords: [{ word: '手紙', meaning: 'letter' }],
            },
            {
              exPhrase: '健太さんは紙に名前を書きました。',
              romanized: 'Kenta-san wa kami ni namae wo kakimashita.',
              translation: 'Kenta wrote his name on the paper.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '紙', meaning: 'paper' },
                { word: '名前', meaning: 'name' },
              ],
            },
            {
              exPhrase: 'ここに答えを書いてください。',
              romanized: 'Koko ni kotae wo kaite kudasai.',
              translation: 'Please write your answer here.',
              usedNewWords: [{ word: '答え', meaning: 'answer' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Le escribo una carta a mi amigo.',
              translation: 'I write a letter to my friend.',
              usedNewWords: [
                { word: 'carta', meaning: 'letter' },
                { word: 'amigo', meaning: 'friend' },
              ],
            },
            {
              exPhrase: 'Escribió su nombre en el papel.',
              translation: 'He wrote his name on the paper.',
              usedNewWords: [
                { word: 'nombre', meaning: 'name' },
                { word: 'papel', meaning: 'paper' },
              ],
            },
            {
              exPhrase: 'Por favor, escribe tu respuesta aquí.',
              translation: 'Please write your answer here.',
              usedNewWords: [{ word: 'respuesta', meaning: 'answer' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ha-read',
      word: 'Read',
      head: 'Read',
      tail: {
        translation: {
          DE: 'lesen',
          CN: '看 / 读',
          IT: 'leggere',
          KR: '읽다',
          JP: '読む',
          ES: 'leer',
        },
        pronunciation: { CN: 'kàn / dú', KR: 'ikda', JP: 'yomu' },
        examples: {
          DE: [
            {
              exPhrase: 'Ich lese jede Nacht ein Buch.',
              translation: 'I read a book every night.',
              usedNewWords: [
                { word: 'jede', meaning: 'every (feminine)' },
                { word: 'ein', meaning: 'a' },
              ],
            },
            {
              exPhrase: 'Sie liest einen Brief.',
              translation: 'She is reading a letter.',
              usedNewWords: [],
            },
            {
              exPhrase: 'Liest du gerne?',
              translation: 'Do you like to read?',
              usedNewWords: [],
            },
          ],
          CN: [
            {
              exPhrase: '我每天晚上都看书。',
              romanized: 'Wǒ měitiān wǎnshang dōu kàn shū.',
              translation: 'I read every night.',
              usedNewWords: [
                { word: '晚上', meaning: 'evening / night' },
                { word: '都', meaning: 'always / all' },
                { word: '书', meaning: 'book' },
              ],
            },
            {
              exPhrase: '她在看一封信。',
              romanized: 'Tā zài kàn yì fēng xìn.',
              translation: 'She is reading a letter.',
              usedNewWords: [],
            },
            {
              exPhrase: '你喜欢读书吗？',
              romanized: 'Nǐ xǐhuan dú shū ma?',
              translation: 'Do you like to read?',
              usedNewWords: [],
            },
          ],
          IT: [
            {
              exPhrase: 'Leggo un libro ogni notte.',
              translation: 'I read a book every night.',
              usedNewWords: [],
            },
            {
              exPhrase: 'Lei sta leggendo una lettera.',
              translation: 'She is reading a letter.',
              usedNewWords: [],
            },
            {
              exPhrase: 'Ti piace leggere?',
              translation: 'Do you like to read?',
              usedNewWords: [],
            },
          ],
          KR: [
            {
              exPhrase: '저는 매일 밤 책을 읽어요.',
              romanized: 'jeoneun maeil bam chaegeul ilgeoyo.',
              translation: 'I read a book every night.',
              usedNewWords: [],
            },
            {
              exPhrase: '지은 씨는 편지를 읽고 있어요.',
              romanized: 'jieun ssineun pyeonjireul ilkgo isseoyo.',
              translation: 'Jieun is reading a letter.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
              ],
            },
            {
              exPhrase: '읽는 것을 좋아해요?',
              romanized: 'ingneun geoseul joahaeyo?',
              translation: 'Do you like to read?',
              usedNewWords: [],
            },
          ],
          JP: [
            {
              exPhrase: '毎晩本を読みます。',
              romanized: 'Maiban hon wo yomimasu.',
              translation: 'I read a book every night.',
              usedNewWords: [],
            },
            {
              exPhrase: '由美さんは手紙を読んでいます。',
              romanized: 'Yumi-san wa tegami wo yondeimasu.',
              translation: 'Yumi is reading a letter.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
              ],
            },
            {
              exPhrase: '読むのが好きですか？',
              romanized: 'Yomu no ga suki desu ka?',
              translation: 'Do you like to read?',
              usedNewWords: [],
            },
          ],
          ES: [
            {
              exPhrase: 'Leo un libro cada noche.',
              translation: 'I read a book every night.',
              usedNewWords: [
                { word: 'libro', meaning: 'book' },
                { word: 'cada noche', meaning: 'every night' },
              ],
            },
            {
              exPhrase: 'Ella está leyendo una carta.',
              translation: 'She is reading a letter.',
              usedNewWords: [{ word: 'carta', meaning: 'letter' }],
            },
            {
              exPhrase: '¿Te gusta leer?',
              translation: 'Do you like to read?',
              usedNewWords: [{ word: 'gustar', meaning: 'to like' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ha-use',
      word: 'Use',
      head: 'Use',
      tail: {
        translation: {
          DE: 'benutzen',
          CN: '用',
          IT: 'usare',
          KR: '쓰다 / 사용하다',
          JP: '使う',
          ES: 'usar',
        },
        pronunciation: {
          CN: 'yòng',
          KR: 'sseuda / sayonghada',
          JP: 'tsukau',
        },
        examples: {
          DE: [
            {
              exPhrase: 'Ich benutze jeden Tag mein Handy.',
              translation: 'I use my phone every day.',
              usedNewWords: [
                { word: 'mein', meaning: 'my' },
                { word: 'Handy', meaning: 'phone' },
              ],
            },
            {
              exPhrase: 'Kann ich deinen Stift benutzen?',
              translation: 'Can I use your pen?',
              usedNewWords: [
                { word: 'Kann ich', meaning: 'can I' },
                { word: 'deinen', meaning: 'your (accusative)' },
                { word: 'Stift', meaning: 'pen' },
              ],
            },
            {
              exPhrase: 'Wir benutzen diesen Raum für Besprechungen.',
              translation: 'We use this room for meetings.',
              usedNewWords: [
                { word: 'diesen', meaning: 'this (accusative)' },
                { word: 'Raum', meaning: 'room' },
                { word: 'für', meaning: 'for' },
                { word: 'Besprechungen', meaning: 'meetings' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '我每天用手机。',
              romanized: 'Wǒ měitiān yòng shǒujī.',
              translation: 'I use my phone every day.',
              usedNewWords: [{ word: '手机', meaning: 'phone' }],
            },
            {
              exPhrase: '我可以用你的笔吗？',
              romanized: 'Wǒ kěyǐ yòng nǐ de bǐ ma?',
              translation: 'Can I use your pen?',
              usedNewWords: [{ word: '笔', meaning: 'pen' }],
            },
            {
              exPhrase: '我们用这个房间开会。',
              romanized: 'Wǒmen yòng zhège fángjiān kāihuì.',
              translation: 'We use this room for meetings.',
              usedNewWords: [
                { word: '房间', meaning: 'room' },
                { word: '开会', meaning: 'have a meeting' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Uso il mio telefono ogni giorno.',
              translation: 'I use my phone every day.',
              usedNewWords: [],
            },
            {
              exPhrase: 'Posso usare la tua penna?',
              translation: 'Can I use your pen?',
              usedNewWords: [
                { word: 'Posso', meaning: 'can I' },
                { word: 'penna', meaning: 'pen' },
              ],
            },
            {
              exPhrase: 'Usiamo questa stanza per le riunioni.',
              translation: 'We use this room for meetings.',
              usedNewWords: [
                { word: 'stanza', meaning: 'room' },
                { word: 'le', meaning: 'the (feminine plural)' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '저는 매일 휴대폰을 써요.',
              romanized: 'jeoneun maeil hyudaeponeul sseoyo.',
              translation: 'I use my phone every day.',
              usedNewWords: [{ word: '휴대폰을', meaning: 'phone (object)' }],
            },
            {
              exPhrase: '이 펜 좀 써도 될까요?',
              romanized: 'i pen jom sseodo doelkkayo?',
              translation: 'Can I use this pen?',
              usedNewWords: [
                { word: '이', meaning: 'this' },
                { word: '펜', meaning: 'pen' },
                { word: '좀', meaning: 'a bit (softens a request)' },
              ],
            },
            {
              exPhrase: '우리는 이 방을 회의에 사용해요.',
              romanized: 'urineun i bangeul hoeuie sayonghaeyo.',
              translation: 'We use this room for meetings.',
              usedNewWords: [{ word: '방을', meaning: 'room (object)' }],
            },
          ],
          JP: [
            {
              exPhrase: '毎日携帯電話を使います。',
              romanized: 'Mainichi keitaidenwa wo tsukaimasu.',
              translation: 'I use my phone every day.',
              usedNewWords: [{ word: '携帯電話', meaning: 'phone' }],
            },
            {
              exPhrase: 'このペンを使ってもいいですか？',
              romanized: 'Kono pen wo tsukattemo ii desu ka?',
              translation: 'Can I use this pen?',
              usedNewWords: [
                { word: 'この', meaning: 'this' },
                { word: 'てもいいですか', meaning: 'may I ...?' },
              ],
            },
            {
              exPhrase: '私たちはこの部屋を会議に使います。',
              romanized: 'Watashitachi wa kono heya wo kaigi ni tsukaimasu.',
              translation: 'We use this room for meetings.',
              usedNewWords: [{ word: '部屋', meaning: 'room' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Uso el móvil todos los días.',
              translation: 'I use my phone every day.',
              usedNewWords: [{ word: 'móvil', meaning: 'mobile phone' }],
            },
            {
              exPhrase: '¿Puedo usar tu bolígrafo?',
              translation: 'Can I use your pen?',
              usedNewWords: [
                { word: 'puedo', meaning: 'can I' },
                { word: 'bolígrafo', meaning: 'pen' },
              ],
            },
            {
              exPhrase: 'Usamos esta sala para las reuniones.',
              translation: 'We use this room for meetings.',
              usedNewWords: [
                { word: 'sala', meaning: 'room' },
                { word: 'reuniones', meaning: 'meetings' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ha-wait',
      word: 'Wait',
      head: 'Wait',
      tail: {
        translation: {
          DE: 'warten',
          CN: '等',
          IT: 'aspettare',
          KR: '기다리다',
          JP: '待つ',
          ES: 'esperar',
        },
        pronunciation: {
          CN: 'děng',
          KR: 'gidarida',
          JP: 'matsu',
        },
        examples: {
          DE: [
            {
              exPhrase: 'Bitte warte hier.',
              translation: 'Please wait here.',
              usedNewWords: [],
            },
            {
              exPhrase: 'Ich habe eine Stunde auf den Bus gewartet.',
              translation: 'I waited for the bus for an hour.',
              usedNewWords: [
                { word: 'eine Stunde', meaning: 'an hour' },
                { word: 'auf', meaning: 'for / on' },
              ],
            },
            {
              exPhrase: 'Kannst du eine Minute warten?',
              translation: 'Can you wait a minute?',
              usedNewWords: [
                { word: 'Kannst du', meaning: 'can you' },
                { word: 'eine Minute', meaning: 'a minute' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '请在这里等。',
              romanized: 'Qǐng zài zhèlǐ děng.',
              translation: 'Please wait here.',
              usedNewWords: [],
            },
            {
              exPhrase: '我等公交车等了一个小时。',
              romanized: 'Wǒ děng gōngjiāochē děngle yī gè xiǎoshí.',
              translation: 'I waited for the bus for an hour.',
              usedNewWords: [
                { word: '一个', meaning: 'one / a (measure word)' },
              ],
            },
            {
              exPhrase: '你能等一分钟吗？',
              romanized: 'Nǐ néng děng yī fēnzhōng ma?',
              translation: 'Can you wait a minute?',
              usedNewWords: [
                { word: '能', meaning: 'can' },
                { word: '一分钟', meaning: 'a minute' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Per favore, aspetta qui.',
              translation: 'Please wait here.',
              usedNewWords: [],
            },
            {
              exPhrase: "Ho aspettato l'autobus per un'ora.",
              translation: 'I waited for the bus for an hour.',
              usedNewWords: [{ word: "un'ora", meaning: 'an hour' }],
            },
            {
              exPhrase: 'Puoi aspettare un minuto?',
              translation: 'Can you wait a minute?',
              usedNewWords: [{ word: 'Puoi', meaning: 'can you' }],
            },
          ],
          KR: [
            {
              exPhrase: '여기서 기다려 주세요.',
              romanized: 'yeogiseo gidaryeo juseyo.',
              translation: 'Please wait here.',
              usedNewWords: [],
            },
            {
              exPhrase: '저는 버스를 한 시간 기다렸어요.',
              romanized: 'jeoneun beoseureul han sigan gidaryeosseoyo.',
              translation: 'I waited for the bus for an hour.',
              usedNewWords: [],
            },
            {
              exPhrase: '잠깐 기다려 줄 수 있어요?',
              romanized: 'jamkkan gidaryeo jul su isseoyo?',
              translation: 'Can you wait a minute?',
              usedNewWords: [],
            },
          ],
          JP: [
            {
              exPhrase: 'ここで待ってください。',
              romanized: 'Koko de matte kudasai.',
              translation: 'Please wait here.',
              usedNewWords: [{ word: 'で', meaning: 'at (particle)' }],
            },
            {
              exPhrase: 'バスを一時間待ちました。',
              romanized: 'Basu wo ichijikan machimashita.',
              translation: 'I waited for the bus for an hour.',
              usedNewWords: [{ word: '一時間', meaning: 'an hour' }],
            },
            {
              exPhrase: '少し待ってもらえますか？',
              romanized: 'Sukoshi matte moraemasu ka?',
              translation: 'Can you wait a minute?',
              usedNewWords: [
                { word: 'てもらえますか', meaning: 'can you ...?' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'Por favor, espera aquí.',
              translation: 'Please wait here.',
              usedNewWords: [{ word: 'aquí', meaning: 'here' }],
            },
            {
              exPhrase: 'Esperé el autobús una hora.',
              translation: 'I waited for the bus for an hour.',
              usedNewWords: [
                { word: 'autobús', meaning: 'bus' },
                { word: 'una hora', meaning: 'an hour' },
              ],
            },
            {
              exPhrase: '¿Puedes esperar un minuto?',
              translation: 'Can you wait a minute?',
              usedNewWords: [
                { word: 'puedes', meaning: 'can you' },
                { word: 'minuto', meaning: 'minute' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ha-getup',
      word: 'Get up',
      head: 'Get up',
      tail: {
        translation: {
          DE: 'aufstehen',
          CN: '起床',
          IT: 'alzarsi',
          KR: '일어나다',
          JP: '起きる',
          ES: 'levantarse',
        },
        pronunciation: {
          CN: 'qǐchuáng',
          KR: 'ireonada',
          JP: 'okiru',
        },
        examples: {
          DE: [
            {
              exPhrase: 'Ich stehe jeden Morgen früh auf.',
              translation: 'I get up early every morning.',
              usedNewWords: [],
            },
            {
              exPhrase: 'Sie ist heute spät aufgestanden.',
              translation: 'She got up late today.',
              usedNewWords: [{ word: 'spät', meaning: 'late' }],
            },
            {
              exPhrase: 'Bitte steh jetzt auf.',
              translation: 'Please get up now.',
              usedNewWords: [],
            },
          ],
          CN: [
            {
              exPhrase: '我每天早上很早起床。',
              romanized: 'Wǒ měitiān zǎoshang hěn zǎo qǐchuáng.',
              translation: 'I get up early every morning.',
              usedNewWords: [],
            },
            {
              exPhrase: '她今天起得很晚。',
              romanized: 'Tā jīntiān qǐ de hěn wǎn.',
              translation: 'She got up late today.',
              usedNewWords: [{ word: '晚', meaning: 'late' }],
            },
            {
              exPhrase: '该起床了！',
              romanized: 'Gāi qǐchuáng le!',
              translation: 'Time to get up!',
              usedNewWords: [{ word: '该…了', meaning: "it's time to …" }],
            },
          ],
          IT: [
            {
              exPhrase: 'Mi alzo presto ogni mattina.',
              translation: 'I get up early every morning.',
              usedNewWords: [],
            },
            {
              exPhrase: 'Lei si è alzata tardi oggi.',
              translation: 'She got up late today.',
              usedNewWords: [
                { word: 'tardi', meaning: 'late' },
                { word: 'oggi', meaning: 'today' },
              ],
            },
            {
              exPhrase: 'Alzati adesso, per favore.',
              translation: 'Please get up now.',
              usedNewWords: [],
            },
          ],
          KR: [
            {
              exPhrase: '저는 매일 아침 일찍 일어나요.',
              romanized: 'jeoneun maeil achim iljjik ireonayo.',
              translation: 'I get up early every morning.',
              usedNewWords: [],
            },
            {
              exPhrase: '지은 씨는 오늘 늦게 일어났어요.',
              romanized: 'jieun ssineun oneul neutge ireonasseoyo.',
              translation: 'Jieun got up late today.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '늦게', meaning: 'late' },
              ],
            },
            {
              exPhrase: '지금 일어나세요.',
              romanized: 'jigeum ireonaseyo.',
              translation: 'Please get up now.',
              usedNewWords: [],
            },
          ],
          JP: [
            {
              exPhrase: '毎朝早く起きます。',
              romanized: 'Maiasa hayaku okimasu.',
              translation: 'I get up early every morning.',
              usedNewWords: [],
            },
            {
              exPhrase: '由美さんは今日遅く起きました。',
              romanized: 'Yumi-san wa kyou osoku okimashita.',
              translation: 'Yumi got up late today.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '今日', meaning: 'today' },
                { word: '遅く', meaning: 'late' },
              ],
            },
            {
              exPhrase: '今すぐ起きてください。',
              romanized: 'Ima sugu okite kudasai.',
              translation: 'Please get up now.',
              usedNewWords: [
                { word: 'すぐ', meaning: 'immediately / right away' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'Me levanto temprano todas las mañanas.',
              translation: 'I get up early every morning.',
              usedNewWords: [{ word: 'temprano', meaning: 'early' }],
            },
            {
              exPhrase: 'Hoy ella se levantó tarde.',
              translation: 'She got up late today.',
              usedNewWords: [
                { word: 'hoy', meaning: 'today' },
                { word: 'tarde', meaning: 'late' },
              ],
            },
            {
              exPhrase: 'Levántate ya, por favor.',
              translation: 'Please get up now.',
              usedNewWords: [{ word: 'ya', meaning: 'now / already' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ha-buy',
      word: 'Buy',
      head: 'Buy',
      tail: {
        translation: {
          DE: 'kaufen',
          CN: '买',
          IT: 'comprare',
          KR: '사다',
          JP: '買う',
          ES: 'comprar',
        },
        pronunciation: { CN: 'mǎi', KR: 'sada', JP: 'kau' },
        examples: {
          DE: [
            {
              exPhrase: 'Ich möchte ein neues Buch kaufen.',
              translation: 'I want to buy a new book.',
              usedNewWords: [],
            },
            {
              exPhrase: 'Sie hat etwas Kaffee gekauft.',
              translation: 'She bought some coffee.',
              usedNewWords: [],
            },
            {
              exPhrase: 'Kannst du etwas Brot kaufen?',
              translation: 'Can you buy some bread?',
              usedNewWords: [{ word: 'Brot', meaning: 'bread' }],
            },
          ],
          CN: [
            {
              exPhrase: '我想买一本新书。',
              romanized: 'Wǒ xiǎng mǎi yī běn xīn shū.',
              translation: 'I want to buy a new book.',
              usedNewWords: [{ word: '新', meaning: 'new' }],
            },
            {
              exPhrase: '她买了一些咖啡。',
              romanized: 'Tā mǎile yīxiē kāfēi.',
              translation: 'She bought some coffee.',
              usedNewWords: [{ word: '一些', meaning: 'some' }],
            },
            {
              exPhrase: '你能买一些面包吗？',
              romanized: 'Nǐ néng mǎi yīxiē miànbāo ma?',
              translation: 'Can you buy some bread?',
              usedNewWords: [{ word: '面包', meaning: 'bread' }],
            },
          ],
          IT: [
            {
              exPhrase: 'Voglio comprare un libro nuovo.',
              translation: 'I want to buy a new book.',
              usedNewWords: [{ word: 'nuovo', meaning: 'new' }],
            },
            {
              exPhrase: 'Lei ha comprato del caffè.',
              translation: 'She bought some coffee.',
              usedNewWords: [],
            },
            {
              exPhrase: 'Puoi comprare del pane?',
              translation: 'Can you buy some bread?',
              usedNewWords: [{ word: 'pane', meaning: 'bread' }],
            },
          ],
          KR: [
            {
              exPhrase: '저는 새 책을 사고 싶어요.',
              romanized: 'jeoneun sae chaegeul sago sipeoyo.',
              translation: 'I want to buy a new book.',
              usedNewWords: [],
            },
            {
              exPhrase: '지은 씨는 커피를 좀 샀어요.',
              romanized: 'jieun ssineun keopireul jom sasseoyo.',
              translation: 'Jieun bought some coffee.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
              ],
            },
            {
              exPhrase: '빵을 좀 살 수 있어요?',
              romanized: 'ppangeul jom sal su isseoyo?',
              translation: 'Can you buy some bread?',
              usedNewWords: [{ word: '빵을', meaning: 'bread (object)' }],
            },
          ],
          JP: [
            {
              exPhrase: '新しい本を買いたいです。',
              romanized: 'Atarashii hon wo kaitai desu.',
              translation: 'I want to buy a new book.',
              usedNewWords: [],
            },
            {
              exPhrase: '由美さんはコーヒーを買いました。',
              romanized: 'Yumi-san wa koohii wo kaimashita.',
              translation: 'Yumi bought some coffee.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
              ],
            },
            {
              exPhrase: 'パンを買ってもらえますか？',
              romanized: 'Pan wo katte moraemasu ka?',
              translation: 'Can you buy some bread?',
              usedNewWords: [{ word: 'パン', meaning: 'bread' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Quiero comprar un libro nuevo.',
              translation: 'I want to buy a new book.',
              usedNewWords: [
                { word: 'libro', meaning: 'book' },
                { word: 'nuevo', meaning: 'new' },
              ],
            },
            {
              exPhrase: 'Ella compró café.',
              translation: 'She bought some coffee.',
              usedNewWords: [{ word: 'café', meaning: 'coffee' }],
            },
            {
              exPhrase: '¿Puedes comprar pan?',
              translation: 'Can you buy some bread?',
              usedNewWords: [{ word: 'pan', meaning: 'bread' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
  ],
}
