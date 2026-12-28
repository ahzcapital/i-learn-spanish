export default {
  n: 4,
  name: 'Instructions and advice',
  es: 'El imperativo',
  color: 'gold',
  tint: 'rgba(240,169,59,.16)',
  blurb: 'Telling someone what to do, and telling them not to. Recipes, directions, advice, signs, and the polite form you use with strangers. Three lessons on the imperative and a review.',
  lessons: [
    /* ---------------------------------------------------------------- a2-12 */
    {
      slug: 'a2-12',
      title: 'Do this: commands with tú and vosotros',
      es: 'El imperativo afirmativo',
      mins: 22,
      can: [
        'Form the affirmative tú command of any verb',
        'Know the eight irregulars: di, haz, pon, sal, sé, ten, ven, ve',
        'Form the vosotros command',
        'Give directions, a recipe and advice politely'
      ],
      video: { id: 'C2UnO5khpi4', title: 'How to Make Commands in Spanish', channel: 'The Language Tutor - Spanish', len: '17 min' },
      sections: [
        {
          h: 'The tú command is the verb without the ending you expect',
          p: ['For regular verbs the affirmative tú command is the third person of the present: it drops the -s. That is the whole rule, and it is why commands look like he does rather than you do.'],
          table: {
            head: ['Verb', 'Present (tú)', 'Command'],
            rows: [
              ['hablar', 'hablas', 'habla'],
              ['comer', 'comes', 'come'],
              ['vivir', 'vives', 'vive'],
              ['abrir', 'abres', 'abre'],
              ['escribir', 'escribes', 'escribe'],
              ['cerrar', 'cierras', 'cierra']
            ]
          }
        },
        {
          h: 'The eight you have to learn',
          p: ['Eight verbs break the pattern. They are all common, so they are worth the memorising.'],
          table: {
            head: ['Verb', 'Command', 'Example'],
            rows: [
              ['decir', 'di', 'Di la verdad.'],
              ['hacer', 'haz', 'Haz la cama.'],
              ['poner', 'pon', 'Pon la mesa.'],
              ['salir', 'sal', 'Sal por la puerta de atrás.'],
              ['ser', 'sé', 'Sé puntual.'],
              ['tener', 'ten', 'Ten cuidado.'],
              ['venir', 'ven', 'Ven aquí.'],
              ['ir', 've', 'Ve al centro.']
            ]
          },
          note: { kind: 'warn', title: 'sé and ve carry an accent or not', body: '<em>Sé</em> with an accent is the command of ser, and also the present of saber: sé puntual, no sé. <em>Ve</em> is the command of ir, and also the present of ver: ve al centro, veo. Context sorts it out, and the accent marks the difference on paper.' }
        },
        {
          h: 'vosotros: the infinitive minus the r',
          p: ['For more than one person you are on familiar terms with, take the infinitive and drop the r. No irregulars at all.'],
          table: {
            head: ['Verb', 'vosotros command'],
            rows: [
              ['hablar', 'hablad'],
              ['comer', 'comed'],
              ['vivir', 'vivid'],
              ['hacer', 'haced'],
              ['ir', 'id'],
              ['venir', 'venid']
            ]
          },
          note: { kind: 'tip', title: 'Where you will hear it', body: 'Vosotros commands belong to Spain. In Latin America the same instruction goes to ustedes, which takes the usted plural form: <em>hablen</em>, <em>coman</em>, <em>vengan</em>. Lesson 2 of this unit covers those.' }
        },
        {
          h: 'What commands are actually for',
          examples: [
            ['Gira a la derecha y sigue todo recto.', 'Turn right and carry on straight.'],
            ['Corta la cebolla y añade el aceite.', 'Chop the onion and add the oil.'],
            ['Llámame cuando llegues.', 'Call me when you arrive.'],
            ['Ten cuidado, el suelo está mojado.', 'Be careful, the floor is wet.'],
            ['Pasa, siéntate, ponte cómodo.', 'Come in, sit down, make yourself comfortable.'],
            ['Perdona, ¿puedes repetir?', 'Sorry, can you repeat?']
          ]
        },
        {
          h: 'Softening it',
          p: ['A bare command can sound abrupt. Spanish softens it in three ways, and all three are ordinary rather than formal.'],
          table: {
            head: ['Softener', 'Example', 'Effect'],
            rows: [
              ['por favor', 'Pon la mesa, por favor.', 'the minimum'],
              ['¿puedes…?', '¿Puedes poner la mesa?', 'a question instead of an order'],
              ['a command + gracias', 'Pásame el pan, gracias.', 'what people actually say at a table']
            ]
          }
        }
      ],
      vocab: [
        { es: 'habla', en: 'speak (command)' },
        { es: 'come', en: 'eat (command)' },
        { es: 'vive', en: 'live (command)' },
        { es: 'di', en: 'say, tell (command)' },
        { es: 'haz', en: 'do, make (command)' },
        { es: 'pon', en: 'put (command)' },
        { es: 'sal', en: 'leave, go out (command)' },
        { es: 'sé', en: 'be (command)' },
        { es: 'ten', en: 'have (command)' },
        { es: 'ven', en: 'come (command)' },
        { es: 've', en: 'go (command)' },
        { es: 'la cebolla', en: 'the onion' },
        { es: 'el aceite', en: 'the oil' },
        { es: 'cortar', en: 'to chop, to cut' },
        { es: 'añadir', en: 'to add' },
        { es: 'el suelo', en: 'the floor' },
        { es: 'mojado, mojada', en: 'wet' },
        { es: 'ten cuidado', en: 'be careful' },
        { es: 'pasar', en: 'to come in, to pass' },
        { es: 'puntual', en: 'punctual' }
      ],
      ex: [
        { q: 'What is the tú command of <em>hablar</em>?', opts: ['habla', 'hablas', 'hable', 'hablad'], a: 0 },
        { q: 'What is the tú command of <em>comer</em>?', opts: ['come', 'comes', 'coma', 'comed'], a: 0 },
        { q: 'What is the tú command of <em>hacer</em>?', opts: ['haz', 'hace', 'haces', 'haga'], a: 0 },
        { q: 'What is the tú command of <em>ir</em>?', opts: ['ve', 'va', 'vas', 'vaya'], a: 0 },
        { q: 'What is the tú command of <em>ser</em>?', opts: ['sé', 'es', 'eres', 'sea'], a: 0 },
        { q: 'What is the tú command of <em>tener</em>?', opts: ['ten', 'tiene', 'tienes', 'tenga'], a: 0 },
        { q: 'What is the vosotros command of <em>hablar</em>?', opts: ['hablad', 'habla', 'habláis', 'hablen'], a: 0 },
        { q: 'What is the vosotros command of <em>venir</em>?', opts: ['venid', 'ven', 'venís', 'vengan'], a: 0 },
        { q: 'Complete: ___ la mesa, por favor. (poner)', opts: ['Pon', 'Pone', 'Pones', 'Ponga'], a: 0 },
        { q: 'Complete: ___ cuidado, el suelo está mojado. (tener)', opts: ['Ten', 'Tiene', 'Tienes', 'Tenga'], a: 0 },
        { q: 'Complete: ___ a la derecha y sigue. (girar)', opts: ['Gira', 'Giras', 'Gire', 'Giren'], a: 0 },
        { q: 'Type: <em>Tell me the truth</em>:', a: ['dime la verdad', 'di la verdad'] },
        { q: 'Type: <em>Come here</em>:', a: ['ven aquí', 'ven aqui'] },
        { q: 'Which is the vosotros command of <em>ir</em>?', opts: ['id', 've', 'vais', 'vayan'], a: 0 },
        { q: 'Complete: ___ la cebolla y añade el aceite. (cortar)', opts: ['Corta', 'Cortas', 'Corte', 'Cortad'], a: 0 },
        { q: 'Which softens a command most?', opts: ['¿Puedes poner la mesa?', 'Pon la mesa.', 'Pon la mesa, por favor.', '¡Pon la mesa!'], a: 0 },
        { q: 'Complete: ___ por la puerta de atrás. (salir)', opts: ['Sal', 'Sales', 'Sale', 'Salga'], a: 0 },
        { q: 'Type: <em>Be punctual</em>:', a: ['sé puntual', 'se puntual'] },
        { q: 'Complete: ___ cuando llegues. (llamar)', opts: ['Llama', 'Llamas', 'Llame', 'Llamad'], a: 0 },
        { q: 'Which verb has the command <em>di</em>?', opts: ['decir', 'dar', 'dormir', 'durar'], a: 0 }
      ],
      speak: 'Give someone directions to the nearest station out loud, in five commands, with at least one irregular. Then give a three-step recipe out loud. Then say the same five commands as questions instead, using ¿puedes…?, and hear how much softer they are.'
    },

    /* ---------------------------------------------------------------- a2-13 */
    {
      slug: 'a2-13',
      title: 'Do not do that: negatives and the polite command',
      es: 'El imperativo negativo y usted',
      mins: 24,
      can: [
        'Form the negative tú command',
        'Form the usted and ustedes commands, affirmative and negative',
        'Read the commands on signs and in shops',
        'Use the polite command with a stranger without sounding stiff'
      ],
      video: { id: 'q2SSapMMkwM', title: 'How To Give Commands In Spanish - Affirmative & Negative', channel: 'Everyday Español', len: '11 min' },
      sections: [
        {
          h: 'Negative commands change vowel',
          p: ['The negative tú command is not the affirmative with a no in front. It changes its vowel: -ar verbs take -e, and -er and -ir verbs take -a. It is the form you will meet again as the subjunctive at B1, and at A2 you only need it for commands.'],
          table: {
            head: ['Verb', 'Affirmative', 'Negative'],
            rows: [
              ['hablar', 'habla', 'no hables'],
              ['comer', 'come', 'no comas'],
              ['vivir', 'vive', 'no vivas'],
              ['cerrar', 'cierra', 'no cierres'],
              ['volver', 'vuelve', 'no vuelvas'],
              ['pedir', 'pide', 'no pidas']
            ]
          },
          note: { kind: 'warn', title: 'no hablas is not a command', body: '<em>No hablas</em> means you do not speak: a statement. The command is <em>no hables</em>. This is the single most common mistake with negatives at A2.' }
        },
        {
          h: 'The eight irregulars go back to their stems',
          table: {
            head: ['Verb', 'Affirmative', 'Negative'],
            rows: [
              ['decir', 'di', 'no digas'],
              ['hacer', 'haz', 'no hagas'],
              ['poner', 'pon', 'no pongas'],
              ['salir', 'sal', 'no salgas'],
              ['ser', 'sé', 'no seas'],
              ['tener', 'ten', 'no tengas'],
              ['venir', 'ven', 'no vengas'],
              ['ir', 've', 'no vayas']
            ]
          }
        },
        {
          h: 'usted and ustedes: the polite command',
          p: ['With a stranger, a customer, a patient or an older person, the command takes the same vowel swap as the negative, and it is the same for affirmative and negative.'],
          table: {
            head: ['', 'usted', 'ustedes'],
            rows: [
              ['hablar', 'hable / no hable', 'hablen / no hablen'],
              ['comer', 'coma / no coma', 'coman / no coman'],
              ['venir', 'venga / no venga', 'vengan / no vengan'],
              ['pasar', 'pase / no pase', 'pasen / no pasen'],
              ['esperar', 'espere / no espere', 'esperen / no esperen']
            ]
          },
          note: { kind: 'tip', title: 'The three you hear all day', body: '<em>Pase</em>, come in. <em>Espere un momento</em>, wait a moment. <em>Venga</em>, come with me, or come on. All three are usted commands, and all three are polite without being cold.' }
        },
        {
          h: 'On signs, in shops, in hospitals',
          examples: [
            ['No fume. / No fumar.', 'Do not smoke.'],
            ['No toque los cuadros.', 'Do not touch the paintings.'],
            ['Empuje / Tire.', 'Push / Pull.'],
            ['Espere aquí, por favor.', 'Wait here, please.'],
            ['No se preocupe.', 'Do not worry.'],
            ['Tome una pastilla cada ocho horas.', 'Take one tablet every eight hours.']
          ]
        },
        {
          h: 'Choosing between tú and usted',
          table: {
            head: ['Situation', 'Which'],
            rows: [
              ['A friend, a colleague of your age, a child', 'tú: habla, no hables'],
              ['A stranger in the street', 'usted: hable, no hable'],
              ['A shop assistant to a customer', 'usted'],
              ['A doctor to a patient', 'usted, or tú if they are young and it is a clinic'],
              ['A teacher to a class of adults', 'ustedes in Latin America, vosotros in Spain']
            ]
          }
        }
      ],
      vocab: [
        { es: 'no hables', en: 'do not speak' },
        { es: 'no comas', en: 'do not eat' },
        { es: 'no vayas', en: 'do not go' },
        { es: 'no digas', en: 'do not say' },
        { es: 'no hagas', en: 'do not do' },
        { es: 'no seas', en: 'do not be' },
        { es: 'hable', en: 'speak (usted)' },
        { es: 'pase', en: 'come in (usted)' },
        { es: 'espere', en: 'wait (usted)' },
        { es: 'venga', en: 'come (usted)' },
        { es: 'no se preocupe', en: 'do not worry (usted)' },
        { es: 'fumar', en: 'to smoke' },
        { es: 'tocar', en: 'to touch' },
        { es: 'empujar', en: 'to push' },
        { es: 'tirar', en: 'to pull' },
        { es: 'el cuadro', en: 'the painting' },
        { es: 'la pastilla', en: 'the tablet' },
        { es: 'cada', en: 'every, each' },
        { es: 'la hora', en: 'the hour' },
        { es: 'preocuparse', en: 'to worry' }
      ],
      ex: [
        { q: 'What is the negative tú command of <em>hablar</em>?', opts: ['no hables', 'no hablas', 'no habla', 'no hable'], a: 0 },
        { q: 'What is the negative tú command of <em>comer</em>?', opts: ['no comas', 'no comes', 'no come', 'no coma'], a: 0 },
        { q: 'What is the negative tú command of <em>ir</em>?', opts: ['no vayas', 'no vas', 'no ve', 'no va'], a: 0 },
        { q: 'What is the negative tú command of <em>hacer</em>?', opts: ['no hagas', 'no haces', 'no haz', 'no haga'], a: 0 },
        { q: 'What is the usted command of <em>pasar</em>?', opts: ['pase', 'pasa', 'pasas', 'pasen'], a: 0 },
        { q: 'What is the usted command of <em>esperar</em>?', opts: ['espere', 'espera', 'esperas', 'esperen'], a: 0 },
        { q: 'What is the ustedes command of <em>venir</em>?', opts: ['vengan', 'vienen', 'ven', 'venga'], a: 0 },
        { q: 'Which is a command?', opts: ['no hables', 'no hablas', 'no hablaste', 'no hablarás'], a: 0 },
        { q: 'Complete: ___ un momento, por favor. (esperar, usted)', opts: ['Espere', 'Espera', 'Esperas', 'Esperen'], a: 0 },
        { q: 'Complete: No ___ los cuadros. (tocar)', opts: ['toque', 'toca', 'tocas', 'tocan'], a: 0, e: 'A sign addresses usted: no toque.' },
        { q: 'What does <em>empuje</em> mean on a door?', opts: ['push', 'pull', 'close', 'knock'], a: 0 },
        { q: 'Type: <em>Do not worry</em> (usted):', a: ['no se preocupe'] },
        { q: 'Complete: No ___ tarde. (venir, tú)', opts: ['vengas', 'vienes', 'ven', 'viene'], a: 0 },
        { q: 'Which is the negative vosotros command of <em>hablar</em>?', opts: ['no habléis', 'no hablad', 'no habláis', 'no hablan'], a: 0 },
        { q: 'Complete: ___ una pastilla cada ocho horas. (tomar, usted)', opts: ['Tome', 'Toma', 'Tomas', 'Tomen'], a: 0 },
        { q: 'Which is wrong?', opts: ['No hablas en clase.', 'No hables en clase.', 'No comas eso.', 'No vayas allí.'], a: 0 },
        { q: 'Type: <em>Do not go</em> (tú):', a: ['no vayas'] },
        { q: 'Complete: ___ aquí, por favor. (esperar, ustedes)', opts: ['Esperen', 'Esperan', 'Esperen? no', 'Espera'], a: 0 },
        { q: 'Which do you use with a stranger in the street?', opts: ['usted', 'tú', 'vosotros', 'vos'], a: 0 },
        { q: 'Complete: No ___ así. (ser, tú)', opts: ['seas', 'eres', 'sé', 'sea'], a: 0 }
      ],
      speak: 'Say five things you would tell a guest in your home, out loud, using tú commands: come in, sit down, do not worry, help yourself, do not take your shoes off. Then say the same five to an older stranger with usted, and hear how the whole register changes.'
    },

    /* ---------------------------------------------------------------- a2-14 */
    {
      slug: 'a2-14',
      title: 'Pronouns on commands: cómpralo, no lo compres',
      es: 'Pronombres con el imperativo',
      mins: 22,
      can: [
        'Attach a pronoun to an affirmative command',
        'Put the pronoun before a negative command',
        'Add the written accent that attaching a pronoun forces',
        'Use two pronouns together: dámelo, cómprasela'
      ],
      video: { id: 'cMCSpgfc9Bk', title: 'Spanish Word Order - Direct, Indirect and Reflexive Pronouns', channel: 'Spanish With Qroo Paul', len: '12 min' },
      sections: [
        {
          h: 'Affirmative: stuck on the end',
          p: ['With an affirmative command the pronoun is written onto the end of the verb. With a negative command it goes in front, exactly as in a normal sentence. The two rules are opposite, and that is the thing to remember.'],
          table: {
            head: ['Affirmative', 'Negative'],
            rows: [
              ['Cómpralo.', 'No lo compres.'],
              ['Hazlo.', 'No lo hagas.'],
              ['Dímelo.', 'No me lo digas.'],
              ['Levántate.', 'No te levantes.'],
              ['Siéntese.', 'No se siente.']
            ]
          }
        },
        {
          h: 'The accent is not optional',
          p: ['Attaching a pronoun adds a syllable, and the stress stays where it was. That usually means a written accent appears, and leaving it out is a spelling mistake rather than a style choice.'],
          table: {
            head: ['Command', 'With pronoun', 'What happened'],
            rows: [
              ['compra', 'cómpralo', 'stress stays on com-, so it is marked'],
              ['di', 'dímelo', 'dí keeps its accent'],
              ['haz', 'hazlo', 'no accent: the stress already falls correctly'],
              ['pon', 'ponlo', 'no accent'],
              ['levanta', 'levántate', 'stress stays on van-'],
              ['sienta', 'siéntese', 'stress stays on sien-']
            ]
          },
          note: { kind: 'warn', title: 'hazlo and ponlo take none', body: 'Two-syllable commands ending in a consonant do not need an accent when a pronoun is added: <em>hazlo</em>, <em>ponlo</em>, <em>tenlo</em>. Three-syllable ones usually do: <em>cómpralo</em>, <em>dímelo</em>, <em>léelo</em>.' }
        },
        {
          h: 'Two pronouns at once',
          p: ['The indirect pronoun comes first, and the two are written together: me lo, te la, se lo.'],
          examples: [
            ['Dámelo.', 'Give it to me.'],
            ['Cómprasela.', 'Buy it for her.'],
            ['Explícamelo otra vez.', 'Explain it to me again.'],
            ['No me lo digas.', 'Do not tell me.'],
            ['Póntelo.', 'Put it on.'],
            ['No se lo digas a nadie.', 'Do not tell anyone.']
          ]
        },
        {
          h: 'Where you hear them',
          examples: [
            ['Pásame la sal, por favor.', 'Pass me the salt, please.'],
            ['Déjame en la esquina.', 'Drop me at the corner.'],
            ['Sígueme, está cerca.', 'Follow me, it is near.'],
            ['No te preocupes.', 'Do not worry.'],
            ['Póngase cómodo.', 'Make yourself comfortable.'],
            ['Llámame mañana.', 'Call me tomorrow.']
          ]
        },
        {
          h: 'Three that go wrong',
          table: {
            head: ['Wrong', 'Right', 'Why'],
            rows: [
              ['No cómpralo', 'No lo compres', 'Negative commands put the pronoun in front'],
              ['Cómpralo → compralo', 'cómpralo', 'The accent is required'],
              ['Lo dame', 'Dámelo', 'Affirmative commands attach the pronoun']
            ]
          }
        }
      ],
      vocab: [
        { es: 'cómpralo', en: 'buy it' },
        { es: 'no lo compres', en: 'do not buy it' },
        { es: 'dímelo', en: 'tell me (it)' },
        { es: 'dámelo', en: 'give it to me' },
        { es: 'hazlo', en: 'do it' },
        { es: 'ponlo', en: 'put it' },
        { es: 'levántate', en: 'get up' },
        { es: 'siéntese', en: 'sit down (usted)' },
        { es: 'pásame', en: 'pass me' },
        { es: 'déjame', en: 'leave me, drop me' },
        { es: 'sígueme', en: 'follow me' },
        { es: 'llámame', en: 'call me' },
        { es: 'póntelo', en: 'put it on' },
        { es: 'explícamelo', en: 'explain it to me' },
        { es: 'la sal', en: 'the salt' },
        { es: 'la esquina', en: 'the corner' },
        { es: 'cómodo, cómoda', en: 'comfortable' },
        { es: 'otra vez', en: 'again' },
        { es: 'nadie', en: 'nobody' },
        { es: 'preocuparse', en: 'to worry' }
      ],
      ex: [
        { q: 'Where does the pronoun go with an affirmative command?', opts: ['attached to the end', 'before the verb', 'either way', 'after the subject'], a: 0 },
        { q: 'Where does the pronoun go with a negative command?', opts: ['before the verb', 'attached to the end', 'either way', 'at the end of the sentence'], a: 0 },
        { q: 'Which is correct?', opts: ['Cómpralo.', 'Compralo.', 'Lo compra.', 'Cómpralo? no'], a: 0 },
        { q: 'Which is correct?', opts: ['No lo compres.', 'No cómpralo.', 'No compreslo.', 'Lo no compres.'], a: 0 },
        { q: 'Which is correct?', opts: ['Dámelo.', 'Dame lo.', 'Me lo da.', 'Dámelo? no'], a: 0 },
        { q: 'Which command needs no accent when the pronoun is added?', opts: ['haz → hazlo', 'compra → cómpralo', 'di → dímelo', 'levanta → levántate'], a: 0 },
        { q: 'Complete: ___ la sal, por favor. (pasar + me)', opts: ['Pásame', 'Pasame', 'Me pasa', 'Pasa me'], a: 0 },
        { q: 'Complete: No ___ digas a nadie. (se lo)', opts: ['se lo', 'lo se', 'selo', 'se'], a: 0, e: 'Two pronouns: se lo, in that order, before a negative command.' },
        { q: 'Which means <em>tell me</em>?', opts: ['dímelo', 'dime lo', 'me dices', 'dilo me'], a: 0 },
        { q: 'Complete: ___ cómodo. (ponerse, usted)', opts: ['Póngase', 'Pongase', 'Se ponga', 'Pone se'], a: 0 },
        { q: 'Type: <em>Call me tomorrow</em>:', a: ['llámame mañana', 'llamame manana'] },
        { q: 'Which is correct for <em>do not worry</em> (tú)?', opts: ['No te preocupes.', 'No preocúpate.', 'No te preocupas.', 'Preocúpate no.'], a: 0 },
        { q: 'Complete: ___ otra vez. (explicar + me + lo)', opts: ['Explícamelo', 'Explicamelo', 'Me lo explica', 'Explica me lo'], a: 0 },
        { q: 'Which is wrong?', opts: ['No cómpralo.', 'No lo compres.', 'Cómpralo.', 'No me lo digas.'], a: 0 },
        { q: 'Complete: ___ en la esquina. (dejar + me)', opts: ['Déjame', 'Dejame', 'Me deja', 'Deja me'], a: 0 },
        { q: 'Type: <em>Do not tell me</em>:', a: ['no me lo digas', 'no me digas'] },
        { q: 'Which pronoun comes first when there are two?', opts: ['the indirect one', 'the direct one', 'either', 'the reflexive only'], a: 0 },
        { q: 'Complete: ___ cómodo. (ponerse, tú)', opts: ['Ponte', 'Pónte', 'Te pon', 'Ponte? no'], a: 0 },
        { q: 'Type: <em>Do it</em>:', a: ['hazlo'] },
        { q: 'Which means <em>follow me</em>?', opts: ['sígueme', 'me sigue', 'sigue me', 'sígueme? no'], a: 0 }
      ],
      speak: 'Give someone five instructions for a recipe out loud, with the pronoun attached where it belongs: cut it, add it, put it in the oven, do not salt it, taste it. Then say the five again as negatives, and put the pronoun in its other place.'
    }
  ]
};
