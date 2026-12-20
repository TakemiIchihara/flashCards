import type { FlashcardsType } from '@/assets/Flashcards/Flashcards.type'

export const bodyMovements: FlashcardsType<'verb'> = {
  id: 'bodymovement',
  kind: 'verb',
  cards: [
    {
      id: 'bm-walk',
      word: 'Walk',
      head: 'Walk',
      tail: {
        translation: {
          DE: 'gehen',
          CN: '走',
          IT: 'camminare',
          KR: '걷다',
          JP: '歩く',
          ES: 'caminar',
        },
        pronunciation: { CN: 'zǒu', KR: 'geotda', JP: 'aruku' },
        examples: {
          DE: [
            {
              exPhrase: 'Ich gehe jeden Tag zu Fuß zur Schule.',
              translation: 'I walk to school every day.',
              usedNewWords: [
                { word: 'Ich', meaning: 'I' },
                { word: 'zu Fuß', meaning: 'on foot' },
                { word: 'jeden', meaning: 'every' },
                { word: 'Tag', meaning: 'day' },
                { word: 'zur', meaning: 'to the' },
                { word: 'Schule', meaning: 'school' },
              ],
            },
            {
              exPhrase: 'Sie geht langsam im Park.',
              translation: 'She walks slowly in the park.',
              usedNewWords: [
                { word: 'Sie', meaning: 'she' },
                { word: 'langsam', meaning: 'slowly' },
                { word: 'im', meaning: 'in the' },
              ],
            },
            {
              exPhrase: 'Lass uns zusammen gehen.',
              translation: "Let's walk together.",
              usedNewWords: [
                { word: 'Lass uns', meaning: "let's" },
                { word: 'zusammen', meaning: 'together' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '我每天走路去学校。',
              romanized: 'Wǒ měitiān zǒulù qù xuéxiào.',
              translation: 'I walk to school every day.',
              usedNewWords: [
                { word: '我', meaning: 'I' },
                { word: '每天', meaning: 'every day' },
                { word: '去', meaning: 'go' },
                { word: '学校', meaning: 'school' },
              ],
            },
            {
              exPhrase: '她在公园里慢慢地走。',
              romanized: 'Tā zài gōngyuán lǐ mànmàn de zǒu.',
              translation: 'She walks slowly in the park.',
              usedNewWords: [
                { word: '她', meaning: 'she' },
                { word: '在', meaning: 'at / in' },
                { word: '公园', meaning: 'park' },
                { word: '里', meaning: 'inside' },
                { word: '慢慢地', meaning: 'slowly' },
              ],
            },
            {
              exPhrase: '我们一起走吧。',
              romanized: 'Wǒmen yīqǐ zǒu ba.',
              translation: "Let's walk together.",
              usedNewWords: [
                { word: '我们', meaning: 'we' },
                { word: '一起', meaning: 'together' },
                { word: '吧', meaning: '(suggestion particle)' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Cammino fino a scuola ogni giorno.',
              translation: 'I walk to school every day.',
              usedNewWords: [
                { word: 'fino a', meaning: 'as far as / to' },
                { word: 'scuola', meaning: 'school' },
                { word: 'ogni', meaning: 'every' },
                { word: 'giorno', meaning: 'day' },
              ],
            },
            {
              exPhrase: 'Lei cammina lentamente nel parco.',
              translation: 'She walks slowly in the park.',
              usedNewWords: [
                { word: 'Lei', meaning: 'she' },
                { word: 'lentamente', meaning: 'slowly' },
                { word: 'nel', meaning: 'in the' },
              ],
            },
            {
              exPhrase: 'Camminiamo insieme.',
              translation: "Let's walk together.",
              usedNewWords: [{ word: 'insieme', meaning: 'together' }],
            },
          ],
          KR: [
            {
              exPhrase: '저는 매일 학교에 걸어가요.',
              romanized: 'jeoneun maeil hakgyoe georeogayo.',
              translation: 'I walk to school every day.',
              usedNewWords: [
                { word: '저는', meaning: 'I' },
                { word: '매일', meaning: 'every day' },
                { word: '학교에', meaning: 'to school' },
              ],
            },
            {
              exPhrase: '지은 씨는 공원에서 천천히 걷습니다.',
              romanized: 'jieun ssineun gongwoneseo cheoncheonhi geotseumnida.',
              translation: 'Jieun walks slowly in the park.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '공원에서', meaning: 'in the park' },
                { word: '천천히', meaning: 'slowly' },
              ],
            },
            {
              exPhrase: '같이 걸어요.',
              romanized: 'gachi georeoyo.',
              translation: "Let's walk together.",
              usedNewWords: [{ word: '같이', meaning: 'together' }],
            },
          ],
          JP: [
            {
              exPhrase: '毎日学校に歩いて行きます。',
              romanized: 'Mainichi gakkou ni aruite ikimasu.',
              translation: 'I walk to school every day.',
              usedNewWords: [
                { word: '毎日', meaning: 'every day' },
                { word: '学校', meaning: 'school' },
                { word: 'に', meaning: 'to (particle)' },
              ],
            },
            {
              exPhrase: '由美さんは公園をゆっくり歩きます。',
              romanized: 'Yumi-san wa kouen wo yukkuri arukimasu.',
              translation: 'Yumi walks slowly in the park.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '公園', meaning: 'park' },
                { word: 'を', meaning: '(object marker)' },
                { word: 'ゆっくり', meaning: 'slowly' },
              ],
            },
            {
              exPhrase: '一緒に歩きましょう。',
              romanized: 'Issho ni arukimashou.',
              translation: "Let's walk together.",
              usedNewWords: [{ word: '一緒に', meaning: 'together' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Camino a la escuela todos los días.',
              translation: 'I walk to school every day.',
              usedNewWords: [
                { word: 'escuela', meaning: 'school' },
                { word: 'todos los días', meaning: 'every day' },
              ],
            },
            {
              exPhrase: 'Ella camina despacio por el parque.',
              translation: 'She walks slowly in the park.',
              usedNewWords: [
                { word: 'despacio', meaning: 'slowly' },
                { word: 'parque', meaning: 'park' },
              ],
            },
            {
              exPhrase: 'Caminemos juntos.',
              translation: "Let's walk together.",
              usedNewWords: [{ word: 'juntos', meaning: 'together' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'bm-run',
      word: 'Run',
      head: 'Run',
      tail: {
        translation: {
          DE: 'laufen / rennen',
          CN: '跑',
          IT: 'correre',
          KR: '뛰다 / 달리다',
          JP: '走る',
          ES: 'correr',
        },
        pronunciation: {
          CN: 'pǎo',
          KR: 'ttwida / dallida',
          JP: 'hashiru',
        },
        examples: {
          DE: [
            {
              exPhrase: 'Er läuft jeden Morgen.',
              translation: 'He runs every morning.',
              usedNewWords: [
                { word: 'Er', meaning: 'he' },
                { word: 'Morgen', meaning: 'morning' },
              ],
            },
            {
              exPhrase: 'Der Hund läuft schnell.',
              translation: 'The dog runs fast.',
              usedNewWords: [
                { word: 'Der', meaning: 'the (masculine)' },
                { word: 'Hund', meaning: 'dog' },
                { word: 'schnell', meaning: 'fast' },
              ],
            },
            {
              exPhrase: 'Wir müssen zum Bus rennen.',
              translation: 'We need to run to the bus.',
              usedNewWords: [
                { word: 'Wir', meaning: 'we' },
                { word: 'müssen', meaning: 'must' },
                { word: 'zum', meaning: 'to the' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '他每天早上跑步。',
              romanized: 'Tā měitiān zǎoshang pǎobù.',
              translation: 'He runs every morning.',
              usedNewWords: [
                { word: '他', meaning: 'he' },
                { word: '早上', meaning: 'morning' },
              ],
            },
            {
              exPhrase: '狗跑得很快。',
              romanized: 'Gǒu pǎo de hěn kuài.',
              translation: 'The dog runs fast.',
              usedNewWords: [
                { word: '狗', meaning: 'dog' },
                { word: '得', meaning: '(links verb to result/degree)' },
                { word: '很', meaning: 'very' },
                { word: '快', meaning: 'fast' },
              ],
            },
            {
              exPhrase: '我们需要跑去坐公交车。',
              romanized: 'Wǒmen xūyào pǎo qù zuò gōngjiāochē.',
              translation: 'We need to run to the bus.',
              usedNewWords: [
                { word: '需要', meaning: 'need to' },
                { word: '坐', meaning: 'sit / take (a ride)' },
                { word: '公交车', meaning: 'bus' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Lui corre ogni mattina.',
              translation: 'He runs every morning.',
              usedNewWords: [
                { word: 'Lui', meaning: 'he' },
                { word: 'mattina', meaning: 'morning' },
              ],
            },
            {
              exPhrase: 'Il cane corre veloce.',
              translation: 'The dog runs fast.',
              usedNewWords: [
                { word: 'Il', meaning: 'the (masculine)' },
                { word: 'cane', meaning: 'dog' },
                { word: 'veloce', meaning: 'fast' },
              ],
            },
            {
              exPhrase: "Dobbiamo correre per prendere l'autobus.",
              translation: 'We need to run to the bus.',
              usedNewWords: [
                { word: 'Dobbiamo', meaning: 'we must' },
                { word: 'per', meaning: 'to / in order to' },
                { word: 'prendere', meaning: 'to take / catch' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '민수 씨는 매일 아침 달립니다.',
              romanized: 'minsu ssineun maeil achim dallimnida.',
              translation: 'Minsu runs every morning.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '아침', meaning: 'morning' },
              ],
            },
            {
              exPhrase: '개는 빨리 달립니다.',
              romanized: 'gaeneun ppalli dallimnida.',
              translation: 'The dog runs fast.',
              usedNewWords: [
                { word: '개는', meaning: 'dog' },
                { word: '빨리', meaning: 'fast' },
              ],
            },
            {
              exPhrase: '우리는 버스까지 뛰어가야 해요.',
              romanized: 'urineun beoseukkaji ttwieogaya haeyo.',
              translation: 'We need to run to the bus.',
              usedNewWords: [
                { word: '우리는', meaning: 'we' },
                { word: '까지', meaning: 'until / to' },
                { word: '해야 해요', meaning: 'have to' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '健太さんは毎朝走ります。',
              romanized: 'Kenta-san wa maiasa hashirimasu.',
              translation: 'Kenta runs every morning.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '毎朝', meaning: 'every morning' },
              ],
            },
            {
              exPhrase: '犬は速く走ります。',
              romanized: 'Inu wa hayaku hashirimasu.',
              translation: 'The dog runs fast.',
              usedNewWords: [
                { word: '犬', meaning: 'dog' },
                { word: '速く', meaning: 'fast' },
              ],
            },
            {
              exPhrase: 'バスまで走らないと。',
              romanized: 'Basu made hashiranaito.',
              translation: 'We need to run to the bus.',
              usedNewWords: [
                { word: 'まで', meaning: 'to / as far as' },
                { word: 'ないと', meaning: 'have to (casual)' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'Él corre todas las mañanas.',
              translation: 'He runs every morning.',
              usedNewWords: [
                { word: 'todas las mañanas', meaning: 'every morning' },
              ],
            },
            {
              exPhrase: 'El perro corre rápido.',
              translation: 'The dog runs fast.',
              usedNewWords: [
                { word: 'perro', meaning: 'dog' },
                { word: 'rápido', meaning: 'fast' },
              ],
            },
            {
              exPhrase: 'Tenemos que correr para no perder el autobús.',
              translation: "We need to run so we don't miss the bus.",
              usedNewWords: [
                { word: 'tener que', meaning: 'to have to' },
                { word: 'perder', meaning: 'to miss / to lose' },
                { word: 'autobús', meaning: 'bus' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'bm-jump',
      word: 'Jump',
      head: 'Jump',
      tail: {
        translation: {
          DE: 'springen',
          CN: '跳',
          IT: 'saltare',
          KR: '뛰어오르다',
          JP: '跳ぶ / 飛ぶ',
          ES: 'saltar',
        },
        pronunciation: {
          CN: 'tiào',
          KR: 'ttwieoreuda',
          JP: 'tobu',
        },
        examples: {
          DE: [
            {
              exPhrase: 'Die Katze sprang auf den Tisch.',
              translation: 'The cat jumped onto the table.',
              usedNewWords: [
                { word: 'Die', meaning: 'the (feminine)' },
                { word: 'Katze', meaning: 'cat' },
                { word: 'auf', meaning: 'on / onto' },
                { word: 'den', meaning: 'the (masculine, this case)' },
                { word: 'Tisch', meaning: 'table' },
              ],
            },
            {
              exPhrase: 'Kinder springen gerne auf dem Bett.',
              translation: 'Children love to jump on the bed.',
              usedNewWords: [
                { word: 'Kinder', meaning: 'children' },
                { word: 'gerne', meaning: 'gladly / love to' },
                { word: 'dem', meaning: 'the (dative)' },
                { word: 'Bett', meaning: 'bed' },
              ],
            },
            {
              exPhrase: 'Spring über die Pfütze.',
              translation: 'Jump over the puddle.',
              usedNewWords: [
                { word: 'über', meaning: 'over' },
                { word: 'Pfütze', meaning: 'puddle' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '猫跳到了桌子上。',
              romanized: 'Māo tiào dàole zhuōzi shàng.',
              translation: 'The cat jumped onto the table.',
              usedNewWords: [
                { word: '猫', meaning: 'cat' },
                { word: '到了', meaning: 'arrived at / onto' },
                { word: '桌子', meaning: 'table' },
                { word: '上', meaning: 'on / above' },
              ],
            },
            {
              exPhrase: '孩子们喜欢在床上跳。',
              romanized: 'Háizimen xǐhuān zài chuáng shàng tiào.',
              translation: 'Children love to jump on the bed.',
              usedNewWords: [
                { word: '孩子们', meaning: 'children' },
                { word: '喜欢', meaning: 'like' },
                { word: '床', meaning: 'bed' },
              ],
            },
            {
              exPhrase: '跳过那个水坑。',
              romanized: 'Tiàoguò nàge shuǐkēng.',
              translation: 'Jump over the puddle.',
              usedNewWords: [
                { word: '过', meaning: 'over / across' },
                { word: '那个', meaning: 'that' },
                { word: '水坑', meaning: 'puddle' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Il gatto è saltato sul tavolo.',
              translation: 'The cat jumped onto the table.',
              usedNewWords: [
                { word: 'gatto', meaning: 'cat' },
                { word: 'è', meaning: 'is / has (auxiliary)' },
                { word: 'sul', meaning: 'on the' },
                { word: 'tavolo', meaning: 'table' },
              ],
            },
            {
              exPhrase: 'Ai bambini piace saltare sul letto.',
              translation: 'Children love to jump on the bed.',
              usedNewWords: [
                { word: 'Ai', meaning: 'to the (plural)' },
                { word: 'bambini', meaning: 'children' },
                { word: 'piace', meaning: 'is pleasing to / likes' },
                { word: 'letto', meaning: 'bed' },
              ],
            },
            {
              exPhrase: 'Salta sopra la pozzanghera.',
              translation: 'Jump over the puddle.',
              usedNewWords: [
                { word: 'sopra', meaning: 'over' },
                { word: 'la', meaning: 'the (feminine)' },
                { word: 'pozzanghera', meaning: 'puddle' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '고양이가 테이블 위로 뛰어올랐어요.',
              romanized: 'goyangiga teibeul wiro ttwieollasseoyo.',
              translation: 'The cat jumped onto the table.',
              usedNewWords: [
                { word: '고양이가', meaning: 'cat' },
                { word: '위로', meaning: 'onto / up to' },
              ],
            },
            {
              exPhrase: '아이들은 침대 위에서 뛰는 것을 좋아해요.',
              romanized: 'aideureun chimdae wieseo ttwineun geoseul joahaeyo.',
              translation: 'Children love to jump on the bed.',
              usedNewWords: [
                { word: '아이들은', meaning: 'children' },
                { word: '침대', meaning: 'bed' },
                { word: '위에서', meaning: 'on top of' },
                { word: '것을', meaning: 'the act of' },
                { word: '좋아해요', meaning: 'like' },
              ],
            },
            {
              exPhrase: '웅덩이를 뛰어넘어요.',
              romanized: 'ungdeongireul ttwieoneomeoyo.',
              translation: 'Jump over the puddle.',
              usedNewWords: [{ word: '웅덩이를', meaning: 'puddle' }],
            },
          ],
          JP: [
            {
              exPhrase: '猫がテーブルに飛び乗りました。',
              romanized: 'Neko ga teeburu ni tobinorimashita.',
              translation: 'The cat jumped onto the table.',
              usedNewWords: [{ word: '猫', meaning: 'cat' }],
            },
            {
              exPhrase: '子供たちはベッドの上で飛び跳ねるのが好きです。',
              romanized:
                'Kodomotachi wa beddo no ue de tobihaneru no ga suki desu.',
              translation: 'Children love to jump on the bed.',
              usedNewWords: [
                { word: '子供たち', meaning: 'children' },
                { word: 'の', meaning: '(possessive particle)' },
                { word: '上で', meaning: 'on top of' },
                { word: 'が', meaning: '(subject marker)' },
                { word: '好きです', meaning: 'like' },
              ],
            },
            {
              exPhrase: '水たまりを飛び越えて。',
              romanized: 'Mizutamari wo tobikoete.',
              translation: 'Jump over the puddle.',
              usedNewWords: [{ word: '水たまり', meaning: 'puddle' }],
            },
          ],
          ES: [
            {
              exPhrase: 'El gato saltó a la mesa.',
              translation: 'The cat jumped onto the table.',
              usedNewWords: [
                { word: 'gato', meaning: 'cat' },
                { word: 'mesa', meaning: 'table' },
              ],
            },
            {
              exPhrase: 'A los niños les encanta saltar en la cama.',
              translation: 'Children love to jump on the bed.',
              usedNewWords: [
                { word: 'niños', meaning: 'children' },
                { word: 'encantar', meaning: 'to love' },
                { word: 'cama', meaning: 'bed' },
              ],
            },
            {
              exPhrase: 'Salta por encima del charco.',
              translation: 'Jump over the puddle.',
              usedNewWords: [
                { word: 'por encima de', meaning: 'over' },
                { word: 'charco', meaning: 'puddle' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'bm-sit',
      word: 'Sit',
      head: 'Sit',
      tail: {
        translation: {
          DE: 'sitzen / sich setzen',
          CN: '坐',
          IT: 'sedersi',
          KR: '앉다',
          JP: '座る',
          ES: 'sentarse',
        },
        pronunciation: { CN: 'zuò', KR: 'antda', JP: 'suwaru' },
        examples: {
          DE: [
            {
              exPhrase: 'Bitte setz dich hier hin.',
              translation: 'Please sit down here.',
              usedNewWords: [
                { word: 'Bitte', meaning: 'please' },
                { word: 'dich', meaning: 'yourself' },
                { word: 'hier', meaning: 'here' },
              ],
            },
            {
              exPhrase: 'Sie sitzt am Fenster.',
              translation: 'She sits by the window.',
              usedNewWords: [
                { word: 'am', meaning: 'at the' },
                { word: 'Fenster', meaning: 'window' },
              ],
            },
            {
              exPhrase: 'Wir saßen auf dem Gras.',
              translation: 'We sat on the grass.',
              usedNewWords: [{ word: 'Gras', meaning: 'grass' }],
            },
          ],
          CN: [
            {
              exPhrase: '请坐在这里。',
              romanized: 'Qǐng zuò zài zhèlǐ.',
              translation: 'Please sit down here.',
              usedNewWords: [
                { word: '请', meaning: 'please' },
                { word: '这里', meaning: 'here' },
              ],
            },
            {
              exPhrase: '她坐在窗边。',
              romanized: 'Tā zuò zài chuāng biān.',
              translation: 'She sits by the window.',
              usedNewWords: [{ word: '窗边', meaning: 'by the window' }],
            },
            {
              exPhrase: '我们坐在草地上。',
              romanized: 'Wǒmen zuò zài cǎodì shàng.',
              translation: 'We sat on the grass.',
              usedNewWords: [{ word: '草地', meaning: 'grass / lawn' }],
            },
          ],
          IT: [
            {
              exPhrase: 'Siediti qui, per favore.',
              translation: 'Please sit down here.',
              usedNewWords: [
                { word: 'qui', meaning: 'here' },
                { word: 'per favore', meaning: 'please' },
              ],
            },
            {
              exPhrase: 'Lei si siede vicino alla finestra.',
              translation: 'She sits by the window.',
              usedNewWords: [
                { word: 'vicino a', meaning: 'near' },
                { word: 'alla', meaning: 'to the (feminine)' },
                { word: 'finestra', meaning: 'window' },
              ],
            },
            {
              exPhrase: "Ci siamo seduti sull'erba.",
              translation: 'We sat on the grass.',
              usedNewWords: [
                { word: 'Ci', meaning: 'we (reflexive)' },
                { word: "sull'", meaning: 'on the' },
                { word: 'erba', meaning: 'grass' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '여기 앉으세요.',
              romanized: 'yeogi anjeuseyo.',
              translation: 'Please sit down here.',
              usedNewWords: [{ word: '여기', meaning: 'here' }],
            },
            {
              exPhrase: '지은 씨는 창가에 앉아요.',
              romanized: 'jieun ssineun changgae anjayo.',
              translation: 'Jieun sits by the window.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '창가에', meaning: 'by the window' },
              ],
            },
            {
              exPhrase: '우리는 잔디에 앉았어요.',
              romanized: 'urineun jandie anjasseoyo.',
              translation: 'We sat on the grass.',
              usedNewWords: [{ word: '잔디에', meaning: 'on the grass' }],
            },
          ],
          JP: [
            {
              exPhrase: 'どうぞここに座ってください。',
              romanized: 'Douzo koko ni suwatte kudasai.',
              translation: 'Please sit down here.',
              usedNewWords: [
                { word: 'どうぞ', meaning: 'please' },
                { word: 'ここ', meaning: 'here' },
                { word: 'ください', meaning: 'please (do this)' },
              ],
            },
            {
              exPhrase: '由美さんは窓のそばに座ります。',
              romanized: 'Yumi-san wa mado no soba ni suwarimasu.',
              translation: 'Yumi sits by the window.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '窓', meaning: 'window' },
                { word: 'そばに', meaning: 'next to' },
              ],
            },
            {
              exPhrase: '私たちは芝生に座りました。',
              romanized: 'Watashitachi wa shibafu ni suwarimashita.',
              translation: 'We sat on the grass.',
              usedNewWords: [
                { word: '私たち', meaning: 'we' },
                { word: '芝生', meaning: 'grass' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'Siéntate aquí, por favor.',
              translation: 'Please sit down here.',
              usedNewWords: [
                { word: 'aquí', meaning: 'here' },
                { word: 'por favor', meaning: 'please' },
              ],
            },
            {
              exPhrase: 'Ella se sienta junto a la ventana.',
              translation: 'She sits by the window.',
              usedNewWords: [
                { word: 'junto a', meaning: 'next to' },
                { word: 'ventana', meaning: 'window' },
              ],
            },
            {
              exPhrase: 'Nos sentamos en la hierba.',
              translation: 'We sat on the grass.',
              usedNewWords: [{ word: 'hierba', meaning: 'grass' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'bm-stand',
      word: 'Stand',
      head: 'Stand',
      tail: {
        translation: {
          DE: 'stehen',
          CN: '站',
          IT: 'stare in piedi',
          KR: '서다',
          JP: '立つ',
          ES: 'estar de pie',
        },
        pronunciation: { CN: 'zhàn', KR: 'seoda', JP: 'tatsu' },
        examples: {
          DE: [
            {
              exPhrase: 'Bitte steh auf.',
              translation: 'Please stand up.',
              usedNewWords: [],
            },
            {
              exPhrase: 'Er steht in der Nähe der Tür.',
              translation: 'He stands near the door.',
              usedNewWords: [
                { word: 'in', meaning: 'in' },
                { word: 'der', meaning: 'the (dative/genitive)' },
                { word: 'Nähe', meaning: 'vicinity / near' },
                { word: 'Tür', meaning: 'door' },
              ],
            },
            {
              exPhrase: 'Sie standen in der Schlange.',
              translation: 'They stood in line.',
              usedNewWords: [{ word: 'Schlange', meaning: 'line / queue' }],
            },
          ],
          CN: [
            {
              exPhrase: '请站起来。',
              romanized: 'Qǐng zhàn qǐlái.',
              translation: 'Please stand up.',
              usedNewWords: [{ word: '起来', meaning: 'up' }],
            },
            {
              exPhrase: '他站在门附近。',
              romanized: 'Tā zhàn zài mén fùjìn.',
              translation: 'He stands near the door.',
              usedNewWords: [
                { word: '门', meaning: 'door' },
                { word: '附近', meaning: 'nearby' },
              ],
            },
            {
              exPhrase: '他们排队站着。',
              romanized: 'Tāmen páiduì zhànzhe.',
              translation: 'They stood in line.',
              usedNewWords: [
                { word: '他们', meaning: 'they' },
                { word: '排队', meaning: 'queue up' },
                { word: '着', meaning: '(ongoing state particle)' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Sono stato in piedi tutto il giorno.',
              translation: "I've been standing all day.",
              usedNewWords: [
                { word: 'Sono stato', meaning: 'I have been' },
                { word: 'tutto il giorno', meaning: 'all day' },
              ],
            },
            {
              exPhrase: 'Lui sta in piedi vicino alla porta.',
              translation: 'He stands near the door.',
              usedNewWords: [{ word: 'porta', meaning: 'door' }],
            },
            {
              exPhrase: 'Stavano in fila.',
              translation: 'They stood in line.',
              usedNewWords: [{ word: 'fila', meaning: 'line / queue' }],
            },
          ],
          KR: [
            {
              exPhrase: '일어서세요.',
              romanized: 'ireoseoseyo.',
              translation: 'Please stand up.',
              usedNewWords: [],
            },
            {
              exPhrase: '민수 씨는 문 근처에 서 있어요.',
              romanized: 'minsu ssineun mun geuncheoe seo isseoyo.',
              translation: 'Minsu stands near the door.',
              usedNewWords: [
                { word: '씨', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '문', meaning: 'door' },
                { word: '근처에', meaning: 'near' },
              ],
            },
            {
              exPhrase: '그들은 줄을 서 있었어요.',
              romanized: 'geudeureun jureul seo isseosseoyo.',
              translation: 'They stood in line.',
              usedNewWords: [
                { word: '그들은', meaning: 'they' },
                { word: '줄을', meaning: 'line / queue' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '立ってください。',
              romanized: 'Tatte kudasai.',
              translation: 'Please stand up.',
              usedNewWords: [],
            },
            {
              exPhrase: '健太さんはドアの近くに立っています。',
              romanized: 'Kenta-san wa doa no chikaku ni tatteimasu.',
              translation: 'Kenta stands near the door.',
              usedNewWords: [
                { word: 'さん', meaning: 'Mr. / Ms. (polite, after a name)' },
                { word: '近くに', meaning: 'near' },
              ],
            },
            {
              exPhrase: '彼らは列に並んで立っていました。',
              romanized: 'Karera wa retsu ni narande tatteimashita.',
              translation: 'They stood in line.',
              usedNewWords: [
                { word: '彼ら', meaning: 'they' },
                { word: '列', meaning: 'line / row' },
                { word: '並んで', meaning: 'lining up' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: 'He estado de pie todo el día.',
              translation: "I've been standing all day.",
              usedNewWords: [{ word: 'todo el día', meaning: 'all day' }],
            },
            {
              exPhrase: 'Él está de pie junto a la puerta.',
              translation: 'He stands near the door.',
              usedNewWords: [
                { word: 'junto a', meaning: 'next to' },
                { word: 'puerta', meaning: 'door' },
              ],
            },
            {
              exPhrase: 'Estaban de pie en la fila.',
              translation: 'They stood in line.',
              usedNewWords: [{ word: 'fila', meaning: 'line / row' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'bm-move',
      word: 'Move',
      head: 'Move',
      tail: {
        translation: {
          DE: 'sich bewegen',
          CN: '动 / 移动',
          IT: 'muoversi',
          KR: '움직이다',
          JP: '動く',
          ES: 'moverse',
        },
        pronunciation: {
          CN: 'dòng / yídòng',
          KR: 'umjikida',
          JP: 'ugoku',
        },
        examples: {
          DE: [
            {
              exPhrase: 'Beweg dich nicht!',
              translation: "Don't move!",
              usedNewWords: [{ word: 'nicht', meaning: 'not' }],
            },
            {
              exPhrase: 'Das Auto bewegte sich langsam.',
              translation: 'The car moved slowly.',
              usedNewWords: [
                { word: 'Das', meaning: 'the / this' },
                { word: 'Auto', meaning: 'car' },
              ],
            },
            {
              exPhrase: 'Ich kann meinen Arm nicht bewegen.',
              translation: "I can't move my arm.",
              usedNewWords: [
                { word: 'kann', meaning: 'can' },
                { word: 'meinen', meaning: 'my' },
                { word: 'Arm', meaning: 'arm' },
                { word: 'nicht', meaning: 'not' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '别动！',
              romanized: 'Bié dòng!',
              translation: "Don't move!",
              usedNewWords: [{ word: '别', meaning: "don't" }],
            },
            {
              exPhrase: '汽车缓慢地移动。',
              romanized: 'Qìchē huǎnmàn de yídòng.',
              translation: 'The car moved slowly.',
              usedNewWords: [
                { word: '汽车', meaning: 'car' },
                { word: '缓慢地', meaning: 'slowly' },
              ],
            },
            {
              exPhrase: '我的胳膊动不了。',
              romanized: 'Wǒ de gēbo dòng bù liǎo.',
              translation: "I can't move my arm.",
              usedNewWords: [
                { word: '我的', meaning: 'my' },
                { word: '胳膊', meaning: 'arm' },
                { word: '不了', meaning: 'unable to' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Non ti muovere!',
              translation: "Don't move!",
              usedNewWords: [
                { word: 'Non', meaning: 'not' },
                { word: 'ti', meaning: 'yourself' },
              ],
            },
            {
              exPhrase: "L'auto si muoveva lentamente.",
              translation: 'The car moved slowly.',
              usedNewWords: [{ word: "L'auto", meaning: 'the car' }],
            },
            {
              exPhrase: 'Non riesco a muovere il braccio.',
              translation: "I can't move my arm.",
              usedNewWords: [
                { word: 'Non riesco a', meaning: "I can't / I'm unable to" },
                { word: 'braccio', meaning: 'arm' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '움직이지 마세요!',
              romanized: 'umjikiji maseyo!',
              translation: "Don't move!",
              usedNewWords: [{ word: '마세요', meaning: "don't" }],
            },
            {
              exPhrase: '차가 천천히 움직였어요.',
              romanized: 'chaga cheoncheonhi umjigyeosseoyo.',
              translation: 'The car moved slowly.',
              usedNewWords: [{ word: '차가', meaning: 'car' }],
            },
            {
              exPhrase: '팔을 움직일 수 없어요.',
              romanized: 'pareul umjigil su eopseoyo.',
              translation: "I can't move my arm.",
              usedNewWords: [
                { word: '팔을', meaning: 'arm (object)' },
                { word: '수 없어요', meaning: "can't" },
              ],
            },
          ],
          JP: [
            {
              exPhrase: '動かないで！',
              romanized: 'Ugokanaide!',
              translation: "Don't move!",
              usedNewWords: [],
            },
            {
              exPhrase: '車はゆっくり動きました。',
              romanized: 'Kuruma wa yukkuri ugokimashita.',
              translation: 'The car moved slowly.',
              usedNewWords: [{ word: '車', meaning: 'car' }],
            },
            {
              exPhrase: '腕が動きません。',
              romanized: 'Ude ga ugokimasen.',
              translation: "I can't move my arm.",
              usedNewWords: [{ word: '腕', meaning: 'arm' }],
            },
          ],
          ES: [
            {
              exPhrase: '¡No te muevas!',
              translation: "Don't move!",
              usedNewWords: [],
            },
            {
              exPhrase: 'El coche se movía despacio.',
              translation: 'The car moved slowly.',
              usedNewWords: [
                { word: 'coche', meaning: 'car' },
                { word: 'despacio', meaning: 'slowly' },
              ],
            },
            {
              exPhrase: 'No puedo mover el brazo.',
              translation: "I can't move my arm.",
              usedNewWords: [
                { word: 'poder', meaning: 'can / to be able to' },
                { word: 'brazo', meaning: 'arm' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'bm-stop',
      word: 'Stop',
      head: 'Stop',
      tail: {
        translation: {
          DE: 'anhalten / aufhören',
          CN: '停',
          IT: 'fermarsi',
          KR: '멈추다',
          JP: '止まる',
          ES: 'detenerse',
        },
        pronunciation: {
          CN: 'tíng',
          KR: 'meomchuda',
          JP: 'tomaru',
        },
        examples: {
          DE: [
            {
              exPhrase: 'Halten Sie bitte hier an.',
              translation: 'Please stop here.',
              usedNewWords: [
                { word: 'Sie', meaning: 'you (formal)' },
                { word: 'bitte', meaning: 'please' },
                { word: 'hier', meaning: 'here' },
              ],
            },
            {
              exPhrase: 'Der Bus hielt plötzlich an.',
              translation: 'The bus stopped suddenly.',
              usedNewWords: [{ word: 'plötzlich', meaning: 'suddenly' }],
            },
            {
              exPhrase: 'Bitte hör auf zu reden.',
              translation: 'Please stop talking.',
              usedNewWords: [
                { word: 'reden', meaning: 'to talk / speak' },
                { word: 'zu', meaning: 'to' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '停在那里。',
              romanized: 'Tíng zài nàlǐ.',
              translation: 'Stop right there.',
              usedNewWords: [{ word: '那里', meaning: 'there' }],
            },
            {
              exPhrase: '公交车突然停了。',
              romanized: 'Gōngjiāochē túrán tíngle.',
              translation: 'The bus stopped suddenly.',
              usedNewWords: [
                { word: '突然', meaning: 'suddenly' },
                { word: '了', meaning: '(marks completed action)' },
              ],
            },
            {
              exPhrase: '我的手表停了。',
              romanized: 'Wǒ de shǒubiǎo tíng le.',
              translation: 'My watch stopped.',
              usedNewWords: [
                { word: '我的', meaning: 'my' },
                { word: '手表', meaning: 'watch' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Fermati proprio lì.',
              translation: 'Stop right there.',
              usedNewWords: [
                { word: 'proprio', meaning: 'exactly / right' },
                { word: 'lì', meaning: 'there' },
              ],
            },
            {
              exPhrase: "L'autobus si è fermato improvvisamente.",
              translation: 'The bus stopped suddenly.',
              usedNewWords: [{ word: 'improvvisamente', meaning: 'suddenly' }],
            },
            {
              exPhrase: 'Il mio orologio si è fermato.',
              translation: 'My watch stopped.',
              usedNewWords: [
                { word: 'mio', meaning: 'my' },
                { word: 'orologio', meaning: 'watch / clock' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '거기서 멈추세요.',
              romanized: 'geogiseo meomchuseyo.',
              translation: 'Stop right there.',
              usedNewWords: [{ word: '거기서', meaning: 'there' }],
            },
            {
              exPhrase: '버스가 갑자기 멈췄어요.',
              romanized: 'beoseuga gapjagi meomchwosseoyo.',
              translation: 'The bus stopped suddenly.',
              usedNewWords: [{ word: '갑자기', meaning: 'suddenly' }],
            },
            {
              exPhrase: '시계가 멈췄어요.',
              romanized: 'sigyega meomchwosseoyo.',
              translation: 'My watch stopped.',
              usedNewWords: [
                { word: '시계가', meaning: 'watch / clock (subject)' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: 'そこで止まって。',
              romanized: 'Soko de tomatte.',
              translation: 'Stop right there.',
              usedNewWords: [{ word: 'そこで', meaning: 'there' }],
            },
            {
              exPhrase: 'バスは突然止まりました。',
              romanized: 'Basu wa totsuzen tomarimashita.',
              translation: 'The bus stopped suddenly.',
              usedNewWords: [{ word: '突然', meaning: 'suddenly' }],
            },
            {
              exPhrase: '時計が止まりました。',
              romanized: 'Tokei ga tomarimashita.',
              translation: 'My watch stopped.',
              usedNewWords: [{ word: '時計', meaning: 'watch / clock' }],
            },
          ],
          ES: [
            {
              exPhrase: '¡Detente ahí mismo!',
              translation: 'Stop right there!',
              usedNewWords: [{ word: 'ahí mismo', meaning: 'right there' }],
            },
            {
              exPhrase: 'El autobús se detuvo de repente.',
              translation: 'The bus stopped suddenly.',
              usedNewWords: [
                { word: 'autobús', meaning: 'bus' },
                { word: 'de repente', meaning: 'suddenly' },
              ],
            },
            {
              exPhrase: 'Mi reloj se detuvo.',
              translation: 'My watch stopped.',
              usedNewWords: [{ word: 'reloj', meaning: 'watch / clock' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
  ],
}
