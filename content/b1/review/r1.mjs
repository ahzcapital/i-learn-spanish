/* Review 1 for B1: the present subjunctive, in one page. */
export default {
  slug: 'b1-r1',
  title: 'Review 1: the mood, in one page',
  es: 'Repaso 1',
  mins: 24,
  listen: true,
  can: [
    'Produce the present subjunctive of any verb you know',
    'Say why a sentence needs the subjunctive, not just that it does',
    'Keep the infinitive when the subject does not change',
    'Hear the difference between a reported fact and a reaction to it'
  ],
  video: { id: 'eAJLzBQ9T4g', title: 'Practice the Spanish Subjunctive in a Real Conversation', channel: 'How to Spanish Podcast', len: '17 min' },
  sections: [
    {
      h: 'Unit 1 on one page',
      p: ['Four lessons, one mood. If you can produce this page from memory, unit 1 is done.'],
      table: {
        head: ['The decision', 'What settles it'],
        rows: [
          ['Is it reported as fact?', 'Indicative: sé que viene, es verdad que está, creo que es'],
          ['Is it wanted, doubted, felt or judged?', 'Subjunctive: espero que venga, dudo que esté, me alegra que sea'],
          ['Same subject in both verbs?', 'Infinitive, no que: quiero venir, espero llegar'],
          ['Different subjects?', 'que + subjunctive: quiero que vengas'],
          ['Forms', 'yo form of the present, drop -o, opposite vowel: hablo → hable, como → coma, vivo → viva'],
          ['The six irregulars', 'sea, vaya, haya, sepa, dé, esté'],
          ['Stem changes', 'piense, cuente, pida, duerma, siga — but pensemos, contemos, pidamos, durmamos, sigamos'],
          ['Spelling', 'saque, llegue, empiece, coja, conozca'],
          ['Triggers', 'querer que, esperar que, pedir que, aconsejar que, me alegra que, es importante que, ojalá']
        ]
      }
    },
    {
      h: 'A conversation that runs on it',
      p: ['Read it aloud. Every verb in bold is a subjunctive, and every one of them has a trigger you can name.'],
      examples: [
        ['— Quiero que <strong>vengas</strong> a la reunión del jueves. ¿<strong>Puedes</strong>?', '— I want you to come to Thursday\'s meeting. Can you?'],
        ['— Es que tengo médico. Mejor te <strong>pido</strong> que me lo <strong>cuentes</strong> luego.', '— The thing is I have a doctor\'s appointment. I would rather ask you to tell me about it afterwards.'],
        ['— Vale, pero es importante que <strong>estés</strong> al tanto del proyecto.', '— OK, but it is important that you are up to date with the project.'],
        ['— Lo estaré. Y espero que no <strong>haya</strong> cambios otra vez.', '— I will be. And I hope there are no changes again.'],
        ['— Ojalá. El jefe insiste en que lo <strong>cerremos</strong> antes de fin de mes.', '— I hope not. The boss insists that we close it before the end of the month.'],
        ['— Me alegra que por fin se <strong>decida</strong> algo.', '— I am glad that something is finally being decided.']
      ]
    },
    {
      h: 'The four that still go wrong',
      table: {
        head: ['Wrong', 'Right', 'Why'],
        rows: [
          ['Quiero que vienes.', 'Quiero que vengas.', 'Que plus a different subject takes the subjunctive.'],
          ['Espero que yo pueda.', 'Espero poder.', 'Same subject: infinitive.'],
          ['Creo que sea verdad.', 'Creo que es verdad.', 'Creo que affirms, so the indicative.'],
          ['Me alegro que vengas.', 'Me alegro de que vengas.', 'Alegrarse needs its de.'],
          ['Es evidente que sea tarde.', 'Es evidente que es tarde.', 'Evidence reports a fact: indicative.']
        ]
      }
    },
    {
      h: 'What unit 2 does with it',
      p: ['Unit 1 gave you the wish, the order, the feeling and the judgement. Unit 2 takes the other half: doubt, denial, opinion, and the conjunctions that force the mood on their own — para que, antes de que, cuando with a future.'],
      note: { kind: 'tip', title: 'Practice first', body: 'Do the twenty questions below before moving on. If you can answer them without stopping to conjugate, the forms are yours and unit 2 can be about meaning rather than shape.' }
    }
  ],
  vocab: [
    { es: 'estar al tanto', en: 'to be up to date, in the loop' },
    { es: 'el proyecto', en: 'the project' },
    { es: 'el cambio', en: 'the change' },
    { es: 'cerrar', en: 'to close' },
    { es: 'decidir', en: 'to decide' },
    { es: 'la reunión', en: 'the meeting' },
    { es: 'el médico', en: 'the doctor' },
    { es: 'luego', en: 'later' },
    { es: 'a fin de mes', en: 'at the end of the month' },
    { es: 'por fin', en: 'finally' },
    { es: 'otra vez', en: 'again' },
    { es: 'valer', en: 'to be worth; vale = OK' }
  ],
  ex: [
    { q: 'Complete: Quiero que ___ (venir, tú) con nosotros.', opts: ['vengas', 'vienes', 'venir', 'vendrás'], a: 0, e: 'Querer que: vengas.' },
    { q: 'Complete: Espero ___ tiempo para leer. (tener, yo)', opts: ['tener', 'que tenga', 'tenga', 'que tengo'], a: 0, e: 'Same subject: infinitive.' },
    { q: 'Complete: Es necesario que ___ (hablar, nosotros).', opts: ['hablemos', 'hablamos', 'hablaremos', 'hablar'], a: 0, e: 'Hablemos, the subjunctive of hablar.' },
    { q: 'Complete: No creo que ___ (ser) tan difícil.', opts: ['sea', 'es', 'será', 'era'], a: 0, e: 'Denial: sea.' },
    { q: 'Complete: Es verdad que ___ (ser) difícil.', opts: ['es', 'sea', 'será que', 'fuera'], a: 0, e: 'A truth claim: indicative.' },
    { q: 'Complete: Me alegra que ___ (poder, tú) venir.', opts: ['puedas', 'puedes', 'podrás', 'poder'], a: 0, e: 'Emotion: puedas.' },
    { q: 'Complete: Ojalá ___ (hacer) buen tiempo.', opts: ['haga', 'hace', 'hará', 'hacía'], a: 0, e: 'Ojalá: haga.' },
    { q: 'What is the subjunctive of <em>ir</em> in the tú form?', opts: ['vayas', 'vas', 'irás', 'vas a ir'], a: 0, e: 'Vayas.' },
    { q: 'What is the subjunctive of <em>haber</em>?', opts: ['haya', 'hay', 'habrá', 'había'], a: 0, e: 'Haya.' },
    { q: 'Complete: Te pido que me lo ___ (decir, tú) ahora.', opts: ['digas', 'dices', 'dirás', 'decir'], a: 0, e: 'Pedir que: digas.' },
    { q: 'Complete: Es mejor que ___ (irse, tú) a casa.', opts: ['te vayas', 'te vas', 'irte', 'te irás'], a: 0, e: 'Irse: te vayas.' },
    { q: 'Complete: Aconsejo que ___ (descansar, usted) hoy.', opts: ['descanse', 'descansa', 'descansará', 'descansar'], a: 0, e: 'Descanse.' },
        { q: 'Which sentence is correct?', opts: ['Espero que no llueva.', 'Espero que no llueve.', 'Espero que no lloverá.', 'Espero no llueva.'], a: 0, e: 'Esperar que plus the weather: llueva.' },
    { q: 'Complete: Me molesta que ___ (llegar, ellos) tarde.', opts: ['lleguen', 'llegan', 'llegarán', 'llegar'], a: 0, e: 'Lleguen.' },
    { q: 'Complete: Sugiero que lo ___ (hacer, nosotros) juntos.', opts: ['hagamos', 'hacemos', 'haremos', 'hacer'], a: 0, e: 'Hacer: hagamos.' },
    { q: 'Complete: Es una pena que no ___ (venir, él).', opts: ['venga', 'viene', 'vendrá', 'venir'], a: 0, e: 'Venga.' },
    { q: 'Complete: Insisto en que ___ (venir, ustedes) con nosotros.', opts: ['vengan', 'vienen', 'vendrán', 'venir'], a: 0, e: 'Vengan.' },
    { q: 'Which is NOT a reason for the subjunctive?', opts: ['porque + a fact', 'querer que', 'es importante que', 'dudar que'], a: 0, e: 'Porque gives a reason as a fact: indicative.' },
    { q: 'Complete: Me alegro de que ___ (estar, vosotros) aquí.', opts: ['estéis', 'estáis', 'estar', 'estaréis'], a: 0, e: 'Estéis.' },
    { q: 'Complete: Quiero que ___ (saber, tú) la verdad.', opts: ['sepas', 'sabes', 'sabrás', 'saber'], a: 0, e: 'Sepas.' }
  ]
};
