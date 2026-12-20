import type { FlashcardsType } from '../../Flashcards.type'

export const feelings: FlashcardsType<'phrase'> = {
  id: 'phrases-feelings',
  kind: 'phrase',
  cards: [
    {
      id: 'phrase-im-tired',
      word: "I'm tired",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich bin müde',
          CN: '我很累',
          IT: 'Sono stanco/a',
          KR: '피곤해요',
          JP: '疲れました',
          ES: 'Estoy cansado/a',
        },
        pronunciation: {
          CN: 'wǒ hěn lèi',
          KR: 'pigonhaeyo',
          JP: 'tsukaremashita',
        },
        usedNewWords: [
          {
            word: 'tired',
            meaning: [
              { lang: 'DE', text: 'müde' },
              { lang: 'CN', text: '累', pronunciation: 'lèi' },
              { lang: 'IT', text: 'stanco' },
              { lang: 'KR', text: '피곤', pronunciation: 'pigon' },
              { lang: 'JP', text: '疲れる', pronunciation: 'tsukareru' },
              { lang: 'ES', text: 'cansado' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-im-hungry',
      word: "I'm hungry",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich habe Hunger',
          CN: '我饿了',
          IT: 'Ho fame',
          KR: '배고파요',
          JP: 'お腹がすきました',
          ES: 'Tengo hambre',
        },
        pronunciation: {
          CN: 'wǒ è le',
          KR: 'baegopayo',
          JP: 'onaka ga sukimashita',
        },
        usedNewWords: [
          {
            word: 'hunger / hungry',
            meaning: [
              { lang: 'DE', text: 'Hunger' },
              { lang: 'CN', text: '饿', pronunciation: 'è' },
              { lang: 'IT', text: 'fame' },
              { lang: 'ES', text: 'hambre' },
            ],
          },
          {
            word: 'stomach',
            meaning: [
              { lang: 'KR', text: '배', pronunciation: 'bae' },
              { lang: 'JP', text: 'お腹', pronunciation: 'onaka' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-im-thirsty',
      word: "I'm thirsty",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich habe Durst',
          CN: '我渴了',
          IT: 'Ho sete',
          KR: '목말라요',
          JP: '喉が渇きました',
          ES: 'Tengo sed',
        },
        pronunciation: {
          CN: 'wǒ kě le',
          KR: 'mongmallayo',
          JP: 'nodo ga kawakimashita',
        },
        usedNewWords: [
          {
            word: 'thirst / thirsty',
            meaning: [
              { lang: 'DE', text: 'Durst' },
              { lang: 'CN', text: '渴', pronunciation: 'kě' },
              { lang: 'IT', text: 'sete' },
              { lang: 'ES', text: 'sed' },
            ],
          },
          {
            word: 'throat',
            meaning: [
              { lang: 'KR', text: '목', pronunciation: 'mok' },
              { lang: 'JP', text: '喉', pronunciation: 'nodo' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-im-happy',
      word: "I'm happy",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich bin glücklich',
          CN: '我很开心',
          IT: 'Sono felice',
          KR: '기뻐요',
          JP: '嬉しいです',
          ES: 'Estoy feliz',
        },
        pronunciation: {
          CN: 'wǒ hěn kāixīn',
          KR: 'gippeoyo',
          JP: 'ureshii desu',
        },
        usedNewWords: [
          {
            word: 'happy',
            meaning: [
              { lang: 'DE', text: 'glücklich' },
              { lang: 'CN', text: '开心', pronunciation: 'kāixīn' },
              { lang: 'IT', text: 'felice' },
              { lang: 'KR', text: '기쁘다', pronunciation: 'gippeuda' },
              { lang: 'JP', text: '嬉しい', pronunciation: 'ureshii' },
              { lang: 'ES', text: 'feliz' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-im-busy',
      word: "I'm busy",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich bin beschäftigt',
          CN: '我很忙',
          IT: 'Sono impegnato/a',
          KR: '바빠요',
          JP: '忙しいです',
          ES: 'Estoy ocupado/a',
        },
        pronunciation: {
          CN: 'wǒ hěn máng',
          KR: 'bappayo',
          JP: 'isogashii desu',
        },
        usedNewWords: [
          {
            word: 'busy',
            meaning: [
              { lang: 'DE', text: 'beschäftigt' },
              { lang: 'CN', text: '忙', pronunciation: 'máng' },
              { lang: 'IT', text: 'impegnato' },
              { lang: 'KR', text: '바쁘다', pronunciation: 'bappeuda' },
              { lang: 'JP', text: '忙しい', pronunciation: 'isogashii' },
              { lang: 'ES', text: 'ocupado' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-im-cold',
      word: "I'm cold",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Mir ist kalt',
          CN: '我很冷',
          IT: 'Ho freddo',
          KR: '추워요',
          JP: '寒いです',
          ES: 'Tengo frío',
        },
        pronunciation: {
          CN: 'wǒ hěn lěng',
          KR: 'chuwoyo',
          JP: 'samui desu',
        },
        usedNewWords: [
          {
            word: 'cold',
            meaning: [
              { lang: 'DE', text: 'kalt' },
              { lang: 'CN', text: '冷', pronunciation: 'lěng' },
              { lang: 'IT', text: 'freddo' },
              { lang: 'KR', text: '춥다', pronunciation: 'chupda' },
              { lang: 'JP', text: '寒い', pronunciation: 'samui' },
              { lang: 'ES', text: 'frío' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-im-hot',
      word: "I'm hot",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Mir ist heiß',
          CN: '我很热',
          IT: 'Ho caldo',
          KR: '더워요',
          JP: '暑いです',
          ES: 'Tengo calor',
        },
        pronunciation: {
          CN: 'wǒ hěn rè',
          KR: 'deowoyo',
          JP: 'atsui desu',
        },
        usedNewWords: [
          {
            word: 'hot',
            meaning: [
              { lang: 'DE', text: 'heiß' },
              { lang: 'CN', text: '热', pronunciation: 'rè' },
              { lang: 'IT', text: 'caldo' },
              { lang: 'KR', text: '덥다', pronunciation: 'deopda' },
              { lang: 'JP', text: '暑い', pronunciation: 'atsui' },
              { lang: 'ES', text: 'calor' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-im-bored',
      word: "I'm bored",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Mir ist langweilig',
          CN: '好无聊',
          IT: 'Mi annoio',
          KR: '심심해요',
          JP: '退屈です',
          ES: 'Estoy aburrido/a',
        },
        pronunciation: {
          CN: 'hǎo wúliáo',
          KR: 'simsimhaeyo',
          JP: 'taikutsu desu',
        },
        usedNewWords: [
          {
            word: 'boring / bored',
            meaning: [
              { lang: 'DE', text: 'langweilig' },
              { lang: 'CN', text: '无聊', pronunciation: 'wúliáo' },
              { lang: 'IT', text: 'annoiarsi' },
              { lang: 'KR', text: '심심하다', pronunciation: 'simsimhada' },
              { lang: 'JP', text: '退屈', pronunciation: 'taikutsu' },
              { lang: 'ES', text: 'aburrido' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-im-worried',
      word: "I'm worried",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich mache mir Sorgen',
          CN: '我很担心',
          IT: 'Sono preoccupato/a',
          KR: '걱정돼요',
          JP: '心配です',
          ES: 'Estoy preocupado/a',
        },
        pronunciation: {
          CN: 'wǒ hěn dānxīn',
          KR: 'geokjeongdwaeyo',
          JP: 'shinpai desu',
        },
        usedNewWords: [
          {
            word: 'worry',
            meaning: [
              { lang: 'DE', text: 'Sorgen' },
              { lang: 'CN', text: '担心', pronunciation: 'dānxīn' },
              { lang: 'IT', text: 'preoccupato' },
              { lang: 'KR', text: '걱정', pronunciation: 'geokjeong' },
              { lang: 'JP', text: '心配', pronunciation: 'shinpai' },
              { lang: 'ES', text: 'preocupado' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-i-dont-feel-well',
      word: "I don't feel well",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Mir geht es nicht gut',
          CN: '我不舒服',
          IT: 'Non mi sento bene',
          KR: '몸이 안 좋아요',
          JP: '気分が悪いです',
          ES: 'No me encuentro bien',
        },
        pronunciation: {
          CN: 'wǒ bù shūfu',
          KR: 'momi an joayo',
          JP: 'kibun ga warui desu',
        },
        usedNewWords: [
          {
            word: 'comfortable',
            meaning: [{ lang: 'CN', text: '舒服', pronunciation: 'shūfu' }],
          },
          {
            word: 'body',
            meaning: [{ lang: 'KR', text: '몸', pronunciation: 'mom' }],
          },
          {
            word: 'feeling',
            meaning: [{ lang: 'JP', text: '気分', pronunciation: 'kibun' }],
          },
        ],
      },
    },
    {
      id: 'phrase-i-have-a-headache',
      word: 'I have a headache',
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich habe Kopfschmerzen',
          CN: '我头疼',
          IT: 'Ho mal di testa',
          KR: '머리가 아파요',
          JP: '頭が痛いです',
          ES: 'Me duele la cabeza',
        },
        pronunciation: {
          CN: 'wǒ tóuténg',
          KR: 'meoriga apayo',
          JP: 'atama ga itai desu',
        },
        usedNewWords: [
          {
            word: 'head',
            meaning: [
              { lang: 'DE', text: 'Kopf' },
              { lang: 'CN', text: '头', pronunciation: 'tóu' },
              { lang: 'IT', text: 'testa' },
              { lang: 'KR', text: '머리', pronunciation: 'meori' },
              { lang: 'JP', text: '頭', pronunciation: 'atama' },
              { lang: 'ES', text: 'cabeza' },
            ],
          },
          {
            word: 'pain / hurt',
            meaning: [
              { lang: 'DE', text: 'Schmerzen' },
              { lang: 'CN', text: '疼', pronunciation: 'téng' },
              { lang: 'IT', text: 'mal' },
              { lang: 'KR', text: '아프다', pronunciation: 'apeuda' },
              { lang: 'JP', text: '痛い', pronunciation: 'itai' },
              { lang: 'ES', text: 'doler' },
            ],
          },
        ],
      },
    },
    {
      id: 'phrase-im-looking-forward-to-it',
      word: "I'm looking forward to it",
      masteryLevel: 1,
      tail: {
        translation: {
          DE: 'Ich freue mich darauf',
          CN: '我很期待',
          IT: "Non vedo l'ora",
          KR: '기대돼요',
          JP: '楽しみです',
          ES: 'Tengo muchas ganas',
        },
        pronunciation: {
          CN: 'wǒ hěn qīdài',
          KR: 'gidaedwaeyo',
          JP: 'tanoshimi desu',
        },
        usedNewWords: [
          {
            word: 'look forward to',
            meaning: [
              { lang: 'DE', text: 'sich freuen auf' },
              { lang: 'CN', text: '期待', pronunciation: 'qīdài' },
              { lang: 'KR', text: '기대', pronunciation: 'gidae' },
              { lang: 'JP', text: '楽しみ', pronunciation: 'tanoshimi' },
              { lang: 'ES', text: 'tener ganas' },
            ],
          },
        ],
      },
    },
  ],
}
