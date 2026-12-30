export default {
  n: 5,
  name: 'Reported speech and the imperfect subjunctive',
  es: 'El estilo indirecto y el imperfecto de subjuntivo',
  color: 'green',
  tint: 'rgba(42,101,83,.12)',
  blurb: 'Everything you have learned to say in the present, you now have to say about the past: what someone told you, asked you, and wanted you to do. This unit gives you the imperfect subjunctive and the tense shifts that go with it.',
  lessons: [
    /* ---------------------------------------------------------------- b1-17 */
    {
      slug: 'b1-17',
      title: 'The other subjunctive: hablara, hablase',
      es: 'El imperfecto de subjuntivo',
      mins: 24,
      can: [
        'Form the imperfect subjunctive from the third person plural of the preterite',
        'Use either ending, -ra or -se, without changing the meaning',
        'Produce the irregulars: fuera, tuviera, hiciera, dijera, pudiera',
        'Recognise it as the past of everything the present subjunctive does'
      ],
      video: { id: '5VkCYZGvNlI', title: 'Imperfect Subjunctive in Spanish | The Language Tutor *Lesson 59*', channel: 'The Language Tutor - Spanish', len: '10 min' },
      sections: [
        {
          h: 'One recipe, again',
          p: [
            'Take the third person plural of the preterite, drop -ron, and add the endings: -ra, -ras, -ra, -ramos, -rais, -ran. That is the whole tense.',
            '<em>Hablaron</em> gives <em>hablara</em>. <em>Comieron</em> gives <em>comiera</em>. <em>Vivieron</em> gives <em>viviera</em>. The stress is always on the syllable before the ending, and only the nosotros form carries a written accent: <em>habláramos</em>, <em>comiéramos</em>, <em>viviéramos</em>.'
          ],
          table: {
            head: ['', 'hablar (hablaron)', 'comer (comieron)', 'vivir (vivieron)'],
            rows: [
              ['yo', 'hablara', 'comiera', 'viviera'],
              ['tú', 'hablaras', 'comieras', 'vivieras'],
              ['él / ella / usted', 'hablara', 'comiera', 'viviera'],
              ['nosotros', 'habláramos', 'comiéramos', 'viviéramos'],
              ['vosotros', 'hablarais', 'comierais', 'vivierais'],
              ['ellos / ustedes', 'hablaran', 'comieran', 'vivieran']
            ]
          },
          note: { kind: 'tip', title: 'The -se endings are the same tense', body: 'Hablase, comiese, viviese mean exactly what hablara, comiera, viviera mean. Spain uses -ra almost everywhere; -se appears in writing and in some regions. Learn -ra, recognise -se.' }
        },
        {
          h: 'The irregulars come free',
          p: ['Because the form is built from the preterite, every irregular preterite stem gives an irregular imperfect subjunctive, with no extra memorising.'],
          table: {
            head: ['Preterite', 'Imperfect subjunctive', 'Example'],
            rows: [
              ['fueron (ser / ir)', 'fuera, fueras, fuera...', 'Si <strong>fuera</strong> rico...'],
              ['tuvieron', 'tuviera', 'Si <strong>tuviera</strong> tiempo...'],
              ['hicieron', 'hiciera', 'Le pedí que lo <strong>hiciera</strong>.'],
              ['dijeron', 'dijera', 'No creía que <strong>dijera</strong> la verdad.'],
              ['pudieron', 'pudiera', 'Si <strong>pudiera</strong>, iría.'],
              ['vinieron', 'viniera', 'Esperaba que <strong>viniera</strong>.'],
              ['supieron', 'supiera', 'Como si lo <strong>supiera</strong>.'],
              ['estuvieron', 'estuviera', 'Quería que <strong>estuviera</strong> allí.']
            ]
          }
        },
        {
          h: 'What it is for',
          p: [
            'It is the past of the present subjunctive: the same triggers, moved into the past. If the main verb is past, the subjunctive after it goes into this form.',
            'It is also the other half of the hypothetical conditional, which unit 4 introduced: <em>si tuviera tiempo, iría</em>.'
          ],
          table: {
            head: ['Present', 'Past'],
            rows: [
              ['Quiero que <strong>vengas</strong>.', 'Quería que <strong>vinieras</strong>.'],
              ['Espero que <strong>llegue</strong>.', 'Esperaba que <strong>llegara</strong>.'],
              ['Dudo que <strong>sea</strong> verdad.', 'Dudaba que <strong>fuera</strong> verdad.'],
              ['Es importante que lo <strong>sepas</strong>.', 'Era importante que lo <strong>supieras</strong>.'],
              ['Me alegra que <strong>estés</strong> aquí.', 'Me alegró que <strong>estuvieras</strong> allí.']
            ]
          }
        },
        {
          h: 'In use',
          examples: [
            ['Quería que vinieras a la cena, pero no contestaste.', 'I wanted you to come to dinner, but you did not answer.'],
            ['Esperaba que llegara antes de las ocho.', 'I was hoping he would arrive before eight.'],
            ['No creía que fuera tan difícil.', 'I did not think it was that difficult.'],
            ['Me pidió que le ayudara con la mudanza.', 'He asked me to help him with the move.'],
            ['Si tuviera más tiempo, estudiaría otro idioma.', 'If I had more time, I would study another language.'],
            ['Como si nada hubiera pasado.', 'As if nothing had happened.']
          ]
        }
      ],
      vocab: [
        { es: 'la mudanza', en: 'the move (house)' },
        { es: 'el idioma', en: 'the language' },
        { es: 'como si', en: 'as if' },
        { es: 'la cena', en: 'the dinner' },
        { es: 'ayudar con', en: 'to help with' },
        { es: 'rico', en: 'rich' },
        { es: 'contestar', en: 'to answer' },
        { es: 'difícil', en: 'difficult' }
      ],
      ex: [
        { q: 'From which form is the imperfect subjunctive built?', opts: ['the third person plural of the preterite', 'the yo form of the present', 'the infinitive', 'the imperfect'], a: 0, e: 'Hablaron → hablara.' },
        { q: 'What is the imperfect subjunctive of <em>hablar</em> in the yo form?', opts: ['hablara', 'hablaría', 'hablé', 'hablaba'], a: 0, e: 'Hablara.' },
        { q: 'What is the imperfect subjunctive of <em>comer</em> in the tú form?', opts: ['comieras', 'comerías', 'comas', 'comías'], a: 0, e: 'Comieras.' },
        { q: 'What is the imperfect subjunctive of <em>ser</em> in the yo form?', opts: ['fuera', 'sería', 'sea', 'fui'], a: 0, e: 'Fuera.' },
        { q: 'What is the imperfect subjunctive of <em>tener</em> in the yo form?', opts: ['tuviera', 'tendría', 'tenga', 'tuve'], a: 0, e: 'Tuviera.' },
        { q: 'What is the imperfect subjunctive of <em>hacer</em> in the él form?', opts: ['hiciera', 'haría', 'haga', 'hice'], a: 0, e: 'Hiciera.' },
        { q: 'What is the imperfect subjunctive of <em>ir</em> in the yo form?', opts: ['fuera', 'iría', 'vaya', 'iba'], a: 0, e: 'Fuera, the same as ser.' },
        { q: 'Complete: Quería que ___ (venir, tú) a la cena.', opts: ['vinieras', 'vengas', 'vendrías', 'viniste'], a: 0, e: 'Past main verb: vinieras.' },
        { q: 'Complete: Esperaba que ___ (llegar, él) antes de las ocho.', opts: ['llegara', 'llegue', 'llegaría', 'llegó'], a: 0, e: 'Llegara.' },
        { q: 'Complete: No creía que ___ (ser) tan difícil.', opts: ['fuera', 'sea', 'sería', 'era'], a: 0, e: 'Fuera.' },
        { q: 'Complete: Me pidió que le ___ (ayudar, yo) con la mudanza.', opts: ['ayudara', 'ayude', 'ayudaría', 'ayudé'], a: 0, e: 'Ayudara.' },
        { q: 'Complete: Si ___ (tener, yo) más tiempo, estudiaría otro idioma.', opts: ['tuviera', 'tengo', 'tenga', 'tendría'], a: 0, e: 'Tuviera.' },
        { q: 'Do -ra and -se mean the same thing?', opts: ['yes, exactly the same tense', 'no, -se is the future', 'no, -se is formal', '-se is only for ser'], a: 0, e: 'Same tense, different regional and stylistic preference.' },
        { q: 'Complete: Como si nada ___ (haber) pasado.', opts: ['hubiera', 'ha', 'habrá', 'había'], a: 0, e: 'Hubiera, the pluperfect subjunctive.' },
        { q: 'Complete: Dudaba que ___ (saber, él) la verdad.', opts: ['supiera', 'sepa', 'sabría', 'sabía'], a: 0, e: 'Supiera.' },
        { q: 'Complete: Era importante que lo ___ (saber, tú).', opts: ['supieras', 'sepas', 'sabrás', 'sabías'], a: 0, e: 'Supieras.' },
        { q: 'Which ending is the nosotros form?', opts: ['-ramos', '-ron', '-ndo', '-mos'], a: 0, e: 'Habláramos, with an accent.' },
        { q: 'Complete: Me alegró que ___ (estar, tú) allí.', opts: ['estuvieras', 'estés', 'estarías', 'estabas'], a: 0, e: 'Estuvieras.' },
        { q: 'Complete: Le pedí que lo ___ (hacer, él) hoy.', opts: ['hiciera', 'haga', 'haría', 'hizo'], a: 0, e: 'Hiciera.' },
        { q: 'Which sentence uses the imperfect subjunctive?', opts: ['Quería que vinieras.', 'Quiero que vengas.', 'Quiero venir.', 'Quería venir.'], a: 0, e: 'Past main verb plus subjunctive.' }
      ]
    },
    /* ---------------------------------------------------------------- b1-18 */
    {
      slug: 'b1-18',
      title: 'When the main verb is past',
      es: 'La secuencia de tiempos',
      mins: 22,
      can: [
        'Shift the subjunctive back when the main verb is in the past',
        'Keep the indicative when the main verb is past but the fact is not in doubt',
        'Use the pluperfect subjunctive for something already done at that past moment',
        'Recognise when the present subjunctive is still correct'
      ],
      video: { id: '8j21pBVoj1o', title: 'Spanish Lesson: The Imperfect Subjunctive', channel: 'Señor Belles', len: '9 min' },
      sections: [
        {
          h: 'The rule, in one line',
          p: ['If the main verb is in the present or the future, the subjunctive after it is present. If the main verb is in the past, the subjunctive after it is imperfect. That is the whole sequence of tenses.'],
          table: {
            head: ['Main verb', 'Subjunctive', 'Example'],
            rows: [
              ['present', 'present', 'Espero que <strong>venga</strong>.'],
              ['future', 'present', 'Esperaré que <strong>venga</strong>.'],
              ['preterite', 'imperfect', 'Esperé que <strong>viniera</strong>.'],
              ['imperfect', 'imperfect', 'Esperaba que <strong>viniera</strong>.'],
              ['conditional', 'imperfect', 'Esperaría que <strong>viniera</strong>.']
            ]
          }
        },
        {
          h: 'The exception worth knowing',
          p: [
            'The sequence is about grammar, not about time. If the thing is still true now, Spanish often keeps the present subjunctive even with a past main verb.',
            '<em>Me dijo que venga</em> is correct when the instruction still stands: he told me to come, and I am still to come. <em>Me dijo que viniera</em> reports the same instruction as a past event. Both are right, with a slight difference in emphasis.'
          ],
          examples: [
            ['Me dijo que <strong>venga</strong> a las ocho. (the instruction still stands)', 'He told me to come at eight.'],
            ['Me dijo que <strong>viniera</strong> a las ocho. (reported as past)', 'He told me to come at eight.'],
            ['Espero que <strong>estés</strong> bien. / Esperaba que <strong>estuvieras</strong> bien.', 'I hope you are well. / I was hoping you were well.']
          ]
        },
        {
          h: 'Something already done at that past moment',
          p: ['If the subjunctive refers to something that had already happened by then, it goes into the pluperfect subjunctive: <em>hubiera</em> + participle.'],
          examples: [
            ['No creía que <strong>hubiera terminado</strong> tan rápido.', 'I did not think he had finished so quickly.'],
            ['Me alegró que <strong>hubieras venido</strong>.', 'I was glad you had come.'],
            ['Dudaba que <strong>hubieran llegado</strong> a tiempo.', 'I doubted they had arrived on time.'],
            ['Era posible que <strong>hubiera salido</strong> ya.', 'It was possible that he had already left.']
          ]
        },
        {
          h: 'Indicative stays indicative',
          p: ['A past main verb does not turn a fact into a doubt. If the second clause was reported as true, it stays indicative, with the tense shifted for sense.'],
          table: {
            head: ['Present', 'Past'],
            rows: [
              ['Creo que <strong>viene</strong>.', 'Creía que <strong>venía</strong>.'],
              ['Sé que <strong>está</strong> en casa.', 'Sabía que <strong>estaba</strong> en casa.'],
              ['Me parece que <strong>es</strong> caro.', 'Me parecía que <strong>era</strong> caro.'],
              ['Es verdad que <strong>trabaja</strong> mucho.', 'Era verdad que <strong>trabajaba</strong> mucho.']
            ]
          }
        },
        {
          h: 'In use',
          examples: [
            ['Quería que le llamaras antes de las diez.', 'I wanted you to call him before ten.'],
            ['No creía que fuera necesario, pero lo hice.', 'I did not think it was necessary, but I did it.'],
            ['Me pidieron que no dijera nada a nadie.', 'They asked me not to say anything to anyone.'],
            ['Era importante que todos estuvieran de acuerdo.', 'It was important that everyone agreed.'],
            ['Me sorprendió que no hubiera contestado todavía.', 'I was surprised that he had not answered yet.']
          ]
        }
      ],
      vocab: [
        { es: 'de acuerdo', en: 'in agreement' },
        { es: 'sorprender', en: 'to surprise' },
        { es: 'necesario', en: 'necessary' },
        { es: 'rápido', en: 'quick' },
        { es: 'la instrucción', en: 'the instruction' },
        { es: 'todavía', en: 'still, yet' },
        { es: 'a tiempo', en: 'on time' }
      ],
      ex: [
        { q: 'Complete: Espero que ___ (venir, él).', opts: ['venga', 'viniera', 'vendría', 'vino'], a: 0, e: 'Present main verb: venga.' },
        { q: 'Complete: Esperaba que ___ (venir, él).', opts: ['viniera', 'venga', 'vendría', 'vino'], a: 0, e: 'Past main verb: viniera.' },
        { q: 'Complete: Esperé que ___ (venir, él).', opts: ['viniera', 'venga', 'vendrá', 'vino'], a: 0, e: 'Viniera.' },
        { q: 'Complete: No creía que ___ (ser) necesario.', opts: ['fuera', 'sea', 'sería', 'era'], a: 0, e: 'Fuera.' },
        { q: 'Complete: Creía que ___ (venir, él) en tren.', opts: ['venía', 'viniera', 'venga', 'vendría'], a: 0, e: 'A reported fact stays indicative: venía.' },
        { q: 'Complete: Sabía que ___ (estar, él) en casa.', opts: ['estaba', 'estuviera', 'esté', 'estaría'], a: 0, e: 'Estaba.' },
        { q: 'Complete: Me pidieron que no ___ (decir, yo) nada.', opts: ['dijera', 'diga', 'diría', 'dije'], a: 0, e: 'Dijera.' },
        { q: 'Complete: Me alegró que ___ (venir, tú).', opts: ['hubieras venido', 'hayas venido', 'has venido', 'habrías venido'], a: 0, e: 'Already done at that past moment: hubieras venido.' },
        { q: 'Complete: No creía que ___ (terminar, él) tan rápido.', opts: ['hubiera terminado', 'haya terminado', 'ha terminado', 'habría terminado'], a: 0, e: 'Hubiera terminado.' },
        { q: 'Complete: Era importante que todos ___ (estar) de acuerdo.', opts: ['estuvieran', 'estén', 'estarían', 'estaban'], a: 0, e: 'Estuvieran.' },
        { q: 'Which is the general rule?', opts: ['past main verb, imperfect subjunctive', 'past main verb, present subjunctive', 'present main verb, imperfect subjunctive', 'no rule'], a: 0, e: 'Past main verb pulls the subjunctive back.' },
        { q: 'Complete: Quería que le ___ (llamar, tú) antes de las diez.', opts: ['llamaras', 'llames', 'llamarías', 'llamaste'], a: 0, e: 'Llamaras.' },
        { q: 'Complete: Me sorprendió que no ___ (contestar, él) todavía.', opts: ['hubiera contestado', 'haya contestado', 'ha contestado', 'habría contestado'], a: 0, e: 'Hubiera contestado.' },
        { q: 'Complete: Era verdad que ___ (trabajar, él) mucho.', opts: ['trabajaba', 'trabajara', 'trabaje', 'trabajaría'], a: 0, e: 'Trabajaba.' },
        { q: 'When can a present subjunctive follow a past main verb?', opts: ['when the statement is still true now', 'never', 'only in Spain', 'only in questions'], a: 0, e: 'Still-true statements can keep the present.' },
        { q: 'Complete: Dudaba que ___ (llegar, ellos) a tiempo.', opts: ['hubieran llegado', 'hayan llegado', 'han llegado', 'habrían llegado'], a: 0, e: 'Hubieran llegado.' },
        { q: 'Complete: Me parecía que ___ (ser) caro.', opts: ['era', 'fuera', 'sea', 'sería'], a: 0, e: 'Era.' },
        { q: 'Complete: Le pedí que lo ___ (hacer, él) hoy.', opts: ['hiciera', 'haga', 'haría', 'hizo'], a: 0, e: 'Hiciera.' },
        { q: 'Complete: No pensaba que ___ (poder, tú) venir.', opts: ['pudieras', 'puedas', 'podrías', 'pudiste'], a: 0, e: 'Pudieras.' },
        { q: 'Complete: Era posible que ___ (salir, él) ya.', opts: ['hubiera salido', 'haya salido', 'ha salido', 'habría salido'], a: 0, e: 'Hubiera salido.' }
      ]
    },
    /* ---------------------------------------------------------------- b1-19 */
    {
      slug: 'b1-19',
      title: 'What they said: reported speech',
      es: 'El estilo indirecto',
      mins: 26,
      can: [
        'Report a statement and shift the tense back',
        'Report a question without the question marks and with the right order',
        'Report an instruction with decir que plus the subjunctive',
        'Change the time words when the moment moves'
      ],
      video: { id: '7FKlMUuKVAQ', title: 'Understanding the Spanish Subjunctive in Reported Speech | 70 Examples with English Translation', channel: 'Estoy Aprendiendo', len: '15 min' },
      sections: [
        {
          h: 'Statements: the tense steps back',
          p: [
            'Reporting what someone said moves everything one step into the past, exactly as English does. Present becomes imperfect, preterite becomes pluperfect, future becomes conditional.',
            'The reporting verb is <em>decir que</em>, and no que is dropped: Spanish keeps it every time.'
          ],
          table: {
            head: ['Direct', 'Reported'],
            rows: [
              ['«<strong>Tengo</strong> frío.»', 'Dijo que <strong>tenía</strong> frío.'],
              ['«<strong>Estoy</strong> trabajando.»', 'Dijo que <strong>estaba</strong> trabajando.'],
              ['«<strong>He terminado</strong>.»', 'Dijo que <strong>había terminado</strong>.'],
              ['«<strong>Fui</strong> al médico.»', 'Dijo que <strong>había ido</strong> al médico.'],
              ['«<strong>Iré</strong> mañana.»', 'Dijo que <strong>iría</strong> al día siguiente.'],
              ['«<strong>Puedo</strong> hacerlo.»', 'Dijo que <strong>podía</strong> hacerlo.']
            ]
          },
          note: { kind: 'tip', title: 'If the situation has not changed', body: 'If what was said is still true, the tense can stay: <em>Dijo que tiene frío</em> is acceptable when he is still cold. Spanish is more relaxed about this than English, and both versions are heard.' }
        },
        {
          h: 'Questions: no question marks, same word order',
          p: [
            'A reported question keeps its question word, loses the question marks, and takes the tense shift. If there was no question word, Spanish uses <em>si</em>.',
            '<em>Preguntar</em> is the reporting verb for questions.'
          ],
          table: {
            head: ['Direct', 'Reported'],
            rows: [
              ['«¿<strong>Dónde</strong> está?»', 'Preguntó <strong>dónde</strong> estaba.'],
              ['«¿<strong>Qué</strong> quieres?»', 'Preguntó <strong>qué</strong> quería.'],
              ['«¿<strong>Vienes</strong>?»', 'Preguntó <strong>si</strong> venía.'],
              ['«¿<strong>Has</strong> comido?»', 'Preguntó <strong>si</strong> había comido.'],
              ['«¿<strong>Cuándo</strong> llegas?»', 'Preguntó <strong>cuándo</strong> llegaba.']
            ]
          }
        },
        {
          h: 'Instructions: decir que plus the subjunctive',
          p: [
            'When <em>decir</em> means tell someone to do something, the reported clause takes the subjunctive, because it is an instruction rather than a statement.',
            'This is the same <em>decir que</em> from unit 1, moved into the past: <em>me dice que venga</em> becomes <em>me dijo que viniera</em>.'
          ],
          examples: [
            ['«<strong>Ven</strong> a las ocho.» → Me dijo que <strong>viniera</strong> a las ocho.', 'Come at eight. → He told me to come at eight.'],
            ['«<strong>No lo digas</strong> a nadie.» → Me pidió que no lo <strong>dijera</strong> a nadie.', 'Do not tell anyone. → He asked me not to tell anyone.'],
            ['«<strong>Espera</strong> aquí.» → Me dijo que <strong>esperara</strong> allí.', 'Wait here. → He told me to wait there.'],
            ['«<strong>Llámame</strong> mañana.» → Me pidió que le <strong>llamara</strong> al día siguiente.', 'Call me tomorrow. → He asked me to call him the next day.']
          ]
        },
        {
          h: 'The time words move too',
          table: {
            head: ['Direct', 'Reported'],
            rows: [
              ['hoy', 'aquel día'],
              ['mañana', 'al día siguiente'],
              ['ayer', 'el día anterior'],
              ['ahora', 'entonces'],
              ['aquí', 'allí'],
              ['este', 'aquel'],
              ['la semana que viene', 'la semana siguiente']
            ]
          }
        },
        {
          h: 'In use',
          examples: [
            ['Me dijo que no podía venir y que lo sentía mucho.', 'He told me he could not come and that he was very sorry.'],
            ['Preguntaron si habíamos reservado mesa.', 'They asked whether we had booked a table.'],
            ['Me explicó que había trabajado allí durante diez años.', 'He explained that he had worked there for ten years.'],
            ['Le dije que no se preocupara, que yo me ocupaba.', 'I told him not to worry, that I would take care of it.'],
            ['No recuerdo qué me dijo exactamente.', 'I do not remember what he said to me exactly.']
          ]
        }
      ],
      vocab: [
        { es: 'preguntar', en: 'to ask' },
        { es: 'explicar', en: 'to explain' },
        { es: 'reservar', en: 'to book' },
        { es: 'la mesa', en: 'the table' },
        { es: 'ocuparse de', en: 'to take care of' },
        { es: 'preocuparse', en: 'to worry' },
        { es: 'al día siguiente', en: 'the following day' },
        { es: 'el día anterior', en: 'the day before' },
        { es: 'sentir', en: 'to be sorry' },
        { es: 'recordar', en: 'to remember' }
      ],
      ex: [
        { q: 'Report: «Tengo frío.» → Dijo que ___ frío.', opts: ['tenía', 'tengo', 'tendría', 'tuviera'], a: 0, e: 'Present becomes imperfect.' },
        { q: 'Report: «He terminado.» → Dijo que ___ terminado.', opts: ['había', 'ha', 'habría', 'hubiera'], a: 0, e: 'Present perfect becomes pluperfect.' },
        { q: 'Report: «Iré mañana.» → Dijo que ___ al día siguiente.', opts: ['iría', 'iré', 'iba', 'fuera'], a: 0, e: 'Future becomes conditional.' },
        { q: 'Report: «¿Dónde está?» → Preguntó ___ estaba.', opts: ['dónde', 'que', 'si', 'cuál'], a: 0, e: 'The question word stays.' },
        { q: 'Report: «¿Vienes?» → Preguntó ___ venía.', opts: ['si', 'que', 'dónde', 'cuándo'], a: 0, e: 'No question word: use si.' },
        { q: 'Report: «Ven a las ocho.» → Me dijo que ___ a las ocho.', opts: ['viniera', 'venía', 'vendría', 'venga'], a: 0, e: 'An instruction takes the subjunctive: viniera.' },
        { q: 'Report: «No lo digas a nadie.» → Me pidió que no lo ___ a nadie.', opts: ['dijera', 'decía', 'diría', 'diga'], a: 0, e: 'Dijera.' },
        { q: 'What does <em>mañana</em> become in reported speech?', opts: ['al día siguiente', 'ayer', 'aquel día', 'entonces'], a: 0, e: 'The next day.' },
        { q: 'What does <em>hoy</em> become?', opts: ['aquel día', 'al día siguiente', 'el día anterior', 'ahora'], a: 0, e: 'That day.' },
        { q: 'Report: «Estoy trabajando.» → Dijo que ___ trabajando.', opts: ['estaba', 'estoy', 'estaría', 'estuviera'], a: 0, e: 'Estaba.' },
        { q: 'Report: «¿Has comido?» → Preguntó ___ había comido.', opts: ['si', 'que', 'qué', 'cómo'], a: 0, e: 'Si.' },
        { q: 'Report: «Espera aquí.» → Me dijo que ___ allí.', opts: ['esperara', 'esperaba', 'esperaría', 'espere'], a: 0, e: 'Esperara.' },
        { q: 'Report: «Fui al médico.» → Dijo que ___ al médico.', opts: ['había ido', 'fui', 'había ir', 'iba'], a: 0, e: 'Había ido.' },
        { q: 'Report: «Llámame mañana.» → Me pidió que le ___ al día siguiente.', opts: ['llamara', 'llamaba', 'llamaría', 'llame'], a: 0, e: 'Llamara.' },
        { q: 'Which verb introduces a reported question?', opts: ['preguntar', 'decir', 'contar', 'hablar'], a: 0, e: 'Preguntar.' },
        { q: 'Report: «Puedo hacerlo.» → Dijo que ___ hacerlo.', opts: ['podía', 'puedo', 'podría', 'pudiera'], a: 0, e: 'Podía.' },
        { q: 'What does <em>aquí</em> become?', opts: ['allí', 'ahí mismo', 'entonces', 'aquel día'], a: 0, e: 'Allí.' },
        { q: 'Complete: Me explicó que ___ (trabajar, él) allí diez años.', opts: ['había trabajado', 'ha trabajado', 'trabajó', 'trabajara'], a: 0, e: 'Había trabajado.' },
        { q: 'Complete: Le dije que no se ___ (preocupar, él).', opts: ['preocupara', 'preocupaba', 'preocuparía', 'preocupe'], a: 0, e: 'Preocupara.' },
        { q: 'Which is a reported instruction?', opts: ['Me dijo que viniera.', 'Me dijo que venía.', 'Me dijo que vendría.', 'Dijo que tenía frío.'], a: 0, e: 'The subjunctive marks the instruction.' }
      ]
    },
    /* ---------------------------------------------------------------- b1-20 */
    {
      slug: 'b1-20',
      title: 'Decir, contar and the words around them',
      es: 'Decir, contar y hablar',
      mins: 20,
      can: [
        'Choose between decir, contar and hablar',
        'Use contar for telling a story and decir for passing on information',
        'Keep the indirect object straight with decir',
        'Report a conversation without repeating yourself'
      ],
      video: { id: 'wMgzk6mfj20', title: 'Hablar, Decir & Contar - When to Use Each One', channel: 'Spanish With Qroo Paul', len: '11 min' },
      sections: [
        {
          h: 'Three verbs, three jobs',
          p: ['English uses say, tell and speak for all of it. Spanish splits the work differently, and the split is worth learning properly because these are among the most frequent verbs in the language.'],
          table: {
            head: ['Verb', 'What it does', 'Example'],
            rows: [
              ['decir', 'to say something, to pass on information', '<strong>Dijo</strong> que llegaría tarde.'],
              ['contar', 'to tell a story, to recount', 'Me <strong>contó</strong> todo lo que pasó.'],
              ['hablar', 'to speak, about a topic or a language', '<strong>Hablamos</strong> de política durante una hora.'],
              ['hablar con', 'to speak to someone', '<strong>Habla</strong> con tu jefe.'],
              ['decir a alguien', 'to tell someone something', 'Le <strong>dije</strong> la verdad a Marta.']
            ]
          },
          note: { kind: 'warn', title: 'Decir needs its indirect object', body: '<em>Dije la verdad</em> is I told the truth, with nobody specified. To say who you told, you need the indirect pronoun or the a phrase: <em>le dije la verdad a Marta</em>. Spanish repeats the pronoun even when the name is there.' }
        },
        {
          h: 'contar is for stories',
          p: ['<em>Contar</em> is what you do with a story, an anecdote, a sequence of events. It also means to count, which is the same idea: you go through the events one by one.'],
          examples: [
            ['Me <strong>contó</strong> que había perdido el trabajo y que estaba buscando otro.', 'He told me he had lost his job and was looking for another.'],
            ['<strong>Cuéntame</strong> qué pasó, con calma.', 'Tell me what happened, calmly.'],
            ['No me <strong>cuentes</strong> el final, quiero verla.', 'Do not tell me the ending, I want to watch it.'],
            ['<strong>Contó</strong> la historia tres veces y cada vez era distinta.', 'He told the story three times and each time it was different.']
          ]
        },
        {
          h: 'decir is for information',
          p: ['<em>Decir</em> passes on a fact, an answer, an instruction, or a short piece of information. It is the verb of <em>me dijo que sí</em>.'],
          examples: [
            ['Me <strong>dijo</strong> que sí, que contaba conmigo.', 'He told me yes, that he was counting on me.'],
            ['¿Qué te <strong>dijo</strong> el médico?', 'What did the doctor tell you?'],
            ['Ya te <strong>he dicho</strong> que no, no insistas.', 'I have already told you no, do not insist.'],
            ['<strong>Dime</strong> una cosa, ¿tú qué harías?', 'Tell me one thing, what would you do?']
          ]
        },
        {
          h: 'The pair in a conversation',
          examples: [
            ['— ¿Qué te <strong>contó</strong> Ana? — Me <strong>dijo</strong> que se mudaba, pero no me <strong>contó</strong> por qué.', '— What did Ana tell you? — She told me she was moving, but she did not tell me why.'],
            ['— <strong>Hablamos</strong> ayer y me <strong>dijo</strong> que estaba bien. — ¿Y te <strong>contó</strong> lo del trabajo?', '— We spoke yesterday and she told me she was fine. — And did she tell you about the job?'],
            ['Le <strong>dije</strong> a Marta que <strong>hablara</strong> contigo antes de decidir.', 'I told Marta to speak to you before deciding.'],
            ['No me gusta <strong>contar</strong> cosas que me han <strong>dicho</strong> en confianza.', 'I do not like telling things that people have told me in confidence.']
          ]
        },
        {
          h: 'The other verbs of saying',
          table: {
            head: ['Verb', 'Use'],
            rows: [
              ['preguntar', 'to ask a question'],
              ['responder / contestar', 'to answer'],
              ['explicar', 'to explain, usually with detail'],
              ['avisar', 'to let someone know'],
              ['comentar', 'to mention, to remark'],
              ['añadir', 'to add'],
              ['insistir', 'to insist']
            ]
          }
        }
      ],
      vocab: [
        { es: 'contar', en: 'to tell, to count' },
        { es: 'decir', en: 'to say, to tell' },
        { es: 'hablar de', en: 'to talk about' },
        { es: 'el final', en: 'the ending' },
        { es: 'la historia', en: 'the story, history' },
        { es: 'en confianza', en: 'in confidence' },
        { es: 'insistir', en: 'to insist' },
        { es: 'añadir', en: 'to add' },
        { es: 'comentar', en: 'to mention' },
        { es: 'avisar', en: 'to let someone know' }
      ],
      ex: [
        { q: 'Which verb do you use to tell a story?', opts: ['contar', 'decir', 'hablar', 'preguntar'], a: 0, e: 'Contar is for stories and recounting.' },
        { q: 'Which verb passes on a piece of information?', opts: ['decir', 'contar', 'hablar', 'explicar'], a: 0, e: 'Decir.' },
        { q: 'Complete: Me ___ que había perdido el trabajo. (story)', opts: ['contó', 'dijo', 'habló', 'preguntó'], a: 0, e: 'Contó.' },
        { q: 'Complete: ¿Qué te ___ el médico? (information)', opts: ['dijo', 'contó', 'habló', 'preguntó'], a: 0, e: 'Dijo.' },
        { q: 'Complete: ___ con tu jefe antes de decidir.', opts: ['Habla', 'Di', 'Cuenta', 'Pregunta'], a: 0, e: 'Hablar con alguien.' },
        { q: 'Complete: Ayer ___ de política durante una hora.', opts: ['hablamos', 'dijimos', 'contamos', 'preguntamos'], a: 0, e: 'Hablar de un tema.' },
        { q: 'What does <em>cuéntame</em> mean?', opts: ['tell me (a story)', 'say me', 'speak to me', 'ask me'], a: 0, e: 'Tell me, from contar.' },
        { q: 'Complete: Le ___ la verdad a Marta.', opts: ['dije', 'conté', 'hablé', 'pregunté'], a: 0, e: 'Dije, with the indirect object le.' },
        { q: 'Which sentence is wrong?', opts: ['Dije la verdad a Marta.', 'Le dije la verdad a Marta.', 'Le conté la historia a Marta.', 'Hablé con Marta.'], a: 0, e: 'Decir needs the indirect object: le dije la verdad a Marta.' },
        { q: 'Complete: No me ___ el final, quiero verla.', opts: ['cuentes', 'digas', 'hables', 'preguntes'], a: 0, e: 'Cuentes.' },
        { q: 'Complete: Ya te ___ que no, no insistas.', opts: ['he dicho', 'he contado', 'he hablado', 'he preguntado'], a: 0, e: 'He dicho.' },
        { q: 'Complete: Me ___ que se mudaba, pero no por qué.', opts: ['dijo', 'contó', 'habló', 'preguntó'], a: 0, e: 'Dijo.' },
        { q: 'Which verb introduces a question?', opts: ['preguntar', 'decir', 'contar', 'comentar'], a: 0, e: 'Preguntar.' },
        { q: 'What does <em>contar</em> also mean?', opts: ['to count', 'to sing', 'to write', 'to listen'], a: 0, e: 'To count, from the same idea of going one by one.' },
        { q: 'Complete: Le dije a Marta que ___ (hablar) contigo.', opts: ['hablara', 'hablaba', 'hablaría', 'hable'], a: 0, e: 'An instruction in the past: hablara.' },
        { q: 'Complete: No me gusta ___ cosas que me han dicho en confianza.', opts: ['contar', 'decir', 'hablar', 'preguntar'], a: 0, e: 'Contar.' },
        { q: 'Complete: ¿Te ___ lo del trabajo?', opts: ['contó', 'dijo', 'habló', 'preguntó'], a: 0, e: 'Contó.' },
        { q: 'Complete: ___ una cosa, ¿tú qué harías?', opts: ['Dime', 'Cuéntame', 'Háblame', 'Pregúntame'], a: 0, e: 'Dime.' },
        { q: 'Complete: Nos ___ que la reunión era el jueves.', opts: ['dijo', 'contó', 'habló', 'preguntó'], a: 0, e: 'Dijo.' },
        { q: 'Which verb means to let someone know?', opts: ['avisar', 'contar', 'decir', 'hablar'], a: 0, e: 'Avisar.' }
      ]
    }
  ]
};
