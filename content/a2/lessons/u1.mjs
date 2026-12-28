export default {
  n: 1,
  name: 'The story past',
  es: 'El pretérito indefinido',
  color: 'gold',
  tint: 'rgba(240,169,59,.16)',
  blurb: 'A1 taught you to talk about now and about the last few days. A2 starts where a story starts: the tense that says this happened, then this, and then that. Four lessons on the preterite, and a review that uses it.',
  lessons: [
    /* ---------------------------------------------------------------- a2-01 */
    {
      slug: 'a2-01',
      title: 'The past that finished: regular verbs',
      es: 'El pretérito indefinido regular',
      mins: 26,
      can: [
        'Conjugate any regular verb in the preterite, all six forms',
        'Use the preterite for actions finished at a known moment',
        'Recognise the time markers that force the preterite',
        'Handle the small spelling changes in the yo form: llegué, toqué, empecé'
      ],
      video: { id: 'mbofi13BLUY', title: 'Spanish Preterite: Master The Simple Past Tense', channel: 'BaseLang', len: '11 min' },
      sections: [
        {
          h: 'A tense for finished things',
          p: [
            'Spanish has more than one past. The one this unit is about says: it happened, it finished, and it is over. <em>Ayer trabajé hasta las diez</em> is a finished day. It is not a description of what things were like, and it is not something that carries on into today.',
            'English usually uses the simple past for this: I worked, I ate, I went. Spanish uses the preterite, and it is the tense a story is told in.'
          ],
          note: { kind: 'tip', title: 'One decision at a time', body: 'For now, do not worry about the other past tense. Unit 2 teaches the imperfect and the difference between them. This unit is only: a finished action, at a finished time.' }
        },
        {
          h: 'The three sets of endings',
          p: ['The good news is that the preterite is regular for almost every verb you already know. The endings carry the accent, and the accent is what tells you who did it.'],
          table: {
            head: ['', '-ar: hablar', '-er: comer', '-ir: vivir'],
            rows: [
              ['yo', 'hablé', 'comí', 'viví'],
              ['tú', 'hablaste', 'comiste', 'viviste'],
              ['él / ella / usted', 'habló', 'comió', 'vivió'],
              ['nosotros', 'hablamos', 'comimos', 'vivimos'],
              ['vosotros', 'hablasteis', 'comisteis', 'vivisteis'],
              ['ellos / ustedes', 'hablaron', 'comieron', 'vivieron']
            ]
          },
          note: { kind: 'warn', title: 'The accents are the subject', body: '<em>Hablo</em> is I speak. <em>Habló</em> is he spoke. <em>Hable</em> is a command or a subjunctive, and <em>hablé</em> is I spoke. The accent is not decoration: it is the only thing separating three different sentences.' }
        },
        {
          h: 'Time markers that force it',
          p: ['If the sentence says when it happened, and that moment is over, use the preterite. These are the markers you will hear most.'],
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['ayer', 'yesterday'],
              ['anteayer', 'the day before yesterday'],
              ['anoche', 'last night'],
              ['el lunes / el martes', 'on Monday / on Tuesday (the one just gone)'],
              ['la semana pasada', 'last week'],
              ['el mes pasado / el año pasado', 'last month / last year'],
              ['hace dos años', 'two years ago'],
              ['en 2019', 'in 2019'],
              ['entonces', 'then, at that time']
            ]
          }
        },
        {
          h: 'The small spelling changes in yo',
          p: ['Three groups of verbs change a letter in the first person only, to keep the sound the same. They are regular everywhere else.'],
          table: {
            head: ['Verb', 'yo', 'Why'],
            rows: [
              ['llegar', 'llegué', 'gu keeps the hard g'],
              ['tocar', 'toqué', 'qu keeps the hard k'],
              ['empezar', 'empecé', 'c keeps the soft sound before e'],
              ['leer', 'leí', 'the accent splits the vowels'],
              ['oír', 'oí', 'same, and oír is irregular elsewhere'],
              ['dormir', 'dormí', '-ir verbs with a stem change keep o in the preterite']
            ]
          }
        },
        {
          h: 'A finished day',
          examples: [
            ['Ayer llegué a casa a las diez y cené solo.', 'Yesterday I got home at ten and had dinner alone.'],
            ['La semana pasada trabajé mucho y no descansé nada.', 'Last week I worked a lot and did not rest at all.'],
            ['El año pasado vivimos en El Cairo y viajamos a Luxor dos veces.', 'Last year we lived in Cairo and travelled to Luxor twice.'],
            ['Anoche comimos con mis padres y volvimos tarde.', 'Last night we ate with my parents and came back late.']
          ]
        }
      ],
      vocab: [
        { es: 'ayer', en: 'yesterday' },
        { es: 'anteayer', en: 'the day before yesterday' },
        { es: 'anoche', en: 'last night' },
        { es: 'la semana pasada', en: 'last week' },
        { es: 'el mes pasado', en: 'last month' },
        { es: 'el año pasado', en: 'last year' },
        { es: 'hace dos años', en: 'two years ago' },
        { es: 'entonces', en: 'then, at that time' },
        { es: 'llegar', en: 'to arrive', say: 'lle-GAR' },
        { es: 'volver', en: 'to come back' },
        { es: 'terminar', en: 'to finish' },
        { es: 'empezar', en: 'to begin' },
        { es: 'aprobar', en: 'to pass (an exam)' },
        { es: 'suspender', en: 'to fail (an exam)' },
        { es: 'la boda', en: 'the wedding' },
        { es: 'la fiesta', en: 'the party' },
        { es: 'el viaje', en: 'the trip' },
        { es: 'el examen', en: 'the exam' },
        { es: 'trabajar', en: 'to work' },
        { es: 'descansar', en: 'to rest' },
        { es: 'cenar', en: 'to have dinner' },
        { es: 'viajar', en: 'to travel' }
      ],
      ex: [
        { q: 'Complete: Ayer ___ hasta las diez. (trabajar, yo)', opts: ['trabajé', 'trabajo', 'trabajaba', 'trabajaré'], a: 0 },
        { q: 'Complete: Anoche ___ con mis padres. (cenar, nosotros)', opts: ['cenamos', 'cenábamos', 'cenaremos', 'cenan'], a: 0, e: 'Cenamos is the same form in the present and the preterite. The marker anoche settles which one it is.' },
        { q: 'Complete: El año pasado ___ en El Cairo. (vivir, nosotros)', opts: ['vivimos', 'vivíamos', 'viviremos', 'viven'], a: 0 },
        { q: 'Complete: ¿___ tú el examen? (aprobar)', opts: ['Aprobaste', 'Aprobaste? no', 'Apruebas', 'Aprobarás'], a: 0 },
        { q: 'What is the yo form of <em>llegar</em> in the preterite?', opts: ['llegué', 'llegé', 'lleguí', 'llegó'], a: 0, e: 'Llegué, with a u to keep the hard g sound.' },
        { q: 'What is the yo form of <em>empezar</em> in the preterite?', opts: ['empecé', 'empezé', 'empezó', 'empiezo'], a: 0, e: 'Z becomes c before e: empecé.' },
        { q: 'Complete: Ellos ___ a las ocho. (llegar)', opts: ['llegaron', 'llegan', 'llegaban', 'llegarán'], a: 0 },
        { q: 'Which ending belongs to <em>tú</em> in -ar verbs?', opts: ['-aste', '-iste', '-ó', '-aron'], a: 0 },
        { q: 'Which ending belongs to <em>nosotros</em> in -ir verbs?', opts: ['-imos', '-amos', '-emos', '-ieron'], a: 0 },
        { q: 'Type: <em>I worked all day</em>:', a: ['trabajé todo el día', 'trabaje todo el dia'] },
        { q: 'Type: <em>We travelled to Luxor last year</em>:', a: ['viajamos a luxor el año pasado', 'viajamos a luxor el ano pasado'] },
        { q: 'Which sentence means <em>he spoke</em>?', opts: ['Habló.', 'Hablo.', 'Habló? no', 'Hablé.'], a: 0, e: 'Habló with the accent on the o is he spoke. Hablo is I speak, hablé is I spoke.' },
        { q: 'Complete: ___ la puerta y entré. (tocar, yo)', opts: ['Toqué', 'Toce', 'Toco', 'Toqué? no'], a: 0, e: 'Tocar becomes toqué in the yo form.' },
        { q: 'Which marker does not belong with the preterite?', opts: ['todos los días', 'ayer', 'la semana pasada', 'anoche'], a: 0, e: 'Todos los días is a habit, which is the imperfect. The other three are finished time.' },
        { q: 'Complete: ¿Dónde ___ anoche? (estar, tú)', opts: ['estuviste', 'estuviste? no', 'estás', 'estarás'], a: 0, e: 'Estar is irregular in the preterite and comes in lesson 2. The form is estuviste.' },
        { q: 'Type: <em>I got home late last night</em>:', a: ['llegué a casa tarde anoche', 'llegue a casa tarde anoche'] },
        { q: 'Complete: Ellas ___ toda la tarde. (estudiar)', opts: ['estudiaron', 'estudian', 'estudiaban', 'estudiarán'], a: 0 },
        { q: 'Complete: Vosotros ___ a la fiesta. (llegar)', opts: ['llegasteis', 'llegaron', 'llegáis', 'llegabais'], a: 0 },
        { q: 'What does <em>hace dos años</em> mean?', opts: ['two years ago', 'in two years', 'for two years', 'every two years'], a: 0 },
        { q: 'Type: <em>She finished at nine</em>:', a: ['terminó a las nueve', 'termino a las nueve'] }
      ],
      speak: 'Say five things you did yesterday, out loud, each with a time or a marker: me levanté, trabajé, comí, volví, cené. Then say three things you did last year. Do not look at the page while you speak.'
    },

    /* ---------------------------------------------------------------- a2-02 */
    {
      slug: 'a2-02',
      title: 'The irregulars: tuve, hice, estuve, pude',
      es: 'Pretéritos irregulares fuertes',
      mins: 28,
      can: [
        'Conjugate the strong preterites: tener, estar, hacer, poder, poner, saber, querer, venir, decir, traer',
        'Know why these forms carry no accent',
        'Use querer and poder in the past without confusing them with the present',
        'Say what you had to do, what you did and what you could not do'
      ],
      video: { id: 'XVDChXc_Cyg', title: 'Unlock Spanish irregular preterite verbs with these simple hacks', channel: 'Spanish with James', len: '16 min' },
      sections: [
        {
          h: 'One change, then regular endings',
          p: [
            'These verbs change the stem once and then take a single set of endings, the same for -ar and -ir verbs: <strong>-e, -iste, -o, -imos, -isteis, -ieron</strong>. Learn the stem and the endings do the rest.',
            'The endings have no accent, which is the giveaway: <em>tuve</em> not <em>tuvé</em>, <em>hice</em> not <em>hicé</em>. If you are writing an accent on one of these, it is wrong.'
          ],
          table: {
            head: ['Verb', 'Stem', 'yo', 'él / ella'],
            rows: [
              ['tener', 'tuv-', 'tuve', 'tuvo'],
              ['estar', 'estuv-', 'estuve', 'estuvo'],
              ['hacer', 'hic-', 'hice', 'hizo'],
              ['poder', 'pud-', 'pude', 'pudo'],
              ['poner', 'pus-', 'puse', 'puso'],
              ['saber', 'sup-', 'supe', 'supo'],
              ['querer', 'quis-', 'quise', 'quiso'],
              ['venir', 'vin-', 'vine', 'vino'],
              ['decir', 'dij-', 'dije', 'dijo'],
              ['traer', 'traj-', 'traje', 'trajo']
            ]
          },
          note: { kind: 'warn', title: 'hizo, not hico', body: 'Hacer keeps a z in the third person: <em>hizo</em>. The same happens with decir, <em>dijo</em>, and traer, <em>trajo</em>. The j forms also drop the i in the third person plural: <em>dijeron</em>, <em>trajeron</em>.' }
        },
        {
          h: 'What they mean in the past',
          p: ['Four of these change meaning slightly when they move into the preterite, and the change matters in conversation.'],
          table: {
            head: ['Verb', 'Present', 'Preterite'],
            rows: [
              ['querer', 'quiero, I want', 'quise, I tried to / I decided to; no quise, I refused'],
              ['poder', 'puedo, I can', 'pude, I managed to; no pude, I could not'],
              ['saber', 'sé, I know', 'supe, I found out'],
              ['conocer', 'conozco, I know (a person)', 'conocí, I met']
            ]
          }
        },
        {
          h: 'Saying what you had to do',
          examples: [
            ['Tuve que trabajar el sábado.', 'I had to work on Saturday.'],
            ['No pude dormir y me levanté a las cinco.', 'I could not sleep and I got up at five.'],
            ['Quise llamarte, pero no tuve tiempo.', 'I tried to call you, but I did not have time.'],
            ['¿Supiste algo de Ana? — Sí, supe ayer que se mudó.', 'Did you hear from Ana? — Yes, I found out yesterday that she moved.'],
            ['Hice la compra, puse la mesa y no hice nada más.', 'I did the shopping, set the table and did nothing else.']
          ]
        },
        {
          h: 'The forms in full',
          table: {
            head: ['', 'tener', 'hacer', 'ir'],
            rows: [
              ['yo', 'tuve', 'hice', 'fui'],
              ['tú', 'tuviste', 'hiciste', 'fuiste'],
              ['él / ella', 'tuvo', 'hizo', 'fue'],
              ['nosotros', 'tuvimos', 'hicimos', 'fuimos'],
              ['vosotros', 'tuvisteis', 'hicisteis', 'fuisteis'],
              ['ellos', 'tuvieron', 'hicieron', 'fueron']
            ]
          },
          note: { kind: 'tip', title: 'ir and ser are the same word', body: 'Fui means I went and I was. Context decides: <em>fui al cine</em> is I went to the cinema, <em>fui profesor</em> is I was a teacher. Lesson 3 takes this apart.' }
        }
      ],
      vocab: [
        { es: 'tuve que', en: 'I had to' },
        { es: 'no pude', en: 'I could not, I failed to' },
        { es: 'quise', en: 'I tried to, I decided to' },
        { es: 'supe', en: 'I found out' },
        { es: 'conocí', en: 'I met' },
        { es: 'hice', en: 'I did, I made' },
        { es: 'puse', en: 'I put' },
        { es: 'vine', en: 'I came' },
        { es: 'dije', en: 'I said' },
        { es: 'traje', en: 'I brought' },
        { es: 'estuve', en: 'I was (somewhere, for a time)' },
        { es: 'el sábado', en: 'Saturday (the one just gone)' },
        { es: 'el fin de semana', en: 'the weekend' },
        { es: 'la reunión', en: 'the meeting' },
        { es: 'el mensaje', en: 'the message' },
        { es: 'la noticia', en: 'the news' },
        { es: 'mudarse', en: 'to move (house)' },
        { es: 'olvidar', en: 'to forget' },
        { es: 'perder', en: 'to lose, to miss' },
        { es: 'el tiempo', en: 'time, weather' }
      ],
      ex: [
        { q: 'Complete: Ayer ___ que trabajar. (tener, yo)', opts: ['tuve', 'tenía', 'tengo', 'tendré'], a: 0 },
        { q: 'Complete: ¿Qué ___ anoche? (hacer, tú)', opts: ['hiciste', 'haces', 'hacías', 'harás'], a: 0 },
        { q: 'Complete: No ___ dormir. (poder, yo)', opts: ['pude', 'puedo', 'podía', 'podré'], a: 0 },
        { q: 'Complete: Ella ___ la mesa. (poner)', opts: ['puso', 'pone', 'ponía', 'pondrá'], a: 0 },
        { q: 'Complete: Ellos ___ a la fiesta. (venir)', opts: ['vinieron', 'vienen', 'venían', 'vendrán'], a: 0 },
        { q: 'Complete: Yo ___ la verdad. (decir)', opts: ['dije', 'digo', 'decía', 'diré'], a: 0 },
        { q: 'Which form is correct?', opts: ['hizo', 'hico', 'hizó', 'hició'], a: 0, e: 'Hacer keeps the z: hizo.' },
        { q: 'What does <em>no quise ir</em> mean?', opts: ['I refused to go', 'I did not want to go, but went', 'I could not go', 'I did not go often'], a: 0, e: 'In the preterite, querer negated is a refusal: I refused, I decided not to.' },
        { q: 'What does <em>supe</em> mean?', opts: ['I found out', 'I knew', 'I know', 'I will know'], a: 0, e: 'Saber in the preterite is the moment of learning: I found out.' },
        { q: 'Type: <em>I had to work on Saturday</em>:', a: ['tuve que trabajar el sábado', 'tuve que trabajar el sabado'] },
        { q: 'Type: <em>We could not come</em>:', a: ['no pudimos venir'] },
        { q: 'Complete: ¿Dónde ___ ayer? (estar, tú)', opts: ['estuviste', 'estás', 'estabas', 'estarás'], a: 0 },
        { q: 'Which pair has no accent?', opts: ['tuve / tuvo', 'hablé / habló', 'comí / comió', 'llegué / llegó'], a: 0, e: 'Strong preterites carry no written accent. The regular ones do.' },
        { q: 'Complete: Ellos ___ que volver. (tener)', opts: ['tuvieron', 'tienen', 'tenían', 'tendrán'], a: 0 },
        { q: 'What does <em>conocí a Marta</em> mean?', opts: ['I met Marta', 'I knew Marta', 'I know Marta', 'I will meet Marta'], a: 0 },
        { q: 'Complete: Nosotros ___ la compra juntos. (hacer)', opts: ['hicimos', 'hacemos', 'hacíamos', 'haremos'], a: 0 },
        { q: 'Type: <em>I tried to call you</em>:', a: ['quise llamarte', 'quise llamar te', 'intenté llamarte', 'intente llamarte'] },
        { q: 'Complete: ___ un mensaje y lo perdí. (traer, yo)', opts: ['Traje', 'Traigo', 'Traía', 'Traeré'], a: 0 },
        { q: 'Complete: Ella ___ la noticia ayer. (saber)', opts: ['supo', 'sabe', 'sabía', 'sabrá'], a: 0 },
        { q: 'Which sentence is wrong?', opts: ['Ayer tuvé que salir.', 'Ayer tuve que salir.', 'Ayer no pude salir.', 'Ayer hice la compra.'], a: 0, e: 'Tuve has no accent. Tuvé does not exist.' }
      ],
      speak: 'Tell the story of last weekend out loud in six sentences, using at least four of these verbs in the preterite: tuve que, pude, no pude, hice, puse, vine, dije, estuve. Then repeat it, changing I to she.'
    },

    /* ---------------------------------------------------------------- a2-03 */
    {
      slug: 'a2-03',
      title: 'fui, fui, fui: ser, ir, dar and ver',
      es: 'Ser, ir, dar y ver en pasado',
      mins: 24,
      can: [
        'Use fui / fuiste / fue for both ir and ser, and tell them apart from context',
        'Conjugate dar and ver in the preterite',
        'Say where you went and what it was like in the same sentence',
        'Read a short account in the past and understand who did what'
      ],
      video: { id: 'IXJACzqnhfo', title: 'Understanding SER and IR Verbs in Past Tense', channel: 'The Language Tutor - Spanish', len: '8 min' },
      sections: [
        {
          h: 'One set of forms, two verbs',
          p: [
            '<em>Ir</em> and <em>ser</em> are identical in the preterite. Nothing in the form tells you which verb it is; the rest of the sentence does. This looks like a problem and turns out not to be one, because a sentence about going somewhere contains a destination and a sentence about being something contains a description.'
          ],
          table: {
            head: ['', 'ir (to go)', 'ser (to be)'],
            rows: [
              ['yo', 'fui', 'fui'],
              ['tú', 'fuiste', 'fuiste'],
              ['él / ella / usted', 'fue', 'fue'],
              ['nosotros', 'fuimos', 'fuimos'],
              ['vosotros', 'fuisteis', 'fuisteis'],
              ['ellos / ustedes', 'fueron', 'fueron']
            ]
          },
          note: { kind: 'tip', title: 'How to tell them apart', body: '<em>Fui al cine</em>: after fui comes a, and then a place, so it is ir. <em>Fui profesor</em>: after fui comes a job or an adjective, with no a, so it is ser. <em>Fue una fiesta</em> is ser. <em>Fue a la fiesta</em> is ir.' }
        },
        {
          h: 'dar and ver',
          p: ['Two more that do not follow the regular pattern, and both are everywhere.'],
          table: {
            head: ['', 'dar (to give)', 'ver (to see)'],
            rows: [
              ['yo', 'di', 'vi'],
              ['tú', 'diste', 'viste'],
              ['él / ella / usted', 'dio', 'vio'],
              ['nosotros', 'dimos', 'vimos'],
              ['vosotros', 'disteis', 'visteis'],
              ['ellos / ustedes', 'dieron', 'vieron']
            ]
          },
          note: { kind: 'warn', title: 'dio and vio, no accent', body: 'Both are one syllable and carry no written accent: <em>dio</em>, <em>vio</em>. Writing <em>dió</em> or <em>vió</em> is a common mistake and it is wrong.' }
        },
        {
          h: 'A day out, in the past',
          examples: [
            ['El sábado fuimos a la playa. Fue un día perfecto.', 'On Saturday we went to the beach. It was a perfect day.'],
            ['Fui con mi hermano y su mujer.', 'I went with my brother and his wife.'],
            ['Vimos el mar desde el tren y no dijimos nada.', 'We saw the sea from the train and said nothing.'],
            ['Le di un regalo a mi madre y ella me dio las gracias.', 'I gave my mother a present and she thanked me.'],
            ['¿Fuiste tú el que llamó? — Sí, fui yo.', 'Was it you who called? — Yes, it was me.']
          ]
        },
        {
          h: 'Reading: a short account',
          p: ['Read this twice. The first time, follow what happened. The second time, notice which <em>fui</em> is ir and which is ser.'],
          examples: [
            ['El año pasado fui a Sevilla por trabajo. Fue un viaje corto: llegué el lunes y volví el miércoles.', 'Last year I went to Seville for work. It was a short trip: I arrived on Monday and came back on Wednesday.'],
            ['El primer día vi la catedral y di una vuelta por el centro. Por la noche fui a un restaurante pequeño que me recomendó un compañero.', 'On the first day I saw the cathedral and took a walk around the centre. In the evening I went to a small restaurant a colleague had recommended.'],
            ['La comida fue increíble y el camarero fue muy amable. Le di una propina y volví al hotel andando.', 'The food was incredible and the waiter was very kind. I left him a tip and walked back to the hotel.']
          ]
        }
      ],
      vocab: [
        { es: 'fui', en: 'I went / I was' },
        { es: 'fuiste', en: 'you went / you were' },
        { es: 'fue', en: 'he went / it was' },
        { es: 'fuimos', en: 'we went / we were' },
        { es: 'di', en: 'I gave' },
        { es: 'dio', en: 'he gave' },
        { es: 'vi', en: 'I saw' },
        { es: 'vio', en: 'he saw' },
        { es: 'la playa', en: 'the beach' },
        { es: 'el mar', en: 'the sea' },
        { es: 'la catedral', en: 'the cathedral' },
        { es: 'la propina', en: 'the tip' },
        { es: 'el regalo', en: 'the present' },
        { es: 'la vuelta', en: 'the walk, the turn' },
        { es: 'dar una vuelta', en: 'to take a walk' },
        { es: 'recomendar', en: 'to recommend' },
        { es: 'increíble', en: 'incredible' },
        { es: 'amable', en: 'kind' },
        { es: 'corto, corta', en: 'short' },
        { es: 'el compañero, la compañera', en: 'the colleague' }
      ],
      ex: [
        { q: 'Complete: Ayer ___ al cine. (ir, yo)', opts: ['fui', 'fui? no', 'voy', 'iba'], a: 0 },
        { q: 'In <em>Fui profesor</em>, fui comes from:', opts: ['ser', 'ir', 'tener', 'haber'], a: 0 },
        { q: 'In <em>Fui a Madrid</em>, fui comes from:', opts: ['ir', 'ser', 'estar', 'dar'], a: 0 },
        { q: 'Complete: Nosotros ___ a la playa. (ir)', opts: ['fuimos', 'fue', 'vamos', 'íbamos'], a: 0 },
        { q: 'Complete: Le ___ un regalo a mi madre. (dar, yo)', opts: ['di', 'doy', 'dio', 'daba'], a: 0 },
        { q: 'Complete: ¿___ tú la película? (ver)', opts: ['Viste', 'Ves', 'Veías', 'Verás'], a: 0 },
        { q: 'Which is correct?', opts: ['dio', 'dió', 'dío', 'diió'], a: 0, e: 'Dio has no accent: one syllable, ends in a vowel.' },
        { q: 'Complete: Ellos ___ a la fiesta. (ir)', opts: ['fueron', 'fue', 'van', 'iban'], a: 0 },
        { q: 'Which sentence means <em>it was a good day</em>?', opts: ['Fue un buen día.', 'Fui un buen día.', 'Fue a un buen día.', 'Era un buen día.'], a: 0 },
        { q: 'Type: <em>I went to Seville last year</em>:', a: ['fui a sevilla el año pasado', 'fui a sevilla el ano pasado'] },
        { q: 'Type: <em>We saw the sea</em>:', a: ['vimos el mar'] },
        { q: 'Complete: Ella me ___ las gracias. (dar)', opts: ['dio', 'da', 'daba', 'dará'], a: 0 },
        { q: 'Complete: ¿___ vosotros el museo? (ver)', opts: ['visteis', 'vieron', 'veis', 'veíais'], a: 0 },
        { q: 'Which is wrong?', opts: ['Ayer fui a la playa.', 'Ayer fui muy feliz.', 'Ayer fui a ver a mi madre.', 'Ayer fui el primero.'], a: 1, e: 'Being happy is a state, and states in the past use estar: ayer estuve muy feliz. Fui muy feliz would describe your whole childhood.' },
        { q: 'Complete: Ellos ___ una vuelta por el centro. (dar)', opts: ['dieron', 'dio', 'dan', 'daban'], a: 0 },
        { q: 'What does <em>fue un viaje corto</em> mean?', opts: ['it was a short trip', 'he went on a short trip', 'he was a short trip', 'we took a short trip'], a: 0 },
        { q: 'Type: <em>It was incredible</em>:', a: ['fue increíble', 'fue increible'] },
        { q: 'Complete: Yo no ___ nada. (ver)', opts: ['vi', 'veo', 'vio', 'veía'], a: 0 },
        { q: 'Which pair are the same in the preterite?', opts: ['ir and ser', 'ir and dar', 'ser and estar', 'dar and ver'], a: 0 },
        { q: 'Type: <em>I gave him the book</em>:', a: ['le di el libro'] }
      ],
      speak: 'Describe a trip you took, out loud, in six sentences. Use fui at least twice, once for going and once for being, and make the difference clear by what follows the word. Then describe the same trip in the third person.'
    },

    /* ---------------------------------------------------------------- a2-04 */
    {
      slug: 'a2-04',
      title: 'Asking what happened',
      es: 'Preguntas y negaciones en pasado',
      mins: 22,
      can: [
        'Ask and answer questions in the preterite',
        'Deny something in the past without changing the tense',
        'Use the question words with the right preposition in the past',
        'Hold a short conversation about a weekend that has finished'
      ],
      video: { id: 'p5VK-CutDLY', title: 'Practicing The Past In Spanish (Preterit Tense)', channel: 'Spanish With Paul', len: '30 min' },
      sections: [
        {
          h: 'The question is the same shape',
          p: ['Nothing new happens to a question in the past. The question word stays, the verb moves into the preterite, and the word order does not change.'],
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['¿Qué hiciste el sábado?', 'What did you do on Saturday?'],
              ['¿Dónde estuviste?', 'Where were you?'],
              ['¿Cuándo llegaste?', 'When did you arrive?'],
              ['¿Con quién fuiste?', 'Who did you go with?'],
              ['¿Por qué no viniste?', 'Why did you not come?'],
              ['¿Cómo lo supiste?', 'How did you find out?'],
              ['¿Cuánto pagaste?', 'How much did you pay?']
            ]
          },
          note: { kind: 'tip', title: 'Answer with the verb, not the auxiliary', body: 'Spanish has no "did". <em>¿Qué hiciste?</em> is answered <em>fui al cine</em>, not <em>yo hice ir</em>. The tense is already in the question, so the answer just repeats it.' }
        },
        {
          h: 'Denying it',
          p: ['No goes before the verb, exactly as in the present. Nothing else changes: the tense stays in the preterite, because the thing still did not happen at that finished moment.'],
          examples: [
            ['No fui a la fiesta.', 'I did not go to the party.'],
            ['No tuve tiempo.', 'I did not have time.'],
            ['No me dijiste nada.', 'You did not tell me anything.'],
            ['No lo vi.', 'I did not see it.'],
            ['Nunca estuve en Sevilla.', 'I have never been to Seville.']
          ]
        },
        {
          h: 'A conversation about a weekend',
          examples: [
            ['¿Qué tal el fin de semana?', 'How was the weekend?'],
            ['Bien, pero corto. El sábado trabajé hasta las dos.', 'Good, but short. On Saturday I worked until two.'],
            ['¿Y por la tarde?', 'And in the afternoon?'],
            ['Fui al mercado con mi hermana y compramos pescado.', 'I went to the market with my sister and we bought fish.'],
            ['¿No fuisteis a la fiesta de Ana?', 'Did you not go to Ana\'s party?'],
            ['No, no pudimos. No encontramos taxi y llovía.', 'No, we could not. We could not find a taxi and it was raining.'],
            ['Qué pena. ¿Y el domingo?', 'What a shame. And on Sunday?'],
            ['No hice nada. Descansé y vi una película.', 'I did nothing. I rested and watched a film.']
          ]
        },
        {
          h: 'The three that go wrong',
          table: {
            head: ['Wrong', 'Right', 'Why'],
            rows: [
              ['¿Qué hiciste? — Yo hice ir.', 'Fui.', 'No auxiliary: the tense is in the answer verb'],
              ['No fui a la fiesta ayer?', 'No fui a la fiesta ayer.', 'A statement takes no question marks'],
              ['¿Con quién fuiste con?', '¿Con quién fuiste?', 'The preposition goes once, at the front']
            ]
          },
          note: { kind: 'warn', title: 'Answers can be short', body: 'To <em>¿dónde estuviste?</em>, <em>en casa</em> is a complete answer. To <em>¿con quién fuiste?</em>, <em>con Ana</em>. Spanish drops the verb the question already gave you.' }
        }
      ],
      vocab: [
        { es: '¿Qué hiciste?', en: 'What did you do?' },
        { es: '¿Dónde estuviste?', en: 'Where were you?' },
        { es: '¿Cuándo llegaste?', en: 'When did you arrive?' },
        { es: '¿Con quién fuiste?', en: 'Who did you go with?' },
        { es: '¿Por qué no viniste?', en: 'Why did you not come?' },
        { es: '¿Cómo lo supiste?', en: 'How did you find out?' },
        { es: '¿Cuánto pagaste?', en: 'How much did you pay?' },
        { es: 'qué pena', en: 'what a shame' },
        { es: 'el fin de semana', en: 'the weekend' },
        { es: 'el mercado', en: 'the market' },
        { es: 'el pescado', en: 'the fish (as food)' },
        { es: 'el taxi', en: 'the taxi' },
        { es: 'llover', en: 'to rain' },
        { es: 'encontrar', en: 'to find' },
        { es: 'descansar', en: 'to rest' },
        { es: 'la película', en: 'the film' },
        { es: 'nada', en: 'nothing' },
        { es: 'nunca', en: 'never' },
        { es: 'todavía no', en: 'not yet' },
        { es: 'otra vez', en: 'again' }
      ],
      ex: [
        { q: 'How do you ask what someone did on Saturday?', opts: ['¿Qué hiciste el sábado?', '¿Qué haces el sábado?', '¿Qué harás el sábado?', '¿Qué hacías el sábado?'], a: 0 },
        { q: 'How do you ask where someone was last night?', opts: ['¿Dónde estuviste anoche?', '¿Dónde estás anoche?', '¿Dónde estarás anoche?', '¿Dónde estabas anoche?'], a: 0 },
        { q: 'Complete: ¿Con ___ fuiste?', opts: ['quién', 'que', 'quien? no', 'cuál'], a: 0 },
        { q: 'Complete: No ___ a la fiesta. (ir, yo)', opts: ['fui', 'voy', 'iba', 'iré'], a: 0 },
        { q: 'Which is correct?', opts: ['No lo vi.', 'No lo veo ayer.', 'No lo vi? no', 'Lo no vi.'], a: 0 },
        { q: 'Type: <em>I did not have time</em>:', a: ['no tuve tiempo'] },
        { q: 'How do you ask <em>how much did you pay?</em>', opts: ['¿Cuánto pagaste?', '¿Cuánto pagas?', '¿Cuánto pagarás?', '¿Cuánto es?'], a: 0 },
        { q: 'Complete: ¿Por qué no ___? (venir, tú)', opts: ['viniste', 'vienes', 'vendrás', 'venías'], a: 0 },
        { q: 'Answer <em>¿Dónde estuviste?</em> naturally:', opts: ['En casa.', 'Estuve en casa, sí.', 'Soy en casa.', 'Dónde casa.'], a: 0 },
        { q: 'Type: <em>I did nothing</em>:', a: ['no hice nada'] },
        { q: 'Complete: ¿Cómo lo ___? (saber, tú)', opts: ['supiste', 'sabes', 'sabrás', 'sabías'], a: 0 },
        { q: 'Which sentence is wrong?', opts: ['Ayer no fui al trabajo?', 'Ayer no fui al trabajo.', 'Ayer no pude ir.', 'Ayer no hice nada.'], a: 0 },
        { q: 'Type: <em>We could not find a taxi</em>:', a: ['no encontramos taxi', 'no pudimos encontrar un taxi', 'no encontramos un taxi'] },
        { q: 'Complete: ¿___ vosotros a la fiesta? (ir)', opts: ['Fuisteis', 'Fueron', 'Vais', 'Ibais'], a: 0 },
        { q: 'What does <em>qué pena</em> mean?', opts: ['what a shame', 'what a pain', 'how sad for me', 'what a pity party'], a: 0 },
        { q: 'Type: <em>When did you arrive?</em>', a: ['¿cuándo llegaste?', 'cuando llegaste?'] },
        { q: 'Complete: Nunca ___ en Sevilla. (estar, yo)', opts: ['estuve', 'estoy', 'estaba', 'estaré'], a: 0 },
        { q: 'Which question asks who someone went with?', opts: ['¿Con quién fuiste?', '¿Quién fuiste?', '¿A quién fuiste?', '¿De quién fuiste?'], a: 0 },
        { q: 'Complete: Ella no me ___ nada. (decir)', opts: ['dijo', 'dice', 'dirá', 'decía'], a: 0 },
        { q: 'Type: <em>I watched a film and rested</em>:', a: ['vi una película y descansé', 'vi una pelicula y descanse'] }
      ],
      speak: 'Have the weekend conversation above out loud, both parts, twice. Then answer these five about your own week without writing: ¿qué hiciste ayer? ¿dónde estuviste el sábado? ¿con quién fuiste? ¿qué no pudiste hacer? ¿qué tal el fin de semana?'
    }
  ]
};
