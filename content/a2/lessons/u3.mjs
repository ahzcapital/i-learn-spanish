export default {
  n: 3,
  name: 'Telling a story properly',
  es: 'Narrar',
  color: 'gold',
  tint: 'rgba(240,169,59,.16)',
  blurb: 'The two pasts are only useful once they carry a story. Three lessons on the words that order events, on two things happening at once, and on writing a hundred words that read like a person told them.',
  lessons: [
    /* ---------------------------------------------------------------- a2-09 */
    {
      slug: 'a2-09',
      title: 'In order: the words that carry a story',
      es: 'Conectores y marcadores temporales',
      mins: 22,
      esVideo: true,
      can: [
        'Order events with primero, luego, después, al final',
        'Use antes de, después de and al with an infinitive',
        'Place an event in time: hace dos años, desde entonces, aquel día',
        'Tell a five-line story without repeating the same connector'
      ],
      video: { id: 'czYf7CbrVzw', title: 'Narrate a past event in 3 simple steps', channel: 'SACAPUNTAS SPANISH GCSE', len: '9 min' },
      sections: [
        {
          h: 'A story needs signposts',
          p: ['Spanish does not need a new tense for "then". It needs words that tell the listener where in the story you are. Without them, a list of preterites sounds like a list; with them, it sounds like someone talking.'],
          table: {
            head: ['Spanish', 'English', 'Where it goes'],
            rows: [
              ['primero / al principio', 'first / at the beginning', 'the first event'],
              ['luego / después', 'then / afterwards', 'the next event'],
              ['más tarde', 'later', 'a jump forward'],
              ['entonces', 'then, so at that moment', 'the consequence'],
              ['de repente', 'suddenly', 'the interruption'],
              ['mientras', 'while', 'two things at once'],
              ['al final / por último', 'in the end / finally', 'the close'],
              ['por eso', 'that is why', 'the reason that follows']
            ]
          },
          note: { kind: 'tip', title: 'One luego is enough', body: 'Beginners write <em>luego… luego… luego…</em> down the page. Once you have used a connector, the next sentence can simply start with the verb: <em>Fui a casa, cené y me acosté</em>. Spanish links with commas and y far more than English does.' }
        },
        {
          h: 'Before and after, with the infinitive',
          p: ['When the subject does not change, these three take an infinitive, not a conjugated verb. It is one of the few places Spanish is tidier than English.'],
          table: {
            head: ['Spanish', 'English', 'Note'],
            rows: [
              ['antes de salir', 'before leaving', 'antes de + infinitive'],
              ['después de comer', 'after eating', 'después de + infinitive'],
              ['al llegar', 'on arriving, when I arrived', 'al + infinitive'],
              ['antes de que saliera', 'before he left', 'different subject needs que + subjunctive, which is B1']
            ]
          }
        },
        {
          h: 'Placing it in time',
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['hace dos años', 'two years ago'],
              ['desde entonces', 'since then'],
              ['aquel día', 'that day'],
              ['el día siguiente', 'the following day'],
              ['esa misma noche', 'that same night'],
              ['a los dos días', 'two days later'],
              ['de pequeño', 'as a child']
            ]
          },
          note: { kind: 'warn', title: 'hace and desde hace are different', body: '<em>Hace dos años</em> is two years ago, a finished point. <em>Vivo aquí desde hace dos años</em> is I have lived here for two years, and it is still true. Mixing them is one of the commonest A2 errors.' }
        },
        {
          h: 'Five lines, five signposts',
          examples: [
            ['Al principio no quería ir, pero mi hermana insistió.', 'At first I did not want to go, but my sister insisted.'],
            ['Primero fuimos a cenar a un restaurante pequeño.', 'First we went to dinner at a small restaurant.'],
            ['Después caminamos por el centro y vimos la catedral.', 'Afterwards we walked around the centre and saw the cathedral.'],
            ['De repente empezó a llover y no llevábamos paraguas.', 'Suddenly it started to rain and we were not carrying umbrellas.'],
            ['Al final volvimos a casa en taxi, empapados pero contentos.', 'In the end we went home by taxi, soaked but happy.']
          ]
        }
      ],
      vocab: [
        { es: 'primero', en: 'first' },
        { es: 'al principio', en: 'at first, at the beginning' },
        { es: 'luego', en: 'then' },
        { es: 'después', en: 'afterwards' },
        { es: 'más tarde', en: 'later' },
        { es: 'entonces', en: 'then, at that moment' },
        { es: 'de repente', en: 'suddenly' },
        { es: 'mientras', en: 'while' },
        { es: 'al final', en: 'in the end' },
        { es: 'por último', en: 'finally' },
        { es: 'por eso', en: 'that is why' },
        { es: 'antes de', en: 'before (+ infinitive)' },
        { es: 'después de', en: 'after (+ infinitive)' },
        { es: 'al', en: 'on, when (+ infinitive)' },
        { es: 'hace dos años', en: 'two years ago' },
        { es: 'desde entonces', en: 'since then' },
        { es: 'aquel día', en: 'that day' },
        { es: 'el día siguiente', en: 'the following day' },
        { es: 'insistir', en: 'to insist' },
        { es: 'empapado, empapada', en: 'soaked' },
        { es: 'el paraguas', en: 'the umbrella' }
      ],
      ex: [
        { q: 'Complete: ___ fuimos a cenar. (first)', opts: ['Primero', 'Luego', 'Al final', 'De repente'], a: 0 },
        { q: 'Complete: ___ empezó a llover. (suddenly)', opts: ['De repente', 'Primero', 'Al final', 'Por eso'], a: 0 },
        { q: 'Complete: ___ volvimos a casa. (in the end)', opts: ['Al final', 'Al principio', 'De repente', 'Mientras'], a: 0 },
        { q: 'Which word means <em>while</em>?', opts: ['mientras', 'luego', 'entonces', 'por eso'], a: 0 },
        { q: 'Complete: ___ de salir, cerré la puerta. (before)', opts: ['Antes', 'Después', 'Al', 'Desde'], a: 0 },
        { q: 'Complete: ___ comer, fuimos al cine. (after)', opts: ['Después de', 'Antes de', 'Al', 'Desde'], a: 0 },
        { q: 'Complete: ___ llegar a casa, me acosté. (on arriving)', opts: ['Al', 'Antes', 'Después', 'Desde'], a: 0 },
        { q: 'What does <em>hace dos años</em> mean?', opts: ['two years ago', 'for two years', 'in two years', 'since two years'], a: 0 },
        { q: 'What does <em>desde entonces</em> mean?', opts: ['since then', 'from that day', 'until then', 'after that day'], a: 0 },
        { q: 'Complete: ___ no quería ir, pero insistió. (at first)', opts: ['Al principio', 'Al final', 'De repente', 'Por último'], a: 0 },
        { q: 'Which connector gives a reason?', opts: ['por eso', 'de repente', 'mientras', 'primero'], a: 0 },
        { q: 'Type: <em>First we ate, then we walked</em>:', a: ['primero comimos, luego paseamos', 'primero comimos luego paseamos', 'primero comimos y luego paseamos'] },
        { q: 'Which sentence is wrong?', opts: ['Antes de salir, comí.', 'Antes de salgo, comí.', 'Después de comer, salí.', 'Al llegar, llamé.'], a: 1 },
        { q: 'Complete: ___ dos días volvió a llamar. (two days later)', opts: ['A los', 'En los', 'Hace', 'Desde'], a: 0 },
        { q: 'Type: <em>Suddenly I saw him</em>:', a: ['de repente lo vi'] },
        { q: 'Complete: Vivo aquí ___ hace dos años. (for)', opts: ['desde', 'hace', 'en', 'por'], a: 0 },
        { q: 'Which is a signpost for the close of a story?', opts: ['al final', 'al principio', 'primero', 'mientras'], a: 0 },
        { q: 'Complete: ___ caminábamos, vimos la catedral. (while)', opts: ['Mientras', 'Primero', 'Al final', 'Por eso'], a: 0 },
        { q: 'Type: <em>That same night I could not sleep</em>:', a: ['esa misma noche no pude dormir', 'esa misma noche no pude dormir.'] },
        { q: 'Complete: Estaba cansado, ___ me acosté temprano. (that is why)', opts: ['por eso', 'de repente', 'mientras', 'al principio'], a: 0 }
      ],
      speak: 'Tell a five-line story about a day out, out loud, using five different signposts and no repeats. Then tell it again, changing the order of two events, and notice which signposts you have to change with them.'
    },

    /* ---------------------------------------------------------------- a2-10 */
    {
      slug: 'a2-10',
      title: 'Two things at once: mientras, cuando, and the interruption',
      es: 'Mientras, cuando y la interrupción',
      mins: 22,
      can: [
        'Say what was going on when something happened',
        'Use mientras for two actions running at the same time',
        'Use llevar + time + gerundio to say how long something had been going on',
        'Keep the tense right on both halves of the sentence'
      ],
      video: { id: 'NQHqwsAo5ko', title: 'Fue, era, estuvo or estaba: when to use each', channel: 'Spanglish con Ana', len: '14 min' },
      sections: [
        {
          h: 'The sentence shape to learn by heart',
          p: ['One pattern does most of the work in Spanish storytelling: something was going on, and then something happened. The first half is imperfect, the second is preterite, and <em>cuando</em> joins them.'],
          examples: [
            ['Estaba en casa cuando llamaste.', 'I was at home when you called.'],
            ['Dormía cuando empezó la tormenta.', 'I was sleeping when the storm started.'],
            ['Esperaba el autobús cuando vi a Marta.', 'I was waiting for the bus when I saw Marta.'],
            ['Cenábamos cuando se fue la luz.', 'We were having dinner when the power went out.']
          ],
          note: { kind: 'tip', title: 'Never two preterites here', body: '<em>Estaba en casa cuando llamaste</em>: imperfect, then preterite. If both verbs are preterite the sentence says two events, one after the other, and the meaning changes: <em>estuve en casa y luego llamaste</em> is a sequence, not an interruption.' }
        },
        {
          h: 'mientras: two things at the same time',
          p: ['Mientras takes the imperfect on both sides when both actions were going on together. It is the mirror image of the interruption: nothing is being interrupted.'],
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['Mientras yo cocinaba, ella ponía la mesa.', 'While I was cooking, she was setting the table.'],
              ['Mientras estudiaba, escuchaba música.', 'While I was studying, I was listening to music.'],
              ['Mientras esperábamos, hablábamos del viaje.', 'While we were waiting, we talked about the trip.']
            ]
          }
        },
        {
          h: 'estar + gerundio, and llevar + time',
          p: ['The progressive makes the "going on" explicit. It is optional with the imperfect, and common when you want to stress that it was in progress.'],
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['Estaba duchándome cuando sonó el teléfono.', 'I was having a shower when the phone rang.'],
              ['Estábamos cenando a las diez.', 'We were having dinner at ten.'],
              ['Llevaba dos horas esperando cuando llegó.', 'I had been waiting two hours when he arrived.'],
              ['Llevábamos media hora andando cuando empezó a llover.', 'We had been walking for half an hour when it started to rain.']
            ]
          },
          note: { kind: 'warn', title: 'llevar + time is imperfect here', body: 'In <em>llevaba dos horas esperando</em>, the waiting is still going on when the event lands, so llevar goes in the imperfect. The gerundio never changes.' }
        },
        {
          h: 'cuando with both tenses',
          p: ['<em>Cuando</em> is not a tense rule; it is a joiner. What decides the tense is what each half is doing.'],
          table: {
            head: ['Sentence', 'Reading'],
            rows: [
              ['Cuando era niño, vivía en El Cairo.', 'habit and state, both imperfect'],
              ['Cuando llegué, todos estaban en el salón.', 'one event, then the scene it landed in'],
              ['Cuando terminé el examen, salí corriendo.', 'two events in sequence, both preterite'],
              ['Cuando trabajaba allí, comía siempre en el mismo bar.', 'both habits, both imperfect']
            ]
          }
        },
        {
          h: 'Four that go wrong',
          table: {
            head: ['Wrong', 'Right', 'Why'],
            rows: [
              ['Estuve en casa cuando llamaste', 'Estaba en casa cuando llamaste', 'The scene is not a finished event'],
              ['Estaba en casa cuando llamabas', 'Estaba en casa cuando llamaste', 'The interruption is one event'],
              ['Mientras cocinaba, ella puso la mesa', 'Mientras cocinaba, ella ponía la mesa', 'Both actions run together'],
              ['Llevo dos horas esperando cuando llegó', 'Llevaba dos horas esperando cuando llegó', 'The past frame needs the past']
            ]
          }
        }
      ],
      vocab: [
        { es: 'mientras', en: 'while' },
        { es: 'cuando', en: 'when' },
        { es: 'estar + gerundio', en: 'to be in the middle of doing' },
        { es: 'llevar + tiempo', en: 'to have been doing for (a time)' },
        { es: 'la luz', en: 'the light, the electricity' },
        { es: 'irse la luz', en: 'for the power to go out' },
        { es: 'sonar', en: 'to ring' },
        { es: 'la tormenta', en: 'the storm' },
        { es: 'el salón', en: 'the living room' },
        { es: 'poner la mesa', en: 'to set the table' },
        { es: 'cocinar', en: 'to cook' },
        { es: 'esperar', en: 'to wait' },
        { es: 'ducharse', en: 'to have a shower' },
        { es: 'cenar', en: 'to have dinner' },
        { es: 'andar', en: 'to walk' },
        { es: 'empezar a', en: 'to start to' },
        { es: 'en ese momento', en: 'at that moment' },
        { es: 'justo cuando', en: 'just as, right when' },
        { es: 'de pronto', en: 'suddenly' },
        { es: 'mientras tanto', en: 'meanwhile' }
      ],
      ex: [
        { q: 'Complete: ___ en casa cuando llamaste. (estar, yo)', opts: ['Estaba', 'Estuve', 'Estoy', 'Estaré'], a: 0 },
        { q: 'Complete: Dormía cuando ___ la tormenta. (empezar)', opts: ['empezó', 'empezaba', 'empieza', 'empezará'], a: 0 },
        { q: 'Complete: ___ yo cocinaba, ella ponía la mesa. (while)', opts: ['Mientras', 'Cuando', 'Al final', 'Por eso'], a: 0 },
        { q: 'Complete: ___ dos horas esperando cuando llegó. (llevar, yo)', opts: ['Llevaba', 'Llevo', 'Llevé', 'Llevaré'], a: 0 },
        { q: 'Complete: ___ duchándome cuando sonó el teléfono. (estar, yo)', opts: ['Estaba', 'Estuve', 'Estoy', 'Estabas'], a: 0 },
        { q: 'Which pair is right for an interruption?', opts: ['imperfect + preterite', 'preterite + preterite', 'imperfect + imperfect', 'preterite + imperfect'], a: 0 },
        { q: 'Which pair is right for two simultaneous actions?', opts: ['imperfect + imperfect', 'imperfect + preterite', 'preterite + preterite', 'preterite + imperfect'], a: 0 },
        { q: 'Complete: Cuando ___ el examen, salí corriendo. (terminar, yo)', opts: ['terminé', 'terminaba', 'termino', 'terminaré'], a: 0 },
        { q: 'Complete: Cuando ___ niño, vivía en El Cairo. (ser, yo)', opts: ['era', 'fui', 'soy', 'seré'], a: 0 },
        { q: 'Type: <em>I was waiting for the bus when I saw Marta</em>:', a: ['esperaba el autobús cuando vi a marta', 'esperaba el autobus cuando vi a marta'] },
        { q: 'Which is wrong?', opts: ['Estuve en casa cuando llamaste.', 'Estaba en casa cuando llamaste.', 'Dormía cuando empezó la tormenta.', 'Esperaba cuando llegó.'], a: 0 },
        { q: 'Complete: Estábamos cenando ___ las diez. (at)', opts: ['a', 'en', 'de', 'por'], a: 0 },
        { q: 'Type: <em>We were having dinner when the power went out</em>:', a: ['cenábamos cuando se fue la luz', 'cenabamos cuando se fue la luz'] },
        { q: 'What does <em>mientras tanto</em> mean?', opts: ['meanwhile', 'suddenly', 'in the end', 'first'], a: 0 },
        { q: 'Complete: ___ llegué, todos estaban en el salón. (when)', opts: ['Cuando', 'Mientras', 'Al final', 'Por eso'], a: 0 },
        { q: 'Complete: Llevábamos media hora ___ cuando empezó a llover. (walking)', opts: ['andando', 'andar', 'andamos', 'andábamos'], a: 0 },
        { q: 'Which sentence describes two habits?', opts: ['Cuando trabajaba allí, comía siempre en el mismo bar.', 'Cuando llegué, comí en el mismo bar.', 'Ayer comí en el mismo bar.', 'Mañana comeré allí.'], a: 0 },
        { q: 'Type: <em>While I was studying, I was listening to music</em>:', a: ['mientras estudiaba, escuchaba música', 'mientras estudiaba escuchaba musica'] },
        { q: 'Complete: ___ cuando sonó el teléfono. (I was having a shower)', opts: ['Estaba duchándome', 'Estuve duchándome', 'Me duché', 'Me ducho'], a: 0 },
        { q: 'Complete: Justo cuando ___, se apagó la luz. (salir, yo)', opts: ['salía', 'salí', 'salgo', 'saldré'], a: 0 }
      ],
      speak: 'Describe three interruptions from your own life out loud, each one sentence: what was going on, and what happened. Then say the same three with mientras, so that nothing is interrupted and both things run together.'
    },

    /* ---------------------------------------------------------------- a2-11 */
    {
      slug: 'a2-11',
      title: 'Writing it: a hundred words that sound like a person',
      es: 'Escribir una anécdota',
      mins: 26,
      esVideo: true,
      can: [
        'Structure a short piece of writing in the past: scene, events, reason, ending',
        'Use the phrases that make writing sound natural rather than translated',
        'Avoid the five mistakes that mark out a beginner paragraph',
        'Write a hundred words about something that happened to you'
      ],
      video: { id: 'gHdYVMB7fLs', title: 'Stop Speaking in Short Phrases! Tell Stories in Spanish', channel: 'Estoy Aprendiendo', len: '22 min' },
      sections: [
        {
          h: 'The shape, again, as a paragraph',
          p: ['A hundred words is four short paragraphs or one long one. Either way the shape is the same: two sentences of scene, four of events, one of reason, one of ending.'],
          table: {
            head: ['Part', 'Sentences', 'Tense'],
            rows: [
              ['Scene', '2', 'Imperfect: where, when, what it was like'],
              ['Events', '4', 'Preterite, in order, with signposts'],
              ['Reason or background', '1', 'Imperfect'],
              ['Ending', '1', 'Preterite']
            ]
          }
        },
        {
          h: 'A model, with the parts marked',
          examples: [
            ['**Era** un sábado de octubre y **hacía** un día gris. **Estaba** en casa sin nada que hacer.', 'It was a Saturday in October and it was a grey day. I was at home with nothing to do. (scene)'],
            ['**Decidí** salir a andar. **Cogí** el abrigo y **bajé** a la calle. **Caminé** hasta el parque y **me senté** en un banco.', 'I decided to go for a walk. I took my coat and went down to the street. I walked to the park and sat on a bench. (events)'],
            ['**Quería** pensar en el trabajo, porque **tenía** una decisión difícil pendiente.', 'I wanted to think about work, because I had a difficult decision pending. (reason)'],
            ['Al final **volví** a casa sin haber decidido nada, pero **me sentí** mucho mejor.', 'In the end I went home without having decided anything, but I felt much better. (ending)']
          ],
          note: { kind: 'tip', title: 'Read it aloud when you finish', body: 'If you run out of breath in the middle of a sentence, it is too long. If every sentence starts with the same word, vary two of them. Spanish writing at this level is short sentences joined with y, pero, porque and luego.' }
        },
        {
          h: 'Phrases that make it sound natural',
          table: {
            head: ['Spanish', 'English', 'Use'],
            rows: [
              ['Resulta que…', 'It turns out that…', 'opening a story'],
              ['Lo pasé muy bien / mal', 'I had a very good / bad time', 'the verdict'],
              ['Me di cuenta de que…', 'I realised that…', 'the turn'],
              ['Al final, todo salió bien', 'In the end everything worked out', 'the close'],
              ['Fue un día horrible / inolvidable', 'It was a horrible / unforgettable day', 'the verdict'],
              ['No me lo podía creer', 'I could not believe it', 'the reaction'],
              ['Menos mal', 'Just as well', 'relief']
            ]
          }
        },
        {
          h: 'The five that mark out a beginner',
          table: {
            head: ['Wrong', 'Right', 'Why'],
            rows: [
              ['Ayer he ido al cine', 'Ayer fui al cine', 'A finished marker cannot take the perfect'],
              ['Fui al cine y fui a cenar y fui a casa', 'Fui al cine, cené y volví a casa', 'Vary the verb; join with commas'],
              ['Era un día frío y luego llegué tarde', 'Era un día frío. Luego llegué tarde', 'A scene and an event are different sentences'],
              ['Me gustó mucho todo', 'Me gustó mucho, sobre todo la comida', 'Say what you liked'],
              ['Después de que comimos, salimos', 'Después de comer, salimos', 'Same subject: infinitive']
            ]
          }
        },
        {
          h: 'Your turn',
          p: ['Write a hundred words about one of these, in Spanish, without looking anything up first. Then check it against the four parts and the five mistakes above.'],
          examples: [
            ['Un día que empezó mal y terminó bien.', 'A day that started badly and ended well.'],
            ['Un viaje que nunca olvidaste.', 'A trip you never forgot.'],
            ['La primera vez que hiciste algo.', 'The first time you did something.'],
            ['Un día en el que conociste a alguien importante.', 'A day you met someone important.'],
            ['Una comida con tu familia.', 'A meal with your family.']
          ]
        }
      ],
      vocab: [
        { es: 'resulta que', en: 'it turns out that' },
        { es: 'lo pasé bien', en: 'I had a good time' },
        { es: 'me di cuenta de que', en: 'I realised that' },
        { es: 'al final', en: 'in the end' },
        { es: 'inolvidable', en: 'unforgettable' },
        { es: 'horrible', en: 'horrible' },
        { es: 'no me lo podía creer', en: 'I could not believe it' },
        { es: 'menos mal', en: 'just as well' },
        { es: 'sobre todo', en: 'above all, especially' },
        { es: 'el abrigo', en: 'the coat' },
        { es: 'el banco', en: 'the bench, the bank' },
        { es: 'el parque', en: 'the park' },
        { es: 'andar', en: 'to walk' },
        { es: 'decidir', en: 'to decide' },
        { es: 'sentirse', en: 'to feel' },
        { es: 'pensar en', en: 'to think about' },
        { es: 'pendiente', en: 'pending, outstanding' },
        { es: 'la decisión', en: 'the decision' },
        { es: 'gris', en: 'grey' },
        { es: 'sin nada que hacer', en: 'with nothing to do' }
      ],
      ex: [
        { q: 'Which part of a story takes the imperfect?', opts: ['the scene', 'the events', 'the ending', 'the sequence'], a: 0 },
        { q: 'How many sentences of scene does the model use?', opts: ['two', 'four', 'one', 'six'], a: 0 },
        { q: 'Which sentence sets the scene?', opts: ['Era un sábado de octubre y hacía frío.', 'Decidí salir a andar.', 'Cogí el abrigo.', 'Volví a casa.'], a: 0 },
        { q: 'Complete: ___ salir a andar. (decidir, yo)', opts: ['Decidí', 'Decidía', 'Decido', 'Decidiré'], a: 0 },
        { q: 'Which is wrong?', opts: ['Ayer he ido al cine.', 'Ayer fui al cine.', 'Ayer fui al cine con Ana.', 'Ayer estuve en el cine.'], a: 0 },
        { q: 'Complete: Después de ___, salimos. (comer)', opts: ['comer', 'comimos', 'comemos', 'comeremos'], a: 0 },
        { q: 'Which phrase opens a story?', opts: ['Resulta que…', 'Al final…', 'Menos mal…', 'Por eso…'], a: 0 },
        { q: 'What does <em>me di cuenta de que</em> mean?', opts: ['I realised that', 'I remembered that', 'I decided that', 'I noticed him'], a: 0 },
        { q: 'Complete: Lo ___ muy bien. (pasar, yo)', opts: ['pasé', 'pasaba', 'paso', 'pasaré'], a: 0 },
        { q: 'Which sentence is better writing?', opts: ['Fui al cine, cené y volví a casa.', 'Fui al cine y fui a cenar y fui a casa.', 'Fui al cine. Fui a cenar. Fui a casa.', 'Fui al cine y luego fui y luego cené.'], a: 0 },
        { q: 'Type: <em>It was a grey day</em>:', a: ['era un día gris', 'era un dia gris'] },
        { q: 'Complete: Al final todo ___ bien. (salir)', opts: ['salió', 'salía', 'sale', 'saldrá'], a: 0 },
        { q: 'What does <em>menos mal</em> express?', opts: ['relief', 'regret', 'anger', 'surprise'], a: 0 },
        { q: 'Which is the reason or background sentence?', opts: ['Quería pensar en el trabajo.', 'Cogí el abrigo.', 'Bajé a la calle.', 'Me senté en un banco.'], a: 0 },
        { q: 'Complete: ___ un día inolvidable. (ser)', opts: ['Fue', 'Era', 'Es', 'Será'], a: 0 },
        { q: 'Type: <em>In the end I went home</em>:', a: ['al final volví a casa', 'al final volvi a casa'] },
        { q: 'Which sentence says what you liked specifically?', opts: ['Me gustó mucho, sobre todo la comida.', 'Me gustó mucho todo.', 'Me gustó.', 'Todo bien.'], a: 0 },
        { q: 'Complete: No me lo ___ creer. (poder, yo)', opts: ['podía', 'pude', 'puedo', 'podré'], a: 0 },
        { q: 'How long is the model piece of writing in this lesson?', opts: ['about a hundred words', 'about thirty words', 'about three hundred words', 'one sentence'], a: 0 },
        { q: 'Type: <em>I had a very good time</em>:', a: ['lo pasé muy bien', 'lo pase muy bien'] }
      ],
      speak: 'Do the writing task out loud first: say the whole story in about a hundred words, without stopping. Then write it down exactly as you said it, and only then go back and correct it. Speaking first is what stops the paragraph sounding like a grammar exercise.'
    }
  ]
};
