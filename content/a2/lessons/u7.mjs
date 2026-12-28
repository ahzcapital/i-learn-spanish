export default {
  n: 7,
  name: 'Joining it up',
  es: 'Relativos, preposiciones y funciones largas',
  color: 'gold',
  tint: 'rgba(240,169,59,.16)',
  blurb: 'The last unit: the words that let one sentence hold two ideas, the difference between por and para, and the longer things a conversation asks for — an opinion with a reason, a complaint, an apology.',
  lessons: [
    /* ---------------------------------------------------------------- a2-21 */
    {
      slug: 'a2-21',
      title: 'The book that I read: relative clauses',
      es: 'Las oraciones de relativo',
      mins: 22,
      can: [
        'Join two sentences with que, quien and donde',
        'Use el que and la que when the sentence needs it',
        'Use lo que for the thing that',
        'Know when Spanish keeps que and English drops that'
      ],
      video: { id: 'dct8hDp3GK0', title: 'Explaining the RELATIVE PRONOUNS: que, lo que, quien, quienes', channel: 'MaestroKaplan', len: '6 min' },
      sections: [
        {
          h: 'que does almost all of it',
          p: ['Two sentences that share a noun can become one with <em>que</em>. It covers who, which and that, for people and for things, and Spanish almost never leaves it out.'],
          table: {
            head: ['Two sentences', 'One sentence'],
            rows: [
              ['Tengo un libro. El libro es interesante.', 'Tengo un libro que es interesante.'],
              ['Conozco a una mujer. La mujer vive aquí.', 'Conozco a una mujer que vive aquí.'],
              ['Vi una película. La película ganó un premio.', 'Vi una película que ganó un premio.'],
              ['Es un amigo. El amigo trabaja conmigo.', 'Es un amigo que trabaja conmigo.']
            ]
          },
          note: { kind: 'warn', title: 'Spanish keeps the que', body: 'English says "the book I read", with the that missing. Spanish says <em>el libro que leí</em>. Dropping que is one of the clearest signs of a sentence built from English.' }
        },
        {
          h: 'quien, for people after a preposition',
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['El hombre con quien hablé es mi vecino.', 'The man I spoke to is my neighbour.'],
              ['La persona a quien escribí no contestó.', 'The person I wrote to did not answer.'],
              ['Los amigos con quienes viajé viven en El Cairo.', 'The friends I travelled with live in Cairo.'],
              ['Mi profesora, quien vive en Madrid, viene en mayo.', 'My teacher, who lives in Madrid, is coming in May.']
            ]
          },
          note: { kind: 'tip', title: 'que is still fine after a preposition', body: 'In everyday speech <em>con que</em> and <em>a que</em> are common for things, and even for people: <em>el hombre con que hablé</em> is heard. <em>Quien</em> is the careful choice for people, and it is what writing uses.' }
        },
        {
          h: 'donde, for places',
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['El pueblo donde nací es pequeño.', 'The village where I was born is small.'],
              ['La casa donde vivimos tiene un jardín.', 'The house where we live has a garden.'],
              ['El bar donde quedamos está cerrado.', 'The bar where we meet is closed.']
            ]
          }
        },
        {
          h: 'el que, la que, and lo que',
          table: {
            head: ['Form', 'Use', 'Example'],
            rows: [
              ['el que / la que / los que / las que', 'when the thing is not named twice', 'El que llegue tarde no entra.'],
              ['lo que', 'the thing that, what', 'No entiendo lo que dices.'],
              ['lo que más', 'the thing that most', 'Lo que más me gusta es viajar.']
            ]
          },
          note: { kind: 'warn', title: 'lo que is not que', body: '<em>Lo que</em> means the thing that, an unnamed idea: <em>lo que pasa</em>, what is happening. <em>Que</em> alone always points back at a noun you have already said.' }
        },
        {
          h: 'In use',
          examples: [
            ['El piso que alquilamos está en el centro.', 'The flat we rented is in the centre.'],
            ['La gente que conocí en Sevilla fue muy amable.', 'The people I met in Seville were very kind.'],
            ['Es el restaurante donde comimos el año pasado.', 'It is the restaurant where we ate last year.'],
            ['Lo que no entiendo es por qué no me llamó.', 'What I do not understand is why he did not call me.'],
            ['El profesor que tuve en el colegio me enseñó a leer.', 'The teacher I had at school taught me to read.']
          ]
        }
      ],
      vocab: [
        { es: 'que', en: 'that, who, which' },
        { es: 'quien / quienes', en: 'who (after a preposition)' },
        { es: 'donde', en: 'where' },
        { es: 'el que / la que', en: 'the one that' },
        { es: 'lo que', en: 'the thing that, what' },
        { es: 'el vecino, la vecina', en: 'the neighbour' },
        { es: 'la mujer', en: 'the woman' },
        { es: 'el hombre', en: 'the man' },
        { es: 'el premio', en: 'the prize' },
        { es: 'la película', en: 'the film' },
        { es: 'el pueblo', en: 'the village' },
        { es: 'el jardín', en: 'the garden' },
        { es: 'alquilar', en: 'to rent' },
        { es: 'enseñar', en: 'to teach' },
        { es: 'contestar', en: 'to answer' },
        { es: 'nacer', en: 'to be born' },
        { es: 'amable', en: 'kind' },
        { es: 'cerrado, cerrada', en: 'closed' },
        { es: 'el bar', en: 'the bar' },
        { es: 'la profesora', en: 'the teacher' }
      ],
      ex: [
        { q: 'Join them: Tengo un libro. El libro es interesante.', opts: ['Tengo un libro que es interesante.', 'Tengo un libro es interesante.', 'Tengo un libro quien es interesante.', 'Tengo que un libro es interesante.'], a: 0 },
        { q: 'Which word means <em>where</em> in a relative clause?', opts: ['donde', 'que', 'quien', 'lo que'], a: 0 },
        { q: 'Complete: El pueblo ___ nací es pequeño.', opts: ['donde', 'que', 'quien', 'cual'], a: 0 },
        { q: 'Complete: El hombre con ___ hablé es mi vecino.', opts: ['quien', 'que', 'donde', 'lo que'], a: 0 },
        { q: 'What does <em>lo que</em> mean?', opts: ['the thing that', 'the person who', 'the place where', 'the one that'], a: 0 },
        { q: 'Complete: No entiendo ___ dices.', opts: ['lo que', 'que', 'quien', 'donde'], a: 0 },
        { q: 'Which is correct English-style Spanish?', opts: ['el libro que leí', 'el libro leí', 'el libro quien leí', 'el libro donde leí'], a: 0 },
        { q: 'Complete: La gente ___ conocí fue muy amable.', opts: ['que', 'quien', 'donde', 'lo que'], a: 0 },
        { q: 'Which relative pronoun is used for places?', opts: ['donde', 'que', 'quien', 'el que'], a: 0 },
        { q: 'Complete: Es el restaurante ___ comimos el año pasado.', opts: ['donde', 'que', 'quien', 'lo que'], a: 0 },
        { q: 'Type: <em>The flat that we rented is in the centre</em>:', a: ['el piso que alquilamos está en el centro', 'el piso que alquilamos esta en el centro'] },
        { q: 'What does <em>lo que más me gusta</em> mean?', opts: ['what I like most', 'who I like most', 'where I like most', 'that I like most'], a: 0 },
        { q: 'Complete: Los amigos con ___ viajé viven en El Cairo.', opts: ['quienes', 'que', 'donde', 'lo que'], a: 0 },
        { q: 'Which sentence drops the relative pronoun, as English does?', opts: ['el libro leí', 'el libro que leí', 'el libro donde leí', 'el libro quien leí'], a: 0 },
        { q: 'Complete: ___ no entiendo es por qué no llamó.', opts: ['Lo que', 'Que', 'Quien', 'Donde'], a: 0 },
        { q: 'Type: <em>The house where we live has a garden</em>:', a: ['la casa donde vivimos tiene un jardín', 'la casa donde vivimos tiene un jardin'] },
        { q: 'Which is a relative clause?', opts: ['el profesor que tuve', 'el profesor es bueno', 'el profesor y yo', 'el profesor de Madrid'], a: 0 },
        { q: 'Complete: La persona a ___ escribí no contestó.', opts: ['quien', 'que', 'donde', 'lo que'], a: 0 },
        { q: 'Which means <em>the one that arrives late</em>?', opts: ['el que llegue tarde', 'que llegue tarde', 'lo que llegue tarde', 'quien llegue tarde'], a: 0 },
        { q: 'Type: <em>The film that I saw won a prize</em>:', a: ['la película que vi ganó un premio', 'la pelicula que vi gano un premio'] }
      ],
      speak: 'Describe three people, three places and three things you know, out loud, each with a relative clause: the friend who…, the bar where…, the book that… Then say three things with lo que: lo que más me gusta, lo que no entiendo, lo que quiero hacer.'
    },

    /* ---------------------------------------------------------------- a2-22 */
    {
      slug: 'a2-22',
      title: 'por and para',
      es: 'Por y para',
      mins: 24,
      can: [
        'Use para for destination, purpose, deadline and recipient',
        'Use por for cause, exchange, route, duration and means',
        'Tell the pairs apart: para mí / por mí, para el lunes / por la mañana',
        'Choose between them without translating from English'
      ],
      video: { id: '02Am4LlPGjU', title: 'When to Use Por or Para in Spanish', channel: 'The Language Tutor - Spanish', len: '14 min' },
      sections: [
        {
          h: 'para points forward',
          p: ['Para is about where something is going, what it is for, who it is for, or when it is due. It always looks ahead.'],
          table: {
            head: ['Use', 'Example', 'English'],
            rows: [
              ['Destination', 'Salgo para Madrid mañana.', 'I leave for Madrid tomorrow.'],
              ['Purpose', 'Esto es para abrir la puerta.', 'This is for opening the door.'],
              ['Recipient', 'El regalo es para Ana.', 'The present is for Ana.'],
              ['Deadline', 'Lo necesito para el lunes.', 'I need it by Monday.'],
              ['Opinion', 'Para mí, es demasiado caro.', 'For me, it is too expensive.']
            ]
          }
        },
        {
          h: 'por looks back and around',
          p: ['Por is about the reason, the exchange, the route, the time of day, and how something was done. It explains rather than aims.'],
          table: {
            head: ['Use', 'Example', 'English'],
            rows: [
              ['Cause', 'No vino por la lluvia.', 'He did not come because of the rain.'],
              ['Exchange', 'Lo compré por veinte euros.', 'I bought it for twenty euros.'],
              ['Route', 'Paseamos por el centro.', 'We walked around the centre.'],
              ['Time of day', 'Por la mañana trabajo.', 'In the morning I work.'],
              ['Duration', 'Estudié por dos horas.', 'I studied for two hours.'],
              ['Means', 'Lo mandé por correo.', 'I sent it by post.']
            ]
          },
          note: { kind: 'warn', title: 'Duration: por or durante', body: '<em>Por dos horas</em> is understood, but <em>durante dos horas</em> is the more usual way to say for a duration, and <em>desde hace</em> is for something still going on: <em>estudio español desde hace dos años</em>.' }
        },
        {
          h: 'The pairs that decide it',
          table: {
            head: ['Spanish', 'English', 'Why'],
            rows: [
              ['Este regalo es para ti.', 'This present is for you.', 'recipient'],
              ['Lo hice por ti.', 'I did it for you, because of you.', 'cause'],
              ['Para el lunes', 'by Monday', 'deadline'],
              ['Por la mañana', 'in the morning', 'part of day'],
              ['Gracias por todo.', 'Thanks for everything.', 'cause'],
              ['Para mí, no es problema.', 'For me, it is not a problem.', 'opinion']
            ]
          }
        },
        {
          h: 'In use',
          examples: [
            ['Este café es para mí y ese es para ti.', 'This coffee is for me and that one is for you.'],
            ['Gracias por tu ayuda.', 'Thank you for your help.'],
            ['Voy para casa, nos vemos por la tarde.', 'I am heading home, see you in the afternoon.'],
            ['Estudio español para trabajar en España.', 'I study Spanish in order to work in Spain.'],
            ['Lo terminé por la noche, por fin.', 'I finished it at night, finally.'],
            ['El tren para Sevilla sale por la mañana.', 'The train to Seville leaves in the morning.']
          ]
        },
        {
          h: 'The three that go wrong',
          table: {
            head: ['Wrong', 'Right', 'Why'],
            rows: [
              ['Gracias para tu ayuda', 'Gracias por tu ayuda', 'Gratitude is a cause'],
              ['Este regalo es por ti (meaning a gift)', 'Este regalo es para ti', 'A recipient takes para'],
              ['Para la mañana trabajo', 'Por la mañana trabajo', 'Part of the day takes por']
            ]
          },
          note: { kind: 'tip', title: 'One question settles most of it', body: 'Ask: is the sentence about a destination, a purpose, a recipient or a deadline? Then para. Is it about a reason, a price, a route, a time of day or a means? Then por.' }
        }
      ],
      vocab: [
        { es: 'para', en: 'for, in order to, by (deadline)' },
        { es: 'por', en: 'for, because of, through, by' },
        { es: 'para mí', en: 'for me, in my opinion' },
        { es: 'por mí', en: 'because of me, as far as I am concerned' },
        { es: 'por la mañana', en: 'in the morning' },
        { es: 'para el lunes', en: 'by Monday' },
        { es: 'gracias por', en: 'thanks for' },
        { es: 'por eso', en: 'that is why' },
        { es: 'por fin', en: 'finally' },
        { es: 'por ejemplo', en: 'for example' },
        { es: 'por favor', en: 'please' },
        { es: 'el regalo', en: 'the present' },
        { es: 'la lluvia', en: 'the rain' },
        { es: 'el correo', en: 'the post' },
        { es: 'pasar por', en: 'to go through, to drop by' },
        { es: 'la ayuda', en: 'the help' },
        { es: 'el destino', en: 'the destination' },
        { es: 'la razón', en: 'the reason' },
        { es: 'terminar', en: 'to finish' },
        { es: 'pasear', en: 'to stroll' }
      ],
      ex: [
        { q: 'Complete: Este regalo es ___ ti. (a gift)', opts: ['para', 'por', 'a', 'de'], a: 0 },
        { q: 'Complete: Gracias ___ tu ayuda.', opts: ['por', 'para', 'de', 'a'], a: 0 },
        { q: 'Complete: ___ la mañana trabajo.', opts: ['Por', 'Para', 'En', 'A'], a: 0 },
        { q: 'Complete: Lo necesito ___ el lunes.', opts: ['para', 'por', 'en', 'a'], a: 0 },
        { q: 'Complete: Salgo ___ Madrid mañana.', opts: ['para', 'por', 'a', 'de'], a: 0 },
        { q: 'Complete: No vino ___ la lluvia.', opts: ['por', 'para', 'de', 'con'], a: 0 },
        { q: 'Complete: Lo compré ___ veinte euros.', opts: ['por', 'para', 'en', 'a'], a: 0 },
        { q: 'What does <em>para mí</em> mean?', opts: ['in my opinion', 'because of me', 'for my sake', 'through me'], a: 0 },
        { q: 'Complete: Paseamos ___ el centro.', opts: ['por', 'para', 'en', 'a'], a: 0 },
        { q: 'Complete: Esto es ___ abrir la puerta.', opts: ['para', 'por', 'de', 'en'], a: 0 },
        { q: 'Which is wrong?', opts: ['Gracias para tu ayuda.', 'Gracias por tu ayuda.', 'Por la mañana trabajo.', 'Lo necesito para el lunes.'], a: 0 },
        { q: 'Type: <em>I study Spanish in order to work in Spain</em>:', a: ['estudio español para trabajar en españa', 'estudio espanol para trabajar en espana'] },
        { q: 'Complete: Lo mandé ___ correo.', opts: ['por', 'para', 'en', 'a'], a: 0 },
        { q: 'Which takes <em>para</em>?', opts: ['a recipient', 'a cause', 'a route', 'a time of day'], a: 0 },
        { q: 'Which takes <em>por</em>?', opts: ['a cause', 'a deadline', 'a recipient', 'a purpose'], a: 0 },
        { q: 'Complete: ___ fin terminé el trabajo.', opts: ['Por', 'Para', 'En', 'A'], a: 0 },
        { q: 'Type: <em>That is why I called you</em>:', a: ['por eso te llamé', 'por eso te llame'] },
        { q: 'Complete: El tren ___ Sevilla sale a las ocho.', opts: ['para', 'por', 'de', 'en'], a: 0 },
        { q: 'Which sentence means <em>I did it because of you</em>?', opts: ['Lo hice por ti.', 'Lo hice para ti.', 'Lo hice a ti.', 'Lo hice de ti.'], a: 0 },
        { q: 'Complete: ___ ejemplo, el lunes.', opts: ['Por', 'Para', 'En', 'A'], a: 0 }
      ],
      speak: 'Say six sentences about your day out loud, three with para and three with por, and say why you chose each. Then explain in Spanish, out loud, the difference between para mí and por mí, using one example of each.'
    },

    /* ---------------------------------------------------------------- a2-23 */
    {
      slug: 'a2-23',
      title: 'Joining it up: opinions, complaints and apologies',
      es: 'Conectores y funciones largas',
      mins: 24,
      can: [
        'Give an opinion with a reason, in one sentence',
        'Complain politely and ask for a solution',
        'Apologise properly, and accept an apology',
        'Use the connectors that hold a longer turn together'
      ],
      video: { id: 'HU5nH8i7Tbg', title: 'Linking Words: Learn the Essential Spanish Connectors', channel: 'StoryLearning Spanish', len: '10 min' },
      sections: [
        {
          h: 'The connectors that buy you time',
          table: {
            head: ['Spanish', 'English', 'What it does'],
            rows: [
              ['además', 'also, what is more', 'adds a second reason'],
              ['sin embargo', 'however', 'turns the argument'],
              ['por eso', 'that is why', 'gives the consequence'],
              ['aunque', 'although', 'concedes a point'],
              ['sobre todo', 'above all', 'picks out the main one'],
              ['en mi opinión', 'in my opinion', 'marks it as yours'],
              ['la verdad es que', 'the truth is that', 'softens a disagreement'],
              ['es que…', 'it is just that…', 'explains, and buys a second']
            ]
          }
        },
        {
          h: 'An opinion with a reason',
          p: ['At A1 you could say <em>me gusta</em>. At A2 you say what you think and why, in one sentence.'],
          examples: [
            ['Creo que es una buena idea, porque es más barato.', 'I think it is a good idea, because it is cheaper.'],
            ['En mi opinión, el centro es mejor, sobre todo por la mañana.', 'In my opinion, the centre is better, above all in the morning.'],
            ['La verdad es que no estoy de acuerdo, aunque entiendo tu punto.', 'The truth is I do not agree, although I understand your point.'],
            ['Es que no tengo tiempo, por eso prefiero el otro.', 'It is just that I do not have time, that is why I prefer the other one.']
          ]
        },
        {
          h: 'Complaining without a scene',
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['Perdone, quería hacer una reclamación.', 'Excuse me, I would like to make a complaint.'],
              ['Creo que hay un error en la cuenta.', 'I think there is a mistake in the bill.'],
              ['Reservé una habitación con vistas y no la tiene.', 'I booked a room with a view and it does not have one.'],
              ['¿Podría hablar con el encargado?', 'Could I speak to the manager?'],
              ['¿Me lo puede cambiar, por favor?', 'Could you change it for me, please?'],
              ['Le agradezco su ayuda.', 'I appreciate your help.']
            ]
          },
          note: { kind: 'tip', title: 'The conditional does the work', body: 'A complaint in Spanish is polite until it is not, and the conditional is what keeps it polite: <em>quería</em>, <em>podría</em>, <em>me gustaría</em>. Raising your voice is not how it is done; the polite form repeated is.' }
        },
        {
          h: 'Apologising, and accepting one',
          table: {
            head: ['Spanish', 'English', 'Weight'],
            rows: [
              ['Perdón.', 'Sorry.', 'small'],
              ['Lo siento.', 'I am sorry.', 'normal'],
              ['Lo siento mucho.', 'I am very sorry.', 'serious'],
              ['Te pido disculpas.', 'I apologise.', 'formal'],
              ['No fue mi intención.', 'It was not my intention.', 'explains'],
              ['No volverá a pasar.', 'It will not happen again.', 'promises'],
              ['No pasa nada.', 'It is all right.', 'accepting'],
              ['No te preocupes.', 'Do not worry.', 'accepting']
            ]
          }
        },
        {
          h: 'A complaint, start to finish',
          examples: [
            ['— Buenos días, perdone. Quería hacer una reclamación.', 'Good morning, excuse me. I would like to make a complaint.'],
            ['— Dígame. ¿Qué pasa?', 'Tell me. What is the matter?'],
            ['— Reservé una habitación para dos noches y creo que hay un error en la cuenta.', 'I booked a room for two nights and I think there is a mistake in the bill.'],
            ['— A ver… tiene razón. Lo siento mucho.', 'Let me see… you are right. I am very sorry.'],
            ['— No pasa nada, pero ¿me lo puede corregir, por favor?', 'It is all right, but could you correct it for me, please?'],
            ['— Por supuesto. Ahora mismo.', 'Of course. Right away.']
          ]
        }
      ],
      vocab: [
        { es: 'además', en: 'also, what is more' },
        { es: 'sin embargo', en: 'however' },
        { es: 'por eso', en: 'that is why' },
        { es: 'aunque', en: 'although' },
        { es: 'sobre todo', en: 'above all' },
        { es: 'en mi opinión', en: 'in my opinion' },
        { es: 'la verdad es que', en: 'the truth is that' },
        { es: 'es que', en: 'it is just that' },
        { es: 'la reclamación', en: 'the complaint' },
        { es: 'el error', en: 'the mistake' },
        { es: 'la cuenta', en: 'the bill' },
        { es: 'la habitación', en: 'the room' },
        { es: 'las vistas', en: 'the view' },
        { es: 'el encargado', en: 'the manager' },
        { es: 'corregir', en: 'to correct' },
        { es: 'la intención', en: 'the intention' },
        { es: 'disculparse', en: 'to apologise' },
        { es: 'no pasa nada', en: 'it is all right' },
        { es: 'agradecer', en: 'to thank, to appreciate' },
        { es: 'reservar', en: 'to book' }
      ],
      ex: [
        { q: 'Which connector adds a second reason?', opts: ['además', 'sin embargo', 'por eso', 'aunque'], a: 0 },
        { q: 'Which connector turns the argument?', opts: ['sin embargo', 'además', 'sobre todo', 'por eso'], a: 0 },
        { q: 'What does <em>aunque</em> mean?', opts: ['although', 'also', 'however', 'because'], a: 0 },
        { q: 'Complete: Creo que es buena idea, ___ es más barato.', opts: ['porque', 'pero', 'aunque', 'sin embargo'], a: 0 },
        { q: 'What does <em>en mi opinión</em> mean?', opts: ['in my opinion', 'in my house', 'for my part', 'to my mind'], a: 0 },
        { q: 'Complete: ___ es que no tengo tiempo. (it is just that)', opts: ['Es que', 'Porque', 'Aunque', 'Además'], a: 0 },
        { q: 'How do you start a complaint politely?', opts: ['Quería hacer una reclamación.', 'Esto es un robo.', 'Quiero hablar con el jefe.', 'No me gusta nada.'], a: 0 },
        { q: 'What does <em>el encargado</em> mean?', opts: ['the manager', 'the waiter', 'the customer', 'the owner'], a: 0 },
        { q: 'Complete: ¿Me lo puede ___, por favor? (correct)', opts: ['corregir', 'corrige', 'corrijo', 'corregido'], a: 0 },
        { q: 'Which is the strongest apology?', opts: ['Lo siento mucho.', 'Perdón.', 'Lo siento.', 'Disculpa.'], a: 0 },
        { q: 'What does <em>no fue mi intención</em> mean?', opts: ['it was not my intention', 'it was not my fault', 'I did not do it', 'it was not me'], a: 0 },
        { q: 'How do you accept an apology?', opts: ['No pasa nada.', 'Lo siento.', 'Te pido disculpas.', 'No volverá a pasar.'], a: 0 },
        { q: 'Type: <em>I think there is a mistake in the bill</em>:', a: ['creo que hay un error en la cuenta'] },
        { q: 'Which connector means <em>above all</em>?', opts: ['sobre todo', 'sin embargo', 'además', 'aunque'], a: 0 },
        { q: 'Complete: Reservé una habitación ___ vistas.', opts: ['con', 'de', 'en', 'a'], a: 0 },
        { q: 'Which sentence gives an opinion with a reason?', opts: ['Creo que es mejor porque es más barato.', 'Me gusta.', 'Es mejor.', 'Es más barato.'], a: 0 },
        { q: 'Type: <em>I am very sorry</em>:', a: ['lo siento mucho'] },
        { q: 'Which is a promise that it will not happen again?', opts: ['No volverá a pasar.', 'No pasa nada.', 'Lo siento.', 'Perdón.'], a: 0 },
        { q: 'Complete: ___ puedo hablar con el encargado. (could I)', opts: ['¿Podría', '¿Puedo', '¿Podré', '¿Podía'], a: 0 },
        { q: 'Type: <em>Could you change it for me, please?</em>:', a: ['¿me lo puede cambiar, por favor?', 'me lo puede cambiar por favor'] }
      ],
      speak: 'Have the complaint above out loud, both parts. Then give three opinions out loud, each with a reason and a connector, and then apologise for three small things, using the right weight for each: a bump, being late, and forgetting something important.'
    }
  ]
};
