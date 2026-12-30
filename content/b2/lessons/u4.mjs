/* B2 unit 4: hypotheses, regret and the conditional machinery. */
export default {
  n: 4,
  name: 'Hypotheses, regret and conditionals',
  es: 'Hipótesis, arrepentimiento y condicionales',
  color: 'red',
  lessons: [
  {
    slug: 'b2-13',
    n: '13',
    title: 'si clauses: the four shapes',
    es: 'Las oraciones condicionales',
    mins: 26,
    can: [
      'Build all four kinds of si sentence',
      'Choose the tense on each side from the meaning',
      'Avoid the two forms that never follow si',
      'Talk about real, unlikely and impossible conditions'
    ],
    video: { id: 'thvW8qVsqkE', title: 'Si Clauses: The Spanish Hypothetical Explained', channel: 'BaseLang', len: '10 min' },
    sections: [
      {
        h: 'Four shapes, one logic',
        p: [
          'A conditional sentence has a condition (<em>si...</em>) and a result. What changes between the four types is how likely the condition is, and when it is set.',
          'Notice the pattern: the condition always moves one step further into the past than the result. That is the whole system.'
        ],
        table: {
          head: ['Type', 'Condition', 'Result', 'Meaning'],
          rows: [
            ['Real', 'si + presente', 'presente, futuro, imperativo', 'Si llueve, nos quedamos.'],
            ['Hypothetical', 'si + imperfecto de subjuntivo', 'condicional', 'Si lloviera, nos quedaríamos.'],
            ['Impossible past', 'si + pluscuamperfecto de subjuntivo', 'condicional perfecto', 'Si hubiera llovido, nos habríamos quedado.'],
            ['Mixed', 'si + pluscuamperfecto de subjuntivo', 'condicional', 'Si hubiera llovido, ahora estaríamos bien.']
          ]
        }
      },
      {
        h: 'The two forms that never follow si',
        p: [
          'Spanish refuses the present subjunctive and the conditional directly after <em>si</em>. English speakers reach for both, because English says "if it rains" with a present and "if I would have known" with a conditional.',
          'The fix is mechanical: after <em>si</em>, the present subjunctive becomes the present indicative, and the conditional becomes the imperfect subjunctive.'
        ],
        examples: [
          ['Si **llueve** mañana, no vamos.', 'If it rains tomorrow, we are not going.'],
          ['Si **tuviera** dinero, me lo compraría.', 'If I had money, I would buy it.'],
          ['Si **hubiera sabido**, habría venido.', 'If I had known, I would have come.']
        ]
      },
      {
        h: 'Real conditions are not always about the future',
        p: [
          'A real condition can be about a habit or a general truth, and then both halves take the present. It can also be a command in the result.',
          'With <em>cuando</em>, <em>en cuanto</em> and <em>mientras</em> the present indicative does the same job as <em>si</em> does here: the future subjunctive is dead in modern Spanish.'
        ],
        examples: [
          ['Si **trabajas** los domingos, **cobras** el doble.', 'If you work Sundays, you get double pay.'],
          ['Si **tienes** dudas, **pregúntame**.', 'If you have doubts, ask me.'],
          ['**En cuanto llegue**, te aviso.', 'As soon as he arrives, I will let you know.']
        ]
      },
      {
        h: 'Hypotheticals that are really polite',
        p: [
          'The imperfect subjunctive with the conditional is also the polite register: asking, suggesting, softening a refusal. Nothing is impossible in these; the form just keeps the pressure off.',
          'This is why a shop assistant says <em>¿Qué desearía?</em> and not <em>¿Qué quiere?</em>, and why a refusal sounds better in the conditional.'
        ],
        examples: [
          ['**¿Podrías** ayudarme un momento?', 'Could you help me for a moment?'],
          ['Yo **diría** que es mejor esperar.', 'I would say it is better to wait.'],
          ['**Sería** mejor no decírselo todavía.', 'It would be better not to tell him yet.']
        ]
      }
    ],
    vocab: [
      { es: 'la condición', en: 'the condition' },
      { es: 'el requisito', en: 'the requirement' },
      { es: 'si acaso', en: 'if anything, just in case' },
      { es: 'en cuanto', en: 'as soon as' },
      { es: 'a menos que', en: 'unless' },
      { es: 'siempre que', en: 'as long as, provided that' },
      { es: 'el doble', en: 'double' }
    ],
    ex: [
      { q: 'Complete: Si ___ tiempo, te llamo. (tener, yo)', opts: ['tengo', 'tenga', 'tuviera', 'tendría'], a: 0, e: 'Real condition: present indicative.' },
      { q: 'Complete: Si ___ tiempo, te llamaría. (tener, yo)', opts: ['tuviera', 'tengo', 'tenga', 'tendría'], a: 0, e: 'Hypothetical: imperfect subjunctive.' },
      { q: 'Complete: Si ___ tiempo, te habría llamado. (tener, yo)', opts: ['hubiera tenido', 'tenía', 'tuviera', 'tendría'], a: 0, e: 'Impossible past: pluperfect subjunctive.' },
      { q: 'Which is never correct?', opts: ['Si tendría dinero', 'Si tuviera dinero', 'Si tengo dinero', 'Si hubiera tenido dinero'], a: 0, e: 'The conditional never follows si.' },
      { q: 'Which is never correct?', opts: ['Si llueva mañana', 'Si llueve mañana', 'Si lloviera mañana', 'Si hubiera llovido'], a: 0, e: 'No present subjunctive after si.' },
      { q: 'Complete: Si ___ prisa, coge un taxi. (tener, tú)', opts: ['tienes', 'tengas', 'tuvieras', 'tendrías'], a: 0, e: 'Present indicative, and an imperative in the result.' },
      { q: 'Complete: ___ que estudiar más. (a menos)', opts: ['A menos que estudies', 'A menos que estudias', 'A menos estudiar', 'A menos que estudiarás'], a: 0, e: 'A menos que takes the subjunctive.' },
      { q: 'Complete: Iré siempre que ___ invitarme. (querer, ellos)', opts: ['quieran', 'quieren', 'quisieran', 'querrían'], a: 0, e: 'Siempre que takes the subjunctive.' },
      { q: 'What does <em>si acaso viene, avísame</em> mean?', opts: ['if he happens to come, tell me', 'if only he came', 'unless he comes', 'he will not come'], a: 0, e: 'If he happens to.' },
      { q: 'Complete: ¿___ cerrar la ventana? (poder, tú, polite)', opts: ['Podrías', 'Puedes', 'Pudieras', 'Podrás'], a: 0, e: 'Conditional for politeness.' },
      { q: 'Complete: En cuanto ___ , salimos. (llegar, él)', opts: ['llegue', 'llega', 'llegará', 'llegara'], a: 0, e: 'En cuanto + subjunctive for the future.' },
      { q: 'Which is a mixed conditional?', opts: ['Si hubiera estudiado, ahora sería médica.', 'Si estudia, aprobará.', 'Si estudiara, aprobaría.', 'Si hubiera estudiado, habría aprobado.'], a: 0, e: 'Past condition, present result.' },
      { q: 'Complete: Si ___ más, aprobarías. (estudiar, tú)', opts: ['estudiaras', 'estudias', 'estudies', 'estudiarías'], a: 0, e: 'Imperfect subjunctive.' },
      { q: 'Complete: Si no ___ , no habríamos llegado. (ser, por ti)', opts: ['hubiera sido', 'fuera', 'era', 'sería'], a: 0, e: 'Pluperfect subjunctive.' },
      { q: 'Complete: Si ___ el doble, aceptaría. (pagar, ellos)', opts: ['pagaran', 'pagan', 'paguen', 'pagarían'], a: 0, e: 'Imperfect subjunctive.' },
      { q: 'Complete: ___ te lo digo, es porque me importa. (si)', opts: ['Si', 'Cuando', 'Aunque', 'Como'], a: 0, e: 'Si.' },
      { q: 'Complete: Si ___ , no te preocupes. (no poder, tú)', opts: ['no puedes', 'no puedas', 'no pudieras', 'no podrías'], a: 0, e: 'Real condition.' },
      { q: 'What does <em>de haberlo sabido, habría venido</em> mean?', opts: ['had I known, I would have come', 'if I know, I come', 'when I knew, I came', 'I should know it'], a: 0, e: 'De + infinitive replaces si hubiera.' },
      { q: 'Complete: No iré ___ que me invite. (a menos)', opts: ['a menos', 'siempre', 'si', 'como'], a: 0, e: 'A menos que + subjunctive.' },
      { q: 'Complete: Si ___ rico, viajaría todo el año. (ser, yo)', opts: ['fuera', 'soy', 'sea', 'sería'], a: 0, e: 'Fuera or fuese.' }
    ]
  },
  {
    slug: 'b2-14',
    n: '14',
    title: 'regret, reproach and what might have been',
    es: 'El arrepentimiento',
    mins: 26,
    can: [
      'Say what you would have done differently',
      'Blame yourself or someone else without sounding harsh',
      'Use debería haber and podría haber correctly',
      'Recognise the two forms of the pluperfect subjunctive'
    ],
    video: { id: 'ZDEwvFUuugM', title: 'Express Your Regrets in Spanish (3rd Conditional) | Super Easy Spanish 104', channel: 'Easy Spanish', len: '8 min' },
    sections: [
      {
        h: 'Three verbs for one regret',
        p: [
          'Regret in Spanish is built from a modal in the conditional plus <em>haber</em> plus a participle. Change the modal and you change the tone: obligation missed, possibility missed, or pure wish.',
          '<em>Hubiera</em> and <em>hubiese</em> are the same tense. Both are correct; <em>hubiera</em> is far more common in speech.'
        ],
        table: {
          head: ['Form', 'Meaning', 'Tone'],
          rows: [
            ['Debería haber estudiado.', 'I should have studied.', 'reproach, mild guilt'],
            ['Podría haber ganado.', 'I could have won.', 'missed possibility'],
            ['Habría preferido no ir.', 'I would have preferred not to go.', 'stated preference'],
            ['Ojalá hubiera estudiado.', 'I wish I had studied.', 'wish, regret'],
            ['¡Quién hubiera dicho!', 'Who would have thought!', 'surprise']
          ]
        }
      },
      {
        h: 'Blaming without an accusation',
        p: [
          'The conditional of <em>deber</em> points outward; the imperfect subjunctive softens it further. This is how a colleague says you got it wrong without starting a fight.',
          'With <em>haber</em> the sentence is about the past. Without it, about now.'
        ],
        examples: [
          ['**Deberías haberlo consultado** antes.', 'You should have checked it first.'],
          ['**Habrías podido avisar**, ¿no?', 'You could have let me know, no?'],
          ['Yo en tu lugar **no lo habría dicho**.', 'In your place I would not have said it.'],
          ['**Más te valía haber callado**.', 'You would have done better to keep quiet.']
        ]
      },
      {
        h: 'The other uses of hubiera',
        p: [
          'In much of Latin America, and in Spain in casual speech, <em>hubiera</em> replaces <em>habría</em> in the result: <em>si lo hubiera sabido, hubiera venido</em>. It is accepted, not an error.',
          'Do not do it the other way round: <em>habría</em> never goes directly after <em>si</em>.'
        ],
        examples: [
          ['Si me lo hubieras dicho, **hubiera** ido.', 'If you had told me, I would have gone.'],
          ['**Hubiera** sido mejor esperar.', 'It would have been better to wait.'],
          ['¡**Quién lo hubiera** imaginado!', 'Who would have imagined it!']
        ]
      },
      {
        h: 'What actually happened versus what did not',
        p: [
          'A regret is a contrast between a real past and an imagined one. Keep the real past in the indicative and the imagined one in the conditional compound.',
          'This is where learners drift into the imperfect: <em>debería estudiar</em> is about now, <em>debería haber estudiado</em> is about then.'
        ],
        examples: [
          ['**Fui** a la fiesta y **debería haber** estudiado.', 'I went to the party and I should have studied.'],
          ['**No dije** nada, pero **podría haber** dicho mucho.', 'I said nothing, but I could have said a lot.'],
          ['**Era** evidente que **había** mentido.', 'It was obvious that he had lied.']
        ]
      }
    ],
    vocab: [
      { es: 'el arrepentimiento', en: 'regret' },
      { es: 'arrepentirse de', en: 'to regret, to be sorry about' },
      { es: 'la culpa', en: 'the blame, the fault' },
      { es: 'avisar', en: 'to let someone know' },
      { es: 'callar', en: 'to keep quiet' },
      { es: 'en tu lugar', en: 'in your place' },
      { es: 'más te valía', en: 'you would have done better to' }
    ],
    ex: [
      { q: 'Complete: ___ haber estudiado más. (deber, yo)', opts: ['Debería', 'Debo', 'Debiera de', 'Deberé'], a: 0, e: 'Conditional + haber.' },
      { q: 'Complete: Podría ___ ganado. (haber)', opts: ['haber', 'tener', 'ser', 'estar'], a: 0, e: 'Haber + participle.' },
      { q: 'Complete: Ojalá ___ venido. (haber, tú)', opts: ['hubieras', 'habrías', 'habías', 'hubieses de'], a: 0, e: 'Ojalá + pluperfect subjunctive.' },
      { q: 'What does <em>habría preferido no ir</em> mean?', opts: ['I would have preferred not to go', 'I prefer not to go', 'I preferred not to go', 'I will not go'], a: 0, e: 'Conditional perfect.' },
      { q: 'Complete: Si lo hubiera sabido, ___ venido. (haber, yo)', opts: ['habría', 'habrá', 'había', 'hubiera de'], a: 0, e: 'Conditional perfect result.' },
      { q: 'Complete: No ___ haberlo dicho. (deber, tú)', opts: ['deberías', 'debes', 'debieras de', 'deberás'], a: 0, e: 'Conditional.' },
      { q: 'What does <em>¡quién lo hubiera dicho!</em> mean?', opts: ['who would have thought it!', 'who said it?', 'who could say it?', 'who has said it?'], a: 0, e: 'Surprise.' },
      { q: 'Which is correct?', opts: ['Si lo hubiera sabido, habría venido.', 'Si lo habría sabido, hubiera venido.', 'Si lo sabría, habría venido.', 'Si lo supiera, habría venido ayer.'], a: 0, e: 'No conditional after si.' },
      { q: 'Complete: ___ mejor esperar. (hubiera)', opts: ['Hubiera sido', 'Habría sido', 'Fue', 'Era'], a: 0, e: 'Accepted Latin American variant.' },
      { q: 'Complete: Me arrepiento de no ___ ido. (haber)', opts: ['haber', 'haberlo', 'habiendo', 'habido'], a: 0, e: 'Arrepentirse de + infinitive compound.' },
      { q: 'Complete: En tu lugar, yo no lo ___. (decir)', opts: ['habría dicho', 'había dicho', 'dijera', 'diría dicho'], a: 0, e: 'In your place, I would not have said it.' },
      { q: 'What does <em>deberías haberme avisado</em> mean?', opts: ['you should have let me know', 'you should let me know', 'you must let me know', 'you would let me know'], a: 0, e: 'Past reproach.' },
      { q: 'Complete: ___ evidente que había mentido. (ser)', opts: ['Era', 'Fuera', 'Sería', 'Sea'], a: 0, e: 'Indicative for a stated fact.' },
      { q: 'Complete: No dije nada, pero ___ dicho mucho. (poder)', opts: ['podría haber', 'podía haber', 'pudiera haber', 'puedo haber'], a: 0, e: 'Conditional perfect.' },
      { q: 'Which is about the present, not the past?', opts: ['Deberías estudiar.', 'Deberías haber estudiado.', 'Podrías haber estudiado.', 'Ojalá hubieras estudiado.'], a: 0, e: 'No haber means now.' },
      { q: 'Complete: ¡Quién lo ___ imaginado! (haber)', opts: ['hubiera', 'habría', 'había', 'habrá'], a: 0, e: 'Fixed expression.' },
      { q: 'Complete: Si me lo ___ dicho, habría ido. (decir, tú)', opts: ['hubieras', 'habrías', 'habías', 'dijeras'], a: 0, e: 'Pluperfect subjunctive after si.' },
      { q: 'Complete: ___ callado. (más te valía)', opts: ['Más te valía haber', 'Más te valía has', 'Más te valías', 'Más valías'], a: 0, e: 'Fixed reproach.' },
      { q: 'Complete: Habría ___ sin ti. (ser, imposible)', opts: ['sido imposible', 'ser imposible', 'sido imposible ser', 'siendo imposible'], a: 0, e: 'Haber + participle.' },
      { q: 'Complete: No ___ , pero lo hice. (deber, yo)', opts: ['debería haberlo hecho', 'debo hacerlo', 'debiera hacerlo', 'deberé hacerlo'], a: 0, e: 'Past regret.' }
    ]
  },
  {
    slug: 'b2-15',
    n: '15',
    title: 'as if: como si, ni que, como que',
    es: 'Como si',
    mins: 24,
    can: [
      'Compare unreal situations with como si',
      'React with ni que and como que',
      'Choose the imperfect or pluperfect after como si',
      'Describe someone putting on an act'
    ],
    video: { id: 'ULHK8bs6Y7U', title: '"Ni que" + subjuntivo - One Minute Spanish Workout', channel: 'AIL Español- Spanish Language School', len: '4 min' },
    sections: [
      {
        h: 'como si takes the past subjunctive',
        p: [
          'After <em>como si</em> the subjunctive is obligatory, and it is almost always past: the imperfect for a simultaneous unreal comparison, the pluperfect for an earlier one.',
          'The present subjunctive after <em>como si</em> is a common learner error. There is no case for it.'
        ],
        examples: [
          ['Habla **como si** lo **supiera** todo.', 'He talks as if he knew everything.'],
          ['Me miró **como si** me **hubiera** visto antes.', 'He looked at me as if he had seen me before.'],
          ['Sigue **como si** no **hubiera pasado** nada.', 'He carries on as if nothing had happened.']
        ]
      },
      {
        h: 'ni que and como que',
        p: [
          '<em>Ni que</em> is the indignant version: as if, indeed, with an eyebrow raised. It also takes the subjunctive.',
          '<em>Como que</em> introduces a reason or an impression in the indicative: because, apparently.'
        ],
        examples: [
          ['**¡Ni que** fueras el jefe!', 'As if you were the boss!'],
          ['**Ni que** te hubieran invitado.', 'As if you had been invited.'],
          ['**Como que** no le gusta el plan, se fue.', 'Since he does not like the plan, he left.'],
          ['Parece **como que** está enfadado.', 'It seems as though he is angry.']
        ]
      },
      {
        h: 'Putting on an act',
        p: [
          'The same unreal comparison runs through a small family of expressions for pretending: <em>hacerse el/la + adjective</em>, <em>fingir que</em>, <em>aparentar</em>.',
          'They are all B2 vocabulary because they let you describe behaviour instead of just stating it.'
        ],
        examples: [
          ['Se **hace el** tonto.', 'He plays dumb.'],
          ['**Finge que** no la ha visto.', 'He pretends he has not seen her.'],
          ['**Aparenta** calma, pero está nervioso.', 'He appears calm, but he is nervous.'],
          ['Actúa **como si** nada le importara.', 'He acts as if nothing mattered to him.']
        ]
      }
    ],
    vocab: [
      { es: 'como si', en: 'as if' },
      { es: 'ni que', en: 'as if (indignant)' },
      { es: 'fingir', en: 'to pretend' },
      { es: 'aparentar', en: 'to appear, to put on' },
      { es: 'hacerse el tonto', en: 'to play dumb' },
      { es: 'el jefe', en: 'the boss' },
      { es: 'enfadado', en: 'angry' }
    ],
    ex: [
      { q: 'Complete: Habla como si lo ___ todo. (saber)', opts: ['supiera', 'sabe', 'sepa', 'sabría'], a: 0, e: 'Imperfect subjunctive after como si.' },
      { q: 'Complete: Me miró como si me ___ antes. (ver)', opts: ['hubiera visto', 'había visto', 'viera', 'vería'], a: 0, e: 'Pluperfect for an earlier action.' },
      { q: 'Complete: ¡Ni que ___ el jefe! (ser, tú)', opts: ['fueras', 'eres', 'seas', 'serías'], a: 0, e: 'Ni que + subjunctive.' },
      { q: 'Which is wrong after como si?', opts: ['como si sabe', 'como si supiera', 'como si hubiera sabido', 'como si tuviera'], a: 0, e: 'Never the indicative.' },
      { q: 'What does <em>se hace el tonto</em> mean?', opts: ['he plays dumb', 'he is stupid', 'he makes a fool of someone', 'he acts the clown on stage'], a: 0, e: 'Plays dumb.' },
      { q: 'Complete: Finge que no la ___ . (ver)', opts: ['ha visto', 'haya visto', 'viera', 'vería'], a: 0, e: 'Fingir que + indicative for a fact he pretends.' },
      { q: 'What does <em>como que no le gusta</em> mean?', opts: ['since he does not like it', 'as if he liked it', 'in case he likes it', 'although he likes it'], a: 0, e: 'Como que + indicative gives a reason.' },
      { q: 'Complete: Sigue como si no ___ nada. (pasar)', opts: ['hubiera pasado', 'ha pasado', 'pase', 'pasaría'], a: 0, e: 'Pluperfect subjunctive.' },
      { q: 'Complete: Parece como que ___ enfadado. (estar)', opts: ['está', 'esté', 'estuviera', 'estaría'], a: 0, e: 'Como que + indicative.' },
      { q: 'Complete: Actúa como si nada le ___ . (importar)', opts: ['importara', 'importa', 'importe', 'importaría'], a: 0, e: 'Imperfect subjunctive.' },
      { q: 'Complete: Aparenta ___ , pero está nervioso. (calma)', opts: ['calma', 'la calma', 'de calma', 'en calma'], a: 0, e: 'Aparentar + noun.' },
      { q: 'Complete: ¡Ni que te ___ invitado! (haber)', opts: ['hubieran', 'habrían', 'habían', 'han'], a: 0, e: 'Ni que + pluperfect subjunctive.' },
      { q: 'What does <em>hacerse el interesante</em> mean?', opts: ['to act interesting', 'to become interesting', 'to find it interesting', 'to be interested'], a: 0, e: 'To put on an act.' },
      { q: 'Complete: Habla como si ___ rico. (ser)', opts: ['fuera', 'es', 'sea', 'sería'], a: 0, e: 'Imperfect subjunctive.' },
      { q: 'Complete: No es que sea tonto, es que se ___ . (hacer)', opts: ['hace', 'haga', 'hiciera', 'haría'], a: 0, e: 'Indicative in the second clause, a real statement.' },
      { q: 'Complete: Como si ___ diez años menos. (tener)', opts: ['tuviera', 'tiene', 'tenga', 'tendría'], a: 0, e: 'Imperfect subjunctive.' },
      { q: 'Complete: Fingió no ___ enterado. (haber)', opts: ['haberse', 'se haber', 'habiendo', 'haber'], a: 0, e: 'Fingió no haberse enterado.' },
      { q: 'Complete: Me habló como si ___ su enemigo. (ser, yo)', opts: ['fuera', 'soy', 'sea', 'sería'], a: 0, e: 'Fuera.' },
      { q: 'What does <em>ni que lo hubiera hecho a propósito</em> mean?', opts: ['as if he had done it on purpose', 'he did not do it on purpose', 'he did it on purpose', 'he would do it on purpose'], a: 0, e: 'Indignant comparison.' },
      { q: 'Complete: Todo sigue como si nada ___ . (cambiar)', opts: ['hubiera cambiado', 'ha cambiado', 'cambie', 'cambiaría'], a: 0, e: 'Pluperfect subjunctive.' }
    ]
  },
  {
    slug: 'b2-16',
    n: '16',
    title: 'mixed time frames and the conditional at work',
    es: 'Condicionales mixtas',
    mins: 25,
    can: [
      'Mix a past condition with a present result',
      'Use de + infinitive instead of si',
      'Read the conditional as probability about the past',
      'Hedge a claim without sounding unsure'
    ],
    video: { id: 'gn4PdMMn4zI', title: 'The Subjunctive Finally Makes Sense | Present & Imperfect Explained in 15 Min', channel: 'Spanish Whiteboard', len: '15 min' },
    sections: [
      {
        h: 'When the two halves sit in different times',
        p: [
          'Real speech rarely keeps both halves in the same tense. A condition in the past with a result now is a mixed conditional, and Spanish handles it with the same machinery: past condition, present-shaped result.',
          'The reverse also exists: a state now with a result in the past.'
        ],
        table: {
          head: ['Condition', 'Result', 'Example'],
          rows: [
            ['past', 'present', 'Si hubiera aceptado, ahora viviría en Roma.'],
            ['present', 'past', 'Si no fuera tan terco, habría aceptado.'],
            ['past', 'past', 'Si hubiera aceptado, habría ganado más.'],
            ['present', 'present', 'Si aceptara, viviría en Roma.']
          ]
        }
      },
      {
        h: 'de + infinitive: the elegant version',
        p: [
          'Instead of <em>si hubiera + participle</em>, a written register uses <em>de + infinitive compound</em>. Same meaning, shorter, and it sounds educated.',
          'It appears in news, in formal letters and in careful speech. It never takes <em>si</em>.'
        ],
        examples: [
          ['**De haberlo sabido**, habría llamado.', 'Had I known, I would have called.'],
          ['**De no ser por ti**, no estaría aquí.', 'If it were not for you, I would not be here.'],
          ['**De haber insistido**, lo habría conseguido.', 'Had he insisted, he would have got it.']
        ]
      },
      {
        h: 'The conditional as rumour and estimate',
        p: [
          'The conditional also marks a figure you did not count yourself, or a fact you are reporting second hand. English uses "would be" or "must have been" here.',
          'This is the same softening function as the polite conditional, applied to information rather than requests.'
        ],
        examples: [
          ['**Serían** las cinco cuando llegó.', 'It must have been about five when he arrived.'],
          ['El edificio **tendría** unos cien años.', 'The building must be about a hundred years old.'],
          ['Según el periódico, **habría** unas mil personas.', 'According to the paper, there were about a thousand people.']
        ]
      },
      {
        h: 'Hedging like a professional',
        p: [
          'In a meeting or a report, the conditional lowers the temperature of a claim without weakening it. These are the forms that make a B2 speaker sound senior.',
          'Notice how little grammar changes and how much the register does.'
        ],
        examples: [
          ['**Yo diría** que el problema es otro.', 'I would say the problem is a different one.'],
          ['**Convendría** revisarlo antes del viernes.', 'It would be advisable to review it before Friday.'],
          ['**Cabría** preguntarse si merece la pena.', 'One might ask whether it is worth it.'],
          ['**No estaría de más** avisarles.', 'It would not hurt to let them know.']
        ]
      }
    ],
    vocab: [
      { es: 'terco', en: 'stubborn' },
      { es: 'insistir', en: 'to insist' },
      { es: 'convendría', en: 'it would be advisable' },
      { es: 'cabría preguntarse', en: 'one might ask' },
      { es: 'merecer la pena', en: 'to be worth it' },
      { es: 'según', en: 'according to' },
      { es: 'la estimación', en: 'the estimate' }
    ],
    ex: [
      { q: 'Complete: Si hubiera aceptado, ahora ___ en Roma. (vivir)', opts: ['viviría', 'habría vivido', 'viva', 'viviera'], a: 0, e: 'Past condition, present result.' },
      { q: 'Complete: Si no fuera tan terco, ___ aceptado. (haber)', opts: ['habría', 'hubiera', 'había', 'habrá'], a: 0, e: 'Present condition, past result.' },
      { q: 'Complete: ___ haberlo sabido, habría llamado. (de)', opts: ['De', 'Si', 'Por', 'Con'], a: 0, e: 'De + infinitive compound.' },
      { q: 'What does <em>serían las cinco</em> mean?', opts: ['it must have been about five', 'it was five', 'it would be five soon', 'it will be five'], a: 0, e: 'Estimate about the past.' },
      { q: 'Complete: El edificio ___ unos cien años. (tener)', opts: ['tendría', 'tiene', 'tuviera', 'tendrá'], a: 0, e: 'Estimate.' },
      { q: 'Complete: ___ revisarlo antes del viernes. (convenir)', opts: ['Convendría', 'Conviene', 'Convenía', 'Convendrá'], a: 0, e: 'Hedged advice.' },
      { q: 'What does <em>no estaría de más avisarles</em> mean?', opts: ['it would not hurt to let them know', 'it would be too much to tell them', 'it is not necessary to tell them', 'they would not like to know'], a: 0, e: 'Mild suggestion.' },
      { q: 'Complete: ___ preguntarse si merece la pena. (caber)', opts: ['Cabría', 'Cabe', 'Cabrá', 'Cupiera'], a: 0, e: 'Formal hedging.' },
      { q: 'Complete: ___ no ser por ti, no estaría aquí. (de)', opts: ['De', 'Si', 'A', 'Para'], a: 0, e: 'De no ser por.' },
      { q: 'Complete: Si hubiera estudiado, ahora ___ médico. (ser)', opts: ['sería', 'habría sido', 'sea', 'fuera'], a: 0, e: 'Mixed conditional.' },
      { q: 'Complete: Según el periódico, ___ unas mil personas. (haber)', opts: ['habría', 'había', 'hubiera', 'habrá'], a: 0, e: 'Reported estimate.' },
      { q: 'Which is a mixed conditional?', opts: ['Si no fuera tan terco, habría aceptado.', 'Si no fuera tan terco, aceptaría.', 'Si no hubiera sido terco, habría aceptado.', 'Si no es terco, acepta.'], a: 0, e: 'Present condition, past result.' },
      { q: 'Complete: Yo ___ que el problema es otro. (decir)', opts: ['diría', 'digo', 'dijera', 'diré'], a: 0, e: 'Hedged opinion.' },
      { q: 'Complete: ___ haber insistido, lo habría conseguido. (de)', opts: ['De', 'Si', 'Al', 'Por'], a: 0, e: 'De + infinitive.' },
      { q: 'Complete: Si ___ más tiempo, lo habríamos terminado. (tener, nosotros)', opts: ['hubiéramos tenido', 'teníamos', 'tuviéramos', 'tendríamos'], a: 0, e: 'Past condition with past result.' },
      { q: 'What does <em>tendría unos cuarenta años</em> mean?', opts: ['he must have been about forty', 'he was forty', 'he will be forty', 'he would be forty next year'], a: 0, e: 'Estimate about the past.' },
      { q: 'Complete: Si lo hubiéramos sabido, ___ venido. (haber)', opts: ['habríamos', 'hubiéramos de', 'habíamos', 'habremos'], a: 0, e: 'Conditional perfect.' },
      { q: 'Complete: ___ que avisarles, por si acaso. (ser)', opts: ['Sería mejor', 'Es mejor', 'Era mejor', 'Sea mejor'], a: 0, e: 'Hedged suggestion.' },
      { q: 'Complete: Si ___ ahora, te lo diría. (saber, yo)', opts: ['supiera', 'sé', 'sepa', 'sabría'], a: 0, e: 'Imperfect subjunctive.' },
      { q: 'Complete: ___ haberlo pensado antes. (deber, nosotros)', opts: ['Deberíamos', 'Debemos', 'Debiéramos de', 'Deberemos'], a: 0, e: 'Regret in the conditional.' }
    ]
  }
]
};
