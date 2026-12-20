import type { FlashcardsType } from '@/assets/Flashcards/Flashcards.type'

export const howIFeel: FlashcardsType<'verb'> = {
  id: 'howifeel',
  kind: 'verb',
  cards: [
    {
      id: 'hf-tired',
      word: 'Tired',
      head: 'Tired',
      tail: {
        translation: {
          DE: 'müde',
          CN: '累',
          IT: 'stanco',
          KR: '피곤하다',
          JP: '疲れた',
          ES: 'cansado',
        },
        pronunciation: { CN: 'lèi', KR: 'pigonhada', JP: 'tsukareta' },
        examples: {
          DE: [
            {
              exPhrase: 'Ich bin total müde.',
              translation: "I'm completely exhausted.",
              usedNewWords: [{ word: 'total', meaning: 'totally, completely' }],
            },
            {
              exPhrase: 'Bist du müde? Du siehst müde aus.',
              translation: 'Are you tired? You look tired.',
              usedNewWords: [
                { word: 'siehst … aus', meaning: 'look (seem), from aussehen' },
              ],
            },
            {
              exPhrase: 'Ich bin zu müde zum Kochen.',
              translation: "I'm too tired to cook.",
              usedNewWords: [
                { word: 'zu', meaning: 'too' },
                { word: 'zum Kochen', meaning: 'to cook' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '我今天好累。',
              romanized: 'Wǒ jīntiān hǎo lèi.',
              translation: "I'm so tired today.",
              usedNewWords: [
                { word: '好', meaning: 'so, really (before an adjective)' },
              ],
            },
            {
              exPhrase: '你看起来很累。',
              romanized: 'Nǐ kàn qǐlái hěn lèi.',
              translation: 'You look tired.',
              usedNewWords: [{ word: '看起来', meaning: 'look, seem' }],
            },
            {
              exPhrase: '我太累了，不想做饭。',
              romanized: 'Wǒ tài lèi le, bù xiǎng zuò fàn.',
              translation: "I'm too tired to cook.",
              usedNewWords: [
                { word: '太…了', meaning: 'too …' },
                { word: '做饭', meaning: 'cook' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Sono stanco morto.',
              translation: "I'm dead tired.",
              usedNewWords: [
                { word: 'stanca', meaning: 'tired (said by a woman)' },
                { word: 'morto', meaning: 'dead' },
              ],
            },
            {
              exPhrase: 'Sei stanco? Hai una faccia stanca.',
              translation: 'Are you tired? You look tired.',
              usedNewWords: [{ word: 'faccia', meaning: 'face' }],
            },
            {
              exPhrase: 'Sono troppo stanco per cucinare.',
              translation: "I'm too tired to cook.",
              usedNewWords: [
                { word: 'troppo', meaning: 'too' },
                { word: 'per cucinare', meaning: 'to cook' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '오늘 너무 피곤해요.',
              romanized: 'oneul neomu pigonhaeyo.',
              translation: "I'm so tired today.",
              usedNewWords: [{ word: '너무', meaning: 'so, too' }],
            },
            {
              exPhrase: '피곤해 보여요. 괜찮아요?',
              romanized: 'pigonhae boyeoyo. gwaenchanayo?',
              translation: 'You look tired. Are you okay?',
              usedNewWords: [
                { word: '-아/어 보여요', meaning: 'look (seem)' },
                { word: '괜찮아요', meaning: 'okay, fine' },
              ],
            },
            {
              exPhrase: '피곤해서 일찍 잘게요.',
              romanized: 'pigonhaeseo iljjik jalgeyo.',
              translation: "I'm tired, so I'll go to bed early.",
              usedNewWords: [
                { word: '-아서/어서', meaning: 'so, because' },
                { word: '일찍', meaning: 'early' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '今日はすごく疲れた。',
              romanized: 'Kyou wa sugoku tsukareta.',
              translation: "I'm really tired today.",
              usedNewWords: [{ word: 'すごく', meaning: 'really, very' }],
            },
            {
              exPhrase: '疲れてる？大丈夫？',
              romanized: 'Tsukareteru? Daijoubu?',
              translation: 'Are you tired? Are you okay?',
              usedNewWords: [{ word: '大丈夫', meaning: 'okay, all right' }],
            },
            {
              exPhrase: '疲れたから、今日は早く寝る。',
              romanized: 'Tsukareta kara, kyou wa hayaku neru.',
              translation: "I'm tired, so I'm going to bed early tonight.",
              usedNewWords: [
                { word: 'から', meaning: 'so, because' },
                { word: '早く', meaning: 'early' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'Estoy muerto de cansancio.',
              translation: "I'm dead tired.",
              usedNewWords: [
                { word: 'muerto', meaning: 'dead' },
                { word: 'cansancio', meaning: 'tiredness' },
              ],
            },
            {
              exPhrase: '¿Estás cansado? Tienes cara de cansado.',
              translation: 'Are you tired? You look tired.',
              usedNewWords: [
                { word: 'tener cara de', meaning: 'to look (+ adjective)' },
              ],
            },
            {
              exPhrase: 'Estoy demasiado cansado para cocinar.',
              translation: "I'm too tired to cook.",
              usedNewWords: [
                { word: 'demasiado', meaning: 'too' },
                { word: 'cocinar', meaning: 'to cook' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'hf-hungry',
      word: 'Hungry',
      head: 'Hungry',
      tail: {
        translation: {
          DE: 'hungrig',
          CN: '饿',
          IT: 'avere fame',
          KR: '배고프다',
          JP: 'お腹が空いた',
          ES: 'tener hambre',
        },
        pronunciation: { CN: 'è', KR: 'baegopeuda', JP: 'onaka ga suita' },
        examples: {
          DE: [
            {
              exPhrase: 'Ich habe Hunger. Lass uns was essen.',
              translation: "I'm hungry. Let's eat something.",
              usedNewWords: [
                { word: 'Hunger haben', meaning: 'to be hungry' },
                { word: 'Lass uns', meaning: "let's" },
              ],
            },
            {
              exPhrase: 'Bist du hungrig?',
              translation: 'Are you hungry?',
              usedNewWords: [{ word: 'Bist du', meaning: 'are you' }],
            },
            {
              exPhrase: 'Ich habe noch keinen Hunger.',
              translation: "I'm not hungry yet.",
              usedNewWords: [{ word: 'noch kein', meaning: 'not … yet' }],
            },
          ],
          CN: [
            {
              exPhrase: '我饿了，我们去吃饭吧。',
              romanized: 'Wǒ è le, wǒmen qù chīfàn ba.',
              translation: "I'm hungry, let's go eat.",
              usedNewWords: [
                { word: '吃饭', meaning: 'eat (a meal)' },
                { word: '吧', meaning: "let's (at the end of a suggestion)" },
              ],
            },
            {
              exPhrase: '你饿不饿？',
              romanized: 'Nǐ è bu è?',
              translation: 'Are you hungry?',
              usedNewWords: [{ word: '饿不饿', meaning: 'hungry or not' }],
            },
            {
              exPhrase: '我还不饿。',
              romanized: 'Wǒ hái bú è.',
              translation: "I'm not hungry yet.",
              usedNewWords: [{ word: '还', meaning: 'still, yet' }],
            },
          ],
          IT: [
            {
              exPhrase: 'Ho fame, mangiamo qualcosa?',
              translation: "I'm hungry, shall we eat something?",
              usedNewWords: [{ word: 'qualcosa', meaning: 'something' }],
            },
            {
              exPhrase: 'Hai fame?',
              translation: 'Are you hungry?',
              usedNewWords: [{ word: 'Hai', meaning: 'you have' }],
            },
            {
              exPhrase: 'Non ho ancora fame.',
              translation: "I'm not hungry yet.",
              usedNewWords: [{ word: 'ancora', meaning: 'yet, still' }],
            },
          ],
          KR: [
            {
              exPhrase: '배고파요. 뭐 먹으러 가요.',
              romanized: 'baegopayo. mwo meogeureo gayo.',
              translation: "I'm hungry. Let's go eat something.",
              usedNewWords: [
                { word: '뭐', meaning: 'something, what' },
                { word: '-으러 가요', meaning: "let's go (to do)" },
              ],
            },
            {
              exPhrase: '배 안 고파요?',
              romanized: 'bae an gopayo?',
              translation: "Aren't you hungry?",
              usedNewWords: [{ word: '안', meaning: 'not' }],
            },
            {
              exPhrase: '아직 배 안 고파요.',
              romanized: 'ajik bae an gopayo.',
              translation: "I'm not hungry yet.",
              usedNewWords: [{ word: '아직', meaning: 'yet, still' }],
            },
          ],
          JP: [
            {
              exPhrase: 'お腹空いた。何か食べに行こう。',
              romanized: 'Onaka suita. Nanika tabe ni ikou.',
              translation: "I'm hungry. Let's go eat something.",
              usedNewWords: [
                { word: '何か', meaning: 'something' },
                { word: '〜に行こう', meaning: "let's go (to do)" },
              ],
            },
            {
              exPhrase: 'お腹空いてない？',
              romanized: 'Onaka suitenai?',
              translation: "Aren't you hungry?",
              usedNewWords: [{ word: '〜てない', meaning: 'not …' }],
            },
            {
              exPhrase: 'まだお腹空いてない。',
              romanized: 'Mada onaka suitenai.',
              translation: "I'm not hungry yet.",
              usedNewWords: [{ word: 'まだ', meaning: 'yet, still' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Tengo hambre, ¿comemos algo?',
              translation: "I'm hungry, shall we eat something?",
              usedNewWords: [
                { word: 'comer', meaning: 'to eat' },
                { word: 'algo', meaning: 'something' },
              ],
            },
            {
              exPhrase: '¿Tienes hambre?',
              translation: 'Are you hungry?',
              usedNewWords: [],
            },
            {
              exPhrase: 'Todavía no tengo hambre.',
              translation: "I'm not hungry yet.",
              usedNewWords: [{ word: 'todavía', meaning: 'yet / still' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'hf-full',
      word: 'Full',
      head: 'Full',
      tail: {
        translation: {
          DE: 'satt',
          CN: '饱',
          IT: 'pieno',
          KR: '배부르다',
          JP: 'お腹いっぱい',
          ES: 'lleno',
        },
        pronunciation: { CN: 'bǎo', KR: 'baebureuda', JP: 'onaka ippai' },
        examples: {
          DE: [
            {
              exPhrase: 'Nein danke, ich bin satt.',
              translation: "No thanks, I'm full.",
              usedNewWords: [{ word: 'Nein danke', meaning: 'no thanks' }],
            },
            {
              exPhrase: 'Ich bin so satt, ich kann nicht mehr.',
              translation: "I'm so full, I can't eat any more.",
              usedNewWords: [{ word: 'nicht mehr', meaning: 'no more' }],
            },
            {
              exPhrase: 'Bist du schon satt?',
              translation: 'Are you full already?',
              usedNewWords: [{ word: 'schon', meaning: 'already' }],
            },
          ],
          CN: [
            {
              exPhrase: '我吃饱了，谢谢。',
              romanized: 'Wǒ chī bǎo le, xièxie.',
              translation: "I'm full, thanks.",
              usedNewWords: [{ word: '吃饱', meaning: 'eat your fill' }],
            },
            {
              exPhrase: '太饱了，吃不下了。',
              romanized: 'Tài bǎo le, chī bu xià le.',
              translation: "I'm so full, I can't eat any more.",
              usedNewWords: [{ word: '吃不下', meaning: "can't eat any more" }],
            },
            {
              exPhrase: '你吃饱了吗？',
              romanized: 'Nǐ chī bǎo le ma?',
              translation: 'Did you get enough to eat?',
              usedNewWords: [
                { word: '吗', meaning: '(turns it into a question)' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'No grazie, sono pieno.',
              translation: "No thanks, I'm full.",
              usedNewWords: [
                { word: 'piena', meaning: 'full (said by a woman)' },
              ],
            },
            {
              exPhrase: 'Ho mangiato troppo, non ce la faccio più.',
              translation: "I ate too much, I can't eat another bite.",
              usedNewWords: [
                { word: 'troppo', meaning: 'too much' },
                {
                  word: 'non ce la faccio più',
                  meaning: "I can't manage any more",
                },
              ],
            },
            {
              exPhrase: 'Sei già pieno?',
              translation: 'Are you full already?',
              usedNewWords: [{ word: 'già', meaning: 'already' }],
            },
          ],
          KR: [
            {
              exPhrase: '배불러요. 잘 먹었습니다.',
              romanized: 'baebulleoyo. jal meogeotseumnida.',
              translation: "I'm full. Thank you for the meal.",
              usedNewWords: [
                {
                  word: '잘 먹었습니다',
                  meaning: 'thank you for the meal (said after eating)',
                },
              ],
            },
            {
              exPhrase: '너무 배불러서 더 못 먹겠어요.',
              romanized: 'neomu baebulleoseo deo mot meokgesseoyo.',
              translation: "I'm so full I can't eat any more.",
              usedNewWords: [
                { word: '더', meaning: 'more' },
                { word: '못', meaning: "can't" },
              ],
            },
            {
              exPhrase: '벌써 배불러요?',
              romanized: 'beolsseo baebulleoyo?',
              translation: "You're full already?",
              usedNewWords: [{ word: '벌써', meaning: 'already' }],
            },
          ],
          JP: [
            {
              exPhrase: 'もうお腹いっぱい。ごちそうさま。',
              romanized: 'Mou onaka ippai. Gochisousama.',
              translation: "I'm full. Thanks for the meal.",
              usedNewWords: [
                {
                  word: 'ごちそうさま',
                  meaning: 'thanks for the meal (said after eating)',
                },
              ],
            },
            {
              exPhrase: 'お腹いっぱいで、もう食べられない。',
              romanized: 'Onaka ippai de, mou taberarenai.',
              translation: "I'm so full I can't eat any more.",
              usedNewWords: [{ word: '食べられない', meaning: "can't eat" }],
            },
            {
              exPhrase: 'もうお腹いっぱいなの？',
              romanized: 'Mou onaka ippai na no?',
              translation: "You're full already?",
              usedNewWords: [{ word: 'もう', meaning: 'already' }],
            },
          ],
          ES: [
            {
              exPhrase: 'No, gracias, estoy lleno.',
              translation: "No thanks, I'm full.",
              usedNewWords: [{ word: 'gracias', meaning: 'thank you' }],
            },
            {
              exPhrase: 'He comido demasiado, no puedo más.',
              translation: "I ate too much, I can't eat another bite.",
              usedNewWords: [
                { word: 'demasiado', meaning: 'too much' },
                { word: 'no puedo más', meaning: "I can't (take) any more" },
              ],
            },
            {
              exPhrase: '¿Ya estás lleno?',
              translation: 'Are you full already?',
              usedNewWords: [{ word: 'ya', meaning: 'already' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'hf-busy',
      word: 'Busy',
      head: 'Busy',
      tail: {
        translation: {
          DE: 'beschäftigt',
          CN: '忙',
          IT: 'impegnato',
          KR: '바쁘다',
          JP: '忙しい',
          ES: 'ocupado',
        },
        pronunciation: { CN: 'máng', KR: 'bappeuda', JP: 'isogashii' },
        examples: {
          DE: [
            {
              exPhrase:
                'Ich bin gerade beschäftigt. Kann ich dich zurückrufen?',
              translation: "I'm busy right now. Can I call you back?",
              usedNewWords: [
                { word: 'gerade', meaning: 'right now' },
                { word: 'zurückrufen', meaning: 'call back' },
              ],
            },
            {
              exPhrase: 'Diese Woche bin ich echt beschäftigt.',
              translation: "I'm really busy this week.",
              usedNewWords: [
                { word: 'diese Woche', meaning: 'this week' },
                { word: 'echt', meaning: 'really' },
              ],
            },
            {
              exPhrase: 'Hast du morgen viel zu tun?',
              translation: 'Do you have a lot going on tomorrow?',
              usedNewWords: [
                { word: 'viel zu tun haben', meaning: 'have a lot to do' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '我现在有点忙，等一下给你打电话。',
              romanized:
                'Wǒ xiànzài yǒudiǎn máng, děng yíxià gěi nǐ dǎ diànhuà.',
              translation: "I'm a bit busy now, I'll call you in a bit.",
              usedNewWords: [
                { word: '有点', meaning: 'a bit' },
                { word: '等一下', meaning: 'in a moment' },
                { word: '打电话', meaning: 'make a phone call' },
              ],
            },
            {
              exPhrase: '这个星期我特别忙。',
              romanized: 'Zhège xīngqī wǒ tèbié máng.',
              translation: "I'm really busy this week.",
              usedNewWords: [
                { word: '星期', meaning: 'week' },
                { word: '特别', meaning: 'especially, really' },
              ],
            },
            {
              exPhrase: '你最近忙吗？',
              romanized: 'Nǐ zuìjìn máng ma?',
              translation: 'Have you been busy lately?',
              usedNewWords: [{ word: '最近', meaning: 'lately' }],
            },
          ],
          IT: [
            {
              exPhrase: 'Adesso sono impegnato, ti richiamo dopo.',
              translation: "I'm busy right now, I'll call you back later.",
              usedNewWords: [
                { word: 'ti richiamo', meaning: "I'll call you back" },
                { word: 'dopo', meaning: 'later' },
              ],
            },
            {
              exPhrase: 'Questa settimana ho tanto da fare.',
              translation: "I've got a lot to do this week.",
              usedNewWords: [
                { word: 'questa settimana', meaning: 'this week' },
                { word: 'tanto da fare', meaning: 'a lot to do' },
              ],
            },
            {
              exPhrase: 'Sei impegnato in questi giorni?',
              translation: 'Have you been busy these days?',
              usedNewWords: [
                { word: 'in questi giorni', meaning: 'these days' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '지금 좀 바빠요. 이따가 전화할게요.',
              romanized: 'jigeum jom bappayo. ittaga jeonhwahalgeyo.',
              translation: "I'm a bit busy right now. I'll call you later.",
              usedNewWords: [
                { word: '이따가', meaning: 'a little later' },
                { word: '전화할게요', meaning: "I'll call" },
              ],
            },
            {
              exPhrase: '이번 주는 정말 바빠요.',
              romanized: 'ibeon juneun jeongmal bappayo.',
              translation: "I'm really busy this week.",
              usedNewWords: [
                { word: '이번 주', meaning: 'this week' },
                { word: '정말', meaning: 'really' },
              ],
            },
            {
              exPhrase: '요즘 바빠요?',
              romanized: 'yojeum bappayo?',
              translation: 'Have you been busy these days?',
              usedNewWords: [{ word: '요즘', meaning: 'these days' }],
            },
          ],
          JP: [
            {
              exPhrase: '今ちょっと忙しいから、あとで電話するね。',
              romanized: 'Ima chotto isogashii kara, ato de denwa suru ne.',
              translation: "I'm a little busy now, so I'll call you later.",
              usedNewWords: [
                { word: 'ちょっと', meaning: 'a little' },
                { word: 'あとで', meaning: 'later' },
              ],
            },
            {
              exPhrase: '今週はすごく忙しい。',
              romanized: 'Konshuu wa sugoku isogashii.',
              translation: "I'm really busy this week.",
              usedNewWords: [{ word: '今週', meaning: 'this week' }],
            },
            {
              exPhrase: '最近忙しい？',
              romanized: 'Saikin isogashii?',
              translation: 'Have you been busy lately?',
              usedNewWords: [{ word: '最近', meaning: 'lately' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Ahora estoy ocupado, te llamo luego.',
              translation: "I'm busy right now, I'll call you back later.",
              usedNewWords: [
                { word: 'ahora', meaning: 'now' },
                { word: 'luego', meaning: 'later' },
              ],
            },
            {
              exPhrase: 'Esta semana tengo mucho que hacer.',
              translation: "I've got a lot to do this week.",
              usedNewWords: [
                { word: 'semana', meaning: 'week' },
                { word: 'mucho que hacer', meaning: 'a lot to do' },
              ],
            },
            {
              exPhrase: '¿Estás ocupado estos días?',
              translation: 'Have you been busy these days?',
              usedNewWords: [{ word: 'estos días', meaning: 'these days' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'hf-sick',
      word: 'Sick',
      head: 'Sick',
      tail: {
        translation: {
          DE: 'krank',
          CN: '不舒服',
          IT: 'malato',
          KR: '아프다',
          JP: '具合が悪い',
          ES: 'enfermo',
        },
        pronunciation: { CN: 'bù shūfu', KR: 'apeuda', JP: 'guai ga warui' },
        examples: {
          DE: [
            {
              exPhrase:
                'Ich fühle mich nicht gut. Ich glaube, ich werde krank.',
              translation: "I don't feel well. I think I'm getting sick.",
              usedNewWords: [
                { word: 'sich fühlen', meaning: 'to feel' },
                { word: 'werden', meaning: 'become, get' },
              ],
            },
            {
              exPhrase: 'Ich bin krank und bleibe heute zu Hause.',
              translation: "I'm sick, so I'm staying home today.",
              usedNewWords: [
                { word: 'zu Hause bleiben', meaning: 'stay home' },
              ],
            },
            {
              exPhrase: 'Mir ist schlecht.',
              translation: 'I feel sick (nauseous).',
              usedNewWords: [
                { word: 'schlecht', meaning: 'bad; sick to the stomach' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '我有点不舒服。',
              romanized: 'Wǒ yǒudiǎn bù shūfu.',
              translation: "I'm not feeling very well.",
              usedNewWords: [{ word: '有点', meaning: 'a bit' }],
            },
            {
              exPhrase: '我生病了，今天不去上班了。',
              romanized: 'Wǒ shēngbìng le, jīntiān bú qù shàngbān le.',
              translation: "I'm sick, so I'm not going to work today.",
              usedNewWords: [
                { word: '生病', meaning: 'get sick' },
                { word: '上班', meaning: 'go to work' },
              ],
            },
            {
              exPhrase: '你哪里不舒服？',
              romanized: 'Nǐ nǎlǐ bù shūfu?',
              translation: "What's wrong? Where does it hurt?",
              usedNewWords: [{ word: '哪里', meaning: 'where' }],
            },
          ],
          IT: [
            {
              exPhrase: 'Non mi sento bene.',
              translation: "I don't feel well.",
              usedNewWords: [
                { word: 'sentirsi', meaning: 'to feel' },
                { word: 'bene', meaning: 'well' },
              ],
            },
            {
              exPhrase: 'Sono malato, oggi resto a casa.',
              translation: "I'm sick, I'm staying home today.",
              usedNewWords: [{ word: 'restare a casa', meaning: 'stay home' }],
            },
            {
              exPhrase: 'Ho mal di testa.',
              translation: 'I have a headache.',
              usedNewWords: [{ word: 'mal di testa', meaning: 'headache' }],
            },
          ],
          KR: [
            {
              exPhrase: '몸이 좀 안 좋아요.',
              romanized: 'momi jom an joayo.',
              translation: "I'm not feeling well.",
              usedNewWords: [
                { word: '몸', meaning: 'body' },
                { word: '안 좋아요', meaning: 'not good' },
              ],
            },
            {
              exPhrase: '아파서 오늘 회사에 못 가요.',
              romanized: 'apaseo oneul hoesa-e mot gayo.',
              translation: "I'm sick, so I can't go to work today.",
              usedNewWords: [
                { word: '회사', meaning: 'company, work' },
                { word: '못', meaning: "can't" },
              ],
            },
            {
              exPhrase: '어디 아파요?',
              romanized: 'eodi apayo?',
              translation: 'Are you sick? Where does it hurt?',
              usedNewWords: [{ word: '어디', meaning: 'where; somewhere' }],
            },
          ],
          JP: [
            {
              exPhrase: 'ちょっと具合が悪いです。',
              romanized: 'Chotto guai ga warui desu.',
              translation: "I'm not feeling well.",
              usedNewWords: [{ word: 'ちょっと', meaning: 'a bit' }],
            },
            {
              exPhrase: '体調が悪いので、今日は休みます。',
              romanized: 'Taichou ga warui node, kyou wa yasumimasu.',
              translation: "I'm not feeling well, so I'll take today off.",
              usedNewWords: [
                { word: '体調', meaning: 'physical condition' },
                { word: '休みます', meaning: 'take the day off' },
              ],
            },
            {
              exPhrase: '大丈夫？どこか痛い？',
              romanized: 'Daijoubu? Dokoka itai?',
              translation: 'Are you okay? Does something hurt?',
              usedNewWords: [
                { word: 'どこか', meaning: 'somewhere' },
                { word: '痛い', meaning: 'hurts' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'No me encuentro bien.',
              translation: "I don't feel well.",
              usedNewWords: [
                { word: 'encontrarse', meaning: 'to feel (well / unwell)' },
              ],
            },
            {
              exPhrase: 'Estoy enfermo, hoy me quedo en casa.',
              translation: "I'm sick, I'm staying home today.",
              usedNewWords: [
                { word: 'quedarse', meaning: 'to stay' },
                { word: 'en casa', meaning: 'at home' },
              ],
            },
            {
              exPhrase: 'Me duele la cabeza.',
              translation: 'I have a headache.',
              usedNewWords: [
                { word: 'doler', meaning: 'to hurt' },
                { word: 'cabeza', meaning: 'head' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'hf-happy',
      word: 'Happy',
      head: 'Happy',
      tail: {
        translation: {
          DE: 'froh',
          CN: '开心',
          IT: 'contento',
          KR: '기쁘다',
          JP: '嬉しい',
          ES: 'contento',
        },
        pronunciation: { CN: 'kāixīn', KR: 'gippeuda', JP: 'ureshii' },
        examples: {
          DE: [
            {
              exPhrase: 'Ich bin froh, dass du da bist.',
              translation: "I'm glad you're here.",
              usedNewWords: [{ word: 'da', meaning: 'here, there' }],
            },
            {
              exPhrase: 'Ich freue mich so, dich zu sehen!',
              translation: "I'm so happy to see you!",
              usedNewWords: [
                { word: 'sich freuen', meaning: 'be happy, be glad' },
              ],
            },
            {
              exPhrase: 'Ich bin hier echt glücklich.',
              translation: "I'm really happy here.",
              usedNewWords: [{ word: 'glücklich', meaning: 'happy' }],
            },
          ],
          CN: [
            {
              exPhrase: '见到你真开心！',
              romanized: 'Jiàndào nǐ zhēn kāixīn!',
              translation: "I'm so happy to see you!",
              usedNewWords: [
                { word: '见到', meaning: 'see, meet' },
                { word: '真', meaning: 'really' },
              ],
            },
            {
              exPhrase: '今天玩得很开心。',
              romanized: 'Jīntiān wán de hěn kāixīn.',
              translation: 'I had a great time today.',
              usedNewWords: [{ word: '玩', meaning: 'have fun, hang out' }],
            },
            {
              exPhrase: '你开心就好。',
              romanized: 'Nǐ kāixīn jiù hǎo.',
              translation: "As long as you're happy, that's what matters.",
              usedNewWords: [
                { word: '就好', meaning: "that's all that matters" },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Sono contento di vederti!',
              translation: "I'm happy to see you!",
              usedNewWords: [
                { word: 'contenta', meaning: 'happy (said by a woman)' },
                { word: 'vederti', meaning: 'to see you' },
              ],
            },
            {
              exPhrase: 'Sono contento che tu sia qui.',
              translation: "I'm glad you're here.",
              usedNewWords: [{ word: 'che tu sia', meaning: 'that you are' }],
            },
            {
              exPhrase: 'Che bello! Sono proprio felice.',
              translation: "That's great! I'm really happy.",
              usedNewWords: [
                { word: 'Che bello!', meaning: "how nice! that's great!" },
                { word: 'felice', meaning: 'happy' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '만나서 너무 기뻐요!',
              romanized: 'mannaseo neomu gippeoyo!',
              translation: "I'm so happy to see you!",
              usedNewWords: [{ word: '만나서', meaning: 'meeting (you), so…' }],
            },
            {
              exPhrase: '그 말 들으니까 정말 기뻐요.',
              romanized: 'geu mal deureunikka jeongmal gippeoyo.',
              translation: "I'm really happy to hear that.",
              usedNewWords: [
                { word: '그 말', meaning: 'those words' },
                { word: '들으니까', meaning: 'hearing that' },
              ],
            },
            {
              exPhrase: '오늘 진짜 즐거웠어요.',
              romanized: 'oneul jinjja jeulgeowosseoyo.',
              translation: 'I had a really great time today.',
              usedNewWords: [
                { word: '즐겁다', meaning: 'be enjoyable, have a good time' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '会えて嬉しい！',
              romanized: 'Aete ureshii!',
              translation: "I'm happy to see you!",
              usedNewWords: [{ word: '会えて', meaning: 'getting to see you' }],
            },
            {
              exPhrase: 'そう言ってもらえると嬉しいです。',
              romanized: 'Sou itte moraeru to ureshii desu.',
              translation: "I'm happy to hear you say that.",
              usedNewWords: [
                {
                  word: '言ってもらえる',
                  meaning: 'have someone say (for you)',
                },
              ],
            },
            {
              exPhrase: '誘ってくれてありがとう。嬉しい！',
              romanized: 'Sasotte kurete arigatou. Ureshii!',
              translation: "Thanks for inviting me. I'm so happy!",
              usedNewWords: [{ word: '誘う', meaning: 'invite' }],
            },
          ],
          ES: [
            {
              exPhrase: '¡Qué contento estoy de verte!',
              translation: "I'm so happy to see you!",
              usedNewWords: [{ word: 'verte', meaning: 'to see you' }],
            },
            {
              exPhrase: 'Me alegro de que estés aquí.',
              translation: "I'm glad you're here.",
              usedNewWords: [{ word: 'alegrarse', meaning: 'to be glad' }],
            },
            {
              exPhrase: '¡Qué bien! Estoy muy feliz.',
              translation: "That's great! I'm really happy.",
              usedNewWords: [
                { word: '¡Qué bien!', meaning: "That's great!" },
                { word: 'feliz', meaning: 'happy' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
  ],
}
