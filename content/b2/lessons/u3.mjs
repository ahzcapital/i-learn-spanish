export default {
  n: 3,
  name: 'Ser, estar, change and aspect',
  es: 'Ser, estar, el cambio y el aspecto',
  color: 'blue',
  tint: 'rgba(43,86,127,.12)',
  blurb: 'B2 is where ser and estar stop being a rule and become a choice, where becoming has five different verbs, and where a sentence says not only what happened but how the speaker feels about it starting, repeating or dragging on.',
  lessons: [
    /* ---------------------------------------------------------------- b2-09 */
    {
      slug: 'b2-09',
      title: 'ser and estar: the adjectives that change side',
      es: 'Ser y estar con adjetivos',
      mins: 24,
      can: [
        'Explain what ser and estar do rather than reciting the rule',
        'Use the adjectives that change meaning with each verb',
        'Choose correctly with adjectives of state and evaluation',
        'Avoid the two errors that survive to B2'
      ],
      video: { id: 'i3rBUxcJQu8', title: 'Ser vs Estar - Using Both with a change in Meaning (intermediate)', channel: 'Señor Jordan', len: '9 min' },
      sections: [
        {
          h: 'What each one does',
          p: [
            '<em>Ser</em> classifies. It says what something is, what category it belongs to, what it is like by nature. <em>Estar</em> locates and states condition: where something is, and what state it is in right now.',
            'Everything else follows from those two jobs, including the adjectives that seem to break the rule.'
          ],
          table: {
            head: ['ser: what it is', 'estar: how it is, where it is'],
            rows: [
              ['Es médico. — a profession', 'Está en el hospital. — a place'],
              ['Es alto. — a physical characteristic', 'Está cansado. — a condition'],
              ['Es de Madrid. — origin', 'Está de mal humor. — a mood'],
              ['Es aburrido. — a boring person', 'Está aburrido. — bored right now']
            ]
          }
        },
        {
          h: 'The pairs that change meaning',
          p: ['A group of adjectives takes both verbs with a real difference. Learn them as pairs, because the difference is not stylistic.'],
          table: {
            head: ['ser', 'estar'],
            rows: [
              ['listo — clever', 'listo — ready'],
              ['aburrido — boring', 'aburrido — bored'],
              ['interesado — self-interested', 'interesado — interested'],
              ['despierto — alert', 'despierto — awake'],
              ['vivo — sharp, lively', 'vivo — alive'],
              ['orgulloso — proud (by nature)', 'orgulloso — proud (of something now)'],
              ['seguro — safe (as a category)', 'seguro — certain, sure'],
              ['verde — green', 'verde — unripe, inexperienced']
            ]
          },
          note: { kind: 'tip', title: 'The one that matters most', body: '<em>Es listo</em> is a compliment; <em>está listo</em> means he is ready. <em>Es aburrido</em> is an insult; <em>está aburrido</em> is sympathy. Getting these backwards is the classic B2 accident.' }
        },
        {
          h: 'Adjectives that take only one',
          p: [
            'Some adjectives are evaluative and take <em>ser</em> almost always: <em>importante</em>, <em>necesario</em>, <em>posible</em>, <em>normal</em>, <em>lógico</em>, <em>verdad</em>. Others describe states and take <em>estar</em>: <em>contento</em>, <em>enfadado</em>, <em>preocupado</em>, <em>enfermo</em>, <em>cansado</em>.',
            'A few take both with little change: <em>feliz</em>, <em>triste</em>, <em>guapo</em> (with <em>estar</em>, looking good today rather than being handsome).'
          ],
          table: {
            head: ['Mostly ser', 'Mostly estar'],
            rows: [
              ['importante, necesario, posible, lógico', 'contento, enfadado, preocupado'],
              ['normal, raro, verdad, evidente', 'enfermo, cansado, ocupado, roto'],
              ['difícil, fácil, interesante', 'abierto, cerrado, lleno, vacío']
            ]
          }
        },
        {
          h: 'The two errors that survive to B2',
          p: ['Learners who know the rule still make these two, because English pulls them the wrong way.'],
          examples: [
            ['<strong>Está</strong> médico. → <strong>Es</strong> médico.', 'Professions take ser.'],
            ['<strong>Es</strong> cansado. → <strong>Está</strong> cansado.', 'A condition takes estar.'],
            ['La sopa <strong>es</strong> buena. (as a category) / La sopa <strong>está</strong> buena. (tonight)', 'Both correct, different meaning.'],
            ['<strong>Es</strong> muy simpático. / Hoy <strong>está</strong> simpático.', 'Character against behaviour today.']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['Mi hermano es muy listo, pero hoy no está listo para salir.', 'My brother is very clever, but today he is not ready to go out.'],
            ['La película es aburrida; los niños están aburridos.', 'The film is boring; the children are bored.'],
            ['Es normal estar nervioso antes de un examen.', 'It is normal to be nervous before an exam.'],
            ['Está enfadado porque no lo llamaron.', 'He is angry because they did not call him.'],
            ['Es evidente que está cansado.', 'It is obvious that he is tired.'],
            ['La puerta está abierta, pero la tienda es nueva.', 'The door is open, but the shop is new.']
          ]
        }
      ],
      vocab: [
        { es: 'listo', en: 'clever; ready' },
        { es: 'aburrido', en: 'boring; bored' },
        { es: 'despierto', en: 'alert; awake' },
        { es: 'vivo', en: 'sharp; alive' },
        { es: 'orgulloso', en: 'proud' },
        { es: 'verde', en: 'green; unripe' },
        { es: 'enfadado', en: 'angry' },
        { es: 'preocupado', en: 'worried' },
        { es: 'lleno', en: 'full' },
        { es: 'vacío', en: 'empty' },
        { es: 'la sopa', en: 'the soup' }
      ],
      ex: [
        { q: 'What does <em>es listo</em> mean?', opts: ['he is clever', 'he is ready', 'he is quick', 'he is finished'], a: 0, e: 'Clever.' },
        { q: 'What does <em>está listo</em> mean?', opts: ['he is ready', 'he is clever', 'he is smart', 'he is alert'], a: 0, e: 'Ready.' },
        { q: 'What does <em>es aburrido</em> mean?', opts: ['he is boring', 'he is bored', 'he is tired', 'he is dull today'], a: 0, e: 'Boring.' },
        { q: 'What does <em>está aburrido</em> mean?', opts: ['he is bored', 'he is boring', 'he is fun', 'he is tired'], a: 0, e: 'Bored.' },
        { q: 'Complete: Mi padre ___ médico. (ser)', opts: ['es', 'está', 'hay', 'tiene'], a: 0, e: 'Profession: es.' },
        { q: 'Complete: Mi padre ___ cansado. (estar)', opts: ['está', 'es', 'hay', 'tiene'], a: 0, e: 'Condition: está.' },
        { q: 'Complete: La puerta ___ abierta. (estar)', opts: ['está', 'es', 'hay', 'tiene'], a: 0, e: 'Está.' },
        { q: 'Complete: La tienda ___ nueva. (ser)', opts: ['es', 'está', 'hay', 'tiene'], a: 0, e: 'Es.' },
        { q: 'Complete: Es evidente que ___ cansado. (estar)', opts: ['está', 'es', 'sea', 'esté'], a: 0, e: 'Está.' },
        { q: 'Complete: Es normal ___ nervioso antes de un examen. (estar)', opts: ['estar', 'ser', 'es', 'está'], a: 0, e: 'Estar.' },
        { q: 'Which adjective is evaluative and takes ser?', opts: ['importante', 'contento', 'enfadado', 'roto'], a: 0, e: 'Importante.' },
        { q: 'Which adjective describes a state and takes estar?', opts: ['contento', 'importante', 'necesario', 'lógico'], a: 0, e: 'Contento.' },
        { q: 'What does <em>está muy guapa</em> suggest?', opts: ['she looks lovely today', 'she is beautiful by nature', 'she is well dressed', 'she is famous'], a: 0, e: 'Looking good today.' },
        { q: 'Complete: La sopa ___ buena esta noche. (estar)', opts: ['está', 'es', 'hay', 'tiene'], a: 0, e: 'Tonight: está.' },
        { q: 'Complete: La sopa ___ buena para la salud. (ser)', opts: ['es', 'está', 'hay', 'tiene'], a: 0, e: 'In general: es.' },
        { q: 'What does <em>está verde</em> mean about fruit?', opts: ['it is unripe', 'it is green', 'it is fresh', 'it is rotten'], a: 0, e: 'Unripe.' },
        { q: 'What does <em>es seguro</em> mean?', opts: ['it is safe', 'it is certain', 'it is sure to happen', 'it is insured'], a: 0, e: 'Safe, as a category. Está seguro means he is certain.' },
        { q: 'Complete: Hoy ___ simpático. (estar)', opts: ['está', 'es', 'hay', 'tiene'], a: 0, e: 'Behaviour today: está.' },
        { q: 'Complete: ___ muy simpático. (ser)', opts: ['Es', 'Está', 'Hay', 'Tiene'], a: 0, e: 'Character: es.' },
        { q: 'Which pair is right?', opts: ['es listo / está listo', 'es listo / es listo', 'está listo / está listo', 'es listo / está listo para'], a: 0, e: 'Clever and ready.' }
      ]
    },
    /* ---------------------------------------------------------------- b2-10 */
    {
      slug: 'b2-10',
      title: 'Becoming: ponerse, volverse, hacerse',
      es: 'Los verbos de cambio',
      mins: 24,
      can: [
        'Choose between the five verbs of becoming',
        'Match the verb to what changed: mood, character, profession, state',
        'Use quedarse for a change that stays',
        'Recognise convertirse en and llegar a ser in writing'
      ],
      video: { id: 'VGzYayGfF-8', title: 'Spanish Verbs of Becoming: Ponerse, Volverse, Hacerse & Más', channel: 'Spanish With Qroo Paul', len: '11 min' },
      sections: [
        {
          h: 'English has one verb, Spanish has five',
          p: [
            'English says <em>become</em> or <em>get</em> for all of it. Spanish splits the job by what changed and how permanent it is, which is why the wrong choice sounds odd even when the grammar is right.',
            'The verb tells the listener whether this is a mood passing through, a character settling, a status acquired, or a transformation.'
          ],
          table: {
            head: ['Verb', 'What changes', 'Example'],
            rows: [
              ['ponerse', 'a temporary state, mood or condition', 'Se <strong>puso</strong> rojo.'],
              ['volverse', 'a lasting change of character or attitude', 'Se <strong>volvió</strong> muy serio.'],
              ['hacerse', 'a status, profession, belief or identity', 'Se <strong>hizo</strong> médico.'],
              ['llegar a ser', 'reaching a level after effort or time', '<strong>Llegó a ser</strong> director.'],
              ['convertirse en', 'a transformation, often physical or symbolic', 'Se <strong>convirtió en</strong> un símbolo.'],
              ['quedarse', 'a change that stays as a state', 'Se <strong>quedó</strong> dormido.']
            ]
          }
        },
        {
          h: 'ponerse: the mood of the moment',
          p: ['<em>Ponerse</em> is for what comes over you and may pass: colours, moods, states of health. It is the most common of the five in speech.'],
          examples: [
            ['Se <strong>puso</strong> rojo cuando lo dijiste.', 'He went red when you said it.'],
            ['Me <strong>pongo</strong> triste en invierno.', 'I get sad in winter.'],
            ['Se <strong>puso</strong> a llorar sin motivo.', 'She started crying for no reason.'],
            ['Nos <strong>pusimos</strong> de acuerdo en cinco minutos.', 'We agreed in five minutes.'],
            ['Se ha <strong>puesto</strong> enfermo.', 'He has fallen ill.']
          ],
          note: { kind: 'tip', title: 'ponerse a + infinitive', body: 'With <em>a</em> and an infinitive, <em>ponerse</em> means to start doing something suddenly: <em>se puso a llover</em>, <em>me puse a estudiar</em>. It is not becoming at all; it is the same verb with a different job.' }
        },
        {
          h: 'volverse, hacerse, quedarse',
          p: ['These three are the ones learners mix. The distinction is permanence and category.'],
          table: {
            head: ['Verb', 'Use', 'Example'],
            rows: [
              ['volverse', 'a character change that lasts, often for the worse', 'Se <strong>volvió</strong> muy desconfiado.'],
              ['hacerse', 'a profession, a religion, a political position, a member', 'Se <strong>hizo</strong> periodista.'],
              ['hacerse', 'with an adjective: a deliberate change', 'Se <strong>hizo</strong> el interesante.'],
              ['quedarse', 'a state that remains after something', 'Se <strong>quedó</strong> viuda muy joven.'],
              ['quedarse', 'with an adjective: to end up', 'Se <strong>quedó</strong> callado.']
            ]
          }
        },
        {
          h: 'llegar a ser and convertirse en',
          p: ['These two belong to writing and to careful speech. <em>Llegar a ser</em> emphasises the path; <em>convertirse en</em> emphasises the transformation itself.'],
          examples: [
            ['<strong>Llegó a ser</strong> director de la empresa a los cuarenta.', 'He became the company director at forty.'],
            ['Con esfuerzo, <strong>llegó a ser</strong> una de las mejores.', 'With effort, she became one of the best.'],
            ['La ciudad se <strong>convirtió en</strong> un centro turístico.', 'The city became a tourist centre.'],
            ['El barrio se ha <strong>convertido en</strong> un lugar de moda.', 'The neighbourhood has become a fashionable place.']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['Se puso muy contento cuando se lo conté.', 'He was delighted when I told him.'],
            ['Desde que se jubiló, se ha vuelto más tranquilo.', 'Since he retired, he has become calmer.'],
            ['Mi hermana se hizo vegetariana hace dos años.', 'My sister became a vegetarian two years ago.'],
            ['Se quedó sorprendido con la noticia.', 'He was left surprised by the news.'],
            ['Aquello se convirtió en una costumbre.', 'That turned into a habit.'],
            ['Con los años, llegó a ser un experto.', 'Over the years, he became an expert.']
          ]
        }
      ],
      vocab: [
        { es: 'ponerse rojo', en: 'to go red, to blush' },
        { es: 'volverse', en: 'to become (a lasting change of character)' },
        { es: 'hacerse', en: 'to become (a status or profession)' },
        { es: 'llegar a ser', en: 'to become, to get to be' },
        { es: 'convertirse en', en: 'to turn into' },
        { es: 'quedarse', en: 'to remain, to end up' },
        { es: 'desconfiado', en: 'distrustful' },
        { es: 'jubilarse', en: 'to retire' },
        { es: 'el motivo', en: 'the reason' },
        { es: 'el esfuerzo', en: 'the effort' },
        { es: 'turístico', en: 'tourist (adjective)' },
        { es: 'la costumbre', en: 'the habit, the custom' }
      ],
      ex: [
        { q: 'Complete: Se ___ rojo cuando lo dijiste. (ponerse)', opts: ['puso', 'volvió', 'hizo', 'quedó'], a: 0, e: 'A passing state: se puso.' },
        { q: 'Complete: Desde que se jubiló, se ha ___ más tranquilo. (volverse)', opts: ['vuelto', 'puesto', 'hecho', 'quedado'], a: 0, e: 'A lasting character change: vuelto.' },
        { q: 'Complete: Mi hermana se ___ vegetariana. (hacerse)', opts: ['hizo', 'puso', 'volvió', 'quedó'], a: 0, e: 'A status: se hizo.' },
        { q: 'Complete: Se ___ dormido en el sofá. (quedarse)', opts: ['quedó', 'puso', 'hizo', 'volvió'], a: 0, e: 'A state that stays: se quedó.' },
        { q: 'Complete: La ciudad se ___ en un centro turístico. (convertirse)', opts: ['convirtió', 'puso', 'quedó', 'volvió'], a: 0, e: 'Se convirtió en.' },
        { q: 'Complete: ___ a ser director a los cuarenta. (llegar)', opts: ['Llegó', 'Se puso', 'Se volvió', 'Se quedó'], a: 0, e: 'Llegó a ser.' },
        { q: 'Which verb is for a temporary mood?', opts: ['ponerse', 'volverse', 'hacerse', 'convertirse en'], a: 0, e: 'Ponerse.' },
        { q: 'Which verb is for a profession?', opts: ['hacerse', 'ponerse', 'quedarse', 'volverse'], a: 0, e: 'Hacerse.' },
        { q: 'Complete: Me ___ triste en invierno. (ponerse)', opts: ['pongo', 'vuelvo', 'hago', 'quedo'], a: 0, e: 'Me pongo.' },
        { q: 'Complete: Se ___ a llorar sin motivo. (ponerse)', opts: ['puso', 'volvió', 'hizo', 'quedó'], a: 0, e: 'Ponerse a + infinitive: started.' },
        { q: 'What does <em>se puso a llover</em> mean?', opts: ['it started to rain', 'it stopped raining', 'it became rain', 'it was raining'], a: 0, e: 'It started to rain.' },
        { q: 'Complete: Se ___ muy desconfiado con los años. (volverse)', opts: ['volvió', 'puso', 'hizo', 'quedó'], a: 0, e: 'Volvió.' },
        { q: 'Complete: Se ___ el interesante delante de ella. (hacerse)', opts: ['hizo', 'puso', 'volvió', 'quedó'], a: 0, e: 'A deliberate pose: se hizo.' },
        { q: 'Complete: Se ___ viuda muy joven. (quedarse)', opts: ['quedó', 'puso', 'hizo', 'volvió'], a: 0, e: 'Se quedó.' },
        { q: 'Which verb emphasises the path to a level?', opts: ['llegar a ser', 'hacerse', 'ponerse', 'quedarse'], a: 0, e: 'Llegar a ser.' },
        { q: 'Complete: Aquello se ___ en una costumbre. (convertirse)', opts: ['convirtió', 'puso', 'hizo', 'quedó'], a: 0, e: 'Convirtió.' },
        { q: 'Complete: Se ha ___ enfermo. (ponerse)', opts: ['puesto', 'vuelto', 'hecho', 'quedado'], a: 0, e: 'Puesto.' },
        { q: 'Complete: Nos ___ de acuerdo en cinco minutos. (ponerse)', opts: ['pusimos', 'volvimos', 'hicimos', 'quedamos'], a: 0, e: 'Pusimos.' },
        { q: 'Which is wrong?', opts: ['Se puso médico.', 'Se hizo médico.', 'Llegó a ser médico.', 'Es médico.'], a: 0, e: 'A profession takes hacerse.' },
        { q: 'Complete: El barrio se ha ___ en un lugar de moda. (convertirse)', opts: ['convertido', 'puesto', 'hecho', 'quedado'], a: 0, e: 'Convertido.' }
      ]
    },
    /* ---------------------------------------------------------------- b2-11 */
    {
      slug: 'b2-11',
      title: 'Starting, finishing, repeating: the infinitive periphrases',
      es: 'Las perífrasis con infinitivo',
      mins: 22,
      can: [
        'Use empezar a, acabar de, volver a and ponerse a',
        'Say what has just happened, what is about to happen and what keeps happening',
        'Keep the tense on the auxiliary, not the infinitive',
        'Choose the periphrasis that carries the right attitude'
      ],
      video: { id: 'Jg2rIhM1AJQ', title: "Spanish Verbal Periphrasis With Infinitive | Spanish Grammar", channel: "Learning Zone Languages", len: '12 min' },
      sections: [
        {
          h: 'Two verbs, one meaning',
          p: [
            'A periphrasis is a verb in a tense plus an infinitive or a gerund, and together they say something neither could say alone. Spanish runs on them, and B2 is where they stop looking like two verbs and start looking like one idea.',
            'The tense goes on the first verb. The second never changes.'
          ],
          table: {
            head: ['Periphrasis', 'Meaning', 'Example'],
            rows: [
              ['ir a + inf', 'going to (immediate future)', '<strong>Voy a llamarlo</strong>.'],
              ['empezar a + inf', 'to begin to', '<strong>Empezó a llover</strong>.'],
              ['acabar de + inf', 'to have just done', '<strong>Acabo de llegar</strong>.'],
              ['volver a + inf', 'to do again', '<strong>Volvió a llamar</strong>.'],
              ['ponerse a + inf', 'to start suddenly', '<strong>Se puso a llorar</strong>.'],
              ['dejar de + inf', 'to stop doing', '<strong>Dejó de fumar</strong>.'],
              ['tener que + inf', 'to have to', '<strong>Tienes que ir</strong>.'],
              ['soler + inf', 'to usually', '<strong>Suelo desayunar</strong> fuera.']
            ]
          }
        },
        {
          h: 'acabar de: the recent past',
          p: ['This is the one learners under-use. <em>Acabar de</em> plus an infinitive means to have just done something, and the tense on <em>acabar</em> places the <em>just</em>.'],
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['<strong>Acabo de llegar</strong>.', 'I have just arrived.'],
              ['<strong>Acababa de salir</strong> cuando llamaste.', 'I had just gone out when you called.'],
              ['<strong>Acaban de cerrar</strong>.', 'They have just closed.'],
              ['<strong>Acabábamos de empezar</strong>.', 'We had just started.']
            ]
          },
          note: { kind: 'warn', title: 'acabar de is not acabar', body: '<em>Acabé el informe</em> means I finished the report. <em>Acabo de terminar el informe</em> means I have just finished it. The <em>de</em> changes the meaning completely.' }
        },
        {
          h: 'Repetition and interruption',
          p: ['<em>Volver a</em> repeats, <em>dejar de</em> stops, <em>empezar a</em> and <em>ponerse a</em> begin. The difference between the last two is suddenness and emotion.'],
          examples: [
            ['<strong>Volvió a</strong> llamar a las diez.', 'He called again at ten.'],
            ['<strong>No vuelvas a</strong> hacer eso.', 'Do not do that again.'],
            ['<strong>Dejó de</strong> fumar hace dos años.', 'He stopped smoking two years ago.'],
            ['<strong>Deja de</strong> preocuparte.', 'Stop worrying.'],
            ['<strong>Empezó a</strong> estudiar a los treinta.', 'He began studying at thirty.'],
            ['<strong>Se puso a</strong> gritar de repente.', 'He suddenly started shouting.']
          ]
        },
        {
          h: 'The ones that carry attitude',
          p: ['Some periphrases say something about the speaker rather than the action: <em>soler</em> for habit, <em>llegar a</em> for the extreme, <em>venir a</em> for approximation, <em>deber de</em> for deduction.'],
          examples: [
            ['<strong>Suelo</strong> desayunar fuera los sábados.', 'I usually have breakfast out on Saturdays.'],
            ['<strong>Llegó a</strong> pagar mil euros por una entrada.', 'He even paid a thousand euros for a ticket.'],
            ['<strong>Viene a</strong> costar lo mismo.', 'It comes to cost the same.'],
            ['<strong>Debe de</strong> estar durmiendo.', 'He must be sleeping.'],
            ['<strong>Hay que</strong> tener cuidado.', 'One has to be careful.']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['Acabo de hablar con ella y está de acuerdo.', 'I have just spoken to her and she agrees.'],
            ['Cuando llegué, acababan de cerrar.', 'When I arrived, they had just closed.'],
            ['Ha vuelto a olvidarse las llaves.', 'He has forgotten his keys again.'],
            ['Dejé de fumar hace tres años y no lo echo de menos.', 'I stopped smoking three years ago and I do not miss it.'],
            ['Solemos ir al cine los jueves.', 'We usually go to the cinema on Thursdays.'],
            ['Se puso a estudiar a las once de la noche.', 'He started studying at eleven at night.']
          ]
        }
      ],
      vocab: [
        { es: 'acabar de', en: 'to have just' },
        { es: 'volver a', en: 'to do again' },
        { es: 'dejar de', en: 'to stop doing' },
        { es: 'soler', en: 'to usually do' },
        { es: 'llegar a', en: 'to go so far as to' },
        { es: 'echar de menos', en: 'to miss' },
        { es: 'gritar', en: 'to shout' },
        { es: 'la entrada', en: 'the ticket, the entrance' },
        { es: 'el cuidado', en: 'the care' }
      ],
      ex: [
        { q: 'What does <em>acabo de llegar</em> mean?', opts: ['I have just arrived', 'I am going to arrive', 'I finished arriving', 'I arrived again'], a: 0, e: 'Have just arrived.' },
        { q: 'Complete: ___ de salir cuando llamaste. (acabar, imperfect)', opts: ['Acababa', 'Acabé', 'Acabo', 'Acabaré'], a: 0, e: 'Acababa de salir: had just gone out.' },
        { q: 'Complete: Ha ___ a olvidarse las llaves. (volver)', opts: ['vuelto', 'vuelto a', 'volver', 'vuelta'], a: 0, e: 'Ha vuelto a olvidarse.' },
        { q: 'Complete: ___ de fumar hace tres años. (dejar)', opts: ['Dejé', 'Dejo', 'He dejado de', 'Dejaba'], a: 0, e: 'Dejé de fumar.' },
        { q: 'Complete: ___ ir al cine los jueves. (soler)', opts: ['Solemos', 'Solamos', 'Suelamos', 'Solemos a'], a: 0, e: 'Solemos ir.' },
        { q: 'Complete: Se ___ a estudiar a las once. (ponerse)', opts: ['puso', 'volvió', 'dejó', 'acabó'], a: 0, e: 'Se puso a estudiar.' },
        { q: 'What does <em>acabé el informe</em> mean?', opts: ['I finished the report', 'I have just finished the report', 'I am finishing the report', 'I will finish the report'], a: 0, e: 'Finished, no de.' },
        { q: 'Complete: No ___ a hacer eso. (volver)', opts: ['vuelvas', 'vuelves', 'volverás', 'volvieras'], a: 0, e: 'No vuelvas a hacer eso.' },
        { q: 'Complete: ___ de preocuparte. (dejar)', opts: ['Deja', 'Deje', 'Dejas', 'Dejar'], a: 0, e: 'Deja de preocuparte.' },
        { q: 'Which periphrasis means <em>to usually</em>?', opts: ['soler', 'volver a', 'acabar de', 'llegar a'], a: 0, e: 'Soler.' },
        { q: 'Complete: ___ a pagar mil euros. (llegar)', opts: ['Llegó', 'Se puso', 'Volvió', 'Acabó'], a: 0, e: 'Llegó a pagar.' },
        { q: 'Complete: Viene a ___ lo mismo. (costar)', opts: ['costar', 'cuesta', 'costando', 'costará'], a: 0, e: 'Costar, the infinitive.' },
        { q: 'Where does the tense go in a periphrasis?', opts: ['on the first verb', 'on the infinitive', 'on both', 'on neither'], a: 0, e: 'On the auxiliary.' },
        { q: 'Complete: Cuando llegué, ___ de cerrar. (acabar, imperfect)', opts: ['acababan', 'acabaron', 'acaban', 'acabarán'], a: 0, e: 'Acababan de cerrar.' },
        { q: 'Complete: Se ___ a gritar de repente. (ponerse)', opts: ['puso', 'volvió', 'dejó', 'quedó'], a: 0, e: 'Puso.' },
        { q: 'What does <em>dejé de fumar</em> mean?', opts: ['I stopped smoking', 'I started smoking', 'I smoked again', 'I have just smoked'], a: 0, e: 'Stopped.' },
        { q: 'Complete: ___ que tener cuidado. (haber)', opts: ['Hay', 'Es', 'Tiene', 'Se'], a: 0, e: 'Hay que.' },
        { q: 'Complete: ___ de estar durmiendo. (deber)', opts: ['Debe', 'Tiene', 'Hay', 'Es'], a: 0, e: 'Debe de estar.' },
        { q: 'Complete: Acabo de ___ con ella. (hablar)', opts: ['hablar', 'hablo', 'hablando', 'hablaré'], a: 0, e: 'Hablar.' },
        { q: 'Complete: Ha ___ a llamar a las diez. (volver)', opts: ['vuelto', 'volver', 'vuelta', 'vuelve'], a: 0, e: 'Ha vuelto a llamar.' }
      ]
    },
    /* ---------------------------------------------------------------- b2-12 */
    {
      slug: 'b2-12',
      title: 'Going on and on: the gerund periphrases',
      es: 'Las perífrasis con gerundio',
      mins: 22,
      can: [
        'Use estar, seguir, llevar and ir with the gerund',
        'Say how long something has been going on',
        'Say that something continues or gradually happens',
        'Keep the gerund invariable and the pronouns in the right place'
      ],
      video: { id: 'ieS1qMuIbpQ', title: 'Spanish Verb Combinations That Change Everything (Perífrasis Verbales)', channel: 'Spring Spanish - Learn Spanish with Chunks', len: '12 min' },
      sections: [
        {
          h: 'The gerund carries the ongoing action',
          p: [
            'With an infinitive, a periphrasis looks forward or marks a point. With a gerund, it marks duration: something in progress, continuing, or building up.',
            'The gerund never changes for person or number, and object pronouns go before the auxiliary or attached to the gerund.'
          ],
          table: {
            head: ['Periphrasis', 'Meaning', 'Example'],
            rows: [
              ['estar + gerundio', 'in progress now', '<strong>Está lloviendo</strong>.'],
              ['seguir + gerundio', 'still, continuing', '<strong>Sigue lloviendo</strong>.'],
              ['llevar + tiempo + gerundio', 'to have been doing for a while', '<strong>Llevo dos horas esperando</strong>.'],
              ['ir + gerundio', 'gradually, bit by bit', '<strong>Voy entendiendo</strong> la gramática.'],
              ['venir + gerundio', 'has been doing for a while (and still)', '<strong>Vengo notando</strong> algo raro.'],
              ['acabar + gerundio', 'to end up doing', '<strong>Acabó aceptando</strong>.'],
              ['continuar + gerundio', 'to continue', '<strong>Continúa trabajando</strong> allí.']
            ]
          }
        },
        {
          h: 'llevar + time + gerund: the one you need',
          p: [
            'English says I have been waiting for two hours. Spanish says <em>llevo dos horas esperando</em>, literally I carry two hours waiting. The tense on <em>llevar</em> places the whole period.',
            'For a finished period in the past, <em>llevaba</em>. For a period still going, <em>llevo</em>.'
          ],
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['<strong>Llevo</strong> dos horas esperando.', 'I have been waiting for two hours.'],
              ['<strong>Llevaba</strong> dos horas esperando cuando llegó.', 'I had been waiting for two hours when he arrived.'],
              ['<strong>Llevamos</strong> un año viviendo aquí.', 'We have been living here for a year.'],
              ['<strong>Llevas</strong> toda la mañana sin hablar.', 'You have gone all morning without speaking.']
            ]
          },
          note: { kind: 'tip', title: 'The alternative', body: '<em>Llevar + gerundio</em> and <em>hace + time + que + present</em> mean the same thing: <em>llevo dos horas esperando</em> = <em>hace dos horas que espero</em>. The first is more common in speech; the second is tidier in writing.' }
        },
        {
          h: 'seguir and ir: continuing against changing',
          p: ['<em>Seguir</em> plus gerund says something has not stopped. <em>Ir</em> plus gerund says something is happening gradually, and it often carries a hint of progress or of inevitability.'],
          examples: [
            ['<strong>Sigue lloviendo</strong> desde ayer.', 'It has been raining since yesterday.'],
            ['<strong>Sigo pensando</strong> que es un error.', 'I still think it is a mistake.'],
            ['<strong>Voy entendiendo</strong> la gramática poco a poco.', 'I am gradually understanding the grammar.'],
            ['<strong>Vamos mejorando</strong>, pero despacio.', 'We are improving, but slowly.'],
            ['<strong>Va haciéndose</strong> más difícil.', 'It is getting harder and harder.'],
            ['<strong>Acabó aceptando</strong> el trabajo.', 'He ended up accepting the job.']
          ]
        },
        {
          h: 'Pronouns and the gerund',
          p: ['With a gerund periphrasis, the pronoun goes before the auxiliary or attaches to the gerund, and attaching it usually adds an accent.'],
          examples: [
            ['<strong>Lo estoy leyendo</strong>. / <strong>Estoy leyéndolo</strong>.', 'I am reading it.'],
            ['<strong>Me estoy duchando</strong>. / <strong>Estoy duchándome</strong>.', 'I am having a shower.'],
            ['<strong>Se lo estoy diciendo</strong>. / <strong>Estoy diciéndoselo</strong>.', 'I am telling him it.'],
            ['<strong>Lo sigo haciendo</strong>. / <strong>Sigo haciéndolo</strong>.', 'I keep doing it.']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['Llevo toda la semana con dolor de cabeza.', 'I have had a headache all week.'],
            ['Sigue viviendo en el mismo piso.', 'He still lives in the same flat.'],
            ['Poco a poco voy recordando el vocabulario.', 'Little by little I am remembering the vocabulary.'],
            ['Llevábamos media hora andando cuando empezó a llover.', 'We had been walking for half an hour when it started to rain.'],
            ['Acabaron comprando la casa.', 'They ended up buying the house.'],
            ['Continúa lloviendo sin parar.', 'It is still raining without stopping.']
          ]
        }
      ],
      vocab: [
        { es: 'seguir', en: 'to continue, to keep' },
        { es: 'llevar', en: 'to carry; llevar + time + gerundio = to have been doing' },
        { es: 'poco a poco', en: 'little by little' },
        { es: 'mejorar', en: 'to improve' },
        { es: 'sin parar', en: 'without stopping' },
        { es: 'el dolor de cabeza', en: 'the headache' },
        { es: 'ducharse', en: 'to have a shower' },
        { es: 'recordar', en: 'to remember' }
      ],
      ex: [
        { q: 'Complete: ___ dos horas esperando. (llevar)', opts: ['Llevo', 'Llevo de', 'He llevado', 'Llevar'], a: 0, e: 'Llevo dos horas esperando.' },
        { q: 'Complete: ___ dos horas esperando cuando llegó. (llevar, imperfect)', opts: ['Llevaba', 'Llevé', 'Llevo', 'Llevaré'], a: 0, e: 'Llevaba.' },
        { q: 'Complete: ___ lloviendo desde ayer. (seguir)', opts: ['Sigue', 'Sigo', 'Seguir', 'Seguido'], a: 0, e: 'Sigue lloviendo.' },
        { q: 'Complete: ___ entendiendo la gramática poco a poco. (ir)', opts: ['Voy', 'Vengo', 'Sigo', 'Estoy de'], a: 0, e: 'Voy entendiendo.' },
        { q: 'Complete: ___ aceptando el trabajo. (acabar)', opts: ['Acabó', 'Acababa', 'Acaba de', 'Acabando'], a: 0, e: 'Acabó aceptando.' },
        { q: 'Which periphrasis says how long something has been going on?', opts: ['llevar + tiempo + gerundio', 'estar + gerundio', 'ir + gerundio', 'acabar + gerundio'], a: 0, e: 'Llevar + time.' },
        { q: 'Complete: ___ viviendo aquí un año. (llevar)', opts: ['Llevamos', 'Llevamos de', 'Hemos llevado', 'Llevar'], a: 0, e: 'Llevamos.' },
        { q: 'Complete: Lo estoy ___. (leer)', opts: ['leyendo', 'leer', 'leído', 'leo'], a: 0, e: 'Leyendo.' },
        { q: 'Complete: Estoy ___. (ducharse, yo)', opts: ['duchándome', 'me duchando', 'ducharme', 'duchado'], a: 0, e: 'Duchándome.' },
        { q: 'What does <em>va haciéndose más difícil</em> mean?', opts: ['it is getting harder and harder', 'it has become difficult', 'it was difficult', 'it will be difficult'], a: 0, e: 'Gradual change.' },
        { q: 'Complete: ___ mejorando, pero despacio. (ir)', opts: ['Vamos', 'Veníamos', 'Seguimos de', 'Estamos de'], a: 0, e: 'Vamos mejorando.' },
        { q: 'Does the gerund change for person?', opts: ['no, never', 'yes, always', 'only in the plural', 'only with reflexive verbs'], a: 0, e: 'It never changes.' },
        { q: 'Complete: Sigo ___ que es un error. (pensar)', opts: ['pensando', 'pensar', 'pensado', 'pienso'], a: 0, e: 'Pensando.' },
        { q: 'Complete: ___ toda la semana con dolor de cabeza. (llevar)', opts: ['Llevo', 'Llevo de', 'He llevado', 'Llevar'], a: 0, e: 'Llevo.' },
        { q: 'What does <em>acabaron comprando la casa</em> mean?', opts: ['they ended up buying the house', 'they finished buying the house', 'they have just bought the house', 'they stopped buying the house'], a: 0, e: 'They ended up buying it.' },
        { q: 'Complete: Lo ___ haciendo. (seguir)', opts: ['sigo', 'sigo de', 'sigo a', 'siguiente'], a: 0, e: 'Lo sigo haciendo.' },
        { q: 'Complete: ___ lloviendo sin parar. (continuar)', opts: ['Continúa', 'Continúo', 'Continuar', 'Continuado'], a: 0, e: 'Continúa.' },
        { q: 'Complete: Poco a poco ___ recordando el vocabulario. (ir)', opts: ['voy', 'vengo', 'sigo', 'estoy de'], a: 0, e: 'Voy recordando.' },
        { q: 'Complete: Se lo estoy ___. (decir)', opts: ['diciendo', 'decir', 'dicho', 'digo'], a: 0, e: 'Diciendo.' },
        { q: 'Which is the same as <em>llevo dos horas esperando</em>?', opts: ['hace dos horas que espero', 'espero desde dos horas', 'llevo dos horas esperar', 'he esperado dos horas que'], a: 0, e: 'Hace dos horas que espero.' }
      ]
    }
  ]
};
