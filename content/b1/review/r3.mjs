/* Review 3 for B1: the perfect tenses and the four pasts. */
export default {
  slug: 'b1-r3',
  title: 'Review 3: the past, all of it',
  es: 'Repaso 3',
  mins: 24,
  listen: true,
  can: [
    'Pick one of the four pasts by naming the job the verb is doing',
    'Produce the irregular participles without hesitating',
    'Keep haber and the participle together, with pronouns outside',
    'Tell a story that moves, paints, links to now and steps back'
  ],
  video: { id: '7QpGWiC4Z8o', title: '¿Qué pasó? ¿Qué hacía? Learn Spanish Past Tenses Through a Story', channel: 'Study Spanish Anywhere', len: '12 min' },
  sections: [
    {
      h: 'Units 1 to 3 on one page',
      p: ['Three units, one question asked four ways: what is this verb doing in the sentence?'],
      table: {
        head: ['Job', 'Tense', 'Markers'],
        rows: [
          ['an event, in order', 'preterite', 'ayer, anoche, el lunes, en 2019, hace dos años'],
          ['a scene, a habit, a description', 'imperfect', 'antes, siempre, todos los días, de niño, mientras'],
          ['an open period, or experience up to now', 'present perfect', 'hoy, esta semana, este año, ya, todavía no, nunca, alguna vez'],
          ['before another past moment', 'pluperfect', 'cuando llegué, antes de que, a las diez (in a past story)'],
          ['a wish, doubt, feeling or judgement', 'subjunctive', 'quiero que, dudo que, es importante que, para que, antes de que']
        ]
      }
    },
    {
      h: 'The participles, once more',
      table: {
        head: ['Infinitive', 'Participle', 'Infinitive', 'Participle'],
        rows: [
          ['hacer', 'hecho', 'volver', 'vuelto'],
          ['decir', 'dicho', 'romper', 'roto'],
          ['ver', 'visto', 'morir', 'muerto'],
          ['poner', 'puesto', 'cubrir', 'cubierto'],
          ['escribir', 'escrito', 'resolver', 'resuelto'],
          ['abrir', 'abierto', 'freír', 'frito / freído']
        ]
      }
    },
    {
      h: 'One day, told with all four',
      p: ['Read it aloud. Every verb in bold has a job you can name.'],
      examples: [
        ['**Me levanté** a las siete porque **tenía** una reunión a las nueve.', 'I got up at seven because I had a meeting at nine.'],
        ['**Había dormido** mal, así que **desayuné** dos cafés.', 'I had slept badly, so I had two coffees for breakfast.'],
        ['Cuando **llegué** a la oficina, **me di cuenta** de que **había olvidado** el portátil en casa.', 'When I got to the office, I realised I had forgotten the laptop at home.'],
        ['**Volví** corriendo y **llegué** tarde a la reunión.', 'I went back running and arrived late to the meeting.'],
        ['**Era** una tontería, pero **me puse** de mal humor para todo el día.', 'It was a silly thing, but I was in a bad mood for the whole day.'],
        ['Al final **hemos** hablado esta tarde y **todo ha quedado** bien.', 'In the end we have talked this afternoon and everything has turned out fine.']
      ]
    },
    {
      h: 'The four that still go wrong',
      table: {
        head: ['Wrong', 'Right', 'Why'],
        rows: [
          ['Ayer he ido al cine.', 'Ayer fui al cine.', 'Ayer closes the frame.'],
          ['Hoy fui al médico.', 'Hoy he ido al médico.', 'Hoy keeps it open.'],
          ['He nunca comido eso.', 'Nunca he comido eso.', 'Nothing splits haber and the participle.'],
          ['Cuando llegué, ya se fueron.', 'Cuando llegué, ya se habían ido.', 'Before another past moment: pluperfect.']
        ]
      }
    }
  ],
  vocab: [
    { es: 'la reunión', en: 'the meeting' },
    { es: 'el portátil', en: 'the laptop' },
    { es: 'olvidar', en: 'to forget' },
    { es: 'el humor', en: 'the mood' },
    { es: 'la tontería', en: 'a silly thing' },
    { es: 'corriendo', en: 'running' },
    { es: 'quedar bien', en: 'to turn out well' }
  ],
  ex: [
    { q: 'Complete: Ayer ___ (llegar, yo) tarde.', opts: ['llegué', 'he llegado', 'llegaba', 'había llegado'], a: 0, e: 'Llegué.' },
    { q: 'Complete: Hoy ___ (llegar, yo) tarde.', opts: ['he llegado', 'llegué', 'llegaba', 'había llegado'], a: 0, e: 'He llegado.' },
    { q: 'Complete: Cuando llegué, ya ___ (irse, ellos).', opts: ['se habían ido', 'se fueron', 'se han ido', 'se iban'], a: 0, e: 'Se habían ido.' },
    { q: 'Complete: Cuando era pequeño, ___ (jugar, yo) en la calle.', opts: ['jugaba', 'jugué', 'he jugado', 'había jugado'], a: 0, e: 'Jugaba.' },
    { q: 'What is the participle of <em>volver</em>?', opts: ['vuelto', 'volvido', 'volto', 'volviendo'], a: 0, e: 'Vuelto.' },
    { q: 'What is the participle of <em>romper</em>?', opts: ['roto', 'rompido', 'rompo', 'rompiendo'], a: 0, e: 'Roto.' },
    { q: 'Complete: Ya te lo ___ (decir, yo).', opts: ['he dicho', 'he decido', 'dije dicho', 'he decir'], a: 0, e: 'He dicho.' },
    { q: 'Complete: ¿Has ___ (abrir) la ventana?', opts: ['abierto', 'abrido', 'abrierto', 'abrir'], a: 0, e: 'Abierto.' },
    { q: 'Complete: No ___ (ver, yo) a nadie esta mañana.', opts: ['he visto', 'vi', 'veía', 'había visto'], a: 0, e: 'He visto.' },
    { q: 'Complete: Anoche ___ (ver, yo) una película.', opts: ['vi', 'he visto', 'veía', 'había visto'], a: 0, e: 'Vi.' },
    { q: 'Complete: Cuando llamaron, ya ___ (cerrar, ellos).', opts: ['habían cerrado', 'han cerrado', 'cerraron', 'cerraban'], a: 0, e: 'Habían cerrado.' },
    { q: 'Which marker forces the present perfect?', opts: ['últimamente', 'ayer', 'en 2019', 'anoche'], a: 0, e: 'Últimamente is open.' },
    { q: 'Complete: ___ (dormir, yo) cuando sonó la alarma.', opts: ['Dormía', 'Dormí', 'He dormido', 'Había dormido'], a: 0, e: 'Dormía.' },
    { q: 'Complete: Me dijo que ___ (olvidar, él) el portátil.', opts: ['había olvidado', 'ha olvidado', 'olvidó', 'olvidaba'], a: 0, e: 'Había olvidado.' },
    { q: 'Where does the pronoun go?', opts: ['Se lo he dicho.', 'He se lo dicho.', 'He dicho se lo.', 'He selo dicho.'], a: 0, e: 'Se lo he dicho.' },
    { q: 'Complete: Este año ___ (aprender, yo) mucho.', opts: ['he aprendido', 'aprendí', 'aprendía', 'había aprendido'], a: 0, e: 'He aprendido.' },
    { q: 'Complete: El año pasado ___ (aprender, yo) mucho.', opts: ['aprendí', 'he aprendido', 'aprendía', 'había aprendido'], a: 0, e: 'Aprendí.' },
    { q: 'Which sentence is wrong?', opts: ['Cuando llegué, ya se fueron.', 'Cuando llegué, ya se habían ido.', 'Ayer fui al cine.', 'Hoy he ido al médico.'], a: 0, e: 'The pluperfect is needed for the earlier past.' },
    { q: 'Complete: No ___ (comer, yo) todavía.', opts: ['he comido', 'comí', 'comía', 'había comido'], a: 0, e: 'He comido.' },
    { q: 'Complete: Ya ___ (salir, ellos) cuando llamé.', opts: ['habían salido', 'han salido', 'salieron', 'salían'], a: 0, e: 'Habían salido.' }
  ]
};
