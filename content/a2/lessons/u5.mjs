export default {
  n: 5,
  name: 'Now, and how much',
  es: 'El gerundio y la comparación',
  color: 'gold',
  tint: 'rgba(240,169,59,.16)',
  blurb: 'What is happening right now, and how to compare one thing with another: bigger, better, less expensive, as good as. Three lessons on the progressive, the comparatives and the quantifiers.',
  lessons: [
    /* ---------------------------------------------------------------- a2-15 */
    {
      slug: 'a2-15',
      title: 'Right now: estar + gerundio',
      es: 'El gerundio y la perífrasis progresiva',
      mins: 22,
      can: [
        'Form the gerundio of any verb, including the irregular ones',
        'Use estar + gerundio for what is happening now',
        'Use it in the past: estaba leyendo cuando llamaste',
        'Know when Spanish uses the simple present and English would use -ing'
      ],
      video: { id: 'ntY7ziEsxpI', title: 'Understanding Present Progressive', channel: 'The Language Tutor - Spanish', len: '10 min' },
      sections: [
        {
          h: 'The -ing form is easy',
          p: ['Spanish has one gerundio, and it is built from the stem: -ando for -ar verbs, -iendo for -er and -ir. It never changes for person.'],
          table: {
            head: ['Verb', 'Gerundio', 'Meaning'],
            rows: [
              ['hablar', 'hablando', 'speaking'],
              ['comer', 'comiendo', 'eating'],
              ['vivir', 'viviendo', 'living'],
              ['estudiar', 'estudiando', 'studying'],
              ['escribir', 'escribiendo', 'writing']
            ]
          }
        },
        {
          h: 'The irregulars are about spelling',
          table: {
            head: ['Verb', 'Gerundio', 'Why'],
            rows: [
              ['leer', 'leyendo', 'i between vowels becomes y'],
              ['oír', 'oyendo', 'same'],
              ['traer', 'trayendo', 'same'],
              ['dormir', 'durmiendo', 'o becomes u'],
              ['pedir', 'pidiendo', 'e becomes i'],
              ['decir', 'diciendo', 'e becomes i'],
              ['venir', 'viniendo', 'e becomes i'],
              ['servir', 'sirviendo', 'e becomes i']
            ]
          },
          note: { kind: 'warn', title: 'Never put the gerundio on its own', body: 'Spanish does not use the gerundio as an adjective or as the subject of a sentence the way English uses -ing. <em>Reading is good</em> is <em>leer es bueno</em>, not <em>leyendo es bueno</em>. On its own it needs estar, or one of the verbs that behave like it: seguir, llevar, continuar.' }
        },
        {
          h: 'estar + gerundio: happening now',
          examples: [
            ['Estoy trabajando, llámame luego.', 'I am working, call me later.'],
            ['¿Qué estás haciendo?', 'What are you doing?'],
            ['Está lloviendo otra vez.', 'It is raining again.'],
            ['Estamos esperando el autobús.', 'We are waiting for the bus.'],
            ['Los niños están durmiendo.', 'The children are sleeping.']
          ],
          note: { kind: 'tip', title: 'Spanish uses the simple present more than English', body: 'For what is happening right now, <em>trabajo</em> and <em>estoy trabajando</em> are both correct, and the simple present is the more common of the two. The progressive stresses that it is in progress this minute: <em>ahora no, estoy trabajando</em>.' }
        },
        {
          h: 'In the past, and with other verbs',
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['Estaba leyendo cuando llamaste.', 'I was reading when you called.'],
              ['Estuvimos esperando dos horas.', 'We spent two hours waiting.'],
              ['Sigue lloviendo.', 'It is still raining.'],
              ['Llevo una hora esperando.', 'I have been waiting an hour.']
            ]
          }
        },
        {
          h: 'Where it goes wrong',
          table: {
            head: ['Wrong', 'Right', 'Why'],
            rows: [
              ['Soy trabajando', 'Estoy trabajando', 'The progressive takes estar, never ser'],
              ['Estoy trabajo', 'Estoy trabajando', 'The second verb is the gerundio'],
              ['Leyendo es bueno', 'Leer es bueno', 'The subject takes the infinitive'],
              ['Estoy sabiendo', 'Sé', 'Some verbs do not take the progressive at all: saber, querer, tener']
            ]
          }
        }
      ],
      vocab: [
        { es: 'hablando', en: 'speaking' },
        { es: 'comiendo', en: 'eating' },
        { es: 'viviendo', en: 'living' },
        { es: 'leyendo', en: 'reading' },
        { es: 'oyendo', en: 'hearing' },
        { es: 'durmiendo', en: 'sleeping' },
        { es: 'pidiendo', en: 'asking for' },
        { es: 'haciendo', en: 'doing' },
        { es: 'esperando', en: 'waiting' },
        { es: 'lloviendo', en: 'raining' },
        { es: 'sigue', en: 'it continues, still' },
        { es: 'llevar + tiempo', en: 'to have been doing for (a time)' },
        { es: 'en este momento', en: 'at the moment' },
        { es: 'ahora mismo', en: 'right now' },
        { es: 'luego', en: 'later' },
        { es: 'el momento', en: 'the moment' },
        { es: 'ocupado, ocupada', en: 'busy' },
        { es: 'el ruido', en: 'the noise' },
        { es: 'la ducha', en: 'the shower' },
        { es: 'el horno', en: 'the oven' }
      ],
      ex: [
        { q: 'What is the gerundio of <em>hablar</em>?', opts: ['hablando', 'hablido', 'hablendo', 'hablado'], a: 0 },
        { q: 'What is the gerundio of <em>comer</em>?', opts: ['comiendo', 'comando', 'comido', 'comendo'], a: 0 },
        { q: 'What is the gerundio of <em>leer</em>?', opts: ['leyendo', 'leiendo', 'leído', 'lendo'], a: 0 },
        { q: 'What is the gerundio of <em>dormir</em>?', opts: ['durmiendo', 'dormiendo', 'dormido', 'duermiendo'], a: 0 },
        { q: 'What is the gerundio of <em>pedir</em>?', opts: ['pidiendo', 'pediendo', 'pedido', 'pidido'], a: 0 },
        { q: 'Complete: ___ trabajando, llámame luego. (estar, yo)', opts: ['Estoy', 'Soy', 'Tengo', 'He'], a: 0 },
        { q: 'Complete: ¿Qué ___ haciendo? (estar, tú)', opts: ['estás', 'eres', 'tienes', 'has'], a: 0 },
        { q: 'Complete: ___ lloviendo otra vez. (estar)', opts: ['Está', 'Es', 'Hay', 'Hace'], a: 0 },
        { q: 'Complete: ___ leyendo cuando llamaste. (estar, yo)', opts: ['Estaba', 'Estuve', 'Estoy', 'Estaría'], a: 0 },
        { q: 'Which is wrong?', opts: ['Soy trabajando.', 'Estoy trabajando.', 'Está lloviendo.', 'Estamos esperando.'], a: 0 },
        { q: 'Which sentence means <em>it is still raining</em>?', opts: ['Sigue lloviendo.', 'Está llueve.', 'Llueve sigue.', 'Sigue llueve.'], a: 0 },
        { q: 'Type: <em>I am waiting for the bus</em>:', a: ['estoy esperando el autobús', 'estoy esperando el autobus'] },
        { q: 'Which verb does not take the progressive?', opts: ['saber', 'hablar', 'comer', 'esperar'], a: 0, e: 'Saber, querer and tener describe states, not actions in progress: sé, quiero, tengo.' },
        { q: 'Complete: Los niños ___ durmiendo. (estar)', opts: ['están', 'son', 'tienen', 'han'], a: 0 },
        { q: 'Which is the gerundio of <em>oír</em>?', opts: ['oyendo', 'oindo', 'oído', 'huyendo'], a: 0 },
        { q: 'Type: <em>What are you doing?</em>:', a: ['¿qué estás haciendo?', 'que estas haciendo?'] },
        { q: 'Complete: ___ una hora esperando. (llevar, yo)', opts: ['Llevo', 'Llevaba', 'Llevé', 'Llevaré'], a: 0 },
        { q: 'Which sentence is correct?', opts: ['Leer es bueno.', 'Leyendo es bueno.', 'Leído es bueno.', 'Leer está bueno.'], a: 0 },
        { q: 'Complete: Estuvimos ___ dos horas. (esperar)', opts: ['esperando', 'esperado', 'esperar', 'esperamos'], a: 0 },
        { q: 'Type: <em>She is having a shower</em>:', a: ['está duchándose', 'esta duchandose', 'se está duchando', 'se esta duchando'] }
      ],
      speak: 'Describe what is happening around you right now, out loud, in six sentences with estar + gerundio. Then describe what was happening yesterday at eight in the evening, in the same six sentences in the past. Then say them all again with the simple present and hear how much less you are stressing.'
    },

    /* ---------------------------------------------------------------- a2-16 */
    {
      slug: 'a2-16',
      title: 'Comparing: bigger, better, as good as',
      es: 'Comparativos y superlativos',
      mins: 24,
      can: [
        'Compare two things with más … que, menos … que and tan … como',
        'Use the irregulars mejor, peor, mayor, menor',
        'Form the superlative: el más caro de la tienda',
        'Compare quantities: más dinero que, tanto tiempo como'
      ],
      video: { id: 'U74ClJsbfb0', title: 'Comparatives and Superlatives in Spanish', channel: 'The Language Tutor - Spanish', len: '16 min' },
      sections: [
        {
          h: 'Three patterns, and that is all',
          table: {
            head: ['Pattern', 'Spanish', 'English'],
            rows: [
              ['more … than', 'más + adjective + que', 'Este coche es más caro que el otro.'],
              ['less … than', 'menos + adjective + que', 'Es menos caro que el mío.'],
              ['as … as', 'tan + adjective + como', 'Es tan rápido como el tuyo.']
            ]
          },
          note: { kind: 'warn', title: 'que and como are not interchangeable', body: 'Comparison of difference takes <em>que</em>: más … que, menos … que. Comparison of equality takes <em>como</em>: tan … como. <em>Más … como</em> does not exist.' }
        },
        {
          h: 'The four irregulars',
          table: {
            head: ['Adjective', 'Comparative', 'Example'],
            rows: [
              ['bueno', 'mejor', 'Este vino es mejor.'],
              ['malo', 'peor', 'El tiempo es peor hoy.'],
              ['grande', 'mayor', 'Mi hermano es mayor. (older)'],
              ['pequeño', 'menor', 'Mi hermana es menor. (younger)']
            ]
          },
          note: { kind: 'tip', title: 'mayor and menor are about age', body: 'For size, <em>más grande</em> and <em>más pequeño</em> are normal. <em>Mayor</em> and <em>menor</em> are for age, and for people they are the usual way to say older and younger: <em>mi hermano mayor</em>.' }
        },
        {
          h: 'The superlative',
          p: ['The superlative is the comparison with a definite article in front: el más, la menos, and de for the group.'],
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['Es el más caro de la tienda.', 'It is the most expensive in the shop.'],
              ['Es la mejor de todas.', 'She is the best of all.'],
              ['Son los menos rápidos del equipo.', 'They are the least fast on the team.'],
              ['Es el peor restaurante de la ciudad.', 'It is the worst restaurant in the city.']
            ]
          }
        },
        {
          h: 'Comparing quantities',
          table: {
            head: ['Pattern', 'Spanish', 'Note'],
            rows: [
              ['more … than', 'más + noun + que', 'Tengo más dinero que tú.'],
              ['less … than', 'menos + noun + que', 'Trabajo menos horas que antes.'],
              ['as much … as', 'tanto / tanta / tantos / tantas + noun + como', 'Tengo tanto tiempo como tú.'],
              ['as many … as', 'tantos + noun + como', 'Hay tantos coches como antes.']
            ]
          },
          note: { kind: 'warn', title: 'tanto agrees with the noun', body: 'Tanto is an adjective here, so it changes: <em>tanto dinero</em>, <em>tanta agua</em>, <em>tantos libros</em>, <em>tantas sillas</em>. Tan, with no -to, only goes before an adjective: <em>tan caro como</em>.' }
        },
        {
          h: 'Everyday comparisons',
          examples: [
            ['Madrid es más grande que Sevilla.', 'Madrid is bigger than Seville.'],
            ['Este piso es menos caro que el otro, pero es más pequeño.', 'This flat is less expensive than the other one, but it is smaller.'],
            ['Mi hermana es tan alta como yo.', 'My sister is as tall as me.'],
            ['Hoy hace mejor tiempo que ayer.', 'The weather is better today than yesterday.'],
            ['Cada vez hablo más español y menos inglés.', 'I speak more and more Spanish and less and less English.']
          ]
        }
      ],
      vocab: [
        { es: 'más … que', en: 'more … than' },
        { es: 'menos … que', en: 'less … than' },
        { es: 'tan … como', en: 'as … as' },
        { es: 'mejor', en: 'better' },
        { es: 'peor', en: 'worse' },
        { es: 'mayor', en: 'older' },
        { es: 'menor', en: 'younger' },
        { es: 'el más', en: 'the most' },
        { es: 'el menos', en: 'the least' },
        { es: 'tanto, tanta', en: 'as much' },
        { es: 'tantos, tantas', en: 'as many' },
        { es: 'cada vez más', en: 'more and more' },
        { es: 'el equipo', en: 'the team' },
        { es: 'la tienda', en: 'the shop' },
        { es: 'el tiempo', en: 'the weather, time' },
        { es: 'barato, barata', en: 'cheap' },
        { es: 'caro, cara', en: 'expensive' },
        { es: 'rápido, rápida', en: 'fast' },
        { es: 'lento, lenta', en: 'slow' },
        { es: 'igual', en: 'the same, equal' }
      ],
      ex: [
        { q: 'Complete: Este coche es ___ caro que el otro. (more)', opts: ['más', 'menos', 'tan', 'muy'], a: 0 },
        { q: 'Complete: Es ___ rápido como el tuyo. (as)', opts: ['tan', 'más', 'menos', 'muy'], a: 0 },
        { q: 'Complete: Es menos caro ___ el mío. (than)', opts: ['que', 'como', 'de', 'a'], a: 0 },
        { q: 'Which is the comparative of <em>bueno</em>?', opts: ['mejor', 'más bueno', 'buenísimo', 'muy bueno'], a: 0 },
        { q: 'Which is the comparative of <em>malo</em>?', opts: ['peor', 'más malo', 'malísimo', 'muy malo'], a: 0 },
        { q: 'What does <em>mi hermano mayor</em> mean?', opts: ['my older brother', 'my big brother in size', 'my younger brother', 'my uncle'], a: 0 },
        { q: 'Complete: Es el más caro ___ la tienda.', opts: ['de', 'que', 'en', 'a'], a: 0, e: 'The superlative takes de for the group: el más caro de la tienda.' },
        { q: 'Complete: Tengo ___ dinero que tú. (more)', opts: ['más', 'tan', 'menos', 'muy'], a: 0 },
        { q: 'Complete: Tengo ___ tiempo como tú. (as much)', opts: ['tanto', 'tan', 'tantos', 'más'], a: 0 },
        { q: 'Complete: Hay ___ coches como antes. (as many)', opts: ['tantos', 'tanto', 'tan', 'más'], a: 0 },
        { q: 'Which is wrong?', opts: ['más caro como', 'más caro que', 'tan caro como', 'menos caro que'], a: 0 },
        { q: 'Type: <em>Madrid is bigger than Seville</em>:', a: ['madrid es más grande que sevilla', 'madrid es mas grande que sevilla'] },
        { q: 'Complete: Mi hermana es ___ alta como yo. (as)', opts: ['tan', 'tanto', 'más', 'muy'], a: 0 },
        { q: 'Which means <em>the worst restaurant</em>?', opts: ['el peor restaurante', 'el más malo restaurante', 'el restaurante peor', 'el muy malo restaurante'], a: 0 },
        { q: 'Complete: Cada vez hablo ___ español. (more and more)', opts: ['más', 'menos', 'tan', 'muy'], a: 0 },
        { q: 'Type: <em>This flat is less expensive than the other one</em>:', a: ['este piso es menos caro que el otro'] },
        { q: 'Which form agrees with <em>agua</em>?', opts: ['tanta', 'tanto', 'tantos', 'tan'], a: 0 },
        { q: 'Complete: Hoy hace ___ tiempo que ayer. (better)', opts: ['mejor', 'más bueno', 'bueno', 'muy bueno'], a: 0 },
        { q: 'Which is the superlative?', opts: ['Es la mejor de todas.', 'Es mejor que las otras.', 'Es tan buena como las otras.', 'Es muy buena.'], a: 0 },
        { q: 'Type: <em>I work fewer hours than before</em>:', a: ['trabajo menos horas que antes'] }
      ],
      speak: 'Compare three things you own out loud, using más … que, menos … que and tan … como once each. Then pick the best of the three and say why, with a superlative and de. Then compare two cities you know.'
    },

    /* ---------------------------------------------------------------- a2-17 */
    {
      slug: 'a2-17',
      title: 'How much: muy, mucho, demasiado, suficiente',
      es: 'Cuantificadores',
      mins: 22,
      can: [
        'Tell muy from mucho, and know why they never appear together',
        'Use demasiado, suficiente, bastante and poco',
        'Make todo agree with what it describes',
        'Say too much, enough and not enough without translating from English'
      ],
      video: { id: 'utI9I-p09cg', title: 'Muy vs Mucho: Their Different Uses in Spanish', channel: 'Professor Jason Spanish and Portuguese', len: '9 min' },
      sections: [
        {
          h: 'muy or mucho: the one rule',
          p: ['Muy goes before an adjective or an adverb. Mucho goes before a noun, or after a verb. They never appear together.'],
          table: {
            head: ['Spanish', 'English', 'Why'],
            rows: [
              ['Es muy caro.', 'It is very expensive.', 'muy + adjective'],
              ['Trabaja mucho.', 'He works a lot.', 'mucho after the verb'],
              ['Tiene muchos amigos.', 'He has a lot of friends.', 'mucho + noun, and it agrees'],
              ['Es muy mucho caro', '—', 'never: one or the other']
            ]
          },
          note: { kind: 'warn', title: 'mucho agrees, muy does not', body: 'Before a noun, mucho behaves like an adjective: <em>mucho dinero</em>, <em>mucha agua</em>, <em>muchos libros</em>, <em>muchas sillas</em>. Muy never changes.' }
        },
        {
          h: 'Too much, enough, quite a lot, a little',
          table: {
            head: ['Spanish', 'English', 'Note'],
            rows: [
              ['demasiado', 'too much, too many', 'agrees: demasiado ruido, demasiadas personas'],
              ['suficiente', 'enough', 'one form for both genders'],
              ['bastante', 'quite a lot, enough', 'softer than suficiente'],
              ['poco', 'little, not much', 'agrees: poco tiempo, pocas ideas'],
              ['un poco de', 'a little', 'un poco de agua']
            ]
          }
        },
        {
          h: 'todo and todos',
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['todo el día', 'all day'],
              ['todos los días', 'every day'],
              ['todo el mundo', 'everybody'],
              ['todas las mañanas', 'every morning'],
              ['Todo está bien.', 'Everything is fine.']
            ]
          },
          note: { kind: 'tip', title: 'todo el día, not todo día', body: 'For "all day" Spanish needs the article: <em>todo el día</em>, <em>toda la noche</em>. Without it, <em>todo día</em> is not Spanish.' }
        },
        {
          h: 'Enough, too much, not enough in a sentence',
          examples: [
            ['Hay demasiada gente en el metro.', 'There are too many people on the metro.'],
            ['No tengo suficiente tiempo.', 'I do not have enough time.'],
            ['Tengo bastante trabajo esta semana.', 'I have quite a lot of work this week.'],
            ['Hace demasiado calor para andar.', 'It is too hot to walk.'],
            ['Trabajo todos los días y estoy muy cansado.', 'I work every day and I am very tired.'],
            ['No como suficiente fruta.', 'I do not eat enough fruit.']
          ]
        },
        {
          h: 'The three that go wrong',
          table: {
            head: ['Wrong', 'Right', 'Why'],
            rows: [
              ['Es muy mucho caro', 'Es muy caro', 'One or the other, never both'],
              ['Tengo muchos dinero', 'Tengo mucho dinero', 'Dinero is singular masculine'],
              ['Trabajo todo día', 'Trabajo todo el día', 'The article is required'],
              ['Es muy mejor', 'Es mucho mejor', 'Comparatives take mucho, not muy']
            ]
          }
        }
      ],
      vocab: [
        { es: 'muy', en: 'very' },
        { es: 'mucho', en: 'a lot, much' },
        { es: 'demasiado', en: 'too much' },
        { es: 'suficiente', en: 'enough' },
        { es: 'bastante', en: 'quite a lot, enough' },
        { es: 'poco', en: 'little, not much' },
        { es: 'un poco de', en: 'a little' },
        { es: 'todo el día', en: 'all day' },
        { es: 'todos los días', en: 'every day' },
        { es: 'todo el mundo', en: 'everybody' },
        { es: 'la gente', en: 'people' },
        { es: 'el ruido', en: 'the noise' },
        { es: 'la fruta', en: 'the fruit' },
        { es: 'el trabajo', en: 'the work' },
        { es: 'cansado, cansada', en: 'tired' },
        { es: 'el metro', en: 'the metro' },
        { es: 'la semana', en: 'the week' },
        { es: 'el calor', en: 'the heat' },
        { es: 'andando', en: 'walking' },
        { es: 'demasiadas personas', en: 'too many people' }
      ],
      ex: [
        { q: 'Complete: Es ___ caro. (very)', opts: ['muy', 'mucho', 'mucha', 'muchos'], a: 0 },
        { q: 'Complete: Trabaja ___. (a lot)', opts: ['mucho', 'muy', 'mucha', 'muchos'], a: 0 },
        { q: 'Complete: Tiene ___ amigos. (a lot of)', opts: ['muchos', 'muy', 'mucho', 'mucha'], a: 0 },
        { q: 'Which is wrong?', opts: ['Es muy mucho caro.', 'Es muy caro.', 'Trabaja mucho.', 'Tiene muchos amigos.'], a: 0 },
        { q: 'Complete: Tengo ___ dinero. (a lot of)', opts: ['mucho', 'mucha', 'muy', 'muchos'], a: 0 },
        { q: 'Complete: Hay ___ gente en el metro. (too many)', opts: ['demasiada', 'demasiado', 'demasiados', 'muy'], a: 0 },
        { q: 'Complete: No tengo ___ tiempo. (enough)', opts: ['suficiente', 'suficientes', 'muy', 'demasiado'], a: 0 },
        { q: 'Complete: Trabajo ___ el día. (all)', opts: ['todo', 'toda', 'todos', 'todas'], a: 0 },
        { q: 'Complete: Voy al gimnasio ___ los días. (every)', opts: ['todos', 'todo', 'toda', 'todas'], a: 0 },
        { q: 'Which is correct for <em>a little water</em>?', opts: ['un poco de agua', 'un poco agua', 'poco de agua', 'una poco de agua'], a: 0 },
        { q: 'Complete: Hace ___ calor para andar. (too much)', opts: ['demasiado', 'demasiada', 'muy', 'mucho'], a: 0 },
        { q: 'Type: <em>I am very tired</em>:', a: ['estoy muy cansado', 'estoy muy cansada'] },
        { q: 'Which is correct?', opts: ['Es mucho mejor.', 'Es muy mejor.', 'Es muy más mejor.', 'Es mucho más mejor.'], a: 0 },
        { q: 'Complete: ___ el mundo lo sabe. (everybody)', opts: ['Todo', 'Toda', 'Todos', 'Todas'], a: 0 },
        { q: 'Type: <em>I do not eat enough fruit</em>:', a: ['no como suficiente fruta'] },
        { q: 'Complete: Tengo ___ trabajo esta semana. (quite a lot of)', opts: ['bastante', 'muy', 'tan', 'poco'], a: 0 },
        { q: 'Which agrees with <em>personas</em>?', opts: ['demasiadas', 'demasiado', 'demasiada', 'muy'], a: 0 },
        { q: 'Complete: No bebo ___ café. (much)', opts: ['mucho', 'muy', 'mucha', 'muchos'], a: 0 },
        { q: 'Type: <em>There is too much noise</em>:', a: ['hay demasiado ruido'] },
        { q: 'Which sentence means <em>all morning</em>?', opts: ['toda la mañana', 'todo la mañana', 'toda mañana', 'todos la mañana'], a: 0 }
      ],
      speak: 'Describe your week out loud in six sentences, using muy twice, mucho twice, demasiado once, suficiente once and todos los días once. Then say the same six things about last month, in the past.'
    }
  ]
};
