import type { FlashcardsType } from '@/assets/Flashcards/Flashcards.type'

export const placesAndWeather: FlashcardsType<'verb'> = {
  id: 'placesandweather',
  kind: 'verb',
  cards: [
    {
      id: 'pw-near',
      word: 'Near',
      head: 'Near',
      tail: {
        translation: {
          DE: 'nah',
          CN: '近',
          IT: 'vicino',
          KR: '가깝다',
          JP: '近い',
          ES: 'cerca',
        },
        pronunciation: { CN: 'jìn', KR: 'gakkapda', JP: 'chikai' },
        examples: {
          DE: [
            {
              exPhrase: 'Der Bahnhof ist ganz nah.',
              translation: 'The station is really close.',
              usedNewWords: [
                { word: 'Bahnhof', meaning: 'train station' },
                { word: 'ganz', meaning: 'quite, really' },
              ],
            },
            {
              exPhrase: 'Gibt es hier in der Nähe einen Supermarkt?',
              translation: 'Is there a supermarket nearby?',
              usedNewWords: [{ word: 'in der Nähe', meaning: 'nearby' }],
            },
            {
              exPhrase: 'Ich wohne nah an der Arbeit.',
              translation: 'I live close to work.',
              usedNewWords: [
                { word: 'wohnen', meaning: 'live' },
                { word: 'Arbeit', meaning: 'work' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '车站很近，走路五分钟。',
              romanized: 'Chēzhàn hěn jìn, zǒulù wǔ fēnzhōng.',
              translation: "The station is close, it's five minutes on foot.",
              usedNewWords: [
                { word: '车站', meaning: 'station' },
                { word: '走路', meaning: 'walk, on foot' },
              ],
            },
            {
              exPhrase: '这附近有超市吗？',
              romanized: 'Zhè fùjìn yǒu chāoshì ma?',
              translation: 'Is there a supermarket nearby?',
              usedNewWords: [
                { word: '附近', meaning: 'nearby' },
                { word: '超市', meaning: 'supermarket' },
              ],
            },
            {
              exPhrase: '我家离公司很近。',
              romanized: 'Wǒ jiā lí gōngsī hěn jìn.',
              translation: 'My place is close to work.',
              usedNewWords: [
                { word: '离', meaning: 'from (distance)' },
                { word: '公司', meaning: 'company, work' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'La stazione è vicinissima.',
              translation: 'The station is really close.',
              usedNewWords: [{ word: 'stazione', meaning: 'station' }],
            },
            {
              exPhrase: "C'è un supermercato qui vicino?",
              translation: 'Is there a supermarket near here?',
              usedNewWords: [{ word: "C'è", meaning: 'is there' }],
            },
            {
              exPhrase: 'Abito vicino al lavoro.',
              translation: 'I live close to work.',
              usedNewWords: [
                { word: 'abitare', meaning: 'live' },
                { word: 'lavoro', meaning: 'work' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '역이 가까워요. 걸어서 5분이에요.',
              romanized: 'yeogi gakkawoyo. georeoseo obunieyo.',
              translation: "The station is close. It's five minutes on foot.",
              usedNewWords: [
                { word: '역', meaning: 'station' },
                { word: '걸어서', meaning: 'on foot' },
              ],
            },
            {
              exPhrase: '이 근처에 편의점 있어요?',
              romanized: 'i geuncheo-e pyeonuijeom isseoyo?',
              translation: 'Is there a convenience store nearby?',
              usedNewWords: [
                { word: '근처', meaning: 'nearby' },
                { word: '편의점', meaning: 'convenience store' },
              ],
            },
            {
              exPhrase: '집이 회사에서 가까워요.',
              romanized: 'jibi hoesa-eseo gakkawoyo.',
              translation: 'My place is close to work.',
              usedNewWords: [{ word: '-에서', meaning: 'from' }],
            },
          ],
          JP: [
            {
              exPhrase: '駅は近いですよ。歩いて5分です。',
              romanized: 'Eki wa chikai desu yo. Aruite go-fun desu.',
              translation: "The station is close. It's five minutes on foot.",
              usedNewWords: [
                { word: '駅', meaning: 'station' },
                { word: '歩いて', meaning: 'on foot' },
              ],
            },
            {
              exPhrase: 'この近くにコンビニありますか？',
              romanized: 'Kono chikaku ni konbini arimasu ka?',
              translation: 'Is there a convenience store nearby?',
              usedNewWords: [{ word: '近く', meaning: 'nearby' }],
            },
            {
              exPhrase: '家が会社から近いです。',
              romanized: 'Ie ga kaisha kara chikai desu.',
              translation: 'My home is close to work.',
              usedNewWords: [{ word: 'から', meaning: 'from' }],
            },
          ],
          ES: [
            {
              exPhrase: 'La estación está muy cerca.',
              translation: 'The station is really close.',
              usedNewWords: [{ word: 'estación', meaning: 'station' }],
            },
            {
              exPhrase: '¿Hay un supermercado cerca de aquí?',
              translation: 'Is there a supermarket near here?',
              usedNewWords: [
                { word: 'hay', meaning: 'there is' },
                { word: 'supermercado', meaning: 'supermarket' },
              ],
            },
            {
              exPhrase: 'Vivo cerca del trabajo.',
              translation: 'I live close to work.',
              usedNewWords: [
                { word: 'vivir', meaning: 'to live' },
                { word: 'trabajo', meaning: 'work' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'pw-far',
      word: 'Far',
      head: 'Far',
      tail: {
        translation: {
          DE: 'weit',
          CN: '远',
          IT: 'lontano',
          KR: '멀다',
          JP: '遠い',
          ES: 'lejos',
        },
        pronunciation: { CN: 'yuǎn', KR: 'meolda', JP: 'tooi' },
        examples: {
          DE: [
            {
              exPhrase: 'Ist es weit von hier?',
              translation: 'Is it far from here?',
              usedNewWords: [{ word: 'von hier', meaning: 'from here' }],
            },
            {
              exPhrase: 'Das ist zu weit zum Laufen.',
              translation: "It's too far to walk.",
              usedNewWords: [{ word: 'zum Laufen', meaning: 'to walk' }],
            },
            {
              exPhrase: 'Wie weit ist es bis zum Flughafen?',
              translation: 'How far is it to the airport?',
              usedNewWords: [
                { word: 'bis zum', meaning: 'to, up to' },
                { word: 'Flughafen', meaning: 'airport' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '离这儿远吗？',
              romanized: 'Lí zhèr yuǎn ma?',
              translation: 'Is it far from here?',
              usedNewWords: [{ word: '这儿', meaning: 'here' }],
            },
            {
              exPhrase: '太远了，我们打车吧。',
              romanized: 'Tài yuǎn le, wǒmen dǎchē ba.',
              translation: "It's too far, let's take a taxi.",
              usedNewWords: [{ word: '打车', meaning: 'take a taxi' }],
            },
            {
              exPhrase: '机场离市中心远不远？',
              romanized: 'Jīchǎng lí shì zhōngxīn yuǎn bu yuǎn?',
              translation: 'Is the airport far from downtown?',
              usedNewWords: [
                { word: '机场', meaning: 'airport' },
                { word: '市中心', meaning: 'city center' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'È lontano da qui?',
              translation: 'Is it far from here?',
              usedNewWords: [{ word: 'da qui', meaning: 'from here' }],
            },
            {
              exPhrase:
                'È troppo lontano per andare a piedi. Prendiamo un taxi.',
              translation: "It's too far to walk. Let's take a taxi.",
              usedNewWords: [
                { word: 'a piedi', meaning: 'on foot' },
                { word: 'Prendiamo', meaning: "let's take" },
              ],
            },
            {
              exPhrase: "Quanto è lontano l'aeroporto?",
              translation: 'How far is the airport?',
              usedNewWords: [
                { word: 'Quanto', meaning: 'how (much)' },
                { word: 'aeroporto', meaning: 'airport' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '여기서 멀어요?',
              romanized: 'yeogiseo meoreoyo?',
              translation: 'Is it far from here?',
              usedNewWords: [{ word: '여기서', meaning: 'from here' }],
            },
            {
              exPhrase: '너무 머니까 택시 타요.',
              romanized: 'neomu meonikka taeksi tayo.',
              translation: "It's too far, let's take a taxi.",
              usedNewWords: [
                { word: '-니까', meaning: 'so, since' },
                { word: '택시 타다', meaning: 'take a taxi' },
              ],
            },
            {
              exPhrase: '공항까지 얼마나 멀어요?',
              romanized: 'gonghangkkaji eolmana meoreoyo?',
              translation: 'How far is it to the airport?',
              usedNewWords: [
                { word: '공항', meaning: 'airport' },
                { word: '얼마나', meaning: 'how (much)' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: 'ここから遠いですか？',
              romanized: 'Koko kara tooi desu ka?',
              translation: 'Is it far from here?',
              usedNewWords: [{ word: 'ここから', meaning: 'from here' }],
            },
            {
              exPhrase: '遠いから、タクシーで行こう。',
              romanized: 'Tooi kara, takushii de ikou.',
              translation: "It's far, so let's take a taxi.",
              usedNewWords: [{ word: '行こう', meaning: "let's go" }],
            },
            {
              exPhrase: '歩いて行くにはちょっと遠いね。',
              romanized: 'Aruite iku ni wa chotto tooi ne.',
              translation: "It's a bit far to walk.",
              usedNewWords: [{ word: '〜には', meaning: 'for (doing)' }],
            },
          ],
          ES: [
            {
              exPhrase: '¿Está lejos de aquí?',
              translation: 'Is it far from here?',
              usedNewWords: [{ word: 'de aquí', meaning: 'from here' }],
            },
            {
              exPhrase: 'Está demasiado lejos para ir a pie. Vamos en taxi.',
              translation: "It's too far to walk. Let's take a taxi.",
              usedNewWords: [
                { word: 'a pie', meaning: 'on foot' },
                { word: 'en taxi', meaning: 'by taxi' },
              ],
            },
            {
              exPhrase: '¿Está muy lejos el aeropuerto?',
              translation: 'Is the airport very far?',
              usedNewWords: [{ word: 'aeropuerto', meaning: 'airport' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'pw-crowded',
      word: 'Crowded',
      head: 'Crowded',
      tail: {
        translation: {
          DE: 'voll',
          CN: '挤',
          IT: 'affollato',
          KR: '붐비다',
          JP: '混んでいる',
          ES: 'lleno de gente',
        },
        pronunciation: { CN: 'jǐ', KR: 'bumbida', JP: 'konde iru' },
        examples: {
          DE: [
            {
              exPhrase: 'Die U-Bahn ist morgens immer so voll.',
              translation: 'The subway is always so packed in the morning.',
              usedNewWords: [
                { word: 'U-Bahn', meaning: 'subway' },
                { word: 'morgens', meaning: 'in the morning' },
              ],
            },
            {
              exPhrase: 'Heute ist es hier echt voll.',
              translation: "It's really crowded here today.",
              usedNewWords: [{ word: 'echt', meaning: 'really' }],
            },
            {
              exPhrase: 'Lass uns woanders hingehen, hier ist es zu voll.',
              translation: "Let's go somewhere else, it's too crowded here.",
              usedNewWords: [{ word: 'woanders', meaning: 'somewhere else' }],
            },
          ],
          CN: [
            {
              exPhrase: '早上地铁特别挤。',
              romanized: 'Zǎoshang dìtiě tèbié jǐ.',
              translation: 'The subway is really packed in the morning.',
              usedNewWords: [
                { word: '早上', meaning: 'morning' },
                { word: '地铁', meaning: 'subway' },
              ],
            },
            {
              exPhrase: '今天人好多啊。',
              romanized: 'Jīntiān rén hǎo duō a.',
              translation: 'There are so many people today.',
              usedNewWords: [
                { word: '人多', meaning: 'lots of people, crowded' },
              ],
            },
            {
              exPhrase: '这里太挤了，我们换个地方吧。',
              romanized: 'Zhèlǐ tài jǐ le, wǒmen huàn ge dìfang ba.',
              translation: "It's too crowded here, let's go somewhere else.",
              usedNewWords: [
                { word: '换', meaning: 'change' },
                { word: '地方', meaning: 'place' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'La mattina la metro è sempre piena.',
              translation: 'The subway is always packed in the morning.',
              usedNewWords: [
                { word: 'metro', meaning: 'subway' },
                { word: 'piena', meaning: 'full, packed' },
              ],
            },
            {
              exPhrase: "Oggi c'è un sacco di gente.",
              translation: 'There are tons of people today.',
              usedNewWords: [
                { word: 'un sacco di', meaning: 'a lot of' },
                { word: 'gente', meaning: 'people' },
              ],
            },
            {
              exPhrase: "Andiamo da un'altra parte, qui è troppo affollato.",
              translation: "Let's go somewhere else, it's too crowded here.",
              usedNewWords: [
                { word: "da un'altra parte", meaning: 'somewhere else' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '아침에는 지하철이 너무 붐벼요.',
              romanized: 'achimeneun jihacheori neomu bumbyeoyo.',
              translation: 'The subway is so crowded in the morning.',
              usedNewWords: [
                { word: '아침', meaning: 'morning' },
                { word: '지하철', meaning: 'subway' },
              ],
            },
            {
              exPhrase: '오늘 사람 진짜 많네요.',
              romanized: 'oneul saram jinjja manneyo.',
              translation: 'There are so many people today.',
              usedNewWords: [
                { word: '사람', meaning: 'people' },
                { word: '많다', meaning: 'there are many' },
              ],
            },
            {
              exPhrase: '여기 너무 붐비니까 다른 데 가요.',
              romanized: 'yeogi neomu bumbinikka dareun de gayo.',
              translation: "It's too crowded here, let's go somewhere else.",
              usedNewWords: [{ word: '다른 데', meaning: 'somewhere else' }],
            },
          ],
          JP: [
            {
              exPhrase: '朝の電車はいつも混んでる。',
              romanized: 'Asa no densha wa itsumo konderu.',
              translation: 'Morning trains are always crowded.',
              usedNewWords: [
                { word: '電車', meaning: 'train' },
                { word: 'いつも', meaning: 'always' },
              ],
            },
            {
              exPhrase: '今日は人が多いね。',
              romanized: 'Kyou wa hito ga ooi ne.',
              translation: 'Lots of people today, huh.',
              usedNewWords: [
                { word: '人が多い', meaning: 'there are a lot of people' },
              ],
            },
            {
              exPhrase: 'ここ混んでるから、別の店に行こう。',
              romanized: 'Koko konderu kara, betsu no mise ni ikou.',
              translation: "It's crowded here, let's go to another place.",
              usedNewWords: [
                { word: '別の', meaning: 'another' },
                { word: '店', meaning: 'shop, restaurant' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'Por la mañana el metro siempre está lleno.',
              translation: 'The subway is always packed in the morning.',
              usedNewWords: [
                { word: 'metro', meaning: 'subway' },
                { word: 'siempre', meaning: 'always' },
              ],
            },
            {
              exPhrase: 'Hoy hay muchísima gente.',
              translation: 'There are tons of people today.',
              usedNewWords: [{ word: 'gente', meaning: 'people' }],
            },
            {
              exPhrase: 'Vamos a otro sitio, aquí hay demasiada gente.',
              translation: "Let's go somewhere else, it's too crowded here.",
              usedNewWords: [
                { word: 'otro sitio', meaning: 'somewhere else' },
                { word: 'demasiada', meaning: 'too much / too many' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'pw-quiet',
      word: 'Quiet',
      head: 'Quiet',
      tail: {
        translation: {
          DE: 'ruhig',
          CN: '安静',
          IT: 'tranquillo',
          KR: '조용하다',
          JP: '静か',
          ES: 'tranquilo',
        },
        pronunciation: { CN: 'ānjìng', KR: 'joyonghada', JP: 'shizuka' },
        examples: {
          DE: [
            {
              exPhrase: 'Kennst du ein ruhiges Café?',
              translation: 'Do you know a quiet café?',
              usedNewWords: [{ word: 'kennen', meaning: 'know' }],
            },
            {
              exPhrase: 'Hier ist es schön ruhig.',
              translation: "It's nice and quiet here.",
              usedNewWords: [{ word: 'schön', meaning: 'nice(ly)' }],
            },
            {
              exPhrase: 'Könnten wir einen ruhigeren Tisch haben?',
              translation: 'Could we have a quieter table?',
              usedNewWords: [
                { word: 'Könnten wir', meaning: 'could we' },
                { word: 'Tisch', meaning: 'table' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '这里很安静，我很喜欢。',
              romanized: 'Zhèlǐ hěn ānjìng, wǒ hěn xǐhuan.',
              translation: "It's quiet here, I really like it.",
              usedNewWords: [{ word: '这里', meaning: 'here' }],
            },
            {
              exPhrase: '有没有安静一点的位子？',
              romanized: 'Yǒu méiyǒu ānjìng yìdiǎn de wèizi?',
              translation: 'Is there a quieter seat?',
              usedNewWords: [{ word: '位子', meaning: 'seat' }],
            },
            {
              exPhrase: '请安静一点。',
              romanized: 'Qǐng ānjìng yìdiǎn.',
              translation: 'Please keep it down a little.',
              usedNewWords: [{ word: '请', meaning: 'please' }],
            },
          ],
          IT: [
            {
              exPhrase: 'Conosci un bar tranquillo?',
              translation: 'Do you know a quiet café?',
              usedNewWords: [{ word: 'bar', meaning: 'café, coffee bar' }],
            },
            {
              exPhrase: 'Qui si sta bene, è tranquillo.',
              translation: "It's nice here, it's quiet.",
              usedNewWords: [
                { word: 'si sta bene', meaning: "it's nice (to be here)" },
              ],
            },
            {
              exPhrase: 'Avete un tavolo più tranquillo?',
              translation: 'Do you have a quieter table?',
              usedNewWords: [{ word: 'tavolo', meaning: 'table' }],
            },
          ],
          KR: [
            {
              exPhrase: '조용한 카페 알아요?',
              romanized: 'joyonghan kape arayo?',
              translation: 'Do you know a quiet café?',
              usedNewWords: [{ word: '알다', meaning: 'know' }],
            },
            {
              exPhrase: '여기 조용해서 좋아요.',
              romanized: 'yeogi joyonghaeseo joayo.',
              translation: "I like it here because it's quiet.",
              usedNewWords: [{ word: '-해서', meaning: 'so, because' }],
            },
            {
              exPhrase: '좀 조용히 해 주세요.',
              romanized: 'jom joyonghi hae juseyo.',
              translation: 'Please be a little quieter.',
              usedNewWords: [{ word: '조용히', meaning: 'quietly' }],
            },
          ],
          JP: [
            {
              exPhrase: 'どこか静かなカフェ知らない？',
              romanized: 'Dokoka shizuka na kafe shiranai?',
              translation: 'Do you know any quiet café?',
              usedNewWords: [
                { word: 'どこか', meaning: 'somewhere' },
                { word: '知らない？', meaning: 'do you know?' },
              ],
            },
            {
              exPhrase: 'ここは静かでいいね。',
              romanized: 'Koko wa shizuka de ii ne.',
              translation: "It's nice and quiet here.",
              usedNewWords: [{ word: 'いい', meaning: 'nice, good' }],
            },
            {
              exPhrase: '静かな席はありますか？',
              romanized: 'Shizuka na seki wa arimasu ka?',
              translation: 'Do you have a quiet seat?',
              usedNewWords: [{ word: '席', meaning: 'seat' }],
            },
          ],
          ES: [
            {
              exPhrase: '¿Conoces una cafetería tranquila?',
              translation: 'Do you know a quiet café?',
              usedNewWords: [{ word: 'cafetería', meaning: 'café' }],
            },
            {
              exPhrase: 'Aquí se está bien, es tranquilo.',
              translation: "It's nice here, it's quiet.",
              usedNewWords: [
                { word: 'se está bien', meaning: "it's nice (to be here)" },
              ],
            },
            {
              exPhrase: '¿Tienen una mesa más tranquila?',
              translation: 'Do you have a quieter table?',
              usedNewWords: [{ word: 'mesa', meaning: 'table' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'pw-hot',
      word: 'Hot (weather)',
      head: 'Hot (weather)',
      tail: {
        translation: {
          DE: 'heiß',
          CN: '热',
          IT: 'caldo',
          KR: '덥다',
          JP: '暑い',
          ES: 'hacer calor',
        },
        pronunciation: { CN: 'rè', KR: 'deopda', JP: 'atsui' },
        examples: {
          DE: [
            {
              exPhrase: 'Heute ist es so heiß!',
              translation: "It's so hot today!",
              usedNewWords: [{ word: 'heute', meaning: 'today' }],
            },
            {
              exPhrase: 'Mir ist heiß. Kannst du das Fenster aufmachen?',
              translation: "I'm hot. Can you open the window?",
              usedNewWords: [
                { word: 'Mir ist heiß', meaning: 'I feel hot' },
                { word: 'Fenster', meaning: 'window' },
                { word: 'aufmachen', meaning: 'open' },
              ],
            },
            {
              exPhrase: 'Im Sommer ist es hier sehr heiß.',
              translation: "It's very hot here in summer.",
              usedNewWords: [{ word: 'Sommer', meaning: 'summer' }],
            },
          ],
          CN: [
            {
              exPhrase: '今天好热啊！',
              romanized: 'Jīntiān hǎo rè a!',
              translation: "It's so hot today!",
              usedNewWords: [{ word: '今天', meaning: 'today' }],
            },
            {
              exPhrase: '好热，开一下空调吧。',
              romanized: 'Hǎo rè, kāi yíxià kōngtiáo ba.',
              translation: "It's so hot, let's turn on the AC.",
              usedNewWords: [
                { word: '开', meaning: 'turn on' },
                { word: '空调', meaning: 'air conditioner' },
              ],
            },
            {
              exPhrase: '这里夏天很热。',
              romanized: 'Zhèlǐ xiàtiān hěn rè.',
              translation: "It's very hot here in summer.",
              usedNewWords: [{ word: '夏天', meaning: 'summer' }],
            },
          ],
          IT: [
            {
              exPhrase: 'Oggi fa un caldo pazzesco!',
              translation: "It's crazy hot today!",
              usedNewWords: [
                { word: 'fa caldo', meaning: "it's hot (weather)" },
                { word: 'pazzesco', meaning: 'crazy' },
              ],
            },
            {
              exPhrase: 'Ho caldo. Puoi aprire la finestra?',
              translation: "I'm hot. Can you open the window?",
              usedNewWords: [
                { word: 'Ho caldo', meaning: 'I feel hot' },
                { word: 'finestra', meaning: 'window' },
              ],
            },
            {
              exPhrase: "D'estate qui fa molto caldo.",
              translation: "It's very hot here in summer.",
              usedNewWords: [{ word: "d'estate", meaning: 'in summer' }],
            },
          ],
          KR: [
            {
              exPhrase: '오늘 진짜 더워요!',
              romanized: 'oneul jinjja deowoyo!',
              translation: "It's really hot today!",
              usedNewWords: [{ word: '진짜', meaning: 'really' }],
            },
            {
              exPhrase: '더운데 에어컨 좀 켜도 돼요?',
              romanized: 'deounde eeokeon jom kyeodo dwaeyo?',
              translation: "It's hot, mind if I turn on the AC?",
              usedNewWords: [
                { word: '에어컨', meaning: 'air conditioner' },
                { word: '켜도 돼요?', meaning: 'can I turn it on?' },
              ],
            },
            {
              exPhrase: '여기는 여름에 많이 더워요.',
              romanized: 'yeogineun yeoreume mani deowoyo.',
              translation: 'It gets really hot here in summer.',
              usedNewWords: [
                { word: '여름', meaning: 'summer' },
                { word: '많이', meaning: 'a lot' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '今日、めっちゃ暑いね！',
              romanized: 'Kyou, meccha atsui ne!',
              translation: "It's super hot today!",
              usedNewWords: [
                { word: 'めっちゃ', meaning: 'super, really (casual)' },
              ],
            },
            {
              exPhrase: '暑いから、エアコンつけてもいい？',
              romanized: 'Atsui kara, eakon tsukete mo ii?',
              translation: "It's hot, can I turn on the AC?",
              usedNewWords: [
                { word: 'エアコン', meaning: 'air conditioner' },
                { word: 'つけてもいい？', meaning: 'can I turn it on?' },
              ],
            },
            {
              exPhrase: 'ここは夏がすごく暑い。',
              romanized: 'Koko wa natsu ga sugoku atsui.',
              translation: 'Summers here are really hot.',
              usedNewWords: [{ word: '夏', meaning: 'summer' }],
            },
          ],
          ES: [
            {
              exPhrase: '¡Hoy hace un calor horrible!',
              translation: "It's crazy hot today!",
              usedNewWords: [{ word: 'horrible', meaning: 'terrible' }],
            },
            {
              exPhrase: 'Tengo calor. ¿Puedes abrir la ventana?',
              translation: "I'm hot. Can you open the window?",
              usedNewWords: [
                { word: 'tener calor', meaning: 'to feel hot' },
                { word: 'ventana', meaning: 'window' },
              ],
            },
            {
              exPhrase: 'Aquí en verano hace mucho calor.',
              translation: "It's very hot here in summer.",
              usedNewWords: [{ word: 'verano', meaning: 'summer' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'pw-cold',
      word: 'Cold (weather)',
      head: 'Cold (weather)',
      tail: {
        translation: {
          DE: 'kalt',
          CN: '冷',
          IT: 'freddo',
          KR: '춥다',
          JP: '寒い',
          ES: 'hacer frío',
        },
        pronunciation: { CN: 'lěng', KR: 'chupda', JP: 'samui' },
        examples: {
          DE: [
            {
              exPhrase: 'Mir ist kalt.',
              translation: "I'm cold.",
              usedNewWords: [{ word: 'Mir ist …', meaning: 'I feel …' }],
            },
            {
              exPhrase: 'Zieh dich warm an, draußen ist es kalt.',
              translation: "Dress warmly, it's cold outside.",
              usedNewWords: [
                { word: 'sich warm anziehen', meaning: 'dress warmly' },
                { word: 'draußen', meaning: 'outside' },
              ],
            },
            {
              exPhrase: 'Heute ist es eiskalt!',
              translation: "It's freezing today!",
              usedNewWords: [
                { word: 'eiskalt', meaning: 'freezing, ice-cold' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '我有点冷。',
              romanized: 'Wǒ yǒudiǎn lěng.',
              translation: "I'm a bit cold.",
              usedNewWords: [{ word: '有点', meaning: 'a bit' }],
            },
            {
              exPhrase: '外面很冷，多穿点。',
              romanized: 'Wàimiàn hěn lěng, duō chuān diǎn.',
              translation: "It's cold outside, wear something warm.",
              usedNewWords: [
                { word: '外面', meaning: 'outside' },
                { word: '多穿点', meaning: 'put on more layers' },
              ],
            },
            {
              exPhrase: '今天冷死了！',
              romanized: 'Jīntiān lěng sǐ le!',
              translation: "It's freezing today!",
              usedNewWords: [
                { word: '…死了', meaning: 'extremely … (lit. to death)' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Ho freddo.',
              translation: "I'm cold.",
              usedNewWords: [{ word: 'avere freddo', meaning: 'feel cold' }],
            },
            {
              exPhrase: 'Copriti bene, fuori fa freddo.',
              translation: "Bundle up, it's cold outside.",
              usedNewWords: [
                { word: 'coprirsi bene', meaning: 'bundle up' },
                { word: 'fuori', meaning: 'outside' },
              ],
            },
            {
              exPhrase: 'Oggi si gela!',
              translation: "It's freezing today!",
              usedNewWords: [{ word: 'si gela', meaning: "it's freezing" }],
            },
          ],
          KR: [
            {
              exPhrase: '좀 추워요.',
              romanized: 'jom chuwoyo.',
              translation: "I'm a bit cold.",
              usedNewWords: [{ word: '좀', meaning: 'a bit' }],
            },
            {
              exPhrase: '밖에 추우니까 따뜻하게 입어요.',
              romanized: 'bakke chuunikka ttatteuthage ibeoyo.',
              translation: "It's cold outside, so dress warmly.",
              usedNewWords: [
                { word: '밖', meaning: 'outside' },
                { word: '따뜻하게', meaning: 'warmly' },
                { word: '입다', meaning: 'wear' },
              ],
            },
            {
              exPhrase: '오늘 너무 춥다!',
              romanized: 'oneul neomu chupda!',
              translation: "It's so cold today!",
              usedNewWords: [{ word: '너무', meaning: 'so, too' }],
            },
          ],
          JP: [
            {
              exPhrase: 'ちょっと寒い。',
              romanized: 'Chotto samui.',
              translation: "I'm a little cold.",
              usedNewWords: [{ word: 'ちょっと', meaning: 'a little' }],
            },
            {
              exPhrase: '外は寒いから、暖かくしてね。',
              romanized: 'Soto wa samui kara, atatakaku shite ne.',
              translation: "It's cold outside, so bundle up.",
              usedNewWords: [
                { word: '外', meaning: 'outside' },
                { word: '暖かくして', meaning: 'keep warm, dress warmly' },
              ],
            },
            {
              exPhrase: '今日、寒すぎる！',
              romanized: 'Kyou, samusugiru!',
              translation: "It's way too cold today!",
              usedNewWords: [{ word: '〜すぎる', meaning: 'too …' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Tengo frío.',
              translation: "I'm cold.",
              usedNewWords: [{ word: 'tener frío', meaning: 'to feel cold' }],
            },
            {
              exPhrase: 'Abrígate bien, fuera hace frío.',
              translation: "Bundle up, it's cold outside.",
              usedNewWords: [
                { word: 'abrigarse', meaning: 'to bundle up' },
                { word: 'fuera', meaning: 'outside' },
              ],
            },
            {
              exPhrase: '¡Hoy hace un frío que pela!',
              translation: "It's freezing today!",
              usedNewWords: [{ word: 'que pela', meaning: 'freezing (idiom)' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
  ],
}
