export default {
  n: 1,
  name: 'The subjunctive, completed',
  es: 'El subjuntivo completo',
  color: 'blue',
  tint: 'rgba(43,86,127,.12)',
  blurb: 'B1 gave you the subjunctive as a set of triggers. B2 gives you the whole system: the two compound forms, the way the tenses combine, and the places where the mood stands on its own without a main clause to lean on.',
  lessons: [
    /* ---------------------------------------------------------------- b2-01 */
    {
      slug: 'b2-01',
      title: 'The perfect subjunctive: haya hecho',
      es: 'El pretérito perfecto de subjuntivo',
      mins: 24,
      can: [
        'Form the perfect subjunctive with haya and a participle',
        'Use it when the wish or doubt is about something already done',
        'Choose between the present and the perfect subjunctive',
        'Keep the participle invariable and the pronouns outside'
      ],
      video: { id: '19v27-zzX7I', title: 'The Spanish Present Perfect Subjunctive: Forms and Uses', channel: 'Professor Jason Spanish and Portuguese', len: '9 min' },
      sections: [
        {
          h: 'haber in the subjunctive, plus a participle',
          p: [
            'You already build the perfect tenses the same way: a form of <em>haber</em> and a participle. The perfect subjunctive simply puts <em>haber</em> in the present subjunctive: <em>haya</em>, <em>hayas</em>, <em>haya</em>, <em>hayamos</em>, <em>hayáis</em>, <em>hayan</em>.',
            'The participle never changes, and pronouns stay outside the pair, exactly as in the indicative.'
          ],
          table: {
            head: ['', 'hablar', 'comer', 'vivir'],
            rows: [
              ['yo', 'haya hablado', 'haya comido', 'haya vivido'],
              ['tú', 'hayas hablado', 'hayas comido', 'hayas vivido'],
              ['él / ella / usted', 'haya hablado', 'haya comido', 'haya vivido'],
              ['nosotros', 'hayamos hablado', 'hayamos comido', 'hayamos vivido'],
              ['vosotros', 'hayáis hablado', 'hayáis comido', 'hayáis vivido'],
              ['ellos / ustedes', 'hayan hablado', 'hayan comido', 'hayan vivido']
            ]
          }
        },
        {
          h: 'When the thing is already done',
          p: [
            'The perfect subjunctive appears where the present subjunctive would, but the action is finished. The frame is still the present: <em>me alegra que hayas venido</em>, I am glad now about something you have already done.',
            'If the action is still to come, the present subjunctive is right: <em>me alegra que vengas</em>, I am glad you are coming. The difference is timing, not mood.'
          ],
          table: {
            head: ['Still to come: present subjunctive', 'Already done: perfect subjunctive'],
            rows: [
              ['Me alegra que <strong>vengas</strong>.', 'Me alegra que <strong>hayas venido</strong>.'],
              ['Espero que <strong>llegue</strong> bien.', 'Espero que <strong>haya llegado</strong> bien.'],
              ['No creo que <strong>termine</strong> hoy.', 'No creo que <strong>haya terminado</strong> todavía.'],
              ['Es posible que <strong>salgan</strong> ahora.', 'Es posible que <strong>hayan salido</strong> ya.'],
              ['Dudo que lo <strong>entienda</strong>.', 'Dudo que lo <strong>haya entendido</strong>.']
            ]
          },
          note: { kind: 'tip', title: 'The question to ask', body: 'Is the thing the main clause reacts to finished or not? Finished: haya + participle. Not finished: the plain present subjunctive. Nothing else changes.' }
        },
        {
          h: 'Where you will hear it most',
          p: ['Three situations cover almost every perfect subjunctive you will meet.'],
          table: {
            head: ['Situation', 'Example'],
            rows: [
              ['a reaction to something just done', 'Me alegra que <strong>hayas podido</strong> venir.'],
              ['doubt about whether it happened', 'No creo que <strong>haya dicho</strong> eso.'],
              ['a wish about something completed', 'Espero que <strong>hayas dormido</strong> bien.'],
              ['an evaluation of a finished action', 'Es una pena que no lo <strong>hayas visto</strong>.'],
              ['after ojalá, about the recent past', 'Ojalá <strong>haya llegado</strong> a tiempo.']
            ]
          }
        },
        {
          h: 'The forms in use',
          examples: [
            ['Me alegra que hayas encontrado trabajo.', 'I am glad you have found work.'],
            ['Espero que hayáis tenido buen viaje.', 'I hope you have had a good trip.'],
            ['No creo que haya sido culpa suya.', 'I do not think it was his fault.'],
            ['Dudo que hayan terminado a estas horas.', 'I doubt they have finished by this time.'],
            ['Es posible que se haya ido sin decir nada.', 'He may have left without saying anything.'],
            ['Es una pena que no hayas podido venir.', 'It is a shame you have not been able to come.']
          ]
        },
        {
          h: 'What it is not',
          p: [
            'The perfect subjunctive is not a past tense. It does not mean had done; that is the pluperfect subjunctive, which comes next. It means has done, seen from a present reaction.',
            'And it never appears with <em>que</em> omitted: <em>me alegra que hayas venido</em>, always with the que.'
          ]
        }
      ],
      vocab: [
        { es: 'el viaje', en: 'the trip' },
        { es: 'la culpa', en: 'the fault, the blame' },
        { es: 'encontrar trabajo', en: 'to find work' },
        { es: 'dudar', en: 'to doubt' },
        { es: 'alegrarse de', en: 'to be glad about' },
        { es: 'una pena', en: 'a shame' },
        { es: 'a estas horas', en: 'by this time' },
        { es: 'sin decir nada', en: 'without saying anything' }
      ],
      ex: [
        { q: 'Complete: Me alegra que ___ (venir, tú).', opts: ['hayas venido', 'vengas', 'has venido', 'hubieras venido'], a: 0, e: 'Already done: hayas venido.' },
        { q: 'Complete: Me alegra que ___ (venir, tú) mañana.', opts: ['vengas', 'hayas venido', 'vendrás', 'vinieras'], a: 0, e: 'Still to come: vengas.' },
        { q: 'What is the perfect subjunctive of <em>comer</em> in the nosotros form?', opts: ['hayamos comido', 'hemos comido', 'hubiéramos comido', 'comamos'], a: 0, e: 'Hayamos comido.' },
        { q: 'What is the perfect subjunctive of <em>ir</em> in the yo form?', opts: ['haya ido', 'he ido', 'hubiera ido', 'vaya'], a: 0, e: 'Haya ido.' },
        { q: 'Complete: No creo que ___ (ser) culpa suya.', opts: ['haya sido', 'sea', 'ha sido', 'hubiera sido'], a: 0, e: 'Haya sido.' },
        { q: 'Complete: Espero que ___ (dormir, tú) bien.', opts: ['hayas dormido', 'duermas', 'has dormido', 'durmieras'], a: 0, e: 'Hayas dormido.' },
        { q: 'Complete: Es posible que ya ___ (salir, ellos).', opts: ['hayan salido', 'salgan', 'han salido', 'hubieran salido'], a: 0, e: 'Hayan salido.' },
        { q: 'Complete: Dudo que lo ___ (entender, él).', opts: ['haya entendido', 'entienda', 'ha entendido', 'hubiera entendido'], a: 0, e: 'Haya entendido.' },
        { q: 'Complete: Es una pena que no ___ (poder, tú) venir.', opts: ['hayas podido', 'puedas', 'has podido', 'pudieras'], a: 0, e: 'Hayas podido.' },
        { q: 'Which is the perfect subjunctive?', opts: ['haya hecho', 'he hecho', 'hubiera hecho', 'haga'], a: 0, e: 'Haya hecho.' },
        { q: 'What does the perfect subjunctive express?', opts: ['a present reaction to something already done', 'a past action with no present link', 'a future action', 'a command'], a: 0, e: 'A present frame, a finished action.' },
        { q: 'Complete: Ojalá ___ (llegar, él) a tiempo.', opts: ['haya llegado', 'llegue', 'ha llegado', 'hubiera llegado'], a: 0, e: 'Haya llegado.' },
        { q: 'Complete: Espero que ___ (tener, vosotros) buen viaje.', opts: ['hayáis tenido', 'tengáis', 'habéis tenido', 'tuvierais'], a: 0, e: 'Hayáis tenido.' },
        { q: 'Where do pronouns go?', opts: ['No creo que se lo hayas dicho.', 'No creo que hayas se lo dicho.', 'No creo que hayas dicho se lo.', 'No creo que hayas selo dicho.'], a: 0, e: 'Before haber.' },
        { q: 'Complete: No creo que ___ (decir, él) eso.', opts: ['haya dicho', 'diga', 'ha dicho', 'dijera'], a: 0, e: 'Haya dicho.' },
        { q: 'Does the participle agree with the subject here?', opts: ['no, it never changes', 'yes, always', 'only in the plural', 'only with feminine subjects'], a: 0, e: 'It stays invariable.' },
        { q: 'Complete: Es posible que ___ (irse, él) sin decir nada.', opts: ['se haya ido', 'se vaya', 'se ha ido', 'se hubiera ido'], a: 0, e: 'Se haya ido.' },
        { q: 'Complete: Dudo que ___ (terminar, ellos) a estas horas.', opts: ['hayan terminado', 'terminen', 'han terminado', 'hubieran terminado'], a: 0, e: 'Hayan terminado.' },
        { q: 'Which sentence is wrong?', opts: ['Me alegra que has venido.', 'Me alegra que hayas venido.', 'Me alegra que vengas.', 'Espero que hayas llegado bien.'], a: 0, e: 'The subjunctive is required after alegrarse de que.' },
        { q: 'Complete: Es una pena que no lo ___ (ver, tú).', opts: ['hayas visto', 'veas', 'has visto', 'vieras'], a: 0, e: 'Hayas visto.' }
      ]
    },
    /* ---------------------------------------------------------------- b2-02 */
    {
      slug: 'b2-02',
      title: 'The pluperfect subjunctive: hubiera hecho',
      es: 'El pretérito pluscuamperfecto de subjuntivo',
      mins: 24,
      can: [
        'Form the pluperfect subjunctive with hubiera and a participle',
        'Use it for a past reaction to something already done then',
        'Run the sequence of tenses across the whole grid',
        'Recognise hubiera in its two jobs: past subjunctive and hypothetical'
      ],
      video: { id: 'wYR1aJnDk6k', title: 'Spanish - The Past Perfect Subjunctive Explained In 3 And A Half Minutes', channel: 'TheLanguageBro', len: '4 min' },
      sections: [
        {
          h: 'The last form in the system',
          p: [
            '<em>Hubiera</em> plus a participle. The endings are the same imperfect subjunctive endings, and the <em>-se</em> alternative exists: <em>hubiese hecho</em>.',
            'This is the form that closes the grid: every combination of main verb and subjunctive clause now has a tense.'
          ],
          table: {
            head: ['', 'hablar', 'comer', 'vivir'],
            rows: [
              ['yo', 'hubiera hablado', 'hubiera comido', 'hubiera vivido'],
              ['tú', 'hubieras hablado', 'hubieras comido', 'hubieras vivido'],
              ['él / ella / usted', 'hubiera hablado', 'hubiera comido', 'hubiera vivido'],
              ['nosotros', 'hubiéramos hablado', 'hubiéramos comido', 'hubiéramos vivido'],
              ['vosotros', 'hubierais hablado', 'hubierais comido', 'hubierais vivido'],
              ['ellos / ustedes', 'hubieran hablado', 'hubieran comido', 'hubieran vivido']
            ]
          }
        },
        {
          h: 'The full grid',
          p: ['Two things decide the form of the subjunctive: the tense of the main verb, and whether the clause action is before, at the same time, or after it.'],
          table: {
            head: ['Main verb', 'Clause: same time or after', 'Clause: already done by then'],
            rows: [
              ['present', 'present subjunctive: Espero que <strong>venga</strong>.', 'perfect subjunctive: Espero que <strong>haya venido</strong>.'],
              ['future', 'present subjunctive: Esperaré que <strong>venga</strong>.', 'perfect subjunctive: Esperaré que <strong>haya venido</strong>.'],
              ['preterite', 'imperfect subjunctive: Esperé que <strong>viniera</strong>.', 'pluperfect subjunctive: Esperé que <strong>hubiera venido</strong>.'],
              ['imperfect', 'imperfect subjunctive: Esperaba que <strong>viniera</strong>.', 'pluperfect subjunctive: Esperaba que <strong>hubiera venido</strong>.'],
              ['conditional', 'imperfect subjunctive: Esperaría que <strong>viniera</strong>.', 'pluperfect subjunctive: Esperaría que <strong>hubiera venido</strong>.']
            ]
          },
          note: { kind: 'tip', title: 'The grid in one sentence', body: 'Present or future main verb takes the present pair (venga / haya venido); any past or conditional main verb takes the past pair (viniera / hubiera venido).' }
        },
        {
          h: 'Its second job: the impossible past',
          p: [
            'The same form is the if-clause of the third conditional, which B1 introduced: <em>si hubiera sabido, habría venido</em>. Here it is not reporting a reaction but stating an unreal condition.',
            'Both jobs are the same form, and context makes clear which is which: after <em>si</em>, it is the conditional; after a verb of feeling or doubt, it is the past subjunctive.'
          ],
          examples: [
            ['Si <strong>hubiera sabido</strong> que venías, habría preparado algo.', 'If I had known you were coming, I would have prepared something.'],
            ['No creía que <strong>hubiera terminado</strong> tan rápido.', 'I did not think he had finished so quickly.'],
            ['Me habría gustado que me lo <strong>hubieras dicho</strong>.', 'I would have liked you to have told me.'],
            ['Como si nada <strong>hubiera pasado</strong>.', 'As if nothing had happened.']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['Me sorprendió que no me hubiera reconocido.', 'I was surprised that he had not recognised me.'],
            ['Era posible que ya se hubieran ido.', 'It was possible they had already left.'],
            ['Dudaba que hubiera dicho la verdad.', 'I doubted he had told the truth.'],
            ['No era verdad que hubiéramos quedado a las ocho.', 'It was not true that we had arranged to meet at eight.'],
            ['Ojalá me lo hubieras contado antes.', 'I wish you had told me earlier.'],
            ['Si lo hubiera sabido, no habría venido.', 'If I had known, I would not have come.']
          ]
        }
      ],
      vocab: [
        { es: 'reconocer', en: 'to recognise' },
        { es: 'preparar', en: 'to prepare' },
        { es: 'contar', en: 'to tell' },
        { es: 'quedar', en: 'to arrange to meet' },
        { es: 'sorprender', en: 'to surprise' },
        { es: 'la verdad', en: 'the truth' },
        { es: 'como si', en: 'as if' }
      ],
      ex: [
        { q: 'Complete: Me sorprendió que no me ___ (reconocer, él).', opts: ['hubiera reconocido', 'haya reconocido', 'reconociera', 'había reconocido'], a: 0, e: 'Past main verb, action already done: hubiera reconocido.' },
        { q: 'Complete: Esperaba que ___ (venir, él).', opts: ['viniera', 'hubiera venido', 'venga', 'haya venido'], a: 0, e: 'Same time as the main verb: viniera.' },
        { q: 'Complete: Esperaba que ya ___ (venir, él).', opts: ['hubiera venido', 'viniera', 'haya venido', 'venga'], a: 0, e: 'Already done by then: hubiera venido.' },
        { q: 'What is the pluperfect subjunctive of <em>hacer</em> in the yo form?', opts: ['hubiera hecho', 'haya hecho', 'había hecho', 'hiciera'], a: 0, e: 'Hubiera hecho.' },
        { q: 'What is the pluperfect subjunctive of <em>ir</em> in the ellos form?', opts: ['hubieran ido', 'hayan ido', 'hubieran ir', 'fueran'], a: 0, e: 'Hubieran ido.' },
        { q: 'Complete: Si lo ___ (saber, yo), no habría venido.', opts: ['hubiera sabido', 'haya sabido', 'había sabido', 'supiera'], a: 0, e: 'Third conditional: hubiera sabido.' },
        { q: 'Complete: Era posible que ya ___ (irse, ellos).', opts: ['se hubieran ido', 'se hayan ido', 'se fueran', 'se habían ido'], a: 0, e: 'Se hubieran ido.' },
        { q: 'Complete: Dudaba que ___ (decir, él) la verdad.', opts: ['hubiera dicho', 'haya dicho', 'dijera', 'había dicho'], a: 0, e: 'Hubiera dicho.' },
        { q: 'Complete: Ojalá me lo ___ (contar, tú) antes.', opts: ['hubieras contado', 'hayas contado', 'contaras', 'habías contado'], a: 0, e: 'Hubieras contado.' },
        { q: 'Complete: Como si nada ___ (pasar).', opts: ['hubiera pasado', 'haya pasado', 'pasara', 'había pasado'], a: 0, e: 'Hubiera pasado.' },
        { q: 'Which pair belongs to a past main verb?', opts: ['viniera / hubiera venido', 'venga / haya venido', 'vendría / habría venido', 'venía / había venido'], a: 0, e: 'The past pair.' },
        { q: 'Complete: No era verdad que ___ (quedar, nosotros) a las ocho.', opts: ['hubiéramos quedado', 'hayamos quedado', 'quedáramos', 'habíamos quedado'], a: 0, e: 'Hubiéramos quedado.' },
        { q: 'What is the -se alternative of hubiera hecho?', opts: ['hubiese hecho', 'haciese', 'haya hecho', 'hubiera hacido'], a: 0, e: 'Hubiese hecho.' },
        { q: 'Complete: Me habría gustado que me lo ___ (decir, tú).', opts: ['hubieras dicho', 'hayas dicho', 'dijeras', 'habías dicho'], a: 0, e: 'Hubieras dicho.' },
        { q: 'Complete: Esperé que ___ (llegar, él) a tiempo.', opts: ['llegara', 'hubiera llegado', 'haya llegado', 'llegue'], a: 0, e: 'Same time: llegara.' },
        { q: 'Complete: Esperé que ya ___ (llegar, él).', opts: ['hubiera llegado', 'llegara', 'haya llegado', 'llegue'], a: 0, e: 'Hubiera llegado.' },
        { q: 'After <em>si</em>, the pluperfect subjunctive means:', opts: ['an unreal past condition', 'a past reaction', 'a polite request', 'a reported command'], a: 0, e: 'An unreal condition.' },
        { q: 'Complete: No creía que ___ (terminar, él) tan rápido.', opts: ['hubiera terminado', 'haya terminado', 'terminara', 'había terminado'], a: 0, e: 'Hubiera terminado.' },
        { q: 'Which form is NOT the pluperfect subjunctive?', opts: ['había hecho', 'hubiera hecho', 'hubiese hecho', 'hubieran hecho'], a: 0, e: 'Había hecho is the pluperfect indicative.' },
        { q: 'Complete: Me alegró que ___ (poder, vosotros) venir.', opts: ['hubierais podido', 'hayáis podido', 'pudierais', 'habíais podido'], a: 0, e: 'Hubierais podido.' }
      ]
    },
    /* ---------------------------------------------------------------- b2-03 */
    {
      slug: 'b2-03',
      title: 'The subjunctive with no main clause: ojalá, quizá, acaso',
      es: 'El subjuntivo independiente',
      mins: 22,
      can: [
        'Use ojalá with the present, perfect and past subjunctive',
        'Choose the mood after quizá and tal vez by how much you believe it',
        'Recognise the optative que and así + subjunctive',
        'Use ni que and acaso in the registers where they belong'
      ],
      video: { id: 'fjuglzp5FuI', title: '¡Ojalá! Using the subjunctive to express wishes, hopes and desires', channel: 'Real Spanish', len: '10 min' },
      sections: [
        {
          h: 'The mood without a trigger',
          p: [
            'Every subjunctive so far had a main clause pushing it: quiero que, dudo que, es importante que. A small group of expressions carries the mood on its own, with no main verb at all.',
            'These are the ones that make a B2 speaker sound like they have stopped translating.'
          ],
          table: {
            head: ['Expression', 'Meaning', 'Example'],
            rows: [
              ['ojalá (que)', 'I hope, if only', '<strong>Ojalá</strong> llueva.'],
              ['quizá / quizás', 'perhaps', '<strong>Quizá</strong> venga.'],
              ['tal vez', 'maybe', '<strong>Tal vez</strong> sea mejor esperar.'],
              ['acaso', 'perhaps (literary)', '<strong>Acaso</strong> no lo sepa.'],
              ['ni que…', 'as if, you would think', '<strong>Ni que</strong> fuera rico.'],
              ['que + subjunctive', 'may you…, let us hope', '¡<strong>Que</strong> tengas suerte!'],
              ['así + subjunctive', 'may it happen to you (a curse)', '¡<strong>Así</strong> te caigas!']
            ]
          }
        },
        {
          h: 'ojalá, with all three tenses',
          p: ['<em>Ojalá</em> comes from Arabic and means, roughly, if God wills. It takes the present subjunctive for the future, the perfect subjunctive for something that may already have happened, and the imperfect or pluperfect subjunctive for something that cannot now change.'],
          table: {
            head: ['Form', 'Example', 'Meaning'],
            rows: [
              ['present subjunctive', '<strong>Ojalá venga</strong> mañana.', 'I hope he comes tomorrow.'],
              ['perfect subjunctive', '<strong>Ojalá haya llegado</strong> bien.', 'I hope he has arrived safely.'],
              ['imperfect subjunctive', '<strong>Ojalá tuviera</strong> más tiempo.', 'I wish I had more time (now).'],
              ['pluperfect subjunctive', '<strong>Ojalá me lo hubieras dicho</strong>.', 'I wish you had told me.']
            ]
          },
          note: { kind: 'tip', title: 'The tense tells you the regret', body: 'Ojalá plus a past subjunctive is the language of the missed chance. Ojalá plus a present subjunctive is the language of hope. The same word, and the tense does all the emotional work.' }
        },
        {
          h: 'quizá and tal vez: two moods, two degrees of belief',
          p: [
            'These two accept either mood, and the choice is a real difference. With the subjunctive the speaker does not know; with the indicative they half expect it.',
            'At B2 you should be able to use both deliberately, not just pick the one you remember.'
          ],
          table: {
            head: ['Subjunctive: I do not know', 'Indicative: I half expect it'],
            rows: [
              ['Quizá <strong>venga</strong>.', 'Quizá <strong>viene</strong>.'],
              ['Tal vez <strong>haya</strong> un problema.', 'Tal vez <strong>hay</strong> un problema.'],
              ['Quizás <strong>pueda</strong> ayudarte.', 'Quizás <strong>puedo</strong> ayudarte.'],
              ['Acaso no lo <strong>sepa</strong>.', 'Acaso no lo <strong>sabe</strong>.']
            ]
          }
        },
        {
          h: 'The optative que',
          p: [
            'A sentence can start with <em>que</em> and a subjunctive to express a wish, a toast, a curse or a resignation. It is common in speech and it has no main verb at all.',
            'The same shape covers <em>que descanses</em>, <em>que te vaya bien</em>, <em>que aproveche</em>, <em>que se mejore</em>.'
          ],
          examples: [
            ['¡<strong>Que</strong> tengas suerte!', 'Good luck! (may you have luck)'],
            ['<strong>Que</strong> te vaya bien.', 'All the best.'],
            ['<strong>Que</strong> aproveche.', 'Enjoy your meal.'],
            ['<strong>Que</strong> se mejore.', 'Get well soon.'],
            ['<strong>Que</strong> descanses.', 'Get some rest.'],
            ['<strong>Que</strong> lo pases bien.', 'Have a good time.']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['Ojalá pudiéramos quedarnos una semana más.', 'I wish we could stay another week.'],
            ['Ojalá no haya sido nada grave.', 'I hope it has not been anything serious.'],
            ['Quizá deberíamos haber preguntado antes.', 'Maybe we should have asked first.'],
            ['Tal vez no era el momento, pero ya está hecho.', 'Maybe it was not the moment, but it is done now.'],
            ['Ni que fuera tan difícil, hombre.', 'It is not as if it were that difficult, come on.'],
            ['Acaso no había otra salida.', 'Perhaps there was no other way out.']
          ]
        }
      ],
      vocab: [
        { es: 'acaso', en: 'perhaps (literary)' },
        { es: 'ni que', en: 'as if, you would think' },
        { es: 'aprovechar', en: 'to make the most of; que aproveche = enjoy your meal' },
        { es: 'mejorarse', en: 'to get better' },
        { es: 'la suerte', en: 'luck' },
        { es: 'la salida', en: 'the way out' },
        { es: 'grave', en: 'serious' },
        { es: 'ya está hecho', en: 'it is done now' }
      ],
      ex: [
        { q: 'Complete: Ojalá ___ (llover) mañana.', opts: ['llueva', 'llueve', 'lloverá', 'llovía'], a: 0, e: 'Present subjunctive.' },
        { q: 'Complete: Ojalá ___ (llegar, él) bien.', opts: ['haya llegado', 'llegue', 'ha llegado', 'llegara'], a: 0, e: 'Perfect subjunctive: it may already have happened.' },
        { q: 'Complete: Ojalá ___ (tener, yo) más tiempo.', opts: ['tuviera', 'tenga', 'tendría', 'tengo'], a: 0, e: 'Imperfect subjunctive: a wish about now.' },
        { q: 'Complete: Ojalá me lo ___ (decir, tú).', opts: ['hubieras dicho', 'hayas dicho', 'dijeras', 'dirías'], a: 0, e: 'Pluperfect subjunctive: a regret about the past.' },
        { q: 'What does ojalá with the imperfect subjunctive express?', opts: ['a wish about the present that cannot now change', 'a hope about tomorrow', 'a past fact', 'a command'], a: 0, e: 'The language of the missed chance.' },
        { q: 'Complete: ¡Que ___ (tener, tú) suerte!', opts: ['tengas', 'tienes', 'tendrás', 'tuvieras'], a: 0, e: 'The optative que takes the subjunctive.' },
        { q: 'Complete: Que te ___ (ir) bien.', opts: ['vaya', 'va', 'irá', 'fuera'], a: 0, e: 'Vaya.' },
        { q: 'Complete: Que ___ (aprovechar).', opts: ['aproveche', 'aprovecha', 'aprovechará', 'aprovechara'], a: 0, e: 'Aproveche.' },
        { q: 'Complete: Quizá ___ (venir, él) mañana.', opts: ['venga', 'viene', 'vendrá', 'viniera'], a: 0, e: 'Subjunctive: I do not know.' },
        { q: 'Which sentence shows more expectation?', opts: ['Quizá viene.', 'Quizá venga.', 'Quizás venga.', 'Acaso venga.'], a: 0, e: 'The indicative half expects it.' },
        { q: 'Complete: Tal vez ___ (ser) mejor esperar.', opts: ['sea', 'es', 'será', 'era'], a: 0, e: 'Sea.' },
        { q: 'What does <em>ni que fuera rico</em> mean?', opts: ['as if he were rich', 'he is not rich', 'he wishes he were rich', 'if only he were rich'], a: 0, e: 'As if he were rich.' },
        { q: 'Which register does <em>acaso</em> belong to?', opts: ['literary', 'colloquial', 'formal letters', 'childish'], a: 0, e: 'Literary.' },
        { q: 'Complete: Acaso no lo ___ (saber, él).', opts: ['sepa', 'sabe', 'sabrá', 'supiera'], a: 0, e: 'Sepa.' },
        { q: 'What is the optative que used for?', opts: ['a wish, a toast or a curse with no main verb', 'a question', 'a past report', 'a comparison'], a: 0, e: 'Wishes, toasts, curses.' },
        { q: 'Complete: Que lo ___ (pasar, tú) bien.', opts: ['pases', 'pasas', 'pasarás', 'pasaras'], a: 0, e: 'Pases.' },
        { q: 'Complete: Ojalá no ___ (ser) nada grave.', opts: ['haya sido', 'sea', 'ha sido', 'fuera'], a: 0, e: 'Haya sido.' },
        { q: 'Which expression does NOT stand alone with the subjunctive?', opts: ['es importante que', 'ojalá', 'quizá', 'que + subjunctive'], a: 0, e: 'Es importante que needs its clause.' },
        { q: 'Complete: Quizás ___ (poder, yo) ayudarte.', opts: ['pueda', 'puedo', 'podré', 'podría'], a: 0, e: 'Pueda.' },
        { q: 'Complete: Ojalá ___ (poder, nosotros) quedarnos.', opts: ['pudiéramos', 'podamos', 'podríamos', 'pudimos'], a: 0, e: 'Pudiéramos.' }
      ]
    },
    /* ---------------------------------------------------------------- b2-04 */
    {
      slug: 'b2-04',
      title: 'Where the subjunctive does not belong',
      es: 'Donde no va el subjuntivo',
      mins: 22,
      can: [
        'Recognise the expressions that look like triggers and are not',
        'Keep the indicative after a fact, even when the feeling is strong',
        'Hear the difference between aunque with both moods at speed',
        'Stop overusing the mood, which is the B2 error'
      ],
      video: { id: 'B-JfFeDJ8aY', title: "3 Ways to Say 'Maybe' in Spanish (Without the Subjunctive 😅)", channel: "Coffee Break Spanish", len: '11 min' },
      sections: [
        {
          h: 'The B2 error is overuse',
          p: [
            'At B1 the danger was forgetting the subjunctive. At B2 it is the opposite: once you have learned the triggers, you start seeing them everywhere and putting the mood where Spanish wants the indicative.',
            'The rule underneath all of it: the subjunctive marks what is not presented as fact. If the sentence states it as fact, the indicative stays, however much feeling surrounds it.'
          ],
          table: {
            head: ['Looks like a trigger', 'Actually', 'Example'],
            rows: [
              ['es evidente que', 'a fact claim', 'Es evidente que <strong>está</strong> cansado.'],
              ['está claro que', 'a fact claim', 'Está claro que <strong>tiene</strong> razón.'],
              ['es verdad que', 'a fact claim', 'Es verdad que <strong>llueve</strong>.'],
              ['porque / ya que / puesto que', 'a reason given as fact', 'No vino porque <strong>estaba</strong> enfermo.'],
              ['como (reason)', 'a reason given as fact', 'Como <strong>llegaba</strong> tarde, se fue.'],
              ['puesto que', 'a reason given as fact', 'Puesto que <strong>no hay</strong> plazas, esperamos.'],
              ['a pesar de que', 'a fact conceded', 'A pesar de que <strong>está</strong> enfermo, vino.']
            ]
          }
        },
        {
          h: 'The ones that depend on the negative',
          p: ['Some expressions flip with a <em>no</em>. Without it they state a fact; with it they deny one.'],
          table: {
            head: ['Affirms: indicative', 'Denies: subjunctive'],
            rows: [
              ['Es verdad que <strong>viene</strong>.', 'No es verdad que <strong>venga</strong>.'],
              ['Está claro que <strong>sabe</strong>.', 'No está claro que <strong>sepa</strong>.'],
              ['Parece que <strong>está</strong> bien.', 'No parece que <strong>esté</strong> bien.'],
              ['Creo que <strong>es</strong> así.', 'No creo que <strong>sea</strong> así.'],
              ['Es evidente que <strong>quiere</strong>.', 'No es evidente que <strong>quiera</strong>.']
            ]
          }
        },
        {
          h: 'aunque, at speed',
          p: [
            'B1 taught <em>aunque</em> with both moods. At B2 you should hear the difference without stopping: the indicative concedes something true, the subjunctive concedes something hypothetical.',
            'The same contrast runs through <em>mientras</em> (while, as long as), <em>si</em>, and <em>por mucho que</em>.'
          ],
          table: {
            head: ['Indicative: true', 'Subjunctive: hypothetical'],
            rows: [
              ['Aunque <strong>está</strong> enfermo, ha venido.', 'Aunque <strong>esté</strong> enfermo, vendrá.'],
              ['Aunque <strong>tiene</strong> dinero, no lo gasta.', 'Aunque <strong>tenga</strong> dinero, no lo gastará.'],
              ['Mientras <strong>estudia</strong>, no molesta.', 'Mientras <strong>estudie</strong>, no habrá problema.'],
              ['Por mucho que <strong>insiste</strong>, no lo consigue.', 'Por mucho que <strong>insista</strong>, no lo conseguirá.']
            ]
          }
        },
        {
          h: 'Verbs of perception and communication',
          p: ['When you report something you perceive or know to be true, the indicative follows, even in the past. The subjunctive appears only when the clause is negated or doubted.'],
          examples: [
            ['Veo que <strong>estás</strong> cansado.', 'I see you are tired.'],
            ['He notado que <strong>tienes</strong> prisa.', 'I have noticed you are in a hurry.'],
            ['Me doy cuenta de que <strong>no me escuchas</strong>.', 'I realise you are not listening to me.'],
            ['No veo que <strong>tengas</strong> razón.', 'I do not see that you are right.'],
            ['No me doy cuenta de que <strong>haya</strong> ningún problema.', 'I do not see that there is any problem.']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['Es evidente que no ha estudiado, pero aprobará igual.', 'It is obvious he has not studied, but he will pass anyway.'],
            ['Puesto que no hay plazas, buscaremos otro curso.', 'Since there are no places, we will look for another course.'],
            ['Aunque llovía, salimos a andar.', 'Although it was raining, we went out for a walk.'],
            ['Aunque llueva, saldremos a andar.', 'Even if it rains, we will go out for a walk.'],
            ['Está claro que sabe lo que hace.', 'It is clear he knows what he is doing.'],
            ['No está claro que sepa lo que hace.', 'It is not clear that he knows what he is doing.']
          ]
        }
      ],
      vocab: [
        { es: 'evidente', en: 'obvious' },
        { es: 'notar', en: 'to notice' },
        { es: 'darse cuenta de', en: 'to realise' },
        { es: 'insistir', en: 'to insist' },
        { es: 'molestar', en: 'to bother' },
        { es: 'la prisa', en: 'the hurry' },
        { es: 'aprobar', en: 'to pass' },
        { es: 'por mucho que', en: 'however much' }
      ],
      ex: [
        { q: 'Complete: Es evidente que ___ (estar) cansado.', opts: ['está', 'esté', 'estuviera', 'estará'], a: 0, e: 'A fact claim: indicative.' },
        { q: 'Complete: No es evidente que ___ (estar) cansado.', opts: ['esté', 'está', 'estuviera', 'estará'], a: 0, e: 'Denied: subjunctive.' },
        { q: 'Complete: Está claro que ___ (tener) razón.', opts: ['tiene', 'tenga', 'tuviera', 'tendrá'], a: 0, e: 'Tiene.' },
        { q: 'Complete: No está claro que ___ (tener) razón.', opts: ['tenga', 'tiene', 'tuviera', 'tendrá'], a: 0, e: 'Tenga.' },
        { q: 'Complete: No vino porque ___ (estar) enfermo.', opts: ['estaba', 'estuviera', 'esté', 'estuviese'], a: 0, e: 'A reason given as fact: estaba.' },
        { q: 'Complete: Como ___ (llegar, él) tarde, se fue.', opts: ['llegaba', 'llegara', 'llegue', 'llegase'], a: 0, e: 'Llegaba.' },
        { q: 'Complete: A pesar de que ___ (estar) enfermo, vino.', opts: ['está', 'esté', 'estuviera', 'estuviese'], a: 0, e: 'A fact conceded: está.' },
        { q: 'Complete: Aunque ___ (estar) enfermo, vendrá. (hypothetical)', opts: ['esté', 'está', 'estuviera', 'estaba'], a: 0, e: 'Esté.' },
        { q: 'Complete: Veo que ___ (estar, tú) cansado.', opts: ['estás', 'estés', 'estuvieras', 'estarás'], a: 0, e: 'Perception reported as fact: estás.' },
        { q: 'Complete: No veo que ___ (tener, tú) razón.', opts: ['tengas', 'tienes', 'tuvieras', 'tendrás'], a: 0, e: 'Tengas.' },
        { q: 'Which expression states a fact and keeps the indicative?', opts: ['es evidente que', 'es posible que', 'dudo que', 'no creo que'], a: 0, e: 'Es evidente que.' },
        { q: 'Complete: Me doy cuenta de que no me ___ (escuchar, tú).', opts: ['escuchas', 'escuches', 'escucharas', 'escucharás'], a: 0, e: 'Escuchas.' },
        { q: 'Complete: Por mucho que ___ (insistir, él), no lo conseguirá.', opts: ['insista', 'insiste', 'insistiera', 'insistirá'], a: 0, e: 'Hypothetical: insista.' },
        { q: 'Complete: Por mucho que ___ (insistir, él), no lo consigue.', opts: ['insiste', 'insista', 'insistiera', 'insistirá'], a: 0, e: 'A fact: insiste.' },
        { q: 'Complete: Puesto que no ___ (haber) plazas, esperamos.', opts: ['hay', 'haya', 'hubiera', 'habrá'], a: 0, e: 'Hay.' },
        { q: 'Which is the B2 mistake?', opts: ['using the subjunctive where the clause states a fact', 'forgetting the subjunctive after espero que', 'using the indicative after ojalá', 'using the infinitive after querer'], a: 0, e: 'Overuse is the B2 error.' },
        { q: 'Complete: No parece que ___ (estar, él) bien.', opts: ['esté', 'está', 'estuviera', 'estará'], a: 0, e: 'Esté.' },
        { q: 'Complete: Parece que ___ (estar, él) bien.', opts: ['está', 'esté', 'estuviera', 'estará'], a: 0, e: 'Está.' },
        { q: 'Complete: He notado que ___ (tener, tú) prisa.', opts: ['tienes', 'tengas', 'tuvieras', 'tendrás'], a: 0, e: 'Tienes.' },
        { q: 'Complete: Mientras ___ (estudiar, él), no habrá problema.', opts: ['estudie', 'estudia', 'estudiara', 'estudiará'], a: 0, e: 'A future condition: estudie.' }
      ]
    }
  ]
};
