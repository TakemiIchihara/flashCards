import type { FlashcardsType } from '@/assets/Flashcards/Flashcards.type'

export const opinions: FlashcardsType<'verb'> = {
  id: 'opinions',
  kind: 'verb',
  cards: [
    {
      id: 'op-good',
      word: 'Good',
      head: 'Good',
      tail: {
        translation: {
          DE: 'gut',
          CN: '好',
          IT: 'buono',
          KR: '좋다',
          JP: 'いい',
          ES: 'bueno',
        },
        pronunciation: { CN: 'hǎo', KR: 'jota', JP: 'ii' },
        examples: {
          DE: [
            {
              exPhrase: 'Das ist eine gute Idee!',
              translation: "That's a good idea!",
              usedNewWords: [{ word: 'Idee', meaning: 'idea' }],
            },
            {
              exPhrase: 'Der Film war richtig gut.',
              translation: 'The movie was really good.',
              usedNewWords: [
                { word: 'Film', meaning: 'movie' },
                { word: 'richtig', meaning: 'really' },
              ],
            },
            {
              exPhrase: 'Klingt gut!',
              translation: 'Sounds good!',
              usedNewWords: [{ word: 'klingen', meaning: 'sound' }],
            },
          ],
          CN: [
            {
              exPhrase: '好主意！',
              romanized: 'Hǎo zhǔyi!',
              translation: 'Good idea!',
              usedNewWords: [{ word: '主意', meaning: 'idea' }],
            },
            {
              exPhrase: '这部电影很好看。',
              romanized: 'Zhè bù diànyǐng hěn hǎokàn.',
              translation: 'This movie is really good.',
              usedNewWords: [
                { word: '电影', meaning: 'movie' },
                { word: '好看', meaning: 'good (to watch), good-looking' },
              ],
            },
            {
              exPhrase: '听起来不错！',
              romanized: 'Tīng qǐlái búcuò!',
              translation: 'Sounds good!',
              usedNewWords: [
                { word: '听起来', meaning: 'sound (like)' },
                { word: '不错', meaning: 'pretty good (lit. not bad)' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Buona idea!',
              translation: 'Good idea!',
              usedNewWords: [{ word: 'idea', meaning: 'idea' }],
            },
            {
              exPhrase: 'Il film era proprio bello.',
              translation: 'The movie was really good.',
              usedNewWords: [
                {
                  word: 'bello',
                  meaning: 'good, nice (for movies, places, things)',
                },
                { word: 'proprio', meaning: 'really' },
              ],
            },
            {
              exPhrase: 'Va bene, per me va bene.',
              translation: 'OK, that works for me.',
              usedNewWords: [{ word: 'va bene', meaning: "OK, that's fine" }],
            },
          ],
          KR: [
            {
              exPhrase: '좋은 생각이에요!',
              romanized: 'joeun saenggagieyo!',
              translation: "That's a good idea!",
              usedNewWords: [{ word: '생각', meaning: 'thought, idea' }],
            },
            {
              exPhrase: '그 영화 진짜 좋았어요.',
              romanized: 'geu yeonghwa jinjja joasseoyo.',
              translation: 'That movie was really good.',
              usedNewWords: [{ word: '영화', meaning: 'movie' }],
            },
            {
              exPhrase: '좋아요, 그렇게 해요.',
              romanized: 'joayo, geureoke haeyo.',
              translation: "Sounds good, let's do that.",
              usedNewWords: [{ word: '그렇게', meaning: 'like that' }],
            },
          ],
          JP: [
            {
              exPhrase: 'それ、いいね！',
              romanized: 'Sore, ii ne!',
              translation: "That's a good idea!",
              usedNewWords: [{ word: 'それ', meaning: 'that' }],
            },
            {
              exPhrase: 'あの映画、すごく良かった。',
              romanized: 'Ano eiga, sugoku yokatta.',
              translation: 'That movie was really good.',
              usedNewWords: [
                { word: '映画', meaning: 'movie' },
                { word: '良かった', meaning: 'was good' },
              ],
            },
            {
              exPhrase: 'うん、それでいいよ。',
              romanized: 'Un, sore de ii yo.',
              translation: 'Yeah, that works for me.',
              usedNewWords: [
                { word: 'それで', meaning: 'with that, that way' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: '¡Buena idea!',
              translation: 'Good idea!',
              usedNewWords: [{ word: 'idea', meaning: 'idea' }],
            },
            {
              exPhrase: 'La película estuvo muy buena.',
              translation: 'The movie was really good.',
              usedNewWords: [{ word: 'película', meaning: 'movie' }],
            },
            {
              exPhrase: 'Vale, a mí me va bien.',
              translation: 'OK, that works for me.',
              usedNewWords: [
                { word: 'vale', meaning: 'OK' },
                { word: 'me va bien', meaning: 'works for me' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'op-fun',
      word: 'Fun',
      head: 'Fun',
      tail: {
        translation: {
          DE: 'lustig',
          CN: '好玩',
          IT: 'divertente',
          KR: '재미있다',
          JP: '楽しい',
          ES: 'divertido',
        },
        pronunciation: { CN: 'hǎowán', KR: 'jaemiitda', JP: 'tanoshii' },
        examples: {
          DE: [
            {
              exPhrase: 'Das hat echt Spaß gemacht!',
              translation: 'That was really fun!',
              usedNewWords: [{ word: 'Spaß machen', meaning: 'be fun' }],
            },
            {
              exPhrase: 'Viel Spaß heute Abend!',
              translation: 'Have fun tonight!',
              usedNewWords: [
                { word: 'Viel Spaß!', meaning: 'have fun!' },
                { word: 'heute Abend', meaning: 'tonight' },
              ],
            },
            {
              exPhrase: 'Die Party war super lustig.',
              translation: 'The party was super fun.',
              usedNewWords: [{ word: 'Party', meaning: 'party' }],
            },
          ],
          CN: [
            {
              exPhrase: '太好玩了！',
              romanized: 'Tài hǎowán le!',
              translation: 'That was so much fun!',
              usedNewWords: [{ word: '太…了', meaning: 'so …' }],
            },
            {
              exPhrase: '玩得开心！',
              romanized: 'Wán de kāixīn!',
              translation: 'Have fun!',
              usedNewWords: [{ word: '开心', meaning: 'happy' }],
            },
            {
              exPhrase: '那里好玩吗？',
              romanized: 'Nàlǐ hǎowán ma?',
              translation: 'Is it fun there?',
              usedNewWords: [{ word: '那里', meaning: 'there' }],
            },
          ],
          IT: [
            {
              exPhrase: 'È stato divertentissimo!',
              translation: 'That was so much fun!',
              usedNewWords: [{ word: 'È stato', meaning: 'it was' }],
            },
            {
              exPhrase: 'Divertiti stasera!',
              translation: 'Have fun tonight!',
              usedNewWords: [
                { word: 'divertirsi', meaning: 'have fun' },
                { word: 'stasera', meaning: 'tonight' },
              ],
            },
            {
              exPhrase: 'La festa è stata molto divertente.',
              translation: 'The party was a lot of fun.',
              usedNewWords: [{ word: 'festa', meaning: 'party' }],
            },
          ],
          KR: [
            {
              exPhrase: '오늘 진짜 재미있었어요!',
              romanized: 'oneul jinjja jaemiisseosseoyo!',
              translation: 'Today was really fun!',
              usedNewWords: [{ word: '오늘', meaning: 'today' }],
            },
            {
              exPhrase: '재미있게 놀아요!',
              romanized: 'jaemiitge norayo!',
              translation: 'Have fun!',
              usedNewWords: [{ word: '놀다', meaning: 'hang out, play' }],
            },
            {
              exPhrase: '거기 재미있어요?',
              romanized: 'geogi jaemiisseoyo?',
              translation: 'Is it fun there?',
              usedNewWords: [{ word: '거기', meaning: 'there' }],
            },
          ],
          JP: [
            {
              exPhrase: '今日はすごく楽しかった！',
              romanized: 'Kyou wa sugoku tanoshikatta!',
              translation: 'Today was so much fun!',
              usedNewWords: [{ word: '楽しかった', meaning: 'was fun' }],
            },
            {
              exPhrase: '楽しんでね！',
              romanized: 'Tanoshinde ne!',
              translation: 'Have fun!',
              usedNewWords: [{ word: '楽しむ', meaning: 'enjoy' }],
            },
            {
              exPhrase: '楽しかった！また一緒に行こうね。',
              romanized: 'Tanoshikatta! Mata issho ni ikou ne.',
              translation: "That was fun! Let's go together again.",
              usedNewWords: [
                { word: 'また', meaning: 'again' },
                { word: '一緒に', meaning: 'together' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: '¡Ha sido divertidísimo!',
              translation: 'That was so much fun!',
              usedNewWords: [{ word: '-ísimo', meaning: 'super / very' }],
            },
            {
              exPhrase: '¡Diviértete esta noche!',
              translation: 'Have fun tonight!',
              usedNewWords: [
                { word: 'divertirse', meaning: 'to have fun' },
                { word: 'esta noche', meaning: 'tonight' },
              ],
            },
            {
              exPhrase: 'La fiesta fue muy divertida.',
              translation: 'The party was a lot of fun.',
              usedNewWords: [{ word: 'fiesta', meaning: 'party' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'op-interesting',
      word: 'Interesting',
      head: 'Interesting',
      tail: {
        translation: {
          DE: 'interessant',
          CN: '有意思',
          IT: 'interessante',
          KR: '흥미롭다',
          JP: '面白い',
          ES: 'interesante',
        },
        pronunciation: { CN: 'yǒu yìsi', KR: 'heungmiropda', JP: 'omoshiroi' },
        examples: {
          DE: [
            {
              exPhrase: 'Das ist ja interessant!',
              translation: "Oh, that's interesting!",
              usedNewWords: [{ word: 'ja', meaning: '(adds surprise)' }],
            },
            {
              exPhrase: 'Das Buch ist echt interessant. Lies es mal!',
              translation:
                'The book is really interesting. You should read it!',
              usedNewWords: [
                { word: 'Buch', meaning: 'book' },
                { word: 'Lies … mal', meaning: 'give it a read' },
              ],
            },
            {
              exPhrase: 'Erzähl mal, das klingt interessant.',
              translation: 'Go on, tell me, that sounds interesting.',
              usedNewWords: [
                { word: 'erzählen', meaning: 'tell' },
                { word: 'klingen', meaning: 'sound' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '这个很有意思。',
              romanized: 'Zhège hěn yǒu yìsi.',
              translation: "That's interesting.",
              usedNewWords: [{ word: '这个', meaning: 'this, that' }],
            },
            {
              exPhrase: '这本书很有意思，你可以看看。',
              romanized: 'Zhè běn shū hěn yǒu yìsi, nǐ kěyǐ kànkan.',
              translation:
                'This book is really interesting, you should check it out.',
              usedNewWords: [
                { word: '书', meaning: 'book' },
                { word: '看看', meaning: 'have a look' },
              ],
            },
            {
              exPhrase: '说来听听，听起来很有意思。',
              romanized: 'Shuō lái tīngting, tīng qǐlái hěn yǒu yìsi.',
              translation: 'Tell me more, it sounds interesting.',
              usedNewWords: [
                { word: '说来听听', meaning: "tell me, let's hear it" },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Che interessante!',
              translation: 'How interesting!',
              usedNewWords: [{ word: 'Che …!', meaning: 'how …!' }],
            },
            {
              exPhrase: 'Questo libro è molto interessante. Leggilo!',
              translation: 'This book is really interesting. Read it!',
              usedNewWords: [
                { word: 'libro', meaning: 'book' },
                { word: 'Leggilo', meaning: 'read it' },
              ],
            },
            {
              exPhrase: 'Racconta, sembra interessante.',
              translation: 'Tell me, it sounds interesting.',
              usedNewWords: [
                { word: 'raccontare', meaning: 'tell' },
                { word: 'sembrare', meaning: 'seem' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '그거 흥미롭네요.',
              romanized: 'geugeo heungmiromneyo.',
              translation: "That's interesting.",
              usedNewWords: [{ word: '그거', meaning: 'that' }],
            },
            {
              exPhrase: '이 책 재미있어요. 한번 읽어 보세요.',
              romanized: 'i chaek jaemiisseoyo. hanbeon ilgeo boseyo.',
              translation: 'This book is interesting. Give it a read.',
              usedNewWords: [
                {
                  word: '재미있다',
                  meaning: 'interesting, fun (everyday word)',
                },
                { word: '책', meaning: 'book' },
                { word: '한번 -아/어 보세요', meaning: 'give it a try' },
              ],
            },
            {
              exPhrase: '와, 신기하다!',
              romanized: 'wa, singihada!',
              translation: "Wow, that's fascinating!",
              usedNewWords: [
                { word: '신기하다', meaning: 'fascinating, amazing' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: 'それ、面白いね。',
              romanized: 'Sore, omoshiroi ne.',
              translation: "That's interesting.",
              usedNewWords: [
                { word: '〜ね', meaning: "isn't it (soft ending)" },
              ],
            },
            {
              exPhrase: 'この本、面白いから読んでみて。',
              romanized: 'Kono hon, omoshiroi kara yonde mite.',
              translation: 'This book is interesting, so give it a read.',
              usedNewWords: [
                { word: '本', meaning: 'book' },
                { word: '〜てみて', meaning: 'try (doing)' },
              ],
            },
            {
              exPhrase: '面白い話があるんだけど。',
              romanized: 'Omoshiroi hanashi ga aru n da kedo.',
              translation: "I've got an interesting story.",
              usedNewWords: [{ word: '話', meaning: 'story, talk' }],
            },
          ],
          ES: [
            {
              exPhrase: '¡Qué interesante!',
              translation: 'How interesting!',
              usedNewWords: [],
            },
            {
              exPhrase: 'Este libro es muy interesante. ¡Léelo!',
              translation: 'This book is really interesting. Read it!',
              usedNewWords: [
                { word: 'libro', meaning: 'book' },
                { word: 'leer', meaning: 'to read' },
              ],
            },
            {
              exPhrase: 'Cuéntame, suena interesante.',
              translation: 'Tell me, it sounds interesting.',
              usedNewWords: [
                { word: 'contar', meaning: 'to tell' },
                { word: 'sonar', meaning: 'to sound' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'op-boring',
      word: 'Boring',
      head: 'Boring',
      tail: {
        translation: {
          DE: 'langweilig',
          CN: '无聊',
          IT: 'noioso',
          KR: '지루하다',
          JP: 'つまらない',
          ES: 'aburrido',
        },
        pronunciation: { CN: 'wúliáo', KR: 'jiruhada', JP: 'tsumaranai' },
        examples: {
          DE: [
            {
              exPhrase: 'Mir ist langweilig.',
              translation: "I'm bored.",
              usedNewWords: [{ word: 'Mir ist …', meaning: 'I feel …' }],
            },
            {
              exPhrase: 'Der Film war ziemlich langweilig.',
              translation: 'The movie was pretty boring.',
              usedNewWords: [{ word: 'ziemlich', meaning: 'pretty, quite' }],
            },
            {
              exPhrase: 'Wenn dir langweilig ist, komm doch vorbei.',
              translation: "If you're bored, come on over.",
              usedNewWords: [
                { word: 'wenn', meaning: 'if' },
                { word: 'vorbeikommen', meaning: 'come over, drop by' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '好无聊啊。',
              romanized: 'Hǎo wúliáo a.',
              translation: "I'm so bored.",
              usedNewWords: [
                { word: '好', meaning: 'so, really (before an adjective)' },
              ],
            },
            {
              exPhrase: '那部电影有点无聊。',
              romanized: 'Nà bù diànyǐng yǒudiǎn wúliáo.',
              translation: 'That movie was a bit boring.',
              usedNewWords: [{ word: '电影', meaning: 'movie' }],
            },
            {
              exPhrase: '无聊的话，来找我玩吧。',
              romanized: 'Wúliáo dehuà, lái zhǎo wǒ wán ba.',
              translation: "If you're bored, come hang out with me.",
              usedNewWords: [
                { word: '…的话', meaning: 'if …' },
                { word: '找我玩', meaning: 'hang out with me' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'Che noia!',
              translation: "How boring! / I'm so bored!",
              usedNewWords: [{ word: 'noia', meaning: 'boredom' }],
            },
            {
              exPhrase: "Il film era un po' noioso.",
              translation: 'The movie was a bit boring.',
              usedNewWords: [{ word: "un po'", meaning: 'a bit' }],
            },
            {
              exPhrase: 'Se ti annoi, vieni da me.',
              translation: "If you're bored, come over to my place.",
              usedNewWords: [
                { word: 'annoiarsi', meaning: 'get bored' },
                { word: 'vieni da me', meaning: 'come over to my place' },
              ],
            },
          ],
          KR: [
            {
              exPhrase: '심심해요.',
              romanized: 'simsimhaeyo.',
              translation: "I'm bored (with nothing to do).",
              usedNewWords: [
                { word: '심심하다', meaning: 'bored, with nothing to do' },
              ],
            },
            {
              exPhrase: '그 영화 좀 지루했어요.',
              romanized: 'geu yeonghwa jom jiruhaesseoyo.',
              translation: 'That movie was a bit boring.',
              usedNewWords: [{ word: '영화', meaning: 'movie' }],
            },
            {
              exPhrase: '회의가 너무 지루해요.',
              romanized: 'hoeuiga neomu jiruhaeyo.',
              translation: 'The meeting is so boring.',
              usedNewWords: [{ word: '회의', meaning: 'meeting' }],
            },
          ],
          JP: [
            {
              exPhrase: '暇だなあ。',
              romanized: 'Hima da naa.',
              translation: "I'm so bored (with nothing to do).",
              usedNewWords: [
                { word: '暇', meaning: 'free time, nothing to do' },
              ],
            },
            {
              exPhrase: 'あの映画、ちょっとつまらなかった。',
              romanized: 'Ano eiga, chotto tsumaranakatta.',
              translation: 'That movie was a bit boring.',
              usedNewWords: [{ word: 'つまらなかった', meaning: 'was boring' }],
            },
            {
              exPhrase: '暇なら、うちに遊びに来て。',
              romanized: 'Hima nara, uchi ni asobi ni kite.',
              translation: "If you're bored, come over to my place.",
              usedNewWords: [
                { word: 'うち', meaning: 'my place' },
                { word: '遊びに来て', meaning: 'come hang out' },
              ],
            },
          ],
          ES: [
            {
              exPhrase: '¡Qué aburrido!',
              translation: 'How boring!',
              usedNewWords: [],
            },
            {
              exPhrase: 'La película fue un poco aburrida.',
              translation: 'The movie was a bit boring.',
              usedNewWords: [
                { word: 'película', meaning: 'movie' },
                { word: 'un poco', meaning: 'a bit' },
              ],
            },
            {
              exPhrase: 'Si te aburres, ven a mi casa.',
              translation: "If you're bored, come over to my place.",
              usedNewWords: [
                { word: 'aburrirse', meaning: 'to get bored' },
                { word: 'mi casa', meaning: 'my place' },
              ],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'op-difficult',
      word: 'Difficult',
      head: 'Difficult',
      tail: {
        translation: {
          DE: 'schwierig',
          CN: '难',
          IT: 'difficile',
          KR: '어렵다',
          JP: '難しい',
          ES: 'difícil',
        },
        pronunciation: { CN: 'nán', KR: 'eoryeopda', JP: 'muzukashii' },
        examples: {
          DE: [
            {
              exPhrase: 'Deutsch ist schwierig, aber es macht Spaß.',
              translation: "German is hard, but it's fun.",
              usedNewWords: [{ word: 'Spaß machen', meaning: 'be fun' }],
            },
            {
              exPhrase: 'Das ist schwer zu erklären.',
              translation: "That's hard to explain.",
              usedNewWords: [
                { word: 'schwer', meaning: 'hard, difficult; heavy' },
                { word: 'erklären', meaning: 'explain' },
              ],
            },
            {
              exPhrase: 'War die Prüfung schwer?',
              translation: 'Was the exam hard?',
              usedNewWords: [{ word: 'Prüfung', meaning: 'exam' }],
            },
          ],
          CN: [
            {
              exPhrase: '中文很难，但是很有意思。',
              romanized: 'Zhōngwén hěn nán, dànshì hěn yǒu yìsi.',
              translation: "Chinese is hard, but it's interesting.",
              usedNewWords: [
                { word: '中文', meaning: 'Chinese (language)' },
                { word: '有意思', meaning: 'interesting' },
              ],
            },
            {
              exPhrase: '这个很难解释。',
              romanized: 'Zhège hěn nán jiěshì.',
              translation: "That's hard to explain.",
              usedNewWords: [{ word: '解释', meaning: 'explain' }],
            },
            {
              exPhrase: '考试难不难？',
              romanized: 'Kǎoshì nán bu nán?',
              translation: 'Was the exam hard?',
              usedNewWords: [{ word: '考试', meaning: 'exam' }],
            },
          ],
          IT: [
            {
              exPhrase: "L'italiano è difficile, ma mi piace.",
              translation: 'Italian is hard, but I like it.',
              usedNewWords: [{ word: 'mi piace', meaning: 'I like it' }],
            },
            {
              exPhrase: 'È difficile da spiegare.',
              translation: "It's hard to explain.",
              usedNewWords: [{ word: 'spiegare', meaning: 'explain' }],
            },
            {
              exPhrase: "L'esame era difficile?",
              translation: 'Was the exam hard?',
              usedNewWords: [{ word: 'esame', meaning: 'exam' }],
            },
          ],
          KR: [
            {
              exPhrase: '한국어는 어렵지만 재미있어요.',
              romanized: 'hangugeoneun eoryeopjiman jaemiisseoyo.',
              translation: "Korean is hard, but it's fun.",
              usedNewWords: [
                { word: '한국어', meaning: 'Korean (language)' },
                { word: '-지만', meaning: 'but' },
              ],
            },
            {
              exPhrase: '설명하기 어려워요.',
              romanized: 'seolmyeonghagi eoryeowoyo.',
              translation: "It's hard to explain.",
              usedNewWords: [{ word: '설명하다', meaning: 'explain' }],
            },
            {
              exPhrase: '시험 어려웠어요?',
              romanized: 'siheom eoryeowosseoyo?',
              translation: 'Was the exam hard?',
              usedNewWords: [{ word: '시험', meaning: 'exam' }],
            },
          ],
          JP: [
            {
              exPhrase: '説明するのが難しい。',
              romanized: 'Setsumei suru no ga muzukashii.',
              translation: "It's hard to explain.",
              usedNewWords: [{ word: '説明する', meaning: 'explain' }],
            },
            {
              exPhrase: 'テスト、難しかった？',
              romanized: 'Tesuto, muzukashikatta?',
              translation: 'Was the test hard?',
              usedNewWords: [{ word: 'テスト', meaning: 'test' }],
            },
            {
              exPhrase: 'それはちょっと難しいかもしれません。',
              romanized: 'Sore wa chotto muzukashii kamo shiremasen.',
              translation: 'That might be a bit difficult. (a polite no)',
              usedNewWords: [{ word: 'かもしれません', meaning: 'might, may' }],
            },
          ],
          ES: [
            {
              exPhrase: 'El español es difícil, pero me gusta.',
              translation: 'Spanish is hard, but I like it.',
              usedNewWords: [
                { word: 'español', meaning: 'Spanish' },
                { word: 'me gusta', meaning: 'I like it' },
              ],
            },
            {
              exPhrase: 'Es difícil de explicar.',
              translation: "It's hard to explain.",
              usedNewWords: [{ word: 'explicar', meaning: 'to explain' }],
            },
            {
              exPhrase: '¿El examen fue difícil?',
              translation: 'Was the exam hard?',
              usedNewWords: [{ word: 'examen', meaning: 'exam' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
    {
      id: 'op-easy',
      word: 'Easy',
      head: 'Easy',
      tail: {
        translation: {
          DE: 'einfach',
          CN: '简单',
          IT: 'facile',
          KR: '쉽다',
          JP: '簡単',
          ES: 'fácil',
        },
        pronunciation: { CN: 'jiǎndān', KR: 'swipda', JP: 'kantan' },
        examples: {
          DE: [
            {
              exPhrase: 'Das ist ganz einfach.',
              translation: "That's really easy.",
              usedNewWords: [{ word: 'ganz', meaning: 'quite, really' }],
            },
            {
              exPhrase: 'Es war einfacher, als ich dachte.',
              translation: 'It was easier than I thought.',
              usedNewWords: [
                { word: 'als ich dachte', meaning: 'than I thought' },
              ],
            },
            {
              exPhrase: 'Leichter gesagt als getan.',
              translation: 'Easier said than done.',
              usedNewWords: [
                { word: 'leicht', meaning: 'easy; light' },
                { word: 'gesagt / getan', meaning: 'said / done' },
              ],
            },
          ],
          CN: [
            {
              exPhrase: '这个很简单。',
              romanized: 'Zhège hěn jiǎndān.',
              translation: 'This is really easy.',
              usedNewWords: [{ word: '很', meaning: 'very' }],
            },
            {
              exPhrase: '比我想的简单。',
              romanized: 'Bǐ wǒ xiǎng de jiǎndān.',
              translation: "It's easier than I thought.",
              usedNewWords: [
                { word: '比', meaning: 'than' },
                { word: '我想的', meaning: 'what I thought' },
              ],
            },
            {
              exPhrase: '说起来容易，做起来难。',
              romanized: 'Shuō qǐlái róngyì, zuò qǐlái nán.',
              translation: 'Easier said than done.',
              usedNewWords: [
                { word: '容易', meaning: 'easy' },
                { word: '难', meaning: 'hard' },
              ],
            },
          ],
          IT: [
            {
              exPhrase: 'È facilissimo.',
              translation: "It's super easy.",
              usedNewWords: [
                { word: '-issimo', meaning: 'very (added to an adjective)' },
              ],
            },
            {
              exPhrase: 'È stato più facile di quanto pensassi.',
              translation: 'It was easier than I thought.',
              usedNewWords: [
                { word: 'di quanto pensassi', meaning: 'than I thought' },
              ],
            },
            {
              exPhrase: 'Facile a dirsi!',
              translation: 'Easier said than done!',
              usedNewWords: [{ word: 'a dirsi', meaning: 'to say' }],
            },
          ],
          KR: [
            {
              exPhrase: '이거 진짜 쉬워요.',
              romanized: 'igeo jinjja swiwoyo.',
              translation: 'This is really easy.',
              usedNewWords: [{ word: '이거', meaning: 'this' }],
            },
            {
              exPhrase: '생각보다 쉬웠어요.',
              romanized: 'saenggakboda swiwosseoyo.',
              translation: 'It was easier than I thought.',
              usedNewWords: [{ word: '생각보다', meaning: 'than I thought' }],
            },
            {
              exPhrase: '말은 쉽죠.',
              romanized: 'mareun swipjyo.',
              translation: 'Easy for you to say.',
              usedNewWords: [
                { word: '말', meaning: 'words, saying' },
                { word: '-죠', meaning: 'right? (soft ending)' },
              ],
            },
          ],
          JP: [
            {
              exPhrase: 'これ、すごく簡単だよ。',
              romanized: 'Kore, sugoku kantan da yo.',
              translation: 'This is really easy.',
              usedNewWords: [{ word: 'すごく', meaning: 'really, very' }],
            },
            {
              exPhrase: '思ったより簡単だった。',
              romanized: 'Omotta yori kantan datta.',
              translation: 'It was easier than I thought.',
              usedNewWords: [{ word: '思ったより', meaning: 'than I thought' }],
            },
            {
              exPhrase: '言うのは簡単だけどね。',
              romanized: 'Iu no wa kantan da kedo ne.',
              translation: 'Easier said than done, though.',
              usedNewWords: [{ word: '言う', meaning: 'say' }],
            },
          ],
          ES: [
            {
              exPhrase: 'Es facilísimo.',
              translation: "It's super easy.",
              usedNewWords: [{ word: '-ísimo', meaning: 'super / very' }],
            },
            {
              exPhrase: 'Fue más fácil de lo que pensaba.',
              translation: 'It was easier than I thought.',
              usedNewWords: [
                { word: 'de lo que pensaba', meaning: 'than I thought' },
              ],
            },
            {
              exPhrase: '¡Es fácil decirlo!',
              translation: 'Easier said than done!',
              usedNewWords: [{ word: 'decir', meaning: 'to say' }],
            },
          ],
        },
      },
      masteryLevel: 1,
    },
  ],
}
