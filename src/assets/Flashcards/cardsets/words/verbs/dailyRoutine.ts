import type { FlashcardsType } from '@/assets/Flashcards/Flashcards.type'

export const dailyRoutine: FlashcardsType<'verb'> = {
  id: 'dailyroutine',
  kind: 'verb',
  cards: [
    {
      id: 'dr-drink',
      word: 'Drink',
      head: 'Drink',
      tail: {
        translation: {
          DE: 'trinken',
          CN: '喝',
          IT: 'bere',
          KR: '마시다',
          JP: '飲む',
          ES: 'beber',
        },
        pronunciation: { CN: 'hē', KR: 'masida', JP: 'nomu' },
        examples: {
          DE: [
            {
              exPhrase: 'Ich trinke jeden Morgen Kaffee.',
              translation: 'I drink coffee every morning.',
              usedNewWords: [
                { word: 'Morgen', meaning: 'morning' },
                { word: 'Kaffee', meaning: 'coffee' },
              ],
            },
            {
              exPhrase: 'Trinken Sie bitte etwas Wasser.',
              translation: 'Please drink some water.',
              usedNewWords: [
                { word: 'bitte', meaning: 'please' },
                { word: 'etwas', meaning: 'some' },
                { word: 'Wasser', meaning: 'water' },
              ],
            },
            {
              exPhrase: 'Er trinkt keinen Alkohol.',
              translation: "He doesn't drink alcohol.",
              usedNewWords: [
                { word: 'Er', meaning: 'he' },
                { word: 'keinen', meaning: 'no / not any' },
                { word: 'Alkohol', meaning: 'alcohol' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '我每天早上喝咖啡。',
              romanized: 'Wǒ měitiān zǎoshang hē kāfēi.',
              translation: 'I drink coffee every morning.',
              usedNewWords: [
                { word: '早上', meaning: 'morning' },
                { word: '咖啡', meaning: 'coffee' },
              ],
            },
            {
              exPhrase: '请喝点水。',
              romanized: 'Qǐng hē diǎn shuǐ.',
              translation: 'Please drink some water.',
              usedNewWords: [
                { word: '请', meaning: 'please' },
                { word: '点', meaning: 'a little / some' },
                { word: '水', meaning: 'water' },
              ],
            },
            {
              exPhrase: '他不喝酒。',
              romanized: 'Tā bù hē jiǔ.',
              translation: "He doesn't drink alcohol.",
              usedNewWords: [
                { word: '他', meaning: 'he' },
                { word: '不', meaning: 'not' },
                { word: '酒', meaning: 'alcohol' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Bevo un caffè ogni mattina.',
              translation: 'I drink coffee every morning.',
              usedNewWords: [
                { word: 'caffè', meaning: 'coffee' },
                { word: 'mattina', meaning: 'morning' },
              ],
            },
            {
              exPhrase: "Bevi un po' d'acqua.",
              translation: 'Please drink some water.',
              usedNewWords: [
                { word: "un po'", meaning: 'a little / some' },
                { word: 'acqua', meaning: 'water' },
              ],
            },
            {
              exPhrase: 'Lui non beve alcol.',
              translation: "He doesn't drink alcohol.",
              usedNewWords: [
                { word: 'Lui', meaning: 'he' },
                { word: 'non', meaning: 'not' },
                { word: 'alcol', meaning: 'alcohol' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '저는 매일 아침 커피를 마셔요.',
              romanized: 'jeoneun maeil achim keopireul masyeoyo.',
              translation: 'I drink coffee every morning.',
              usedNewWords: [
                { word: '아침', meaning: 'morning' },
                { word: '커피를', meaning: 'coffee (object)' },
              ],
            },
            {
              exPhrase: '물 좀 마시세요.',
              romanized: 'mul jom masiseyo.',
              translation: 'Please drink some water.',
              usedNewWords: [
                { word: '물', meaning: 'water' },
                { word: '좀', meaning: 'a little / please' },
              ],
            },
            {
              exPhrase: '민수 씨는 술을 안 마셔요.',
              romanized: 'minsu ssineun sureul an masyeoyo.',
              translation: "Minsu doesn't drink alcohol.",
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '술을', meaning: 'alcohol (object)' },
                { word: '안', meaning: 'not' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '毎朝コーヒーを飲みます。',
              romanized: 'Maiasa koohii wo nomimasu.',
              translation: 'I drink coffee every morning.',
              usedNewWords: [
                { word: '毎朝', meaning: 'every morning' },
                { word: 'コーヒー', meaning: 'coffee' },
              ],
            },
            {
              exPhrase: '水を飲んでください。',
              romanized: 'Mizu wo nonde kudasai.',
              translation: 'Please drink some water.',
              usedNewWords: [
                { word: '水', meaning: 'water' },
                { word: 'ください', meaning: 'please' },
              ],
            },
            {
              exPhrase: '健太さんはお酒を飲みません。',
              romanized: 'Kenta-san wa osake wo nomimasen.',
              translation: "Kenta doesn't drink alcohol.",
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: 'お酒', meaning: 'alcohol' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'Bebo café todas las mañanas.',
              translation: 'I drink coffee every morning.',
              usedNewWords: [
                { word: 'café', meaning: 'coffee' },
                { word: 'todas las mañanas', meaning: 'every morning' },
              ],
            },
            {
              exPhrase: 'Bebe un poco de agua, por favor.',
              translation: 'Please drink some water.',
              usedNewWords: [
                { word: 'un poco de', meaning: 'a little / some' },
                { word: 'agua', meaning: 'water' },
              ],
            },
            {
              exPhrase: 'Él no bebe alcohol.',
              translation: "He doesn't drink alcohol.",
              usedNewWords: [{ word: 'alcohol', meaning: 'alcohol' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'dr-cook',
      word: 'Cook',
      head: 'Cook',
      tail: {
        translation: {
          DE: 'kochen',
          CN: '做饭',
          IT: 'cucinare',
          KR: '요리하다',
          JP: '料理する',
          ES: 'cocinar',
        },
        pronunciation: { CN: 'zuòfàn', KR: 'yorihada', JP: 'ryōri suru' },
        examples: {
          DE: [
            {
              exPhrase: 'Ich koche jeden Abend.',
              translation: 'I cook every evening.',
              usedNewWords: [{ word: 'Abend', meaning: 'evening' }],
            },
            {
              exPhrase: 'Meine Mutter kocht sehr gut.',
              translation: 'My mother cooks very well.',
              usedNewWords: [
                { word: 'Mutter', meaning: 'mother' },
                { word: 'sehr', meaning: 'very' },
                { word: 'gut', meaning: 'well / good' },
              ],
            },
            {
              exPhrase: 'Sollen wir zusammen kochen?',
              translation: 'Shall we cook together?',
              usedNewWords: [
                { word: 'Sollen wir', meaning: 'shall we' },
                { word: 'zusammen', meaning: 'together' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '我每天晚上做饭。',
              romanized: 'Wǒ měitiān wǎnshang zuòfàn.',
              translation: 'I cook every evening.',
              usedNewWords: [{ word: '晚上', meaning: 'evening' }],
            },
            {
              exPhrase: '我妈妈做饭做得很好。',
              romanized: 'Wǒ māma zuòfàn zuò de hěn hǎo.',
              translation: 'My mother cooks very well.',
              usedNewWords: [
                { word: '妈妈', meaning: 'mom' },
                { word: '得', meaning: '(links verb to how it is done)' },
                { word: '很好', meaning: 'very well' },
              ],
            },
            {
              exPhrase: '我们一起做饭好吗？',
              romanized: 'Wǒmen yīqǐ zuòfàn hǎo ma?',
              translation: 'Shall we cook together?',
              usedNewWords: [
                { word: '一起', meaning: 'together' },
                { word: '好吗', meaning: 'OK? / shall we?' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Cucino ogni sera.',
              translation: 'I cook every evening.',
              usedNewWords: [{ word: 'sera', meaning: 'evening' }],
            },
            {
              exPhrase: 'Mia madre cucina molto bene.',
              translation: 'My mother cooks very well.',
              usedNewWords: [
                { word: 'madre', meaning: 'mother' },
                { word: 'molto', meaning: 'very' },
                { word: 'bene', meaning: 'well' },
              ],
            },
            {
              exPhrase: 'Cuciniamo insieme?',
              translation: 'Shall we cook together?',
              usedNewWords: [{ word: 'insieme', meaning: 'together' }],
            },
          ],
          KR: [
            {
              exPhrase: '저는 매일 저녁 요리해요.',
              romanized: 'jeoneun maeil jeonyeok yorihaeyo.',
              translation: 'I cook every evening.',
              usedNewWords: [{ word: '저녁', meaning: 'evening' }],
            },
            {
              exPhrase: '우리 엄마는 요리를 아주 잘해요.',
              romanized: 'uri eommaneun yorireul aju jalhaeyo.',
              translation: 'My mother cooks very well.',
              usedNewWords: [
                { word: '엄마', meaning: 'mom' },
                { word: '아주', meaning: 'very' },
                { word: '잘하다', meaning: 'be good at' },
              ],
            },
            {
              exPhrase: '같이 요리할까요?',
              romanized: 'gachi yorihalkkayo?',
              translation: 'Shall we cook together?',
              usedNewWords: [{ word: '같이', meaning: 'together' }],
            },
          ],
          JP: [
            {
              exPhrase: '毎晩料理します。',
              romanized: 'Maiban ryouri shimasu.',
              translation: 'I cook every evening.',
              usedNewWords: [{ word: '毎晩', meaning: 'every evening' }],
            },
            {
              exPhrase: '母は料理がとても上手です。',
              romanized: 'Haha wa ryouri ga totemo jouzu desu.',
              translation: 'My mother cooks very well.',
              usedNewWords: [
                { word: '母', meaning: 'my mother' },
                { word: 'とても', meaning: 'very' },
                { word: '上手', meaning: 'good at' },
              ],
            },
            {
              exPhrase: '一緒に料理しませんか？',
              romanized: 'Issho ni ryouri shimasen ka?',
              translation: 'Shall we cook together?',
              usedNewWords: [{ word: '一緒に', meaning: 'together' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Cocino todas las noches.',
              translation: 'I cook every evening.',
              usedNewWords: [
                { word: 'todas las noches', meaning: 'every evening / night' },
              ],
            },
            {
              exPhrase: 'Mi madre cocina muy bien.',
              translation: 'My mother cooks very well.',
              usedNewWords: [
                { word: 'madre', meaning: 'mother' },
                { word: 'muy bien', meaning: 'very well' },
              ],
            },
            {
              exPhrase: '¿Cocinamos juntos?',
              translation: 'Shall we cook together?',
              usedNewWords: [{ word: 'juntos', meaning: 'together' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'dr-wash',
      word: 'Wash',
      head: 'Wash',
      tail: {
        translation: {
          DE: 'waschen',
          CN: '洗',
          IT: 'lavare',
          KR: '씻다',
          JP: '洗う',
          ES: 'lavar',
        },
        pronunciation: { CN: 'xǐ', KR: 'ssitda', JP: 'arau' },
        examples: {
          DE: [
            {
              exPhrase: 'Wasch dir vor dem Essen die Hände.',
              translation: 'Wash your hands before eating.',
              usedNewWords: [
                { word: 'vor dem Essen', meaning: 'before eating' },
                { word: 'Hände', meaning: 'hands' },
              ],
            },
            {
              exPhrase: 'Nach dem Abendessen wasche ich das Geschirr ab.',
              translation: 'I wash the dishes after dinner.',
              usedNewWords: [
                { word: 'nach', meaning: 'after' },
                { word: 'Abendessen', meaning: 'dinner' },
                { word: 'Geschirr', meaning: 'dishes' },
              ],
            },
            {
              exPhrase: 'Bitte wasch das Gemüse.',
              translation: 'Please wash the vegetables.',
              usedNewWords: [{ word: 'Gemüse', meaning: 'vegetables' }],
            },
          ],
          CN: [
            {
              exPhrase: '吃饭前要洗手。',
              romanized: 'Chīfàn qián yào xǐ shǒu.',
              translation: 'Wash your hands before eating.',
              usedNewWords: [
                { word: '前', meaning: 'before' },
                { word: '要', meaning: 'should / need to' },
                { word: '手', meaning: 'hand' },
              ],
            },
            {
              exPhrase: '晚饭后我洗碗。',
              romanized: 'Wǎnfàn hòu wǒ xǐ wǎn.',
              translation: 'I wash the dishes after dinner.',
              usedNewWords: [
                { word: '晚饭', meaning: 'dinner' },
                { word: '后', meaning: 'after' },
                { word: '碗', meaning: 'bowl / dishes' },
              ],
            },
            {
              exPhrase: '请把蔬菜洗一下。',
              romanized: 'Qǐng bǎ shūcài xǐ yīxià.',
              translation: 'Please wash the vegetables.',
              usedNewWords: [
                { word: '把', meaning: '(object marker)' },
                { word: '蔬菜', meaning: 'vegetables' },
                { word: '一下', meaning: 'a bit / quickly' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Lavati le mani prima di mangiare.',
              translation: 'Wash your hands before eating.',
              usedNewWords: [
                { word: 'mani', meaning: 'hands' },
                { word: 'prima di', meaning: 'before' },
              ],
            },
            {
              exPhrase: 'Lavo i piatti dopo cena.',
              translation: 'I wash the dishes after dinner.',
              usedNewWords: [
                { word: 'piatti', meaning: 'dishes' },
                { word: 'dopo', meaning: 'after' },
                { word: 'cena', meaning: 'dinner' },
              ],
            },
            {
              exPhrase: 'Lava la verdura, per favore.',
              translation: 'Please wash the vegetables.',
              usedNewWords: [
                { word: 'verdura', meaning: 'vegetables' },
                { word: 'per favore', meaning: 'please' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '먹기 전에 손을 씻으세요.',
              romanized: 'meokgi jeone soneul ssiseuseyo.',
              translation: 'Wash your hands before eating.',
              usedNewWords: [
                { word: '전에', meaning: 'before' },
                { word: '손을', meaning: 'hand (object)' },
              ],
            },
            {
              exPhrase: '저녁을 먹은 후에 그릇을 씻어요.',
              romanized: 'jeonyeogeul meogeun hue geureuseul ssiseoyo.',
              translation: 'I wash the dishes after dinner.',
              usedNewWords: [
                { word: '후에', meaning: 'after' },
                { word: '그릇을', meaning: 'dishes (object)' },
              ],
            },
            {
              exPhrase: '채소를 씻어 주세요.',
              romanized: 'chaesoreul ssiseo juseyo.',
              translation: 'Please wash the vegetables.',
              usedNewWords: [
                { word: '채소를', meaning: 'vegetables (object)' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '食べる前に手を洗ってください。',
              romanized: 'Taberu mae ni te wo aratte kudasai.',
              translation: 'Wash your hands before eating.',
              usedNewWords: [
                { word: '前に', meaning: 'before' },
                { word: '手', meaning: 'hand' },
              ],
            },
            {
              exPhrase: '夕食の後でお皿を洗います。',
              romanized: 'Yuushoku no ato de osara wo araimasu.',
              translation: 'I wash the dishes after dinner.',
              usedNewWords: [
                { word: '夕食', meaning: 'dinner' },
                { word: '後で', meaning: 'after' },
                { word: 'お皿', meaning: 'dishes' },
              ],
            },
            {
              exPhrase: '野菜を洗ってください。',
              romanized: 'Yasai wo aratte kudasai.',
              translation: 'Please wash the vegetables.',
              usedNewWords: [{ word: '野菜', meaning: 'vegetables' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Lávate las manos antes de comer.',
              translation: 'Wash your hands before eating.',
              usedNewWords: [
                { word: 'manos', meaning: 'hands' },
                { word: 'antes de', meaning: 'before' },
              ],
            },
            {
              exPhrase: 'Lavo los platos después de cenar.',
              translation: 'I wash the dishes after dinner.',
              usedNewWords: [
                { word: 'platos', meaning: 'dishes' },
                { word: 'después de', meaning: 'after' },
                { word: 'cenar', meaning: 'to have dinner' },
              ],
            },
            {
              exPhrase: 'Lava las verduras, por favor.',
              translation: 'Please wash the vegetables.',
              usedNewWords: [{ word: 'verduras', meaning: 'vegetables' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'dr-clean',
      word: 'Clean',
      head: 'Clean',
      tail: {
        translation: {
          DE: 'putzen',
          CN: '打扫',
          IT: 'pulire',
          KR: '청소하다',
          JP: '掃除する',
          ES: 'limpiar',
        },
        pronunciation: { CN: 'dǎsǎo', KR: 'cheongsohada', JP: 'sōji suru' },
        examples: {
          DE: [
            {
              exPhrase: 'Samstags putze ich mein Zimmer.',
              translation: 'I clean my room on Saturdays.',
              usedNewWords: [
                { word: 'Samstags', meaning: 'on Saturdays' },
                { word: 'Zimmer', meaning: 'room' },
              ],
            },
            {
              exPhrase: 'Lass uns zusammen die Küche putzen.',
              translation: "Let's clean the kitchen together.",
              usedNewWords: [{ word: 'Küche', meaning: 'kitchen' }],
            },
            {
              exPhrase: 'Er hat das Bad schon geputzt.',
              translation: 'He has already cleaned the bathroom.',
              usedNewWords: [
                { word: 'Bad', meaning: 'bathroom' },
                { word: 'schon', meaning: 'already' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '我星期六打扫房间。',
              romanized: 'Wǒ xīngqīliù dǎsǎo fángjiān.',
              translation: 'I clean my room on Saturdays.',
              usedNewWords: [
                { word: '星期六', meaning: 'Saturday' },
                { word: '房间', meaning: 'room' },
              ],
            },
            {
              exPhrase: '我们一起打扫厨房吧。',
              romanized: 'Wǒmen yīqǐ dǎsǎo chúfáng ba.',
              translation: "Let's clean the kitchen together.",
              usedNewWords: [{ word: '厨房', meaning: 'kitchen' }],
            },
            {
              exPhrase: '他已经打扫了浴室。',
              romanized: 'Tā yǐjīng dǎsǎole yùshì.',
              translation: 'He has already cleaned the bathroom.',
              usedNewWords: [
                { word: '已经', meaning: 'already' },
                { word: '浴室', meaning: 'bathroom' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Il sabato pulisco la mia camera.',
              translation: 'I clean my room on Saturdays.',
              usedNewWords: [
                { word: 'sabato', meaning: 'Saturday' },
                { word: 'camera', meaning: 'room' },
              ],
            },
            {
              exPhrase: 'Puliamo la cucina insieme.',
              translation: "Let's clean the kitchen together.",
              usedNewWords: [{ word: 'cucina', meaning: 'kitchen' }],
            },
            {
              exPhrase: 'Lui ha già pulito il bagno.',
              translation: 'He has already cleaned the bathroom.',
              usedNewWords: [
                { word: 'già', meaning: 'already' },
                { word: 'bagno', meaning: 'bathroom' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '저는 토요일에 방을 청소해요.',
              romanized: 'jeoneun toyoire bangeul cheongsohaeyo.',
              translation: 'I clean my room on Saturdays.',
              usedNewWords: [
                { word: '토요일', meaning: 'Saturday' },
                { word: '방을', meaning: 'room (object)' },
              ],
            },
            {
              exPhrase: '같이 부엌을 청소해요.',
              romanized: 'gachi bueogeul cheongsohaeyo.',
              translation: "Let's clean the kitchen together.",
              usedNewWords: [{ word: '부엌을', meaning: 'kitchen (object)' }],
            },
            {
              exPhrase: '민수 씨는 벌써 욕실을 청소했어요.',
              romanized: 'minsu ssineun beolsseo yoksireul cheongsohaesseoyo.',
              translation: 'Minsu has already cleaned the bathroom.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '벌써', meaning: 'already' },
                { word: '욕실을', meaning: 'bathroom (object)' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '土曜日に部屋を掃除します。',
              romanized: 'Doyoubi ni heya wo souji shimasu.',
              translation: 'I clean my room on Saturdays.',
              usedNewWords: [
                { word: '土曜日', meaning: 'Saturday' },
                { word: '部屋', meaning: 'room' },
              ],
            },
            {
              exPhrase: '一緒に台所を掃除しましょう。',
              romanized: 'Issho ni daidokoro wo souji shimashou.',
              translation: "Let's clean the kitchen together.",
              usedNewWords: [{ word: '台所', meaning: 'kitchen' }],
            },
            {
              exPhrase: '健太さんはもうお風呂を掃除しました。',
              romanized: 'Kenta-san wa mou ofuro wo souji shimashita.',
              translation: 'Kenta has already cleaned the bathroom.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: 'もう', meaning: 'already' },
                { word: 'お風呂', meaning: 'bath' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'Los sábados limpio mi habitación.',
              translation: 'I clean my room on Saturdays.',
              usedNewWords: [
                { word: 'sábados', meaning: 'Saturdays' },
                { word: 'habitación', meaning: 'room' },
              ],
            },
            {
              exPhrase: 'Limpiemos la cocina juntos.',
              translation: "Let's clean the kitchen together.",
              usedNewWords: [
                { word: 'cocina', meaning: 'kitchen' },
                { word: 'juntos', meaning: 'together' },
              ],
            },
            {
              exPhrase: 'Él ya ha limpiado el baño.',
              translation: 'He has already cleaned the bathroom.',
              usedNewWords: [
                { word: 'ya', meaning: 'already' },
                { word: 'baño', meaning: 'bathroom' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'dr-wear',
      word: 'Wear',
      head: 'Wear',
      tail: {
        translation: {
          DE: 'anziehen',
          CN: '穿',
          IT: 'indossare',
          KR: '입다',
          JP: '着る',
          ES: 'llevar',
        },
        pronunciation: { CN: 'chuān', KR: 'ipda', JP: 'kiru' },
        examples: {
          DE: [
            {
              exPhrase: 'Es ist kalt, zieh einen Mantel an.',
              translation: "It's cold, so put on a coat.",
              usedNewWords: [
                { word: 'kalt', meaning: 'cold' },
                { word: 'Mantel', meaning: 'coat' },
              ],
            },
            {
              exPhrase: 'Was ziehst du morgen an?',
              translation: 'What will you wear tomorrow?',
              usedNewWords: [{ word: 'morgen', meaning: 'tomorrow' }],
            },
            {
              exPhrase: 'Sie hat ein weißes Hemd an.',
              translation: 'She is wearing a white shirt.',
              usedNewWords: [
                { word: 'anhaben', meaning: 'to have on' },
                { word: 'weißes', meaning: 'white' },
                { word: 'Hemd', meaning: 'shirt' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '天冷了，穿上外套吧。',
              romanized: 'Tiān lěng le, chuānshang wàitào ba.',
              translation: "It's cold, so put on a coat.",
              usedNewWords: [
                { word: '冷', meaning: 'cold' },
                { word: '外套', meaning: 'coat' },
              ],
            },
            {
              exPhrase: '你明天穿什么？',
              romanized: 'Nǐ míngtiān chuān shénme?',
              translation: 'What will you wear tomorrow?',
              usedNewWords: [{ word: '明天', meaning: 'tomorrow' }],
            },
            {
              exPhrase: '她穿着一件白衬衫。',
              romanized: 'Tā chuānzhe yī jiàn bái chènshān.',
              translation: 'She is wearing a white shirt.',
              usedNewWords: [
                { word: '着', meaning: '(ongoing state)' },
                { word: '件', meaning: '(measure word for clothes)' },
                { word: '白', meaning: 'white' },
                { word: '衬衫', meaning: 'shirt' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Fa freddo, indossa un cappotto.',
              translation: "It's cold, so put on a coat.",
              usedNewWords: [
                { word: 'freddo', meaning: 'cold' },
                { word: 'cappotto', meaning: 'coat' },
              ],
            },
            {
              exPhrase: 'Cosa indossi domani?',
              translation: 'What will you wear tomorrow?',
              usedNewWords: [{ word: 'domani', meaning: 'tomorrow' }],
            },
            {
              exPhrase: 'Lei indossa una camicia bianca.',
              translation: 'She is wearing a white shirt.',
              usedNewWords: [
                { word: 'camicia', meaning: 'shirt' },
                { word: 'bianca', meaning: 'white' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '추우니까 코트를 입으세요.',
              romanized: 'chuunikka koteureul ibeuseyo.',
              translation: "It's cold, so put on a coat.",
              usedNewWords: [
                { word: '추우니까', meaning: "because it's cold" },
                { word: '코트를', meaning: 'coat (object)' },
              ],
            },
            {
              exPhrase: '내일 뭐 입을 거예요?',
              romanized: 'naeil mwo ibeul geoyeyo?',
              translation: 'What will you wear tomorrow?',
              usedNewWords: [
                { word: '내일', meaning: 'tomorrow' },
                { word: '뭐', meaning: 'what' },
              ],
            },
            {
              exPhrase: '지은 씨는 하얀 셔츠를 입고 있어요.',
              romanized: 'jieun ssineun hayan syeocheureul ipgo isseoyo.',
              translation: 'Jieun is wearing a white shirt.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '하얀', meaning: 'white' },
                { word: '셔츠를', meaning: 'shirt (object)' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '寒いからコートを着てください。',
              romanized: 'Samui kara kooto wo kite kudasai.',
              translation: "It's cold, so put on a coat.",
              usedNewWords: [
                { word: '寒い', meaning: 'cold' },
                { word: 'コート', meaning: 'coat' },
              ],
            },
            {
              exPhrase: '明日は何を着ますか？',
              romanized: 'Ashita wa nani wo kimasu ka?',
              translation: 'What will you wear tomorrow?',
              usedNewWords: [{ word: '明日', meaning: 'tomorrow' }],
            },
            {
              exPhrase: '由美さんは白いシャツを着ています。',
              romanized: 'Yumi-san wa shiroi shatsu wo kiteimasu.',
              translation: 'Yumi is wearing a white shirt.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '白い', meaning: 'white' },
                { word: 'シャツ', meaning: 'shirt' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'Hace frío, ponte un abrigo.',
              translation: "It's cold, so put on a coat.",
              usedNewWords: [
                { word: 'hace frío', meaning: "it's cold" },
                { word: 'ponerse', meaning: 'to put on' },
                { word: 'abrigo', meaning: 'coat' },
              ],
            },
            {
              exPhrase: '¿Qué vas a llevar mañana?',
              translation: 'What will you wear tomorrow?',
              usedNewWords: [{ word: 'mañana', meaning: 'tomorrow' }],
            },
            {
              exPhrase: 'Ella lleva una camisa blanca.',
              translation: 'She is wearing a white shirt.',
              usedNewWords: [
                { word: 'camisa', meaning: 'shirt' },
                { word: 'blanca', meaning: 'white' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'dr-rest',
      word: 'Rest',
      head: 'Rest',
      tail: {
        translation: {
          DE: 'sich ausruhen',
          CN: '休息',
          IT: 'riposare',
          KR: '쉬다',
          JP: '休む',
          ES: 'descansar',
        },
        pronunciation: { CN: 'xiūxi', KR: 'swida', JP: 'yasumu' },
        examples: {
          DE: [
            {
              exPhrase: 'Ruh dich ein bisschen aus.',
              translation: 'Rest a little.',
              usedNewWords: [{ word: 'ein bisschen', meaning: 'a little' }],
            },
            {
              exPhrase: 'Am Wochenende ruhe ich mich zu Hause aus.',
              translation: 'I rest at home on weekends.',
              usedNewWords: [
                { word: 'Wochenende', meaning: 'weekend' },
                { word: 'zu Hause', meaning: 'at home' },
              ],
            },
            {
              exPhrase: 'Ruhen wir uns zehn Minuten aus.',
              translation: "Let's rest for ten minutes.",
              usedNewWords: [
                { word: 'zehn', meaning: 'ten' },
                { word: 'Minuten', meaning: 'minutes' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '休息一下吧。',
              romanized: 'Xiūxi yīxià ba.',
              translation: 'Rest a little.',
              usedNewWords: [],
            },
            {
              exPhrase: '周末我在家休息。',
              romanized: 'Zhōumò wǒ zài jiā xiūxi.',
              translation: 'I rest at home on weekends.',
              usedNewWords: [
                { word: '周末', meaning: 'weekend' },
                { word: '家', meaning: 'home' },
              ],
            },
            {
              exPhrase: '我们休息十分钟吧。',
              romanized: 'Wǒmen xiūxi shí fēnzhōng ba.',
              translation: "Let's rest for ten minutes.",
              usedNewWords: [
                { word: '十', meaning: 'ten' },
                { word: '分钟', meaning: 'minute(s)' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: "Riposati un po'.",
              translation: 'Rest a little.',
              usedNewWords: [],
            },
            {
              exPhrase: 'Nel fine settimana riposo a casa.',
              translation: 'I rest at home on weekends.',
              usedNewWords: [
                { word: 'fine settimana', meaning: 'weekend' },
                { word: 'casa', meaning: 'home' },
              ],
            },
            {
              exPhrase: 'Riposiamoci dieci minuti.',
              translation: "Let's rest for ten minutes.",
              usedNewWords: [
                { word: 'dieci', meaning: 'ten' },
                { word: 'minuti', meaning: 'minutes' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '좀 쉬세요.',
              romanized: 'jom swiseyo.',
              translation: 'Rest a little.',
              usedNewWords: [],
            },
            {
              exPhrase: '주말에는 집에서 쉬어요.',
              romanized: 'jumareneun jibeseo swieoyo.',
              translation: 'I rest at home on weekends.',
              usedNewWords: [
                { word: '주말', meaning: 'weekend' },
                { word: '집에서', meaning: 'at home' },
              ],
            },
            {
              exPhrase: '십 분 동안 쉬어요.',
              romanized: 'sip bun dongan swieoyo.',
              translation: "Let's rest for ten minutes.",
              usedNewWords: [
                { word: '십', meaning: 'ten' },
                { word: '분', meaning: 'minute(s)' },
                { word: '동안', meaning: 'for (a period)' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '少し休んでください。',
              romanized: 'Sukoshi yasunde kudasai.',
              translation: 'Rest a little.',
              usedNewWords: [{ word: '少し', meaning: 'a little' }],
            },
            {
              exPhrase: '週末は家で休みます。',
              romanized: 'Shuumatsu wa ie de yasumimasu.',
              translation: 'I rest at home on weekends.',
              usedNewWords: [
                { word: '週末', meaning: 'weekend' },
                { word: '家', meaning: 'home' },
              ],
            },
            {
              exPhrase: '十分休みましょう。',
              romanized: 'Juppun yasumimashou.',
              translation: "Let's rest for ten minutes.",
              usedNewWords: [{ word: '十分', meaning: 'ten minutes' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Descansa un poco.',
              translation: 'Rest a little.',
              usedNewWords: [{ word: 'un poco', meaning: 'a little' }],
            },
            {
              exPhrase: 'Los fines de semana descanso en casa.',
              translation: 'I rest at home on weekends.',
              usedNewWords: [
                { word: 'fines de semana', meaning: 'weekends' },
                { word: 'en casa', meaning: 'at home' },
              ],
            },
            {
              exPhrase: 'Descansemos diez minutos.',
              translation: "Let's rest for ten minutes.",
              usedNewWords: [
                { word: 'diez', meaning: 'ten' },
                { word: 'minutos', meaning: 'minutes' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'dr-open',
      word: 'Open',
      head: 'Open',
      tail: {
        translation: {
          DE: 'öffnen',
          CN: '打开',
          IT: 'aprire',
          KR: '열다',
          JP: '開ける',
          ES: 'abrir',
        },
        pronunciation: { CN: 'dǎkāi', KR: 'yeolda', JP: 'akeru' },
        examples: {
          DE: [
            {
              exPhrase: 'Können Sie das Fenster öffnen?',
              translation: 'Could you open the window?',
              usedNewWords: [{ word: 'Fenster', meaning: 'window' }],
            },
            {
              exPhrase: 'Der Laden öffnet um neun Uhr.',
              translation: 'The shop opens at nine.',
              usedNewWords: [
                { word: 'Laden', meaning: 'shop' },
                { word: 'neun', meaning: 'nine' },
                { word: 'Uhr', meaning: "o'clock" },
              ],
            },
            {
              exPhrase: 'Öffne die Tür nicht.',
              translation: "Don't open the door.",
              usedNewWords: [
                { word: 'Tür', meaning: 'door' },
                { word: 'nicht', meaning: 'not' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '你能打开窗户吗？',
              romanized: 'Nǐ néng dǎkāi chuānghu ma?',
              translation: 'Could you open the window?',
              usedNewWords: [{ word: '窗户', meaning: 'window' }],
            },
            {
              exPhrase: '商店九点开门。',
              romanized: 'Shāngdiàn jiǔ diǎn kāimén.',
              translation: 'The shop opens at nine.',
              usedNewWords: [
                { word: '商店', meaning: 'shop' },
                { word: '九', meaning: 'nine' },
                { word: '开门', meaning: 'open (for business)' },
              ],
            },
            {
              exPhrase: '不要开门。',
              romanized: 'Bùyào kāimén.',
              translation: "Don't open the door.",
              usedNewWords: [
                { word: '不要', meaning: "don't" },
                { word: '门', meaning: 'door' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Puoi aprire la finestra?',
              translation: 'Could you open the window?',
              usedNewWords: [{ word: 'finestra', meaning: 'window' }],
            },
            {
              exPhrase: 'Il negozio apre alle nove.',
              translation: 'The shop opens at nine.',
              usedNewWords: [
                { word: 'negozio', meaning: 'shop' },
                { word: 'nove', meaning: 'nine' },
              ],
            },
            {
              exPhrase: 'Non aprire la porta.',
              translation: "Don't open the door.",
              usedNewWords: [{ word: 'porta', meaning: 'door' }],
            },
          ],
          KR: [
            {
              exPhrase: '창문 좀 열어 줄래요?',
              romanized: 'changmun jom yeoreo jullaeyo?',
              translation: 'Could you open the window?',
              usedNewWords: [{ word: '창문', meaning: 'window' }],
            },
            {
              exPhrase: '가게는 아홉 시에 문을 열어요.',
              romanized: 'gageneun ahop sie muneul yeoreoyo.',
              translation: 'The shop opens at nine.',
              usedNewWords: [
                { word: '가게', meaning: 'shop' },
                { word: '아홉 시', meaning: "nine o'clock" },
                { word: '문을', meaning: 'door (object)' },
              ],
            },
            {
              exPhrase: '문을 열지 마세요.',
              romanized: 'muneul yeolji maseyo.',
              translation: "Don't open the door.",
              usedNewWords: [{ word: '-지 마세요', meaning: "please don't" }],
            },
          ],
          JP: [
            {
              exPhrase: '窓を開けてもらえますか？',
              romanized: 'Mado wo akete moraemasu ka?',
              translation: 'Could you open the window?',
              usedNewWords: [{ word: '窓', meaning: 'window' }],
            },
            {
              exPhrase: '店は九時に開きます。',
              romanized: 'Mise wa kuji ni akimasu.',
              translation: 'The shop opens at nine.',
              usedNewWords: [
                { word: '店', meaning: 'shop' },
                { word: '九時', meaning: "nine o'clock" },
                { word: '開く', meaning: 'to open (by itself)' },
              ],
            },
            {
              exPhrase: 'ドアを開けないでください。',
              romanized: 'Doa wo akenaide kudasai.',
              translation: "Don't open the door.",
              usedNewWords: [{ word: 'ドア', meaning: 'door' }],
            },
          ],
          ES: [
            {
              exPhrase: '¿Puedes abrir la ventana?',
              translation: 'Could you open the window?',
              usedNewWords: [{ word: 'ventana', meaning: 'window' }],
            },
            {
              exPhrase: 'La tienda abre a las nueve.',
              translation: 'The shop opens at nine.',
              usedNewWords: [
                { word: 'tienda', meaning: 'shop' },
                { word: 'a las nueve', meaning: 'at nine' },
              ],
            },
            {
              exPhrase: 'No abras la puerta.',
              translation: "Don't open the door.",
              usedNewWords: [{ word: 'puerta', meaning: 'door' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'dr-close',
      word: 'Close',
      head: 'Close',
      tail: {
        translation: {
          DE: 'schließen',
          CN: '关',
          IT: 'chiudere',
          KR: '닫다',
          JP: '閉める',
          ES: 'cerrar',
        },
        pronunciation: { CN: 'guān', KR: 'datda', JP: 'shimeru' },
        examples: {
          DE: [
            {
              exPhrase: 'Bitte schließen Sie die Tür.',
              translation: 'Please close the door.',
              usedNewWords: [],
            },
            {
              exPhrase: 'Die Bank schließt um vier Uhr.',
              translation: 'The bank closes at four.',
              usedNewWords: [
                { word: 'Bank', meaning: 'bank' },
                { word: 'vier', meaning: 'four' },
              ],
            },
            {
              exPhrase: 'Hast du das Fenster geschlossen?',
              translation: 'Did you close the window?',
              usedNewWords: [],
            },
          ],
          CN: [
            {
              exPhrase: '请关门。',
              romanized: 'Qǐng guānmén.',
              translation: 'Please close the door.',
              usedNewWords: [],
            },
            {
              exPhrase: '银行四点关门。',
              romanized: 'Yínháng sì diǎn guānmén.',
              translation: 'The bank closes at four.',
              usedNewWords: [
                { word: '银行', meaning: 'bank' },
                { word: '四', meaning: 'four' },
              ],
            },
            {
              exPhrase: '你关窗户了吗？',
              romanized: 'Nǐ guān chuānghu le ma?',
              translation: 'Did you close the window?',
              usedNewWords: [],
            },
          ],
          IT: [
            {
              exPhrase: 'Chiudi la porta, per favore.',
              translation: 'Please close the door.',
              usedNewWords: [],
            },
            {
              exPhrase: 'La banca chiude alle quattro.',
              translation: 'The bank closes at four.',
              usedNewWords: [
                { word: 'banca', meaning: 'bank' },
                { word: 'quattro', meaning: 'four' },
              ],
            },
            {
              exPhrase: 'Hai chiuso la finestra?',
              translation: 'Did you close the window?',
              usedNewWords: [],
            },
          ],
          KR: [
            {
              exPhrase: '문 좀 닫아 주세요.',
              romanized: 'mun jom dada juseyo.',
              translation: 'Please close the door.',
              usedNewWords: [],
            },
            {
              exPhrase: '은행은 네 시에 문을 닫아요.',
              romanized: 'eunhaengeun ne sie muneul dadayo.',
              translation: 'The bank closes at four.',
              usedNewWords: [
                { word: '은행', meaning: 'bank' },
                { word: '네 시', meaning: "four o'clock" },
              ],
            },
            {
              exPhrase: '창문 닫았어요?',
              romanized: 'changmun dadasseoyo?',
              translation: 'Did you close the window?',
              usedNewWords: [],
            },
          ],
          JP: [
            {
              exPhrase: 'ドアを閉めてください。',
              romanized: 'Doa wo shimete kudasai.',
              translation: 'Please close the door.',
              usedNewWords: [],
            },
            {
              exPhrase: '銀行は四時に閉まります。',
              romanized: 'Ginkou wa yoji ni shimarimasu.',
              translation: 'The bank closes at four.',
              usedNewWords: [
                { word: '銀行', meaning: 'bank' },
                { word: '四時', meaning: "four o'clock" },
                { word: '閉まる', meaning: 'to close (by itself)' },
              ],
            },
            {
              exPhrase: '窓を閉めましたか？',
              romanized: 'Mado wo shimemashita ka?',
              translation: 'Did you close the window?',
              usedNewWords: [],
            },
          ],
          ES: [
            {
              exPhrase: 'Cierra la puerta, por favor.',
              translation: 'Please close the door.',
              usedNewWords: [{ word: 'puerta', meaning: 'door' }],
            },
            {
              exPhrase: 'El banco cierra a las cuatro.',
              translation: 'The bank closes at four.',
              usedNewWords: [
                { word: 'banco', meaning: 'bank' },
                { word: 'a las cuatro', meaning: 'at four' },
              ],
            },
            {
              exPhrase: '¿Has cerrado la ventana?',
              translation: 'Did you close the window?',
              usedNewWords: [{ word: 'ventana', meaning: 'window' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
  ],
}
