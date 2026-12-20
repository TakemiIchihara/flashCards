import type { FlashcardsType } from '@/assets/Flashcards/Flashcards.type'

export const thingsAndPrices: FlashcardsType<'verb'> = {
  id: 'thingsandprices',
  kind: 'verb',
  cards: [
    {
      id: 'tp-expensive',
      word: 'Expensive',
      head: 'Expensive',
      tail: {
        translation: {
          DE: 'teuer',
          CN: '贵',
          IT: 'caro',
          KR: '비싸다',
          JP: '高い',
          ES: 'caro',
        },
        pronunciation: { CN: 'guì', KR: 'bissada', JP: 'takai' },
        examples: {
          DE: [
            {
              exPhrase: 'Das ist mir zu teuer.',
              translation: "That's too expensive for me.",
              usedNewWords: [{ word: 'mir', meaning: 'for me' }],
            },
            {
              exPhrase: 'Wie teuer ist das?',
              translation: 'How much is this?',
              usedNewWords: [{ word: 'wie', meaning: 'how' }],
            },
            {
              exPhrase: 'Hier ist alles so teuer!',
              translation: 'Everything is so expensive here!',
              usedNewWords: [{ word: 'alles', meaning: 'everything' }],
            },
          ],
          CN: [
            {
              exPhrase: '太贵了，能便宜一点吗？',
              romanized: 'Tài guì le, néng piányi yìdiǎn ma?',
              translation: "That's too expensive, can you go a bit cheaper?",
              usedNewWords: [
                { word: '便宜', meaning: 'cheap' },
                { word: '一点', meaning: 'a bit' },
              ],
            },
            {
              exPhrase: '这里的东西都好贵。',
              romanized: 'Zhèlǐ de dōngxi dōu hǎo guì.',
              translation: 'Everything here is so expensive.',
              usedNewWords: [
                { word: '东西', meaning: 'things' },
                { word: '都', meaning: 'all' },
              ],
            },
            {
              exPhrase: '不贵，挺划算的。',
              romanized: 'Bú guì, tǐng huásuàn de.',
              translation: "It's not expensive, it's actually a good deal.",
              usedNewWords: [
                { word: '挺', meaning: 'quite' },
                { word: '划算', meaning: 'good value' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'È troppo caro per me.',
              translation: "It's too expensive for me.",
              usedNewWords: [{ word: 'troppo', meaning: 'too' }],
            },
            {
              exPhrase: 'Quanto costa? Non è troppo caro?',
              translation: "How much is it? Isn't it too expensive?",
              usedNewWords: [
                { word: 'Quanto costa?', meaning: 'how much is it?' },
              ],
            },
            {
              exPhrase: 'Qui è tutto carissimo!',
              translation: 'Everything is super expensive here!',
              usedNewWords: [{ word: 'tutto', meaning: 'everything' }],
            },
          ],
          KR: [
            {
              exPhrase: '너무 비싸요. 좀 깎아 주세요.',
              romanized: 'neomu bissayo. jom kkakka juseyo.',
              translation: "It's too expensive. Could you give me a discount?",
              usedNewWords: [{ word: '깎다', meaning: 'lower the price' }],
            },
            {
              exPhrase: '여기는 다 비싸네요.',
              romanized: 'yeogineun da bissaneyo.',
              translation: 'Everything here is expensive, huh.',
              usedNewWords: [
                { word: '다', meaning: 'all, everything' },
                { word: '-네요', meaning: '(shows surprise)' },
              ],
            },
            {
              exPhrase: '생각보다 안 비싸요.',
              romanized: 'saenggakboda an bissayo.',
              translation: "It's not as expensive as I thought.",
              usedNewWords: [{ word: '생각보다', meaning: 'than I thought' }],
            },
          ],
          JP: [
            {
              exPhrase: 'ちょっと高いですね。',
              romanized: 'Chotto takai desu ne.',
              translation: "That's a bit expensive.",
              usedNewWords: [
                { word: '〜ね', meaning: "isn't it (soft ending)" },
              ],
            },
            {
              exPhrase: 'ここ、何でも高いね。',
              romanized: 'Koko, nandemo takai ne.',
              translation: "Everything's expensive here.",
              usedNewWords: [
                { word: '何でも', meaning: 'everything, anything' },
              ],
            },
            {
              exPhrase: '思ったより高くなかった。',
              romanized: 'Omotta yori takaku nakatta.',
              translation: "It wasn't as expensive as I thought.",
              usedNewWords: [{ word: '思ったより', meaning: 'than I thought' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Es demasiado caro para mí.',
              translation: "It's too expensive for me.",
              usedNewWords: [{ word: 'demasiado', meaning: 'too' }],
            },
            {
              exPhrase: '¿Cuánto cuesta? ¿No es demasiado caro?',
              translation: "How much is it? Isn't it too expensive?",
              usedNewWords: [
                { word: '¿Cuánto cuesta?', meaning: 'How much is it?' },
              ],
            },
            {
              exPhrase: '¡Aquí todo es carísimo!',
              translation: 'Everything is super expensive here!',
              usedNewWords: [
                { word: 'todo', meaning: 'everything' },
                { word: '-ísimo', meaning: 'super / very' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'tp-cheap',
      word: 'Cheap',
      head: 'Cheap',
      tail: {
        translation: {
          DE: 'günstig',
          CN: '便宜',
          IT: 'economico',
          KR: '싸다',
          JP: '安い',
          ES: 'barato',
        },
        pronunciation: { CN: 'piányi', KR: 'ssada', JP: 'yasui' },
        examples: {
          DE: [
            {
              exPhrase: 'Das ist echt günstig!',
              translation: "That's really cheap!",
              usedNewWords: [{ word: 'echt', meaning: 'really' }],
            },
            {
              exPhrase: 'Haben Sie das auch etwas günstiger?',
              translation: 'Do you have this a bit cheaper?',
              usedNewWords: [
                { word: 'etwas', meaning: 'a bit' },
                { word: 'günstiger', meaning: 'cheaper' },
              ],
            },
            {
              exPhrase: 'Wo kann man hier günstig essen?',
              translation: 'Where can you eat cheaply around here?',
              usedNewWords: [
                { word: 'man', meaning: 'one, you (people in general)' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '这个好便宜啊！',
              romanized: 'Zhège hǎo piányi a!',
              translation: 'This is so cheap!',
              usedNewWords: [
                { word: '啊', meaning: '(adds feeling to the sentence)' },
              ],
            },
            {
              exPhrase: '有没有便宜一点的？',
              romanized: 'Yǒu méiyǒu piányi yìdiǎn de?',
              translation: 'Do you have anything a bit cheaper?',
              usedNewWords: [
                { word: '有没有', meaning: 'is there / do you have' },
              ],
            },
            {
              exPhrase: '便宜一点吧！',
              romanized: 'Piányi yìdiǎn ba!',
              translation: 'Come on, give me a better price!',
              usedNewWords: [
                { word: '吧', meaning: '(makes it a suggestion)' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'È davvero economico!',
              translation: "It's really cheap!",
              usedNewWords: [{ word: 'davvero', meaning: 'really' }],
            },
            {
              exPhrase: 'Avete qualcosa di più economico?',
              translation: 'Do you have anything cheaper?',
              usedNewWords: [
                { word: 'Avete', meaning: 'do you (all) have' },
                { word: 'più', meaning: 'more' },
              ],
            },
            {
              exPhrase: 'Dove si mangia bene spendendo poco?',
              translation: 'Where can you eat well for cheap?',
              usedNewWords: [
                { word: 'spendere poco', meaning: 'spend little' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '와, 진짜 싸다!',
              romanized: 'wa, jinjja ssada!',
              translation: "Wow, that's really cheap!",
              usedNewWords: [{ word: '와', meaning: 'wow' }],
            },
            {
              exPhrase: '더 싼 거 있어요?',
              romanized: 'deo ssan geo isseoyo?',
              translation: 'Is there anything cheaper?',
              usedNewWords: [
                { word: '더', meaning: 'more' },
                { word: '거', meaning: 'thing' },
              ],
            },
            {
              exPhrase: '여기가 제일 싸요.',
              romanized: 'yeogiga jeil ssayo.',
              translation: 'This place is the cheapest.',
              usedNewWords: [{ word: '제일', meaning: 'the most' }],
            },
          ],
          JP: [
            {
              exPhrase: 'え、安い！',
              romanized: 'E, yasui!',
              translation: "Whoa, that's cheap!",
              usedNewWords: [{ word: 'え', meaning: 'whoa, huh' }],
            },
            {
              exPhrase: 'もう少し安いのはありますか？',
              romanized: 'Mou sukoshi yasui no wa arimasu ka?',
              translation: 'Do you have a slightly cheaper one?',
              usedNewWords: [
                { word: 'もう少し', meaning: 'a little more' },
                { word: 'の', meaning: 'one (thing)' },
              ],
            },
            {
              exPhrase: 'ここが一番安いよ。',
              romanized: 'Koko ga ichiban yasui yo.',
              translation: 'This place is the cheapest.',
              usedNewWords: [{ word: '一番', meaning: 'the most' }],
            },
          ],
          ES: [
            {
              exPhrase: '¡Es muy barato!',
              translation: "It's really cheap!",
              usedNewWords: [{ word: 'muy', meaning: 'very / really' }],
            },
            {
              exPhrase: '¿Tienen algo más barato?',
              translation: 'Do you have anything cheaper?',
              usedNewWords: [{ word: 'más', meaning: 'more' }],
            },
            {
              exPhrase: '¿Dónde se come bien y barato?',
              translation: 'Where can you eat well for cheap?',
              usedNewWords: [
                { word: 'dónde', meaning: 'where' },
                { word: 'se come', meaning: 'one eats / you eat' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'tp-big',
      word: 'Big',
      head: 'Big',
      tail: {
        translation: {
          DE: 'groß',
          CN: '大',
          IT: 'grande',
          KR: '크다',
          JP: '大きい',
          ES: 'grande',
        },
        pronunciation: { CN: 'dà', KR: 'keuda', JP: 'ookii' },
        examples: {
          DE: [
            {
              exPhrase: 'Haben Sie das eine Nummer größer?',
              translation: 'Do you have this one size bigger?',
              usedNewWords: [
                { word: 'eine Nummer', meaning: 'one size' },
                { word: 'größer', meaning: 'bigger' },
              ],
            },
            {
              exPhrase: 'Die Schuhe sind mir zu groß.',
              translation: 'These shoes are too big for me.',
              usedNewWords: [{ word: 'Schuhe', meaning: 'shoes' }],
            },
            {
              exPhrase: 'Einen großen Kaffee, bitte.',
              translation: 'A large coffee, please.',
              usedNewWords: [{ word: 'Kaffee', meaning: 'coffee' }],
            },
          ],
          CN: [
            {
              exPhrase: '有大一点的吗？',
              romanized: 'Yǒu dà yìdiǎn de ma?',
              translation: 'Do you have a bigger one?',
              usedNewWords: [{ word: '一点', meaning: 'a bit' }],
            },
            {
              exPhrase: '这双鞋太大了。',
              romanized: 'Zhè shuāng xié tài dà le.',
              translation: 'These shoes are too big.',
              usedNewWords: [
                { word: '双', meaning: 'pair' },
                { word: '鞋', meaning: 'shoes' },
              ],
            },
            {
              exPhrase: '我要大杯的。',
              romanized: 'Wǒ yào dà bēi de.',
              translation: "I'll take a large.",
              usedNewWords: [{ word: '大杯', meaning: 'large cup' }],
            },
          ],
          IT: [
            {
              exPhrase: "Ce l'ha una taglia più grande?",
              translation: 'Do you have it in a bigger size?',
              usedNewWords: [
                { word: 'taglia', meaning: 'size' },
                { word: 'più grande', meaning: 'bigger' },
              ],
            },
            {
              exPhrase: 'Queste scarpe mi stanno grandi.',
              translation: 'These shoes are too big on me.',
              usedNewWords: [
                { word: 'scarpe', meaning: 'shoes' },
                { word: 'stare grande', meaning: 'be too big on (someone)' },
              ],
            },
            {
              exPhrase: 'Che casa grande!',
              translation: 'What a big house!',
              usedNewWords: [{ word: 'casa', meaning: 'house' }],
            },
          ],
          KR: [
            {
              exPhrase: '더 큰 사이즈 있어요?',
              romanized: 'deo keun saijeu isseoyo?',
              translation: 'Do you have a bigger size?',
              usedNewWords: [{ word: '사이즈', meaning: 'size' }],
            },
            {
              exPhrase: '이 신발 좀 커요.',
              romanized: 'i sinbal jom keoyo.',
              translation: 'These shoes are a bit big.',
              usedNewWords: [{ word: '신발', meaning: 'shoes' }],
            },
            {
              exPhrase: '큰 걸로 주세요.',
              romanized: 'keun geollo juseyo.',
              translation: "I'll take the big one.",
              usedNewWords: [
                { word: '걸로', meaning: "(I'll go with) the one" },
              ],
            },
          ],
          JP: [
            {
              exPhrase: 'もう少し大きいサイズはありますか？',
              romanized: 'Mou sukoshi ookii saizu wa arimasu ka?',
              translation: 'Do you have a slightly bigger size?',
              usedNewWords: [{ word: 'サイズ', meaning: 'size' }],
            },
            {
              exPhrase: 'この靴、ちょっと大きい。',
              romanized: 'Kono kutsu, chotto ookii.',
              translation: 'These shoes are a little big.',
              usedNewWords: [{ word: '靴', meaning: 'shoes' }],
            },
            {
              exPhrase: '大きい方をください。',
              romanized: 'Ookii hou o kudasai.',
              translation: 'The bigger one, please.',
              usedNewWords: [{ word: '方', meaning: 'the one (of two)' }],
            },
          ],
          ES: [
            {
              exPhrase: '¿Lo tiene en una talla más grande?',
              translation: 'Do you have it in a bigger size?',
              usedNewWords: [{ word: 'talla', meaning: 'size' }],
            },
            {
              exPhrase: 'Estos zapatos me quedan grandes.',
              translation: 'These shoes are too big on me.',
              usedNewWords: [
                { word: 'zapatos', meaning: 'shoes' },
                {
                  word: 'quedar grande',
                  meaning: 'to be too big (on someone)',
                },
              ],
            },
            {
              exPhrase: '¡Qué casa tan grande!',
              translation: 'What a big house!',
              usedNewWords: [{ word: 'casa', meaning: 'house' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'tp-small',
      word: 'Small',
      head: 'Small',
      tail: {
        translation: {
          DE: 'klein',
          CN: '小',
          IT: 'piccolo',
          KR: '작다',
          JP: '小さい',
          ES: 'pequeño',
        },
        pronunciation: { CN: 'xiǎo', KR: 'jakda', JP: 'chiisai' },
        examples: {
          DE: [
            {
              exPhrase: 'Die Jacke ist mir zu klein.',
              translation: 'This jacket is too small for me.',
              usedNewWords: [{ word: 'Jacke', meaning: 'jacket' }],
            },
            {
              exPhrase: 'Ich nehme die kleine Portion.',
              translation: "I'll have the small portion.",
              usedNewWords: [
                { word: 'nehmen', meaning: 'take, have' },
                { word: 'Portion', meaning: 'portion' },
              ],
            },
            {
              exPhrase: 'Die Wohnung ist klein, aber gemütlich.',
              translation: 'The apartment is small but cozy.',
              usedNewWords: [
                { word: 'Wohnung', meaning: 'apartment' },
                { word: 'gemütlich', meaning: 'cozy' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '这件有点小，有大号的吗？',
              romanized: 'Zhè jiàn yǒudiǎn xiǎo, yǒu dàhào de ma?',
              translation: "This one's a bit small, do you have a large?",
              usedNewWords: [
                { word: '件', meaning: '(counter for clothes)' },
                { word: '大号', meaning: 'large size' },
              ],
            },
            {
              exPhrase: '我要小份的。',
              romanized: 'Wǒ yào xiǎo fèn de.',
              translation: "I'll have the small portion.",
              usedNewWords: [{ word: '份', meaning: 'portion' }],
            },
            {
              exPhrase: '我家很小，但是很舒服。',
              romanized: 'Wǒ jiā hěn xiǎo, dànshì hěn shūfu.',
              translation: 'My place is small but comfortable.',
              usedNewWords: [
                { word: '但是', meaning: 'but' },
                { word: '舒服', meaning: 'comfortable' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Questa giacca mi sta piccola.',
              translation: 'This jacket is too small on me.',
              usedNewWords: [{ word: 'giacca', meaning: 'jacket' }],
            },
            {
              exPhrase: 'Prendo la porzione piccola.',
              translation: "I'll have the small portion.",
              usedNewWords: [
                { word: 'prendere', meaning: 'take, have' },
                { word: 'porzione', meaning: 'portion' },
              ],
            },
            {
              exPhrase: "L'appartamento è piccolo ma accogliente.",
              translation: 'The apartment is small but cozy.',
              usedNewWords: [
                { word: 'appartamento', meaning: 'apartment' },
                { word: 'accogliente', meaning: 'cozy' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '이 옷 좀 작아요.',
              romanized: 'i ot jom jagayo.',
              translation: 'This is a bit small on me.',
              usedNewWords: [{ word: '옷', meaning: 'clothes' }],
            },
            {
              exPhrase: '작은 사이즈로 주세요.',
              romanized: 'jageun saijeuro juseyo.',
              translation: 'The small size, please.',
              usedNewWords: [{ word: '사이즈', meaning: 'size' }],
            },
            {
              exPhrase: '방은 작은데 깨끗해요.',
              romanized: 'bangeun jageunde kkaekkeuthaeyo.',
              translation: 'The room is small but clean.',
              usedNewWords: [
                { word: '방', meaning: 'room' },
                { word: '-은데', meaning: 'but' },
                { word: '깨끗하다', meaning: 'clean' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: 'このシャツ、ちょっと小さい。',
              romanized: 'Kono shatsu, chotto chiisai.',
              translation: 'This shirt is a little small.',
              usedNewWords: [{ word: 'シャツ', meaning: 'shirt' }],
            },
            {
              exPhrase: '小さいサイズでお願いします。',
              romanized: 'Chiisai saizu de onegaishimasu.',
              translation: 'Small size, please.',
              usedNewWords: [{ word: 'お願いします', meaning: 'please' }],
            },
            {
              exPhrase: '部屋は小さいけど、きれいです。',
              romanized: 'Heya wa chiisai kedo, kirei desu.',
              translation: 'The room is small but clean.',
              usedNewWords: [
                { word: 'けど', meaning: 'but' },
                { word: 'きれい', meaning: 'clean, pretty' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'Esta chaqueta me queda pequeña.',
              translation: 'This jacket is too small on me.',
              usedNewWords: [{ word: 'chaqueta', meaning: 'jacket' }],
            },
            {
              exPhrase: 'Quiero la ración pequeña.',
              translation: "I'll have the small portion.",
              usedNewWords: [{ word: 'ración', meaning: 'portion' }],
            },
            {
              exPhrase: 'El piso es pequeño pero acogedor.',
              translation: 'The apartment is small but cozy.',
              usedNewWords: [
                { word: 'piso', meaning: 'apartment' },
                { word: 'acogedor', meaning: 'cozy' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'tp-new',
      word: 'New',
      head: 'New',
      tail: {
        translation: {
          DE: 'neu',
          CN: '新',
          IT: 'nuovo',
          KR: '새',
          JP: '新しい',
          ES: 'nuevo',
        },
        pronunciation: { CN: 'xīn', KR: 'sae', JP: 'atarashii' },
        examples: {
          DE: [
            {
              exPhrase: 'Ist das neu? Sieht toll aus!',
              translation: 'Is that new? It looks great!',
              usedNewWords: [{ word: 'toll', meaning: 'great' }],
            },
            {
              exPhrase: 'Ich brauche ein neues Handy.',
              translation: 'I need a new phone.',
              usedNewWords: [
                { word: 'brauchen', meaning: 'need' },
                { word: 'Handy', meaning: 'cell phone' },
              ],
            },
            {
              exPhrase: "Was gibt's Neues?",
              translation: "What's new?",
              usedNewWords: [
                { word: "Was gibt's", meaning: "what is there, what's up" },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '这是新的吗？很好看！',
              romanized: 'Zhè shì xīn de ma? Hěn hǎokàn!',
              translation: 'Is that new? It looks great!',
              usedNewWords: [{ word: '好看', meaning: 'good-looking' }],
            },
            {
              exPhrase: '我想买个新手机。',
              romanized: 'Wǒ xiǎng mǎi gè xīn shǒujī.',
              translation: 'I want to buy a new phone.',
              usedNewWords: [{ word: '手机', meaning: 'cell phone' }],
            },
            {
              exPhrase: '你搬新家了吗？',
              romanized: 'Nǐ bān xīn jiā le ma?',
              translation: 'Did you move to a new place?',
              usedNewWords: [{ word: '搬家', meaning: 'move (house)' }],
            },
          ],
          IT: [
            {
              exPhrase: 'È nuovo? Ti sta benissimo!',
              translation: 'Is that new? It looks great on you!',
              usedNewWords: [{ word: 'stare bene a', meaning: 'look good on' }],
            },
            {
              exPhrase: 'Ho bisogno di un telefono nuovo.',
              translation: 'I need a new phone.',
              usedNewWords: [
                { word: 'avere bisogno di', meaning: 'need' },
                { word: 'telefono', meaning: 'phone' },
              ],
            },
            {
              exPhrase: "Che c'è di nuovo?",
              translation: "What's new?",
              usedNewWords: [{ word: "c'è", meaning: 'there is' }],
            },
          ],
          KR: [
            {
              exPhrase: '새 거예요? 예쁘네요!',
              romanized: 'sae geoyeyo? yeppeuneyo!',
              translation: "Is that new? It's pretty!",
              usedNewWords: [{ word: '예쁘다', meaning: 'pretty' }],
            },
            {
              exPhrase: '새 핸드폰 사고 싶어요.',
              romanized: 'sae haendeupon sago sipeoyo.',
              translation: 'I want to buy a new phone.',
              usedNewWords: [{ word: '핸드폰', meaning: 'cell phone' }],
            },
            {
              exPhrase: '새로 생긴 카페 가 봤어요?',
              romanized: 'saero saenggin kape ga bwasseoyo?',
              translation: 'Have you been to the new café?',
              usedNewWords: [
                { word: '새로 생기다', meaning: 'newly open' },
                { word: '가 봤어요', meaning: 'have been (to)' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: 'それ新しいの？いいね！',
              romanized: 'Sore atarashii no? Ii ne!',
              translation: 'Is that new? Nice!',
              usedNewWords: [{ word: 'いいね', meaning: 'nice' }],
            },
            {
              exPhrase: '新しいスマホが欲しい。',
              romanized: 'Atarashii sumaho ga hoshii.',
              translation: 'I want a new phone.',
              usedNewWords: [
                { word: 'スマホ', meaning: 'smartphone' },
                { word: '欲しい', meaning: 'want' },
              ],
            },
            {
              exPhrase: '駅前に新しいカフェができたよ。',
              romanized: 'Ekimae ni atarashii kafe ga dekita yo.',
              translation: 'A new café opened by the station.',
              usedNewWords: [
                { word: '駅前', meaning: 'in front of the station' },
                { word: 'できた', meaning: 'opened, was built' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: '¿Es nuevo? ¡Te queda genial!',
              translation: 'Is that new? It looks great on you!',
              usedNewWords: [
                {
                  word: 'quedar genial',
                  meaning: 'to look great (on someone)',
                },
              ],
            },
            {
              exPhrase: 'Necesito un móvil nuevo.',
              translation: 'I need a new phone.',
              usedNewWords: [
                { word: 'necesitar', meaning: 'to need' },
                { word: 'móvil', meaning: 'mobile phone' },
              ],
            },
            {
              exPhrase: '¿Qué hay de nuevo?',
              translation: "What's new?",
              usedNewWords: [],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'tp-old',
      word: 'Old (things)',
      head: 'Old (things)',
      tail: {
        translation: {
          DE: 'alt',
          CN: '旧',
          IT: 'vecchio',
          KR: '오래되다',
          JP: '古い',
          ES: 'viejo',
        },
        pronunciation: { CN: 'jiù', KR: 'oraedoeda', JP: 'furui' },
        examples: {
          DE: [
            {
              exPhrase: 'Mein Handy ist schon ziemlich alt.',
              translation: 'My phone is pretty old already.',
              usedNewWords: [{ word: 'ziemlich', meaning: 'pretty, quite' }],
            },
            {
              exPhrase: 'Das Gebäude ist sehr alt.',
              translation: 'The building is very old.',
              usedNewWords: [{ word: 'Gebäude', meaning: 'building' }],
            },
            {
              exPhrase: 'Die alte Version war besser.',
              translation: 'The old version was better.',
              usedNewWords: [{ word: 'besser', meaning: 'better' }],
            },
          ],
          CN: [
            {
              exPhrase: '我的手机太旧了。',
              romanized: 'Wǒ de shǒujī tài jiù le.',
              translation: 'My phone is too old.',
              usedNewWords: [{ word: '手机', meaning: 'cell phone' }],
            },
            {
              exPhrase: '这件衣服虽然旧，但我很喜欢。',
              romanized: 'Zhè jiàn yīfu suīrán jiù, dàn wǒ hěn xǐhuan.',
              translation: 'This top is old, but I really like it.',
              usedNewWords: [
                { word: '衣服', meaning: 'clothes' },
                { word: '虽然…但', meaning: 'although … but' },
              ],
            },
            {
              exPhrase: '这栋楼很老了。',
              romanized: 'Zhè dòng lóu hěn lǎo le.',
              translation: 'This building is really old.',
              usedNewWords: [
                { word: '楼', meaning: 'building' },
                { word: '老', meaning: 'old (for buildings, people)' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Il mio telefono è ormai vecchio.',
              translation: 'My phone is old by now.',
              usedNewWords: [{ word: 'ormai', meaning: 'by now' }],
            },
            {
              exPhrase: 'Questa maglietta è vecchia, ma la adoro.',
              translation: 'This T-shirt is old, but I love it.',
              usedNewWords: [
                { word: 'maglietta', meaning: 'T-shirt' },
                { word: 'adorare', meaning: 'love' },
              ],
            },
            {
              exPhrase: 'La versione vecchia era meglio.',
              translation: 'The old version was better.',
              usedNewWords: [{ word: 'meglio', meaning: 'better' }],
            },
          ],
          KR: [
            {
              exPhrase: '제 핸드폰 너무 오래됐어요.',
              romanized: 'je haendeupon neomu oraedwaesseoyo.',
              translation: 'My phone is really old.',
              usedNewWords: [{ word: '제', meaning: 'my (polite)' }],
            },
            {
              exPhrase: '이 건물은 오래됐지만 분위기가 좋아요.',
              romanized: 'i geonmureun oraedwaetjiman bunwigiga joayo.',
              translation: 'This building is old, but it has a nice vibe.',
              usedNewWords: [
                { word: '건물', meaning: 'building' },
                { word: '-지만', meaning: 'but' },
                { word: '분위기', meaning: 'vibe, atmosphere' },
              ],
            },
            {
              exPhrase: '이건 오래된 옷이에요.',
              romanized: 'igeon oraedoen osieyo.',
              translation: 'These are old clothes.',
              usedNewWords: [{ word: '옷', meaning: 'clothes' }],
            },
          ],
          JP: [
            {
              exPhrase: '私のスマホ、もう古いんだ。',
              romanized: 'Watashi no sumaho, mou furui n da.',
              translation: "My phone's already old.",
              usedNewWords: [{ word: 'もう', meaning: 'already' }],
            },
            {
              exPhrase: 'この建物は古いけど、雰囲気がいい。',
              romanized: "Kono tatemono wa furui kedo, fun'iki ga ii.",
              translation:
                'This building is old, but it has a nice atmosphere.',
              usedNewWords: [
                { word: '建物', meaning: 'building' },
                { word: '雰囲気', meaning: 'atmosphere' },
              ],
            },
            {
              exPhrase: 'この牛乳、古くない？',
              romanized: 'Kono gyuunyuu, furuku nai?',
              translation: "Isn't this milk old?",
              usedNewWords: [{ word: '牛乳', meaning: 'milk' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Mi móvil ya está viejo.',
              translation: 'My phone is old by now.',
              usedNewWords: [
                { word: 'móvil', meaning: 'mobile phone' },
                { word: 'ya', meaning: 'by now / already' },
              ],
            },
            {
              exPhrase: 'Esta camiseta es vieja, pero me encanta.',
              translation: 'This T-shirt is old, but I love it.',
              usedNewWords: [
                { word: 'camiseta', meaning: 'T-shirt' },
                { word: 'encantar', meaning: 'to love' },
              ],
            },
            {
              exPhrase: 'La versión vieja era mejor.',
              translation: 'The old version was better.',
              usedNewWords: [
                { word: 'versión', meaning: 'version' },
                { word: 'mejor', meaning: 'better' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
  ],
}
