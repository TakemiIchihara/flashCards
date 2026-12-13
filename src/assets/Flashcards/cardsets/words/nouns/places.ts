import type { FlashcardsType } from '@/assets/Flashcards/Flashcards.type'

export const places: FlashcardsType<'noun'> = {
  id: 'noun-places',
  kind: 'noun',
  cards: [
    // ---------- Getting around ----------
    {
      id: 'place-station',
      word: 'station',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Bahnhof',
          CN: '车站',
          IT: 'stazione',
          KR: '역',
          JP: '駅',
        },
        pronunciation: { CN: 'chēzhàn', KR: 'yeok', JP: 'eki' },
        gender: { DE: 'm', IT: 'f' },
        plural: { DE: 'Bahnhöfe', IT: 'stazioni' },
      },
    },
    {
      id: 'place-airport',
      word: 'airport',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Flughafen',
          CN: '机场',
          IT: 'aeroporto',
          KR: '공항',
          JP: '空港',
        },
        pronunciation: { CN: 'jīchǎng', KR: 'gonghang', JP: 'kūkō' },
        gender: { DE: 'm', IT: 'm' },
        plural: { DE: 'Flughäfen', IT: 'aeroporti' },
      },
    },
    {
      id: 'place-bus-stop',
      word: 'bus stop',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Bushaltestelle',
          CN: '公交车站',
          IT: 'fermata del bus',
          KR: '버스 정류장',
          JP: 'バス停',
        },
        pronunciation: {
          CN: 'gōngjiāo chēzhàn',
          KR: 'beoseu jeongnyujang',
          JP: 'basutei',
        },
        gender: { DE: 'f', IT: 'f' },
        plural: { DE: 'Bushaltestellen', IT: 'fermate del bus' },
      },
    },
    {
      id: 'place-street',
      word: 'street',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Straße',
          CN: '街道',
          IT: 'strada',
          KR: '길',
          JP: '道',
        },
        pronunciation: { CN: 'jiēdào', KR: 'gil', JP: 'michi' },
        gender: { DE: 'f', IT: 'f' },
        plural: { DE: 'Straßen', IT: 'strade' },
      },
    },
    {
      id: 'place-town',
      word: 'town',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Stadt',
          CN: '城市',
          IT: 'città',
          KR: '도시',
          JP: '町',
        },
        pronunciation: { CN: 'chéngshì', KR: 'dosi', JP: 'machi' },
        gender: { DE: 'f', IT: 'f' },
        plural: { DE: 'Städte' },
      },
    },
    // ---------- Shops & eating out ----------
    {
      id: 'place-shop',
      word: 'shop',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Geschäft',
          CN: '商店',
          IT: 'negozio',
          KR: '가게',
          JP: '店',
        },
        pronunciation: { CN: 'shāngdiàn', KR: 'gage', JP: 'mise' },
        gender: { DE: 'n', IT: 'm' },
        plural: { DE: 'Geschäfte', IT: 'negozi' },
      },
    },
    {
      id: 'place-supermarket',
      word: 'supermarket',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Supermarkt',
          CN: '超市',
          IT: 'supermercato',
          KR: '슈퍼마켓',
          JP: 'スーパー',
        },
        pronunciation: { CN: 'chāoshì', KR: 'syupeomaket', JP: 'sūpā' },
        gender: { DE: 'm', IT: 'm' },
        plural: { DE: 'Supermärkte', IT: 'supermercati' },
      },
    },
    {
      id: 'place-restaurant',
      word: 'restaurant',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Restaurant',
          CN: '餐厅',
          IT: 'ristorante',
          KR: '식당',
          JP: 'レストラン',
        },
        pronunciation: { CN: 'cāntīng', KR: 'sikdang', JP: 'resutoran' },
        gender: { DE: 'n', IT: 'm' },
        plural: { DE: 'Restaurants', IT: 'ristoranti' },
      },
    },
    {
      id: 'place-cafe',
      word: 'café',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Café',
          CN: '咖啡馆',
          IT: 'bar',
          KR: '카페',
          JP: 'カフェ',
        },
        pronunciation: { CN: 'kāfēiguǎn', KR: 'kape', JP: 'kafe' },
        gender: { DE: 'n', IT: 'm' },
        plural: { DE: 'Cafés' },
      },
    },
    // ---------- Services ----------
    {
      id: 'place-bank',
      word: 'bank',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Bank',
          CN: '银行',
          IT: 'banca',
          KR: '은행',
          JP: '銀行',
        },
        pronunciation: { CN: 'yínháng', KR: 'eunhaeng', JP: 'ginkō' },
        gender: { DE: 'f', IT: 'f' },
        plural: { DE: 'Banken', IT: 'banche' },
      },
    },
    {
      id: 'place-post-office',
      word: 'post office',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Postamt',
          CN: '邮局',
          IT: 'ufficio postale',
          KR: '우체국',
          JP: '郵便局',
        },
        pronunciation: { CN: 'yóujú', KR: 'ucheguk', JP: 'yūbinkyoku' },
        gender: { DE: 'n', IT: 'm' },
        plural: { DE: 'Postämter', IT: 'uffici postali' },
      },
    },
    {
      id: 'place-hospital',
      word: 'hospital',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Krankenhaus',
          CN: '医院',
          IT: 'ospedale',
          KR: '병원',
          JP: '病院',
        },
        pronunciation: { CN: 'yīyuàn', KR: 'byeongwon', JP: 'byōin' },
        gender: { DE: 'n', IT: 'm' },
        plural: { DE: 'Krankenhäuser', IT: 'ospedali' },
      },
    },
    {
      id: 'place-pharmacy',
      word: 'pharmacy',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Apotheke',
          CN: '药店',
          IT: 'farmacia',
          KR: '약국',
          JP: '薬局',
        },
        pronunciation: { CN: 'yàodiàn', KR: 'yakguk', JP: 'yakkyoku' },
        gender: { DE: 'f', IT: 'f' },
        plural: { DE: 'Apotheken', IT: 'farmacie' },
      },
    },
    {
      id: 'place-police-station',
      word: 'police station',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Polizeiwache',
          CN: '派出所',
          IT: 'commissariato',
          KR: '경찰서',
          JP: '警察署',
        },
        pronunciation: {
          CN: 'pàichūsuǒ',
          KR: 'gyeongchalseo',
          JP: 'keisatsusho',
        },
        gender: { DE: 'f', IT: 'm' },
        plural: { DE: 'Polizeiwachen', IT: 'commissariati' },
      },
    },
    {
      id: 'place-hotel',
      word: 'hotel',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Hotel',
          CN: '酒店',
          IT: 'albergo',
          KR: '호텔',
          JP: 'ホテル',
        },
        pronunciation: { CN: 'jiǔdiàn', KR: 'hotel', JP: 'hoteru' },
        gender: { DE: 'n', IT: 'm' },
        plural: { DE: 'Hotels', IT: 'alberghi' },
      },
    },
    // ---------- Work, study & free time ----------
    {
      id: 'place-office',
      word: 'office',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Büro',
          CN: '办公室',
          IT: 'ufficio',
          KR: '사무실',
          JP: '事務所',
        },
        pronunciation: { CN: 'bàngōngshì', KR: 'samusil', JP: 'jimusho' },
        gender: { DE: 'n', IT: 'm' },
        plural: { DE: 'Büros', IT: 'uffici' },
      },
    },
    {
      id: 'place-school',
      word: 'school',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Schule',
          CN: '学校',
          IT: 'scuola',
          KR: '학교',
          JP: '学校',
        },
        pronunciation: { CN: 'xuéxiào', KR: 'hakgyo', JP: 'gakkō' },
        gender: { DE: 'f', IT: 'f' },
        plural: { DE: 'Schulen', IT: 'scuole' },
      },
    },
    {
      id: 'place-library',
      word: 'library',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Bibliothek',
          CN: '图书馆',
          IT: 'biblioteca',
          KR: '도서관',
          JP: '図書館',
        },
        pronunciation: { CN: 'túshūguǎn', KR: 'doseogwan', JP: 'toshokan' },
        gender: { DE: 'f', IT: 'f' },
        plural: { DE: 'Bibliotheken', IT: 'biblioteche' },
      },
    },
    {
      id: 'place-park',
      word: 'park',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Park',
          CN: '公园',
          IT: 'parco',
          KR: '공원',
          JP: '公園',
        },
        pronunciation: { CN: 'gōngyuán', KR: 'gongwon', JP: 'kōen' },
        gender: { DE: 'm', IT: 'm' },
        plural: { DE: 'Parks', IT: 'parchi' },
      },
    },
    {
      id: 'place-museum',
      word: 'museum',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Museum',
          CN: '博物馆',
          IT: 'museo',
          KR: '박물관',
          JP: '博物館',
        },
        pronunciation: {
          CN: 'bówùguǎn',
          KR: 'bangmulgwan',
          JP: 'hakubutsukan',
        },
        gender: { DE: 'n', IT: 'm' },
        plural: { DE: 'Museen', IT: 'musei' },
      },
    },
  ],
}
