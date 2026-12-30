export default {
  n: 3,
  name: 'The perfect tenses',
  es: 'Los tiempos compuestos',
  color: 'green',
  tint: 'rgba(42,101,83,.12)',
  blurb: 'A2 gave you two pasts. B1 adds the two compound ones: the past that still touches now, and the past that happened before another past. With them the tense system closes, and a story can be told with all four.',
  lessons: [
    /* ---------------------------------------------------------------- b1-09 */
    {
      slug: 'b1-09',
      title: 'The past that touches now: he hecho',
      es: 'El pretérito perfecto',
      mins: 24,
      can: [
        'Form the present perfect with haber and a participle',
        'Use it for a period that is still open, and for experience',
        'Choose between the present perfect and the preterite on the marker alone',
        'Know the difference between Spain and Latin America here'
      ],
      video: { id: 'y_yeb6qkMbs', title: 'Forming the PRESENT PERFECT in Spanish (PRESENTE PERFECTO)', channel: 'MaestroKaplan', len: '8 min' },
      sections: [
        {
          h: 'Two pieces: haber and the participle',
          p: [
            'The present perfect is built from two words: <em>haber</em> in the present, and a participle. The participle is the -ado form for -ar verbs and the -ido form for -er and -ir verbs, and it never changes for person.',
            '<em>Haber</em> carries the person; the participle carries the meaning. Nothing goes between them, ever.'
          ],
          table: {
            head: ['', 'hablar', 'comer', 'vivir'],
            rows: [
              ['yo', 'he hablado', 'he comido', 'he vivido'],
              ['tú', 'has hablado', 'has comido', 'has vivido'],
              ['él / ella / usted', 'ha hablado', 'ha comido', 'ha vivido'],
              ['nosotros', 'hemos hablado', 'hemos comido', 'hemos vivido'],
              ['vosotros', 'habéis hablado', 'habéis comido', 'habéis vivido'],
              ['ellos / ustedes', 'han hablado', 'han comido', 'han vivido']
            ]
          },
          note: { kind: 'warn', title: 'Never split them', body: '<em>He nunca comido</em> is wrong. Adverbs go outside the pair: <em>nunca he comido</em>, <em>he comido ya</em> or <em>ya he comido</em>. The two words stay together.' }
        },
        {
          h: 'When it is the right tense',
          p: [
            'The present perfect covers a period that is still open, or a life up to now. That is the whole idea: something happened inside a frame that includes the moment of speaking.',
            'If the frame is closed, Spanish switches to the preterite. This is the contrast that matters, and the marker in the sentence usually decides it.'
          ],
          table: {
            head: ['Open frame: present perfect', 'Closed frame: preterite'],
            rows: [
              ['<strong>Hoy</strong> he trabajado mucho.', '<strong>Ayer</strong> trabajé mucho.'],
              ['<strong>Esta semana</strong> he ido al gimnasio dos veces.', '<strong>La semana pasada</strong> fui al gimnasio dos veces.'],
              ['<strong>Este año</strong> he leído seis libros.', '<strong>El año pasado</strong> leí seis libros.'],
              ['<strong>Últimamente</strong> no he dormido bien.', '<strong>Anoche</strong> no dormí bien.'],
              ['<strong>Todavía no</strong> he comido.', '<strong>Ayer</strong> no comí hasta las cuatro.'],
              ['¿<strong>Has estado</strong> alguna vez en Sevilla?', '<strong>Estuve</strong> en Sevilla en 2019.']
            ]
          },
          note: { kind: 'tip', title: 'The test', body: 'Ask: is the period over? If yes, preterite. If it still includes now, present perfect. <em>Hoy</em>, <em>esta semana</em>, <em>este año</em>, <em>nunca</em>, <em>alguna vez</em>, <em>ya</em>, <em>todavía no</em> all keep the frame open.' }
        },
        {
          h: 'Experience, news, and the recent past',
          p: ['Three uses cover almost everything you will say at B1 with this tense.'],
          table: {
            head: ['Use', 'Example', 'What it does'],
            rows: [
              ['Experience', '¿Has visto esta película?', 'at any point in your life up to now'],
              ['Recent news', 'Ha llamado tu madre.', 'it just happened, and it matters now'],
              ['A period still open', 'Este mes he gastado demasiado.', 'the month is not over']
            ]
          },
          examples: [
            ['¿Has estado alguna vez en Barcelona? — Sí, he estado dos veces.', 'Have you ever been to Barcelona? — Yes, I have been twice.'],
            ['Todavía no he terminado el informe.', 'I have not finished the report yet.'],
            ['Ya hemos hablado de esto, ¿no?', 'We have already talked about this, have we not?'],
            ['Esta mañana he recibido tres correos del banco.', 'This morning I have received three emails from the bank.'],
            ['Nunca he probado la comida picante.', 'I have never tried spicy food.']
          ]
        },
        {
          h: 'Spain and Latin America',
          p: [
            'In most of Spain, the present perfect is the normal tense for anything today, including a finished moment: <em>esta mañana he ido al médico</em>. In most of Latin America, the preterite takes that job: <em>esta mañana fui al médico</em>.',
            'Both are correct. Pick one and stay with it; what you must not do is use the preterite with an open frame in Spain or the perfect with a closed frame anywhere.'
          ]
        },
        {
          h: 'In use',
          examples: [
            ['He vivido en tres países y en ninguno me he aburrido.', 'I have lived in three countries and I have not been bored in any of them.'],
            ['¿Qué has hecho este fin de semana?', 'What have you done this weekend?'],
            ['Se ha ido sin decir nada.', 'He has left without saying anything.'],
            ['Hemos quedado el jueves a las ocho.', 'We have arranged to meet on Thursday at eight.'],
            ['No he entendido la última parte.', 'I have not understood the last part.']
          ]
        }
      ],
      vocab: [
        { es: 'el correo', en: 'the email, the post' },
        { es: 'el informe', en: 'the report' },
        { es: 'el banco', en: 'the bank' },
        { es: 'picante', en: 'spicy' },
        { es: 'probar', en: 'to try, to taste' },
        { es: 'aburrirse', en: 'to get bored' },
        { es: 'gastar', en: 'to spend' },
        { es: 'recibir', en: 'to receive' },
        { es: 'terminar', en: 'to finish' },
        { es: 'el médico', en: 'the doctor' },
        { es: 'últimamente', en: 'lately' },
        { es: 'todavía no', en: 'not yet' },
        { es: 'alguna vez', en: 'ever' },
        { es: 'nunca', en: 'never' },
        { es: 'ya', en: 'already' },
        { es: 'este año', en: 'this year' },
        { es: 'la semana pasada', en: 'last week' }
      ],
      ex: [
        { q: 'Complete: Hoy ___ (trabajar, yo) mucho.', opts: ['he trabajado', 'trabajé', 'trabajo', 'había trabajado'], a: 0, e: 'Hoy keeps the frame open: he trabajado.' },
        { q: 'Complete: Ayer ___ (trabajar, yo) mucho.', opts: ['trabajé', 'he trabajado', 'trabajaba', 'trabajo'], a: 0, e: 'Ayer closes the frame: preterite.' },
        { q: 'Complete: ¿___ (estar, tú) alguna vez en Sevilla?', opts: ['Has estado', 'Estuviste', 'Estabas', 'Estás'], a: 0, e: 'Ever, up to now: has estado.' },
        { q: 'Complete: ___ en Sevilla en 2019. (estar, yo)', opts: ['Estuve', 'He estado', 'Estaba', 'Estoy'], a: 0, e: 'A dated past moment: estuve.' },
        { q: 'Complete: Todavía no ___ (comer, yo).', opts: ['he comido', 'comí', 'comía', 'como'], a: 0, e: 'Todavía no: present perfect.' },
        { q: 'Complete: Esta semana ___ (ir, yo) al gimnasio tres veces.', opts: ['he ido', 'fui', 'iba', 'voy'], a: 0, e: 'This week is still open: he ido.' },
        { q: 'Complete: La semana pasada ___ (ir, yo) al gimnasio tres veces.', opts: ['fui', 'he ido', 'iba', 'voy'], a: 0, e: 'Last week is closed: fui.' },
        { q: 'Which participle is correct for <em>comer</em>?', opts: ['comido', 'comedo', 'comiendo', 'comio'], a: 0, e: 'Comido, the -ido form.' },
        { q: 'Which participle is correct for <em>vivir</em>?', opts: ['vivido', 'vivido con acento', 'viviendo', 'vivdo'], a: 0, e: 'Vivido.' },
        { q: 'Complete: Nunca ___ (probar, yo) la comida picante.', opts: ['he probado', 'probé', 'probaba', 'pruebo'], a: 0, e: 'Nunca with a life up to now: he probado.' },
        { q: 'Complete: ___ llamar a tu madre. (él)', opts: ['Ha', 'Es', 'Tiene', 'Hay'], a: 0, e: 'Haber: ha llamado.' },
        { q: 'Which sentence is wrong?', opts: ['He nunca comido eso.', 'Nunca he comido eso.', 'No he comido nunca eso.', 'Jamás he comido eso.'], a: 0, e: 'Nothing goes between haber and the participle.' },
        { q: 'Complete: ¿Qué ___ (hacer, tú) este fin de semana?', opts: ['has hecho', 'hiciste', 'hacías', 'haces'], a: 0, e: 'This weekend, still open: has hecho.' },
        { q: 'Complete: Se ___ (ir, él) sin decir nada.', opts: ['ha ido', 'fue', 'iba', 'va'], a: 0, e: 'Recent news: ha ido.' },
        { q: 'Which marker forces the present perfect?', opts: ['esta semana', 'ayer', 'en 2019', 'anoche'], a: 0, e: 'This week is still open.' },
        { q: 'Which marker forces the preterite?', opts: ['anoche', 'hoy', 'este mes', 'últimamente'], a: 0, e: 'Last night is closed.' },
        { q: 'Complete: Ya ___ (hablar, nosotros) de esto.', opts: ['hemos hablado', 'hablamos', 'hablábamos', 'hablaremos'], a: 0, e: 'Ya, up to now: hemos hablado.' },
        { q: 'Complete: Este año ___ (leer, yo) seis libros.', opts: ['he leído', 'leí', 'leía', 'leo'], a: 0, e: 'He leído.' },
        { q: 'Complete: El año pasado ___ (leer, yo) seis libros.', opts: ['leí', 'he leído', 'leía', 'leo'], a: 0, e: 'Leí.' },
        { q: 'What does the present perfect always need?', opts: ['a form of haber and a participle', 'a participle and an auxiliary ser', 'a preterite and an imperfect', 'a pronoun and an infinitive'], a: 0, e: 'Haber plus participle.' }
      ]
    },
    /* ---------------------------------------------------------------- b1-10 */
    {
      slug: 'b1-10',
      title: 'Participles that refuse the rule',
      es: 'Los participios irregulares',
      mins: 22,
      can: [
        'Produce the twelve common irregular participles',
        'Put pronouns in the right place with haber',
        'Avoid the accent and agreement mistakes English speakers make',
        'Recognise the perfect subjunctive: haya hecho'
      ],
      video: { id: 'ArYs73-RxKs', title: 'Mastering the Spanish Present Perfect', channel: 'LightSpeed Spanish', len: '11 min' },
      sections: [
        {
          h: 'The ones you cannot work out',
          p: ['Most participles follow the rule: -ado, -ido. A dozen common verbs do not, and they are the ones you will use daily.'],
          table: {
            head: ['Verb', 'Participle', 'Example'],
            rows: [
              ['hacer', 'hecho', 'Lo he <strong>hecho</strong> yo.'],
              ['decir', 'dicho', 'Ya te lo he <strong>dicho</strong>.'],
              ['ver', 'visto', '¿Has <strong>visto</strong> mis llaves?'],
              ['poner', 'puesto', 'He <strong>puesto</strong> la mesa.'],
              ['escribir', 'escrito', 'He <strong>escrito</strong> tres páginas.'],
              ['abrir', 'abierto', '¿Has <strong>abierto</strong> la ventana?'],
              ['volver', 'vuelto', 'Ha <strong>vuelto</strong> tarde.'],
              ['romper', 'roto', 'Se ha <strong>roto</strong> el vaso.'],
              ['morir', 'muerto', 'Ha <strong>muerto</strong> su abuelo.'],
              ['cubrir', 'cubierto', 'Ha <strong>cubierto</strong> el cielo.'],
              ['resolver', 'resuelto', 'Hemos <strong>resuelto</strong> el problema.'],
              ['freír', 'frito (or freído)', 'He <strong>frito</strong> dos huevos.']
            ]
          },
          note: { kind: 'warn', title: 'Accents do not survive', body: 'Verbs whose -er or -ir form would carry an accent lose it in the participle: <em>oír → oído</em> keeps it because the accent marks the hiatus, but <em>traer → traído</em>, <em>leer → leído</em>, <em>creer → creído</em> are the only regular ones that do. <em>Caer → caído</em>, <em>reír → reído</em>. Everything else with two vowels is plain -ido: <em>comido</em>, <em>vivido</em>, <em>salido</em>.' }
        },
        {
          h: 'The participle never agrees with the subject',
          p: [
            'In English the participle does not change either, and Spanish follows the same logic here: <em>ellas han llegado</em>, not <em>llegadas</em>. The participle agrees only when it is used as an adjective, with <em>estar</em>: <em>las puertas están cerradas</em>.',
            'That is the difference between a compound tense and a description.'
          ],
          table: {
            head: ['Compound tense', 'Adjective with estar'],
            rows: [
              ['Las cartas se han <strong>enviado</strong> hoy.', 'Las cartas están <strong>enviadas</strong>.'],
              ['Los niños han <strong>vuelto</strong>.', 'Los niños están <strong>de vuelta</strong>.'],
              ['Las ventanas se han <strong>abierto</strong>.', 'Las ventanas están <strong>abiertas</strong>.']
            ]
          }
        },
        {
          h: 'Pronouns go outside the pair',
          p: ['Object pronouns, reflexive pronouns and se all sit before <em>haber</em>, never between haber and the participle.'],
          examples: [
            ['<strong>Lo</strong> he hecho yo.', 'I have done it myself.'],
            ['<strong>Se lo</strong> he dicho tres veces.', 'I have told him three times.'],
            ['<strong>Me</strong> he levantado tarde.', 'I have got up late.'],
            ['No <strong>te</strong> he entendido.', 'I have not understood you.'],
            ['<strong>Nos</strong> hemos mudado dos veces.', 'We have moved twice.']
          ]
        },
        {
          h: 'The perfect subjunctive: haya hecho',
          p: [
            'Unit 1 showed you the present subjunctive of <em>haber</em>: <em>haya</em>. Put a participle after it and you have the perfect subjunctive, the form used when a wish, doubt or feeling is about something already done.',
            'It appears exactly where the present subjunctive would, but with a past participle: <em>me alegra que hayas venido</em>, <em>no creo que haya terminado</em>.'
          ],
          examples: [
            ['Me alegra que <strong>hayas venido</strong>.', 'I am glad you have come.'],
            ['Espero que <strong>hayas dormido</strong> bien.', 'I hope you have slept well.'],
            ['No creo que <strong>haya terminado</strong> todavía.', 'I do not think he has finished yet.'],
            ['Es posible que <strong>hayan salido</strong> ya.', 'They may have left already.'],
            ['Dudo que <strong>hayas entendido</strong> todo.', 'I doubt you have understood everything.']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['¿Has visto el mensaje que te he mandado?', 'Have you seen the message I have sent you?'],
            ['No he dicho nada a nadie, te lo prometo.', 'I have not told anyone, I promise.'],
            ['Hemos vuelto del viaje esta mañana.', 'We have come back from the trip this morning.'],
            ['Se ha roto el móvil y no he podido llamarte.', 'My phone has broken and I have not been able to call you.'],
            ['¿Has abierto la puerta o la abro yo?', 'Have you opened the door or shall I open it?'],
            ['Me alegra que hayas encontrado trabajo.', 'I am glad you have found work.']
          ]
        }
      ],
      vocab: [
        { es: 'el vaso', en: 'the glass' },
        { es: 'la ventana', en: 'the window' },
        { es: 'la puerta', en: 'the door' },
        { es: 'el móvil', en: 'the mobile phone' },
        { es: 'la llave', en: 'the key' },
        { es: 'la carta', en: 'the letter' },
        { es: 'el huevo', en: 'the egg' },
        { es: 'mudarse', en: 'to move (house)' },
        { es: 'romperse', en: 'to break' },
        { es: 'resolver', en: 'to solve' },
        { es: 'cubrir', en: 'to cover' },
        { es: 'freír', en: 'to fry' },
        { es: 'prometer', en: 'to promise' },
        { es: 'enviar', en: 'to send' }
      ],
      ex: [
        { q: 'What is the participle of <em>hacer</em>?', opts: ['hecho', 'hacido', 'hacido con acento', 'haciendo'], a: 0, e: 'Hecho.' },
        { q: 'What is the participle of <em>decir</em>?', opts: ['dicho', 'decido', 'decho', 'diciendo'], a: 0, e: 'Dicho.' },
        { q: 'What is the participle of <em>ver</em>?', opts: ['visto', 'vido', 'veído', 'viendo'], a: 0, e: 'Visto.' },
        { q: 'What is the participle of <em>poner</em>?', opts: ['puesto', 'ponido', 'ponido con acento', 'poniendo'], a: 0, e: 'Puesto.' },
        { q: 'What is the participle of <em>escribir</em>?', opts: ['escrito', 'escribido', 'escripto', 'escribiendo'], a: 0, e: 'Escrito.' },
        { q: 'What is the participle of <em>abrir</em>?', opts: ['abierto', 'abrido', 'abrierto', 'abriendo'], a: 0, e: 'Abierto.' },
        { q: 'What is the participle of <em>volver</em>?', opts: ['vuelto', 'volvido', 'volto', 'volviendo'], a: 0, e: 'Vuelto.' },
        { q: 'What is the participle of <em>romper</em>?', opts: ['roto', 'rompido', 'rompo', 'rompiendo'], a: 0, e: 'Roto.' },
        { q: 'Complete: Lo ___ (hacer, yo) yo mismo.', opts: ['he hecho', 'he hacido', 'hice hecho', 'hecho he'], a: 0, e: 'He hecho.' },
        { q: 'Complete: Ya te lo ___ (decir, yo).', opts: ['he dicho', 'he decido', 'dije dicho', 'he decir'], a: 0, e: 'He dicho.' },
        { q: 'Where does the pronoun go?', opts: ['Se lo he dicho.', 'He se lo dicho.', 'He dicho se lo.', 'He selo dicho.'], a: 0, e: 'Before haber: se lo he dicho.' },
        { q: 'Complete: ¿___ (ver, tú) mis llaves?', opts: ['Has visto', 'Has veído', 'Viste has', 'Has ver'], a: 0, e: 'Has visto.' },
        { q: 'Complete: Me ___ (levantar, yo) tarde hoy.', opts: ['he levantado', 'he levantado con -a final', 'he levantada', 'he levantar'], a: 0, e: 'Reflexive before haber: me he levantado.' },
        { q: 'Complete: Las ventanas ___ (abrir) esta mañana.', opts: ['se han abierto', 'se han abridas', 'han se abierto', 'se ha abierto'], a: 0, e: 'Se han abierto.' },
        { q: 'Which is an adjective, not a participle?', opts: ['Las puertas están cerradas.', 'Hemos cerrado las puertas.', 'He cerrado la puerta.', 'Se ha cerrado la puerta.'], a: 0, e: 'With estar and agreement, it is an adjective.' },
        { q: 'Complete: Me alegra que ___ (venir, tú).', opts: ['hayas venido', 'has venido', 'hay venido', 'hayas venir'], a: 0, e: 'Perfect subjunctive: hayas venido.' },
        { q: 'Complete: No creo que ___ (terminar, él) todavía.', opts: ['haya terminado', 'ha terminado', 'hubiera terminado', 'haya terminar'], a: 0, e: 'Haya terminado.' },
        { q: 'Complete: Es posible que ___ (salir, ellos) ya.', opts: ['hayan salido', 'han salido', 'habían salido', 'hayan salir'], a: 0, e: 'Hayan salido.' },
        { q: 'Which participle keeps an accent?', opts: ['leído', 'comido', 'vivido', 'salido'], a: 0, e: 'Leído, because of the hiatus.' },
        { q: 'Complete: ¿Has ___ (abrir) la puerta?', opts: ['abierto', 'abrido', 'abrierto', 'abrir'], a: 0, e: 'Abierto.' }
      ]
    },
    /* ---------------------------------------------------------------- b1-11 */
    {
      slug: 'b1-11',
      title: 'The past before the past: había hecho',
      es: 'El pretérito pluscuamperfecto',
      mins: 22,
      can: [
        'Form the pluperfect with había and a participle',
        'Say what had already happened when something else happened',
        'Use ya, todavía no, cuando and antes de que with it',
        'Keep había and he apart in a sentence'
      ],
      video: { id: 'zI-mmieFjDg', title: 'How to use the pretérito pluscuamperfecto in Spanish', channel: 'Spanish From Scratch', len: '10 min' },
      sections: [
        {
          h: 'The same participle, an older haber',
          p: [
            'The pluperfect is the present perfect with <em>haber</em> moved into the imperfect: <em>había</em>, <em>habías</em>, <em>había</em>, <em>habíamos</em>, <em>habíais</em>, <em>habían</em>. The participle does not change.',
            'It says that something had happened before another moment in the past. English uses had done for the same job.'
          ],
          table: {
            head: ['', 'Example', 'Meaning'],
            rows: [
              ['yo', 'Cuando llegué, ya <strong>había</strong> salido.', 'When I arrived, he had already left.'],
              ['tú', 'Me dijiste que <strong>habías</strong> estudiado.', 'You told me you had studied.'],
              ['él / ella', '<strong>Había</strong> vivido allí antes de la guerra.', 'He had lived there before the war.'],
              ['nosotros', 'No <strong>habíamos</strong> comido todavía.', 'We had not eaten yet.'],
              ['vosotros', '¿<strong>Habíais</strong> visto la película?', 'Had you seen the film?'],
              ['ellos', 'Cuando llamaron, ya <strong>habían</strong> cerrado.', 'When they called, they had already closed.']
            ]
          }
        },
        {
          h: 'It needs a second past to lean on',
          p: [
            'The pluperfect is never the only past in a sentence. It is always relative to another past moment, stated or understood: <em>cuando llegué</em>, <em>antes de los treinta</em>, <em>en 2019</em>.',
            'If there is no second past, you almost always want the preterite or the present perfect instead.'
          ],
          table: {
            head: ['Right', 'Wrong', 'Why'],
            rows: [
              ['Cuando llegué, ya había comido.', 'Había comido ayer.', 'Needs a second past moment to lean on.'],
              ['Me dijo que había estado en Roma.', 'Había estado en Roma. (alone)', 'Reported earlier past.'],
              ['Antes de mudarnos, habíamos vivido en tres pisos.', 'Habíamos vivido en tres pisos.', 'Before a past event.']
            ]
          }
        },
        {
          h: 'The words that go with it',
          p: ['<em>Ya</em> and <em>todavía no</em> are the two you will use most, because the pluperfect is usually about what had or had not happened yet at a given moment.'],
          examples: [
            ['Cuando llegamos al cine, la película <strong>ya había empezado</strong>.', 'When we got to the cinema, the film had already started.'],
            ['No <strong>había terminado</strong> el informe cuando me llamaron.', 'I had not finished the report when they called me.'],
            ['<strong>Habían</strong> cerrado la tienda <strong>antes de que</strong> llegáramos.', 'They had closed the shop before we arrived.'],
            ['Me contó que <strong>había</strong> estado dos años en México.', 'He told me he had been in Mexico for two years.'],
            ['A las diez ya <strong>habíamos</strong> cenado.', 'By ten we had already had dinner.']
          ]
        },
        {
          h: 'había against he',
          p: ['The difference is where the reference point sits. <em>He comido</em>: the reference is now. <em>Había comido</em>: the reference is another moment in the past.'],
          table: {
            head: ['Sentence', 'Reference point', 'Meaning'],
            rows: [
              ['He comido ya.', 'now', 'I have already eaten.'],
              ['Cuando llegaste, ya había comido.', 'your arrival, in the past', 'When you arrived, I had already eaten.'],
              ['Hoy he trabajado mucho.', 'today, still open', 'I have worked a lot today.'],
              ['Aquel día había trabajado mucho.', 'that day, closed', 'That day I had worked a lot.']
            ]
          },
          note: { kind: 'tip', title: 'Two pasts, two jobs', body: 'In a story, the pluperfect is the flashback: <em>cuando llegué, ya se habían ido</em>. The preterite moves the story, the imperfect paints it, and the pluperfect steps behind it.' }
        },
        {
          h: 'In use',
          examples: [
            ['No reconocí la calle: habían cambiado todo el barrio.', 'I did not recognise the street: they had changed the whole neighbourhood.'],
            ['Cuando por fin contestó, yo ya había llamado tres veces.', 'When he finally answered, I had already called three times.'],
            ['Nos dijeron que no habían recibido el pago.', 'They told us they had not received the payment.'],
            ['Antes de cumplir treinta años, había visitado veinte países.', 'Before turning thirty, he had visited twenty countries.'],
            ['Esa mañana me di cuenta de que había dejado las llaves dentro.', 'That morning I realised I had left the keys inside.']
          ]
        }
      ],
      vocab: [
        { es: 'el barrio', en: 'the neighbourhood' },
        { es: 'reconocer', en: 'to recognise' },
        { es: 'contestar', en: 'to answer' },
        { es: 'el pago', en: 'the payment' },
        { es: 'cumplir años', en: 'to have a birthday, to turn (an age)' },
        { es: 'dejar', en: 'to leave (something)' },
        { es: 'darse cuenta de', en: 'to realise' },
        { es: 'la tienda', en: 'the shop' },
        { es: 'el cine', en: 'the cinema' },
        { es: 'empezar', en: 'to begin' },
        { es: 'contar', en: 'to tell, to count' },
        { es: 'la guerra', en: 'the war' }
      ],
      ex: [
        { q: 'Complete: Cuando llegué, ya ___ (salir, él).', opts: ['había salido', 'ha salido', 'salió', 'había salir'], a: 0, e: 'Past before past: había salido.' },
        { q: 'Complete: Me dijo que ___ (estudiar, él) medicina.', opts: ['había estudiado', 'ha estudiado', 'estudió', 'había estudiar'], a: 0, e: 'Reported earlier past: había estudiado.' },
        { q: 'Which is the pluperfect of <em>comer</em> in the nosotros form?', opts: ['habíamos comido', 'hemos comido', 'habíamos comer', 'habíais comido'], a: 0, e: 'Habíamos comido.' },
        { q: 'Complete: No ___ (terminar, yo) cuando me llamaron.', opts: ['había terminado', 'he terminado', 'terminé', 'había terminar'], a: 0, e: 'Había terminado.' },
        { q: 'Complete: Cuando llegamos, la película ya ___ (empezar).', opts: ['había empezado', 'ha empezado', 'empezó', 'empezaba'], a: 0, e: 'Había empezado.' },
        { q: 'Complete: A las diez ya ___ (cenar, nosotros).', opts: ['habíamos cenado', 'hemos cenado', 'cenamos', 'habíamos cenar'], a: 0, e: 'Habíamos cenado.' },
        { q: 'Which sentence is wrong?', opts: ['Había comido ayer.', 'Cuando llegué, ya había comido.', 'Me dijo que había comido.', 'Antes de salir, había comido.'], a: 0, e: 'The pluperfect needs a second past to lean on.' },
        { q: 'Complete: Nos dijeron que no ___ (recibir, ellos) el pago.', opts: ['habían recibido', 'han recibido', 'recibieron', 'habían recibir'], a: 0, e: 'Habían recibido.' },
        { q: 'What is the difference between he comido and había comido?', opts: ['the reference point: now against another past moment', 'nothing, they are the same', 'one is formal', 'one is Spain only'], a: 0, e: 'He: reference now. Había: reference another past moment.' },
        { q: 'Complete: Cuando llamaron, ya ___ (cerrar, ellos).', opts: ['habían cerrado', 'han cerrado', 'cerraron', 'cerraban'], a: 0, e: 'Habían cerrado.' },
        { q: 'Complete: Esa mañana me di cuenta de que ___ (dejar, yo) las llaves dentro.', opts: ['había dejado', 'he dejado', 'dejé', 'dejaba'], a: 0, e: 'Había dejado.' },
        { q: 'Which word pair most often goes with the pluperfect?', opts: ['ya / todavía no', 'ayer / anoche', 'hoy / esta semana', 'mañana / pasado mañana'], a: 0, e: 'Ya and todavía no.' },
        { q: 'Complete: Antes de mudarnos, ___ (vivir, nosotros) en tres pisos.', opts: ['habíamos vivido', 'hemos vivido', 'vivimos', 'vivíamos'], a: 0, e: 'Habíamos vivido.' },
        { q: 'Complete: Cuando contestó, yo ya ___ (llamar, yo) tres veces.', opts: ['había llamado', 'he llamado', 'llamé', 'llamaba'], a: 0, e: 'Había llamado.' },
        { q: 'Complete: No reconocí la calle: ___ (cambiar, ellos) todo el barrio.', opts: ['habían cambiado', 'han cambiado', 'cambiaron', 'cambiaban'], a: 0, e: 'Habían cambiado.' },
        { q: 'Which tense is the flashback in a story?', opts: ['the pluperfect', 'the preterite', 'the imperfect', 'the present perfect'], a: 0, e: 'The pluperfect steps behind the story.' },
        { q: 'Complete: ¿___ (ver, vosotros) la película antes de la clase?', opts: ['Habíais visto', 'Habéis visto', 'Visteis', 'Habíais ver'], a: 0, e: 'Habíais visto.' },
        { q: 'Complete: Aquel día ___ (trabajar, yo) mucho antes de salir.', opts: ['había trabajado', 'he trabajado', 'trabajé', 'trabajaba'], a: 0, e: 'Había trabajado.' },
        { q: 'Complete: No había nadie: todos ___ (irse).', opts: ['se habían ido', 'se han ido', 'se fueron', 'se iban'], a: 0, e: 'Se habían ido.' },
        { q: 'Which is NOT pluperfect?', opts: ['hemos comido', 'habíamos comido', 'habían comido', 'había comido'], a: 0, e: 'Hemos comido is the present perfect.' }
      ]
    },
    /* ---------------------------------------------------------------- b1-12 */
    {
      slug: 'b1-12',
      title: 'Four pasts, one story',
      es: 'Los cuatro pasados',
      mins: 26,
      can: [
        'Choose between the four past tenses by asking what the verb is doing',
        'Tell a story that moves, paints, links to now and steps back',
        'Recognise the markers that decide between them',
        'Fix a sentence where the tense is doing the wrong job'
      ],
      video: { id: 'juEzRtG-bpQ', title: 'Mastering Past Tense in Spanish: 5 Tenses You Need to Learn', channel: 'BaseLang', len: '13 min' },
      sections: [
        {
          h: 'Four tenses, four jobs',
          p: ['This is the whole system on one page. Once you can name the job, the tense follows, and you stop translating from English.'],
          table: {
            head: ['Tense', 'Job', 'Example'],
            rows: [
              ['Preterite', 'the events: what happened, in order', 'Ayer <strong>fui</strong> al médico y <strong>volví</strong> a casa.'],
              ['Imperfect', 'the scene: what it was like, what used to happen', '<strong>Hacía</strong> frío y <strong>llovía</strong>.'],
              ['Present perfect', 'a period that is still open, or experience up to now', '<strong>Hoy he trabajado</strong> mucho.'],
              ['Pluperfect', 'what had happened before another past moment', 'Cuando llegué, ya <strong>se habían ido</strong>.'],
              ['(Preterite + imperfect together)', 'the interruption: a scene and an event', '<strong>Dormía</strong> cuando <strong>sonó</strong> el teléfono.']
            ]
          }
        },
        {
          h: 'A story with all four',
          p: ['Read it twice. The first time follow the story; the second, name the job of each verb in bold.'],
          examples: [
            ['**Era** un domingo de noviembre y **hacía** un frío raro para la época.', 'It was a Sunday in November and it was strangely cold for the time of year.'],
            ['**Me levanté** tarde porque la noche anterior **había dormido** mal.', 'I got up late because I had slept badly the night before.'],
            ['**Desayuné** deprisa y **salí** a comprar el pan.', 'I had breakfast quickly and went out to buy bread.'],
            ['Cuando **llegué** a la panadería, **habían cerrado** ya: el cartel decía que **abrían** a las nueve.', 'When I got to the bakery, they had already closed: the sign said they opened at nine.'],
            ['**Volví** a casa sin pan y **me di cuenta** de que **había dejado** las llaves dentro.', 'I went back home without bread and realised I had left the keys inside.'],
            ['**Llamé** a mi hermana, que **vivía** cerca, y **esperé** en el portal media hora.', 'I called my sister, who lived nearby, and waited in the entrance hall for half an hour.'],
            ['Al final **desayuné** tostadas en un bar y **decidí** que **había sido** un mal día, pero no el peor.', 'In the end I had toast in a bar and decided it had been a bad day, but not the worst.']
          ]
        },
        {
          h: 'The markers that decide',
          table: {
            head: ['Marker', 'Tense', 'Why'],
            rows: [
              ['ayer, anoche, el lunes, en 2019, hace dos años', 'preterite', 'a closed moment'],
              ['antes, siempre, todos los días, de niño, cuando era pequeño', 'imperfect', 'a habit or a scene'],
              ['hoy, esta semana, este año, últimamente, ya, todavía no, nunca, alguna vez', 'present perfect', 'an open frame'],
              ['cuando llegué, antes de que, a las diez (in a past story)', 'pluperfect', 'before another past moment']
            ]
          }
        },
        {
          h: 'The mistakes that survive to B1',
          table: {
            head: ['Wrong', 'Right', 'Why'],
            rows: [
              ['Ayer he ido al cine.', 'Ayer fui al cine.', 'Ayer is a closed moment.'],
              ['Hoy fui al médico.', 'Hoy he ido al médico.', 'Hoy is still open (in Spain).'],
              ['Cuando llegué, ya se fueron.', 'Cuando llegué, ya se habían ido.', 'Before another past moment: pluperfect.'],
              ['Cuando era niño, fui al colegio en bici. (a habit)', 'Cuando era niño, iba al colegio en bici.', 'A habit over a period: imperfect.'],
              ['Estaba en casa cuando llamaste. (as an event)', 'Estuve en casa cuando llamaste.', 'If it is a finished event, the preterite.']
            ]
          }
        },
        {
          h: 'In use',
          examples: [
            ['Este año he aprendido más que el año pasado.', 'This year I have learned more than last year.'],
            ['Cuando llegamos, la reunión ya había terminado.', 'When we arrived, the meeting had already finished.'],
            ['Antes vivíamos en el centro, pero nos mudamos porque había mucho ruido.', 'We used to live in the centre, but we moved because there was a lot of noise.'],
            ['No he visto a Marta hoy, y eso que ha venido a la oficina.', 'I have not seen Marta today, even though she has come to the office.'],
            ['Me contó que había trabajado en un circo cuando era joven.', 'He told me he had worked in a circus when he was young.']
          ]
        }
      ],
      vocab: [
        { es: 'la panadería', en: 'the bakery' },
        { es: 'el pan', en: 'the bread' },
        { es: 'el cartel', en: 'the sign' },
        { es: 'el portal', en: 'the entrance hall' },
        { es: 'la tostada', en: 'the toast' },
        { es: 'la época', en: 'the time, the season' },
        { es: 'raro', en: 'strange' },
        { es: 'deprisa', en: 'quickly' },
        { es: 'el circo', en: 'the circus' },
        { es: 'el ruido', en: 'the noise' },
        { es: 'mudarse', en: 'to move (house)' },
        { es: 'la oficina', en: 'the office' }
      ],
      ex: [
        { q: 'Complete: Ayer ___ (ir, yo) al cine.', opts: ['fui', 'he ido', 'iba', 'había ido'], a: 0, e: 'A closed moment: fui.' },
        { q: 'Complete: Hoy ___ (ir, yo) al médico.', opts: ['he ido', 'fui', 'iba', 'había ido'], a: 0, e: 'Hoy is still open: he ido.' },
        { q: 'Complete: Cuando llegué, ya ___ (irse, ellos).', opts: ['se habían ido', 'se fueron', 'se han ido', 'se iban'], a: 0, e: 'Past before past: se habían ido.' },
        { q: 'Complete: Cuando era niño, ___ (ir, yo) al colegio en bici.', opts: ['iba', 'fui', 'he ido', 'había ido'], a: 0, e: 'A habit: iba.' },
        { q: 'Complete: ___ (dormir, yo) cuando sonó el teléfono.', opts: ['Dormía', 'Dormí', 'He dormido', 'Había dormido'], a: 0, e: 'The scene: dormía.' },
        { q: 'Complete: Anoche ___ (ver, yo) una película buena.', opts: ['vi', 'he visto', 'veía', 'había visto'], a: 0, e: 'Anoche: vi.' },
        { q: 'Complete: Esta semana ___ (ver, yo) dos películas.', opts: ['he visto', 'vi', 'veía', 'había visto'], a: 0, e: 'This week: he visto.' },
        { q: 'Complete: Me dijo que ___ (trabajar, él) en un circo.', opts: ['había trabajado', 'ha trabajado', 'trabajó', 'trabajaba'], a: 0, e: 'Reported earlier past: había trabajado.' },
        { q: 'Which tense paints the scene?', opts: ['the imperfect', 'the preterite', 'the present perfect', 'the pluperfect'], a: 0, e: 'The imperfect.' },
        { q: 'Which tense steps behind the story?', opts: ['the pluperfect', 'the preterite', 'the imperfect', 'the present perfect'], a: 0, e: 'The pluperfect.' },
        { q: 'Complete: Antes ___ (vivir, nosotros) en el centro.', opts: ['vivíamos', 'vivimos', 'hemos vivido', 'habíamos vivido'], a: 0, e: 'A past habit: vivíamos.' },
        { q: 'Which sentence is wrong?', opts: ['Ayer he ido al cine.', 'Ayer fui al cine.', 'Hoy he ido al cine.', 'Esta semana he ido al cine.'], a: 0, e: 'Ayer needs the preterite.' },
        { q: 'Complete: No ___ (ver, yo) a Marta hoy.', opts: ['he visto', 'vi', 'veía', 'había visto'], a: 0, e: 'Hoy: he visto.' },
        { q: 'Complete: La reunión ya ___ (terminar) cuando llegamos.', opts: ['había terminado', 'ha terminado', 'terminó', 'terminaba'], a: 0, e: 'Había terminado.' },
        { q: 'Complete: ___ frío y llovía. (hacer)', opts: ['Hacía', 'Hizo', 'Ha hecho', 'Había hecho'], a: 0, e: 'Scene: hacía.' },
        { q: 'Complete: El año pasado ___ (aprender, yo) mucho.', opts: ['aprendí', 'he aprendido', 'aprendía', 'había aprendido'], a: 0, e: 'Aprendí.' },
        { q: 'Complete: Este año ___ (aprender, yo) más que nunca.', opts: ['he aprendido', 'aprendí', 'aprendía', 'había aprendido'], a: 0, e: 'He aprendido.' },
        { q: 'Complete: Nos mudamos porque ___ (haber) mucho ruido.', opts: ['había', 'hubo', 'ha habido', 'había habido'], a: 0, e: 'Background reason: había.' },
        { q: 'Which pair is the interruption?', opts: ['imperfect + preterite', 'preterite + preterite', 'imperfect + imperfect', 'pluperfect + imperfect'], a: 0, e: 'Imperfect scene plus preterite event.' },
        { q: 'Complete: Esa noche ___ (dormir, yo) mal y por eso me levanté tarde.', opts: ['había dormido', 'he dormido', 'dormí', 'dormía'], a: 0, e: 'Before the getting up: había dormido.' }
      ]
    }
  ]
};
