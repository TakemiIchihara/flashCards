import type { FlashcardsType } from '../../Flashcards.type'

export const shopping: FlashcardsType<'phrase'> = {
  id: 'phrases-shopping',
  kind: 'phrase',
  cards: [
    {
      id: 'phrase-do-you-have',
      word: 'Do you have …?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Haben Sie …?',
          CN: '有…吗?',
          IT: 'Avete …?',
          KR: '…있어요?',
          JP: '…はありますか?',
          ES: '¿Tienen …?',
        },
        pronunciation: {
          CN: 'yǒu … ma',
          KR: '… isseoyo',
          JP: '… wa arimasu ka',
        },
        usedNewWords: [
          {
            word: 'have / there is',
            meaning: [
              { lang: 'DE', text: 'haben' },
              { lang: 'CN', text: '有', pronunciation: 'yǒu' },
              { lang: 'IT', text: 'avere' },
              { lang: 'KR', text: '있다', pronunciation: 'itda' },
              { lang: 'JP', text: 'ある', pronunciation: 'aru' },
              { lang: 'ES', text: 'tener' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-im-just-looking',
      word: "I'm just looking",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich schaue nur',
          CN: '我只是看看',
          IT: 'Sto solo guardando',
          KR: '그냥 구경하는 거예요',
          JP: '見ているだけです',
          ES: 'Solo estoy mirando',
        },
        pronunciation: {
          CN: 'wǒ zhǐshì kànkan',
          KR: 'geunyang gugyeonghaneun geoyeyo',
          JP: 'mite iru dake desu',
        },
        usedNewWords: [
          {
            word: 'look',
            meaning: [
              { lang: 'DE', text: 'schauen' },
              { lang: 'CN', text: '看', pronunciation: 'kàn' },
              { lang: 'IT', text: 'guardare' },
              { lang: 'KR', text: '구경하다', pronunciation: 'gugyeonghada' },
              { lang: 'JP', text: '見る', pronunciation: 'miru' },
              { lang: 'ES', text: 'mirar' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-can-i-try-this-on',
      word: 'Can I try this on?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Kann ich das anprobieren?',
          CN: '可以试穿吗?',
          IT: 'Posso provarlo?',
          KR: '입어 봐도 돼요?',
          JP: '試着してもいいですか?',
          ES: '¿Puedo probármelo?',
        },
        pronunciation: {
          CN: 'kěyǐ shìchuān ma',
          KR: 'ibeo bwado dwaeyo',
          JP: 'shichaku shite mo ii desu ka',
        },
        usedNewWords: [
          {
            word: 'try on',
            meaning: [
              { lang: 'DE', text: 'anprobieren' },
              { lang: 'CN', text: '试穿', pronunciation: 'shìchuān' },
              { lang: 'IT', text: 'provare' },
              { lang: 'JP', text: '試着', pronunciation: 'shichaku' },
              { lang: 'ES', text: 'probarse' },
            ],
          },
          {
            word: 'wear',
            meaning: [{ lang: 'KR', text: '입다', pronunciation: 'ipda' }],
          },
        ],
      },
    },
    {
      id: 'phrase-a-bigger-size',
      word: 'Do you have a bigger size?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Haben Sie das eine Nummer größer?',
          CN: '有大一点的吗?',
          IT: "C'è una taglia più grande?",
          KR: '더 큰 사이즈 있어요?',
          JP: 'もっと大きいサイズはありますか?',
          ES: '¿Hay una talla más grande?',
        },
        pronunciation: {
          CN: 'yǒu dà yìdiǎn de ma',
          KR: 'deo keun saijeu isseoyo',
          JP: 'motto ōkii saizu wa arimasu ka',
        },
        usedNewWords: [
          {
            word: 'big',
            meaning: [
              { lang: 'DE', text: 'groß' },
              { lang: 'CN', text: '大', pronunciation: 'dà' },
              { lang: 'IT', text: 'grande' },
              { lang: 'KR', text: '크다', pronunciation: 'keuda' },
              { lang: 'JP', text: '大きい', pronunciation: 'ōkii' },
              { lang: 'ES', text: 'grande' },
            ],
          },
          {
            word: 'size',
            meaning: [
              { lang: 'DE', text: 'Nummer' },
              { lang: 'IT', text: 'taglia' },
              { lang: 'KR', text: '사이즈', pronunciation: 'saijeu' },
              { lang: 'JP', text: 'サイズ', pronunciation: 'saizu' },
              { lang: 'ES', text: 'talla' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-another-colour',
      word: 'Do you have it in another colour?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Gibt es das in einer anderen Farbe?',
          CN: '有别的颜色吗?',
          IT: "C'è in un altro colore?",
          KR: '다른 색 있어요?',
          JP: '他の色はありますか?',
          ES: '¿Lo tienen en otro color?',
        },
        pronunciation: {
          CN: 'yǒu bié de yánsè ma',
          KR: 'dareun saek isseoyo',
          JP: 'hoka no iro wa arimasu ka',
        },
        usedNewWords: [
          {
            word: 'colour',
            meaning: [
              { lang: 'DE', text: 'Farbe' },
              { lang: 'CN', text: '颜色', pronunciation: 'yánsè' },
              { lang: 'IT', text: 'colore' },
              { lang: 'KR', text: '색', pronunciation: 'saek' },
              { lang: 'JP', text: '色', pronunciation: 'iro' },
              { lang: 'ES', text: 'color' },
            ],
          },
          {
            word: 'other',
            meaning: [
              { lang: 'DE', text: 'andere' },
              { lang: 'CN', text: '别的', pronunciation: 'bié de' },
              { lang: 'IT', text: 'altro' },
              { lang: 'KR', text: '다른', pronunciation: 'dareun' },
              { lang: 'JP', text: '他の', pronunciation: 'hoka no' },
              { lang: 'ES', text: 'otro' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-too-expensive',
      word: "It's too expensive",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Das ist zu teuer',
          CN: '太贵了',
          IT: 'È troppo caro',
          KR: '너무 비싸요',
          JP: '高すぎます',
          ES: 'Es demasiado caro',
        },
        pronunciation: {
          CN: 'tài guì le',
          KR: 'neomu bissayo',
          JP: 'takasugimasu',
        },
        usedNewWords: [
          {
            word: 'expensive',
            meaning: [
              { lang: 'DE', text: 'teuer' },
              { lang: 'CN', text: '贵', pronunciation: 'guì' },
              { lang: 'IT', text: 'caro' },
              { lang: 'KR', text: '비싸다', pronunciation: 'bissada' },
              { lang: 'JP', text: '高い', pronunciation: 'takai' },
              { lang: 'ES', text: 'caro' },
            ],
          },
          {
            word: 'too (much)',
            meaning: [
              { lang: 'DE', text: 'zu' },
              { lang: 'CN', text: '太', pronunciation: 'tài' },
              { lang: 'IT', text: 'troppo' },
              { lang: 'KR', text: '너무', pronunciation: 'neomu' },
              { lang: 'JP', text: '〜すぎる', pronunciation: 'sugiru' },
              { lang: 'ES', text: 'demasiado' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-can-you-give-me-a-discount',
      word: 'Can you make it cheaper?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Geht es etwas billiger?',
          CN: '能便宜一点吗?',
          IT: 'Può farmi uno sconto?',
          KR: '좀 깎아 주세요',
          JP: '少し安くなりますか?',
          ES: '¿Me puede hacer un descuento?',
        },
        pronunciation: {
          CN: 'néng piányi yìdiǎn ma',
          KR: 'jom kkakka juseyo',
          JP: 'sukoshi yasuku narimasu ka',
        },
        usedNewWords: [
          {
            word: 'cheap',
            meaning: [
              { lang: 'DE', text: 'billig' },
              { lang: 'CN', text: '便宜', pronunciation: 'piányi' },
              { lang: 'JP', text: '安い', pronunciation: 'yasui' },
            ],
          },
          {
            word: 'discount',
            meaning: [
              { lang: 'IT', text: 'sconto' },
              { lang: 'KR', text: '깎다', pronunciation: 'kkakda' },
              { lang: 'ES', text: 'descuento' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-ill-take-it',
      word: "I'll take it",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich nehme es',
          CN: '我要这个',
          IT: 'Lo prendo',
          KR: '이걸로 할게요',
          JP: 'これにします',
          ES: 'Me lo llevo',
        },
        pronunciation: {
          CN: 'wǒ yào zhège',
          KR: 'igeollo halgeyo',
          JP: 'kore ni shimasu',
        },
        usedNewWords: [
          {
            word: 'take',
            meaning: [
              { lang: 'DE', text: 'nehmen' },
              { lang: 'CN', text: '要', pronunciation: 'yào' },
              { lang: 'IT', text: 'prendere' },
              { lang: 'ES', text: 'llevarse' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-can-i-pay-by-card',
      word: 'Can I pay by card?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Kann ich mit Karte zahlen?',
          CN: '可以刷卡吗?',
          IT: 'Posso pagare con la carta?',
          KR: '카드 돼요?',
          JP: 'カードで払えますか?',
          ES: '¿Puedo pagar con tarjeta?',
        },
        pronunciation: {
          CN: 'kěyǐ shuākǎ ma',
          KR: 'kadeu dwaeyo',
          JP: 'kādo de haraemasu ka',
        },
        usedNewWords: [
          {
            word: 'card',
            meaning: [
              { lang: 'DE', text: 'Karte' },
              { lang: 'CN', text: '刷卡', pronunciation: 'shuākǎ' },
              { lang: 'IT', text: 'carta' },
              { lang: 'KR', text: '카드', pronunciation: 'kadeu' },
              { lang: 'JP', text: 'カード', pronunciation: 'kādo' },
              { lang: 'ES', text: 'tarjeta' },
            ],
          },
          {
            word: 'pay',
            meaning: [
              { lang: 'DE', text: 'zahlen' },
              { lang: 'IT', text: 'pagare' },
              { lang: 'JP', text: '払う', pronunciation: 'harau' },
              { lang: 'ES', text: 'pagar' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-ill-pay-in-cash',
      word: "I'll pay in cash",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich zahle bar',
          CN: '我付现金',
          IT: 'Pago in contanti',
          KR: '현금으로 할게요',
          JP: '現金で払います',
          ES: 'Pago en efectivo',
        },
        pronunciation: {
          CN: 'wǒ fù xiànjīn',
          KR: 'hyeongeumeuro halgeyo',
          JP: 'genkin de haraimasu',
        },
        usedNewWords: [
          {
            word: 'cash',
            meaning: [
              { lang: 'DE', text: 'bar' },
              { lang: 'CN', text: '现金', pronunciation: 'xiànjīn' },
              { lang: 'IT', text: 'contanti' },
              { lang: 'KR', text: '현금', pronunciation: 'hyeongeum' },
              { lang: 'JP', text: '現金', pronunciation: 'genkin' },
              { lang: 'ES', text: 'efectivo' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-a-bag-please',
      word: 'A bag, please',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Eine Tüte, bitte',
          CN: '请给我一个袋子',
          IT: 'Un sacchetto, per favore',
          KR: '봉투 주세요',
          JP: '袋をください',
          ES: 'Una bolsa, por favor',
        },
        pronunciation: {
          CN: 'qǐng gěi wǒ yí ge dàizi',
          KR: 'bongtu juseyo',
          JP: 'fukuro o kudasai',
        },
        usedNewWords: [
          {
            word: 'bag',
            meaning: [
              { lang: 'DE', text: 'Tüte' },
              { lang: 'CN', text: '袋子', pronunciation: 'dàizi' },
              { lang: 'IT', text: 'sacchetto' },
              { lang: 'KR', text: '봉투', pronunciation: 'bongtu' },
              { lang: 'JP', text: '袋', pronunciation: 'fukuro' },
              { lang: 'ES', text: 'bolsa' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-a-receipt-please',
      word: 'Can I have a receipt?',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Kann ich eine Quittung haben?',
          CN: '可以给我小票吗?',
          IT: 'Posso avere lo scontrino?',
          KR: '영수증 주세요',
          JP: 'レシートをください',
          ES: '¿Me puede dar el recibo?',
        },
        pronunciation: {
          CN: 'kěyǐ gěi wǒ xiǎopiào ma',
          KR: 'yeongsujeung juseyo',
          JP: 'reshīto o kudasai',
        },
        usedNewWords: [
          {
            word: 'receipt',
            meaning: [
              { lang: 'DE', text: 'Quittung' },
              { lang: 'CN', text: '小票', pronunciation: 'xiǎopiào' },
              { lang: 'IT', text: 'scontrino' },
              { lang: 'KR', text: '영수증', pronunciation: 'yeongsujeung' },
              { lang: 'JP', text: 'レシート', pronunciation: 'reshīto' },
              { lang: 'ES', text: 'recibo' },
            ],
          },
        ],
      },
    },
  ],
}
