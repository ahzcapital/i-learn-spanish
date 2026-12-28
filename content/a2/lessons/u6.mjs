export default {
  n: 6,
  name: 'Plans, promises and politeness',
  es: 'El futuro y el condicional',
  color: 'gold',
  tint: 'rgba(240,169,59,.16)',
  blurb: 'Two tenses that come as a pair: one for what will happen, one for what would, and for asking without sounding like a command. Three lessons and a review.',
  lessons: [
    /* ---------------------------------------------------------------- a2-18 */
    {
      slug: 'a2-18',
      title: 'What will happen: the future',
      es: 'El futuro',
      mins: 22,
      can: [
        'Form the future of any verb: one set of endings on the infinitive',
        'Know the twelve irregular stems',
        'Use the future for predictions and promises',
        'Choose between the future and ir a + infinitive'
      ],
      video: { id: 'U42loE1zhdw', title: 'Spanish Verbs in Future Tense', channel: 'The Language Tutor - Spanish', len: '14 min' },
      sections: [
        {
          h: 'The easiest tense in Spanish',
          p: ['The future is the infinitive plus one set of endings, and the endings are the same for -ar, -er and -ir. Nothing else in the language is this tidy.'],
          table: {
            head: ['', 'hablar', 'comer', 'vivir'],
            rows: [
              ['yo', 'hablaré', 'comeré', 'viviré'],
              ['tú', 'hablarás', 'comerás', 'vivirás'],
              ['él / ella / usted', 'hablará', 'comerá', 'vivirá'],
              ['nosotros', 'hablaremos', 'comeremos', 'viviremos'],
              ['vosotros', 'hablaréis', 'comeréis', 'viviréis'],
              ['ellos / ustedes', 'hablarán', 'comerán', 'vivirán']
            ]
          },
          note: { kind: 'tip', title: 'Every form carries an accent except nosotros', body: 'Hablaré, hablarás, hablará, hablarán all have one. Hablaremos and hablaremos do not. If you are writing an accent on nosotros, it is wrong.' }
        },
        {
          h: 'The irregulars change the stem, not the endings',
          table: {
            head: ['Verb', 'Stem', 'yo'],
            rows: [
              ['tener', 'tendr-', 'tendré'],
              ['hacer', 'har-', 'haré'],
              ['poder', 'podr-', 'podré'],
              ['decir', 'dir-', 'diré'],
              ['salir', 'saldr-', 'saldré'],
              ['venir', 'vendr-', 'vendré'],
              ['querer', 'querr-', 'querré'],
              ['saber', 'sabr-', 'sabré'],
              ['poner', 'pondr-', 'pondré'],
              ['haber', 'habr-', 'habrá']
            ]
          },
          note: { kind: 'warn', title: 'Two r, one r', body: 'Querer and salir double nothing: <em>querré</em> has two r, <em>saldré</em> has one. Decir and tener keep a d: <em>diré</em>, <em>tendré</em>. Write them out once and they stay.' }
        },
        {
          h: 'What the future is for',
          table: {
            head: ['Use', 'Example', 'English'],
            rows: [
              ['Predictions', 'Mañana lloverá.', 'It will rain tomorrow.'],
              ['Promises', 'Te llamaré esta noche.', 'I will call you tonight.'],
              ['Plans further off', 'El año que viene estudiaremos más.', 'Next year we will study more.'],
              ['Probability about now', 'Serán las cinco.', 'It is probably five o\'clock.'],
              ['Instructions', 'Firmarás aquí y aquí.', 'You will sign here and here.']
            ]
          }
        },
        {
          h: 'Future or ir a + infinitive?',
          p: ['A1 gave you <em>voy a hacer</em>. It is not replaced by the future: the two do different jobs, and Spanish uses both constantly.'],
          table: {
            head: ['Sentence', 'Reading'],
            rows: [
              ['Voy a llamarte ahora.', 'I am going to call you now: decided, imminent.'],
              ['Te llamaré mañana.', 'I will call you tomorrow: a promise, less immediate.'],
              ['Va a llover.', 'It is going to rain: it looks like it right now.'],
              ['Lloverá mañana.', 'It will rain tomorrow: a forecast.']
            ]
          },
          note: { kind: 'tip', title: 'The rule of thumb', body: 'Close and already decided takes ir a. Distant, promised or predicted takes the future. Both are correct; the future sounds slightly more formal and more certain.' }
        },
        {
          h: 'In use',
          examples: [
            ['Te escribiré cuando llegue a casa.', 'I will write to you when I get home.'],
            ['¿Vendrás a la boda? — Sí, claro que iré.', 'Will you come to the wedding? — Yes, of course I will go.'],
            ['El próximo año empezaré un curso de español.', 'Next year I will start a Spanish course.'],
            ['No sé si podré ir. Tendré que preguntar en el trabajo.', 'I do not know if I will be able to go. I will have to ask at work.'],
            ['Serán las diez, ¿no?', 'It must be about ten, no?']
          ]
        }
      ],
      vocab: [
        { es: 'hablaré', en: 'I will speak' },
        { es: 'comerás', en: 'you will eat' },
        { es: 'viviremos', en: 'we will live' },
        { es: 'tendré', en: 'I will have' },
        { es: 'haré', en: 'I will do' },
        { es: 'podré', en: 'I will be able to' },
        { es: 'diré', en: 'I will say' },
        { es: 'saldré', en: 'I will go out' },
        { es: 'vendré', en: 'I will come' },
        { es: 'querré', en: 'I will want' },
        { es: 'sabré', en: 'I will know' },
        { es: 'pondré', en: 'I will put' },
        { es: 'habrá', en: 'there will be' },
        { es: 'la boda', en: 'the wedding' },
        { es: 'el curso', en: 'the course' },
        { es: 'el próximo año', en: 'next year' },
        { es: 'la semana que viene', en: 'next week' },
        { es: 'seguramente', en: 'probably' },
        { es: 'quizá', en: 'perhaps' },
        { es: 'prometer', en: 'to promise' }
      ],
      ex: [
        { q: 'What is the future of <em>hablar</em> in the yo form?', opts: ['hablaré', 'hablo', 'hablaría', 'hablé'], a: 0 },
        { q: 'What is the future of <em>comer</em> in the tú form?', opts: ['comerás', 'comes', 'comerías', 'comiste'], a: 0 },
        { q: 'What is the future of <em>vivir</em> in the nosotros form?', opts: ['viviremos', 'vivimos', 'viviríamos', 'vivíamos'], a: 0 },
        { q: 'What is the future stem of <em>tener</em>?', opts: ['tendr-', 'tener-', 'tien-', 'tuv-'], a: 0 },
        { q: 'What is the future stem of <em>hacer</em>?', opts: ['har-', 'hacer-', 'hic-', 'hag-'], a: 0 },
        { q: 'What is the future stem of <em>decir</em>?', opts: ['dir-', 'decir-', 'dij-', 'dig-'], a: 0 },
        { q: 'Complete: Mañana ___ (llover)', opts: ['lloverá', 'llueve', 'llovía', 'llovió'], a: 0 },
        { q: 'Complete: Te ___ esta noche. (llamar, yo)', opts: ['llamaré', 'llamo', 'llamaba', 'llamé'], a: 0 },
        { q: 'Complete: ¿___ tú a la boda? (venir)', opts: ['Vendrás', 'Vienes', 'Viniste', 'Vendrías'], a: 0 },
        { q: 'Which form has no written accent?', opts: ['hablaremos', 'hablaré', 'hablará', 'hablarán'], a: 0 },
        { q: 'Which is a promise?', opts: ['Te lo prometo, lo haré.', 'Lo hice ayer.', 'Lo hago siempre.', 'Lo estaba haciendo.'], a: 0 },
        { q: 'Complete: No sé si ___ ir. (poder, yo)', opts: ['podré', 'puedo', 'pude', 'podía'], a: 0 },
        { q: 'Type: <em>I will call you tomorrow</em>:', a: ['te llamaré mañana', 'te llamare manana'] },
        { q: 'Which is more immediate?', opts: ['Voy a llamarte ahora.', 'Te llamaré mañana.', 'Te llamaré algún día.', 'Te llamaría mañana.'], a: 0 },
        { q: 'Complete: ___ las diez, ¿no? (ser, probability)', opts: ['Serán', 'Son', 'Eran', 'Fueron'], a: 0 },
        { q: 'Type: <em>Next year I will study more</em>:', a: ['el año que viene estudiaré más', 'el ano que viene estudiare mas', 'el próximo año estudiaré más', 'el proximo ano estudiare mas'] },
        { q: 'What is the future of <em>haber</em> (there will be)?', opts: ['habrá', 'hay', 'había', 'hubo'], a: 0 },
        { q: 'Complete: El año que viene ___ un curso. (empezar, yo)', opts: ['empezaré', 'empiezo', 'empecé', 'empezaba'], a: 0 },
        { q: 'Which sentence is a prediction?', opts: ['Seguramente lloverá.', 'Ayer llovió.', 'Está lloviendo.', 'Llovía cuando salí.'], a: 0 },
        { q: 'Type: <em>I will have to ask</em>:', a: ['tendré que preguntar', 'tendre que preguntar'] }
      ],
      speak: 'Say five things you will do next week out loud, using the future, then the same five with ir a + infinitive, and notice which ones sound better one way. Then make three promises to someone out loud, and one prediction about the weather.'
    },

    /* ---------------------------------------------------------------- a2-19 */
    {
      slug: 'a2-19',
      title: 'What would happen: the conditional',
      es: 'El condicional',
      mins: 22,
      can: [
        'Form the conditional: the same stems as the future, new endings',
        'Ask politely with ¿podrías…? and me gustaría',
        'Give advice with deberías',
        'Say what you would do, and what would happen'
      ],
      video: { id: 'nRaMf1Y1TCM', title: 'Understanding the Conditional Tense in Spanish', channel: 'The Language Tutor - Spanish', len: '10 min' },
      sections: [
        {
          h: 'The same stems, a different set of endings',
          p: ['Everything you learned about the future stems works here unchanged. The endings are the ones that look like -ía.'],
          table: {
            head: ['', 'hablar', 'comer', 'vivir'],
            rows: [
              ['yo', 'hablaría', 'comería', 'viviría'],
              ['tú', 'hablarías', 'comerías', 'vivirías'],
              ['él / ella / usted', 'hablaría', 'comería', 'viviría'],
              ['nosotros', 'hablaríamos', 'comeríamos', 'viviríamos'],
              ['vosotros', 'hablaríais', 'comeríais', 'viviríais'],
              ['ellos / ustedes', 'hablarían', 'comerían', 'vivirían']
            ]
          },
          note: { kind: 'warn', title: 'The yo form and the él form are identical', body: 'Hablaría is I would speak and he would speak. Context or a pronoun decides, exactly as in the imperfect.' }
        },
        {
          h: 'The same twelve irregular stems',
          table: {
            head: ['Verb', 'Conditional'],
            rows: [
              ['tener', 'tendría'],
              ['hacer', 'haría'],
              ['poder', 'podría'],
              ['decir', 'diría'],
              ['salir', 'saldría'],
              ['venir', 'vendría'],
              ['querer', 'querría'],
              ['saber', 'sabría'],
              ['poner', 'pondría'],
              ['haber', 'habría']
            ]
          }
        },
        {
          h: 'Politeness: the reason you need it at A2',
          p: ['This is where the conditional earns its place early. A request in the conditional is softer than one in the present, and Spanish uses it constantly in shops, hotels and offices.'],
          table: {
            head: ['Direct', 'Polite'],
            rows: [
              ['¿Puedes ayudarme?', '¿Podrías ayudarme?'],
              ['Quiero un café.', 'Quisiera un café. / Me gustaría un café.'],
              ['Tienes que llamar más tarde.', 'Deberías llamar más tarde.'],
              ['¿Me traes la cuenta?', '¿Me traerías la cuenta?']
            ]
          },
          note: { kind: 'tip', title: 'me gustaría is the one to learn first', body: 'It means I would like, and it is the polite version of quiero. <em>Me gustaría reservar una mesa</em> works in every restaurant in the Spanish-speaking world. You met it at A1 as a set phrase; now you know why it is shaped that way.' }
        },
        {
          h: 'What you would do',
          examples: [
            ['Yo no lo haría.', 'I would not do it.'],
            ['En tu lugar, hablaría con ella.', 'In your place, I would talk to her.'],
            ['¿Qué harías tú?', 'What would you do?'],
            ['Me gustaría vivir en España algún día.', 'I would like to live in Spain some day.'],
            ['Con más tiempo, viajaríamos más.', 'With more time, we would travel more.'],
            ['Deberías descansar un poco.', 'You should rest a little.']
          ]
        },
        {
          h: 'Conditional or imperfect?',
          table: {
            head: ['Spanish', 'English', 'Tense'],
            rows: [
              ['Quería un café.', 'I wanted a coffee.', 'imperfect: a past wish'],
              ['Querría un café.', 'I would like a coffee.', 'conditional: polite'],
              ['Podía ayudarte.', 'I was able to help you.', 'imperfect: past'],
              ['Podría ayudarte.', 'I could help you.', 'conditional: now, politely']
            ]
          },
          note: { kind: 'warn', title: 'Do not use the conditional for the past', body: 'The conditional is not a past tense. <em>Ayer iría al cine</em> does not mean I went to the cinema; it means I would go, and it needs a condition to make sense.' }
        }
      ],
      vocab: [
        { es: 'hablaría', en: 'I would speak' },
        { es: 'comerías', en: 'you would eat' },
        { es: 'viviríamos', en: 'we would live' },
        { es: 'tendría', en: 'I would have' },
        { es: 'haría', en: 'I would do' },
        { es: 'podría', en: 'I could, would you' },
        { es: 'deberías', en: 'you should' },
        { es: 'me gustaría', en: 'I would like' },
        { es: 'quisiera', en: 'I would like (polite)' },
        { es: 'en tu lugar', en: 'in your place' },
        { es: 'reservar', en: 'to book' },
        { es: 'la mesa', en: 'the table' },
        { es: 'la cuenta', en: 'the bill' },
        { es: 'el favor', en: 'the favour' },
        { es: 'algún día', en: 'some day' },
        { es: 'con más tiempo', en: 'with more time' },
        { es: 'descansar', en: 'to rest' },
        { es: 'ayudar', en: 'to help' },
        { es: 'seguro', en: 'sure, certain' },
        { es: 'mejor', en: 'better' }
      ],
      ex: [
        { q: 'What is the conditional of <em>hablar</em> in the yo form?', opts: ['hablaría', 'hablaré', 'hablaba', 'hablé'], a: 0 },
        { q: 'What is the conditional of <em>comer</em> in the tú form?', opts: ['comerías', 'comerás', 'comías', 'comiste'], a: 0 },
        { q: 'What is the conditional of <em>tener</em> in the yo form?', opts: ['tendría', 'tendré', 'tenía', 'tuve'], a: 0 },
        { q: 'What is the conditional of <em>poder</em> in the yo form?', opts: ['podría', 'podré', 'podía', 'pude'], a: 0 },
        { q: 'Which is the polite request?', opts: ['¿Podrías ayudarme?', '¿Puedes ayudarme?', 'Ayúdame.', '¿Me ayudas?'], a: 0 },
        { q: 'What does <em>me gustaría</em> mean?', opts: ['I would like', 'I like', 'I liked', 'I will like'], a: 0 },
        { q: 'What does <em>deberías</em> mean?', opts: ['you should', 'you must', 'you would have to', 'you had to'], a: 0 },
        { q: 'Complete: Yo no lo ___. (hacer, conditional)', opts: ['haría', 'haré', 'hacía', 'hice'], a: 0 },
        { q: 'Complete: En tu lugar, ___ con ella. (hablar, yo)', opts: ['hablaría', 'hablaré', 'hablaba', 'hablé'], a: 0 },
        { q: 'Which is a past wish, not a polite request?', opts: ['Quería un café.', 'Querría un café.', 'Me gustaría un café.', '¿Me traería un café?'], a: 0 },
        { q: 'Complete: ___ reservar una mesa. (me gustaría)', opts: ['Me gustaría', 'Me gusta', 'Me gustó', 'Me gustará'], a: 0 },
        { q: 'Type: <em>I would like to live in Spain</em>:', a: ['me gustaría vivir en españa', 'me gustaria vivir en espana'] },
        { q: 'Which sentence is wrong?', opts: ['Ayer iría al cine.', 'Ayer fui al cine.', 'Mañana iré al cine.', 'Hoy iría, pero no puedo.'], a: 0 },
        { q: 'Complete: Con más tiempo, ___ más. (viajar, nosotros)', opts: ['viajaríamos', 'viajaremos', 'viajábamos', 'viajamos'], a: 0 },
        { q: 'What is the conditional of <em>hacer</em> in the yo form?', opts: ['haría', 'haré', 'hacía', 'hice'], a: 0 },
        { q: 'Type: <em>What would you do?</em>:', a: ['¿qué harías?', 'que harías?', 'que harias?'] },
        { q: 'Complete: ¿Me ___ la cuenta? (traer, conditional, usted)', opts: ['traería', 'traerá', 'traía', 'trajo'], a: 0 },
        { q: 'Which is softer?', opts: ['Deberías llamar más tarde.', 'Tienes que llamar más tarde.', 'Llama más tarde.', 'Llamarás más tarde.'], a: 0 },
        { q: 'Type: <em>You should rest</em>:', a: ['deberías descansar', 'deberias descansar'] },
        { q: 'The conditional endings are the same for:', opts: ['all three conjugations', 'only -ar verbs', 'only -er and -ir', 'only irregular verbs'], a: 0 }
      ],
      speak: 'Ask for five things out loud, first directly and then politely with the conditional: a coffee, the bill, help with a bag, a table for two, and directions. Then say three things you would do with more money or more time.'
    },

    /* ---------------------------------------------------------------- a2-20 */
    {
      slug: 'a2-20',
      title: 'Arrangements: plans, promises and phone calls',
      es: 'Planes y llamadas',
      mins: 22,
      can: [
        'Make an arrangement and confirm it',
        'Leave a message and say you will call back',
        'Use the time markers of the future: mañana, la semana que viene, dentro de dos años',
        'Put the future and the conditional to work in one conversation'
      ],
      video: { id: 'TDVBXuyUlZs', title: '25 phrases to learn the Spanish conditional tense easily', channel: 'My Daily Spanish', len: '11 min' },
      sections: [
        {
          h: 'The markers of the future',
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['mañana', 'tomorrow'],
              ['pasado mañana', 'the day after tomorrow'],
              ['esta tarde / esta noche', 'this afternoon / tonight'],
              ['la semana que viene', 'next week'],
              ['el mes que viene', 'next month'],
              ['el año que viene', 'next year'],
              ['dentro de dos días', 'in two days'],
              ['dentro de un rato', 'in a while'],
              ['algún día', 'some day']
            ]
          },
          note: { kind: 'warn', title: 'dentro de, not en', body: 'For "in two days" from now, Spanish uses <em>dentro de dos días</em>. <em>En dos días</em> can mean the same thing but also means "within two days", so dentro de is the clearer choice when you are making a plan.' }
        },
        {
          h: 'Making the arrangement',
          examples: [
            ['¿Te va bien el jueves?', 'Does Thursday work for you?'],
            ['El jueves me va mal. ¿El viernes?', 'Thursday is bad for me. Friday?'],
            ['Perfecto, quedamos a las ocho en el bar de siempre.', 'Perfect, let us meet at eight in the usual bar.'],
            ['Te mando la dirección por WhatsApp.', 'I will send you the address on WhatsApp.'],
            ['Si llego tarde, te aviso.', 'If I am late, I will let you know.']
          ]
        },
        {
          h: 'On the phone',
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['¿Diga? / ¿Sí?', 'Hello? (answering)'],
              ['¿Está Ana, por favor?', 'Is Ana there, please?'],
              ['¿De parte de quién?', 'Who is calling?'],
              ['Un momento, por favor.', 'One moment, please.'],
              ['No está en este momento.', 'She is not here at the moment.'],
              ['¿Quiere dejar un mensaje?', 'Would you like to leave a message?'],
              ['Le llamo más tarde.', 'I will call back later.'],
              ['Se ha equivocado.', 'You have the wrong number.']
            ]
          }
        },
        {
          h: 'A call, start to finish',
          examples: [
            ['— ¿Diga?', 'Hello?'],
            ['— Hola, buenas tardes. ¿Está Carlos, por favor?', 'Hello, good afternoon. Is Carlos there, please?'],
            ['— ¿De parte de quién?', 'Who is calling?'],
            ['— Soy Marta, del taller. Llamo por el coche.', 'It is Marta, from the garage. I am calling about the car.'],
            ['— No está en este momento. ¿Quiere dejar un mensaje?', 'He is not here at the moment. Would you like to leave a message?'],
            ['— Sí, por favor. Dígale que le llamaré mañana por la mañana.', 'Yes, please. Tell him I will call him tomorrow morning.'],
            ['— Muy bien. Se lo diré.', 'Very good. I will tell him.']
          ]
        },
        {
          h: 'The four that go wrong',
          table: {
            head: ['Wrong', 'Right', 'Why'],
            rows: [
              ['Le llamo mañana, ¿vale? (to a stranger)', 'Le llamaré mañana.', 'A promise to a stranger takes the future'],
              ['Dentro dos días', 'Dentro de dos días', 'The de is required'],
              ['¿Está Ana? — Soy Marta.', '¿Está Ana? — Soy Marta, de parte de…', 'Give your name and where you are calling from'],
              ['Te llamo cuando llegaré', 'Te llamo cuando llegue', 'After cuando about the future, B1 uses the subjunctive; at A2 say te llamo al llegar']
            ]
          },
          note: { kind: 'tip', title: 'The one to memorise', body: '<em>Dígale que le llamaré</em>, tell him I will call him. It is the sentence that makes a phone call work, and it uses the command, the indirect pronoun and the future in six words.' }
        }
      ],
      vocab: [
        { es: '¿te va bien?', en: 'does it work for you?' },
        { es: 'me va mal', en: 'it is bad for me' },
        { es: 'quedamos', en: 'let us meet' },
        { es: 'quedar', en: 'to meet, to arrange' },
        { es: 'te aviso', en: 'I will let you know' },
        { es: 'el mensaje', en: 'the message' },
        { es: 'dejar un mensaje', en: 'to leave a message' },
        { es: '¿de parte de quién?', en: 'who is calling?' },
        { es: 'un momento', en: 'one moment' },
        { es: 'en este momento', en: 'at the moment' },
        { es: 'se ha equivocado', en: 'you have the wrong number' },
        { es: 'le llamo más tarde', en: 'I will call back later' },
        { es: 'dentro de', en: 'in, within' },
        { es: 'pasado mañana', en: 'the day after tomorrow' },
        { es: 'la semana que viene', en: 'next week' },
        { es: 'el año que viene', en: 'next year' },
        { es: 'algún día', en: 'some day' },
        { es: 'el taller', en: 'the garage, the workshop' },
        { es: 'la dirección', en: 'the address' },
        { es: 'el bar de siempre', en: 'the usual bar' }
      ],
      ex: [
        { q: 'What does <em>la semana que viene</em> mean?', opts: ['next week', 'last week', 'this week', 'every week'], a: 0 },
        { q: 'What does <em>dentro de dos días</em> mean?', opts: ['in two days', 'two days ago', 'for two days', 'every two days'], a: 0 },
        { q: 'How do you answer the phone in Spain?', opts: ['¿Diga?', '¿Qué?', '¿Quién?', '¿Hola tú?'], a: 0 },
        { q: 'What does <em>¿De parte de quién?</em> mean?', opts: ['Who is calling?', 'Who are you?', 'Where are you?', 'What do you want?'], a: 0 },
        { q: 'How do you ask for someone on the phone?', opts: ['¿Está Ana, por favor?', '¿Es Ana, por favor?', '¿Ana está aquí?', '¿Dónde está Ana?'], a: 0 },
        { q: 'Complete: Le ___ mañana por la mañana. (llamar, yo)', opts: ['llamaré', 'llamo', 'llamaba', 'llamé'], a: 0 },
        { q: 'Complete: ___ que le llamaré. (decir, usted)', opts: ['Dígale', 'Dile', 'Dice', 'Decir'], a: 0 },
        { q: 'What does <em>se ha equivocado</em> mean on the phone?', opts: ['you have the wrong number', 'you have been cut off', 'you are late', 'you are speaking too fast'], a: 0 },
        { q: 'Complete: Si llego tarde, te ___. (avisar, yo)', opts: ['aviso', 'avisaré', 'avisaba', 'avisé'], a: 0 },
        { q: 'What does <em>¿te va bien el jueves?</em> mean?', opts: ['does Thursday work for you?', 'are you going on Thursday?', 'is Thursday good weather?', 'do you like Thursdays?'], a: 0 },
        { q: 'Type: <em>I will call you tomorrow</em>:', a: ['te llamaré mañana', 'te llamare manana'] },
        { q: 'Complete: ___ a las ocho en el bar. (quedar, nosotros)', opts: ['Quedamos', 'Quedaríamos', 'Quedábamos', 'Quedábamos'], a: 0 },
        { q: 'What does <em>pasado mañana</em> mean?', opts: ['the day after tomorrow', 'yesterday', 'tomorrow', 'next week'], a: 0 },
        { q: 'Which is wrong?', opts: ['Dentro dos días', 'Dentro de dos días', 'La semana que viene', 'Pasado mañana'], a: 0 },
        { q: 'Complete: No está en este momento. ¿Quiere ___ un mensaje?', opts: ['dejar', 'deja', 'dejo', 'dejando'], a: 0 },
        { q: 'Type: <em>One moment, please</em>:', a: ['un momento, por favor', 'un momento por favor'] },
        { q: 'Which sentence promises something?', opts: ['Te lo enviaré mañana.', 'Te lo envié ayer.', 'Te lo envío siempre.', 'Lo estaba enviando.'], a: 0 },
        { q: 'Complete: ¿___ ayudarme con la maleta? (poder, conditional, tú)', opts: ['Podrías', 'Puedes', 'Podrás', 'Podías'], a: 0 },
        { q: 'Type: <em>I will let you know</em>:', a: ['te aviso', 'te avisaré', 'te avisare'] },
        { q: 'Which is the usual way to arrange a time?', opts: ['¿Quedamos a las ocho?', '¿Somos a las ocho?', '¿Estamos a las ocho?', '¿Vamos a las ocho?'], a: 0 }
      ],
      speak: 'Have the phone call above out loud, both parts. Then call a friend and arrange something for next week out loud, from the first question to the confirmation, using at least one future and one conditional.'
    }
  ]
};
