export default {
  n: 2,
  name: 'Nobody in particular',
  es: 'La impersonalidad y la pasiva',
  color: 'blue',
  tint: 'rgba(43,86,127,.12)',
  blurb: 'Spanish prefers not to name the doer. This unit gives you the four ways it does that: se impersonal, se passive, the passive with ser, and the reporting formulas that keep the source vague on purpose.',
  lessons: [
    /* ---------------------------------------------------------------- b2-05 */
    {
      slug: 'b2-05',
      title: 'se impersonal: how it is done here',
      es: 'El se impersonal',
      mins: 24,
      can: [
        'Say what people do in general without naming anyone',
        'Keep the verb in the third person singular',
        'Use it for rules, customs and instructions',
        'Tell it apart from the passive se at a glance'
      ],
      video: { id: 'bWU_lvuUXrU', title: 'How to use Impersonal Se / Passive Se in Spanish', channel: 'Señor Jordan', len: '10 min' },
      sections: [
        {
          h: 'A subject that is everyone and no one',
          p: [
            'English uses <em>you</em>, <em>one</em>, <em>they</em> or a passive to avoid naming the doer: you can\'t park here, they say it is going to rain. Spanish uses <em>se</em> and a third person verb.',
            'The verb stays singular, because there is no real subject: <em>se puede aparcar aquí</em>, <em>se dice que va a llover</em>.'
          ],
          table: {
            head: ['Spanish', 'English', 'Where you hear it'],
            rows: [
              ['<strong>Se</strong> habla español.', 'Spanish is spoken (here).', 'signs, shops'],
              ['<strong>Se</strong> come muy bien aquí.', 'You eat very well here.', 'recommendations'],
              ['<strong>Se</strong> puede aparcar en la calle.', 'You can park in the street.', 'instructions'],
              ['<strong>Se</strong> prohíbe fumar.', 'Smoking is prohibited.', 'rules'],
              ['<strong>Se</strong> trabaja mejor por la mañana.', 'One works better in the morning.', 'general statements'],
              ['<strong>Se</strong> dice que va a llover.', 'They say it is going to rain.', 'rumour']
            ]
          },
          note: { kind: 'tip', title: 'The test', body: 'If you could add <em>la gente</em> or <em>uno</em> and the sentence would still make sense, it is impersonal se. <em>Se come bien</em> = la gente come bien aquí.' }
        },
        {
          h: 'With a direct object it becomes personal',
          p: [
            'When a specific person is the object, Spanish adds <em>a</em> and the verb can go plural: <em>se vio a los ladrones</em>, the thieves were seen. That is the personal <em>a</em> doing its usual job.',
            'For things, no <em>a</em> and the verb stays singular: <em>se venden pisos</em> is the passive se, which comes next.'
          ],
          table: {
            head: ['Form', 'Example', 'Meaning'],
            rows: [
              ['se + singular verb', 'Se busca camarero.', 'A waiter is wanted.'],
              ['se + plural verb, things', 'Se venden pisos.', 'Flats for sale.'],
              ['se + a + person', 'Se despidió a dos empleados.', 'Two employees were dismissed.'],
              ['se + plural, people, no a', 'Se buscan traductores.', 'Translators wanted.']
            ]
          }
        },
        {
          h: 'The formulas you will use',
          p: ['Impersonal se is how Spanish writes instructions, rules and public notices. These are the ones worth having automatic.'],
          examples: [
            ['<strong>Se ruega</strong> silencio.', 'Silence is requested.'],
            ['<strong>Se prohíbe</strong> la entrada a menores.', 'Under-18s are not admitted.'],
            ['<strong>No se permite</strong> el paso.', 'No entry.'],
            ['<strong>Se vende</strong> piso en el centro.', 'Flat for sale in the centre.'],
            ['<strong>Se necesita</strong> gente con experiencia.', 'People with experience needed.'],
            ['<strong>Se recomienda</strong> reservar con antelación.', 'Booking in advance is recommended.']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['En esta oficina se trabaja con cita previa.', 'In this office you work by appointment.'],
            ['Aquí no se fuma, ni en la terraza.', 'You do not smoke here, not even on the terrace.'],
            ['Se dice que el edificio está en venta.', 'They say the building is for sale.'],
            ['Se vive muy bien en este barrio.', 'One lives very well in this neighbourhood.'],
            ['Se entra por la puerta de atrás.', 'You go in through the back door.'],
            ['Se cobra por adelantado, ¿de acuerdo?', 'Payment is taken in advance, agreed?']
          ]
        }
      ],
      vocab: [
        { es: 'prohibir', en: 'to prohibit' },
        { es: 'rogar', en: 'to request' },
        { es: 'permitir', en: 'to allow' },
        { es: 'la cita previa', en: 'the prior appointment' },
        { es: 'el camarero', en: 'the waiter' },
        { es: 'el empleado', en: 'the employee' },
        { es: 'el ladrón', en: 'the thief' },
        { es: 'la antelación', en: 'advance (time)' },
        { es: 'por adelantado', en: 'in advance (payment)' },
        { es: 'la terraza', en: 'the terrace' },
        { es: 'el barrio', en: 'the neighbourhood' }
      ],
      ex: [
        { q: 'Complete: Aquí ___ español. (hablar)', opts: ['se habla', 'se hablan', 'habla', 'se hablan español'], a: 0, e: 'Singular: se habla.' },
        { q: 'Complete: ___ muy bien en ese restaurante. (comer)', opts: ['Se come', 'Se comen', 'Come', 'Se comer'], a: 0, e: 'Se come.' },
        { q: 'Complete: No ___ fumar aquí. (permitir)', opts: ['se permite', 'se permiten', 'permite', 'se permiten fumar'], a: 0, e: 'Se permite.' },
        { q: 'Complete: ___ pisos en el centro. (vender)', opts: ['Se venden', 'Se vende', 'Venden', 'Se vender'], a: 0, e: 'Plural thing: se venden.' },
        { q: 'What does <em>se busca camarero</em> mean?', opts: ['a waiter is wanted', 'he looks for a waiter', 'the waiter is looked for', 'you look for the waiter'], a: 0, e: 'A waiter is wanted.' },
        { q: 'Which sentence is impersonal se?', opts: ['Se trabaja mejor por la mañana.', 'Se lavó las manos.', 'Se fue sin decir nada.', 'Se lo dije ayer.'], a: 0, e: 'No real subject.' },
        { q: 'Complete: ___ dice que va a llover. (decir)', opts: ['Se', 'Le', 'Lo', 'Es'], a: 0, e: 'Se dice.' },
        { q: 'Complete: ___ ruega silencio. (rogar)', opts: ['Se', 'Le', 'Es', 'Hay'], a: 0, e: 'Se ruega.' },
        { q: 'Complete: ___ necesita gente con experiencia. (necesitar)', opts: ['Se', 'Es', 'Hay', 'Le'], a: 0, e: 'Se necesita.' },
        { q: 'Complete: ___ recomienda reservar. (recomendar)', opts: ['Se', 'Es', 'Le', 'Hay'], a: 0, e: 'Se recomienda.' },
        { q: 'Why does the verb stay singular in <em>se come bien</em>?', opts: ['there is no real subject', 'the subject is singular', 'it is a command', 'it is formal'], a: 0, e: 'No real subject.' },
        { q: 'Complete: ___ despidió a dos empleados. (despedir)', opts: ['Se', 'Le', 'Es', 'Hay'], a: 0, e: 'Se despidió a dos empleados.' },
        { q: 'Complete: No ___ permite el paso. (permitir)', opts: ['se', 'es', 'hay', 'le'], a: 0, e: 'Se permite.' },
        { q: 'Complete: ___ vive muy bien en este barrio. (vivir)', opts: ['Se', 'Es', 'Hay', 'Le'], a: 0, e: 'Se vive.' },
        { q: 'Complete: ___ entra por la puerta de atrás. (entrar)', opts: ['Se', 'Es', 'Le', 'Hay'], a: 0, e: 'Se entra.' },
        { q: 'Complete: ___ cobra por adelantado. (cobrar)', opts: ['Se', 'Es', 'Hay', 'Le'], a: 0, e: 'Se cobra.' },
        { q: 'Which is a public notice?', opts: ['Se prohíbe la entrada.', 'Prohíbo la entrada.', 'Prohíben la entrada.', 'Prohibido entrar tú.'], a: 0, e: 'Se prohíbe.' },
        { q: 'Complete: En esta oficina ___ con cita previa. (trabajar)', opts: ['se trabaja', 'se trabajan', 'trabaja', 'se trabajar'], a: 0, e: 'Se trabaja.' },
        { q: 'What does <em>se ruega</em> mean?', opts: ['you are requested', 'I request', 'it is requested that you leave', 'they request it'], a: 0, e: 'You are requested.' },
        { q: 'Complete: Aquí no ___ en la terraza. (fumar)', opts: ['se fuma', 'se fuman', 'fuma', 'se fumar'], a: 0, e: 'Se fuma.' }
      ]
    },
    /* ---------------------------------------------------------------- b2-06 */
    {
      slug: 'b2-06',
      title: 'se passive: it was built, it was sold',
      es: 'La pasiva refleja',
      mins: 22,
      can: [
        'Turn an active sentence into a se passive',
        'Agree the verb with the thing, not with the doer',
        'Choose between the se passive and the passive with ser',
        'Recognise when Spanish would rather not use a passive at all'
      ],
      video: { id: 'HysTSo4-3KE', title: 'How to Use SE in Spanish | 6 Must-Know Uses', channel: 'Spanglish con Ana', len: '12 min' },
      sections: [
        {
          h: 'The passive Spanish actually uses',
          p: [
            'Where English writes <em>the bridge was built in 1990</em>, Spanish normally writes <em>el puente se construyó en 1990</em>. The thing becomes the subject, the doer disappears, and <em>se</em> carries the passive meaning.',
            'The verb agrees with the thing, not with any doer: <em>se construyeron dos puentes</em>.'
          ],
          table: {
            head: ['Active', 'se passive'],
            rows: [
              ['Construyeron el puente en 1990.', 'El puente <strong>se construyó</strong> en 1990.'],
              ['Vendieron todos los pisos.', 'Todos los pisos <strong>se vendieron</strong>.'],
              ['Publicaron los resultados ayer.', 'Los resultados <strong>se publicaron</strong> ayer.'],
              ['Sirven el desayuno hasta las once.', 'El desayuno <strong>se sirve</strong> hasta las once.'],
              ['Hablan dos idiomas en esa oficina.', 'En esa oficina <strong>se hablan</strong> dos idiomas.']
            ]
          }
        },
        {
          h: 'The agreement is the whole trick',
          p: ['The verb follows the thing. Singular thing, singular verb. Plural thing, plural verb. This is where most errors happen, because English does not change anything.'],
          table: {
            head: ['Right', 'Wrong', 'Why'],
            rows: [
              ['Se venden pisos.', 'Se vende pisos.', 'Pisos is plural.'],
              ['Se construyeron dos puentes.', 'Se construyó dos puentes.', 'Dos puentes is plural.'],
              ['Se habla inglés.', 'Se hablan inglés.', 'One language: singular.'],
              ['Se hablan dos idiomas.', 'Se habla dos idiomas.', 'Two languages: plural.']
            ]
          }
        },
        {
          h: 'se passive against passive with ser',
          p: [
            'Both exist, and the choice is one of register and of whether you want the doer. The <em>se</em> passive hides the doer completely; the <em>ser</em> passive can name it with <em>por</em>.',
            'In everyday speech the <em>se</em> passive wins almost every time. The <em>ser</em> passive belongs to news, reports and formal writing.'
          ],
          table: {
            head: ['se passive', 'ser passive'],
            rows: [
              ['La novela <strong>se publicó</strong> en 2019.', 'La novela <strong>fue publicada</strong> por una editorial pequeña.'],
              ['El acuerdo <strong>se firmó</strong> ayer.', 'El acuerdo <strong>fue firmado</strong> por los dos ministros.'],
              ['La casa <strong>se construyó</strong> en 1920.', 'La casa <strong>fue construida</strong> por un arquitecto famoso.']
            ]
          },
          note: { kind: 'tip', title: 'When in doubt, use se', body: 'If you cannot name the doer and you are speaking, the se passive is always safe. If you are writing a report and the doer matters, use ser plus por.' }
        },
        {
          h: 'In use',
          examples: [
            ['El edificio se construyó en los años sesenta.', 'The building was built in the sixties.'],
            ['Se cancelaron todos los vuelos por la nieve.', 'All flights were cancelled because of the snow.'],
            ['Ese vino se produce en la Rioja.', 'That wine is produced in Rioja.'],
            ['Las solicitudes se presentan en la oficina.', 'Applications are submitted at the office.'],
            ['Se han perdido las llaves otra vez.', 'The keys have been lost again.'],
            ['La noticia se publicó sin confirmar.', 'The news was published without being confirmed.']
          ]
        }
      ],
      vocab: [
        { es: 'construir', en: 'to build' },
        { es: 'publicar', en: 'to publish' },
        { es: 'firmar', en: 'to sign' },
        { es: 'cancelar', en: 'to cancel' },
        { es: 'el vuelo', en: 'the flight' },
        { es: 'la nieve', en: 'the snow' },
        { es: 'la solicitud', en: 'the application' },
        { es: 'presentar', en: 'to submit, to present' },
        { es: 'producir', en: 'to produce' },
        { es: 'la editorial', en: 'the publisher' },
        { es: 'el ministro', en: 'the minister' }
      ],
      ex: [
        { q: 'Complete: El puente ___ en 1990. (construir)', opts: ['se construyó', 'se construyeron', 'construyó', 'fue construyó'], a: 0, e: 'Singular thing: se construyó.' },
        { q: 'Complete: Todos los pisos ___ el año pasado. (vender)', opts: ['se vendieron', 'se vendió', 'vendieron', 'se vende'], a: 0, e: 'Plural: se vendieron.' },
        { q: 'Complete: ___ dos idiomas en esa oficina. (hablar)', opts: ['Se hablan', 'Se habla', 'Hablan', 'Se habló'], a: 0, e: 'Two languages: se hablan.' },
        { q: 'Complete: El desayuno ___ hasta las once. (servir)', opts: ['se sirve', 'se sirven', 'sirve', 'se sirvió'], a: 0, e: 'Singular: se sirve.' },
        { q: 'Which is correct?', opts: ['Se venden pisos.', 'Se vende pisos.', 'Se venden piso.', 'Vende pisos se.'], a: 0, e: 'Se venden pisos.' },
        { q: 'Complete: Las solicitudes ___ en la oficina. (presentar)', opts: ['se presentan', 'se presenta', 'presentan', 'se presentó'], a: 0, e: 'Se presentan.' },
        { q: 'Complete: Se ___ todos los vuelos por la nieve. (cancelar)', opts: ['cancelaron', 'canceló', 'cancelan', 'cancela'], a: 0, e: 'Cancelaron.' },
        { q: 'Which passive hides the doer completely?', opts: ['the se passive', 'the ser passive', 'the estar passive', 'the active'], a: 0, e: 'The se passive.' },
        { q: 'Complete: La novela ___ por una editorial pequeña. (publicar, ser passive)', opts: ['fue publicada', 'se publicó', 'fue publicado', 'se publicaron'], a: 0, e: 'Fue publicada: agrees with novela.' },
        { q: 'Complete: Ese vino ___ en la Rioja. (producir)', opts: ['se produce', 'se producen', 'produce', 'se produjo ayer'], a: 0, e: 'Se produce.' },
        { q: 'Which is the more usual choice in speech?', opts: ['se passive', 'ser passive', 'estar passive', 'no passive'], a: 0, e: 'The se passive.' },
        { q: 'Complete: ___ han perdido las llaves. (haber)', opts: ['Se', 'Es', 'Le', 'Hay'], a: 0, e: 'Se han perdido.' },
        { q: 'What is wrong with <em>se vende pisos</em>?', opts: ['the verb should agree with pisos', 'nothing', 'it needs a preposition', 'it needs ser'], a: 0, e: 'Agreement: se venden pisos.' },
        { q: 'Complete: El acuerdo ___ ayer. (firmar)', opts: ['se firmó', 'se firmaron', 'firmó', 'fue firmó'], a: 0, e: 'Se firmó.' },
        { q: 'Complete: La casa ___ en 1920. (construir)', opts: ['se construyó', 'se construyeron', 'construyó', 'se construía'], a: 0, e: 'Se construyó.' },
        { q: 'Which sentence uses the ser passive?', opts: ['La casa fue construida por un arquitecto.', 'La casa se construyó en 1920.', 'La casa está construida.', 'Construyeron la casa.'], a: 0, e: 'Fue construida por.' },
        { q: 'Complete: La noticia ___ sin confirmar. (publicar)', opts: ['se publicó', 'se publicaron', 'publicó', 'fue publicó'], a: 0, e: 'Se publicó.' },
        { q: 'In the se passive, the verb agrees with:', opts: ['the thing', 'the doer', 'nothing', 'the speaker'], a: 0, e: 'The thing.' },
        { q: 'Complete: En esa tienda ___ ropa de segunda mano. (vender)', opts: ['se vende', 'se venden', 'vende', 'se vendió'], a: 0, e: 'Ropa is singular: se vende.' },
        { q: 'Complete: ___ construyeron tres puentes nuevos. (se)', opts: ['Se', 'Es', 'Le', 'Hay'], a: 0, e: 'Se construyeron.' }
      ]
    },
    /* ---------------------------------------------------------------- b2-07 */
    {
      slug: 'b2-07',
      title: 'ser and estar with the participle',
      es: 'La pasiva con ser y estar',
      mins: 24,
      can: [
        'Build the passive with ser and name the doer with por',
        'Use estar plus participle for a resulting state',
        'Tell an action from a result',
        'Recognise where Spanish avoids the passive entirely'
      ],
    video: { id: 'Tq8LwE8MS3k', title: "Using PAST PARTICIPLES as ADJECTIVES in Spanish", channel: "MaestroKaplan", len: '12 min' },
      sections: [
        {
          h: 'The full passive: ser plus participle plus por',
          p: [
            'This is the passive you were probably taught first: <em>la casa fue construida por mi abuelo</em>. The participle agrees with the subject, and <em>por</em> introduces the doer.',
            'It is correct and it is used, but mostly in writing and journalism. In speech, Spanish reaches for the <em>se</em> passive or simply turns the sentence around.'
          ],
          table: {
            head: ['Tense', 'Example'],
            rows: [
              ['present', 'La puerta <strong>es cerrada</strong> por el portero a las diez.'],
              ['preterite', 'El cuadro <strong>fue pintado</strong> en 1889.'],
              ['imperfect', 'La casa <strong>era limpiada</strong> todos los días.'],
              ['perfect', 'La ley <strong>ha sido aprobada</strong> hoy.'],
              ['future', 'El proyecto <strong>será presentado</strong> en marzo.']
            ]
          }
        },
        {
          h: 'The result: estar plus participle',
          p: [
            '<em>Estar</em> plus a participle does not describe an action; it describes the state the action left behind. <em>La puerta está cerrada</em> means the door is shut, not that somebody shuts it.',
            'This is the distinction that English hides and Spanish insists on.'
          ],
          table: {
            head: ['Action: ser', 'Result: estar'],
            rows: [
              ['La puerta <strong>es cerrada</strong> a las diez.', 'La puerta <strong>está cerrada</strong>.'],
              ['El cuadro <strong>fue pintado</strong> en 1889.', 'El cuadro <strong>está pintado</strong> a mano.'],
              ['La tienda <strong>fue abierta</strong> en 1990.', 'La tienda <strong>está abierta</strong>.'],
              ['La mesa <strong>fue puesta</strong> por el camarero.', 'La mesa <strong>está puesta</strong>.']
            ]
          },
          note: { kind: 'tip', title: 'The one-question test', body: 'Is the sentence about what happened, or about how things are now? What happened: ser (or the se passive). How things are: estar.' }
        },
        {
          h: 'Adjectives that were participles',
          p: ['Many participles have become ordinary adjectives, and with <em>estar</em> they describe states: <em>cansado</em>, <em>preocupado</em>, <em>cerrado</em>, <em>roto</em>, <em>aburrido</em>, <em>interesado</em>. Some of them also exist with <em>ser</em>, with a different meaning.'],
          table: {
            head: ['With estar', 'With ser'],
            rows: [
              ['Está aburrido. — He is bored.', 'Es aburrido. — He is boring.'],
              ['Está interesado. — He is interested.', 'Es interesado. — He is self-interested.'],
              ['Está cansado. — He is tired.', 'Es cansado. — He is tiring (rare).'],
              ['Está listo. — He is ready.', 'Es listo. — He is clever.']
            ]
          }
        },
        {
          h: 'When Spanish refuses the passive',
          p: [
            'Many English passives have no natural Spanish passive. Spanish turns them round: <em>me robaron la cartera</em>, not the wallet was stolen by them; <em>le rompieron el brazo</em>, not his arm was broken.',
            'If you find yourself building a passive with an unknown doer, ask whether the <em>se</em> passive or an active sentence with an impersonal third person plural would be more natural. It almost always would.'
          ],
          examples: [
            ['<strong>Me robaron</strong> el móvil en el metro.', 'My phone was stolen on the metro.'],
            ['<strong>Le rompieron</strong> el brazo jugando.', 'His arm was broken playing.'],
            ['<strong>Nos cancelaron</strong> el vuelo.', 'Our flight was cancelled.'],
            ['<strong>Se canceló</strong> el vuelo.', 'The flight was cancelled.']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['La catedral fue construida en el siglo XIII.', 'The cathedral was built in the 13th century.'],
            ['La catedral está construida sobre una mezquita.', 'The cathedral is built on top of a mosque.'],
            ['El informe ha sido revisado por dos expertos.', 'The report has been reviewed by two experts.'],
            ['El informe ya está revisado.', 'The report is already reviewed.'],
            ['Las medidas serán anunciadas mañana.', 'The measures will be announced tomorrow.'],
            ['Las medidas ya están anunciadas en la web.', 'The measures are already announced on the website.']
          ]
        }
      ],
      vocab: [
        { es: 'el portero', en: 'the doorman, the goalkeeper' },
        { es: 'el cuadro', en: 'the painting' },
        { es: 'aprobar una ley', en: 'to pass a law' },
        { es: 'la medida', en: 'the measure' },
        { es: 'anunciar', en: 'to announce' },
        { es: 'el experto', en: 'the expert' },
        { es: 'la cartera', en: 'the wallet' },
        { es: 'robar', en: 'to steal' },
        { es: 'el brazo', en: 'the arm' },
        { es: 'la mezquita', en: 'the mosque' },
        { es: 'listo', en: 'ready; clever' }
      ],
      ex: [
        { q: 'Complete: La catedral ___ en el siglo XIII. (construir, ser)', opts: ['fue construida', 'fue construido', 'se construyó', 'está construida'], a: 0, e: 'Ser passive, agreeing with catedral.' },
        { q: 'Complete: La puerta ___ cerrada. (estar)', opts: ['está', 'es', 'fue', 'se'], a: 0, e: 'A state: está.' },
        { q: 'Complete: La puerta ___ cerrada a las diez por el portero. (ser)', opts: ['es', 'está', 'fue se', 'hay'], a: 0, e: 'An action with a doer: es.' },
        { q: 'What does <em>está aburrido</em> mean?', opts: ['he is bored', 'he is boring', 'he was bored', 'he will be bored'], a: 0, e: 'Bored.' },
        { q: 'What does <em>es aburrido</em> mean?', opts: ['he is boring', 'he is bored', 'he is tired', 'he is fun'], a: 0, e: 'Boring.' },
        { q: 'Complete: El informe ya ___ revisado. (estar)', opts: ['está', 'es', 'fue', 'ha'], a: 0, e: 'A result: está.' },
        { q: 'Complete: El informe ___ revisado por dos expertos. (ser, perfect)', opts: ['ha sido', 'está', 'se ha', 'fue estar'], a: 0, e: 'Ha sido revisado.' },
        { q: 'Complete: Las medidas ___ anunciadas mañana. (ser)', opts: ['serán', 'están', 'se serán', 'fueron'], a: 0, e: 'Serán.' },
        { q: 'Which describes a result?', opts: ['La tienda está abierta.', 'La tienda fue abierta en 1990.', 'La tienda se abrió ayer.', 'Abrieron la tienda.'], a: 0, e: 'Está abierta.' },
        { q: 'How does Spanish usually render <em>my phone was stolen</em>?', opts: ['Me robaron el móvil.', 'Mi móvil fue robado por ellos.', 'Se robó mi móvil por ellos.', 'Mi móvil está robado.'], a: 0, e: 'Active with an impersonal they.' },
        { q: 'Complete: ___ rompieron el brazo jugando. (le)', opts: ['Le', 'Se', 'Lo', 'Es'], a: 0, e: 'Le rompieron.' },
        { q: 'What does <em>es listo</em> mean?', opts: ['he is clever', 'he is ready', 'he is quick', 'he is finished'], a: 0, e: 'Clever.' },
        { q: 'What does <em>está listo</em> mean?', opts: ['he is ready', 'he is clever', 'he is done for', 'he is smart'], a: 0, e: 'Ready.' },
        { q: 'Complete: La mesa ya ___ puesta. (estar)', opts: ['está', 'es', 'fue', 'ha'], a: 0, e: 'Está puesta.' },
        { q: 'Complete: La ley ___ aprobada hoy. (ser, perfect)', opts: ['ha sido', 'está', 'se ha', 'fue estar'], a: 0, e: 'Ha sido aprobada.' },
        { q: 'Which is the ser passive?', opts: ['El cuadro fue pintado en 1889.', 'El cuadro está pintado a mano.', 'El cuadro se pintó en 1889.', 'Pintaron el cuadro.'], a: 0, e: 'Fue pintado.' },
        { q: 'Complete: La catedral ___ sobre una mezquita. (estar)', opts: ['está construida', 'fue construida', 'se construyó', 'es construida'], a: 0, e: 'Está construida.' },
        { q: 'What does <em>nos cancelaron el vuelo</em> mean?', opts: ['our flight was cancelled', 'we cancelled the flight', 'the flight cancelled us', 'we were cancelled'], a: 0, e: 'Our flight was cancelled.' },
        { q: 'Which form introduces the doer in a ser passive?', opts: ['por', 'para', 'de', 'con'], a: 0, e: 'Por.' },
        { q: 'Complete: El proyecto ___ presentado en marzo. (ser, future)', opts: ['será', 'está', 'se será', 'fue'], a: 0, e: 'Será presentado.' }
      ]
    },
    /* ---------------------------------------------------------------- b2-08 */
    {
      slug: 'b2-08',
      title: 'It is said that: keeping the source vague',
      es: 'Se dice que, al parecer, según',
      mins: 22,
      esVideo: true,
      can: [
        'Report a claim without naming who made it',
        'Use se dice que, dicen que, al parecer and según with the right mood',
        'Use presuntamente and supuestamente in the register they belong to',
        'Recognise the hedges of journalism and of gossip'
      ],
      video: { id: 'ezApuz27e_M', title: 'How to express impersonality in Spanish: se impersonal', channel: 'María Ortega García', len: '9 min' },
      sections: [
        {
          h: 'Four ways to say they say',
          p: ['Spanish has a whole ladder of vagueness, and each rung belongs to a different register: from gossip to a news report to a court document.'],
          table: {
            head: ['Expression', 'Register', 'Example'],
            rows: [
              ['dicen que', 'conversation', '<strong>Dicen que</strong> se mudan.'],
              ['se dice que', 'neutral, slightly formal', '<strong>Se dice que</strong> va a dimitir.'],
              ['al parecer', 'news, formal', '<strong>Al parecer</strong>, no había nadie.'],
              ['según + source', 'news, with a named source', '<strong>Según</strong> fuentes del ministerio, ...'],
              ['presuntamente', 'legal and journalistic', 'El <strong>presuntamente</strong> implicado declaró.'],
              ['supuestamente', 'neutral, sceptical', '<strong>Supuestamente</strong> llegó a las ocho.'],
              ['al parecer de…', 'rare, careful', 'A mi parecer, no es cierto.']
            ]
          },
          note: { kind: 'warn', title: 'Al parecer takes no que', body: '<em>Al parecer</em> is followed directly by the clause: <em>al parecer, no había nadie</em>. Writing <em>al parecer que</em> is a common learner error.' }
        },
        {
          h: 'Which mood follows',
          p: [
            'The mood follows the same logic as everything else. If the speaker presents the claim as something they hold to be true, the indicative. If they distance themselves from it, the subjunctive can appear.',
            '<em>Se dice que va a dimitir</em> reports the rumour as content. <em>No se dice que vaya a dimitir</em> denies it, and the mood flips.'
          ],
          table: {
            head: ['Sentence', 'Mood', 'Why'],
            rows: [
              ['Dicen que <strong>se mudan</strong>.', 'indicative', 'reporting the claim'],
              ['Se dice que <strong>va</strong> a dimitir.', 'indicative', 'reporting the claim'],
              ['No se dice que <strong>vaya</strong> a dimitir.', 'subjunctive', 'denying the claim'],
              ['Parece que <strong>está</strong> bien.', 'indicative', 'it seems so'],
              ['No parece que <strong>esté</strong> bien.', 'subjunctive', 'it does not seem so'],
              ['Es posible que <strong>haya</strong> dimitido.', 'subjunctive', 'possibility']
            ]
          }
        },
        {
          h: 'according to',
          p: ['<em>Según</em> is followed by a noun or a clause with the indicative, never by <em>que</em> plus a verb in the same way as <em>según que</em>. The common patterns are worth learning as blocks.'],
          examples: [
            ['<strong>Según</strong> el periódico, la reunión fue tensa.', 'According to the paper, the meeting was tense.'],
            ['<strong>Según</strong> lo que me contaron, se marchó enfadado.', 'According to what they told me, he left angry.'],
            ['<strong>Según</strong> parece, no van a venir.', 'Apparently, they are not coming.'],
            ['<strong>Según</strong> mis fuentes, la cifra es otra.', 'According to my sources, the figure is different.']
          ]
        },
        {
          h: 'The hedging that keeps you safe',
          p: ['At B2 you need to be able to report a claim without endorsing it. These are the phrases that do that job, and they are the difference between sounding naive and sounding careful.'],
          examples: [
            ['<strong>Al parecer</strong>, el accidente se produjo de noche.', 'Apparently, the accident happened at night.'],
            ['<strong>Al parecer</strong>, no había nadie en el edificio.', 'Apparently, there was nobody in the building.'],
            ['<strong>Supuestamente</strong>, el pago se hizo en marzo.', 'Supposedly, the payment was made in March.'],
            ['<strong>Presuntamente</strong>, hubo irregularidades en el contrato.', 'Allegedly, there were irregularities in the contract.'],
            ['<strong>Al parecer de algunos</strong>, la decisión fue prematura.', 'In the view of some, the decision was premature.']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['Se dice que el edificio está en venta, pero nadie lo confirma.', 'They say the building is for sale, but nobody confirms it.'],
            ['Al parecer, la reunión se canceló por la mañana.', 'Apparently, the meeting was cancelled in the morning.'],
            ['Según fuentes del hospital, el paciente está estable.', 'According to hospital sources, the patient is stable.'],
            ['Dicen que va a nevar, pero no me lo creo.', 'They say it is going to snow, but I do not believe it.'],
            ['Supuestamente, el informe ya está terminado.', 'Supposedly, the report is already finished.'],
            ['No se dice que haya habido ningún problema.', 'There is no suggestion that there has been any problem.']
          ]
        }
      ],
      vocab: [
        { es: 'al parecer', en: 'apparently' },
        { es: 'según', en: 'according to' },
        { es: 'presuntamente', en: 'allegedly' },
        { es: 'supuestamente', en: 'supposedly' },
        { es: 'la fuente', en: 'the source' },
        { es: 'dimitir', en: 'to resign' },
        { es: 'el informe', en: 'the report' },
        { es: 'la cifra', en: 'the figure' },
        { es: 'el pago', en: 'the payment' },
        { es: 'la irregularidad', en: 'the irregularity' },
        { es: 'prematuro', en: 'premature' },
        { es: 'estable', en: 'stable' }
      ],
      ex: [
        { q: 'Complete: ___ que se mudan. (decir)', opts: ['Dicen', 'Dice', 'Se dice que dice', 'Dicen que dicen'], a: 0, e: 'Dicen que.' },
        { q: 'Complete: ___ dice que va a dimitir. (se)', opts: ['Se', 'Le', 'Es', 'Hay'], a: 0, e: 'Se dice.' },
        { q: 'Which is followed directly by the clause, with no que?', opts: ['al parecer', 'se dice', 'dicen', 'es posible'], a: 0, e: 'Al parecer.' },
        { q: 'Complete: Al parecer, no ___ nadie en el edificio. (haber)', opts: ['había', 'haya', 'habrá', 'hubiera'], a: 0, e: 'Había.' },
        { q: 'Complete: ___ el periódico, la reunión fue tensa. (según)', opts: ['Según', 'Según que', 'Según de', 'Según a'], a: 0, e: 'Según + noun.' },
        { q: 'Which word belongs to legal and journalistic register?', opts: ['presuntamente', 'quizá', 'igual', 'a lo mejor'], a: 0, e: 'Presuntamente.' },
        { q: 'Complete: No se dice que ___ (haber) ningún problema.', opts: ['haya', 'ha', 'hay', 'había'], a: 0, e: 'Denied claim: haya.' },
        { q: 'Complete: ___ parece, no van a venir. (según)', opts: ['Según', 'Al', 'Como', 'Tal'], a: 0, e: 'Según parece.' },
        { q: 'What does <em>supuestamente</em> suggest?', opts: ['the speaker does not vouch for it', 'the speaker confirms it', 'it is a legal fact', 'it is a rumour the speaker believes'], a: 0, e: 'Distance without denial.' },
        { q: 'Complete: ___ fuentes del hospital, el paciente está estable. (según)', opts: ['Según', 'Al', 'Por', 'Con'], a: 0, e: 'Según fuentes.' },
        { q: 'Complete: Se dice que el edificio ___ en venta. (estar)', opts: ['está', 'esté', 'estuviera', 'estará'], a: 0, e: 'Reporting a claim: está.' },
        { q: 'Which expression reports a rumour in conversation?', opts: ['dicen que', 'presuntamente', 'según fuentes', 'al parecer de'], a: 0, e: 'Dicen que.' },
        { q: 'Complete: ___ que va a nevar. (decir)', opts: ['Dicen', 'Dice', 'Se dicen', 'Dicen de'], a: 0, e: 'Dicen.' },
        { q: 'Complete: Presuntamente, ___ irregularidades en el contrato. (haber)', opts: ['hubo', 'haya', 'habrá', 'hubiera'], a: 0, e: 'Hubo.' },
        { q: 'What is wrong with <em>al parecer que no viene</em>?', opts: ['al parecer takes no que', 'the mood is wrong', 'it needs ser', 'nothing'], a: 0, e: 'No que after al parecer.' },
        { q: 'Complete: Según lo que me ___, se marchó enfadado. (contar, ellos)', opts: ['contaron', 'contaran', 'cuenten', 'contarán'], a: 0, e: 'Contaron.' },
        { q: 'Which is the most careful way to report an allegation?', opts: ['Presuntamente hubo irregularidades.', 'Hubo irregularidades.', 'Es seguro que hubo irregularidades.', 'Todos saben que hubo irregularidades.'], a: 0, e: 'Presuntamente.' },
        { q: 'Complete: ___ parece, la reunión se canceló. (al)', opts: ['Al', 'Según', 'Como', 'Tal'], a: 0, e: 'Al parecer.' },
        { q: 'Complete: No parece que ___ (estar, él) bien.', opts: ['esté', 'está', 'estuviera', 'estará'], a: 0, e: 'Esté.' },
        { q: 'Complete: Según mis ___, la cifra es otra. (fuente)', opts: ['fuentes', 'fuente', 'fuentes que', 'fuentes de'], a: 0, e: 'Fuentes.' }
      ]
    }
  ]
};
