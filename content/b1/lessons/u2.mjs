export default {
  n: 2,
  name: 'Doubt, opinion and the switch',
  es: 'La duda y la opinión',
  color: 'green',
  tint: 'rgba(42,101,83,.12)',
  blurb: 'Unit 1 was about wanting things. This one is about not being sure of them. The same verb changes mood depending on whether you affirm it or deny it, and a small group of conjunctions pulls the subjunctive in on its own. Four lessons, then a review.',
  lessons: [
    /* ---------------------------------------------------------------- b1-05 */
    {
      slug: 'b1-05',
      title: 'Doubt and denial: no creo que, dudo que',
      es: 'Creo que y no creo que',
      mins: 24,
      can: [
        'Switch between creo que and no creo que without stopping to think',
        'Use dudo que, no estoy seguro de que, es posible que and puede que',
        'Recognise that the no, not the verb, is what flips the mood',
        'Keep the indicative in a question like ¿crees que viene?'
      ],
      video: { id: 'CRvXpo45oHw', title: 'The subjunctive in Spanish: doubt, denial and disbelief', channel: 'The Language Tutor - Spanish', len: '8 min' },
      sections: [
        {
          h: 'The no does the work',
          p: [
            '<em>Creer</em> is the clearest place to see the whole system. <em>Creo que viene</em> affirms: I believe it, so the verb after it is reported as fact, in the indicative. Add <em>no</em> and the sentence denies instead of affirms: <em>no creo que venga</em>.',
            'Nothing else changed. The subject is the same, the verb is the same, the meaning is opposite, and the mood follows the meaning.'
          ],
          table: {
            head: ['Affirms', 'Denies'],
            rows: [
              ['Creo que <strong>viene</strong>. — I think he is coming.', 'No creo que <strong>venga</strong>. — I do not think he is coming.'],
              ['Pienso que <strong>es</strong> verdad.', 'No pienso que <strong>sea</strong> verdad.'],
              ['Me parece que <strong>está</strong> bien.', 'No me parece que <strong>esté</strong> bien.'],
              ['Estoy seguro de que <strong>puede</strong>.', 'No estoy seguro de que <strong>pueda</strong>.'],
              ['Es verdad que <strong>sabe</strong> mucho.', 'No es verdad que <strong>sepa</strong> tanto.']
            ]
          },
          note: { kind: 'warn', title: 'Only the negative flips it', body: '<em>No creo que viene</em> is the mistake to kill first. If the main clause is negative and the second verb has its own subject, the subjunctive is not optional.' }
        },
        {
          h: 'The verbs that are doubt from the start',
          p: ['Some verbs need no negative: they are doubt already. All of them take the subjunctive.'],
          table: {
            head: ['Expression', 'Example'],
            rows: [
              ['dudo que', 'Dudo que <strong>llegue</strong> a tiempo.'],
              ['dudo mucho que', 'Dudo mucho que <strong>sea</strong> verdad.'],
              ['no estoy seguro de que', 'No estoy seguro de que <strong>haya</strong> sitio.'],
              ['es posible que', 'Es posible que <strong>llueva</strong> esta tarde.'],
              ['es probable que', 'Es probable que <strong>tardemos</strong> una hora.'],
              ['puede que / puede ser que', 'Puede que <strong>tenga</strong> razón.'],
              ['no es seguro que', 'No es seguro que <strong>vengan</strong> todos.']
            ]
          }
        },
        {
          h: 'The ones that stay indicative',
          p: ['The mirror image matters as much. Anything that presents the second clause as known or likely keeps the indicative, however unsure you feel personally.'],
          table: {
            head: ['Expression', 'Example', 'Why'],
            rows: [
              ['creo que', 'Creo que <strong>va</strong> a llover.', 'affirms'],
              ['supongo que', 'Supongo que <strong>está</strong> en casa.', 'assumes as true'],
              ['imagino que', 'Imagino que <strong>habrás</strong> hablado con él.', 'assumes as true'],
              ['seguramente', 'Seguramente <strong>viene</strong> mañana.', 'presents it as likely fact'],
              ['probablemente', 'Probablemente <strong>llega</strong> tarde.', 'presents it as likely fact'],
              ['está claro que', 'Está claro que <strong>sabe</strong> lo que hace.', 'states a fact']
            ]
          },
          note: { kind: 'tip', title: 'Likely is not doubtful', body: 'Probablemente and seguramente feel uncertain in English, but Spanish treats them as near-fact and keeps the indicative. <em>Es probable que</em>, with que, takes the subjunctive; <em>probablemente</em>, on its own, does not.' }
        },
        {
          h: 'Questions: creer stays indicative',
          p: ['A question with <em>creer</em> asks for information rather than doubting it, and the indicative follows: <em>¿Crees que viene?</em>, <em>¿Piensas que es buena idea?</em>. The subjunctive appears in questions only when the question itself is a doubt, usually with <em>dudar</em>: <em>¿Dudas que sea verdad?</em>'],
          examples: [
            ['¿Crees que <strong>va</strong> a venir?', 'Do you think he is going to come?'],
            ['¿Piensas que <strong>es</strong> una buena idea?', 'Do you think it is a good idea?'],
            ['¿Dudas que <strong>sea</strong> verdad?', 'Do you doubt that it is true?'],
            ['¿No crees que <strong>deberíamos</strong> llamar?', 'Do you not think we should call?']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['No creo que el tren llegue antes de las ocho.', 'I do not think the train arrives before eight.'],
            ['Dudo que encuentren un piso tan barato en el centro.', 'I doubt they will find such a cheap flat in the centre.'],
            ['Es posible que haya un error en la cuenta.', 'There may be a mistake in the bill.'],
            ['Puede que tengas razón, pero no estoy seguro.', 'You may be right, but I am not sure.'],
            ['No me parece que sea el momento de hablar de eso.', 'I do not think this is the moment to talk about that.'],
            ['Supongo que ya lo sabes, pero te lo digo igual.', 'I suppose you already know, but I will tell you anyway.']
          ]
        }
      ],
      vocab: [
        { es: 'creer', en: 'to think, to believe' },
        { es: 'pensar', en: 'to think' },
        { es: 'dudar', en: 'to doubt' },
        { es: 'suponer', en: 'to suppose' },
        { es: 'imaginar', en: 'to imagine' },
        { es: 'parecer', en: 'to seem' },
        { es: 'seguro', en: 'sure' },
        { es: 'probable', en: 'likely' },
        { es: 'posible', en: 'possible' },
        { es: 'seguramente', en: 'probably, surely' },
        { es: 'probablemente', en: 'probably' },
        { es: 'la razón', en: 'the reason; tener razón = to be right' },
        { es: 'el error', en: 'the mistake' },
        { es: 'la cuenta', en: 'the bill' },
        { es: 'el momento', en: 'the moment' },
        { es: 'tardar', en: 'to take (time), to be late' },
        { es: 'igual', en: 'anyway; the same' },
        { es: 'tan', en: 'so, as' }
      ],
      ex: [
        { q: 'Complete: Creo que ___ (venir, él) mañana.', opts: ['viene', 'venga', 'viniera', 'vendría'], a: 0, e: 'Creo que affirms: indicative.' },
        { q: 'Complete: No creo que ___ (venir, él) mañana.', opts: ['venga', 'viene', 'vendrá', 'venir'], a: 0, e: 'No creo que denies: subjunctive.' },
        { q: 'Complete: Dudo que ___ (ser) verdad.', opts: ['sea', 'es', 'será', 'era'], a: 0, e: 'Dudar que always takes the subjunctive.' },
        { q: 'Complete: Es posible que ___ (llover) esta tarde.', opts: ['llueva', 'llueve', 'lloverá', 'llovía'], a: 0, e: 'Posibility: llueva.' },
        { q: 'Complete: Puede que ___ (tener, él) razón.', opts: ['tenga', 'tiene', 'tendrá', 'tener'], a: 0, e: 'Puede que: tenga.' },
        { q: 'Complete: No estoy seguro de que ___ (haber) sitio.', opts: ['haya', 'hay', 'habrá', 'había'], a: 0, e: 'Doubt with a negative: haya.' },
        { q: 'Complete: Supongo que ya lo ___ (saber, tú).', opts: ['sabes', 'sepas', 'sabrás que', 'supieras'], a: 0, e: 'Supongo que assumes it is true: indicative.' },
        { q: 'Complete: Probablemente ___ (llegar, ellos) tarde.', opts: ['llegan', 'lleguen', 'llegarán que', 'llegaran'], a: 0, e: 'Probablemente presents it as likely fact: indicative.' },
        { q: 'Complete: Es probable que ___ (llegar, ellos) tarde.', opts: ['lleguen', 'llegan', 'llegarán', 'llegar'], a: 0, e: 'Es probable que, with que, takes the subjunctive.' },
        { q: 'Complete: ¿___ que viene? (creer, tú)', opts: ['Crees', 'Creas', 'Creerás', 'Crearas'], a: 0, e: 'A question with creer asks for information: indicative.' },
        { q: 'Complete: ¿___ que sea verdad? (dudar, tú)', opts: ['Dudas', 'Dudes', 'Dudarás', 'Dudaras'], a: 0, e: 'Dudar in a question still carries doubt into the second clause: sea.' },
        { q: 'Which sentence is wrong?', opts: ['No creo que viene.', 'No creo que venga.', 'Creo que viene.', 'Dudo que venga.'], a: 0, e: 'No creo que needs the subjunctive.' },
        { q: 'Complete: No me parece que ___ (ser) el momento.', opts: ['sea', 'es', 'será', 'era'], a: 0, e: 'Negative opinion: sea.' },
        { q: 'Complete: Me parece que ___ (estar) en casa.', opts: ['está', 'esté', 'estuviera', 'esté o está'], a: 0, e: 'Affirmative opinion: indicative.' },
        { q: 'Complete: No es verdad que ___ (saber) tanto.', opts: ['sepa', 'sabe', 'sabrá', 'sabía'], a: 0, e: 'Denial of a fact claim: sepa.' },
        { q: 'Complete: Es verdad que ___ (saber) mucho.', opts: ['sabe', 'sepa', 'supiera', 'sabrá que'], a: 0, e: 'Es verdad que states a fact: indicative.' },
        { q: 'Complete: Puede ser que ___ (venir, ellos) más tarde.', opts: ['vengan', 'vienen', 'vendrán', 'venir'], a: 0, e: 'Puede ser que: vengan.' },
        { q: 'Which word does NOT force the subjunctive?', opts: ['seguramente', 'dudo que', 'es posible que', 'no creo que'], a: 0, e: 'Seguramente presents it as likely fact: indicative.' },
        { q: 'Complete: Dudo mucho que ___ (poder, nosotros) terminar hoy.', opts: ['podamos', 'podemos', 'podremos', 'poder'], a: 0, e: 'Podamos.' },
        { q: 'Complete: No estoy seguro de que ___ (ser) una buena idea.', opts: ['sea', 'es', 'será', 'era'], a: 0, e: 'Sea.' }
      ]
    },
    /* ---------------------------------------------------------------- b1-06 */
    {
      slug: 'b1-06',
      title: 'Opinion and possibility: me parece que, es posible que',
      es: 'La opinión y la posibilidad',
      mins: 22,
      can: [
        'Give an opinion without claiming it as fact',
        'Use me parece que against me parece bien que, and know why they differ',
        'Say how likely something is, with the mood to match',
        'Keep the infinitive when the opinion is about your own action'
      ],
    video: { id: 'TzHqOZszKZY', title: "428 - No creo que + Present Subjunctive", channel: "Profesor Pablo Spanish Learning Systems", len: '12 min' },
      sections: [
        {
          h: 'Two kinds of opinion',
          p: [
            'An opinion about what is true takes the indicative: <em>me parece que está bien</em>, <em>creo que es caro</em>. The speaker is offering a judgement on a fact, and Spanish reports it as a fact.',
            'A judgement about what someone should do, or about how a situation makes you feel, takes the subjunctive: <em>me parece bien que vengas</em>, <em>me parece mal que no avisen</em>. The subject changes, and the second clause is no longer a fact but an evaluation.'
          ],
          table: {
            head: ['Structure', 'Example', 'Mood'],
            rows: [
              ['me parece que + fact', 'Me parece que <strong>es</strong> demasiado caro.', 'indicative'],
              ['me parece bien / mal / raro que', 'Me parece bien que <strong>vengas</strong>.', 'subjunctive'],
              ['creo que + fact', 'Creo que <strong>tiene</strong> razón.', 'indicative'],
              ['no creo que + fact', 'No creo que <strong>tenga</strong> razón.', 'subjunctive'],
              ['está claro que', 'Está claro que <strong>hay</strong> un problema.', 'indicative'],
              ['es posible que', 'Es posible que <strong>haya</strong> un problema.', 'subjunctive']
            ]
          }
        },
        {
          h: 'How sure, and how you say it',
          p: ['Spanish has a ladder of certainty, and the mood changes as you go down it. Learning the ladder is more useful than learning a rule.'],
          table: {
            head: ['How sure', 'Expression', 'Example'],
            rows: [
              ['certain', 'estoy seguro de que', 'Estoy seguro de que <strong>viene</strong>.'],
              ['fairly sure', 'creo que, me parece que', 'Creo que <strong>viene</strong>.'],
              ['likely', 'seguramente, probablemente', 'Seguramente <strong>viene</strong>.'],
              ['possible', 'es posible que, puede que', 'Es posible que <strong>venga</strong>.'],
              ['doubtful', 'dudo que, es poco probable que', 'Dudo que <strong>venga</strong>.'],
              ['denied', 'no creo que, no es verdad que', 'No creo que <strong>venga</strong>.']
            ]
          },
          note: { kind: 'tip', title: 'A ladder you can hear', body: 'Read the column aloud. The top four sound like statements; the bottom two sound like hedging. That is exactly the difference the mood is marking.' }
        },
        {
          h: 'Opinions about your own actions',
          p: ['When the opinion is about something you will do yourself, there is no second subject and no subjunctive: the infinitive follows.'],
          examples: [
            ['Me parece importante <strong>hablar</strong> con él.', 'I think it is important to talk to him.'],
            ['Creo que es mejor <strong>esperar</strong>.', 'I think it is better to wait.'],
            ['Es posible <strong>terminar</strong> hoy.', 'It is possible to finish today.'],
            ['No creo que <strong>sea</strong> necesario <strong>llamar</strong> a esta hora.', 'I do not think it is necessary to call at this hour.']
          ],
          note: { kind: 'warn', title: 'Do not double up', body: '<em>Creo que es mejor esperar</em> is right. <em>Creo que sea mejor esperar</em> is wrong, because creer affirms. The subjunctive belongs to the negative and to the impersonal, not to a plain opinion.' }
        },
        {
          h: 'In use',
          examples: [
            ['Me parece que el precio es razonable, pero no estoy seguro.', 'I think the price is reasonable, but I am not sure.'],
            ['Me parece bien que lo hablemos mañana con calma.', 'I think it is good that we talk about it calmly tomorrow.'],
            ['Es posible que lleguen antes de lo que pensábamos.', 'They may arrive earlier than we thought.'],
            ['No creo que sea el mejor momento para pedir un aumento.', 'I do not think it is the best moment to ask for a raise.'],
            ['Seguramente ya lo han cerrado, es tardísimo.', 'They have probably closed already, it is very late.'],
            ['Puede que tengas razón y yo esté equivocado.', 'You may be right and I may be wrong.']
          ]
        }
      ],
      vocab: [
        { es: 'razonable', en: 'reasonable' },
        { es: 'caro', en: 'expensive' },
        { es: 'barato', en: 'cheap' },
        { es: 'el precio', en: 'the price' },
        { es: 'el aumento', en: 'the raise, the increase' },
        { es: 'equivocado', en: 'wrong, mistaken' },
        { es: 'tardísimo', en: 'very late' },
        { es: 'con calma', en: 'calmly, without rushing' },
        { es: 'lo que', en: 'what, that which' },
        { es: 'pensar en', en: 'to think about' },
        { es: 'estar de acuerdo', en: 'to agree' },
        { es: 'la idea', en: 'the idea' },
        { es: 'el plan', en: 'the plan' },
        { es: 'mejor', en: 'better' },
        { es: 'peor', en: 'worse' }
      ],
      ex: [
        { q: 'Complete: Me parece que ___ (ser) demasiado caro.', opts: ['es', 'sea', 'fuera', 'será que'], a: 0, e: 'An opinion about a fact: indicative.' },
        { q: 'Complete: Me parece bien que ___ (venir, tú).', opts: ['vengas', 'vienes', 'vendrás', 'venir'], a: 0, e: 'A judgement about someone else\'s action: subjunctive.' },
        { q: 'Complete: Está claro que ___ (haber) un problema.', opts: ['hay', 'haya', 'habrá que', 'hubiera'], a: 0, e: 'Está claro que states a fact.' },
        { q: 'Complete: Es posible que ___ (haber) un problema.', opts: ['haya', 'hay', 'habrá', 'había'], a: 0, e: 'Posibility: haya.' },
        { q: 'Complete: Creo que es mejor ___ (esperar).', opts: ['esperar', 'que esperemos', 'esperemos', 'que espero'], a: 0, e: 'Same subject: infinitive.' },
        { q: 'Complete: No creo que ___ (ser) necesario llamar.', opts: ['sea', 'es', 'será', 'era'], a: 0, e: 'Negative opinion: sea.' },
        { q: 'Which is the most certain?', opts: ['Estoy seguro de que viene.', 'Creo que viene.', 'Es posible que venga.', 'Dudo que venga.'], a: 0, e: 'Estoy seguro de que is the top of the ladder.' },
        { q: 'Complete: Seguramente ___ (venir, ellos) en tren.', opts: ['vienen', 'vengan', 'vinieran', 'venir'], a: 0, e: 'Seguramente presents it as likely fact: indicative.' },
        { q: 'Complete: Dudo que ___ (poder, él) terminar hoy.', opts: ['pueda', 'puede', 'podrá', 'poder'], a: 0, e: 'Duda: pueda.' },
        { q: 'Complete: Me parece mal que no ___ (avisar, ellos).', opts: ['avisen', 'avisan', 'avisarán', 'avisar'], a: 0, e: 'A judgement: avisen.' },
        { q: 'Which sentence is wrong?', opts: ['Creo que sea mejor esperar.', 'Creo que es mejor esperar.', 'No creo que sea mejor esperar.', 'Es posible que sea mejor esperar.'], a: 0, e: 'Creer affirms, so the indicative follows.' },
        { q: 'Complete: Es poco probable que ___ (llegar, ellos) hoy.', opts: ['lleguen', 'llegan', 'llegarán', 'llegar'], a: 0, e: 'Es poco probable que: lleguen.' },
        { q: 'Complete: Puede que ___ (tener) razón.', opts: ['tenga', 'tiene', 'tendrá', 'tener'], a: 0, e: 'Tenga.' },
        { q: 'Complete: Me parece importante ___ (hablar) con él.', opts: ['hablar', 'que hable', 'hable', 'que hablo'], a: 0, e: 'Same subject: infinitive.' },
        { q: 'Complete: No me parece que ___ (ser) el mejor momento.', opts: ['sea', 'es', 'será', 'era'], a: 0, e: 'Sea.' },
        { q: 'Complete: Probablemente ya ___ (cerrar, ellos).', opts: ['han cerrado', 'hayan cerrado', 'habrán que', 'cerraran'], a: 0, e: 'Probablemente + indicative: han cerrado.' },
        { q: 'Which pair is right?', opts: ['es posible que venga / probablemente viene', 'es posible que viene / probablemente venga', 'es posible que venga / probablemente venga', 'es posible que viene / probablemente viene'], a: 0, e: 'Que takes the subjunctive; the adverb keeps the indicative.' },
        { q: 'Complete: Creo que ___ (tener, él) razón.', opts: ['tiene', 'tenga', 'tuviera', 'tenga o tiene'], a: 0, e: 'Tiene.' },
        { q: 'Complete: No estoy seguro de que ___ (ser) una buena idea.', opts: ['sea', 'es', 'será', 'era'], a: 0, e: 'Sea.' },
        { q: 'Complete: Imagino que ya ___ (hablar, tú) con ella.', opts: ['has hablado', 'hayas hablado', 'habrás que', 'hablaras'], a: 0, e: 'Imagino que assumes it: indicative, present perfect.' }
      ]
    },
    /* ---------------------------------------------------------------- b1-07 */
    {
      slug: 'b1-07',
      title: 'The conjunctions that force it',
      es: 'Las conjunciones con subjuntivo',
      mins: 26,
      can: [
        'Use para que, antes de que, cuando, en cuanto and hasta que with the right mood',
        'Choose between para and para que, antes de and antes de que',
        'Use aunque with both moods and say what the difference is',
        'Recognise sin que and a menos que'
      ],
      video: { id: 'dVNeakxKjHk', title: "SPANISH SUBJUNCTIVE | How to express emotions and feelings", channel: "Speak Spanish With Paula", len: '14 min' },
      sections: [
        {
          h: 'Purpose: para que',
          p: [
            '<em>Para</em> gives a purpose when the subject does not change: <em>estudio para aprender</em>. When the purpose belongs to someone else, Spanish needs <em>para que</em> and the subjunctive: <em>te lo digo para que lo sepas</em>.',
            'The same contrast runs through the whole unit. Two subjects, two clauses, subjunctive.'
          ],
          table: {
            head: ['One subject', 'Two subjects'],
            rows: [
              ['Estudio para <strong>aprender</strong>.', 'Te lo explico para que lo <strong>entiendas</strong>.'],
              ['Trabajo para <strong>vivir</strong>.', 'Trabajo para que mi hijo <strong>estudie</strong>.'],
              ['Lo hago para <strong>ayudar</strong>.', 'Lo hago para que me <strong>ayudes</strong>.'],
              ['Hablo despacio para <strong>ser</strong> claro.', 'Hablo despacio para que me <strong>entiendan</strong>.']
            ]
          }
        },
        {
          h: 'Time: antes de que, cuando, en cuanto, hasta que',
          p: [
            'Time clauses are indicative when they describe something that happens regularly, and subjunctive when they point at a moment that has not arrived yet. The future is always unarrived.',
            '<em>Antes de que</em> is the one that is always subjunctive, because by definition the thing has not happened yet.'
          ],
          table: {
            head: ['Connector', 'Indicative: a habit or a fact', 'Subjunctive: a future moment'],
            rows: [
              ['cuando', 'Cuando <strong>llego</strong> a casa, ceno a las ocho.', 'Cuando <strong>llegue</strong>, te llamo.'],
              ['en cuanto', 'En cuanto <strong>ve</strong> el coche, se pone contento.', 'En cuanto <strong>llegue</strong>, salimos.'],
              ['hasta que', 'Hasta que no <strong>acaba</strong>, no se levanta.', 'Espera hasta que <strong>acabe</strong>.'],
              ['antes de que', '(not used with the indicative)', 'Antes de que <strong>te vayas</strong>, dime una cosa.'],
              ['después de que', 'Después de que <strong>comemos</strong>, paseamos.', 'Después de que <strong>comamos</strong>, pasearemos.']
            ]
          },
          note: { kind: 'tip', title: 'The test', body: 'Ask: has this happened, or does it happen? Indicative. Is it a moment in the future I am pointing at? Subjunctive. <em>Cuando llego</em> happens every day; <em>cuando llegue</em> has not happened yet.' }
        },
        {
          h: 'Concession: aunque, and the difference that matters',
          p: [
            '<em>Aunque</em> takes both moods, and the choice changes the meaning rather than the grammar. With the indicative it concedes a fact: <em>aunque llueve, salgo</em>, it is raining and I am going out anyway. With the subjunctive it concedes a hypothesis: <em>aunque llueva, salgo</em>, even if it rains, I am going out.',
            'This is the clearest example in Spanish of the mood carrying meaning rather than following a rule.'
          ],
          table: {
            head: ['Spanish', 'English', 'What it concedes'],
            rows: [
              ['Aunque <strong>es</strong> caro, lo voy a comprar.', 'Although it is expensive, I am going to buy it.', 'a fact'],
              ['Aunque <strong>sea</strong> caro, lo voy a comprar.', 'Even if it is expensive, I am going to buy it.', 'a hypothesis'],
              ['Aunque <strong>llueve</strong>, salimos.', 'Although it is raining, we are going out.', 'a fact'],
              ['Aunque <strong>llueva</strong>, salimos.', 'Even if it rains, we are going out.', 'a hypothesis']
            ]
          }
        },
        {
          h: 'The rest of the family',
          table: {
            head: ['Connector', 'Meaning', 'Example'],
            rows: [
              ['sin que', 'without (someone doing something)', 'Salió sin que lo <strong>viéramos</strong>.'],
              ['a menos que', 'unless', 'No voy a menos que me <strong>llamen</strong>.'],
              ['con tal de que', 'provided that', 'Lo hago con tal de que me <strong>ayudes</strong>.'],
              ['de modo que / de manera que', 'so that', 'Habla alto de modo que todos lo <strong>oigan</strong>.'],
              ['por miedo a que', 'for fear that', 'No llamé por miedo a que se <strong>enfadara</strong>.'],
              ['en caso de que', 'in case', 'Lleva paraguas en caso de que <strong>llueva</strong>.']
            ]
          },
          note: { kind: 'warn', title: 'Antes de, not antes de que', body: 'With one subject, use the infinitive: <em>antes de salir</em>, <em>después de comer</em>. With two subjects, add que and the subjunctive: <em>antes de que salgas</em>. Same rule as para / para que.' }
        },
        {
          h: 'In use',
          examples: [
            ['Te dejo las llaves para que entres cuando llegues.', 'I will leave you the keys so that you can get in when you arrive.'],
            ['Antes de que te vayas, ¿puedes firmar aquí?', 'Before you go, can you sign here?'],
            ['Cuando termine la reunión, te aviso.', 'When the meeting ends, I will let you know.'],
            ['Espera hasta que baje el precio.', 'Wait until the price comes down.'],
            ['Aunque no me creas, es verdad.', 'Even if you do not believe me, it is true.'],
            ['Salimos sin que nadie nos viera.', 'We left without anyone seeing us.'],
            ['No te lo digo para que te enfades.', 'I am not telling you so that you get annoyed.']
          ]
        }
      ],
      vocab: [
        { es: 'para que', en: 'so that, in order that' },
        { es: 'antes de que', en: 'before' },
        { es: 'después de que', en: 'after' },
        { es: 'en cuanto', en: 'as soon as' },
        { es: 'hasta que', en: 'until' },
        { es: 'aunque', en: 'although, even if' },
        { es: 'sin que', en: 'without' },
        { es: 'a menos que', en: 'unless' },
        { es: 'con tal de que', en: 'provided that' },
        { es: 'en caso de que', en: 'in case' },
        { es: 'de modo que', en: 'so that' },
        { es: 'el miedo', en: 'the fear' },
        { es: 'enfadarse', en: 'to get annoyed, to get angry' },
        { es: 'la llave', en: 'the key' },
        { es: 'firmar', en: 'to sign' },
        { es: 'el paraguas', en: 'the umbrella' },
        { es: 'bajar', en: 'to go down, to come down' },
        { es: 'alto', en: 'loud, tall, high' }
      ],
      ex: [
        { q: 'Complete: Te lo explico para que lo ___ (entender, tú).', opts: ['entiendas', 'entiendes', 'entenderás', 'entender'], a: 0, e: 'Para que plus a second subject: entiendas.' },
        { q: 'Complete: Estudio para ___ (aprender).', opts: ['aprender', 'que aprenda', 'aprenda', 'que aprendo'], a: 0, e: 'One subject: para + infinitive.' },
        { q: 'Complete: Antes de que ___ (salir, tú), dime una cosa.', opts: ['salgas', 'sales', 'saldrás', 'salir'], a: 0, e: 'Antes de que always takes the subjunctive.' },
        { q: 'Complete: Antes de ___ (salir), cierra la puerta.', opts: ['salir', 'que salga', 'salga', 'que salgo'], a: 0, e: 'Same subject: antes de + infinitive.' },
        { q: 'Complete: Cuando ___ (llegar, yo) a casa, te llamo.', opts: ['llegue', 'llego', 'llegaré', 'llegaba'], a: 0, e: 'A future moment: llegue.' },
        { q: 'Complete: Cuando ___ (llegar, yo) a casa, ceno a las ocho. (a habit)', opts: ['llego', 'llegue', 'llegaré', 'llegara'], a: 0, e: 'A habit: indicative.' },
        { q: 'Complete: Espera hasta que ___ (acabar, él).', opts: ['acabe', 'acaba', 'acabará', 'acabar'], a: 0, e: 'Hasta que plus a future moment: acabe.' },
        { q: 'Complete: En cuanto ___ (llegar, ellos), salimos.', opts: ['lleguen', 'llegan', 'llegarán', 'llegar'], a: 0, e: 'Lleguen.' },
        { q: 'Complete: Aunque ___ (ser) caro, lo voy a comprar. (a fact)', opts: ['es', 'sea', 'fuera', 'será'], a: 0, e: 'Although it is expensive: indicative, a fact conceded.' },
        { q: 'Complete: Aunque ___ (ser) caro, lo voy a comprar. (even if)', opts: ['sea', 'es', 'era', 'será'], a: 0, e: 'Even if it is expensive: subjunctive, a hypothesis.' },
        { q: 'Complete: Salimos sin que nadie nos ___ (ver).', opts: ['viera', 'veía', 'vio', 'ver'], a: 0, e: 'Sin que takes the subjunctive: viera.' },
        { q: 'Complete: No voy a menos que me ___ (llamar, ellos).', opts: ['llamen', 'llaman', 'llamarán', 'llamar'], a: 0, e: 'A menos que: llamen.' },
        { q: 'Complete: Lleva paraguas en caso de que ___ (llover).', opts: ['llueva', 'llueve', 'lloverá', 'llovía'], a: 0, e: 'En caso de que: llueva.' },
        { q: 'Complete: Habla alto de modo que todos te ___ (oír).', opts: ['oigan', 'oyen', 'oirán', 'oír'], a: 0, e: 'De modo que plus a purpose: oigan.' },
        { q: 'Complete: Trabajo para que mi hijo ___ (estudiar) en la universidad.', opts: ['estudie', 'estudia', 'estudiará', 'estudiar'], a: 0, e: 'Two subjects: estudie.' },
        { q: 'Which is wrong?', opts: ['Antes de que sales, cierra.', 'Antes de que salgas, cierra.', 'Antes de salir, cierra.', 'Antes de que te vayas, cierra.'], a: 0, e: 'Antes de que takes the subjunctive: salgas.' },
        { q: 'Complete: Después de que ___ (comer, nosotros), pasearemos.', opts: ['comamos', 'comemos', 'comeremos', 'comer'], a: 0, e: 'A future moment: comamos.' },
        { q: 'Complete: Lo hago con tal de que me ___ (ayudar, tú).', opts: ['ayudes', 'ayudas', 'ayudarás', 'ayudar'], a: 0, e: 'Con tal de que: ayudes.' },
        { q: 'What does aunque llueva mean?', opts: ['even if it rains', 'although it is raining', 'because it rains', 'unless it rains'], a: 0, e: 'The subjunctive makes it a hypothesis: even if.' },
        { q: 'Complete: Te aviso en cuanto ___ (saber, yo) algo.', opts: ['sepa', 'sé', 'sabré', 'sabía'], a: 0, e: 'Sepa.' }
      ]
    },
    /* ---------------------------------------------------------------- b1-08 */
    {
      slug: 'b1-08',
      title: 'Maybe, probably: how much you commit',
      es: 'Quizá, tal vez, a lo mejor',
      mins: 20,
      can: [
        'Choose between quizá, tal vez, a lo mejor and puede que',
        'Match the mood to the word instead of guessing',
        'Hedge an opinion without turning it into a doubt',
        'Recognise the constructions that look like doubt and are not'
      ],
      video: { id: 'B-JfFeDJ8aY', title: '3 Ways to Say "Maybe" in Spanish (Without the Subjunctive)', channel: 'Coffee Break Spanish', len: '9 min' },
      sections: [
        {
          h: 'Four ways to say maybe, two moods',
          p: [
            'English has one word for maybe. Spanish has four common ones, and they do not all take the same mood. This is one of the few places where the choice is purely lexical: the word decides.',
            '<em>Quizá(s)</em> and <em>tal vez</em> take the subjunctive when they express genuine doubt, and the indicative when the speaker leans towards yes. <em>A lo mejor</em> always takes the indicative. <em>Puede que</em> always takes the subjunctive.'
          ],
          table: {
            head: ['Word', 'Mood', 'Example'],
            rows: [
              ['quizá / quizás', 'subjunctive (usually)', 'Quizá <strong>venga</strong> mañana.'],
              ['tal vez', 'subjunctive (usually)', 'Tal vez <strong>sea</strong> mejor esperar.'],
              ['a lo mejor', 'indicative, always', 'A lo mejor <strong>viene</strong> mañana.'],
              ['puede que', 'subjunctive, always', 'Puede que <strong>venga</strong> mañana.'],
              ['puede ser que', 'subjunctive, always', 'Puede ser que <strong>llegue</strong> tarde.'],
              ['igual', 'indicative, colloquial', 'Igual <strong>llueve</strong> esta tarde.'],
              ['lo mismo', 'indicative, colloquial', 'Lo mismo <strong>no</strong> <strong>viene</strong>.']
            ]
          },
          note: { kind: 'tip', title: 'Why a lo mejor is different', body: 'A lo mejor comes from <em>a lo mejor</em>, at best: it presents the possibility as a real option the speaker is putting forward, not as a doubt. That is why it takes the indicative and quizá does not.' }
        },
        {
          h: 'The one that flips with the mood',
          p: ['<em>Quizá</em> and <em>tal vez</em> can take either mood, and the choice is a real difference in how much the speaker believes it. Subjunctive: I do not know. Indicative: I half expect it.'],
          table: {
            head: ['Sentence', 'What it says'],
            rows: [
              ['Quizá <strong>venga</strong>.', 'He might come. (I do not know.)'],
              ['Quizá <strong>viene</strong>.', 'Maybe he is coming. (I half expect it.)'],
              ['Tal vez <strong>haya</strong> un problema.', 'There may be a problem.'],
              ['Tal vez <strong>hay</strong> un problema.', 'There is probably a problem.'],
              ['Quizás <strong>pueda</strong> ayudarte.', 'I might be able to help you.'],
              ['Quizás <strong>puedo</strong> ayudarte.', 'I think I can probably help you.']
            ]
          }
        },
        {
          h: 'Hedging without doubting',
          p: [
            'There is a second way to be less committed, and it does not touch the mood at all: soften the main verb. <em>Diría que</em>, <em>me atrevería a decir que</em>, <em>supongo que</em>, <em>imagino que</em>, <em>me da la impresión de que</em>. All of these keep the indicative, because they still present the second clause as something the speaker holds to be true.',
            'This is the difference between hedging and doubting: hedging lowers your volume, doubting removes the claim.'
          ],
          examples: [
            ['<strong>Diría que</strong> es el mejor restaurante del barrio.', 'I would say it is the best restaurant in the neighbourhood.'],
            ['<strong>Me da la impresión de que</strong> no le gustó la idea.', 'I get the impression he did not like the idea.'],
            ['<strong>Supongo que</strong> ya lo habéis hablado.', 'I suppose you have already talked about it.'],
            ['<strong>Me atrevería a decir que</strong> va a ganar él.', 'I would go so far as to say he is going to win.'],
            ['<strong>Puede que</strong> tengas razón, pero no lo veo así.', 'You may be right, but I do not see it that way.']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['Quizá lo dejemos para la semana que viene.', 'We might leave it for next week.'],
            ['Tal vez deberíamos preguntar antes de entrar.', 'Maybe we should ask before going in.'],
            ['A lo mejor no es tan difícil como parece.', 'Maybe it is not as difficult as it looks.'],
            ['Puede que haya cambiado de opinión.', 'He may have changed his mind.'],
            ['Igual me quedo en casa esta noche.', 'I might stay at home tonight.'],
            ['Diría que el tren sale a las siete, pero compruébalo.', 'I would say the train leaves at seven, but check it.']
          ]
        }
      ],
      vocab: [
        { es: 'quizá / quizás', en: 'maybe, perhaps' },
        { es: 'tal vez', en: 'maybe, perhaps' },
        { es: 'a lo mejor', en: 'maybe (colloquial)' },
        { es: 'puede que', en: 'it may be that' },
        { es: 'igual', en: 'maybe (colloquial, Spain)' },
        { es: 'lo mismo', en: 'maybe (colloquial)' },
        { es: 'la impresión', en: 'the impression' },
        { es: 'atreverse a', en: 'to dare to' },
        { es: 'cambiar de opinión', en: 'to change one\'s mind' },
        { es: 'comprobar', en: 'to check' },
        { es: 'el barrio', en: 'the neighbourhood' },
        { es: 'dejar para', en: 'to leave for (later)' },
        { es: 'parecer', en: 'to seem' },
        { es: 'la semana que viene', en: 'next week' }
      ],
      ex: [
        { q: 'Complete: Quizá ___ (venir, él) mañana.', opts: ['venga', 'viene', 'vendrá', 'venir'], a: 0, e: 'Quizá with genuine doubt: venga.' },
        { q: 'Complete: A lo mejor ___ (venir, él) mañana.', opts: ['viene', 'venga', 'vendrá que', 'viniera'], a: 0, e: 'A lo mejor always takes the indicative: viene.' },
        { q: 'Complete: Puede que ___ (ser) mejor esperar.', opts: ['sea', 'es', 'será', 'era'], a: 0, e: 'Puede que always takes the subjunctive: sea.' },
        { q: 'Complete: Tal vez ___ (haber) un problema.', opts: ['haya', 'hay', 'habrá', 'había'], a: 0, e: 'Tal vez with doubt: haya.' },
        { q: 'Which one always takes the indicative?', opts: ['a lo mejor', 'puede que', 'quizá', 'tal vez'], a: 0, e: 'A lo mejor always takes the indicative.' },
        { q: 'Which one always takes the subjunctive?', opts: ['puede que', 'a lo mejor', 'igual', 'lo mismo'], a: 0, e: 'Puede que always takes the subjunctive.' },
        { q: 'Complete: Igual ___ (llover) esta tarde.', opts: ['llueve', 'llueva', 'lloverá que', 'lloviera'], a: 0, e: 'Igual, colloquial: indicative.' },
        { q: 'Complete: Diría que ___ (ser) el mejor del barrio.', opts: ['es', 'sea', 'fuera', 'será que'], a: 0, e: 'Diría que still holds the claim as true: indicative.' },
        { q: 'Complete: Supongo que ya lo ___ (hablar, vosotros).', opts: ['habéis hablado', 'hayáis hablado', 'habréis que', 'hablarais'], a: 0, e: 'Supongo que: indicative.' },
        { q: 'What does the subjunctive after quizá signal?', opts: ['genuine doubt', 'certainty', 'a command', 'the past'], a: 0, e: 'Subjunctive: I do not know. Indicative: I half expect it.' },
        { q: 'Complete: Puede ser que ___ (llegar, ellos) tarde.', opts: ['lleguen', 'llegan', 'llegarán', 'llegar'], a: 0, e: 'Lleguen.' },
        { q: 'Complete: Lo mismo no ___ (venir) nadie.', opts: ['viene', 'venga', 'vendrá que', 'viniera'], a: 0, e: 'Lo mismo is colloquial and takes the indicative.' },
        { q: 'Which sentence is wrong?', opts: ['A lo mejor venga.', 'A lo mejor viene.', 'Puede que venga.', 'Quizá venga.'], a: 0, e: 'A lo mejor takes the indicative: viene.' },
        { q: 'Complete: Me da la impresión de que no le ___ (gustar) la idea.', opts: ['gustó', 'gustara', 'guste', 'gustará que'], a: 0, e: 'A hedge about the past: indicative.' },
        { q: 'Complete: Quizás ___ (poder, yo) ayudarte.', opts: ['pueda', 'puedo', 'podré', 'poder'], a: 0, e: 'Doubt: pueda.' },
        { q: 'Complete: Tal vez ___ (ser) mejor llamar antes.', opts: ['sea', 'es', 'será', 'era'], a: 0, e: 'Sea.' },
        { q: 'What does hedging with diría que do?', opts: ['lowers the volume without removing the claim', 'turns the claim into a doubt', 'makes it past tense', 'makes it a command'], a: 0, e: 'Hedging softens; doubt removes the claim.' },
        { q: 'Complete: Puede que ya ___ (irse, ellos).', opts: ['se hayan ido', 'se han ido', 'se habrán ido', 'irse'], a: 0, e: 'Present perfect subjunctive: se hayan ido.' },
        { q: 'Complete: A lo mejor no ___ (ser) tan difícil.', opts: ['es', 'sea', 'fuera', 'será que'], a: 0, e: 'Es.' },
        { q: 'Complete: Tal vez ___ (deber, nosotros) preguntar antes.', opts: ['deberíamos', 'debiéramos', 'debemos', 'deber'], a: 0, e: 'With tal vez the conditional is the natural hedge: deberíamos. The imperfect subjunctive, debiéramos, is also correct and more formal.' }
      ]
    }
  ]
};
