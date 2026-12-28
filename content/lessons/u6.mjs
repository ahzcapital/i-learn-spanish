export default {
  n: 6,
  name: 'The city and what comes next',
  es: 'La ciudad y el futuro',
  color: 'teal',
  tint: 'rgba(29,107,114,.13)',
  blurb: 'Getting around, getting a ticket, making plans and talking about what you have already done. The last four lessons take you out of the classroom and onto the street.',
  lessons: [
    /* ---------------------------------------------------------------- 23 */
    {
      slug: '23',
      title: 'The city and directions',
      es: 'La ciudad y las direcciones',
      mins: 25,
      can: [
        'Name the places you need in a town',
        'Ask where something is, and ask how to get there',
        'Understand and give simple directions',
        'Use the informal imperative: sigue, gira, cruza'
      ],
      video: { id: 'NI963NCIZJM', title: 'Give Perfect Directions in Spanish!', channel: 'The Language Tutor - Spanish', len: '4 min' },
      sections: [
        {
          h: 'The places',
          table: {
            head: ['Spanish', 'English', 'Spanish', 'English'],
            rows: [
              ['la plaza', 'the square', 'el ayuntamiento', 'the town hall'],
              ['la calle', 'the street', 'la iglesia', 'the church'],
              ['la esquina', 'the corner', 'el museo', 'the museum'],
              ['el semáforo', 'the traffic light', 'el mercado', 'the market'],
              ['la estación', 'the station', 'el supermercado', 'the supermarket'],
              ['la parada', 'the stop (bus)', 'la farmacia', 'the pharmacy'],
              ['el banco', 'the bank', 'el hospital', 'the hospital'],
              ['la oficina de correos', 'the post office', 'el centro', 'the centre']
            ]
          }
        },
        {
          h: 'Asking where',
          table: {
            head: ['Spanish', 'English', 'When to use it'],
            rows: [
              ['¿Dónde está el banco?', 'Where is the bank?', 'the thing is known'],
              ['¿Hay un banco cerca?', 'Is there a bank near here?', 'asking whether one exists'],
              ['¿Cómo llego a la estación?', 'How do I get to the station?', 'asking for a route'],
              ['¿Está lejos?', 'Is it far?', 'always worth asking'],
              ['¿Puede repetir, por favor?', 'Can you repeat that, please?', 'when it was too fast']
            ]
          },
          note: { kind: 'tip', title: 'The first sentence you need', body: '<em>Perdón, ¿dónde está…?</em> with a place name is enough to start. Add <em>disculpe</em> if you want to be formal, and <em>muchas gracias</em> when they finish, even if you did not understand a word.' }
        },
        {
          h: 'The directions you will hear',
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['todo recto', 'straight on'],
              ['sigue recto / siga recto', 'carry straight on (informal / formal)'],
              ['gira a la derecha', 'turn right'],
              ['gira a la izquierda', 'turn left'],
              ['cruza la calle', 'cross the street'],
              ['la primera calle a la derecha', 'the first street on the right'],
              ['está en la esquina', 'it is on the corner'],
              ['al final de la calle', 'at the end of the street'],
              ['enfrente del banco', 'opposite the bank'],
              ['al lado de la plaza', 'next to the square'],
              ['está a cinco minutos andando', 'it is five minutes on foot']
            ]
          },
          note: { kind: 'warn', title: 'The imperative is the tú form minus the s', body: '<em>Seguir → sigue</em>, <em>girar → gira</em>, <em>cruzar → cruza</em>, <em>tomar → toma</em>. For a stranger you would use the usted form: <em>siga</em>, <em>gire</em>, <em>crucen</em>. Learn the tú forms first; they are what people will say to you.' }
        },
        {
          h: 'Asking a favour, and being told no',
          p: ['Asking a stranger for help is its own small script. The polite version uses <em>poder</em>, and the refusal is just as formulaic.'],
          table: {
            head: ['Spanish', 'English', 'Register'],
            rows: [
              ['¿Me puede ayudar?', 'Can you help me?', 'formal, to a stranger'],
              ['¿Me ayudas?', 'Can you help me?', 'informal'],
              ['¿Me dice dónde está…?', 'Can you tell me where … is?', 'formal'],
              ['Claro, cómo no.', 'Of course.', 'yes'],
              ['Por supuesto.', 'Of course.', 'yes, slightly formal'],
              ['Lo siento, no puedo.', 'Sorry, I cannot.', 'no'],
              ['Lo siento, no sé.', 'Sorry, I do not know.', 'no, and honest'],
              ['No hay problema.', 'No problem.', 'after a yes']
            ]
          },
          examples: [
            ['Perdón, ¿me puede ayudar? Busco la estación.', 'Excuse me, can you help me? I am looking for the station.'],
            ['¿Me dice dónde está el baño? — Claro, al fondo a la derecha.', 'Can you tell me where the toilet is? — Of course, at the back on the right.'],
            ['¿Me ayudas con la maleta? — Lo siento, no puedo.', 'Can you help me with the suitcase? — Sorry, I cannot.']
          ],
          note: { kind: 'warn', title: 'poder is also permission', body: '<em>¿Puedo pasar?</em> asks permission, <em>¿Me puedes ayudar?</em> asks a favour, and <em>¿Puedes abrir la ventana?</em> is a request. The same verb, three jobs, and the pronoun tells you which one: <em>me</em> means the help is for you.' }
        },
        {
          h: 'Getting to the museum',
          dialogue: [
            { who: 'Tú', es: 'Perdón, ¿cómo llego al museo?', en: 'Excuse me, how do I get to the museum?' },
            { who: 'Él', es: 'Sigue todo recto hasta la plaza.', en: 'Carry straight on to the square.' },
            { who: 'Tú', es: '¿Todo recto?', en: 'Straight on?' },
            { who: 'Él', es: 'Sí. En la plaza gira a la izquierda y cruza la calle.', en: 'Yes. At the square turn left and cross the street.' },
            { who: 'Tú', es: '¿Y después?', en: 'And then?' },
            { who: 'Él', es: 'El museo está al final de la calle, enfrente de la iglesia.', en: 'The museum is at the end of the street, opposite the church.' },
            { who: 'Tú', es: '¿Está lejos?', en: 'Is it far?' },
            { who: 'Él', es: 'No, diez minutos andando.', en: 'No, ten minutes on foot.' }
          ]
        }
      ],
      key: [
        '¿Dónde está…? for a known place; ¿hay un… cerca? to ask whether one exists.',
        '¿Cómo llego a…? asks for the route.',
        'todo recto, gira a la derecha, cruza la calle, la primera calle a la izquierda.',
        'The tú imperative: sigue, gira, cruza, toma.',
        'en la esquina, al final de la calle, enfrente de, al lado de.'
      ],
      vocab: [
        { es: 'la ciudad', en: 'the city', say: 'lah syoo-DAHD' },
        { es: 'la plaza', en: 'the square', say: 'lah PLAH-sah' },
        { es: 'la calle', en: 'the street', say: 'lah KAH-yeh' },
        { es: 'la esquina', en: 'the corner', say: 'lah es-KEE-nah' },
        { es: 'el semáforo', en: 'the traffic light', say: 'el seh-MAH-foh-roh' },
        { es: 'la parada', en: 'the stop', say: 'lah pah-RAH-dah' },
        { es: 'la estación', en: 'the station', say: 'lah es-tah-SYOHN' },
        { es: 'la iglesia', en: 'the church', say: 'lah ee-GLEH-syah' },
        { es: 'el museo', en: 'the museum', say: 'el moo-SEH-oh' },
        { es: 'el mercado', en: 'the market', say: 'el mehr-KAH-doh' },
        { es: 'la oficina de correos', en: 'the post office', say: 'lah oh-fee-SEE-nah deh koh-RREH-ohs' },
        { es: 'el ayuntamiento', en: 'the town hall', say: 'el ah-yoon-tah-MYEN-toh' },
        { es: '¿Dónde está?', en: 'where is it?', say: 'DOHN-deh es-TAH' },
        { es: '¿Cómo llego a…?', en: 'how do I get to…?', say: 'KOH-moh YEH-goh ah' },
        { es: 'todo recto', en: 'straight on', say: 'TOH-doh RREHK-toh' },
        { es: 'seguir', en: 'to continue, to follow', say: 'seh-GEER' },
        { es: 'girar', en: 'to turn', say: 'hee-RAR' },
        { es: 'cruzar', en: 'to cross', say: 'kroo-SAR' },
        { es: 'a la derecha', en: 'on the right', say: 'ah lah deh-REH-chah' },
        { es: 'a la izquierda', en: 'on the left', say: 'ah lah ees-KYEHR-dah' },
        { es: 'cerca', en: 'near', say: 'SEHR-kah' },
        { es: 'lejos', en: 'far', say: 'LEH-hohs' },
        { es: 'andando', en: 'on foot', say: 'ahn-DAHN-doh' },
        { es: 'perdido, perdida', en: 'lost', say: 'per-DEE-doh' },
        { es: 'el mapa', en: 'the map', say: 'el MAH-pah' }
      ],
      ex: [
        { q: 'How do you ask where the station is?', opts: ['¿Dónde está la estación?', '¿Qué es la estación?', '¿Cuánto está la estación?', '¿Quién es la estación?'], a: 0, e: '¿Dónde está…?' },
        { q: '<strong>Todo recto</strong> means:', opts: ['turn around', 'straight on', 'turn right', 'stop here'], a: 1, e: 'Straight on.' },
        { q: 'How do you say <em>turn left</em>?', opts: ['gira a la derecha', 'gira a la izquierda', 'cruza la calle', 'sigue recto'], a: 1, e: 'Izquierda is left.' },
        { q: 'The tú imperative of <strong>cruzar</strong> is:', opts: ['cruza', 'cruzas', 'cruce', 'cruzar'], a: 0, e: 'Drop the -s from the tú form: cruza.' },
        { q: 'Type: <em>Is it far?</em>:', a: ['¿está lejos?', 'esta lejos'], e: '¿Está lejos?' },
        { q: 'Which asks whether a pharmacy exists nearby?', opts: ['¿Dónde está la farmacia?', '¿Hay una farmacia cerca?', '¿Cómo llego a la farmacia?', '¿Es la farmacia?'], a: 1, e: 'Hay + un/una asks about existence.' },
        { q: '<strong>Enfrente de la iglesia</strong> means:', opts: ['behind the church', 'opposite the church', 'next to the church', 'inside the church'], a: 1, e: 'Enfrente de = opposite.' }
      ],
      speak: 'Give directions out loud from your home to the nearest pharmacy: five sentences using todo recto, gira, cruza, la primera calle and está al lado de.'
    },

    /* ---------------------------------------------------------------- 24 */
    {
      slug: '24',
      title: 'Transport and travel',
      es: 'El transporte y los viajes',
      mins: 24,
      can: [
        'Say how you travel: en metro, en tren, a pie',
        'Buy a ticket and ask for the time and platform',
        'Handle the airport and the hotel desk at A1 level',
        'Understand the announcements you will actually hear'
      ],
      video: { id: 'IDrhUh-mq7E', title: 'Traveling Vocabulary — Spanish For Beginners', channel: 'AIB', len: '12 min' },
      sections: [
        {
          h: 'How you get there',
          table: {
            head: ['Spanish', 'English', 'Note'],
            rows: [
              ['en metro', 'by metro', 'en for transport'],
              ['en autobús', 'by bus', ''],
              ['en tren', 'by train', ''],
              ['en coche', 'by car', ''],
              ['en taxi', 'by taxi', ''],
              ['en bici', 'by bike', ''],
              ['a pie', 'on foot', 'a, not en'],
              ['a caballo', 'on horseback', 'a, not en']
            ]
          },
          examples: [
            ['Voy al trabajo en metro.', 'I go to work by metro.'],
            ['Vamos al centro a pie.', 'We go to the centre on foot.'],
            ['¿Vas en tren o en coche?', 'Are you going by train or by car?']
          ],
          note: { kind: 'warn', title: 'en for vehicles, a for walking', body: 'Every vehicle takes <em>en</em>: en coche, en tren, en avión. Walking and riding an animal take <em>a</em>: a pie, a caballo. Never <em>en pie</em> for walking.' }
        },
        {
          h: 'At the station and the airport',
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['un billete de ida', 'a one-way ticket'],
              ['un billete de ida y vuelta', 'a return ticket'],
              ['¿A qué hora sale el tren?', 'What time does the train leave?'],
              ['¿De qué andén sale?', 'Which platform does it leave from?'],
              ['¿Cuánto cuesta el billete?', 'How much is the ticket?'],
              ['el vuelo', 'the flight'],
              ['la puerta de embarque', 'the boarding gate'],
              ['el equipaje', 'the luggage'],
              ['el pasaporte', 'the passport'],
              ['la maleta', 'the suitcase'],
              ['el retraso', 'the delay'],
              ['¿Está retrasado?', 'Is it delayed?']
            ]
          }
        },
        {
          h: 'At the hotel',
          examples: [
            ['Tengo una reserva a nombre de Haddad.', 'I have a reservation under the name Haddad.'],
            ['¿A qué hora es el desayuno?', 'What time is breakfast?'],
            ['¿Hay wifi?', 'Is there wifi?'],
            ['La habitación está en el tercer piso.', 'The room is on the third floor.'],
            ['¿Puedo dejar la maleta aquí?', 'Can I leave the suitcase here?']
          ]
        },
        {
          h: 'On the phone',
          p: ['Phone Spanish is short and formulaic, and it is the one place where you cannot point at anything. Four exchanges cover booking a table, calling a hotel and leaving a message.'],
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['¿Diga? / ¿Sí?', 'Hello? (answering)'],
              ['Hola, buenos días. Llamo para reservar una mesa.', 'Hello, good morning. I am calling to book a table.'],
              ['¿De parte de quién?', 'Who is calling?'],
              ['Un momento, por favor.', 'One moment, please.'],
              ['¿Puedo hablar con Ana?', 'Can I speak to Ana?'],
              ['No está en este momento.', 'She is not here at the moment.'],
              ['¿Quiere dejar un mensaje?', 'Would you like to leave a message?'],
              ['Sí, que me llame, por favor.', 'Yes, ask her to call me, please.'],
              ['Se ha cortado.', 'The line dropped.']
            ]
          },
          examples: [
            ['¿Diga? — Hola, llamo del hotel. ¿Puedo hablar con el señor Haddad?', 'Hello? — Hello, I am calling from the hotel. Can I speak to Mr Haddad?'],
            ['Un momento, por favor. — Gracias.', 'One moment, please. — Thank you.'],
            ['Lo siento, no está. ¿Quiere dejar un mensaje?', 'Sorry, he is not here. Would you like to leave a message?']
          ],
          note: { kind: 'tip', title: 'llamar and llamar por teléfono', body: '<em>Llamar</em> alone means to call on the phone in everyday use: <em>te llamo luego</em> is "I will call you later". <em>Llamar a la puerta</em> is to knock at the door, which is the one place the verb means something else.' }
        },
        {
          h: 'Buying a ticket',
          dialogue: [
            { who: 'Tú', es: 'Buenos días, un billete de ida y vuelta a Sevilla, por favor.', en: 'Good morning, a return ticket to Seville, please.' },
            { who: 'Taquilla', es: '¿Para cuándo?', en: 'For when?' },
            { who: 'Tú', es: 'Para mañana por la mañana.', en: 'For tomorrow morning.' },
            { who: 'Taquilla', es: 'Son cuarenta y dos euros. Sale a las ocho y cuarto del andén tres.', en: 'That is forty-two euros. It leaves at quarter past eight from platform three.' },
            { who: 'Tú', es: '¿Llega a las once?', en: 'Does it arrive at eleven?' },
            { who: 'Taquilla', es: 'Sí, a las once menos diez.', en: 'Yes, at ten to eleven.' },
            { who: 'Tú', es: 'Perfecto, gracias.', en: 'Perfect, thank you.' }
          ]
        }
      ],
      key: [
        'en + transport: en metro, en tren, en coche; a pie for walking.',
        'billete de ida / de ida y vuelta.',
        '¿A qué hora sale? and ¿de qué andén sale?',
        'el vuelo, la puerta de embarque, el equipaje, la maleta.',
        'Tengo una reserva a nombre de… at a hotel desk.'
      ],
      vocab: [
        { es: 'el transporte', en: 'transport', say: 'el trahns-POR-teh' },
        { es: 'el metro', en: 'the metro', say: 'el MEH-troh' },
        { es: 'el autobús', en: 'the bus', say: 'el ow-toh-BOOS' },
        { es: 'el tren', en: 'the train', say: 'el trehn' },
        { es: 'el coche', en: 'the car (Latin America: el carro, el auto)', say: 'el KOH-cheh' },
        { es: 'el avión', en: 'the plane', say: 'el ah-BYOHN' },
        { es: 'a pie', en: 'on foot', say: 'ah pyeh' },
        { es: 'el billete', en: 'the ticket (Latin America: el boleto)', say: 'el bee-YEH-teh' },
        { es: 'de ida', en: 'one-way', say: 'deh EE-dah' },
        { es: 'de ida y vuelta', en: 'return', say: 'deh EE-dah ee BWEHL-tah' },
        { es: 'el andén', en: 'the platform', say: 'el ahn-DEN' },
        { es: 'la taquilla', en: 'the ticket office', say: 'lah tah-KEE-yah' },
        { es: 'el vuelo', en: 'the flight', say: 'el BWEH-loh' },
        { es: 'la puerta de embarque', en: 'the boarding gate', say: 'lah PWEHR-tah deh em-BAR-keh' },
        { es: 'el equipaje', en: 'the luggage', say: 'el eh-kee-PAH-heh' },
        { es: 'la maleta', en: 'the suitcase', say: 'lah mah-LEH-tah' },
        { es: 'el pasaporte', en: 'the passport', say: 'el pah-sah-POR-teh' },
        { es: 'el retraso', en: 'the delay', say: 'el reh-TRAH-soh' },
        { es: 'la reserva', en: 'the reservation', say: 'lah reh-SEHR-bah' },
        { es: 'la habitación', en: 'the room', say: 'lah ah-bee-tah-SYOHN' },
        { es: 'el piso', en: 'the floor of a building (Latin America also uses piso for an apartment)', say: 'el PEE-soh' },
        { es: 'la llave', en: 'the key', say: 'lah YAH-veh' },
        { es: 'el viaje', en: 'the trip', say: 'el BYAH-heh' },
        { es: 'viajar', en: 'to travel', say: 'byah-HAR' },
        { es: 'la llegada', en: 'the arrival', say: 'lah yeh-GAH-dah' },
        { es: 'la salida', en: 'the departure', say: 'lah sah-LEE-dah' }
      ],
      ex: [
        { q: 'How do you say <em>I go to work by metro</em>?', opts: ['Voy al trabajo en metro.', 'Voy al trabajo a metro.', 'Voy al trabajo por metro.', 'Voy al trabajo con metro.'], a: 0, e: 'En + transport.' },
        { q: 'How do you say <em>on foot</em>?', opts: ['en pie', 'a pie', 'por pie', 'con pie'], a: 1, e: 'A pie.' },
        { q: 'A return ticket is:', opts: ['un billete de ida', 'un billete de ida y vuelta', 'un billete de vuelta solo', 'un billete doble'], a: 1, e: 'Ida y vuelta.' },
        { q: 'How do you ask which platform?', opts: ['¿De qué andén sale?', '¿Cuánto cuesta?', '¿A qué hora llega?', '¿Dónde está el tren?'], a: 0, e: '¿De qué andén sale?' },
        { q: 'Type: <em>Two tickets to Seville, please</em>:', a: ['dos billetes a sevilla, por favor', 'dos billetes a sevilla por favor'], e: 'Dos billetes a Sevilla, por favor.' },
        { q: '<strong>El vuelo está retrasado</strong> means:', opts: ['the flight is cancelled', 'the flight is delayed', 'the flight is boarding', 'the flight is full'], a: 1, e: 'Retrasado = delayed.' },
        { q: 'Which is the boarding gate?', opts: ['la puerta de embarque', 'la taquilla', 'el andén', 'la salida'], a: 0, e: 'La puerta de embarque.' }
      ],
      speak: 'Plan a trip out loud: where you are going, how you are travelling, when it leaves, what time it arrives, and one question you will ask at the hotel desk.'
    },

    /* ---------------------------------------------------------------- 25 */
    {
      slug: '25',
      title: 'Plans: ir a + infinitive',
      es: 'El futuro próximo',
      mins: 23,
      can: [
        'Say what you are going to do, using ir a + infinitive',
        'Use the time markers for the near future',
        'Make plans and invite someone',
        'Choose between the present and the near future'
      ],
      video: { id: '7UTtV6NPmzc', title: 'Using "ir + a + infinitive" to talk about the near future', channel: 'Teacher Catalina', len: '11 min' },
      sections: [
        {
          h: 'The easiest future in any language',
          p: ['There is a full future tense in Spanish, and you will meet it later. At A1 you do not need it. <strong>Ir a + infinitive</strong> covers everything you are going to do, and it is built from a verb you already know.'],
          table: {
            head: ['Person', 'ir', 'Example', 'English'],
            rows: [
              ['yo', 'voy a', 'Voy a estudiar.', 'I am going to study.'],
              ['tú', 'vas a', 'Vas a venir.', 'You are going to come.'],
              ['él / ella / usted', 'va a', 'Va a llover.', 'It is going to rain.'],
              ['nosotros', 'vamos a', 'Vamos a cenar.', 'We are going to have dinner.'],
              ['vosotros', 'vais a', 'Vais a ver.', 'You are going to see.'],
              ['ellos / ustedes', 'van a', 'Van a viajar.', 'They are going to travel.']
            ]
          }
        },
        {
          h: 'Time markers that go with it',
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['ahora', 'now'],
              ['esta tarde', 'this afternoon'],
              ['esta noche', 'tonight'],
              ['mañana', 'tomorrow'],
              ['pasado mañana', 'the day after tomorrow'],
              ['este fin de semana', 'this weekend'],
              ['la semana que viene', 'next week'],
              ['el mes que viene', 'next month'],
              ['el año que viene', 'next year'],
              ['más tarde', 'later']
            ]
          },
          examples: [
            ['Esta tarde voy a trabajar.', 'This afternoon I am going to work.'],
            ['Mañana vamos a ver a mis padres.', 'Tomorrow we are going to see my parents.'],
            ['El fin de semana voy a descansar.', 'At the weekend I am going to rest.'],
            ['La semana que viene empiezo un curso.', 'Next week I am starting a course.']
          ]
        },
        {
          h: 'Present or near future',
          p: ['Both are used for plans. The present is more common for things already arranged; <em>ir a</em> is more common for intentions, and for anything with a prediction in it.'],
          table: {
            head: ['Sentence', 'Reading'],
            rows: [
              ['Mañana trabajo.', 'Tomorrow I work. (it is on my schedule)'],
              ['Mañana voy a trabajar.', 'Tomorrow I am going to work. (my intention)'],
              ['Va a llover.', 'It is going to rain. (prediction: only ir a works)'],
              ['Ceno con Ana el viernes.', 'I am having dinner with Ana on Friday. (arranged)']
            ]
          },
          note: { kind: 'tip', title: 'Predictions need ir a', body: 'You cannot use the present for a prediction. <em>Va a llover</em>, <em>vas a aprobar</em>, <em>vamos a llegar tarde</em>. If you are guessing at the future, use ir a.' }
        },
        {
          h: 'Inviting someone',
          dialogue: [
            { who: 'Ana', es: '¿Qué vas a hacer este fin de semana?', en: 'What are you going to do this weekend?' },
            { who: 'Luis', es: 'No sé. Creo que voy a quedarme en casa.', en: 'I do not know. I think I am going to stay at home.' },
            { who: 'Ana', es: '¿Quieres venir a una exposición? Vamos a ir el sábado.', en: 'Do you want to come to an exhibition? We are going on Saturday.' },
            { who: 'Luis', es: 'Buena idea. ¿A qué hora vais a ir?', en: 'Good idea. What time are you going to go?' },
            { who: 'Ana', es: 'A las cinco. Después vamos a cenar en el centro.', en: 'At five. Afterwards we are going to have dinner in the centre.' },
            { who: 'Luis', es: 'Perfecto. Voy a apuntarlo.', en: 'Perfect. I am going to note it down.' }
          ]
        }
      ],
      key: [
        'ir a + infinitive: voy a, vas a, va a, vamos a, vais a, van a.',
        'The second verb stays in the infinitive.',
        'Time markers: esta tarde, mañana, este fin de semana, la semana que viene.',
        'The present is for arranged plans; ir a for intentions and predictions.',
        '¿Qué vas a hacer? is the standard question about plans.'
      ],
      vocab: [
        { es: 'ir a + infinitivo', en: 'to be going to', say: 'eer ah' },
        { es: 'voy a', en: 'I am going to', say: 'boy ah' },
        { es: 'vas a', en: 'you are going to', say: 'bahs ah' },
        { es: 'va a', en: 'he / she is going to', say: 'bah ah' },
        { es: 'vamos a', en: 'we are going to', say: 'BAH-mohs ah' },
        { es: 'van a', en: 'they are going to', say: 'bahn ah' },
        { es: 'esta tarde', en: 'this afternoon', say: 'ES-tah TAR-deh' },
        { es: 'esta noche', en: 'tonight', say: 'ES-tah NOH-cheh' },
        { es: 'mañana', en: 'tomorrow', say: 'mah-NYAH-nah' },
        { es: 'pasado mañana', en: 'the day after tomorrow', say: 'pah-SAH-doh mah-NYAH-nah' },
        { es: 'este fin de semana', en: 'this weekend', say: 'ES-teh feen deh seh-MAH-nah' },
        { es: 'la semana que viene', en: 'next week', say: 'lah seh-MAH-nah keh BYEH-neh' },
        { es: 'el año que viene', en: 'next year', say: 'el AH-nyoh keh BYEH-neh' },
        { es: 'más tarde', en: 'later', say: 'mahs TAR-deh' },
        { es: 'hacer', en: 'to do', say: 'ah-SEHR' },
        { es: 'descansar', en: 'to rest', say: 'des-kahn-SAR' },
        { es: 'quedarse', en: 'to stay', say: 'keh-DAR-seh' },
        { es: 'la exposición', en: 'the exhibition', say: 'lah eks-poh-see-SYOHN' },
        { es: 'la idea', en: 'the idea', say: 'lah ee-DEH-ah' },
        { es: 'apuntar', en: 'to note down', say: 'ah-poon-TAR' },
        { es: 'creo que', en: 'I think that', say: 'KREH-oh keh' },
        { es: 'no sé', en: 'I do not know', say: 'noh seh' },
        { es: 'empezar', en: 'to start', say: 'em-peh-SAR' },
        { es: 'el curso', en: 'the course', say: 'el KOOR-soh' }
      ],
      ex: [
        { q: 'Complete: Mañana ___ a estudiar.', opts: ['voy', 'vas', 'va', 'vamos'], a: 0, e: 'Yo: voy a estudiar.' },
        { q: 'Complete: Ellos ___ a viajar en agosto.', opts: ['van', 'va', 'vamos', 'vais'], a: 0, e: 'Ellos van a.' },
        { q: 'Which is a prediction?', opts: ['Mañana trabajo.', 'Va a llover.', 'Ceno con Ana el viernes.', 'Trabajo a las nueve.'], a: 1, e: 'Predictions need ir a.' },
        { q: 'How do you ask <em>what are you going to do this weekend?</em>', opts: ['¿Qué haces este fin de semana?', '¿Qué vas a hacer este fin de semana?', '¿Qué hiciste este fin de semana?', '¿Qué es este fin de semana?'], a: 1, e: '¿Qué vas a hacer…?' },
        { q: 'Type: <em>We are going to have dinner in the centre</em>:', a: ['vamos a cenar en el centro'], e: 'Vamos a cenar en el centro.' },
        { q: '<strong>La semana que viene</strong> means:', opts: ['last week', 'next week', 'this week', 'every week'], a: 1, e: 'Next week.' },
        { q: 'Which sentence is wrong?', opts: ['Voy a ir.', 'Vas a comer.', 'Vamos a vamos.', 'Van a salir.'], a: 2, e: 'The second verb stays in the infinitive: vamos a ir.' }
      ],
      speak: 'Say five things you are going to do this week with times and days, then invite someone to one of them out loud: <em>¿quieres venir?</em>'
    },

    /* ---------------------------------------------------------------- 26 */
    {
      slug: '26',
      title: 'What you have done: the recent past',
      es: 'El pretérito perfecto',
      mins: 26,
      can: [
        'Form the present perfect: he, has, ha, hemos, habéis, han + participle',
        'Make regular participles with -ado and -ido',
        'Use the common irregular participles: hecho, dicho, visto, ido',
        'Say what you have done today, this week, ever and never'
      ],
      video: { id: '-uHwV5Lu310', title: 'Present Perfect Indicative Tense in Spanish', channel: 'The Language Tutor - Spanish', len: '18 min' },
      sections: [
        {
          h: 'Two parts, like English',
          p: ['The present perfect is built the same way as English "I have eaten": a form of <strong>haber</strong> plus a past participle. The participle never changes for the person.'],
          table: {
            head: ['Person', 'haber', 'Example', 'English'],
            rows: [
              ['yo', 'he', 'he comido', 'I have eaten'],
              ['tú', 'has', 'has comido', 'you have eaten'],
              ['él / ella / usted', 'ha', 'ha comido', 'he / she has eaten'],
              ['nosotros', 'hemos', 'hemos comido', 'we have eaten'],
              ['vosotros', 'habéis', 'habéis comido', 'you all have eaten'],
              ['ellos / ustedes', 'han', 'han comido', 'they have eaten']
            ]
          },
          note: { kind: 'tip', title: 'haber is never "to have" on its own', body: 'You have already met <em>tener</em> for possession: <em>tengo un coche</em>. <strong>Haber</strong> only exists to build tenses. <em>He un coche</em> means nothing.' }
        },
        {
          h: 'Building the participle',
          table: {
            head: ['Verb type', 'Rule', 'Example'],
            rows: [
              ['-ar verbs', '-ar → -ado', 'hablar → hablado'],
              ['-er verbs', '-er → -ido', 'comer → comido'],
              ['-ir verbs', '-ir → -ido', 'vivir → vivido'],
              ['-er / -ir with a vowel before', 'add an accent: -ído', 'leer → leído, oír → oído']
            ]
          },
          examples: [
            ['He hablado con Ana.', 'I have spoken to Ana.'],
            ['Hemos comido en casa.', 'We have eaten at home.'],
            ['¿Has vivido en Madrid?', 'Have you lived in Madrid?'],
            ['He leído el libro.', 'I have read the book.']
          ]
        },
        {
          h: 'The irregular participles worth knowing',
          table: {
            head: ['Verb', 'Participle', 'Example'],
            rows: [
              ['hacer', 'hecho', '¿Qué has hecho hoy?'],
              ['decir', 'dicho', 'Ya te lo he dicho.'],
              ['ver', 'visto', 'No he visto la película.'],
              ['ir', 'ido', '¿Has ido a Sevilla?'],
              ['poner', 'puesto', 'He puesto la mesa.'],
              ['abrir', 'abierto', 'Está abierto. / He abierto la tienda.'],
              ['escribir', 'escrito', 'He escrito un correo.'],
              ['volver', 'vuelto', 'No ha vuelto todavía.']
            ]
          }
        },
        {
          h: 'When to use it',
          p: ['The present perfect connects a finished action to <strong>now</strong>: today, this morning, this week, this year, ever, never, already, not yet. With those markers, Spanish uses the perfect; with a finished past time (yesterday, last year), it uses the simple past, which is the next level.'],
          table: {
            head: ['Marker', 'Spanish', 'Example'],
            rows: [
              ['today', 'hoy', 'Hoy he trabajado mucho.'],
              ['this morning', 'esta mañana', 'Esta mañana he ido al médico.'],
              ['this week', 'esta semana', 'Esta semana he estudiado poco.'],
              ['already', 'ya', 'Ya he comido.'],
              ['not yet', 'todavía no', 'Todavía no he terminado.'],
              ['ever', 'alguna vez', '¿Has estado en España alguna vez?'],
              ['never', 'nunca', 'No he estado nunca en España.']
            ]
          },
          note: { kind: 'warn', title: 'Latin America prefers the simple past', body: 'In much of Latin America, <em>hoy comí</em> is more common than <em>hoy he comido</em>. Both are understood everywhere. In Spain the perfect is the everyday form for today; use it and you will sound natural there.' }
        },
        {
          h: 'Remembering and forgetting',
          p: ['Two phrases that go naturally with the perfect: what you have forgotten, and what you remember. Both are built on a reflexive verb, so the pronoun changes with the person.'],
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['Me he olvidado.', 'I have forgotten.'],
              ['Me he olvidado de las llaves.', 'I have forgotten the keys.'],
              ['Me acuerdo.', 'I remember.'],
              ['No me acuerdo.', 'I do not remember.'],
              ['¿Te acuerdas de Ana?', 'Do you remember Ana?'],
              ['No me acuerdo de su nombre.', 'I do not remember his name.']
            ]
          },
          note: { kind: 'warn', title: 'acordarse takes de', body: '<em>Me acuerdo <strong>de</strong> Ana</em>, never <em>me acuerdo Ana</em>. And <em>olvidarse</em> takes <em>de</em> too: <em>me he olvidado de las llaves</em>. Both verbs need the pronoun: <em>me acuerdo</em>, <em>te acuerdas</em>, <em>se acuerda</em>.' }
        },
        {
          h: 'What have you done today?',
          dialogue: [
            { who: 'Ana', es: '¿Qué has hecho hoy?', en: 'What have you done today?' },
            { who: 'Luis', es: 'Me he levantado tarde, he desayunado y he ido al trabajo.', en: 'I got up late, had breakfast and went to work.' },
            { who: 'Ana', es: '¿Has terminado el informe?', en: 'Have you finished the report?' },
            { who: 'Luis', es: 'Todavía no. Lo he empezado, pero no lo he terminado.', en: 'Not yet. I have started it, but I have not finished it.' },
            { who: 'Ana', es: '¿Has estado alguna vez en Sevilla?', en: 'Have you ever been to Seville?' },
            { who: 'Luis', es: 'No, nunca. Pero he visto fotos y me gusta mucho.', en: 'No, never. But I have seen photos and I like it a lot.' }
          ]
        }
      ],
      key: [
        'he, has, ha, hemos, habéis, han + past participle.',
        'Regular participles: -ado for -ar, -ido for -er and -ir.',
        'Irregulars: hecho, dicho, visto, ido, puesto, abierto, escrito, vuelto.',
        'Use it with hoy, esta semana, ya, todavía no, alguna vez, nunca.',
        'The participle never changes for the person: hemos comido, not hemos comidos.'
      ],
      vocab: [
        { es: 'he', en: 'I have (+ participle)', say: 'eh' },
        { es: 'has', en: 'you have', say: 'ahs' },
        { es: 'ha', en: 'he / she has', say: 'ah' },
        { es: 'hemos', en: 'we have', say: 'EH-mohs' },
        { es: 'habéis', en: 'you all have (Spain)', say: 'ah-BAYS' },
        { es: 'han', en: 'they have', say: 'ahn' },
        { es: 'hablado', en: 'spoken', say: 'ah-BLAH-doh' },
        { es: 'comido', en: 'eaten', say: 'koh-MEE-doh' },
        { es: 'vivido', en: 'lived', say: 'bee-BEE-doh' },
        { es: 'hecho', en: 'done, made', say: 'EH-choh' },
        { es: 'dicho', en: 'said', say: 'DEE-choh' },
        { es: 'visto', en: 'seen', say: 'BEES-toh' },
        { es: 'ido', en: 'gone', say: 'EE-doh' },
        { es: 'escrito', en: 'written', say: 'es-KREE-toh' },
        { es: 'abierto', en: 'opened', say: 'ah-BYEHR-toh' },
        { es: 'vuelto', en: 'returned', say: 'BWEHL-toh' },
        { es: 'hoy', en: 'today', say: 'oy' },
        { es: 'esta mañana', en: 'this morning', say: 'ES-tah mah-NYAH-nah' },
        { es: 'esta semana', en: 'this week', say: 'ES-tah seh-MAH-nah' },
        { es: 'ya', en: 'already', say: 'yah' },
        { es: 'todavía no', en: 'not yet', say: 'toh-dah-BEE-ah noh' },
        { es: 'alguna vez', en: 'ever', say: 'ahl-GOO-nah behs' },
        { es: 'nunca', en: 'never', say: 'NOON-kah' },
        { es: 'el informe', en: 'the report', say: 'el een-FOR-meh' },
        { es: 'terminar', en: 'to finish', say: 'tehr-mee-NAR' },
        { es: 'empezar', en: 'to start', say: 'em-peh-SAR' },
        { es: 'la película', en: 'the film', say: 'lah peh-LEE-koo-lah' }
      ],
      ex: [
        { q: 'Complete: Hoy ___ trabajado mucho.', opts: ['he', 'has', 'ha', 'hemos'], a: 0, e: 'Yo: he trabajado.' },
        { q: 'What is the participle of <strong>comer</strong>?', opts: ['comado', 'comido', 'comiedo', 'comio'], a: 1, e: '-er → -ido: comido.' },
        { q: 'What is the participle of <strong>hacer</strong>?', opts: ['hacido', 'hecho', 'hacho', 'hacado'], a: 1, e: 'Irregular: hecho.' },
        { q: 'Complete: ¿___ estado en España alguna vez?', opts: ['Has', 'He', 'Ha', 'Han'], a: 0, e: 'Tú: has estado.' },
        { q: 'Type: <em>I have not finished yet</em>:', a: ['todavía no he terminado', 'todavia no he terminado'], e: 'Todavía no he terminado.' },
        { q: 'Which sentence is correct?', opts: ['Hemos comidos.', 'Hemos comido.', 'Hemos comidas.', 'Hemos comer.'], a: 1, e: 'The participle does not change: hemos comido.' },
        { q: '<strong>Ya he comido</strong> means:', opts: ['I have already eaten', 'I have not eaten yet', 'I am eating', 'I ate yesterday'], a: 0, e: 'Ya = already.' },
        { q: 'Which marker needs the present perfect?', opts: ['ayer', 'la semana pasada', 'esta semana', 'en 2019'], a: 2, e: 'Esta semana connects to now; the others are finished past time.' }
      ],
      speak: 'Say five things you have done today or this week, two things you have never done, and one thing you have not done yet. Then ask someone <em>¿has estado alguna vez en…?</em>'
    }
  ]
};
