/* B2 unit 5: reported speech and verbs of saying. */
export default {
  n: 5,
  name: 'What was said',
  es: 'Lo que se dijo',
  color: 'green',
  lessons: [
    {
      slug: 'b2-17',
      n: '17',
      title: 'the backshift: moving a sentence into the past',
      es: 'El estilo indirecto',
      mins: 26,
      can: [
        'Report a statement without copying it',
        'Move the tense back one step, and know when not to',
        'Shift time words and places along with the tense',
        'Keep the original meaning when the shift would distort it'
      ],
      video: { id: '7FKlMUuKVAQ', title: 'Understanding the Spanish Subjunctive in Reported Speech | 70 Examples with English Translations', channel: 'Estoy Aprendiendo', len: '14 min' },
      sections: [
        {
          h: 'One step back',
          p: [
            'When the reporting verb is in the past, the reported verb moves one step into the past. The sequence is the same one you learned for the subjunctive: present, imperfect, pluperfect.',
            'The conditional is the past of the future, so a future statement becomes a conditional.'
          ],
          table: {
            head: ['Direct', 'Reported', 'Change'],
            rows: [
              ['"Estoy cansado."', 'Dijo que estaba cansado.', 'presente → imperfecto'],
              ['"He terminado."', 'Dijo que había terminado.', 'pretérito perfecto → pluscuamperfecto'],
              ['"Terminé ayer."', 'Dijo que había terminado el día anterior.', 'indefinido → pluscuamperfecto'],
              ['"Terminaré mañana."', 'Dijo que terminaría al día siguiente.', 'futuro → condicional'],
              ['"Puedo hacerlo."', 'Dijo que podía hacerlo.', 'presente → imperfecto'],
              ['"Tengo que irme."', 'Dijo que tenía que irse.', 'presente → imperfecto']
            ]
          }
        },
        {
          h: 'The words that travel with the tense',
          table: {
            head: ['Direct', 'Reported'],
            rows: [
              ['hoy', 'aquel día, ese día'],
              ['ayer', 'el día anterior'],
              ['mañana', 'al día siguiente'],
              ['ahora', 'entonces, en ese momento'],
              ['aquí', 'allí, ahí'],
              ['este', 'aquel, ese'],
              ['mi', 'su'],
              ['la semana que viene', 'la semana siguiente']
            ]
          },
          p: [
            'The person changes too: <em>yo</em> becomes the reporter, so possessives and pronouns follow. <em>"Mi hermano viene"</em> becomes <em>dijo que su hermano venía</em>.'
          ]
        },
        {
          h: 'When the tense does not move',
          p: [
            'If the reporting verb is in the present, nothing shifts: <em>Dice que está cansado</em>. If the reported fact is still true, Spanish often keeps the present even after a past reporting verb, especially in speech and journalism.',
            'A universal truth, a standing situation and a fact you are endorsing all resist the backshift.'
          ],
          examples: [
            ['Dijo que **es** profesor, y lo es.', 'He said he is a teacher, and he is.'],
            ['Explicó que la Tierra **gira** alrededor del Sol.', 'He explained that the Earth goes around the Sun.'],
            ['Me contó que **vive** en Sevilla.', 'She told me she lives in Seville.'],
            ['Ayer dijo que **está** enfermo y hoy sigue en casa.', 'Yesterday he said he is ill and today he is still at home.']
          ]
        },
        {
          h: 'Reporting a report',
          p: [
            'With <em>según</em>, <em>al parecer</em> and <em>al parecer de</em>, the tense stays where the original put it: you are attributing, not narrating.',
            'This is the difference between <em>dijo que vendría</em> (his words, moved back) and <em>según él, vendrá</em> (his claim, as he made it).'
          ],
          examples: [
            ['**Según** el ministro, la ley **entrará** en vigor en enero.', 'According to the minister, the law will come into force in January.'],
            ['**Al parecer**, el vuelo **sale** con retraso.', 'Apparently the flight is leaving late.'],
            ['**Dicen que** el restaurante **cierra** los lunes.', 'They say the restaurant closes on Mondays.']
          ]
        }
      ],
      vocab: [
        { es: 'el día anterior', en: 'the day before' },
        { es: 'al día siguiente', en: 'the following day' },
        { es: 'entonces', en: 'then, at that moment' },
        { es: 'según', en: 'according to' },
        { es: 'al parecer', en: 'apparently' },
        { es: 'contar', en: 'to tell, to recount' },
        { es: 'explicar', en: 'to explain' }
      ],
      ex: [
        { q: 'Report: "Estoy cansado." → Dijo que ___ cansado.', opts: ['estaba', 'está', 'estuviera', 'estaría'], a: 0, e: 'Present to imperfect.' },
        { q: 'Report: "He terminado." → Dijo que ___ terminado.', opts: ['había', 'ha', 'hubiera', 'habría'], a: 0, e: 'Perfect to pluperfect.' },
        { q: 'Report: "Terminaré mañana." → Dijo que ___ al día siguiente.', opts: ['terminaría', 'terminará', 'terminaba', 'termine'], a: 0, e: 'Future to conditional.' },
        { q: 'Report: "Ayer fui al médico." → Dijo que ___ al médico el día anterior.', opts: ['había ido', 'fue', 'iba', 'iría'], a: 0, e: 'Preterite to pluperfect.' },
        { q: 'Report: "Vivo aquí." → Dijo que ___ allí.', opts: ['vivía', 'vivo', 'viva', 'viviría'], a: 0, e: 'Imperfect and allí.' },
        { q: 'Report: "Mi hermano viene." → Dijo que ___ hermano venía.', opts: ['su', 'mi', 'tu', 'nuestro'], a: 0, e: 'Possessive shifts to the reporter.' },
        { q: 'Report: "Mañana te llamo." → Dijo que me ___ al día siguiente.', opts: ['llamaría', 'llamará', 'llamaba', 'llame'], a: 0, e: 'Conditional.' },
        { q: 'Which stays in the present?', opts: ['Dijo que la Tierra gira alrededor del Sol.', 'Dijo que estaba cansado.', 'Dijo que había terminado.', 'Dijo que vendría.'], a: 0, e: 'Universal truths stay present.' },
        { q: 'Report: "Ahora no puedo." → Dijo que entonces no ___ .', opts: ['podía', 'puede', 'pueda', 'podría'], a: 0, e: 'Imperfect.' },
        { q: 'Complete: ___ el ministro, la ley entrará en vigor en enero.', opts: ['Según', 'Dijo', 'Contó', 'Explicó'], a: 0, e: 'Según keeps the original tense.' },
        { q: 'Report: "Tengo que irme." → Dijo que ___ que irse.', opts: ['tenía', 'tiene', 'tuviera', 'tendría'], a: 0, e: 'Imperfect.' },
        { q: 'Report: "La semana que viene empiezo." → Dijo que la semana ___ empezaba.', opts: ['siguiente', 'que viene', 'próxima', 'pasada'], a: 0, e: 'Siguiente.' },
        { q: 'Report: "Estoy enfermo." → Me contó que ___ enfermo.', opts: ['estaba', 'esté', 'estuviera', 'estaría'], a: 0, e: 'Imperfect.' },
        { q: 'Which is wrong?', opts: ['Dijo que vendrá ayer.', 'Dijo que vendría.', 'Dice que vendrá.', 'Según él, vendrá.'], a: 0, e: 'Tense and time word must agree.' },
        { q: 'Report: "No he visto nada." → Dijo que no ___ visto nada.', opts: ['había', 'ha', 'hubiera', 'habría'], a: 0, e: 'Pluperfect.' },
        { q: 'Report: "Aquí no hay sitio." → Dijo que ___ no había sitio.', opts: ['allí', 'aquí', 'acá', 'ahora'], a: 0, e: 'Aquí to allí.' },
        { q: 'Report: "Puedo hacerlo." → Dijo que ___ hacerlo.', opts: ['podía', 'puede', 'pueda', 'podría'], a: 0, e: 'Imperfect.' },
        { q: 'Complete: Me explicó que el curso ___ en octubre. (empezar, sigue siendo verdad)', opts: ['empieza', 'empezaba', 'empezara', 'empezaría'], a: 0, e: 'Still true: present is fine.' },
        { q: 'Report: "Es que no lo sabía." → Dijo que no lo ___ .', opts: ['sabía', 'sabe', 'sepa', 'sabría'], a: 0, e: 'Imperfect stays imperfect.' },
        { q: 'Report: "Nos vemos el lunes." → Dijo que se ___ el lunes.', opts: ['veían', 'ven', 'vean', 'verían'], a: 0, e: 'Imperfect for a plan reported later.' }
      ]
    },
    {
      slug: 'b2-18',
      n: '18',
      title: 'verbs of saying and the patterns they demand',
      es: 'Los verbos de decir',
      mins: 25,
      can: [
        'Choose decir que, decir + infinitive or pedir que',
        'Use the subjunctive after verbs of influence',
        'Report a denial, an admission and an insistence',
        'Avoid the calque of English "say me"'
      ],
      video: { id: 'uMZfLOiGrG0', title: 'SUBJUNCTIVE with verbs of REQUEST or RECOMMENDATION (pedir, mandar, sugerir)', channel: 'MaestroKaplan', len: '9 min' },
      sections: [
        {
          h: 'Three patterns, three meanings',
          table: {
            head: ['Pattern', 'Example', 'Meaning'],
            rows: [
              ['decir que + indicativo', 'Dice que viene.', 'he says he is coming'],
              ['decir + infinitivo', 'Dice venir.', 'he claims to be coming (formal, written)'],
              ['decir que + subjuntivo', 'Dice que venga.', 'he says that I should come'],
              ['pedir que + subjuntivo', 'Pide que venga.', 'he asks me to come'],
              ['pedir + infinitivo', 'Pide venir.', 'he asks to come himself']
            ]
          },
          p: [
            'The critical difference is who acts. <em>Dice que venga</em> is an order for someone else. <em>Dice que viene</em> is information.',
            'English "tell" is <em>decir</em> with an indirect object, and the object is not optional in the pattern: <em>me dijo que...</em>. "Say me" does not exist.'
          ]
        },
        {
          h: 'Verbs that take the subjunctive because they influence',
          p: [
            'Asking, advising, ordering, insisting, forbidding and suggesting all put a second subject under pressure, so the second verb goes into the subjunctive.',
            'A few change meaning with the mood. <em>Insistir en que</em> with the indicative reports an insistence on a fact; with the subjunctive it reports a demand.'
          ],
          examples: [
            ['**Me pidió que** no dijera nada.', 'He asked me not to say anything.'],
            ['**Nos aconsejó que** esperáramos.', 'She advised us to wait.'],
            ['**Insistió en que** era verdad.', 'He insisted it was true.'],
            ['**Insistió en que** fuéramos.', 'He insisted that we go.'],
            ['**Sugirió que** cambiáramos la fecha.', 'He suggested we change the date.']
          ]
        },
        {
          h: 'Denial, admission, accusation',
          p: [
            'These verbs report the speaker\'s stance towards a fact, and the choice of mood shows whether the speaker endorses it. <em>Negar que</em>, <em>dudar que</em> and <em>no creer que</em> take the subjunctive; <em>admitir que</em> and <em>reconocer que</em> usually take the indicative because the fact is accepted.',
            'This is the nuance that separates B2 from B1: the mood is not decoration, it says what the reporter believes.'
          ],
          examples: [
            ['**Negó que** hubiera pasado nada.', 'He denied that anything had happened.'],
            ['**Admitió que** se había equivocado.', 'He admitted he had been wrong.'],
            ['**Reconoció que** era tarde.', 'He acknowledged it was late.'],
            ['**Acusó al gobierno de** mentir.', 'He accused the government of lying.']
          ]
        },
        {
          h: 'Small verbs, real use',
          p: [
            '<em>Contar</em> is telling as narration, <em>comentar</em> is mentioning, <em>señalar</em> and <em>indicar</em> belong to writing and journalism, <em>quejarse de que</em> is complaining and takes the indicative when the complaint is about a fact.',
            'Mixing them up is what makes reported speech sound translated. Keep the register consistent.'
          ],
          examples: [
            ['Me **contó** que había dejado el trabajo.', 'She told me she had quit her job.'],
            ['**Comentó** que el piso era caro.', 'He mentioned the flat was expensive.'],
            ['**Señaló** que faltaban datos.', 'He pointed out that data were missing.'],
            ['Se **quejó de que** nadie le avisó.', 'He complained that nobody had told him.']
          ]
        }
      ],
      vocab: [
        { es: 'pedir', en: 'to ask for, to request' },
        { es: 'aconsejar', en: 'to advise' },
        { es: 'insistir en', en: 'to insist on' },
        { es: 'negar', en: 'to deny' },
        { es: 'admitir', en: 'to admit' },
        { es: 'quejarse de', en: 'to complain about' },
        { es: 'señalar', en: 'to point out' }
      ],
      ex: [
        { q: 'Complete: Me ___ que no dijera nada. (pedir)', opts: ['pidió', 'pidió a', 'preguntó', 'dijo'], a: 0, e: 'Pedir que + subjunctive.' },
        { q: 'Complete: Nos ___ que esperáramos. (aconsejar)', opts: ['aconsejó', 'aconsejó a', 'sugirió a', 'ordenó a'], a: 0, e: 'Aconsejar que.' },
        { q: 'Complete: Insistió en que ___ verdad. (ser, hecho que afirma)', opts: ['era', 'fuera', 'sea', 'sería'], a: 0, e: 'Indicative: he asserts the fact.' },
        { q: 'Complete: Insistió en que ___ . (ir, nosotros)', opts: ['fuéramos', 'íbamos', 'vamos', 'iríamos'], a: 0, e: 'Subjunctive: a demand.' },
        { q: 'Complete: Negó que ___ pasado nada. (haber)', opts: ['hubiera', 'había', 'ha', 'habría'], a: 0, e: 'Negar que + subjunctive.' },
        { q: 'Complete: Admitió que se ___ equivocado. (haber)', opts: ['había', 'hubiera', 'ha', 'habría'], a: 0, e: 'Admitir takes the indicative.' },
        { q: 'What does <em>dice que venga</em> mean?', opts: ['he says I should come', 'he says he is coming', 'he says he will come', 'he claims to come'], a: 0, e: 'An order for someone else.' },
        { q: 'Which is wrong?', opts: ['Dijo me que venía.', 'Me dijo que venía.', 'Dijo que venía.', 'Me dijo venir.'], a: 0, e: 'The indirect object comes first.' },
        { q: 'Complete: Se ___ de que nadie le avisó. (quejar)', opts: ['quejó', 'queja', 'quejaba de', 'quejó de'], a: 0, e: 'Quejarse de que.' },
        { q: 'Complete: ___ que faltaban datos. (señalar)', opts: ['Señaló', 'Señalaba a', 'Señaló a', 'Señaló de'], a: 0, e: 'Señalar que.' },
        { q: 'Complete: Me ___ que había dejado el trabajo. (contar)', opts: ['contó', 'contó a', 'dijo a', 'contaba a'], a: 0, e: 'Contar que.' },
        { q: 'Complete: Dudo que ___ capaz. (ser, él)', opts: ['sea', 'es', 'era', 'será'], a: 0, e: 'Dudar que + subjunctive.' },
        { q: 'Complete: No creo que ___ razón. (tener, ellos)', opts: ['tengan', 'tienen', 'tenían', 'tendrían'], a: 0, e: 'No creer que + subjunctive.' },
        { q: 'Complete: Sugirió que ___ la fecha. (cambiar, nosotros)', opts: ['cambiáramos', 'cambiamos', 'cambiaríamos', 'cambiemos'], a: 0, e: 'Sugerir que + subjunctive.' },
        { q: 'What does <em>pide venir</em> mean?', opts: ['he asks to come himself', 'he asks me to come', 'he says he is coming', 'he wants me to come'], a: 0, e: 'One subject.' },
        { q: 'Complete: Me ___ que el piso era caro. (comentar)', opts: ['comentó', 'comentó a', 'dijo a', 'habló'], a: 0, e: 'Comentar que.' },
        { q: 'Complete: Le ___ que mentir. (acusar)', opts: ['acusó de', 'acusó que', 'acusó a', 'acusó por'], a: 0, e: 'Acusar a alguien de + infinitive.' },
        { q: 'Complete: ___ que era tarde. (reconocer)', opts: ['Reconoció', 'Reconociera', 'Reconozca', 'Reconocería'], a: 0, e: 'Indicative.' },
        { q: 'Complete: Me pidió que ___ con él. (ir, yo)', opts: ['fuera', 'iba', 'voy', 'iría'], a: 0, e: 'Subjunctive.' },
        { q: 'Complete: Dijo que ___ terminar el informe hoy. (tener, él)', opts: ['tenía', 'tenga', 'tuviera', 'tendría'], a: 0, e: 'Reported statement, indicative.' }
      ]
    },
    {
      slug: 'b2-19',
      n: '19',
      title: 'reporting questions, orders and requests',
      es: 'Preguntas y órdenes indirectas',
      mins: 24,
      can: [
        'Turn a direct question into an indirect one',
        'Choose between preguntar si and preguntar qué',
        'Report a command as a request with pedir que',
        'Keep the question word without keeping the question marks'
      ],
      video: { id: 'BVCaMtRaSWo', title: 'Spanish Indirect Speech - Estilo Indirecto | Spanish Grammar', channel: 'Learning Zone Languages', len: '10 min' },
      sections: [
        {
          h: 'Yes-or-no questions take si',
          p: [
            'A direct yes-or-no question becomes <em>preguntar si</em>. The word order returns to statement order, and the question marks disappear.',
            'Never use <em>que</em> here: <em>preguntó que si</em> is a colloquial duplication that shows up in speech but is not the written form.'
          ],
          examples: [
            ['"¿Vienes?" → Me preguntó **si** venía.', 'He asked me if I was coming.'],
            ['"¿Has comido?" → Preguntó **si** había comido.', 'She asked if I had eaten.'],
            ['"¿Te gusta?" → Quería saber **si** me gustaba.', 'He wanted to know if I liked it.']
          ]
        },
        {
          h: 'Wh-questions keep the word',
          p: [
            'With <em>qué</em>, <em>dónde</em>, <em>cuándo</em>, <em>cómo</em>, <em>quién</em>, <em>cuánto</em>, the word stays and the rest becomes a statement. Accents stay on the interrogatives.',
            'The tense shifts as usual, and the question mark goes away entirely.'
          ],
          examples: [
            ['"¿Dónde vives?" → Me preguntó **dónde** vivía.', 'He asked where I lived.'],
            ['"¿Cuándo llegaste?" → Preguntó **cuándo** había llegado.', 'She asked when I had arrived.'],
            ['"¿Por qué lo hiciste?" → Quería saber **por qué** lo había hecho.', 'He wanted to know why I had done it.']
          ]
        },
        {
          h: 'Orders become requests',
          p: [
            'An imperative cannot be reported as an imperative. It becomes <em>pedir que</em>, <em>decir que</em>, <em>ordenar que</em> or <em>mandar que</em> plus the subjunctive.',
            'Negative orders work the same way. The tone of the reporting verb carries the force: <em>pedir</em> is a request, <em>ordenar</em> is an order, <em>rogar</em> is a plea.'
          ],
          examples: [
            ['"Cierra la puerta." → Me pidió **que cerrara** la puerta.', 'He asked me to close the door.'],
            ['"No lo hagas." → Me dijo **que no lo hiciera**.', 'She told me not to do it.'],
            ['"Váyanse." → Nos ordenó **que nos fuéramos**.', 'He ordered us to leave.'],
            ['"Por favor, ayúdame." → Me rogó **que le ayudara**.', 'He begged me to help him.']
          ]
        },
        {
          h: 'The polite frame',
          p: [
            'In customer service and in writing, questions are reported with <em>quisiera saber</em>, <em>me gustaría saber</em> or <em>le agradecería que me dijera</em>. These keep the question indirect and the tone formal.',
            'The subjunctive appears in the <em>que</em> clause: <em>le agradecería que me confirmara</em>.'
          ],
          examples: [
            ['**Quisiera saber** si la plaza sigue libre.', 'I would like to know whether the place is still free.'],
            ['**Le agradecería que** me confirmara la reserva.', 'I would be grateful if you would confirm the booking.'],
            ['**Me gustaría saber** cuándo estará listo.', 'I would like to know when it will be ready.']
          ]
        }
      ],
      vocab: [
        { es: 'preguntar', en: 'to ask' },
        { es: 'querer saber', en: 'to want to know' },
        { es: 'ordenar', en: 'to order' },
        { es: 'rogar', en: 'to beg, to request' },
        { es: 'agradecer', en: 'to thank' },
        { es: 'la reserva', en: 'the booking' },
        { es: 'confirmar', en: 'to confirm' }
      ],
      ex: [
        { q: 'Report: "¿Vienes?" → Me preguntó ___ venía.', opts: ['si', 'que', 'qué', 'como'], a: 0, e: 'Si for yes-or-no.' },
        { q: 'Report: "¿Dónde vives?" → Me preguntó ___ vivía.', opts: ['dónde', 'si', 'que', 'cuál'], a: 0, e: 'Keep the question word.' },
        { q: 'Report: "Cierra la puerta." → Me pidió que la ___ .', opts: ['cerrara', 'cierra', 'cierre', 'cerraría'], a: 0, e: 'Imperfect subjunctive.' },
        { q: 'Report: "No lo hagas." → Me dijo que no lo ___ .', opts: ['hiciera', 'hago', 'haga', 'haría'], a: 0, e: 'Imperfect subjunctive.' },
        { q: 'Report: "¿Has comido?" → Preguntó si ___ comido.', opts: ['había', 'ha', 'hubiera', 'habría'], a: 0, e: 'Pluperfect.' },
        { q: 'Report: "¿Cuándo llegaste?" → Preguntó cuándo ___ .', opts: ['había llegado', 'llegué', 'llegara', 'llegaría'], a: 0, e: 'Pluperfect.' },
        { q: 'Which is wrong?', opts: ['Preguntó que si venía.', 'Preguntó si venía.', 'Preguntó dónde vivía.', 'Quería saber si venía.'], a: 0, e: 'No que before si in the written form.' },
        { q: 'Complete: Nos ___ que nos fuéramos. (ordenar)', opts: ['ordenó', 'ordenó a', 'pidió a', 'dijo a'], a: 0, e: 'Ordenar que.' },
        { q: 'Complete: Me ___ que le ayudara. (rogar)', opts: ['rogó', 'rogó a', 'pidió a', 'dijo a'], a: 0, e: 'Rogar que.' },
        { q: 'Complete: ___ saber si la plaza sigue libre. (querer, yo, polite)', opts: ['Quisiera', 'Quiero', 'Querría', 'Quise'], a: 0, e: 'Quisiera is the polite form.' },
        { q: 'Complete: Le agradecería que me ___ la reserva. (confirmar)', opts: ['confirmara', 'confirma', 'confirmará', 'confirmaría'], a: 0, e: 'Subjunctive after agradecer que.' },
        { q: 'Report: "¿Por qué lo hiciste?" → Quería saber por qué lo ___ .', opts: ['había hecho', 'hice', 'hiciera', 'haría'], a: 0, e: 'Pluperfect.' },
        { q: 'Report: "¿Te gusta?" → Quería saber si me ___ .', opts: ['gustaba', 'gusta', 'guste', 'gustaría'], a: 0, e: 'Imperfect.' },
        { q: 'Report: "Váyanse." → Nos ordenó que nos ___ .', opts: ['fuéramos', 'vamos', 'vayamos', 'iríamos'], a: 0, e: 'Imperfect subjunctive.' },
        { q: 'What does <em>me preguntó si sabía hacerlo</em> mean?', opts: ['he asked me whether I knew how to do it', 'he asked me what I knew', 'he told me he knew how to do it', 'he asked me to do it'], a: 0, e: 'Yes-or-no question.' },
        { q: 'Complete: Me gustaría saber cuándo ___ listo. (estar)', opts: ['estará', 'esté', 'estuviera', 'estaría'], a: 0, e: 'Indirect question about the future.' },
        { q: 'Report: "¿Cuánto cuesta?" → Preguntó cuánto ___ .', opts: ['costaba', 'cuesta', 'costara', 'costaría'], a: 0, e: 'Imperfect.' },
        { q: 'Report: "Espera aquí." → Me dijo que ___ allí.', opts: ['esperara', 'espera', 'espere', 'esperaría'], a: 0, e: 'Subjunctive and allí.' },
        { q: 'Complete: Le ___ que me dijera la verdad. (pedir)', opts: ['pedí', 'pedí a', 'pregunté', 'dije'], a: 0, e: 'Pedir que.' },
        { q: 'Which reporting verb is a plea?', opts: ['rogar', 'ordenar', 'mandar', 'señalar'], a: 0, e: 'Rogar.' }
      ]
    },
    {
      slug: 'b2-20',
      n: '20',
      title: 'hearsay, attribution and not committing yourself',
      es: 'Atribuir sin comprometerse',
      mins: 25,
      can: [
        'Report a claim without endorsing it',
        'Choose between al parecer, según and presuntamente',
        'Use the conditional to distance yourself',
        'Read a news sentence and tell what is confirmed'
      ],
      video: { id: 'DMyYRZKvSHY', title: 'Discurso Indirecto en español | el Estilo indirecto | Reported Speech in Spanish EXPLAINED', channel: 'Hola Spanish', len: '11 min' },
      sections: [
        {
          h: 'The scale of certainty',
          table: {
            head: ['Expression', 'Strength', 'Example'],
            rows: [
              ['Es evidente que + indicativo', 'certain', 'Es evidente que mintió.'],
              ['Está claro que + indicativo', 'certain', 'Está claro que no viene.'],
              ['Al parecer', 'probable', 'Al parecer, no viene.'],
              ['Según fuentes...', 'attributed', 'Según fuentes del ministerio, no viene.'],
              ['Se rumorea que', 'unconfirmed', 'Se rumorea que no viene.'],
              ['Presuntamente', 'alleged', 'Presuntamente, cobró dos veces.'],
              ['Supuestamente', 'claimed, doubted', 'Supuestamente, ya lo sabía.']
            ]
          },
          p: [
            '<em>Presuntamente</em> and <em>supuestamente</em> are not the same. The first is a legal hedge about an unproven act; the second often carries a raised eyebrow, as if the speaker doubts it.'
          ]
        },
        {
          h: 'The conditional as a distancing device',
          p: [
            'Journalists use the conditional for facts they cannot confirm: <em>el sospechoso habría huido a Francia</em>. It means "reportedly", not "would".',
            'This is the same conditional you met in unit 4 for estimates, now doing the work of protecting the writer.'
          ],
          examples: [
            ['El sospechoso **habría huido** a Francia.', 'The suspect is reported to have fled to France.'],
            ['El acuerdo **se habría** firmado ayer.', 'The deal is said to have been signed yesterday.'],
            ['La cifra **sería** mucho mayor.', 'The figure is reportedly much higher.']
          ]
        },
        {
          h: 'Attribution with a source',
          p: [
            'When you have a source, name it and keep the tense: <em>según el informe</em>, <em>de acuerdo con el ministerio</em>, <em>tal como señala el estudio</em>.',
            'When you do not, use the impersonal: <em>se dice que</em>, <em>se comenta que</em>, <em>hay quien dice que</em>. All take the indicative when the claim is presented as circulating.'
          ],
          examples: [
            ['**Según el informe**, las ventas cayeron un 4%.', 'According to the report, sales fell 4%.'],
            ['**De acuerdo con** el ministerio, no hay riesgo.', 'According to the ministry, there is no risk.'],
            ['**Hay quien dice que** el proyecto está muerto.', 'Some say the project is dead.'],
            ['**Se comenta que** van a cerrar la fábrica.', 'There is talk that they will close the factory.']
          ]
        },
        {
          h: 'Reading a news sentence',
          p: [
            'In Spanish journalism the mood and the tense tell you what the paper is willing to stand behind. Indicative plus <em>según</em> is sourced. Conditional alone is unconfirmed. Subjunctive after <em>no se confirma que</em> is denial.',
            'This is a B2 skill with a practical payoff: you can tell what has actually been established before you repeat it.'
          ],
          examples: [
            ['**No se confirma que** haya heridos.', 'It is not confirmed that anyone was injured.'],
            ['**Al parecer**, el incendio **empezó** en la cocina.', 'The fire apparently started in the kitchen.'],
            ['**Presuntamente**, el dinero **salió** de la caja.', 'The money allegedly came out of the till.']
          ]
        }
      ],
      vocab: [
        { es: 'presuntamente', en: 'allegedly' },
        { es: 'supuestamente', en: 'supposedly' },
        { es: 'el rumor', en: 'the rumour' },
        { es: 'la fuente', en: 'the source' },
        { es: 'el informe', en: 'the report' },
        { es: 'de acuerdo con', en: 'according to' },
        { es: 'el sospechoso', en: 'the suspect' }
      ],
      ex: [
        { q: 'What does <em>presuntamente</em> mean?', opts: ['allegedly', 'probably', 'certainly', 'apparently'], a: 0, e: 'Allegedly, unproven.' },
        { q: 'What does <em>supuestamente</em> often add?', opts: ['doubt', 'certainty', 'politeness', 'formality'], a: 0, e: 'A raised eyebrow.' },
        { q: 'What does <em>el sospechoso habría huido</em> mean?', opts: ['the suspect is reported to have fled', 'the suspect would flee', 'the suspect fled', 'the suspect will flee'], a: 0, e: 'Journalistic conditional.' },
        { q: 'Complete: ___ el informe, las ventas cayeron un 4%.', opts: ['Según', 'Al parecer', 'Presuntamente', 'Supuestamente'], a: 0, e: 'Named source.' },
        { q: 'Complete: ___ que van a cerrar la fábrica.', opts: ['Se comenta', 'Se comente', 'Se comentara', 'Se comentaría'], a: 0, e: 'Se comenta que + indicative.' },
        { q: 'Complete: No se confirma que ___ heridos. (haber)', opts: ['haya', 'hay', 'había', 'habría'], a: 0, e: 'Negated confirmation takes the subjunctive.' },
        { q: 'Complete: Es evidente que ___ . (mentir, él)', opts: ['mintió', 'mintiera', 'mienta', 'mentiría'], a: 0, e: 'Evident: indicative.' },
        { q: 'Complete: ___ quien dice que el proyecto está muerto.', opts: ['Hay', 'Es', 'Está', 'Tiene'], a: 0, e: 'Hay quien dice.' },
        { q: 'Complete: ___ , el incendio empezó en la cocina.', opts: ['Al parecer', 'Según', 'De acuerdo con', 'Tal como'], a: 0, e: 'Al parecer stands alone.' },
        { q: 'What does <em>el acuerdo se habría firmado ayer</em> mean?', opts: ['the deal is said to have been signed yesterday', 'the deal would be signed yesterday', 'the deal was signed yesterday', 'the deal will be signed'], a: 0, e: 'Unconfirmed report.' },
        { q: 'Complete: ___ con el ministerio, no hay riesgo.', opts: ['De acuerdo', 'Según', 'Conforme', 'Al parecer'], a: 0, e: 'De acuerdo con.' },
        { q: 'Which is the weakest claim?', opts: ['Se rumorea que', 'Es evidente que', 'Está claro que', 'Según el informe'], a: 0, e: 'Rumour.' },
        { q: 'Complete: La cifra ___ mucho mayor. (ser, sin confirmar)', opts: ['sería', 'es', 'sea', 'fuera'], a: 0, e: 'Distancing conditional.' },
        { q: 'Complete: ___ , cobró dos veces. (sin prueba)', opts: ['Presuntamente', 'Evidentemente', 'Claramente', 'Según'], a: 0, e: 'Allegedly.' },
        { q: 'Complete: Tal como ___ el estudio, el riesgo es bajo. (señalar)', opts: ['señala', 'señale', 'señalara', 'señalaría'], a: 0, e: 'Indicative after tal como.' },
        { q: 'Complete: Se dice que el precio ___ subir en enero. (ir a)', opts: ['va a', 'vaya', 'fuera a', 'iría a'], a: 0, e: 'Se dice que + indicative.' },
        { q: 'What does <em>no se confirma que haya heridos</em> tell you?', opts: ['injuries are not confirmed', 'there are no injuries', 'there are injuries', 'nobody knows anything'], a: 0, e: 'Unconfirmed.' },
        { q: 'Complete: ___ el ministro, la ley entrará en vigor en enero.', opts: ['Según', 'Al parecer', 'Presuntamente', 'Se rumorea que'], a: 0, e: 'Named source, tense kept.' },
        { q: 'Which verb introduces an unverified claim most neutrally?', opts: ['Al parecer', 'Es evidente que', 'Está claro que', 'Sin duda'], a: 0, e: 'Al parecer.' },
        { q: 'Complete: El dinero ___ de la caja. (salir, presuntamente)', opts: ['salió', 'saliera', 'saldría', 'salga'], a: 0, e: 'Presuntamente + indicative.' }
      ]
    }
  ]
};
