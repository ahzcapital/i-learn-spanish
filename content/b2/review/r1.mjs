/* Review 1 for B2: the subjunctive, completed. */
export default {
  slug: 'b2-r1',
  title: 'Review 1: the mood, whole',
  es: 'Repaso 1',
  mins: 24,
  listen: true,
  can: [
    'Produce all four subjunctive forms and pick by timing',
    'Run the sequence of tenses without stopping to think',
    'Use ojalá and the optative que with the right tense',
    'Catch the places where the indicative belongs'
  ],
  video: { id: 'DHjlVn3gLkQ', title: '30 Funny Spanish Conversations for Intermediate Learners | Spanish Listening Practice B1–B2', channel: 'Spanish Talks Café', len: '30 min' },
  sections: [
    {
      h: 'Unit 1 on one page',
      table: {
        head: ['Form', 'Built from', 'Example'],
        rows: [
          ['present subjunctive', 'yo form of the present, opposite vowel', 'Espero que <strong>venga</strong>.'],
          ['perfect subjunctive', 'haya + participle', 'Espero que <strong>haya venido</strong>.'],
          ['imperfect subjunctive', 'third person plural preterite, minus -ron, plus -ra', 'Esperaba que <strong>viniera</strong>.'],
          ['pluperfect subjunctive', 'hubiera + participle', 'Esperaba que <strong>hubiera venido</strong>.'],
          ['main verb present or future', 'present pair: venga / haya venido', 'Espero que <strong>venga</strong>.'],
          ['main verb past or conditional', 'past pair: viniera / hubiera venido', 'Esperaba que <strong>viniera</strong>.'],
          ['standing alone', 'ojalá, quizá, tal vez, acaso, que…', '<strong>Ojalá venga</strong>.'],
          ['not subjunctive', 'facts: es evidente que, porque, aunque + true', 'Es evidente que <strong>viene</strong>.']
        ]
      }
    },
    {
      h: 'The same sentence, four times',
      p: ['Read down the column. Only the frame changes, and the form follows it.'],
      examples: [
        ['Espero que <strong>venga</strong>.', 'I hope he is coming.'],
        ['Espero que <strong>haya venido</strong>.', 'I hope he has come.'],
        ['Esperaba que <strong>viniera</strong>.', 'I was hoping he would come.'],
        ['Esperaba que <strong>hubiera venido</strong>.', 'I was hoping he had come.'],
        ['Ojalá <strong>venga</strong>.', 'I hope he comes.'],
        ['Ojalá <strong>hubiera venido</strong>.', 'I wish he had come.']
      ]
    },
    {
      h: 'A conversation at B2',
      p: ['Notice how much of this is mood, and how little of it is tense for its own sake.'],
      examples: [
        ['— No sé si <strong>habrá</strong> plaza; <strong>quizá convenga</strong> llamar antes.', '— I do not know whether there will be a place; it might be worth calling first.'],
        ['— <strong>Ojalá no hayan cerrado</strong> el plazo.', '— I hope they have not closed the deadline.'],
        ['— Es evidente que <strong>tienen</strong> plazas, lo dice la web.', '— It is obvious they have places, the website says so.'],
        ['— Sí, pero no está claro que <strong>queden</strong> para nuestro nivel.', '— Yes, but it is not clear that there are any left for our level.'],
        ['— <strong>Que</strong> me lo <strong>confirmen</strong> por escrito, entonces.', '— Then let them confirm it to me in writing.'],
        ['— <strong>Ojalá lo hubiéramos hecho</strong> la semana pasada.', '— I wish we had done it last week.']
      ]
    },
    {
      h: 'The four that still go wrong',
      table: {
        head: ['Wrong', 'Right', 'Why'],
        rows: [
          ['Esperaba que venga.', 'Esperaba que viniera.', 'Past main verb takes the past pair.'],
          ['Me alegra que has venido.', 'Me alegra que hayas venido.', 'Feeling plus a finished action: perfect subjunctive.'],
          ['Es evidente que sea tarde.', 'Es evidente que es tarde.', 'A fact claim keeps the indicative.'],
          ['Ojalá tengo tiempo.', 'Ojalá tenga tiempo.', 'Ojalá always takes the subjunctive.']
        ]
      }
    }
  ],
  vocab: [
    { es: 'la plaza', en: 'the place, the seat' },
    { es: 'convenir', en: 'to be advisable' },
    { es: 'el plazo', en: 'the deadline' },
    { es: 'confirmar', en: 'to confirm' },
    { es: 'por escrito', en: 'in writing' },
    { es: 'el nivel', en: 'the level' },
    { es: 'quedar', en: 'to be left, to remain' }
  ],
  ex: [
    { q: 'Complete: Espero que ___ (venir, él).', opts: ['venga', 'haya venido', 'viniera', 'hubiera venido'], a: 0, e: 'Still to come: venga.' },
    { q: 'Complete: Espero que ya ___ (venir, él).', opts: ['haya venido', 'venga', 'viniera', 'hubiera venido'], a: 0, e: 'Already done: haya venido.' },
    { q: 'Complete: Esperaba que ___ (venir, él).', opts: ['viniera', 'venga', 'haya venido', 'hubiera venido'], a: 0, e: 'Viniera.' },
    { q: 'Complete: Esperaba que ya ___ (venir, él).', opts: ['hubiera venido', 'viniera', 'haya venido', 'venga'], a: 0, e: 'Hubiera venido.' },
    { q: 'Complete: Me alegra que ___ (venir, tú).', opts: ['hayas venido', 'vengas', 'has venido', 'vinieras'], a: 0, e: 'Hayas venido.' },
    { q: 'Complete: Ojalá ___ (llover) mañana.', opts: ['llueva', 'llueve', 'lloverá', 'lloviera'], a: 0, e: 'Llueva.' },
    { q: 'Complete: Ojalá ___ (tener, yo) más tiempo.', opts: ['tuviera', 'tenga', 'tendría', 'tengo'], a: 0, e: 'Tuviera.' },
    { q: 'Complete: ¡Que ___ (tener, tú) suerte!', opts: ['tengas', 'tienes', 'tendrás', 'tuvieras'], a: 0, e: 'Tengas.' },
    { q: 'Complete: Es evidente que ___ (estar) cansado.', opts: ['está', 'esté', 'estuviera', 'estará'], a: 0, e: 'Está.' },
    { q: 'Complete: No está claro que ___ (quedar) plazas.', opts: ['queden', 'quedan', 'quedarán', 'quedaran'], a: 0, e: 'Queden.' },
    { q: 'Complete: Quizá ___ (convenir) llamar antes.', opts: ['convenga', 'conviene', 'convendrá', 'conviniera'], a: 0, e: 'Convenga.' },
    { q: 'Complete: No creo que ___ (ser) culpa suya.', opts: ['haya sido', 'sea', 'ha sido', 'hubiera sido'], a: 0, e: 'Haya sido.' },
    { q: 'Complete: Si lo ___ (saber, yo), no habría venido.', opts: ['hubiera sabido', 'haya sabido', 'había sabido', 'supiera'], a: 0, e: 'Hubiera sabido.' },
    { q: 'Complete: No vino porque ___ (estar) enfermo.', opts: ['estaba', 'estuviera', 'esté', 'estuviese'], a: 0, e: 'Estaba.' },
    { q: 'Complete: Aunque ___ (estar) enfermo, vino. (a fact)', opts: ['está', 'esté', 'estuviera', 'estuviese'], a: 0, e: 'Está.' },
    { q: 'Complete: Dudo que ___ (decir, él) la verdad.', opts: ['haya dicho', 'diga', 'ha dicho', 'dijera'], a: 0, e: 'Haya dicho.' },
    { q: 'Complete: Era posible que ya ___ (irse, ellos).', opts: ['se hubieran ido', 'se hayan ido', 'se fueran', 'se habían ido'], a: 0, e: 'Se hubieran ido.' },
    { q: 'Complete: Veo que ___ (estar, tú) ocupado.', opts: ['estás', 'estés', 'estuvieras', 'estarás'], a: 0, e: 'Estás.' },
    { q: 'Complete: Acaso no lo ___ (saber, él).', opts: ['sepa', 'sabe', 'sabrá', 'supiera'], a: 0, e: 'Sepa.' },
    { q: 'Complete: Me habría gustado que me lo ___ (decir, tú).', opts: ['hubieras dicho', 'hayas dicho', 'dijeras', 'habías dicho'], a: 0, e: 'Hubieras dicho.' }
  ]
};
