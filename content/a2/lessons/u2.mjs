export default {
  n: 2,
  name: 'What things were like',
  es: 'El pretérito imperfecto',
  color: 'gold',
  tint: 'rgba(240,169,59,.16)',
  blurb: 'The other past: the one that describes, that says what used to happen, and that sets the scene before something happened. Then the lesson that matters most in A2, where the two pasts run together in one story.',
  lessons: [
    /* ---------------------------------------------------------------- a2-05 */
    {
      slug: 'a2-05',
      title: 'The other past: what things were like',
      es: 'El imperfecto: forma',
      mins: 24,
      can: [
        'Conjugate any regular verb in the imperfect, all six forms',
        'Use the three irregulars: ser, ir, ver',
        'Know why the imperfect has almost no irregularities',
        'Hear the difference between hablaba and hablé'
      ],
      video: { id: 'R1pibUf1uiY', title: 'How to form verbs in the IMPERFECT in Spanish (el imperfecto)', channel: 'MaestroKaplan', len: '4 min' },
      sections: [
        {
          h: 'Two pasts, two jobs',
          p: [
            'Unit 1 gave you the preterite: it happened, it finished, it is over. This unit gives you the other one. The imperfect does not say that anything finished. It says what things were like, what used to happen, what was going on.',
            '<em>Ayer trabajé hasta las diez</em> is a finished day. <em>Cuando trabajaba en El Cairo, me levantaba a las seis</em> is what life was like then, with no end in sight.'
          ],
          note: { kind: 'tip', title: 'The name is unhelpful', body: 'Ignore the word imperfect. It does not mean worse or broken. Think of it as the describing past, the one that paints the background, and keep the preterite as the one that lists events.' }
        },
        {
          h: 'The endings: two sets, and they never change',
          p: ['Almost every verb in Spanish is regular in the imperfect. Learn these two columns and you have the whole tense, with three exceptions that come next.'],
          table: {
            head: ['', '-ar: hablar', '-er / -ir: comer, vivir'],
            rows: [
              ['yo', 'hablaba', 'comía / vivía'],
              ['tú', 'hablabas', 'comías / vivías'],
              ['él / ella / usted', 'hablaba', 'comía / vivía'],
              ['nosotros', 'hablábamos', 'comíamos / vivíamos'],
              ['vosotros', 'hablabais', 'comíais / vivíais'],
              ['ellos / ustedes', 'hablaban', 'comían / vivían']
            ]
          },
          note: { kind: 'warn', title: 'The yo form and the él form are the same', body: 'Hablaba is I was speaking and he was speaking. Context, or a pronoun, decides: <em>yo hablaba</em>, <em>él hablaba</em>. The same is true of the other pasts: hablaba covers both, and even in the preterite only the accent separates <em>hablé</em> from <em>habló</em>. It is the reason Spanish speakers use pronouns far less than beginners expect.' }
        },
        {
          h: 'The three irregulars',
          p: ['Only three verbs break the pattern, and they are three of the most common words in the language.'],
          table: {
            head: ['', 'ser', 'ir', 'ver'],
            rows: [
              ['yo', 'era', 'iba', 'veía'],
              ['tú', 'eras', 'ibas', 'veías'],
              ['él / ella', 'era', 'iba', 'veía'],
              ['nosotros', 'éramos', 'íbamos', 'veíamos'],
              ['vosotros', 'erais', 'ibais', 'veíais'],
              ['ellos', 'eran', 'iban', 'veían']
            ]
          }
        },
        {
          h: 'Hearing the difference',
          examples: [
            ['Ayer hablé con Ana. (preterite: one conversation, finished)', 'Yesterday I spoke to Ana.'],
            ['Cuando era niño, hablaba con mi abuela todos los días. (imperfect: what used to happen)', 'When I was a child, I spoke to my grandmother every day.'],
            ['El lunes comí en casa. (one lunch)', 'On Monday I ate at home.'],
            ['Antes comía en casa casi siempre. (habit)', 'Before, I almost always ate at home.'],
            ['Viví en El Cairo dos años. (a finished period)', 'I lived in Cairo for two years.'],
            ['Cuando vivía en El Cairo, trabajaba en un banco. (background)', 'When I lived in Cairo, I worked in a bank.']
          ]
        },
        {
          h: 'What the imperfect never does',
          p: ['It does not say when something happened. If you put a finished moment in the sentence, the verb has to change. <em>Ayer comía en casa</em> sounds like an interrupted scene: it wants a <em>cuando llegaste</em> after it.'],
          note: { kind: 'tip', title: 'Say the marker out loud', body: 'Before you choose a past tense, find the marker. Ayer, anoche, el lunes, en 2019, hace dos años: preterite. Antes, siempre, todos los días, de niño, cuando era pequeño: imperfect. No marker at all: decide whether you are listing an event or painting a scene.' }
        }
      ],
      vocab: [
        { es: 'antes', en: 'before, in the past' },
        { es: 'siempre', en: 'always' },
        { es: 'casi siempre', en: 'almost always' },
        { es: 'todos los días', en: 'every day' },
        { es: 'de niño / de niña', en: 'as a child' },
        { es: 'cuando era pequeño', en: 'when I was little' },
        { es: 'entonces', en: 'then, in those days' },
        { es: 'la época', en: 'the time, the era' },
        { es: 'el barrio', en: 'the neighbourhood' },
        { es: 'el colegio', en: 'the school' },
        { es: 'jugar', en: 'to play' },
        { es: 'vivir', en: 'to live' },
        { es: 'trabajar', en: 'to work' },
        { es: 'estudiar', en: 'to study' },
        { es: 'hablar', en: 'to speak' },
        { es: 'comer', en: 'to eat' },
        { es: 'ver', en: 'to see, to watch' },
        { es: 'ir', en: 'to go' },
        { es: 'ser', en: 'to be' },
        { es: 'tener', en: 'to have' }
      ],
      ex: [
        { q: 'Complete: Cuando era niño, ___ en El Cairo. (vivir, yo)', opts: ['vivía', 'viví', 'vivo', 'viviré'], a: 0 },
        { q: 'Complete: Antes ___ al colegio andando. (ir, yo)', opts: ['iba', 'fui', 'voy', 'iré'], a: 0 },
        { q: 'Complete: Mi abuela ___ muy simpática. (ser)', opts: ['era', 'fue', 'es', 'será'], a: 0, e: 'Describing a person in the past takes the imperfect: era.' },
        { q: 'What is the yo form of <em>comer</em> in the imperfect?', opts: ['comía', 'comí', 'como', 'comeré'], a: 0 },
        { q: 'What is the nosotros form of <em>hablar</em> in the imperfect?', opts: ['hablábamos', 'hablamos', 'hablaremos', 'hablábais'], a: 0 },
        { q: 'Which ending belongs to <em>ellos</em> in -er verbs?', opts: ['-ían', '-ieron', '-an', '-aban'], a: 0 },
        { q: 'Complete: Antes ___ muchos amigos en el barrio. (tener, yo)', opts: ['tenía', 'tuve', 'tengo', 'tendré'], a: 0 },
        { q: 'Complete: Todos los días ___ la tele después de comer. (ver, nosotros)', opts: ['veíamos', 'vimos', 'vemos', 'veremos'], a: 0 },
        { q: 'Which verb is irregular in the imperfect?', opts: ['ir', 'hablar', 'comer', 'vivir'], a: 0 },
        { q: 'Complete: Ellos ___ jóvenes. (ser)', opts: ['eran', 'fueron', 'son', 'serán'], a: 0 },
        { q: 'Type: <em>When I was little, I played in the street</em>:', a: ['cuando era pequeño jugaba en la calle', 'cuando era pequeno jugaba en la calle', 'cuando era pequeña jugaba en la calle'] },
        { q: 'Which sentence describes a habit?', opts: ['Iba al cine todos los domingos.', 'Fui al cine el domingo.', 'Voy al cine los domingos.', 'Iré al cine el domingo.'], a: 0 },
        { q: 'Complete: ___ las cinco de la tarde. (ser, it was)', opts: ['Eran', 'Fueron', 'Son', 'Serán'], a: 0, e: 'Telling the time in the past uses the imperfect: eran las cinco.' },
        { q: 'Complete: Nosotros ___ en un piso pequeño. (vivir)', opts: ['vivíamos', 'vivimos', 'viviremos', 'vivieron'], a: 0 },
        { q: 'Which marker belongs with the imperfect?', opts: ['todos los días', 'ayer', 'anoche', 'el año pasado'], a: 0 },
        { q: 'Type: <em>Before I worked in a bank</em>:', a: ['antes trabajaba en un banco'] },
        { q: 'Complete: ¿Dónde ___ tú de niño? (vivir)', opts: ['vivías', 'viviste', 'vives', 'vivirás'], a: 0 },
        { q: 'Which pair is correct?', opts: ['yo hablaba / él hablaba', 'yo hablaba / él hablaban', 'yo hablabas / él hablaba', 'yo hablé / él hablaba'], a: 0 },
        { q: 'Complete: De niña, ella ___ el pelo largo. (tener)', opts: ['tenía', 'tuvo', 'tiene', 'tendrá'], a: 0 },
        { q: 'Type: <em>We used to eat at home</em>:', a: ['comíamos en casa', 'comiamos en casa'] }
      ],
      speak: 'Describe your childhood out loud in six sentences, all in the imperfect: where you lived, what the house was like, what you did every day, what you liked, who your friends were, and what your street was like. Do not use the preterite once.'
    },

    /* ---------------------------------------------------------------- a2-06 */
    {
      slug: 'a2-06',
      title: 'What the imperfect is for',
      es: 'Usos del imperfecto',
      mins: 24,
      can: [
        'Describe people, places and things as they were',
        'Say what used to happen, and how often',
        'Give age, time and weather in the past',
        'Recognise the imperfect in a story before the event arrives'
      ],
      video: { id: 'AmnTX30VliE', title: 'Mastering the Imperfect Tense in Spanish', channel: 'The Language Tutor - Spanish', len: '20 min' },
      sections: [
        {
          h: 'Five jobs, one tense',
          p: ['The imperfect does five things, and every one of them is about how things were rather than what happened.'],
          table: {
            head: ['Job', 'Example', 'English'],
            rows: [
              ['Describing people', 'Mi abuelo era alto y muy serio.', 'My grandfather was tall and very serious.'],
              ['Describing places', 'El pueblo era pequeño y tranquilo.', 'The village was small and quiet.'],
              ['Habits', 'Iba al colegio en autobús.', 'I used to go to school by bus.'],
              ['Age and time', 'Tenía diez años. Eran las ocho.', 'I was ten. It was eight o\'clock.'],
              ['Weather and scene', 'Hacía frío y llovía.', 'It was cold and it was raining.']
            ]
          }
        },
        {
          h: 'Age, time and weather are always imperfect',
          p: ['These three are not a choice. A past age, a past clock time and past weather are all background, so they take the imperfect, even inside a story told in the preterite.'],
          examples: [
            ['Cuando lo conocí, tenía veinticinco años.', 'When I met him, he was twenty-five.'],
            ['Eran las once cuando llegó.', 'It was eleven o\'clock when he arrived.'],
            ['Hacía mucho calor el día de la boda.', 'It was very hot on the wedding day.']
          ],
          note: { kind: 'tip', title: 'Background stays background', body: 'A story can be mostly preterite and still need the imperfect for the age, the time, the weather and the description. Mixing them is not a mistake; it is what telling a story in Spanish sounds like.' }
        },
        {
          h: 'Habits, and how to say used to',
          p: ['English has a special form, "used to". Spanish does not: the imperfect is the whole of it.'],
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['Todos los veranos íbamos a la playa.', 'Every summer we used to go to the beach.'],
              ['Mi madre cocinaba los domingos.', 'My mother used to cook on Sundays.'],
              ['Antes no había tantos coches.', 'There used not to be so many cars.'],
              ['Siempre desayunaba café con leche.', 'I always used to have coffee with milk.']
            ]
          }
        },
        {
          h: 'A scene, before anything happens',
          p: ['Read this and notice that nothing has happened yet. Every verb is setting the scene, and the story has not started.'],
          examples: [
            ['Era invierno y hacía frío. Mi hermana y yo vivíamos en un piso pequeño cerca del centro.', 'It was winter and it was cold. My sister and I lived in a small flat near the centre.'],
            ['Yo trabajaba en una oficina y ella estudiaba medicina. No teníamos mucho dinero, pero éramos felices.', 'I worked in an office and she was studying medicine. We did not have much money, but we were happy.'],
            ['Todas las noches cenábamos juntos y hablábamos de todo.', 'Every night we had dinner together and talked about everything.']
          ]
        },
        {
          h: 'The one that catches people',
          p: ['<em>Estaba</em> and <em>había</em> are everywhere in the imperfect, and both are easy to miss because English uses the same words for the finished and unfinished versions.'],
          table: {
            head: ['Imperfect', 'Preterite', 'Difference'],
            rows: [
              ['estaba en casa', 'estuve en casa', 'I was at home (background) / I was at home (for a finished period)'],
              ['había mucha gente', 'hubo mucha gente', 'there were a lot of people (scene) / there were a lot of people (an event)'],
              ['podía', 'pude', 'I was able to, in general / I managed to, that time'],
              ['sabía', 'supe', 'I knew / I found out']
            ]
          }
        }
      ],
      vocab: [
        { es: 'el pueblo', en: 'the village, the town' },
        { es: 'tranquilo, tranquila', en: 'quiet, calm' },
        { es: 'el verano', en: 'the summer' },
        { es: 'el invierno', en: 'the winter' },
        { es: 'la playa', en: 'the beach' },
        { es: 'el piso', en: 'the flat, the apartment' },
        { es: 'la oficina', en: 'the office' },
        { es: 'feliz', en: 'happy' },
        { es: 'el dinero', en: 'money' },
        { es: 'había', en: 'there was, there were' },
        { es: 'estaba', en: 'I was, he was (background)' },
        { es: 'podía', en: 'I could, I was able to' },
        { es: 'sabía', en: 'I knew' },
        { es: 'conocer', en: 'to know (a person, a place)' },
        { es: 'juntos, juntas', en: 'together' },
        { es: 'todas las noches', en: 'every night' },
        { es: 'los domingos', en: 'on Sundays' },
        { es: 'antes', en: 'before' },
        { es: 'siempre', en: 'always' },
        { es: 'casi nunca', en: 'hardly ever' }
      ],
      ex: [
        { q: 'Complete: Mi abuelo ___ alto y muy serio. (ser)', opts: ['era', 'fue', 'es', 'será'], a: 0 },
        { q: 'Complete: Cuando lo conocí, ___ veinticinco años. (tener)', opts: ['tenía', 'tuvo', 'tiene', 'tendrá'], a: 0, e: 'Age in the past is always the imperfect, even inside a story in the preterite.' },
        { q: 'Complete: ___ las once cuando llegó. (ser)', opts: ['Eran', 'Fueron', 'Son', 'Serán'], a: 0 },
        { q: 'Complete: ___ mucho calor el día de la boda. (hacer)', opts: ['Hacía', 'Hizo', 'Hace', 'Hará'], a: 0 },
        { q: 'Which means <em>we used to go</em>?', opts: ['íbamos', 'fuimos', 'vamos', 'iremos'], a: 0 },
        { q: 'Complete: Todos los veranos ___ a la playa. (ir, nosotros)', opts: ['íbamos', 'fuimos', 'vamos', 'iremos'], a: 0 },
        { q: 'Complete: Antes no ___ tantos coches. (haber)', opts: ['había', 'hubo', 'hay', 'habrá'], a: 0 },
        { q: 'Which is background, not an event?', opts: ['Hacía frío.', 'Llegó a las ocho.', 'Compró el billete.', 'Salió de casa.'], a: 0 },
        { q: 'Complete: Mi madre ___ los domingos. (cocinar)', opts: ['cocinaba', 'cocinó', 'cocina', 'cocinará'], a: 0 },
        { q: 'What does <em>podía</em> mean here: <em>cuando era joven, podía correr diez kilómetros</em>?', opts: ['I was able to, in general', 'I managed to, that once', 'I could not', 'I will be able to'], a: 0 },
        { q: 'Type: <em>It was cold and it was raining</em>:', a: ['hacía frío y llovía', 'hacia frio y llovia'] },
        { q: 'Complete: Nosotros ___ en un piso pequeño. (vivir)', opts: ['vivíamos', 'vivimos', 'viviremos', 'vivieron'], a: 0 },
        { q: 'Which sentence says what someone was like?', opts: ['Era muy simpática.', 'Fue muy simpática conmigo ayer.', 'Es muy simpática.', 'Será muy simpática.'], a: 0 },
        { q: 'Complete: Ella ___ medicina en aquella época. (estudiar)', opts: ['estudiaba', 'estudió', 'estudia', 'estudiará'], a: 0 },
        { q: 'Type: <em>I used to have coffee with milk</em>:', a: ['desayunaba café con leche', 'desayunaba cafe con leche', 'tomaba café con leche', 'tomaba cafe con leche'] },
        { q: 'What is the difference between <em>sabía</em> and <em>supe</em>?', opts: ['I knew / I found out', 'I knew / I did not know', 'I found out / I knew', 'there is none'], a: 0 },
        { q: 'Complete: ___ mucha gente en la plaza. (haber, scene)', opts: ['Había', 'Hubo', 'Hay', 'Habrá'], a: 0 },
        { q: 'Which sentence is a habit?', opts: ['Los domingos comíamos juntos.', 'El domingo comimos juntos.', 'El domingo comeremos juntos.', 'Los domingos comemos juntos.'], a: 0 },
        { q: 'Complete: De pequeño, ___ miedo de los perros. (tener, yo)', opts: ['tenía', 'tuve', 'tengo', 'tendré'], a: 0 },
        { q: 'Type: <em>There were not many people</em> (scene):', a: ['no había mucha gente'] }
      ],
      speak: 'Describe the place you lived in as a child, out loud, in six sentences in the imperfect: what it was like, what there was, what you did every day, what the weather was like in winter, and how you felt. Then add one sentence in the preterite about something that happened there, and hear the difference.'
    },

    /* ---------------------------------------------------------------- a2-07 */
    {
      slug: 'a2-07',
      title: 'The contrast: event or scene',
      es: 'Pretérito o imperfecto',
      mins: 26,
      can: [
        'Choose between the preterite and the imperfect without translating from English',
        'Use the markers that force one or the other',
        'Say the same sentence both ways and hear what changes',
        'Handle the verbs whose meaning shifts with the tense'
      ],
      video: { id: '3nVHhqblh88', title: 'Spanish Past Tense: Preterite Vs. Imperfect, Rule of Thumb', channel: 'The Spanish Dude', len: '8 min' },
      sections: [
        {
          h: 'One question decides it',
          p: [
            'Before every past-tense verb, ask: is this the thing that happened, or the thing that was going on? An event is preterite. Background, habit, description and mood are imperfect.',
            'That is the whole rule. Everything else in this lesson is a special case of it.'
          ],
          table: {
            head: ['', 'Preterite', 'Imperfect'],
            rows: [
              ['It answers', 'What happened?', 'What was it like? What used to happen?'],
              ['It is', 'An event, finished', 'A scene, a habit, a state'],
              ['Markers', 'ayer, anoche, el lunes, en 2019, hace dos años', 'antes, siempre, todos los días, de niño, entonces'],
              ['In a story', 'Moves the action on', 'Holds the picture still']
            ]
          }
        },
        {
          h: 'The same sentence, both ways',
          p: ['Nothing teaches this faster than hearing what changes when only the tense does.'],
          table: {
            head: ['Preterite', 'Imperfect'],
            rows: [
              ['Ayer comí paella. (one lunch, finished)', 'De niño comía paella los domingos. (a habit)'],
              ['Fui al cine el sábado. (one visit)', 'Iba al cine todos los sábados. (every Saturday)'],
              ['Estuvo dos horas en casa. (a finished stay)', 'Estaba en casa cuando llamaste. (background)'],
              ['Fue una fiesta muy buena. (the verdict on one party)', 'Era una fiesta muy buena. (what it was like, in passing)']
            ]
          },
          note: { kind: 'tip', title: 'The two together in one sentence', body: 'The classic pattern is background plus event: <em>Estaba en casa cuando llamaste</em>. The imperfect holds the scene, the preterite drops the event into it. This is the sentence shape you will use most at A2.' }
        },
        {
          h: 'Verbs whose meaning moves with the tense',
          p: ['A small group changes meaning, and the change is not stylistic: it changes what you are saying.'],
          table: {
            head: ['Verb', 'Imperfect', 'Preterite'],
            rows: [
              ['saber', 'sabía, I knew', 'supe, I found out'],
              ['conocer', 'conocía, I knew (someone)', 'conocí, I met'],
              ['querer', 'quería, I wanted', 'quise, I tried to / no quise, I refused'],
              ['poder', 'podía, I was able to in general', 'pude, I managed to; no pude, I failed to'],
              ['tener que', 'tenía que, I was supposed to', 'tuve que, I had to and did']
            ]
          }
        },
        {
          h: 'The interruption',
          p: ['The most common use of both tenses in one breath: what was happening, and what happened.'],
          examples: [
            ['Estaba duchándome cuando sonó el teléfono.', 'I was having a shower when the phone rang.'],
            ['Dormíamos cuando empezó la tormenta.', 'We were sleeping when the storm started.'],
            ['Íbamos al trabajo cuando vimos el accidente.', 'We were going to work when we saw the accident.'],
            ['Hacía frío y no llevábamos abrigo, así que volvimos a casa.', 'It was cold and we were not wearing coats, so we went back home.']
          ]
        },
        {
          h: 'Four that go wrong',
          table: {
            head: ['Wrong', 'Right', 'Why'],
            rows: [
              ['Ayer comía en casa', 'Ayer comí en casa', 'Ayer is a finished moment, so the verb must be too'],
              ['Cuando era niño, fui al colegio en autobús', 'Cuando era niño, iba al colegio en autobús', 'A habit over a period, not one trip'],
              ['Tenía diez años y me caí', 'Tenía diez años y me caí', 'This one is right: age is imperfect even in a story'],
              ['Estaba muy cansado, así que me acosté', 'Estaba muy cansado, así que me acosté', 'Also right: the state is background, the action is the event']
            ]
          },
          note: { kind: 'warn', title: 'Do not overcorrect', body: 'Some sentences need both tenses and are correct as they are. The mistake is choosing the imperfect for a finished event with a marker, not mixing the tenses in one sentence.' }
        }
      ],
      vocab: [
        { es: 'cuando', en: 'when' },
        { es: 'mientras', en: 'while' },
        { es: 'de repente', en: 'suddenly' },
        { es: 'entonces', en: 'then' },
        { es: 'así que', en: 'so, therefore' },
        { es: 'por eso', en: 'that is why' },
        { es: 'la tormenta', en: 'the storm' },
        { es: 'el accidente', en: 'the accident' },
        { es: 'el teléfono', en: 'the telephone' },
        { es: 'el abrigo', en: 'the coat' },
        { es: 'dormir', en: 'to sleep' },
        { es: 'sonar', en: 'to ring' },
        { es: 'ducharse', en: 'to have a shower' },
        { es: 'empezar', en: 'to start' },
        { es: 'volver', en: 'to go back' },
        { es: 'llevar', en: 'to wear, to carry' },
        { es: 'cansado, cansada', en: 'tired' },
        { es: 'acostarse', en: 'to go to bed' },
        { es: 'conocer', en: 'to know, to meet' },
        { es: 'saber', en: 'to know, to find out' }
      ],
      ex: [
        { q: 'Complete: Ayer ___ paella. (comer, yo)', opts: ['comí', 'comía', 'como', 'comeré'], a: 0 },
        { q: 'Complete: De niño ___ paella los domingos. (comer, yo)', opts: ['comía', 'comí', 'como', 'comeré'], a: 0 },
        { q: 'Complete: ___ en casa cuando llamaste. (estar, yo)', opts: ['Estaba', 'Estuve', 'Estoy', 'Estaré'], a: 0 },
        { q: 'Complete: ___ duchándome cuando sonó el teléfono. (estar, yo)', opts: ['Estaba', 'Estuve', 'Estoy', 'Estabas'], a: 0 },
        { q: 'Which sentence is a habit?', opts: ['Iba al cine todos los sábados.', 'Fui al cine el sábado.', 'Voy al cine los sábados.', 'Iré al cine el sábado.'], a: 0 },
        { q: 'What does <em>supe</em> mean?', opts: ['I found out', 'I knew', 'I know', 'I will know'], a: 0 },
        { q: 'What does <em>conocí a Marta</em> mean?', opts: ['I met Marta', 'I knew Marta', 'I know Marta', 'I will meet Marta'], a: 0 },
        { q: 'What does <em>no quise ir</em> mean?', opts: ['I refused to go', 'I did not want to go but went', 'I could not go', 'I did not go often'], a: 0 },
        { q: 'Complete: ___ frío y no llevábamos abrigo. (hacer)', opts: ['Hacía', 'Hizo', 'Hace', 'Hará'], a: 0 },
        { q: 'Complete: ___ las tres cuando salimos. (ser)', opts: ['Eran', 'Fueron', 'Son', 'Serán'], a: 0 },
        { q: 'Which marker forces the preterite?', opts: ['ayer', 'antes', 'siempre', 'todos los días'], a: 0 },
        { q: 'Which marker forces the imperfect?', opts: ['todos los días', 'ayer', 'anoche', 'el lunes pasado'], a: 0 },
        { q: 'Type: <em>I was sleeping when you called</em>:', a: ['dormía cuando llamaste', 'estaba durmiendo cuando llamaste'] },
        { q: 'Complete: Cuando ___ pequeño, tenía miedo de los perros. (ser, yo)', opts: ['era', 'fui', 'soy', 'seré'], a: 0 },
        { q: 'Which sentence is wrong?', opts: ['Ayer comía en casa.', 'Ayer comí en casa.', 'Antes comía en casa.', 'Todos los días comía en casa.'], a: 0 },
        { q: 'What does <em>tenía que trabajar</em> suggest, compared with <em>tuve que trabajar</em>?', opts: ['I was supposed to work', 'I had to work and did', 'I wanted to work', 'I refused to work'], a: 0 },
        { q: 'Type: <em>Suddenly the phone rang</em>:', a: ['de repente sonó el teléfono', 'de repente sono el telefono'] },
        { q: 'Complete: ___ al trabajo cuando vimos el accidente. (ir, nosotros)', opts: ['Íbamos', 'Fuimos', 'Vamos', 'Iremos'], a: 0 },
        { q: 'Which is the event, not the scene?', opts: ['Salió de casa.', 'Hacía frío.', 'Eran las ocho.', 'Estaba cansado.'], a: 0 },
        { q: 'Type: <em>We used to live in a small flat</em>:', a: ['vivíamos en un piso pequeño', 'viviamos en un piso pequeno'] }
      ],
      speak: 'Take one memory and say it twice out loud. First in the imperfect only, as a scene with no events. Then again with three preterites dropped into it: something that happened, someone who arrived, something that rang. Hear how the scene holds still and the events move it.'
    },

    /* ---------------------------------------------------------------- a2-08 */
    {
      slug: 'a2-08',
      title: 'Telling it: both pasts in one story',
      es: 'Narrar en pasado',
      mins: 26,
      can: [
        'Tell a short anecdote with the scene in the imperfect and the events in the preterite',
        'Use the connectors that move a story along',
        'Keep the story in order without repeating the subject every sentence',
        'Write a hundred words about something that happened to you'
      ],
      video: { id: 'LvhO2-azzig', title: 'Spanish Past Tense: When to Use the Preterite vs Imperfect', channel: 'BaseLang', len: '22 min' },
      sections: [
        {
          h: 'The shape of every story',
          p: ['A story in Spanish has three parts, and each has a tense. Set the scene in the imperfect. Drop the events in the preterite. Go back to the imperfect when you need to explain why it mattered.'],
          table: {
            head: ['Part', 'Tense', 'What it does'],
            rows: [
              ['The scene', 'Imperfect', 'Where, when, what it was like, who was there'],
              ['The events', 'Preterite', 'What happened, in order'],
              ['The reason or the background', 'Imperfect', 'Why it mattered, what was going on underneath'],
              ['The ending', 'Preterite', 'How it finished']
            ]
          }
        },
        {
          h: 'The connectors that carry it',
          table: {
            head: ['Spanish', 'English', 'Use'],
            rows: [
              ['primero', 'first', 'the first event'],
              ['luego / después', 'then', 'the next event'],
              ['más tarde', 'later', 'a jump forward'],
              ['de repente', 'suddenly', 'the thing that interrupts'],
              ['mientras', 'while', 'two things at once'],
              ['cuando', 'when', 'the moment it happened'],
              ['al final', 'in the end', 'how it finished'],
              ['por eso', 'that is why', 'the consequence']
            ]
          }
        },
        {
          h: 'A story, marked up',
          p: ['Read it once for the story. Then read it again and watch the tense change: the description holds, the events move.'],
          examples: [
            ['El año pasado **era** un invierno muy frío y yo **trabajaba** en el centro.', 'Last year it was a very cold winter and I was working in the centre.'],
            ['Una mañana **me levanté** tarde, **desayuné** rápido y **salí** de casa corriendo.', 'One morning I got up late, had breakfast quickly and left the house running.'],
            ['**Hacía** un viento terrible y no **llevaba** abrigo.', 'It was terribly windy and I was not wearing a coat.'],
            ['**Esperaba** el autobús cuando **vi** a una mujer mayor que **tenía** dos bolsas muy pesadas.', 'I was waiting for the bus when I saw an older woman who had two very heavy bags.'],
            ['Le **ayudé** a subir al autobús y ella me **dio** las gracias.', 'I helped her onto the bus and she thanked me.'],
            ['Al final **llegué** tarde al trabajo, pero no me **importó**.', 'In the end I arrived late for work, but I did not mind.']
          ]
        },
        {
          h: 'Writing it: a hundred words',
          p: ['Write about something that happened to you last month. Follow the shape: two sentences of scene in the imperfect, four of events in the preterite, one of reason or background in the imperfect, one of ending in the preterite.'],
          note: { kind: 'tip', title: 'Do not translate from English', body: 'English "I was walking" and "I walked" do not map onto Spanish cleanly. Ask instead: is this the picture, or is this a thing that happened? The picture takes the imperfect. The thing takes the preterite.' }
        },
        {
          h: 'The five that go wrong in a story',
          table: {
            head: ['Wrong', 'Right', 'Why'],
            rows: [
              ['Fue un día frío y hubo viento', 'Era un día frío y hacía viento', 'The scene, not the events'],
              ['Cuando era niño, me caí y me rompí el brazo', 'Cuando era niño, me caí y me rompí el brazo', 'Right: a fall is an event even in a childhood story'],
              ['Estuve esperando cuando lo vi', 'Estaba esperando cuando lo vi', 'What was going on takes the imperfect'],
              ['De repente, hacía frío', 'De repente, hizo frío', 'De repente introduces an event'],
              ['Luego fui a casa y luego cené y luego dormí', 'Luego fui a casa, cené y me acosté', 'One luego is enough; join the rest']
            ]
          }
        }
      ],
      vocab: [
        { es: 'primero', en: 'first' },
        { es: 'luego', en: 'then' },
        { es: 'después', en: 'afterwards' },
        { es: 'más tarde', en: 'later' },
        { es: 'de repente', en: 'suddenly' },
        { es: 'mientras', en: 'while' },
        { es: 'al final', en: 'in the end' },
        { es: 'por eso', en: 'that is why' },
        { es: 'la mañana', en: 'the morning' },
        { es: 'el viento', en: 'the wind' },
        { es: 'la bolsa', en: 'the bag' },
        { es: 'la mujer', en: 'the woman' },
        { es: 'mayor', en: 'older, elderly' },
        { es: 'pesado, pesada', en: 'heavy' },
        { es: 'ayudar', en: 'to help' },
        { es: 'subir', en: 'to get on, to go up' },
        { es: 'importar', en: 'to matter' },
        { es: 'correr', en: 'to run' },
        { es: 'rápido', en: 'quickly, fast' },
        { es: 'terrible', en: 'terrible' }
      ],
      ex: [
        { q: 'Complete the scene: ___ un invierno muy frío. (ser)', opts: ['Era', 'Fue', 'Es', 'Será'], a: 0 },
        { q: 'Complete the event: Una mañana ___ tarde. (levantarse, yo)', opts: ['me levanté', 'me levantaba', 'me levanto', 'me levantaré'], a: 0 },
        { q: 'Complete the scene: ___ un viento terrible. (hacer)', opts: ['Hacía', 'Hizo', 'Hace', 'Hará'], a: 0 },
        { q: 'Complete the interruption: ___ el autobús cuando vi a la mujer. (esperar, yo)', opts: ['Esperaba', 'Esperé', 'Espero', 'Esperaré'], a: 0 },
        { q: 'Complete the event: Le ___ a subir. (ayudar, yo)', opts: ['ayudé', 'ayudaba', 'ayudo', 'ayudaré'], a: 0 },
        { q: 'Which connector introduces the interruption?', opts: ['de repente', 'primero', 'al final', 'por eso'], a: 0 },
        { q: 'Which connector says <em>while</em>?', opts: ['mientras', 'cuando', 'luego', 'por eso'], a: 0 },
        { q: 'Complete: ___ un día frío y no llevaba abrigo. (ser)', opts: ['Era', 'Fue', 'Es', 'Será'], a: 0 },
        { q: 'Which sentence sets the scene?', opts: ['Hacía frío y llovía.', 'Llegué a las ocho.', 'Compré el billete.', 'Salió corriendo.'], a: 0 },
        { q: 'Complete: Al final ___ tarde al trabajo. (llegar, yo)', opts: ['llegué', 'llegaba', 'llego', 'llegaré'], a: 0 },
        { q: 'Type: <em>I was waiting for the bus</em>:', a: ['esperaba el autobús', 'esperaba el autobus'] },
        { q: 'Type: <em>Suddenly I saw a woman</em>:', a: ['de repente vi a una mujer'] },
        { q: 'Which is the event?', opts: ['Me caí.', 'Tenía miedo.', 'Hacía frío.', 'Eran las ocho.'], a: 0 },
        { q: 'Complete: ___ dos bolsas muy pesadas. (tener, ella)', opts: ['Tenía', 'Tuvo', 'Tiene', 'Tendrá'], a: 0 },
        { q: 'Which sentence is wrong?', opts: ['De repente, hacía frío.', 'De repente, hizo frío.', 'De repente, sonó el teléfono.', 'De repente, empezó a llover.'], a: 0 },
        { q: 'Type: <em>In the end I did not mind</em>:', a: ['al final no me importó', 'al final no me importo'] },
        { q: 'Complete: ___ el autobús cuando vi a la mujer. (esperar, yo)', opts: ['Esperaba', 'Esperé', 'Espero', 'Esperabas'], a: 0 },
        { q: 'What tense carries the events of a story?', opts: ['preterite', 'imperfect', 'present', 'future'], a: 0 },
        { q: 'Complete: Primero ___ a casa, luego cené. (ir, yo)', opts: ['fui', 'iba', 'voy', 'iré'], a: 0 },
        { q: 'Type: <em>It was winter and it was cold</em>:', a: ['era invierno y hacía frío', 'era invierno y hacia frio'] }
      ],
      speak: 'Tell the story of something that happened to you last month, out loud, in eight sentences: two of scene in the imperfect, four of events in the preterite, one of reason in the imperfect, one of ending in the preterite. Then write it down as a hundred words and compare with what you said.'
    }
  ]
};
