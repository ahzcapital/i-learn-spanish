/* Review 4 for B2: hypotheses and regret. */
export default {
  slug: 'b2-r4',
  title: 'Review 4: what if, and what might have been',
  es: 'Repaso 4',
  mins: 24,
  esVideo: true,
  can: [
    'Pick the right conditional shape from the meaning',
    'Express regret with the conditional compound',
    'Compare unreal situations with como si',
    'Estimate and hedge with the conditional'
  ],
  video: { id: 'ZDEwvFUuugM', title: 'Express Your Regrets in Spanish (3rd Conditional) | Super Easy Spanish 104', channel: 'Easy Spanish', len: '8 min' },
  sections: [
    {
      h: 'Unit 4 on one page',
      table: {
        head: ['You want to say', 'Shape', 'Example'],
        rows: [
          ['A real possibility', 'si + presente', 'Si llega tarde, empezamos sin él.'],
          ['Something unlikely', 'si + imperfecto de subjuntivo', 'Si llegara tarde, empezaríamos sin él.'],
          ['Something impossible now', 'si + pluscuamperfecto de subjuntivo', 'Si hubiera llegado tarde, habríamos empezado.'],
          ['Past cause, present effect', 'si + pluscuamperfecto → condicional', 'Si hubiera estudiado, ahora sería médico.'],
          ['Regret', 'debería / podría + haber', 'Debería haber estudiado.'],
          ['A wish about the past', 'ojalá + pluscuamperfecto', 'Ojalá hubiera estudiado.'],
          ['An unreal comparison', 'como si + imperfecto', 'Habla como si lo supiera todo.'],
          ['An estimate about the past', 'condicional', 'Serían las cinco.'],
          ['A softer claim', 'condicional', 'Yo diría que es otro problema.']
        ]
      }
    },
    {
      h: 'The three mistakes',
      table: {
        head: ['Wrong', 'Right', 'Why'],
        rows: [
          ['Si tendría tiempo', 'Si tuviera tiempo', 'No conditional after si.'],
          ['Si llueva mañana', 'Si llueve mañana', 'No present subjunctive after si.'],
          ['Como si sabe todo', 'Como si supiera todo', 'Como si always takes the past subjunctive.']
        ]
      },
      p: [
        'One more, less visible: <em>debería estudiar</em> is about now, <em>debería haber estudiado</em> is about then. Mixing them turns a regret into advice.'
      ]
    },
    {
      h: 'Two sentences to keep',
      examples: [
        ['**De haberlo sabido**, no habría firmado.', 'Had I known, I would not have signed.'],
        ['**Si no fuera por** ella, ahora estaríamos en la calle.', 'If it were not for her, we would be on the street now.']
      ]
    }
  ],
  vocab: [
    { es: 'la hipótesis', en: 'the hypothesis' },
    { es: 'el arrepentimiento', en: 'regret' },
    { es: 'a propósito', en: 'on purpose' },
    { es: 'por si acaso', en: 'just in case' },
    { es: 'merecer la pena', en: 'to be worth it' },
    { es: 'terco', en: 'stubborn' },
    { es: 'fingir', en: 'to pretend' }
  ],
  ex: [
    { q: 'Complete: Si ___ , avísame. (llegar, él)', opts: ['llega', 'llegue', 'llegara', 'llegaría'], a: 0, e: 'Real condition.' },
    { q: 'Complete: Si ___ , avisaríamos a todos. (llegar, él)', opts: ['llegara', 'llega', 'llegue', 'llegaría'], a: 0, e: 'Hypothetical.' },
    { q: 'Complete: Si ___ , habríamos avisado. (llegar, él)', opts: ['hubiera llegado', 'llegara', 'llegó', 'habría llegado'], a: 0, e: 'Impossible past.' },
    { q: 'Complete: Ojalá ___ estudiado más. (haber, yo)', opts: ['hubiera', 'habría', 'había', 'hubiese de'], a: 0, e: 'Wish about the past.' },
    { q: 'Complete: ___ haberlo dicho antes. (deber, tú)', opts: ['Deberías', 'Debes', 'Deberás', 'Debieras de'], a: 0, e: 'Past reproach.' },
    { q: 'Complete: Habla como si no ___ nada. (pasar)', opts: ['hubiera pasado', 'ha pasado', 'pase', 'pasaría'], a: 0, e: 'Como si + pluperfect subjunctive.' },
    { q: 'What does <em>serían las diez</em> mean?', opts: ['it must have been about ten', 'it was ten', 'it will be ten', 'it would be ten tomorrow'], a: 0, e: 'Estimate.' },
    { q: 'Which is never correct?', opts: ['Si habría sabido', 'Si hubiera sabido', 'Si supiera', 'Si sé'], a: 0, e: 'No conditional after si.' },
    { q: 'Complete: ___ haberlo sabido, habría venido. (de)', opts: ['De', 'Si', 'Por', 'Al'], a: 0, e: 'De + infinitive compound.' },
    { q: 'Complete: ¡Ni que ___ el jefe! (ser, tú)', opts: ['fueras', 'eres', 'seas', 'serías'], a: 0, e: 'Ni que + subjunctive.' },
    { q: 'Complete: Si hubiera aceptado, ahora ___ en Roma. (vivir)', opts: ['viviría', 'habría vivido', 'viva', 'viviera'], a: 0, e: 'Mixed conditional.' },
    { q: 'Complete: Yo ___ que hay otro problema. (decir)', opts: ['diría', 'digo', 'dijera', 'diré'], a: 0, e: 'Hedged claim.' },
    { q: 'Complete: Se ___ el tonto para no trabajar. (hacer)', opts: ['hace', 'haga', 'hiciera', 'haría'], a: 0, e: 'Plays dumb.' },
    { q: 'Complete: Si no ___ por ti, no estaría aquí. (ser)', opts: ['fuera', 'fue', 'sea', 'sería'], a: 0, e: 'Si no fuera por.' },
    { q: 'Complete: Iré siempre que me ___ . (invitar, ellos)', opts: ['inviten', 'invitan', 'invitaran', 'invitarían'], a: 0, e: 'Siempre que + subjunctive.' },
    { q: 'Complete: ___ revisarlo antes del viernes. (convenir)', opts: ['Convendría', 'Conviene', 'Convenía', 'Convendrá'], a: 0, e: 'Hedged advice.' },
    { q: 'Complete: No ___ dicho nada, pero lo dije. (deber, yo)', opts: ['debería haber', 'debía haber', 'debiera haber', 'deberé haber'], a: 0, e: 'Conditional perfect.' },
    { q: 'Complete: Actúa como si nada le ___ . (importar)', opts: ['importara', 'importa', 'importe', 'importaría'], a: 0, e: 'Imperfect subjunctive.' },
    { q: 'Complete: Si ___ más, lo habrías entendido. (escuchar, tú)', opts: ['hubieras escuchado', 'escucharas', 'escuchabas', 'habrías escuchado'], a: 0, e: 'Pluperfect subjunctive.' },
    { q: 'Complete: No estaría de más ___ a los vecinos. (avisar)', opts: ['avisar', 'avisando', 'avisado', 'avisarles de'], a: 0, e: 'No estaría de más + infinitive.' }
  ]
};
