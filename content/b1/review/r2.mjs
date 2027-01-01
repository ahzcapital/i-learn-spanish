/* Review 2 for B1: doubt, opinion and the conjunctions. */
export default {
  slug: 'b1-r2',
  title: 'Review 2: the switch, in one page',
  es: 'Repaso 2',
  mins: 24,
  listen: true,
  can: [
    'Flip a sentence between the indicative and the subjunctive with one word',
    'Pick the right word for maybe, and the mood that goes with it',
    'Use the conjunctions of purpose and time without stopping to decide',
    'Hear the difference between although and even if'
  ],
  video: { id: '7jzUzXtoTGo', title: 'Learn Spanish | 30 Minutes Real Conversations for Listening Practice | A2-B1', channel: 'Simple Spanish Podcast', len: '30 min' },
  sections: [
    {
      h: 'Units 1 and 2 on one page',
      p: ['Everything so far is one question asked in different words: is the second clause a fact, or is it wanted, doubted, felt or judged?'],
      table: {
        head: ['The main clause', 'Mood', 'Example'],
        rows: [
          ['creo que, me parece que, supongo que', 'indicative', 'Creo que <strong>viene</strong>.'],
          ['no creo que, dudo que, no es verdad que', 'subjunctive', 'No creo que <strong>venga</strong>.'],
          ['es posible que, puede que, es probable que', 'subjunctive', 'Es posible que <strong>venga</strong>.'],
          ['probablemente, seguramente, a lo mejor', 'indicative', 'Probablemente <strong>viene</strong>.'],
          ['quizá, tal vez', 'subjunctive with real doubt', 'Quizá <strong>venga</strong>.'],
          ['quiero que, espero que, pido que, aconsejo que', 'subjunctive', 'Espero que <strong>venga</strong>.'],
          ['me alegra que, me molesta que, es importante que', 'subjunctive', 'Me alegra que <strong>venga</strong>.'],
          ['para que, antes de que, sin que, a menos que', 'subjunctive', 'Te lo digo para que lo <strong>sepas</strong>.'],
          ['cuando, en cuanto, hasta que + future', 'subjunctive', 'Cuando <strong>llegues</strong>, hablamos.'],
          ['cuando, en cuanto, hasta que + habit', 'indicative', 'Cuando <strong>llego</strong>, ceno a las ocho.'],
          ['aunque + fact / + hypothesis', 'indicative / subjunctive', 'Aunque <strong>llueve</strong> / aunque <strong>llueva</strong>']
        ]
      }
    },
    {
      h: 'One sentence, six ways',
      p: ['Read these in order. Only the main clause changes, and the mood follows it every time.'],
      examples: [
        ['<strong>Creo</strong> que viene.', 'I think he is coming.'],
        ['<strong>No creo</strong> que venga.', 'I do not think he is coming.'],
        ['<strong>Es posible</strong> que venga.', 'He may be coming.'],
        ['<strong>Dudo</strong> que venga.', 'I doubt he is coming.'],
        ['<strong>Espero</strong> que venga.', 'I hope he comes.'],
        ['<strong>Probablemente</strong> viene.', 'He is probably coming.']
      ]
    },
    {
      h: 'A message that uses all of it',
      p: ['This is the register you are aiming at by the end of unit 2: opinions hedged, arrangements made, one doubt left open.'],
      examples: [
        ['Hola Marta, ¿qué tal? Te escribo porque <strong>me parece</strong> que el informe <strong>tiene</strong> un error en la página cuatro.', 'Hi Marta, how are you? I am writing because I think the report has a mistake on page four.'],
        ['No <strong>estoy seguro</strong> de que <strong>sea</strong> importante, pero mejor <strong>revisarlo</strong> antes de enviarlo.', 'I am not sure it is important, but better to check it before sending it.'],
        ['<strong>Puede que</strong> ya lo <strong>hayan</strong> corregido; si no, avísame y lo miro yo.', 'They may have corrected it already; if not, let me know and I will look at it.'],
        ['Te lo digo <strong>para que</strong> no lo <strong>mandes</strong> sin comprobarlo.', 'I am telling you so that you do not send it without checking.'],
        ['<strong>A lo mejor</strong> es una tontería, pero prefiero <strong>preguntar</strong>.', 'Maybe it is nothing, but I would rather ask.'],
        ['<strong>Cuando</strong> lo <strong>veas</strong>, dime algo, ¿vale?', 'When you see it, let me know, OK?']
      ]
    },
    {
      h: 'The four that still go wrong',
      table: {
        head: ['Wrong', 'Right', 'Why'],
        rows: [
          ['No creo que viene.', 'No creo que venga.', 'Denial takes the subjunctive.'],
          ['A lo mejor venga.', 'A lo mejor viene.', 'A lo mejor always takes the indicative.'],
          ['Cuando llegues, ceno a las ocho. (a habit)', 'Cuando llego, ceno a las ocho.', 'A habit is indicative.'],
          ['Antes de que sales.', 'Antes de que salgas.', 'Antes de que always takes the subjunctive.']
        ]
      }
    }
  ],
  vocab: [
    { es: 'el informe', en: 'the report' },
    { es: 'la página', en: 'the page' },
    { es: 'revisar', en: 'to check, to review' },
    { es: 'corregir', en: 'to correct' },
    { es: 'enviar', en: 'to send' },
    { es: 'comprobar', en: 'to check' },
    { es: 'la tontería', en: 'a silly thing, nothing much' },
    { es: 'preferir', en: 'to prefer' },
    { es: 'avisar', en: 'to let someone know' },
    { es: 'mejor', en: 'better, rather' },
    { es: 'ya', en: 'already' }
  ],
  ex: [
    { q: 'Complete: No creo que ___ (venir, él).', opts: ['venga', 'viene', 'vendrá', 'venir'], a: 0, e: 'Venga.' },
    { q: 'Complete: Creo que ___ (venir, él).', opts: ['viene', 'venga', 'viniera', 'venga o viene'], a: 0, e: 'Viene.' },
    { q: 'Complete: A lo mejor ___ (llover).', opts: ['llueve', 'llueva', 'lloverá que', 'lloviera'], a: 0, e: 'A lo mejor takes the indicative: llueve.' },
    { q: 'Complete: Puede que ___ (llover).', opts: ['llueva', 'llueve', 'lloverá', 'llovía'], a: 0, e: 'Puede que: llueva.' },
    { q: 'Complete: Te lo digo para que lo ___ (saber, tú).', opts: ['sepas', 'sabes', 'sabrás', 'saber'], a: 0, e: 'Sepas.' },
    { q: 'Complete: Cuando ___ (llegar, tú), hablamos.', opts: ['llegues', 'llegas', 'llegarás', 'llegar'], a: 0, e: 'A future moment: llegues.' },
    { q: 'Complete: Cuando ___ (llegar, yo) tarde, no ceno. (a habit)', opts: ['llego', 'llegue', 'llegaré', 'llegara'], a: 0, e: 'A habit: indicative.' },
    { q: 'Complete: Antes de que ___ (irse, tú), firma aquí.', opts: ['te vayas', 'te vas', 'irte', 'te irás'], a: 0, e: 'Te vayas.' },
    { q: 'Complete: Aunque ___ (ser) verdad, no lo diría. (a fact)', opts: ['es', 'sea', 'fuera', 'será'], a: 0, e: 'A fact conceded: indicative.' },
    { q: 'Complete: Aunque ___ (ser) verdad, no lo diría. (a hypothesis)', opts: ['sea', 'es', 'era', 'será'], a: 0, e: 'A hypothesis: subjunctive.' },
    { q: 'Complete: Dudo que ___ (poder, ellos) terminar hoy.', opts: ['puedan', 'pueden', 'podrán', 'poder'], a: 0, e: 'Puedan.' },
    { q: 'Complete: Es probable que ___ (llegar, nosotros) tarde.', opts: ['lleguemos', 'llegamos', 'llegaremos', 'llegar'], a: 0, e: 'Lleguemos.' },
    { q: 'Complete: Seguramente ___ (venir, ellos) en coche.', opts: ['vienen', 'vengan', 'vinieran', 'venir'], a: 0, e: 'Seguramente: indicative.' },
    { q: 'Complete: No estoy seguro de que ___ (ser) buena idea.', opts: ['sea', 'es', 'será', 'era'], a: 0, e: 'Sea.' },
    { q: 'Complete: Espera hasta que ___ (bajar, él) el precio.', opts: ['baje', 'baja', 'bajará', 'bajar'], a: 0, e: 'Baje.' },
    { q: 'Complete: Lo hago con tal de que me ___ (ayudar, tú).', opts: ['ayudes', 'ayudas', 'ayudarás', 'ayudar'], a: 0, e: 'Ayudes.' },
    { q: 'Complete: Diría que ___ (ser) el mejor.', opts: ['es', 'sea', 'fuera', 'será que'], a: 0, e: 'Diría que keeps the claim: indicative.' },
    { q: 'Complete: Salimos sin que nadie nos ___ (oír).', opts: ['oyera', 'oía', 'oyó', 'oír'], a: 0, e: 'Oyera.' },
    { q: 'Complete: No voy a menos que me ___ (llamar, ellos).', opts: ['llamen', 'llaman', 'llamarán', 'llamar'], a: 0, e: 'Llamen.' },
    { q: 'Complete: Quizás ___ (tener, yo) tiempo esta tarde.', opts: ['tenga', 'tengo', 'tendré', 'tener'], a: 0, e: 'Tenga.' }
  ]
};
