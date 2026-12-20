import type { FlashcardsType } from '@/assets/Flashcards/Flashcards.type'

export const foodAndTaste: FlashcardsType<'verb'> = {
  id: 'foodandtaste',
  kind: 'verb',
  cards: [
    {
      id: 'ft-delicious',
      word: 'Delicious',
      head: 'Delicious',
      tail: {
        translation: {
          DE: 'lecker',
          CN: '好吃',
          IT: 'buono',
          KR: '맛있다',
          JP: '美味しい',
          ES: 'delicioso',
        },
        pronunciation: { CN: 'hǎochī', KR: 'masitda', JP: 'oishii' },
        examples: {
          DE: [
            {
              exPhrase: 'Das ist richtig lecker!',
              translation: 'This is really delicious!',
              usedNewWords: [{ word: 'richtig', meaning: 'really' }],
            },
            {
              exPhrase: 'Das sieht lecker aus.',
              translation: 'That looks delicious.',
              usedNewWords: [
                { word: 'sieht … aus', meaning: 'looks, from aussehen' },
              ],
            },
            {
              exPhrase: 'Kennst du hier in der Nähe ein gutes Restaurant?',
              translation: 'Do you know a good restaurant near here?',
              usedNewWords: [
                { word: 'in der Nähe', meaning: 'nearby' },
                { word: 'gut', meaning: 'good' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '这个真好吃！',
              romanized: 'Zhège zhēn hǎochī!',
              translation: 'This is really good!',
              usedNewWords: [{ word: '真', meaning: 'really' }],
            },
            {
              exPhrase: '看起来很好吃。',
              romanized: 'Kàn qǐlái hěn hǎochī.',
              translation: 'It looks delicious.',
              usedNewWords: [{ word: '看起来', meaning: 'look, seem' }],
            },
            {
              exPhrase: '这附近有什么好吃的？',
              romanized: 'Zhè fùjìn yǒu shénme hǎochī de?',
              translation: 'Is there anything good to eat around here?',
              usedNewWords: [
                { word: '附近', meaning: 'nearby' },
                { word: '好吃的', meaning: 'something tasty' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'È buonissimo!',
              translation: "It's delicious!",
              usedNewWords: [
                { word: '-issimo', meaning: 'very (added to an adjective)' },
              ],
            },
            {
              exPhrase: "Che buono! Chi l'ha fatto?",
              translation: 'This is so good! Who made it?',
              usedNewWords: [
                { word: 'Chi', meaning: 'who' },
                { word: 'fatto', meaning: 'made' },
              ],
            },
            {
              exPhrase: 'Conosci un ristorante buono qui vicino?',
              translation: 'Do you know a good restaurant near here?',
              usedNewWords: [{ word: 'qui vicino', meaning: 'near here' }],
            },
          ],
          KR: [
            {
              exPhrase: '이거 진짜 맛있어요!',
              romanized: 'igeo jinjja masisseoyo!',
              translation: 'This is really delicious!',
              usedNewWords: [
                { word: '이거', meaning: 'this' },
                { word: '진짜', meaning: 'really' },
              ],
            },
            {
              exPhrase: '맛있어 보여요.',
              romanized: 'masisseo boyeoyo.',
              translation: 'It looks delicious.',
              usedNewWords: [{ word: '-어 보여요', meaning: 'look (seem)' }],
            },
            {
              exPhrase: '이 근처에 맛있는 집 있어요?',
              romanized: 'i geuncheo-e masinneun jip isseoyo?',
              translation: 'Is there a good place to eat around here?',
              usedNewWords: [
                { word: '근처', meaning: 'nearby' },
                {
                  word: '맛있는 집',
                  meaning: 'a good restaurant (lit. tasty house)',
                },
              ],
            },
          ],
          JP: [
            {
              exPhrase: 'これ、めっちゃ美味しい！',
              romanized: 'Kore, meccha oishii!',
              translation: 'This is super tasty!',
              usedNewWords: [
                { word: 'めっちゃ', meaning: 'super, really (casual)' },
              ],
            },
            {
              exPhrase: '美味しそう！',
              romanized: 'Oishisou!',
              translation: 'That looks delicious!',
              usedNewWords: [{ word: '〜そう', meaning: 'looks …' }],
            },
            {
              exPhrase: 'この辺に美味しいお店ありますか？',
              romanized: 'Kono hen ni oishii omise arimasu ka?',
              translation: 'Is there a good restaurant around here?',
              usedNewWords: [
                { word: 'この辺', meaning: 'around here' },
                { word: 'お店', meaning: 'shop, restaurant' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: '¡Está delicioso!',
              translation: "It's delicious!",
              usedNewWords: [],
            },
            {
              exPhrase: '¡Qué rico! ¿Quién lo ha hecho?',
              translation: 'This is so good! Who made it?',
              usedNewWords: [
                { word: 'rico', meaning: 'tasty' },
                { word: 'hecho', meaning: 'made' },
              ],
            },
            {
              exPhrase: '¿Conoces un buen restaurante cerca de aquí?',
              translation: 'Do you know a good restaurant near here?',
              usedNewWords: [
                { word: 'conocer', meaning: 'to know' },
                { word: 'cerca de aquí', meaning: 'near here' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ft-sweet',
      word: 'Sweet',
      head: 'Sweet',
      tail: {
        translation: {
          DE: 'süß',
          CN: '甜',
          IT: 'dolce',
          KR: '달다',
          JP: '甘い',
          ES: 'dulce',
        },
        pronunciation: { CN: 'tián', KR: 'dalda', JP: 'amai' },
        examples: {
          DE: [
            {
              exPhrase: 'Der Kuchen ist mir zu süß.',
              translation: 'This cake is too sweet for me.',
              usedNewWords: [
                { word: 'Kuchen', meaning: 'cake' },
                { word: 'zu', meaning: 'too' },
              ],
            },
            {
              exPhrase: 'Ich hätte Lust auf was Süßes.',
              translation: 'I feel like something sweet.',
              usedNewWords: [
                { word: 'Lust haben auf', meaning: 'feel like (having)' },
              ],
            },
            {
              exPhrase: 'Ist das sehr süß?',
              translation: 'Is it very sweet?',
              usedNewWords: [{ word: 'sehr', meaning: 'very' }],
            },
          ],
          CN: [
            {
              exPhrase: '这个蛋糕太甜了。',
              romanized: 'Zhège dàngāo tài tián le.',
              translation: 'This cake is too sweet.',
              usedNewWords: [{ word: '蛋糕', meaning: 'cake' }],
            },
            {
              exPhrase: '我想吃点甜的。',
              romanized: 'Wǒ xiǎng chī diǎn tián de.',
              translation: 'I feel like eating something sweet.',
              usedNewWords: [
                { word: '想', meaning: 'want to' },
                { word: '甜的', meaning: 'something sweet' },
              ],
            },
            {
              exPhrase: '少糖，不要太甜。',
              romanized: 'Shǎo táng, búyào tài tián.',
              translation: 'Less sugar, not too sweet please.',
              usedNewWords: [
                { word: '少糖', meaning: 'less sugar' },
                { word: '不要', meaning: "don't (want)" },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Questa torta è troppo dolce per me.',
              translation: 'This cake is too sweet for me.',
              usedNewWords: [
                { word: 'torta', meaning: 'cake' },
                { word: 'troppo', meaning: 'too' },
              ],
            },
            {
              exPhrase: 'Ho voglia di qualcosa di dolce.',
              translation: 'I feel like something sweet.',
              usedNewWords: [{ word: 'avere voglia di', meaning: 'feel like' }],
            },
            {
              exPhrase: 'È molto dolce?',
              translation: 'Is it very sweet?',
              usedNewWords: [{ word: 'molto', meaning: 'very' }],
            },
          ],
          KR: [
            {
              exPhrase: '이 케이크 너무 달아요.',
              romanized: 'i keikeu neomu darayo.',
              translation: 'This cake is too sweet.',
              usedNewWords: [{ word: '케이크', meaning: 'cake' }],
            },
            {
              exPhrase: '단 거 먹고 싶어요.',
              romanized: 'dan geo meokgo sipeoyo.',
              translation: 'I want something sweet.',
              usedNewWords: [
                { word: '단 거', meaning: 'something sweet' },
                { word: '-고 싶어요', meaning: 'want to' },
              ],
            },
            {
              exPhrase: '덜 달게 해 주세요.',
              romanized: 'deol dalge hae juseyo.',
              translation: 'Please make it less sweet.',
              usedNewWords: [
                { word: '덜', meaning: 'less' },
                { word: '해 주세요', meaning: 'please make it' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: 'このケーキ、ちょっと甘すぎる。',
              romanized: 'Kono keeki, chotto amasugiru.',
              translation: 'This cake is a bit too sweet.',
              usedNewWords: [{ word: '〜すぎる', meaning: 'too …' }],
            },
            {
              exPhrase: '甘いものが食べたい。',
              romanized: 'Amai mono ga tabetai.',
              translation: 'I want something sweet.',
              usedNewWords: [
                { word: 'もの', meaning: 'thing' },
                { word: '食べたい', meaning: 'want to eat' },
              ],
            },
            {
              exPhrase: '甘さ控えめでお願いします。',
              romanized: 'Amasa hikaeme de onegaishimasu.',
              translation: 'Less sweet, please.',
              usedNewWords: [{ word: '控えめ', meaning: 'go easy on, less' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Esta tarta es demasiado dulce para mí.',
              translation: 'This cake is too sweet for me.',
              usedNewWords: [
                { word: 'tarta', meaning: 'cake' },
                { word: 'demasiado', meaning: 'too' },
              ],
            },
            {
              exPhrase: 'Me apetece algo dulce.',
              translation: 'I feel like something sweet.',
              usedNewWords: [{ word: 'apetecer', meaning: 'to feel like' }],
            },
            {
              exPhrase: '¿Es muy dulce?',
              translation: 'Is it very sweet?',
              usedNewWords: [{ word: 'muy', meaning: 'very' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ft-spicy',
      word: 'Spicy',
      head: 'Spicy',
      tail: {
        translation: {
          DE: 'scharf',
          CN: '辣',
          IT: 'piccante',
          KR: '맵다',
          JP: '辛い',
          ES: 'picante',
        },
        pronunciation: { CN: 'là', KR: 'maepda', JP: 'karai' },
        examples: {
          DE: [
            {
              exPhrase: 'Ist das scharf?',
              translation: 'Is this spicy?',
              usedNewWords: [],
            },
            {
              exPhrase: 'Bitte nicht so scharf.',
              translation: 'Not too spicy, please.',
              usedNewWords: [{ word: 'nicht so', meaning: 'not so' }],
            },
            {
              exPhrase: 'Ich vertrage kein scharfes Essen.',
              translation: "I can't handle spicy food.",
              usedNewWords: [
                { word: 'vertragen', meaning: 'handle, tolerate (food)' },
                { word: 'Essen', meaning: 'food' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '这个辣不辣？',
              romanized: 'Zhège là bu là?',
              translation: 'Is this spicy?',
              usedNewWords: [{ word: '辣不辣', meaning: 'spicy or not' }],
            },
            {
              exPhrase: '少放点辣，谢谢。',
              romanized: 'Shǎo fàng diǎn là, xièxie.',
              translation: 'Go easy on the spice, thanks.',
              usedNewWords: [{ word: '少放', meaning: 'put in less' }],
            },
            {
              exPhrase: '我不太能吃辣。',
              romanized: 'Wǒ bú tài néng chī là.',
              translation: "I can't really handle spicy food.",
              usedNewWords: [
                { word: '不太', meaning: 'not really' },
                { word: '能', meaning: 'can' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'È piccante?',
              translation: 'Is it spicy?',
              usedNewWords: [],
            },
            {
              exPhrase: 'Non troppo piccante, per favore.',
              translation: 'Not too spicy, please.',
              usedNewWords: [{ word: 'troppo', meaning: 'too' }],
            },
            {
              exPhrase: 'Non reggo il piccante.',
              translation: "I can't handle spicy food.",
              usedNewWords: [{ word: 'reggere', meaning: 'handle, take' }],
            },
          ],
          KR: [
            {
              exPhrase: '이거 매워요?',
              romanized: 'igeo maewoyo?',
              translation: 'Is this spicy?',
              usedNewWords: [{ word: '이거', meaning: 'this' }],
            },
            {
              exPhrase: '덜 맵게 해 주세요.',
              romanized: 'deol maepge hae juseyo.',
              translation: 'Please make it less spicy.',
              usedNewWords: [{ word: '덜', meaning: 'less' }],
            },
            {
              exPhrase: '저는 매운 거 잘 못 먹어요.',
              romanized: 'jeoneun maeun geo jal mot meogeoyo.',
              translation: "I can't really handle spicy food.",
              usedNewWords: [
                { word: '매운 거', meaning: 'spicy food' },
                { word: '잘 못', meaning: 'not well' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: 'これ、辛いですか？',
              romanized: 'Kore, karai desu ka?',
              translation: 'Is this spicy?',
              usedNewWords: [],
            },
            {
              exPhrase: '辛くしないでください。',
              romanized: 'Karaku shinaide kudasai.',
              translation: "Please don't make it spicy.",
              usedNewWords: [
                { word: '〜しないでください', meaning: "please don't …" },
              ],
            },
            {
              exPhrase: '辛いものはあまり得意じゃないです。',
              romanized: 'Karai mono wa amari tokui ja nai desu.',
              translation: "I'm not great with spicy food.",
              usedNewWords: [
                { word: 'あまり', meaning: 'not very' },
                { word: '得意', meaning: 'good at' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: '¿Es picante?',
              translation: 'Is it spicy?',
              usedNewWords: [],
            },
            {
              exPhrase: 'No muy picante, por favor.',
              translation: 'Not too spicy, please.',
              usedNewWords: [{ word: 'muy', meaning: 'very / too' }],
            },
            {
              exPhrase: 'No aguanto el picante.',
              translation: "I can't handle spicy food.",
              usedNewWords: [
                { word: 'aguantar', meaning: 'to handle / to stand' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ft-salty',
      word: 'Salty',
      head: 'Salty',
      tail: {
        translation: {
          DE: 'salzig',
          CN: '咸',
          IT: 'salato',
          KR: '짜다',
          JP: 'しょっぱい',
          ES: 'salado',
        },
        pronunciation: { CN: 'xián', KR: 'jjada', JP: 'shoppai' },
        examples: {
          DE: [
            {
              exPhrase: 'Die Suppe ist ein bisschen zu salzig.',
              translation: 'The soup is a bit too salty.',
              usedNewWords: [
                { word: 'Suppe', meaning: 'soup' },
                { word: 'ein bisschen', meaning: 'a bit' },
              ],
            },
            {
              exPhrase: 'Ich hätte Lust auf was Salziges.',
              translation: "I'm craving something salty.",
              usedNewWords: [
                { word: 'Lust haben auf', meaning: 'feel like (having)' },
              ],
            },
            {
              exPhrase: 'Ist das nicht zu salzig?',
              translation: "Isn't that too salty?",
              usedNewWords: [],
            },
          ],
          CN: [
            {
              exPhrase: '这个汤有点咸。',
              romanized: 'Zhège tāng yǒudiǎn xián.',
              translation: 'This soup is a little salty.',
              usedNewWords: [{ word: '汤', meaning: 'soup' }],
            },
            {
              exPhrase: '我比较喜欢吃咸的。',
              romanized: 'Wǒ bǐjiào xǐhuan chī xián de.',
              translation: 'I prefer salty food.',
              usedNewWords: [{ word: '比较', meaning: 'rather, more' }],
            },
            {
              exPhrase: '太咸了，给我一杯水吧。',
              romanized: 'Tài xián le, gěi wǒ yì bēi shuǐ ba.',
              translation: "It's too salty, give me a glass of water.",
              usedNewWords: [{ word: '一杯水', meaning: 'a glass of water' }],
            },
          ],
          IT: [
            {
              exPhrase: "La zuppa è un po' troppo salata.",
              translation: 'The soup is a bit too salty.',
              usedNewWords: [
                { word: 'zuppa', meaning: 'soup' },
                { word: "un po'", meaning: 'a bit' },
              ],
            },
            {
              exPhrase: 'Preferisco il salato al dolce.',
              translation: 'I prefer salty food to sweet.',
              usedNewWords: [{ word: 'preferire', meaning: 'prefer' }],
            },
            {
              exPhrase: 'Non è troppo salato?',
              translation: "Isn't it too salty?",
              usedNewWords: [],
            },
          ],
          KR: [
            {
              exPhrase: '국이 좀 짜요.',
              romanized: 'gugi jom jjayo.',
              translation: 'The soup is a little salty.',
              usedNewWords: [{ word: '국', meaning: 'soup' }],
            },
            {
              exPhrase: '짠 음식은 별로 안 좋아해요.',
              romanized: 'jjan eumsigeun byeollo an joahaeyo.',
              translation: "I don't really like salty food.",
              usedNewWords: [
                { word: '음식', meaning: 'food' },
                { word: '별로', meaning: 'not really' },
              ],
            },
            {
              exPhrase: '너무 짜서 물 좀 주세요.',
              romanized: 'neomu jjaseo mul jom juseyo.',
              translation: "It's too salty, could I get some water?",
              usedNewWords: [{ word: '물', meaning: 'water' }],
            },
          ],
          JP: [
            {
              exPhrase: 'このスープ、ちょっとしょっぱい。',
              romanized: 'Kono suupu, chotto shoppai.',
              translation: 'This soup is a bit salty.',
              usedNewWords: [{ word: 'スープ', meaning: 'soup' }],
            },
            {
              exPhrase: 'しょっぱいものが食べたくなってきた。',
              romanized: 'Shoppai mono ga tabetaku natte kita.',
              translation: "I'm starting to crave something salty.",
              usedNewWords: [
                { word: '食べたくなる', meaning: 'start wanting to eat' },
              ],
            },
            {
              exPhrase: 'しょっぱすぎて、水が欲しい。',
              romanized: 'Shoppasugite, mizu ga hoshii.',
              translation: 'It was so salty I need water.',
              usedNewWords: [{ word: '欲しい', meaning: 'want' }],
            },
          ],
          ES: [
            {
              exPhrase: 'La sopa está un poco salada.',
              translation: 'The soup is a bit salty.',
              usedNewWords: [
                { word: 'sopa', meaning: 'soup' },
                { word: 'un poco', meaning: 'a bit' },
              ],
            },
            {
              exPhrase: 'Prefiero lo salado a lo dulce.',
              translation: 'I prefer salty food to sweet.',
              usedNewWords: [
                { word: 'preferir', meaning: 'to prefer' },
                { word: 'dulce', meaning: 'sweet' },
              ],
            },
            {
              exPhrase: '¿No está demasiado salado?',
              translation: "Isn't it too salty?",
              usedNewWords: [{ word: 'demasiado', meaning: 'too' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ft-hot',
      word: 'Hot (food)',
      head: 'Hot (food)',
      tail: {
        translation: {
          DE: 'heiß',
          CN: '热',
          IT: 'caldo',
          KR: '뜨겁다',
          JP: '熱い',
          ES: 'caliente',
        },
        pronunciation: { CN: 'rè', KR: 'tteugeopda', JP: 'atsui' },
        examples: {
          DE: [
            {
              exPhrase: 'Vorsicht, das ist heiß!',
              translation: "Careful, it's hot!",
              usedNewWords: [{ word: 'Vorsicht', meaning: 'careful' }],
            },
            {
              exPhrase: 'Einen heißen Tee, bitte.',
              translation: 'A hot tea, please.',
              usedNewWords: [{ word: 'Tee', meaning: 'tea' }],
            },
            {
              exPhrase: 'Die Suppe ist noch zu heiß.',
              translation: 'The soup is still too hot.',
              usedNewWords: [{ word: 'noch', meaning: 'still' }],
            },
          ],
          CN: [
            {
              exPhrase: '小心，很烫！',
              romanized: 'Xiǎoxīn, hěn tàng!',
              translation: "Careful, it's hot!",
              usedNewWords: [
                { word: '小心', meaning: 'careful' },
                { word: '烫', meaning: 'burning hot (to the touch)' },
              ],
            },
            {
              exPhrase: '我要一杯热咖啡。',
              romanized: 'Wǒ yào yì bēi rè kāfēi.',
              translation: "I'd like a hot coffee.",
              usedNewWords: [
                { word: '要', meaning: 'want, would like' },
                { word: '咖啡', meaning: 'coffee' },
              ],
            },
            {
              exPhrase: '多喝点热水。',
              romanized: 'Duō hē diǎn rè shuǐ.',
              translation: 'Drink some hot water.',
              usedNewWords: [
                { word: '喝', meaning: 'drink' },
                { word: '热水', meaning: 'hot water' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Attenzione, scotta!',
              translation: "Careful, it's hot!",
              usedNewWords: [{ word: 'scottare', meaning: 'be burning hot' }],
            },
            {
              exPhrase: 'Un tè caldo, per favore.',
              translation: 'A hot tea, please.',
              usedNewWords: [{ word: 'tè', meaning: 'tea' }],
            },
            {
              exPhrase: 'La zuppa è ancora troppo calda.',
              translation: 'The soup is still too hot.',
              usedNewWords: [{ word: 'ancora', meaning: 'still' }],
            },
          ],
          KR: [
            {
              exPhrase: '조심하세요, 뜨거워요!',
              romanized: 'josimhaseyo, tteugeowoyo!',
              translation: "Careful, it's hot!",
              usedNewWords: [{ word: '조심하다', meaning: 'be careful' }],
            },
            {
              exPhrase: '따뜻한 아메리카노 한 잔 주세요.',
              romanized: 'ttatteuthan amerikano han jan juseyo.',
              translation: 'One hot americano, please.',
              usedNewWords: [
                { word: '따뜻한', meaning: 'warm, hot (for drinks at cafés)' },
                { word: '한 잔', meaning: 'one cup' },
              ],
            },
            {
              exPhrase: '국이 아직 너무 뜨거워요.',
              romanized: 'gugi ajik neomu tteugeowoyo.',
              translation: 'The soup is still too hot.',
              usedNewWords: [{ word: '아직', meaning: 'still' }],
            },
          ],
          JP: [
            {
              exPhrase: '熱いから気をつけて。',
              romanized: 'Atsui kara ki o tsukete.',
              translation: "It's hot, so be careful.",
              usedNewWords: [{ word: '気をつけて', meaning: 'be careful' }],
            },
            {
              exPhrase: 'ホットコーヒーをください。',
              romanized: 'Hotto koohii o kudasai.',
              translation: 'A hot coffee, please.',
              usedNewWords: [{ word: 'ホット', meaning: 'hot (for drinks)' }],
            },
            {
              exPhrase: 'まだ熱くて飲めない。',
              romanized: 'Mada atsukute nomenai.',
              translation: "It's still too hot to drink.",
              usedNewWords: [{ word: '飲めない', meaning: "can't drink" }],
            },
          ],
          ES: [
            {
              exPhrase: '¡Cuidado, que quema!',
              translation: "Careful, it's hot!",
              usedNewWords: [
                { word: 'cuidado', meaning: 'careful' },
                { word: 'quemar', meaning: 'to burn' },
              ],
            },
            {
              exPhrase: 'Un té caliente, por favor.',
              translation: 'A hot tea, please.',
              usedNewWords: [{ word: 'té', meaning: 'tea' }],
            },
            {
              exPhrase: 'La sopa todavía está demasiado caliente.',
              translation: 'The soup is still too hot.',
              usedNewWords: [
                { word: 'sopa', meaning: 'soup' },
                { word: 'todavía', meaning: 'still' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'ft-cold',
      word: 'Cold (food)',
      head: 'Cold (food)',
      tail: {
        translation: {
          DE: 'kalt',
          CN: '凉',
          IT: 'freddo',
          KR: '차갑다',
          JP: '冷たい',
          ES: 'frío',
        },
        pronunciation: { CN: 'liáng', KR: 'chagapda', JP: 'tsumetai' },
        examples: {
          DE: [
            {
              exPhrase: 'Ein kaltes Bier, bitte.',
              translation: 'A cold beer, please.',
              usedNewWords: [{ word: 'Bier', meaning: 'beer' }],
            },
            {
              exPhrase: 'Iss schnell, sonst wird es kalt.',
              translation: "Eat up, or it'll get cold.",
              usedNewWords: [
                { word: 'sonst', meaning: 'otherwise' },
                { word: 'wird', meaning: 'gets, becomes' },
              ],
            },
            {
              exPhrase: 'Hast du was Kaltes zu trinken?',
              translation: 'Do you have something cold to drink?',
              usedNewWords: [{ word: 'trinken', meaning: 'drink' }],
            },
          ],
          CN: [
            {
              exPhrase: '菜都凉了，快吃吧。',
              romanized: 'Cài dōu liáng le, kuài chī ba.',
              translation: 'The food is getting cold, eat up.',
              usedNewWords: [
                { word: '菜', meaning: 'dish, food' },
                { word: '快', meaning: 'quickly' },
              ],
            },
            {
              exPhrase: '给我一杯冰水。',
              romanized: 'Gěi wǒ yì bēi bīng shuǐ.',
              translation: 'A glass of ice water, please.',
              usedNewWords: [{ word: '冰水', meaning: 'ice water' }],
            },
            {
              exPhrase: '有冰的吗？',
              romanized: 'Yǒu bīng de ma?',
              translation: 'Do you have any cold ones?',
              usedNewWords: [{ word: '冰的', meaning: 'a cold (chilled) one' }],
            },
          ],
          IT: [
            {
              exPhrase: 'Una birra fredda, per favore.',
              translation: 'A cold beer, please.',
              usedNewWords: [{ word: 'birra', meaning: 'beer' }],
            },
            {
              exPhrase: 'Mangia, sennò si fredda!',
              translation: "Eat, or it'll get cold!",
              usedNewWords: [
                { word: 'sennò', meaning: 'otherwise' },
                { word: 'freddarsi', meaning: 'get cold' },
              ],
            },
            {
              exPhrase: 'Hai qualcosa di freddo da bere?',
              translation: 'Do you have anything cold to drink?',
              usedNewWords: [{ word: 'da bere', meaning: 'to drink' }],
            },
          ],
          KR: [
            {
              exPhrase: '차가운 물 좀 주세요.',
              romanized: 'chagaun mul jom juseyo.',
              translation: 'Could I have some cold water?',
              usedNewWords: [{ word: '물', meaning: 'water' }],
            },
            {
              exPhrase: '아이스 아메리카노 한 잔 주세요.',
              romanized: 'aiseu amerikano han jan juseyo.',
              translation: 'One iced americano, please.',
              usedNewWords: [{ word: '아이스', meaning: 'iced' }],
            },
            {
              exPhrase: '식기 전에 드세요.',
              romanized: 'sikgi jeone deuseyo.',
              translation: 'Eat it before it gets cold.',
              usedNewWords: [
                { word: '식다', meaning: 'get cold (food)' },
                { word: '드세요', meaning: 'please eat (polite)' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '冷たい水をください。',
              romanized: 'Tsumetai mizu o kudasai.',
              translation: 'Cold water, please.',
              usedNewWords: [{ word: '水', meaning: 'water' }],
            },
            {
              exPhrase: '冷たいものが飲みたい。',
              romanized: 'Tsumetai mono ga nomitai.',
              translation: 'I want something cold to drink.',
              usedNewWords: [{ word: '飲みたい', meaning: 'want to drink' }],
            },
            {
              exPhrase: '早く食べないと冷めちゃうよ。',
              romanized: 'Hayaku tabenai to samechau yo.',
              translation: "Eat quickly or it'll get cold.",
              usedNewWords: [{ word: '冷める', meaning: 'get cold (food)' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Una cerveza fría, por favor.',
              translation: 'A cold beer, please.',
              usedNewWords: [{ word: 'cerveza', meaning: 'beer' }],
            },
            {
              exPhrase: '¡Come, que se enfría!',
              translation: "Eat, or it'll get cold!",
              usedNewWords: [{ word: 'enfriarse', meaning: 'to get cold' }],
            },
            {
              exPhrase: '¿Tienes algo frío para beber?',
              translation: 'Do you have anything cold to drink?',
              usedNewWords: [
                { word: 'algo', meaning: 'something / anything' },
                { word: 'beber', meaning: 'to drink' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
  ],
}
