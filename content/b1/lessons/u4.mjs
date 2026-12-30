export default {
  n: 4,
  name: 'The future, the conditional and the hypothetical',
  es: 'El futuro, el condicional y la hipótesis',
  color: 'green',
  tint: 'rgba(42,101,83,.12)',
  blurb: 'A2 gave you the future and the conditional for plans and politeness. B1 gives them their second job: guessing, deducing, and saying what would have happened if things had gone differently.',
  lessons: [
    /* ---------------------------------------------------------------- b1-13 */
    {
      slug: 'b1-13',
      title: 'Will and would, and what else they do',
      es: 'El futuro y el condicional',
      mins: 24,
      can: [
        'Use the future and conditional for something other than the future',
        'Guess about the present with serán, estará, tendrá',
        'Soften a request or a refusal with the conditional',
        'Keep ir a, the future and the present apart in a plan'
      ],
      video: { id: 'TDVBXuyUlZs', title: '25 phrases to learn the Spanish conditional tense easily', channel: 'My Daily Spanish', len: '12 min' },
      sections: [
        {
          h: 'The forms, in one line each',
          p: [
            'The future is the infinitive plus -é, -ás, -á, -emos, -éis, -án. The conditional is the same stem plus -ía, -ías, -ía, -íamos, -íais, -ían. The twelve irregular stems are shared by both: tendr-, har-, podr-, dir-, saldr-, vendr-, querr-, sabr-, pondr-, habr-, cabr-, valdr-.',
            'You met both at A2. What B1 adds is the second job each one does.'
          ],
          table: {
            head: ['', 'hablar', 'tener', 'hacer'],
            rows: [
              ['Future, yo', 'hablaré', 'tendré', 'haré'],
              ['Future, él', 'hablará', 'tendrá', 'hará'],
              ['Conditional, yo', 'hablaría', 'tendría', 'haría'],
              ['Conditional, ellos', 'hablarían', 'tendrían', 'harían']
            ]
          }
        },
        {
          h: 'The future as a guess about now',
          p: [
            'This is the use that surprises learners. Spanish uses the future to say <em>probably</em>: not about what will happen, but about what is likely true at this moment.',
            '<em>Serán las cinco</em> is not it will be five; it is it is probably five. English does the same with must be, may be, probably.'
          ],
          table: {
            head: ['Spanish', 'English', 'What it guesses'],
            rows: [
              ['<strong>Serán</strong> las cinco.', 'It is probably five o\'clock.', 'the time'],
              ['<strong>Estará</strong> durmiendo.', 'He is probably sleeping.', 'what someone is doing'],
              ['<strong>Tendrá</strong> unos cuarenta años.', 'He is about forty.', 'an age'],
              ['<strong>Habrá</strong> unas cien personas.', 'There are about a hundred people.', 'a quantity'],
              ['<strong>Estarán</strong> de camino.', 'They must be on their way.', 'where someone is']
            ]
          },
          note: { kind: 'tip', title: 'How to hear it', body: 'If the sentence is about right now and the verb is in the future, it is a guess, not a prediction. The giveaway is usually a number, a time or a state rather than a future marker.' }
        },
        {
          h: 'The conditional as a softened statement',
          p: ['The conditional takes the edge off. It is the difference between a request and a demand, and between an opinion and a verdict.'],
          table: {
            head: ['Direct', 'Softened'],
            rows: [
              ['Quiero un café.', 'Querría un café. / Me gustaría un café.'],
              ['¿Puedes ayudarme?', '¿Podrías ayudarme?'],
              ['Tienes que llamar más tarde.', 'Deberías llamar más tarde.'],
              ['No me parece bien.', 'No me parecería bien.'],
              ['Es mejor esperar.', 'Sería mejor esperar.']
            ]
          }
        },
        {
          h: 'ir a, the future and the present',
          p: ['Three ways to talk about what is coming, and they are not interchangeable.'],
          table: {
            head: ['Form', 'Example', 'What it says'],
            rows: [
              ['ir a + infinitive', '<strong>Voy a llamarlo</strong> ahora.', 'decided, imminent'],
              ['the future', '<strong>Lo llamaré</strong> mañana.', 'a promise, a prediction, further off'],
              ['the present', '<strong>Mañana tengo</strong> una reunión.', 'a fixed arrangement'],
              ['the present + a time', '<strong>El tren sale</strong> a las ocho.', 'a timetable']
            ]
          }
        },
        {
          h: 'In use',
          examples: [
            ['¿Qué hora es? — Serán las once, pero no estoy seguro.', 'What time is it? — It is probably eleven, but I am not sure.'],
            ['No contesta: estará en el metro.', 'He is not answering: he is probably on the metro.'],
            ['¿Podrías enviarme el archivo otra vez?', 'Could you send me the file again?'],
            ['Yo no lo haría así, pero es tu decisión.', 'I would not do it that way, but it is your decision.'],
            ['Tendrá unos treinta años, no más.', 'He must be about thirty, no more.'],
            ['Mañana empiezo el curso; ya está todo pagado.', 'Tomorrow I start the course; everything is paid already.']
          ]
        }
      ],
      vocab: [
        { es: 'durar', en: 'to last' },
        { es: 'el archivo', en: 'the file' },
        { es: 'contestar', en: 'to answer' },
        { es: 'el metro', en: 'the underground, the metro' },
        { es: 'de camino', en: 'on the way' },
        { es: 'la decisión', en: 'the decision' },
        { es: 'la reunión', en: 'the meeting' },
        { es: 'el horario', en: 'the timetable' },
        { es: 'pagar', en: 'to pay' },
        { es: 'seguro', en: 'sure' },
        { es: 'unos / unas', en: 'about, some' }
      ],
      ex: [
        { q: 'What does <em>Serán las cinco</em> mean?', opts: ['It is probably five o\'clock.', 'It will be five o\'clock.', 'It was five o\'clock.', 'It would be five.'], a: 0, e: 'The future used as a guess about now.' },
        { q: 'Complete: No contesta; ___ (estar) en el metro.', opts: ['estará', 'está', 'estuvo', 'estaría'], a: 0, e: 'A guess about now: estará.' },
        { q: 'Complete: ___ (tener, él) unos cuarenta años.', opts: ['Tendrá', 'Tiene', 'Tenía', 'Tendría'], a: 0, e: 'Tendrá, a guess about his age.' },
        { q: 'Which is the softest request?', opts: ['¿Podrías ayudarme?', '¿Puedes ayudarme?', 'Ayúdame.', 'Tienes que ayudarme.'], a: 0, e: 'The conditional softens it.' },
        { q: 'Complete: ¿___ (poder, tú) enviarme el archivo?', opts: ['Podrías', 'Puedes', 'Podrás', 'Pudieras'], a: 0, e: 'Podrías.' },
        { q: 'Which form is the future of <em>tener</em>?', opts: ['tendré', 'teneré', 'tendría', 'tuviera'], a: 0, e: 'Tendré.' },
        { q: 'Which form is the conditional of <em>hacer</em>?', opts: ['haría', 'hacería', 'haré', 'hiciera'], a: 0, e: 'Haría.' },
        { q: 'Complete: Yo no lo ___ (hacer) así.', opts: ['haría', 'haré', 'hago', 'hiciera'], a: 0, e: 'Haría, a softened opinion.' },
        { q: 'Complete: Mañana ___ (empezar, yo) el curso.', opts: ['empiezo', 'empezaré que', 'empezaría', 'empezara'], a: 0, e: 'A fixed arrangement: the present.' },
        { q: 'Complete: ___ (llamar, yo) mañana, te lo prometo.', opts: ['Llamaré', 'Llamo', 'Llamaría', 'Llame'], a: 0, e: 'A promise: the future.' },
        { q: 'Complete: ___ (ir, yo) a llamarlo ahora mismo.', opts: ['Voy', 'Iré', 'Iría', 'Fuera'], a: 0, e: 'Decided and imminent: ir a.' },
        { q: 'Complete: Deberías ___ (descansar) un poco.', opts: ['descansar', 'descansas', 'descansarás', 'descansaras'], a: 0, e: 'Deberías + infinitive.' },
        { q: 'Which sentence is a guess about now?', opts: ['Estará durmiendo.', 'Dormirá mañana.', 'Durmió toda la noche.', 'Dormiría mejor así.'], a: 0, e: 'Estará durmiendo: probably sleeping now.' },
        { q: 'Complete: El tren ___ (salir) a las ocho según el horario.', opts: ['sale', 'saldrá que', 'saldría', 'saliera'], a: 0, e: 'A timetable: the present.' },
        { q: 'Complete: ¿Qué hora es? ___ (ser) las once.', opts: ['Serán', 'Son', 'Eran', 'Serían'], a: 0, e: 'Serán, a guess.' },
        { q: 'Which is NOT a use of the conditional?', opts: ['a finished past event', 'a polite request', 'a softened opinion', 'what would happen'], a: 0, e: 'The conditional is not a past tense.' },
        { q: 'Complete: ___ (haber) unas cien personas en la sala.', opts: ['Habrá', 'Hay', 'Había', 'Habría'], a: 0, e: 'Habrá, a guess about a quantity.' },
        { q: 'Complete: Sería mejor ___ (esperar) un poco.', opts: ['esperar', 'esperamos', 'esperaremos', 'esperáramos'], a: 0, e: 'Sería mejor + infinitive.' },
        { q: 'Complete: Si no me contestas, ___ (pensar, yo) que estás enfadado.', opts: ['pensaré', 'pienso', 'pensaría', 'pensara'], a: 0, e: 'Pensaré, a prediction.' },
        { q: 'Complete: ¿___ (querer, yo) un café, por favor?', opts: ['Querría', 'Quiero', 'Querré', 'Quisiera'], a: 0, e: 'Querría, the polite form. Quisiera is also correct and more formal.' }
      ]
    },
    /* ---------------------------------------------------------------- b1-14 */
    {
      slug: 'b1-14',
      title: 'By then it will have happened: habré hecho',
      es: 'El futuro perfecto y el condicional perfecto',
      mins: 22,
      can: [
        'Form the future perfect with habré and a participle',
        'Form the conditional perfect with habría and a participle',
        'Say what will have happened by a future moment',
        'Say what would have happened if things had been different'
      ],
      video: { id: '459J8Cy-9DU', title: 'FUTURE PERFECT: How to form / conjugate verbs in the futuro perfecto in Spanish', channel: 'MaestroKaplan', len: '9 min' },
      sections: [
        {
          h: 'haber, moved forward and back',
          p: [
            'You already have the pattern: a form of <em>haber</em> plus a participle. The future perfect uses <em>haber</em> in the future: <em>habré</em>, <em>habrás</em>, <em>habrá</em>, <em>habremos</em>, <em>habréis</em>, <em>habrán</em>. The conditional perfect uses it in the conditional: <em>habría</em>, <em>habrías</em>, and so on.',
            'Nothing else changes. Same participles, same rule about pronouns going outside the pair.'
          ],
          table: {
            head: ['', 'Future perfect', 'Conditional perfect'],
            rows: [
              ['yo', 'habré terminado', 'habría terminado'],
              ['tú', 'habrás terminado', 'habrías terminado'],
              ['él / ella / usted', 'habrá terminado', 'habría terminado'],
              ['nosotros', 'habremos terminado', 'habríamos terminado'],
              ['vosotros', 'habréis terminado', 'habríais terminado'],
              ['ellos / ustedes', 'habrán terminado', 'habrían terminado']
            ]
          }
        },
        {
          h: 'What the future perfect is for',
          p: [
            'It says that something will be done before a future moment: <em>a las ocho ya habré terminado</em>. English uses will have done.',
            'It also carries the same guessing job as the future: <em>habrá salido ya</em>, he has probably left already. Context decides which one you are doing.'
          ],
          table: {
            head: ['Sentence', 'Reading'],
            rows: [
              ['A las ocho ya <strong>habré terminado</strong>.', 'By eight I will have finished.'],
              ['Para el viernes <strong>habremos enviado</strong> todo.', 'By Friday we will have sent everything.'],
              ['<strong>Habrá salido</strong> ya, es tardísimo.', 'He has probably left already.'],
              ['<strong>Habrán llegado</strong> a estas horas.', 'They will have arrived by now.']
            ]
          }
        },
        {
          h: 'What the conditional perfect is for',
          p: [
            'It says what would have happened: <em>habría ido, pero no me avisaron</em>. It is the tense of the missed chance, the regret and the excuse.',
            'It is also the polite past: <em>habría querido venir</em>, I would have liked to come.'
          ],
          examples: [
            ['<strong>Habría ido</strong>, pero no me avisaste.', 'I would have gone, but you did not tell me.'],
            ['<strong>Habríamos llegado</strong> antes con el otro tren.', 'We would have arrived earlier on the other train.'],
            ['No sé qué <strong>habría hecho</strong> yo en tu lugar.', 'I do not know what I would have done in your place.'],
            ['<strong>Habría preferido</strong> no enterarme así.', 'I would have preferred not to find out like that.'],
            ['<strong>Habría querido</strong> venir, pero estaba fuera.', 'I would have liked to come, but I was away.']
          ]
        },
        {
          h: 'The two together',
          p: ['The most useful pattern at B1 puts them in one sentence: what will have happened by then, and what would have happened otherwise.'],
          examples: [
            ['Cuando llegues, ya <strong>habré cenado</strong>.', 'When you arrive, I will have had dinner already.'],
            ['Si hubiera salido antes, ya <strong>habría llegado</strong>.', 'If I had left earlier, I would have arrived by now.'],
            ['Para cuando lo leas, <strong>habremos decidido</strong> algo.', 'By the time you read it, we will have decided something.'],
            ['<strong>Habría estudiado</strong> otra cosa si hubiera sabido esto.', 'I would have studied something else if I had known this.']
          ],
          note: { kind: 'tip', title: 'The pair you will actually use', body: 'Si hubiera + participle, habría + participle: if I had done X, I would have done Y. Unit 5 gives you the subjunctive half of it properly. At this stage learn it as a block.' }
        },
        {
          h: 'In use',
          examples: [
            ['A las diez de la noche ya me habré acostado.', 'By ten at night I will have gone to bed already.'],
            ['No habría dicho nada si hubiera sabido la verdad.', 'I would not have said anything if I had known the truth.'],
            ['Habrán cerrado el restaurante a esta hora.', 'They have probably closed the restaurant by now.'],
            ['Para 2030 habremos cambiado de casa dos veces.', 'By 2030 we will have moved house twice.'],
            ['Me habría gustado verte, pero no pude.', 'I would have liked to see you, but I could not.']
          ]
        }
      ],
      vocab: [
        { es: 'avanzar', en: 'to advance, to move forward' },
        { es: 'avisar', en: 'to let someone know' },
        { es: 'acostarse', en: 'to go to bed' },
        { es: 'enterarse', en: 'to find out' },
        { es: 'preferir', en: 'to prefer' },
        { es: 'en tu lugar', en: 'in your place' },
        { es: 'fuera', en: 'away, out of town' },
        { es: 'tardísimo', en: 'very late' },
        { es: 'la verdad', en: 'the truth' },
        { es: 'cambiar de casa', en: 'to move house' }
      ],
      ex: [
        { q: 'Complete: A las ocho ya ___ (terminar, yo).', opts: ['habré terminado', 'he terminado', 'terminaré', 'habría terminado'], a: 0, e: 'Future perfect: habré terminado.' },
        { q: 'Complete: ___ ido, pero no me avisaste. (yo)', opts: ['Habría', 'Habré', 'He', 'Había'], a: 0, e: 'Conditional perfect: habría ido.' },
        { q: 'What is the future perfect of <em>llegar</em> in the nosotros form?', opts: ['habremos llegado', 'hemos llegado', 'llegaremos', 'habríamos llegado'], a: 0, e: 'Habremos llegado.' },
        { q: 'What is the conditional perfect of <em>salir</em> in the él form?', opts: ['habría salido', 'habrá salido', 'ha salido', 'había salido'], a: 0, e: 'Habría salido.' },
        { q: 'Complete: Para el viernes ___ (enviar, nosotros) todo.', opts: ['habremos enviado', 'hemos enviado', 'enviaremos', 'habríamos enviado'], a: 0, e: 'Habremos enviado.' },
        { q: 'Complete: ___ salido ya, es tardísimo. (él)', opts: ['Habrá', 'Habría', 'Ha', 'Había'], a: 0, e: 'A guess: habrá salido.' },
        { q: 'What does <em>habría ido</em> mean?', opts: ['I would have gone', 'I will have gone', 'I had gone', 'I have gone'], a: 0, e: 'The conditional perfect: would have gone.' },
        { q: 'Complete: No sé qué ___ (hacer, yo) en tu lugar.', opts: ['habría hecho', 'habré hecho', 'he hecho', 'había hecho'], a: 0, e: 'Habría hecho.' },
        { q: 'Complete: Cuando llegues, ya ___ (cenar, yo).', opts: ['habré cenado', 'he cenado', 'cenaré', 'habría cenado'], a: 0, e: 'Habré cenado.' },
        { q: 'Complete: Si hubiera salido antes, ya ___ (llegar, yo).', opts: ['habría llegado', 'habré llegado', 'he llegado', 'había llegado'], a: 0, e: 'Habría llegado.' },
        { q: 'Complete: Para cuando lo leas, ___ (decidir, nosotros) algo.', opts: ['habremos decidido', 'hemos decidido', 'decidiremos', 'habríamos decidido'], a: 0, e: 'Habremos decidido.' },
        { q: 'Complete: ___ (querer, yo) venir, pero estaba fuera.', opts: ['Habría querido', 'Habré querido', 'He querido', 'Había querido'], a: 0, e: 'Habría querido.' },
        { q: 'Which pair is correct?', opts: ['si hubiera sabido, habría dicho', 'si hubiera sabido, habré dicho', 'si habría sabido, hubiera dicho', 'si había sabido, habría dicho'], a: 0, e: 'Si hubiera + habría.' },
        { q: 'Complete: A las diez ya me ___ (acostar, yo).', opts: ['habré acostado', 'he acostado', 'acostaré', 'habría acostado'], a: 0, e: 'Habré acostado.' },
        { q: 'Complete: ___ cerrado el restaurante a esta hora. (ellos)', opts: ['Habrán', 'Habrían', 'Han', 'Habían'], a: 0, e: 'Habrán cerrado, a guess.' },
        { q: 'Complete: Me ___ (gustar) verte, pero no pude.', opts: ['habría gustado', 'habrá gustado', 'ha gustado', 'había gustado'], a: 0, e: 'Habría gustado.' },
        { q: 'Which sentence is wrong?', opts: ['Habría ido si me habrías llamado.', 'Habría ido si me hubieras llamado.', 'Habría ido, pero no me llamaste.', 'Si me hubieras llamado, habría ido.'], a: 0, e: 'The si clause takes hubiera, not habría.' },
        { q: 'Complete: En 2030 ___ (cambiar, nosotros) de casa dos veces.', opts: ['habremos cambiado', 'hemos cambiado', 'cambiaremos', 'habríamos cambiado'], a: 0, e: 'Habremos cambiado.' },
        { q: 'Complete: No ___ (decir, yo) nada si hubiera sabido la verdad.', opts: ['habría dicho', 'habré dicho', 'he dicho', 'había dicho'], a: 0, e: 'Habría dicho.' },
        { q: 'What does the future perfect add to the future?', opts: ['a deadline: done by then', 'politeness', 'a past meaning', 'a command'], a: 0, e: 'It places the action before a future moment.' }
      ]
    },
    /* ---------------------------------------------------------------- b1-15 */
    {
      slug: 'b1-15',
      title: 'If: real, imagined and impossible',
      es: 'Las oraciones condicionales',
      mins: 26,
      can: [
        'Build the three conditional sentences and keep their halves matched',
        'Use si + present + future for a real condition',
        'Use si + imperfect subjunctive + conditional for an imagined one',
        'Recognise si + pluperfect subjunctive + conditional perfect'
      ],
      video: { id: 'sGAQCNci4Sc', title: 'Spanish Second Conditional Made Easy | 80 Real-Life Examples with English Translation', channel: 'Estoy Aprendiendo', len: '18 min' },
      sections: [
        {
          h: 'Three sentences, three degrees of reality',
          p: [
            'Spanish has the same three conditional sentences as English, and the halves always match. Learn the pairs as pairs; mixing them is the commonest B1 error.',
            'The word <em>si</em> never takes the future or the conditional. That single rule removes half the mistakes.'
          ],
          table: {
            head: ['Type', 'if-clause', 'main clause', 'Example'],
            rows: [
              ['Real', 'si + present', 'future, present or imperative', 'Si <strong>tengo</strong> tiempo, <strong>iré</strong>.'],
              ['Imagined', 'si + imperfect subjunctive', 'conditional', 'Si <strong>tuviera</strong> tiempo, <strong>iría</strong>.'],
              ['Impossible / past', 'si + pluperfect subjunctive', 'conditional perfect', 'Si <strong>hubiera tenido</strong> tiempo, <strong>habría ido</strong>.']
            ]
          }
        },
        {
          h: 'The real one',
          p: ['A real condition is something that may well happen. The if-clause is in the present, the result in the future, the present or a command.'],
          examples: [
            ['Si <strong>llueve</strong>, no <strong>vamos</strong>.', 'If it rains, we are not going.'],
            ['Si <strong>tienes</strong> tiempo, <strong>llámame</strong>.', 'If you have time, call me.'],
            ['Si <strong>llegas</strong> antes de las ocho, <strong>cenamos</strong> juntos.', 'If you arrive before eight, we will have dinner together.'],
            ['Si <strong>no lo sabes</strong>, <strong>pregunta</strong>.', 'If you do not know, ask.']
          ]
        },
        {
          h: 'The imagined one',
          p: [
            'An imagined condition is contrary to the present: I do not have time, but if I did. The if-clause takes the imperfect subjunctive, and the result takes the conditional.',
            'This is where the imperfect subjunctive earns its place at B1: not as a tense to conjugate for its own sake, but as the other half of a conditional.'
          ],
          examples: [
            ['Si <strong>tuviera</strong> dinero, <strong>viajaría</strong> más.', 'If I had money, I would travel more.'],
            ['Si <strong>fuéramos</strong> más jóvenes, <strong>haríamos</strong> otra cosa.', 'If we were younger, we would do something else.'],
            ['Si <strong>supiera</strong> la respuesta, te la <strong>diría</strong>.', 'If I knew the answer, I would tell you.'],
            ['Si <strong>pudiera</strong>, <strong>me quedaría</strong> una semana más.', 'If I could, I would stay another week.']
          ],
          note: { kind: 'warn', title: 'Never habría in the si-clause', body: '<em>Si tendría tiempo, iría</em> is wrong. The si-clause takes the imperfect subjunctive: <em>si tuviera tiempo, iría</em>. The conditional belongs in the other half only.' }
        },
        {
          h: 'The one about the past',
          p: ['For something that did not happen, the if-clause takes the pluperfect subjunctive (<em>hubiera</em> + participle) and the result the conditional perfect (<em>habría</em> + participle). You met this pair in unit 4 lesson 2; here it gets its name.'],
          examples: [
            ['Si <strong>hubiera sabido</strong> que venías, <strong>habría preparado</strong> algo.', 'If I had known you were coming, I would have prepared something.'],
            ['Si <strong>hubiéramos salido</strong> antes, <strong>habríamos llegado</strong> a tiempo.', 'If we had left earlier, we would have arrived on time.'],
            ['Si <strong>me lo hubieras dicho</strong>, <strong>te habría ayudado</strong>.', 'If you had told me, I would have helped you.'],
            ['Si <strong>no hubiera llovido</strong>, <strong>habríamos ido</strong> a la playa.', 'If it had not rained, we would have gone to the beach.']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['Si quieres, te lo explico otra vez.', 'If you want, I will explain it again.'],
            ['Si yo fuera tú, hablaría con ella hoy mismo.', 'If I were you, I would talk to her today.'],
            ['Si hubiera estudiado más, ahora tendría otro trabajo.', 'If I had studied more, I would have a different job now.'],
            ['No sé qué haría sin ti.', 'I do not know what I would do without you.'],
            ['Si no te importa, abro la ventana.', 'If you do not mind, I will open the window.']
          ]
        }
      ],
      vocab: [
        { es: 'si', en: 'if' },
        { es: 'a tiempo', en: 'on time' },
        { es: 'la playa', en: 'the beach' },
        { es: 'preparar', en: 'to prepare' },
        { es: 'importar', en: 'to matter' },
        { es: 'hoy mismo', en: 'today, this very day' },
        { es: 'sin', en: 'without' },
        { es: 'la respuesta', en: 'the answer' },
        { es: 'joven', en: 'young' },
        { es: 'quedarse', en: 'to stay' }
      ],
      ex: [
        { q: 'Complete: Si ___ (tener, yo) tiempo, iré.', opts: ['tengo', 'tenga', 'tuviera', 'tendría'], a: 0, e: 'A real condition: present.' },
        { q: 'Complete: Si ___ (tener, yo) tiempo, iría.', opts: ['tuviera', 'tengo', 'tenga', 'tendría'], a: 0, e: 'An imagined condition: imperfect subjunctive.' },
        { q: 'Complete: Si hubiera tenido tiempo, ___ (ir, yo).', opts: ['habría ido', 'habré ido', 'he ido', 'había ido'], a: 0, e: 'Conditional perfect.' },
        { q: 'Complete: Si ___ (llover), no vamos.', opts: ['llueve', 'llueva', 'lloviera', 'llovería'], a: 0, e: 'Real condition: present.' },
        { q: 'Complete: Si ___ (ser, yo) tú, hablaría con ella.', opts: ['fuera', 'soy', 'sea', 'sería'], a: 0, e: 'Fuera, the imperfect subjunctive.' },
        { q: 'Which is wrong?', opts: ['Si tendría tiempo, iría.', 'Si tuviera tiempo, iría.', 'Si tengo tiempo, iré.', 'Si hubiera tenido tiempo, habría ido.'], a: 0, e: 'Si never takes the conditional.' },
        { q: 'Complete: Si ___ (saber, yo) la respuesta, te la diría.', opts: ['supiera', 'sé', 'sepa', 'sabría'], a: 0, e: 'Supiera.' },
        { q: 'Complete: Si ___ (poder, yo), me quedaría.', opts: ['pudiera', 'puedo', 'pueda', 'podría'], a: 0, e: 'Pudiera.' },
        { q: 'Complete: Si me lo ___ (decir, tú), te habría ayudado.', opts: ['hubieras dicho', 'habrías dicho', 'dijiste', 'dijeras'], a: 0, e: 'Pluperfect subjunctive: hubieras dicho.' },
        { q: 'Complete: Si ___ (llegar, tú) antes de las ocho, cenamos juntos.', opts: ['llegas', 'llegues', 'llegaras', 'llegarías'], a: 0, e: 'Real condition: llegas.' },
        { q: 'Which pair matches?', opts: ['si + imperfect subjunctive / conditional', 'si + conditional / imperfect subjunctive', 'si + future / conditional', 'si + present / imperfect subjunctive'], a: 0, e: 'Imagined: imperfect subjunctive, then conditional.' },
        { q: 'Complete: Si no ___ (llover), habríamos ido a la playa.', opts: ['hubiera llovido', 'había llovido', 'lloviera', 'llovía'], a: 0, e: 'Hubiera llovido.' },
        { q: 'Complete: Si ___ (querer, tú), te lo explico otra vez.', opts: ['quieres', 'quieras', 'quisieras', 'querrías'], a: 0, e: 'Quieres.' },
        { q: 'Complete: No sé qué ___ (hacer, yo) sin ti.', opts: ['haría', 'haré', 'haga', 'hiciera'], a: 0, e: 'Haría.' },
        { q: 'Complete: Si ___ (salir, nosotros) antes, habríamos llegado a tiempo.', opts: ['hubiéramos salido', 'habríamos salido', 'salimos', 'saliéramos'], a: 0, e: 'Hubiéramos salido.' },
        { q: 'Complete: Si no te ___ (importar), abro la ventana.', opts: ['importa', 'importe', 'importara', 'importaría'], a: 0, e: 'Importa.' },
        { q: 'What is the if-clause of an impossible past condition?', opts: ['pluperfect subjunctive', 'conditional perfect', 'imperfect', 'present perfect'], a: 0, e: 'Hubiera + participle.' },
        { q: 'Complete: Si ___ (estudiar, yo) más, ahora tendría otro trabajo.', opts: ['hubiera estudiado', 'habría estudiado', 'estudié', 'estudiara'], a: 0, e: 'Hubiera estudiado.' },
        { q: 'Complete: Si ___ (hacer) frío, ponte el abrigo.', opts: ['hace', 'haga', 'hiciera', 'haría'], a: 0, e: 'A real condition with a command: hace.' },
        { q: 'Which sentence is the imagined present?', opts: ['Si tuviera dinero, viajaría.', 'Si tengo dinero, viajaré.', 'Si hubiera tenido dinero, habría viajado.', 'Si tendría dinero, viajaría.'], a: 0, e: 'Imperfect subjunctive plus conditional.' }
      ]
    },
    /* ---------------------------------------------------------------- b1-16 */
    {
      slug: 'b1-16',
      title: 'What is probably happening',
      es: 'La conjetura y la deducción',
      mins: 22,
      can: [
        'Deduce with deber de, tener que and the future',
        'Use será que and estará to explain what you cannot see',
        'Say what was probably true in the past',
        'Keep probability apart from obligation'
      ],
      video: { id: 'mj4asd0OVYY', title: 'How to Say "It\'s Two O\'Clock" in Spanish | Tell Time in All Tenses', channel: "It's time 4 Spanish", len: '10 min' },
      sections: [
        {
          h: 'Three ways to say it must be',
          p: [
            'Spanish has several tools for deduction, and they are not interchangeable. <em>Deber de</em> is probability; <em>tener que</em> is obligation; the future is a guess with less confidence.',
            'The de in <em>deber de</em> is what makes it a deduction rather than a duty. <em>Debe estudiar</em> is he has to study; <em>debe de estudiar</em> is he must be studying.'
          ],
          table: {
            head: ['Form', 'Meaning', 'Example'],
            rows: [
              ['deber de + infinitive', 'probability', '<strong>Debe de estar</strong> en casa.'],
              ['tener que + infinitive', 'obligation', '<strong>Tiene que estar</strong> en casa a las diez.'],
              ['the future', 'a guess', '<strong>Estará</strong> en casa.'],
              ['the conditional', 'a guess about the past or a softer guess', '<strong>Estaría</strong> cansado.'],
              ['the future perfect', 'a guess about something already done', '<strong>Habrá llegado</strong> ya.']
            ]
          }
        },
        {
          h: 'Explaining what you cannot see',
          p: ['<em>Será que…</em> introduces an explanation you are offering, and it is one of the most common phrases in spoken Spanish.'],
          examples: [
            ['<strong>Será que</strong> no ha visto el mensaje.', 'He probably has not seen the message.'],
            ['<strong>Será que</strong> no le interesa.', 'It must be that he is not interested.'],
            ['No contesta al teléfono; <strong>estará</strong> durmiendo.', 'He is not answering the phone; he must be asleep.'],
            ['<strong>Estarán</strong> de viaje, por eso no han escrito.', 'They must be travelling, that is why they have not written.'],
            ['<strong>Habrá salido</strong> antes de que llegáramos.', 'He must have left before we arrived.']
          ]
        },
        {
          h: 'Deducing about the past',
          p: ['For a deduction about the past, Spanish uses the future perfect or the conditional perfect, and both are extremely common in speech.'],
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['<strong>Habrá perdido</strong> el tren.', 'He must have missed the train.'],
              ['<strong>Habrán salido</strong> ya.', 'They must have left already.'],
              ['<strong>Habría olvidado</strong> la cita.', 'He must have forgotten the appointment.'],
              ['<strong>Se habrá ido</strong> sin decir nada.', 'He must have left without saying anything.']
            ]
          },
          note: { kind: 'tip', title: 'Same forms, different job', body: 'Habrá salido can mean he will have left by then, or he has probably left already. Only context separates them, and Spanish speakers use both constantly.' }
        },
        {
          h: 'In use',
          examples: [
            ['¿Dónde está Ana? — Estará en el gimnasio, siempre va a esta hora.', 'Where is Ana? — She is probably at the gym, she always goes at this time.'],
            ['No han llamado; habrán tenido un problema con el coche.', 'They have not called; they must have had a problem with the car.'],
            ['Debe de ser difícil vivir allí en invierno.', 'It must be hard to live there in winter.'],
            ['Será que no le gusta el pescado.', 'It must be that he does not like fish.'],
            ['Tiene que estar aquí a las ocho, se lo dije yo.', 'He has to be here at eight, I told him myself.'],
            ['Habrá unas doscientas personas en la sala.', 'There are probably about two hundred people in the room.']
          ]
        }
      ],
      vocab: [
        { es: 'la conjetura', en: 'the guess, the conjecture' },
        { es: 'deducir', en: 'to deduce' },
        { es: 'el gimnasio', en: 'the gym' },
        { es: 'el pescado', en: 'the fish (as food)' },
        { es: 'la cita', en: 'the appointment, the date' },
        { es: 'perder', en: 'to miss, to lose' },
        { es: 'el invierno', en: 'the winter' },
        { es: 'la sala', en: 'the room, the hall' },
        { es: 'interesar', en: 'to interest' },
        { es: 'por eso', en: 'that is why' }
      ],
      ex: [
        { q: 'What does <em>debe de estar en casa</em> mean?', opts: ['He must be at home.', 'He has to be at home.', 'He was at home.', 'He should go home.'], a: 0, e: 'Deber de is probability.' },
        { q: 'What does <em>tiene que estar en casa</em> mean?', opts: ['He has to be at home.', 'He must be at home.', 'He is probably at home.', 'He was at home.'], a: 0, e: 'Tener que is obligation.' },
        { q: 'Complete: No contesta; ___ (estar) durmiendo.', opts: ['estará', 'está', 'estuvo', 'estaría'], a: 0, e: 'A guess: estará.' },
        { q: 'Complete: ___ que no ha visto el mensaje. (ser)', opts: ['Será', 'Es', 'Era', 'Sería'], a: 0, e: 'Será que, an offered explanation.' },
        { q: 'Complete: ___ perdido el tren. (él, haber)', opts: ['Habrá', 'Habría', 'Ha', 'Había'], a: 0, e: 'Habrá perdido: he must have missed it.' },
        { q: 'Which sentence is a deduction?', opts: ['Debe de ser difícil.', 'Debe estudiar más.', 'Tiene que estudiar más.', 'Hay que estudiar.'], a: 0, e: 'Deber de is the deduction.' },
        { q: 'Complete: No han llamado; ___ tenido un problema. (ellos, haber)', opts: ['habrán', 'habrían', 'han', 'habían'], a: 0, e: 'Habrán tenido.' },
        { q: 'Complete: ¿Dónde está Ana? ___ en el gimnasio. (estar)', opts: ['Estará', 'Está', 'Estaba', 'Estaría'], a: 0, e: 'Estará.' },
        { q: 'Complete: ___ unas doscientas personas. (haber)', opts: ['Habrá', 'Hay', 'Había', 'Habría'], a: 0, e: 'Habrá, a guess about a number.' },
        { q: 'What does <em>será que</em> introduce?', opts: ['an explanation you are offering', 'an obligation', 'a past event', 'a command'], a: 0, e: 'An explanation: it must be that.' },
        { q: 'Complete: ___ olvidado la cita. (él, haber)', opts: ['Habrá', 'Habría', 'Ha', 'Había'], a: 0, e: 'Habrá olvidado.' },
        { q: 'Which is a guess about the past?', opts: ['Habrá salido ya.', 'Saldrá mañana.', 'Sale a las ocho.', 'Salió ayer.'], a: 0, e: 'Habrá salido: he must have left.' },
        { q: 'Complete: ___ de ser difícil vivir allí. (deber)', opts: ['Debe', 'Tiene', 'Hay', 'Será'], a: 0, e: 'Debe de ser.' },
        { q: 'Complete: Se ___ ido sin decir nada. (haber)', opts: ['habrá', 'habría', 'ha', 'había'], a: 0, e: 'Se habrá ido.' },
        { q: 'What is the difference between debe de and tiene que?', opts: ['probability against obligation', 'formal against informal', 'past against present', 'nothing'], a: 0, e: 'Probability against obligation.' },
        { q: 'Complete: ___ de viaje, por eso no escriben. (estar)', opts: ['Estarán', 'Están', 'Estaban', 'Estarían'], a: 0, e: 'Estarán de viaje.' },
        { q: 'Complete: ___ que no le gusta el pescado. (ser)', opts: ['Será', 'Es', 'Era', 'Sea'], a: 0, e: 'Será que.' },
        { q: 'Which tense does Spanish use for a guess about now?', opts: ['the future', 'the preterite', 'the imperfect', 'the present perfect'], a: 0, e: 'The future: estará, serán.' },
        { q: 'Complete: ___ salido antes de que llegáramos. (él, haber)', opts: ['Habrá', 'Habría', 'Ha', 'Había'], a: 0, e: 'Habrá salido.' },
        { q: 'Which is NOT a way to deduce?', opts: ['hay que + infinitive', 'deber de + infinitive', 'the future', 'será que'], a: 0, e: 'Hay que states a general obligation, not a deduction.' }
      ]
    }
  ]
};
