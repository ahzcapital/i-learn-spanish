/* B2 unit 7: register, idiom and the way people actually talk. */
export default {
  n: 7,
  name: 'How people actually talk',
  es: 'El español real',
  color: 'green',
  lessons: [
    {
      slug: 'b2-25',
      n: '25',
      title: 'tú, usted, vosotros, ustedes: choosing your distance',
      es: 'El tratamiento',
      mins: 25,
      can: [
        'Choose between tú and usted in a real situation',
        'Understand vos and where it is used',
        'Move between vosotros and ustedes',
        'Switch register mid-conversation without offence'
      ],
      video: { id: '-S7TBbADHYA', title: "The Formal and Informal You in Spanish || ¿Tú, usted or vos?", channel: "Why Not Spanish?", len: '12 min' },
      sections: [
        {
          h: 'The three systems',
          table: {
            head: ['Region', 'Singular informal', 'Singular formal', 'Plural'],
            rows: [
              ['Most of Spain', 'tú', 'usted', 'vosotros (informal) / ustedes (formal)'],
              ['Andalusia, Canaries (in part)', 'tú', 'usted', 'ustedes for both'],
              ['Mexico, most of Central America', 'tú', 'usted', 'ustedes for both'],
              ['Argentina, Uruguay, Paraguay', 'vos', 'usted', 'ustedes for both'],
              ['Colombia (interior), Costa Rica', 'usted or vos', 'usted', 'ustedes']
            ]
          },
          p: [
            'In Spain <em>vosotros</em> is the everyday plural and <em>ustedes</em> is formal. In Latin America <em>ustedes</em> is the plural for everyone, formal or not, and using <em>vosotros</em> there sounds like a Spanish period drama.',
            '<em>Vos</em> has its own forms: <em>vos tenés, vos sos, vos podés</em>. It is not a mistake, it is a different system, and mixing <em>vos</em> with <em>tú</em> forms is what sounds wrong.'
          ]
        },
        {
          h: 'When the distance changes',
          p: [
            'Spanish speakers negotiate distance constantly. A shop, a doctor and a new colleague start in <em>usted</em>; a colleague of your own age may move to <em>tú</em> in one sentence, sometimes by asking <em>¿nos tuteamos?</em>.',
            'The safe rule for a learner: <em>usted</em> until the other person uses <em>tú</em> with you. Answering <em>usted</em> with <em>tú</em> is the mistake; the reverse is only cold, not rude.'
          ],
          examples: [
            ['**¿Nos tuteamos?**', 'Shall we use tú?'],
            ['**Puedes** llamarme Ana.', 'You can call me Ana.'],
            ['**Disculpe**, ¿**podría** ayudarme?', 'Excuse me, could you help me?'],
            ['**Oye**, ¿**tienes** un momento?', 'Hey, have you got a moment?']
          ]
        },
        {
          h: 'Usted with the third person',
          p: [
            '<em>Usted</em> takes third-person verbs, which is why it confuses learners: <em>usted tiene</em>, not <em>usted tienes</em>. The pronoun is often dropped, so the verb form is the only signal.',
            'In writing, <em>usted</em> is abbreviated <em>Ud.</em> and <em>ustedes</em> as <em>Uds.</em>, and in a formal letter it is capitalised when abbreviated only.'
          ],
          examples: [
            ['**¿Cómo está usted?**', 'How are you? (formal)'],
            ['**Siéntese, por favor.**', 'Please sit down. (formal)'],
            ['**¿Ustedes quieren** algo más?', 'Would you like anything else? (Latin America, any register)']
          ]
        },
        {
          h: 'Commands follow the same line',
          p: [
            'The imperative changes with the pronoun: <em>habla</em> for tú, <em>hable</em> for usted, <em>hablad</em> for vosotros, <em>hablen</em> for ustedes. Negative commands take the subjunctive in every case.',
            'This is where a wrong register is most visible: a <em>tú</em> imperative to a stranger lands as an order from a friend who is not one.'
          ],
          examples: [
            ['**Ven** aquí. / **Venga** aquí.', 'Come here. (informal / formal)'],
            ['**No vengas** tarde. / **No venga** tarde.', 'Do not be late.'],
            ['**Sentaos.** / **Siéntense.**', 'Sit down. (Spain informal / Latin America)']
          ]
        }
      ],
      vocab: [
        { es: 'el tratamiento', en: 'the form of address' },
        { es: 'tutear', en: 'to use tú with someone' },
        { es: 'el voseo', en: 'the use of vos' },
        { es: 'la confianza', en: 'trust, familiarity' },
        { es: 'disculpe', en: 'excuse me (formal)' },
        { es: 'el/la colega', en: 'colleague' },
        { es: 'a propósito', en: 'by the way' }
      ],
      ex: [
        { q: 'A stranger in Madrid, formal: which is right?', opts: ['¿Cómo está usted?', '¿Cómo estás?', '¿Cómo estáis?', '¿Cómo estás vos?'], a: 0, e: 'Usted takes the third person.' },
        { q: 'Which plural is everyday in Spain?', opts: ['vosotros', 'ustedes', 'vos', 'tú'], a: 0, e: 'Vosotros.' },
        { q: 'Which plural is everyday in Mexico?', opts: ['ustedes', 'vosotros', 'vos', 'tú'], a: 0, e: 'Ustedes for everyone.' },
        { q: 'Where is vos used?', opts: ['Argentina and Uruguay', 'Madrid', 'Mexico City', 'Havana'], a: 0, e: 'Río de la Plata.' },
        { q: 'Complete with vos: ___ de Buenos Aires. (ser, tú/vos)', opts: ['sos', 'eres', 'es', 'sois'], a: 0, e: 'Vos sos.' },
        { q: 'Complete with vos: ¿___ tiempo? (tener, vos)', opts: ['tenés', 'tienes', 'tiene', 'tenéis'], a: 0, e: 'Vos tenés.' },
        { q: 'Complete: ¿Nos ___ ? (tutear)', opts: ['tuteamos', 'tuteamos a', 'tuteamos con', 'tuteamos de'], a: 0, e: '¿Nos tuteamos?' },
        { q: 'Formal command: ___ , por favor. (sentarse, usted)', opts: ['Siéntese', 'Siéntate', 'Sentaos', 'Siéntense'], a: 0, e: 'Usted imperative.' },
        { q: 'Which is wrong?', opts: ['Usted tienes razón.', 'Usted tiene razón.', 'Tú tienes razón.', 'Vos tenés razón.'], a: 0, e: 'Usted takes tiene.' },
        { q: 'Spain, informal plural command: ___ aquí. (venir)', opts: ['Venid', 'Vengan', 'Ven', 'Venga'], a: 0, e: 'Venid.' },
        { q: 'A learner should answer with usted until...', opts: ['the other person uses tú', 'the first week passes', 'the other person smiles', 'always'], a: 0, e: 'Follow their lead.' },
        { q: 'What does <em>¿nos tuteamos?</em> ask?', opts: ['shall we use tú?', 'do you understand me?', 'shall we go?', 'are you a teacher?'], a: 0, e: 'Shall we drop the formal form?' },
        { q: 'Complete: Disculpe, ¿___ ayudarme? (poder, usted)', opts: ['podría', 'puedes', 'podrías', 'podéis'], a: 0, e: 'Formal conditional.' },
        { q: 'Which abbreviation means usted?', opts: ['Ud.', 'Uds.', 'Vd. solo en plural', 'U.'], a: 0, e: 'Ud.' },
        { q: 'Complete: Siéntense, por favor. This is used...', opts: ['in Latin America for any plural', 'only in Spain', 'only with children', 'only in writing'], a: 0, e: 'Ustedes covers all plurals there.' },
        { q: 'Negative command with usted: ___ tarde. (no venir)', opts: ['No venga', 'No vengas', 'No ven', 'No vengáis'], a: 0, e: 'Subjunctive.' },
        { q: 'Which is a register error?', opts: ['Tú to a stranger with no invitation', 'Usted to a stranger', 'Vos in Buenos Aires', 'Ustedes in Mexico'], a: 0, e: 'Wait for the invitation.' },
        { q: 'Complete: Oye, ¿___ un momento? (tener, tú)', opts: ['tienes', 'tiene', 'tenés', 'tenéis'], a: 0, e: 'Tú tienes.' },
        { q: 'What does <em>hay confianza</em> mean here?', opts: ['we are on familiar terms', 'there is trust in the bank', 'there is confidence in the plan', 'we are strangers'], a: 0, e: 'Familiar terms.' },
        { q: 'Which form does a formal letter use?', opts: ['usted', 'tú', 'vos', 'vosotros'], a: 0, e: 'Usted.' }
      ]
    },
    {
      slug: 'b2-26',
      n: '26',
      title: 'idioms that pay their way',
      es: 'Las expresiones idiomáticas',
      mins: 26,
      can: [
        'Use fifteen common idioms correctly',
        'Recognise an idiom instead of reading it literally',
        'Choose idioms that are safe across regions',
        'Avoid the ones that mean something else somewhere'
      ],
      video: { id: 'OB80APCsFgk', title: "IDIOMS IN SPANISH: Essential Phrases and Expressions to Speak More Naturally in Spanish", channel: "Sarah Vigil", len: '12 min' },
      sections: [
        {
          h: 'The fifteen',
          table: {
            head: ['Idiom', 'Literally', 'Means'],
            rows: [
              ['meter la pata', 'to put the leg in', 'to put your foot in it'],
              ['ser pan comido', 'to be eaten bread', 'to be a piece of cake'],
              ['costar un ojo de la cara', 'to cost an eye of the face', 'to cost a fortune'],
              ['no dar palo al agua', 'not to hit the water with a stick', 'to do no work at all'],
              ['estar en el ajo', 'to be in the garlic', 'to be in on it'],
              ['tirar la casa por la ventana', 'to throw the house out of the window', 'to spare no expense'],
              ['dar la lata', 'to give the tin', 'to pester'],
              ['tomar el pelo', 'to take the hair', 'to pull someone\'s leg'],
              ['quedarse de piedra', 'to stay like stone', 'to be stunned'],
              ['estar hasta las narices', 'to be up to the nostrils', 'to be fed up'],
              ['ponerse las botas', 'to put the boots on', 'to eat or enjoy a lot'],
              ['echar una mano', 'to throw a hand', 'to lend a hand'],
              ['irse de la lengua', 'to go off the tongue', 'to let something slip'],
              ['no tener pelos en la lengua', 'to have no hairs on the tongue', 'to speak bluntly'],
              ['ser la gota que colma el vaso', 'the drop that fills the glass', 'the last straw']
            ]
          }
        },
        {
          h: 'How they behave in a sentence',
          p: [
            'Idioms keep their verb conjugation but nothing else: no plural changes, no swapping the noun. <em>Metí la pata</em>, <em>metimos la pata</em>, but never <em>metí las patas</em>.',
            'The past participle and the pronoun stay fixed: <em>pan comido</em>, <em>un ojo de la cara</em>.'
          ],
          examples: [
            ['**Metí la pata** en la reunión.', 'I put my foot in it at the meeting.'],
            ['El examen fue **pan comido**.', 'The exam was a piece of cake.'],
            ['Me **costó un ojo de la cara**.', 'It cost me a fortune.'],
            ['No **da palo al agua**.', 'He does no work at all.'],
            ['**Está en el ajo**, seguro.', 'He is in on it, for sure.']
          ]
        },
        {
          h: 'The regional trap',
          p: [
            'Some idioms are local. <em>Estar en el ajo</em> is understood everywhere but sounds Spanish. <em>No dar palo al agua</em> is Spanish and recognised widely. <em>Chévere</em>, <em>chido</em> and <em>guay</em> are the same idea in three countries and none of them travels well.',
            'The rule: use the ones you have heard from the people you actually talk to, and understand the rest passively.'
          ],
          examples: [
            ['**Estoy hasta las narices** de esperar.', 'I am fed up with waiting.'],
            ['Esa película **es la leche**. (Spain)', 'That film is amazing.'],
            ['La fiesta estuvo **padre**. (Mexico)', 'The party was cool.']
          ]
        },
        {
          h: 'Idioms with a warning',
          p: [
            'A few sound neutral and are not. <em>Coger</em> is "to take" in Spain and vulgar in much of Latin America; use <em>tomar</em> there. <em>Estar de mala leche</em> is fine in Spain, rude elsewhere.',
            'The safe course with idioms you have not heard in context is to understand them and not to produce them. That is a B2 skill in itself.'
          ],
          examples: [
            ['**Toma** el libro, no lo **cojas**.', 'Take the book (Latin America uses tomar).'],
            ['**Échame una mano** con esto.', 'Lend me a hand with this.'],
            ['Me **quedé de piedra** cuando me lo dijo.', 'I was stunned when he told me.']
          ]
        }
      ],
      vocab: [
        { es: 'meter la pata', en: 'to put your foot in it' },
        { es: 'pan comido', en: 'a piece of cake' },
        { es: 'echar una mano', en: 'to lend a hand' },
        { es: 'tomar el pelo', en: 'to pull someone\'s leg' },
        { es: 'quedarse de piedra', en: 'to be stunned' },
        { es: 'irse de la lengua', en: 'to let something slip' },
        { es: 'la gota que colma el vaso', en: 'the last straw' }
      ],
      ex: [
        { q: 'What does <em>meter la pata</em> mean?', opts: ['to put your foot in it', 'to walk in the mud', 'to break a leg', 'to step on someone'], a: 0, e: 'To blunder.' },
        { q: 'What does <em>ser pan comido</em> mean?', opts: ['to be a piece of cake', 'to be stale', 'to be poor', 'to be tasty'], a: 0, e: 'Easy.' },
        { q: 'What does <em>costar un ojo de la cara</em> mean?', opts: ['to cost a fortune', 'to be painful', 'to be cheap', 'to be dangerous'], a: 0, e: 'Very expensive.' },
        { q: 'What does <em>no dar palo al agua</em> mean?', opts: ['to do no work', 'to swim badly', 'to refuse to help', 'to be clumsy'], a: 0, e: 'Idle.' },
        { q: 'What does <em>estar en el ajo</em> mean?', opts: ['to be in on it', 'to be cooking', 'to be in trouble', 'to be late'], a: 0, e: 'Involved.' },
        { q: 'What does <em>tomar el pelo</em> mean?', opts: ['to pull someone\'s leg', 'to cut hair', 'to be rude', 'to flatter'], a: 0, e: 'To tease.' },
        { q: 'What does <em>quedarse de piedra</em> mean?', opts: ['to be stunned', 'to stand still', 'to be cold', 'to refuse to move'], a: 0, e: 'Stunned.' },
        { q: 'What does <em>echar una mano</em> mean?', opts: ['to lend a hand', 'to throw something away', 'to wave', 'to hit someone'], a: 0, e: 'Help.' },
        { q: 'What does <em>irse de la lengua</em> mean?', opts: ['to let something slip', 'to taste something', 'to talk too long', 'to eat quickly'], a: 0, e: 'Blab.' },
        { q: 'What does <em>no tener pelos en la lengua</em> mean?', opts: ['to speak bluntly', 'to be quiet', 'to speak a foreign language', 'to be polite'], a: 0, e: 'Blunt.' },
        { q: 'What does <em>ser la gota que colma el vaso</em> mean?', opts: ['to be the last straw', 'to be a small problem', 'to spill a drink', 'to be generous'], a: 0, e: 'Last straw.' },
        { q: 'What does <em>ponerse las botas</em> mean?', opts: ['to eat or enjoy a lot', 'to get ready to leave', 'to work hard', 'to get muddy'], a: 0, e: 'To enjoy a lot.' },
        { q: 'Which verb form is wrong with <em>meter la pata</em>?', opts: ['metimos las patas', 'metí la pata', 'metimos la pata', 'has metido la pata'], a: 0, e: 'The noun stays singular.' },
        { q: 'Which idiom is most regional?', opts: ['ser la leche', 'echar una mano', 'quedarse de piedra', 'meter la pata'], a: 0, e: 'Very Spanish.' },
        { q: 'In much of Latin America, which verb should you avoid for "take"?', opts: ['coger', 'tomar', 'agarrar', 'llevar'], a: 0, e: 'Coger is vulgar there.' },
        { q: 'What does <em>tirar la casa por la ventana</em> mean?', opts: ['to spare no expense', 'to move house', 'to waste money on nothing', 'to throw a party'], a: 0, e: 'Spend big.' },
        { q: 'What does <em>dar la lata</em> mean?', opts: ['to pester', 'to give a present', 'to open a tin', 'to be boring at dinner'], a: 0, e: 'Pester.' },
        { q: 'What does <em>estar hasta las narices</em> mean?', opts: ['to be fed up', 'to be ill', 'to be drunk', 'to be tall'], a: 0, e: 'Fed up.' },
        { q: 'Best policy with an idiom you have never heard in context?', opts: ['understand it, do not produce it', 'use it immediately', 'translate it literally', 'avoid the person'], a: 0, e: 'Passive first.' },
        { q: 'Which is safe everywhere?', opts: ['echar una mano', 'ser la leche', 'chido', 'estar de mala leche'], a: 0, e: 'Lend a hand.' }
      ]
    },
    {
      slug: 'b2-27',
      n: '27',
      title: 'the grammar of speech: fillers, queísmo and the small words',
      es: 'La gramática de la calle',
      mins: 25,
      can: [
        'Use es que, o sea and pues the way a speaker does',
        'Avoid dequeísmo and recognise queísmo',
        'Use the accidental se me',
        'Spot the small words that make speech sound native'
      ],
      video: { id: 'pC4Na4VjNCs', title: "7 SPANISH FILLER WORDS That Make You Sound Like a Native Speaker", channel: "Spring Spanish - Learn Spanish with Chunks", len: '12 min' },
      sections: [
        {
          h: 'The connectors of speech',
          table: {
            head: ['Word', 'Job', 'Example'],
            rows: [
              ['es que...', 'introduces a reason or excuse', 'Es que no me avisaron.'],
              ['o sea', 'rephrases', 'Llega tarde, o sea, a las nueve.'],
              ['pues', 'softens, fills', 'Pues no lo sé.'],
              ['venga', 'come on, ok then', 'Venga, vamos.'],
              ['bueno', 'well, hesitation', 'Bueno, depende.'],
              ['¿qué va?', 'no way', '¿Qué va, hombre!'],
              ['ni hablar', 'not a chance', 'Ni hablar, no voy.'],
              ['total, que...', 'so, in the end', 'Total, que no fuimos.']
            ]
          },
          p: [
            'These carry tone, not information. Removing them leaves correct Spanish that sounds like a textbook. Adding too many sounds like a parody. One per turn of the conversation is the right dose.'
          ]
        },
        {
          h: 'dequeísmo and queísmo',
          p: [
            '<em>Dequeísmo</em> is inserting <em>de</em> before a <em>que</em> clause that does not need it: <em>pienso de que</em>, <em>creo de que</em>. The verb decides: <em>pensar</em> and <em>creer</em> take <em>que</em> alone.',
            '<em>Queísmo</em> is the opposite: dropping a <em>de</em> that belongs there, as in <em>me di cuenta que</em> instead of <em>me di cuenta de que</em>. Both are common; both are errors in careful writing.'
          ],
          examples: [
            ['**Pienso que** es tarde.', 'I think it is late.'],
            ['**Me di cuenta de que** faltaba algo.', 'I realised something was missing.'],
            ['**Insistió en que** fuéramos.', 'He insisted we go.'],
            ['**Estoy seguro de que** vendrá.', 'I am sure he will come.']
          ]
        },
        {
          h: 'The accidental se me',
          p: [
            'Spanish blames the event, not the person: <em>se me cayó</em>, <em>se me olvidó</em>, <em>se me rompió</em>. The <em>me</em> names who was affected, and the verb agrees with the thing, not with you.',
            'This is the single most useful construction for sounding Spanish rather than translated, because English insists on "I dropped it".'
          ],
          examples: [
            ['**Se me cayó** el vaso.', 'I dropped the glass.'],
            ['**Se me olvidó** la llave.', 'I forgot the key.'],
            ['**Se nos acabó** el tiempo.', 'We ran out of time.'],
            ['**Se le rompió** el móvil.', 'He broke his phone.']
          ]
        },
        {
          h: 'Small words with big jobs',
          p: [
            '<em>Ya</em> is not just "already": it also means "right now" (<em>ya voy</em>) and "no longer" with a negative (<em>ya no</em>). <em>Todavía</em> and <em>aún</em> mean "still"; <em>todavía no</em> means "not yet".',
            '<em>Nada</em> and <em>nadie</em> after the verb double the negative: <em>no veo nada</em>. Dropping the <em>no</em> is the English speaker\'s slip.'
          ],
          examples: [
            ['**Ya voy.**', 'I am coming right now.'],
            ['**Ya no** trabajo allí.', 'I no longer work there.'],
            ['**Todavía no** ha llegado.', 'He has not arrived yet.'],
            ['**No** veo **nada**.', 'I see nothing.']
          ]
        }
      ],
      vocab: [
        { es: 'es que', en: 'the thing is' },
        { es: 'o sea', en: 'that is to say' },
        { es: 'venga', en: 'come on, all right' },
        { es: 'dequeísmo', en: 'wrongly inserting de before que' },
        { es: 'darse cuenta de que', en: 'to realise that' },
        { es: 'caerse', en: 'to fall, to drop' },
        { es: 'todavía no', en: 'not yet' }
      ],
      ex: [
        { q: 'Complete: ___ que no me avisaron.', opts: ['Es', 'Está', 'Hay', 'Son'], a: 0, e: 'Es que.' },
        { q: 'What does <em>o sea</em> do?', opts: ['rephrases', 'denies', 'concludes', 'adds a cause'], a: 0, e: 'Rephrases.' },
        { q: 'Which is dequeísmo?', opts: ['Pienso de que es tarde.', 'Pienso que es tarde.', 'Me di cuenta de que faltaba algo.', 'Estoy seguro de que vendrá.'], a: 0, e: 'Pensar takes que alone.' },
        { q: 'Which is queísmo?', opts: ['Me di cuenta que faltaba algo.', 'Me di cuenta de que faltaba algo.', 'Pienso que es tarde.', 'Insistió en que fuéramos.'], a: 0, e: 'Missing de.' },
        { q: 'Complete: ___ que vendrá. (estar seguro)', opts: ['Estoy seguro de', 'Estoy seguro', 'Es seguro de', 'Tengo seguro'], a: 0, e: 'Seguro de que.' },
        { q: 'Complete: Se me ___ el vaso. (caer)', opts: ['cayó', 'caí', 'caíste', 'cayeron'], a: 0, e: 'Agrees with el vaso.' },
        { q: 'Complete: Se me ___ la llave. (olvidar)', opts: ['olvidó', 'olvidé', 'olvidaron', 'olvida'], a: 0, e: 'Agrees with la llave.' },
        { q: 'What does <em>se nos acabó el tiempo</em> mean?', opts: ['we ran out of time', 'we finished the time', 'time ended us', 'we wasted time'], a: 0, e: 'We ran out.' },
        { q: 'Complete: Ya ___ , un momento. (ir, yo)', opts: ['voy', 'me voy a', 'fui', 'iré'], a: 0, e: 'Ya voy = coming now.' },
        { q: 'Complete: Ya ___ trabajo allí. (no)', opts: ['no', 'no nunca', 'nunca no', 'nada'], a: 0, e: 'Ya no.' },
        { q: 'Complete: Todavía ___ ha llegado.', opts: ['no', 'nunca', 'nada', 'sin'], a: 0, e: 'Todavía no.' },
        { q: 'Complete: No veo ___ .', opts: ['nada', 'algo', 'nadie', 'nunca'], a: 0, e: 'Double negative.' },
        { q: 'Complete: No vino ___ .', opts: ['nadie', 'alguien', 'nada', 'alguno'], a: 0, e: 'Nadie after the verb.' },
        { q: 'What does <em>venga</em> mean here?', opts: ['come on, let us go', 'come here', 'you come', 'welcome'], a: 0, e: 'Come on.' },
        { q: 'What does <em>¿qué va?</em> mean?', opts: ['no way', 'what goes?', 'where to?', 'what is it?'], a: 0, e: 'No way.' },
        { q: 'Complete: Llega tarde, ___ , a las nueve.', opts: ['o sea', 'es que', 'venga', 'ni hablar'], a: 0, e: 'Rephrasing.' },
        { q: 'Complete: ___ , que no fuimos. (total)', opts: ['Total', 'En total', 'Al total', 'Todo'], a: 0, e: 'Total, que.' },
        { q: 'Which is correct?', opts: ['Insistió en que fuéramos.', 'Insistió que fuéramos.', 'Insistió de que fuéramos.', 'Insistió en fuéramos.'], a: 0, e: 'Insistir en que.' },
        { q: 'Complete: Se le ___ el móvil. (romper)', opts: ['rompió', 'rompí', 'rompieron', 'rompe'], a: 0, e: 'Agrees with el móvil.' },
        { q: 'How many fillers per turn of conversation?', opts: ['about one', 'as many as possible', 'none', 'five'], a: 0, e: 'One is the right dose.' }
      ]
    },
    {
      slug: 'b2-28',
      n: '28',
      title: 'one language, many streets',
      es: 'El español de cada país',
      mins: 26,
      can: [
        'Recognise the main regional differences',
        'Choose words that travel and avoid ones that do not',
        'Understand slang passively without producing it wrongly',
        'Adjust your Spanish to the people in front of you'
      ],
      video: { id: '8DDrRjBqt-U', title: "Spanish Dialects Around The World: How Spanish Varies From Country To Country", channel: "Babbel USA", len: '12 min' },
      sections: [
        {
          h: 'The same thing, three words',
          table: {
            head: ['Thing', 'Spain', 'Mexico', 'Argentina'],
            rows: [
              ['car', 'el coche', 'el carro', 'el auto'],
              ['computer', 'el ordenador', 'la computadora', 'la computadora'],
              ['flat', 'el piso', 'el departamento', 'el departamento'],
              ['juice', 'el zumo', 'el jugo', 'el jugo'],
              ['bus', 'el autobús', 'el camión', 'el colectivo'],
              ['pen', 'el bolígrafo', 'la pluma', 'la birome'],
              ['cool', 'guay', 'padre, chido', 'copado, bueno'],
              ['phone', 'el móvil', 'el celular', 'el celular']
            ]
          },
          p: [
            'None of these is wrong. The mistake is using a word that belongs to a place you are not in, which marks you as someone repeating a textbook or a television series.'
          ]
        },
        {
          h: 'Pronunciation, in one line each',
          p: [
            'Spain distinguishes <em>c/z</em> from <em>s</em>; most of Latin America does not. The Caribbean and parts of Andalusia drop final <em>s</em>. Argentina and Uruguay pronounce <em>ll</em> and <em>y</em> as <em>sh</em>. Chile compresses syllables.',
            'You do not need to reproduce any of this. You need to recognise it, and to keep your own pronunciation consistent instead of mixing three accents in one sentence.'
          ],
          examples: [
            ['**Gracias** por todo.', 'Thanks for everything.'],
            ['**¿Y vos?** (Río de la Plata)', 'And you?'],
            ['**¿Y tú?** (most of the Spanish-speaking world)', 'And you?']
          ]
        },
        {
          h: 'Slang: understand, do not perform',
          p: [
            'Slang is the fastest way to sound wrong. <em>Mola</em> in Spain, <em>chido</em> in Mexico, <em>chévere</em> in Colombia and Venezuela, <em>copado</em> in Argentina all mean "cool", and each one in the wrong country is a small joke at your expense.',
            'The neutral vocabulary is the powerful one: <em>está muy bien</em>, <em>me gusta mucho</em>, <em>es genial</em>. These travel.'
          ],
          examples: [
            ['**Está muy bien**, de verdad.', 'It is really good.'],
            ['**Me encanta** este sitio.', 'I love this place.'],
            ['**Es genial**, gracias.', 'It is great, thanks.']
          ]
        },
        {
          h: 'Adapting without pretending',
          p: [
            'The professional move is to adapt vocabulary and keep your accent. Say <em>celular</em> in Mexico and <em>móvil</em> in Madrid; nobody expects you to switch accent and everybody notices when you use the wrong noun.',
            'If you are unsure, ask. <em>¿Cómo lo llamáis aquí?</em> is a good question and people enjoy answering it.'
          ],
          examples: [
            ['**¿Cómo lo llamáis aquí?**', 'What do you call it here? (Spain)'],
            ['**¿Cómo le dicen aquí?**', 'What do they call it here? (Latin America)'],
            ['Perdona, aquí **¿se dice** jugo o zumo?', 'Sorry, do people say jugo or zumo here?']
          ]
        }
      ],
      vocab: [
        { es: 'el coche / el carro / el auto', en: 'the car' },
        { es: 'el ordenador / la computadora', en: 'the computer' },
        { es: 'el móvil / el celular', en: 'the phone' },
        { es: 'el bolígrafo / la pluma', en: 'the pen' },
        { es: 'el acento', en: 'the accent' },
        { es: 'el habla', en: 'speech, way of speaking' },
        { es: 'acostumbrarse a', en: 'to get used to' }
      ],
      ex: [
        { q: 'In Spain, "car" is...', opts: ['el coche', 'el carro', 'el auto', 'la máquina'], a: 0, e: 'Coche.' },
        { q: 'In Argentina, "car" is...', opts: ['el auto', 'el coche', 'el carro', 'la nave'], a: 0, e: 'Auto.' },
        { q: 'In Mexico, "computer" is...', opts: ['la computadora', 'el ordenador', 'el computador', 'la máquina'], a: 0, e: 'Computadora.' },
        { q: 'In Spain, "flat" is...', opts: ['el piso', 'el departamento', 'el apartamento', 'la casa'], a: 0, e: 'Piso.' },
        { q: 'In Argentina, "bus" is...', opts: ['el colectivo', 'el autobús', 'el camión', 'la guagua'], a: 0, e: 'Colectivo.' },
        { q: 'Which means "cool" in Mexico?', opts: ['chido', 'guay', 'copado', 'chévere'], a: 0, e: 'Chido.' },
        { q: 'Which means "cool" in Spain?', opts: ['guay', 'chido', 'chévere', 'copado'], a: 0, e: 'Guay.' },
        { q: 'Which means "cool" in Colombia and Venezuela?', opts: ['chévere', 'guay', 'chido', 'copado'], a: 0, e: 'Chévere.' },
        { q: 'Where is ll/y pronounced like "sh"?', opts: ['Argentina and Uruguay', 'Madrid', 'Mexico City', 'Bogotá'], a: 0, e: 'Río de la Plata.' },
        { q: 'Which region distinguishes c/z from s?', opts: ['most of Spain', 'most of Latin America', 'the Caribbean', 'Chile'], a: 0, e: 'Spain.' },
        { q: 'In Mexico, "pen" is usually...', opts: ['la pluma', 'el bolígrafo', 'la birome', 'el lápiz'], a: 0, e: 'Pluma.' },
        { q: 'In Spain, "juice" is...', opts: ['el zumo', 'el jugo', 'la bebida', 'el néctar'], a: 0, e: 'Zumo.' },
        { q: 'Best strategy with slang?', opts: ['understand it, avoid producing it', 'use all of it', 'translate it', 'correct others'], a: 0, e: 'Passive.' },
        { q: 'Which phrase travels best?', opts: ['está muy bien', 'mola mazo', 'está chido', 'es copado'], a: 0, e: 'Neutral.' },
        { q: 'Complete: ¿Cómo lo ___ aquí? (llamar, Spain)', opts: ['llamáis', 'llaman', 'llamas', 'llamás'], a: 0, e: 'Vosotros form in Spain.' },
        { q: 'Complete: ¿Cómo le ___ aquí? (decir, Latin America)', opts: ['dicen', 'decís', 'dices', 'decimos'], a: 0, e: 'Ustedes form.' },
        { q: 'What should you keep consistent?', opts: ['your accent', 'your slang', 'your regional nouns', 'your form of address'], a: 0, e: 'Keep the accent; adapt nouns.' },
        { q: 'In Spain, "phone" is...', opts: ['el móvil', 'el celular', 'el teléfono celular', 'el aparato'], a: 0, e: 'Móvil.' },
        { q: 'Which is not a mistake?', opts: ['using jugo in Mexico', 'using coche in Argentina', 'mixing vos and tú forms', 'using chido in Madrid'], a: 0, e: 'Jugo is right in Mexico.' },
        { q: 'What does <em>acostumbrarse a</em> mean?', opts: ['to get used to', 'to be accustomed by', 'to customise', 'to agree'], a: 0, e: 'Get used to.' }
      ]
    }
  ]
};
