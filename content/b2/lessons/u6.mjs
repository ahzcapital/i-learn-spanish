/* B2 unit 6: connectors, register and the written argument. */
export default {
  n: 6,
  name: 'Writing that holds together',
  es: 'Escribir con coherencia',
  color: 'blue',
  lessons: [
    {
      slug: 'b2-21',
      n: '21',
      title: 'contrast, addition and concession',
      es: 'Conectores de contraste',
      mins: 25,
      can: [
        'Contrast two ideas with the right connector',
        'Choose between pero, sino and sin embargo',
        'Concede a point and then take it back',
        'Punctuate a connector correctly'
      ],
      video: { id: '5W6YOn_MRww', title: 'STOP Saying PERO in Spanish! (and what to say instead)', channel: 'My Daily Spanish', len: '12 min' },
      sections: [
        {
          h: 'The three "buts"',
          p: [
            '<em>Pero</em> contrasts inside one sentence. <em>Sino</em> corrects a negative statement: it replaces what was denied. <em>Sin embargo</em> and <em>no obstante</em> open a new sentence and belong to writing.',
            'The test for <em>sino</em>: the first half must be negative, and the second half must supply the true alternative.'
          ],
          examples: [
            ['Es caro, **pero** vale la pena.', 'It is expensive, but it is worth it.'],
            ['No es caro, **sino** barato.', 'It is not expensive, but cheap.'],
            ['No es que no quiera, **sino que** no puedo.', 'It is not that I do not want to, it is that I cannot.'],
            ['El plan es ambicioso. **Sin embargo**, es viable.', 'The plan is ambitious. However, it is viable.'],
            ['La cifra bajó. **No obstante**, sigue siendo alta.', 'The figure fell. Nevertheless, it is still high.']
          ]
        },
        {
          h: 'Addition, in order of formality',
          table: {
            head: ['Connector', 'Register', 'Position'],
            rows: [
              ['y', 'any', 'inside the sentence'],
              ['también', 'any', 'inside, after the verb'],
              ['además', 'neutral', 'start of clause'],
              ['asimismo', 'formal, written', 'start of sentence'],
              ['por otro lado', 'neutral', 'start of sentence'],
              ['incluso', 'neutral', 'before the element it adds']
            ]
          },
          p: [
            '<em>Asimismo</em> is a writing word. In speech it sounds like a report being read aloud. <em>Además</em> does the same job and survives in conversation.'
          ]
        },
        {
          h: 'Concession: giving a point away',
          p: [
            '<em>Aunque</em> plus indicative concedes a fact; plus subjunctive it concedes a possibility. <em>Si bien</em> is the written equivalent of <em>aunque</em> with the indicative.',
            '<em>De todos modos</em>, <em>en cualquier caso</em> and <em>aun así</em> close the concession and return to your position. They are the workhorses of an argument.'
          ],
          examples: [
            ['**Aunque** es caro, lo compro.', 'Although it is expensive, I am buying it.'],
            ['**Aunque** sea caro, lo compraré.', 'Even if it is expensive, I will buy it.'],
            ['**Si bien** los datos son preliminares, apuntan a una mejora.', 'Although the data are preliminary, they point to an improvement.'],
            ['Es joven. **Aun así**, tiene experiencia.', 'He is young. Even so, he has experience.'],
            ['No tenemos presupuesto. **De todos modos**, vale la pena preguntar.', 'We have no budget. All the same, it is worth asking.']
          ]
        },
        {
          h: 'The punctuation trap',
          p: [
            '<em>Sin embargo</em>, <em>no obstante</em> and <em>asimismo</em> are followed by a comma when they open a sentence, and they cannot join two clauses with a comma alone.',
            '<em>Pero</em>, <em>sino</em> and <em>aunque</em> join inside the sentence with a comma before them, not after.'
          ],
          examples: [
            ['Es tarde. **Sin embargo**, seguimos.', 'It is late. However, we carry on.'],
            ['Es tarde, **pero** seguimos.', 'It is late, but we carry on.'],
            ['No es tarde, **sino** temprano.', 'It is not late, but early.']
          ]
        }
      ],
      vocab: [
        { es: 'sin embargo', en: 'however' },
        { es: 'no obstante', en: 'nevertheless' },
        { es: 'asimismo', en: 'likewise, also' },
        { es: 'si bien', en: 'although' },
        { es: 'aun así', en: 'even so' },
        { es: 'de todos modos', en: 'all the same' },
        { es: 'ambicioso', en: 'ambitious' }
      ],
      ex: [
        { q: 'Complete: No es caro, ___ barato.', opts: ['sino', 'pero', 'sin embargo', 'aunque'], a: 0, e: 'Sino corrects a negative.' },
        { q: 'Complete: Es caro, ___ vale la pena.', opts: ['pero', 'sino', 'sin embargo', 'no obstante'], a: 0, e: 'Pero inside the sentence.' },
        { q: 'Complete: El plan es ambicioso. ___ , es viable.', opts: ['Sin embargo', 'Pero', 'Sino', 'Aunque'], a: 0, e: 'New sentence connector.' },
        { q: 'Complete: No es que no quiera, ___ que no puedo.', opts: ['sino', 'pero', 'sino que', 'aunque'], a: 0, e: 'Sino que before a clause with its own verb.' },
        { q: 'Which is the most formal addition?', opts: ['asimismo', 'también', 'y', 'además'], a: 0, e: 'Asimismo.' },
        { q: 'Complete: ___ los datos son preliminares, apuntan a una mejora.', opts: ['Si bien', 'Sin embargo', 'No obstante', 'Aun así'], a: 0, e: 'Si bien + indicative.' },
        { q: 'Complete: Aunque ___ caro, lo compraré. (ser, posibilidad)', opts: ['sea', 'es', 'era', 'sería'], a: 0, e: 'Subjunctive for a possibility.' },
        { q: 'Complete: Aunque ___ caro, no me arrepiento. (ser, hecho)', opts: ['es', 'sea', 'fuera', 'sería'], a: 0, e: 'Indicative for a fact.' },
        { q: 'Complete: Es joven. ___ , tiene experiencia.', opts: ['Aun así', 'Aunque', 'Sino', 'Pero'], a: 0, e: 'Aun así closes the concession.' },
        { q: 'Which is wrong?', opts: ['Es tarde sin embargo seguimos.', 'Es tarde. Sin embargo, seguimos.', 'Es tarde, pero seguimos.', 'Es tarde; sin embargo, seguimos.'], a: 0, e: 'Needs a stop before the connector.' },
        { q: 'Complete: No tenemos presupuesto. ___ , vale la pena preguntar.', opts: ['De todos modos', 'Sin embargo de', 'Aunque', 'Sino'], a: 0, e: 'De todos modos.' },
        { q: 'Complete: La cifra bajó. ___ , sigue siendo alta.', opts: ['No obstante', 'Pero', 'Sino', 'Aunque'], a: 0, e: 'No obstante.' },
        { q: 'What does <em>incluso</em> do?', opts: ['adds an extreme case', 'contrasts two ideas', 'corrects a negative', 'states a cause'], a: 0, e: 'Adds an extreme case.' },
        { q: 'Complete: No vino, ___ que estaba enfermo. (sino)', opts: ['sino', 'pero', 'aunque', 'sin embargo'], a: 0, e: 'Sino que.' },
        { q: 'Which connector cannot start a sentence in careful writing?', opts: ['pero', 'sin embargo', 'no obstante', 'asimismo'], a: 0, e: 'Pero joins inside; at the start it is colloquial.' },
        { q: 'Complete: Habla inglés y, ___ , francés.', opts: ['además', 'sino', 'pero', 'aunque'], a: 0, e: 'Además.' },
        { q: 'Complete: ___ sea tarde, iremos. (aunque)', opts: ['Aunque', 'Si bien', 'Sino', 'Sin embargo'], a: 0, e: 'Aunque + subjunctive for a possibility.' },
        { q: 'Complete: No es tarde; ___ , es temprano.', opts: ['al contrario', 'asimismo', 'además', 'incluso'], a: 0, e: 'Al contrario.' },
        { q: 'Complete: El informe es largo. ___ , está bien escrito.', opts: ['No obstante', 'Sino', 'Aunque', 'Además de'], a: 0, e: 'No obstante.' },
        { q: 'Which pair are synonyms in writing?', opts: ['sin embargo / no obstante', 'pero / sino', 'aunque / además', 'asimismo / sino'], a: 0, e: 'Both mean however.' }
      ]
    },
    {
      slug: 'b2-22',
      n: '22',
      title: 'cause, consequence and purpose',
      es: 'Causa, consecuencia y finalidad',
      mins: 25,
      can: [
        'Give a reason with the connector that fits the register',
        'Draw a consequence without sounding like a textbook',
        'Express purpose with para and para que',
        'Notice when a cause needs the subjunctive'
      ],
      video: { id: 'rNRwhsufeY8', title: 'Advanced Spanish Connectors: No Obstante, Dado Que, De Ahí Que (C1) | Spanish Basics Ep. 44', channel: 'Talk Habit', len: '12 min' },
      sections: [
        {
          h: 'Cause: four levels of formality',
          table: {
            head: ['Connector', 'Register', 'Example'],
            rows: [
              ['porque', 'any', 'No vino porque estaba enfermo.'],
              ['como', 'start of sentence', 'Como estaba enfermo, no vino.'],
              ['ya que', 'neutral, written and spoken', 'No vino, ya que estaba enfermo.'],
              ['puesto que', 'formal', 'No vino, puesto que estaba enfermo.'],
              ['dado que', 'formal, reports', 'Dado que no hay datos, no podemos concluir.'],
              ['debido a que', 'formal', 'Debido a que llovió, se canceló.']
            ]
          },
          p: [
            'All of these take the indicative, because the cause is presented as real. <em>No porque</em> is the exception: it denies a cause and takes the subjunctive.'
          ]
        },
        {
          h: 'Consequence',
          p: [
            '<em>Por lo tanto</em> and <em>por consiguiente</em> are the written ones; <em>así que</em> is the spoken one. <em>De ahí que</em> takes the subjunctive, which is why it is the one learners get wrong.',
            '<em>Tan... que</em> and <em>tanto... que</em> build the consequence into the sentence itself.'
          ],
          examples: [
            ['No hay datos; **por lo tanto**, no podemos concluir.', 'There are no data; therefore we cannot conclude.'],
            ['Llovió mucho, **así que** se canceló.', 'It rained a lot, so it was cancelled.'],
            ['No hay datos, **de ahí que** no **podamos** concluir.', 'There are no data, hence our inability to conclude.'],
            ['Hacía **tanto** frío **que** nos fuimos.', 'It was so cold that we left.']
          ]
        },
        {
          h: 'Purpose: para, para que, a fin de que',
          p: [
            '<em>Para</em> plus infinitive when one subject does both halves. <em>Para que</em> plus subjunctive when the subjects differ. That is the whole rule.',
            '<em>A fin de</em> plus infinitive and <em>a fin de que</em> plus subjunctive are the formal versions, at home in a report or a letter.'
          ],
          examples: [
            ['Lo hice **para** ayudarte.', 'I did it to help you.'],
            ['Lo hice **para que** lo **supieras**.', 'I did it so that you would know.'],
            ['**A fin de** reducir costes, cerramos la planta.', 'In order to cut costs, we closed the plant.'],
            ['**A fin de que** todos lo **sepan**, lo publicamos.', 'So that everyone knows, we published it.']
          ]
        },
        {
          h: 'Cause that is denied',
          p: [
            '<em>No porque</em> plus subjunctive denies the reason: it was not because of that. <em>No es que</em> works the same way and is very common in speech.',
            'Getting this wrong is a small error with a large effect: the indicative turns a denial into an admission.'
          ],
          examples: [
            ['No lo hice **porque** no **quisiera**, sino porque no pude.', 'I did not do it because I did not want to, but because I could not.'],
            ['**No es que** no me **guste**, es que no tengo tiempo.', 'It is not that I do not like it, it is that I have no time.'],
            ['**No porque** lo **diga** él va a ser verdad.', 'It is not because he says it that it is true.']
          ]
        }
      ],
      vocab: [
        { es: 'por lo tanto', en: 'therefore' },
        { es: 'por consiguiente', en: 'consequently' },
        { es: 'de ahí que', en: 'hence' },
        { es: 'ya que', en: 'since, given that' },
        { es: 'dado que', en: 'given that' },
        { es: 'a fin de', en: 'in order to' },
        { es: 'la finalidad', en: 'the purpose' }
      ],
      ex: [
        { q: 'Complete: No vino ___ estaba enfermo.', opts: ['porque', 'como', 'de ahí que', 'para que'], a: 0, e: 'Porque.' },
        { q: 'Complete: ___ estaba enfermo, no vino.', opts: ['Como', 'Porque', 'Ya que', 'Puesto que'], a: 0, e: 'Como at the start.' },
        { q: 'Complete: No hay datos; ___ , no podemos concluir.', opts: ['por lo tanto', 'porque', 'ya que', 'para que'], a: 0, e: 'Consequence.' },
        { q: 'Complete: No hay datos, de ahí que no ___ concluir. (poder)', opts: ['podamos', 'podemos', 'podríamos', 'pudiéramos'], a: 0, e: 'De ahí que + subjunctive.' },
        { q: 'Complete: Lo hice ___ ayudarte.', opts: ['para', 'para que', 'porque', 'a fin de que'], a: 0, e: 'Same subject: para + infinitive.' },
        { q: 'Complete: Lo hice ___ lo supieras.', opts: ['para que', 'para', 'porque', 'a fin de'], a: 0, e: 'Different subjects: para que + subjunctive.' },
        { q: 'Complete: ___ que no hay datos, no podemos concluir. (dado)', opts: ['Dado', 'Debido', 'Puesto', 'Ya'], a: 0, e: 'Dado que.' },
        { q: 'Complete: Llovió mucho, ___ se canceló.', opts: ['así que', 'de ahí que', 'para que', 'a fin de que'], a: 0, e: 'Así que + indicative.' },
        { q: 'Complete: Hacía ___ frío que nos fuimos.', opts: ['tanto', 'tan', 'muy', 'mucho'], a: 0, e: 'Tan + adjective.' },
        { q: 'Complete: No es que no me ___ , es que no tengo tiempo. (gustar)', opts: ['guste', 'gusta', 'gustaba', 'gustaría'], a: 0, e: 'No es que + subjunctive.' },
        { q: 'Complete: No lo hice porque no ___ , sino porque no pude. (querer)', opts: ['quisiera', 'quería', 'quiero', 'querría'], a: 0, e: 'Denied cause takes the subjunctive.' },
        { q: 'Complete: ___ reducir costes, cerramos la planta.', opts: ['A fin de', 'A fin de que', 'Para que', 'Porque'], a: 0, e: 'A fin de + infinitive.' },
        { q: 'Complete: ___ que todos lo sepan, lo publicamos. (a fin)', opts: ['A fin', 'Con', 'Para', 'Por'], a: 0, e: 'A fin de que + subjunctive.' },
        { q: 'Which takes the subjunctive?', opts: ['de ahí que', 'ya que', 'puesto que', 'dado que'], a: 0, e: 'De ahí que.' },
        { q: 'Complete: No vino, ___ estaba enfermo. (puesto)', opts: ['puesto que', 'puesto', 'ya', 'dado'], a: 0, e: 'Puesto que.' },
        { q: 'What does <em>no porque lo diga él</em> mean?', opts: ['not because he says it', 'because he does not say it', 'although he says it', 'unless he says it'], a: 0, e: 'Denied cause.' },
        { q: 'Complete: ___ que llovió, se canceló. (debido)', opts: ['Debido', 'Dado', 'Puesto', 'Ya'], a: 0, e: 'Debido a que.' },
        { q: 'Complete: Estudiaba ___ aprobar. (para)', opts: ['para', 'para que', 'porque', 'a fin de que'], a: 0, e: 'Para + infinitive.' },
        { q: 'Complete: Habló despacio ___ lo entendiéramos. (para)', opts: ['para que', 'para', 'porque', 'a fin de'], a: 0, e: 'Para que + subjunctive.' },
        { q: 'Which is the most formal consequence connector?', opts: ['por consiguiente', 'así que', 'entonces', 'por eso'], a: 0, e: 'Por consiguiente.' }
      ]
    },
    {
      slug: 'b2-23',
      n: '23',
      title: 'the formal register: letters, emails and reports',
      es: 'El registro formal',
      mins: 26,
      can: [
        'Open and close a formal email the Spanish way',
        'Ask for something without sounding blunt',
        'Avoid the over-use of yo',
        'Use the impersonal se the way a report does'
      ],
      video: { id: '-ONQEg75RUA', title: 'HOW TO WRITE A LETTER IN SPANISH - Communicating in Spanish - Lesson 1', channel: "King's Tutoring", len: '12 min' },
      sections: [
        {
          h: 'The frame',
          table: {
            head: ['Part', 'Spanish', 'Note'],
            rows: [
              ['Salutation', 'Estimado Sr. García:', 'colon, surname, no first name'],
              ['Unknown recipient', 'A quien corresponda:', 'to whom it may concern'],
              ['Opening', 'Me dirijo a usted en relación con...', 'I am writing to you regarding'],
              ['Reference', 'En relación con su correo del 4 de mayo,', 'with reference to your email'],
              ['Request', 'Le agradecería que me enviara...', 'I would be grateful if you would send me'],
              ['Attachment', 'Adjunto encontrará el informe.', 'please find attached'],
              ['Close', 'Quedo a la espera de su respuesta.', 'I look forward to your reply'],
              ['Sign-off', 'Atentamente,', 'yours sincerely'],
              ['Less formal', 'Un saludo cordial,', 'kind regards']
            ]
          }
        },
        {
          h: 'Asking without demanding',
          p: [
            'The conditional and the imperfect subjunctive do the work of <em>please</em> in a formal letter. <em>Quiero</em> is a demand; <em>quisiera</em> and <em>le agradecería</em> are requests.',
            '<em>Espero que</em> plus subjunctive is warm, <em>confío en que</em> is confident, <em>le ruego que</em> is urgent.'
          ],
          examples: [
            ['**Le agradecería que** me confirmara la fecha.', 'I would be grateful if you would confirm the date.'],
            ['**Quisiera** solicitar una plaza.', 'I would like to apply for a place.'],
            ['**Le ruego que** me disculpe la demora.', 'Please accept my apologies for the delay.'],
            ['**Confío en que** podamos llegar a un acuerdo.', 'I trust we can reach an agreement.']
          ]
        },
        {
          h: 'Getting out of the way',
          p: [
            'A report does not say <em>yo hice, yo vi, yo creo</em>. It uses the impersonal <em>se</em>, the passive and nominalisations, which is exactly the machinery from unit 2.',
            'This is not modesty. It moves attention from the writer to the finding.'
          ],
          examples: [
            ['**Se observó** un descenso del 4%.', 'A 4% decrease was observed.'],
            ['**Se han analizado** los datos de 2024.', 'The 2024 data have been analysed.'],
            ['**Cabe destacar** que el plazo se cumple.', 'It is worth noting that the deadline is met.'],
            ['**Los resultados obtenidos** confirman la hipótesis.', 'The results obtained confirm the hypothesis.']
          ]
        },
        {
          h: 'The three words that date a letter',
          p: [
            '<em>En cuanto antes</em> is wrong; <em>cuanto antes</em> is right. <em>En breve</em> is formal for soon. <em>Lo antes posible</em> is the neutral way to ask for speed.',
            'And <em>atentamente</em> is a sign-off, not an adverb to scatter through the text.'
          ],
          examples: [
            ['Le ruego que responda **cuanto antes**.', 'Please reply as soon as possible.'],
            ['Recibirá noticias **en breve**.', 'You will hear from us shortly.'],
            ['**Atentamente**,', 'Yours sincerely,']
          ]
        }
      ],
      vocab: [
        { es: 'me dirijo a usted', en: 'I am writing to you' },
        { es: 'en relación con', en: 'with reference to' },
        { es: 'adjunto', en: 'attached, please find attached' },
        { es: 'atentamente', en: 'yours sincerely' },
        { es: 'cuanto antes', en: 'as soon as possible' },
        { es: 'la solicitud', en: 'the application, the request' },
        { es: 'el plazo', en: 'the deadline' }
      ],
      ex: [
        { q: 'How does a formal letter open when you know the surname?', opts: ['Estimado Sr. García:', 'Hola Sr. García,', 'Querido García:', 'Estimado Juan:'], a: 0, e: 'Estimado + surname and a colon.' },
        { q: 'Complete: Me dirijo a usted ___ relación con su correo.', opts: ['en', 'con', 'por', 'a'], a: 0, e: 'En relación con.' },
        { q: 'Complete: Le ___ que me confirmara la fecha. (agradecer)', opts: ['agradecería', 'agradezco', 'agradeceré', 'agradecía'], a: 0, e: 'Conditional + subjunctive.' },
        { q: 'Complete: ___ solicitar una plaza. (querer, yo, formal)', opts: ['Quisiera', 'Quiero', 'Querré', 'Quise'], a: 0, e: 'Quisiera.' },
        { q: 'What does <em>adjunto encontrará el informe</em> mean?', opts: ['please find the report attached', 'I attach the report', 'the report is missing', 'the report follows by post'], a: 0, e: 'Please find attached.' },
        { q: 'Which sign-off is standard?', opts: ['Atentamente,', 'Adiós,', 'Hasta luego,', 'Gracias,'], a: 0, e: 'Atentamente.' },
        { q: 'Complete: Le ruego que responda ___ antes.', opts: ['cuanto', 'en cuanto', 'tan', 'lo'], a: 0, e: 'Cuanto antes.' },
        { q: 'Complete: ___ observó un descenso del 4%. (impersonal)', opts: ['Se', 'Fue', 'Es', 'Hay'], a: 0, e: 'Se observó.' },
        { q: 'Which is the impersonal report style?', opts: ['Se han analizado los datos.', 'Yo he analizado los datos.', 'Analicé los datos.', 'He analizado los datos yo.'], a: 0, e: 'Impersonal se.' },
        { q: 'Complete: Cabe ___ que el plazo se cumple. (destacar)', opts: ['destacar', 'destacando', 'destacado', 'destaque'], a: 0, e: 'Cabe destacar.' },
        { q: 'Complete: Confío en que ___ llegar a un acuerdo. (poder, nosotros)', opts: ['podamos', 'podemos', 'podríamos', 'pudiéramos'], a: 0, e: 'Confiar en que + subjunctive.' },
        { q: 'Complete: Le ruego que me ___ la demora. (disculpar)', opts: ['disculpe', 'disculpa', 'disculpara', 'disculpará'], a: 0, e: 'Subjunctive.' },
        { q: 'What does <em>a quien corresponda</em> mean?', opts: ['to whom it may concern', 'to the person who writes', 'to whoever answers', 'to the corresponding address'], a: 0, e: 'To whom it may concern.' },
        { q: 'Complete: Recibirá noticias ___ breve.', opts: ['en', 'a', 'por', 'de'], a: 0, e: 'En breve.' },
        { q: 'Which is wrong?', opts: ['En cuanto antes le escribo.', 'Le escribo cuanto antes.', 'En breve le escribiré.', 'Le escribiré lo antes posible.'], a: 0, e: 'En cuanto antes does not exist.' },
        { q: 'Complete: ___ los resultados obtenidos, la hipótesis se confirma.', opts: ['Según', 'Como', 'Aunque', 'Sino'], a: 0, e: 'Según.' },
        { q: 'Which opening is best for an unknown recipient?', opts: ['A quien corresponda:', 'Estimado amigo:', 'Hola:', 'Querido señor:'], a: 0, e: 'A quien corresponda.' },
        { q: 'Complete: Quedo a la espera de su ___ . (respuesta)', opts: ['respuesta', 'responder', 'respondido', 'responda'], a: 0, e: 'Noun.' },
        { q: 'Complete: Le ___ que me envíe la factura. (rogar)', opts: ['ruego', 'ruego a', 'pido a', 'digo'], a: 0, e: 'Rogar que.' },
        { q: 'What tone does <em>le agradecería</em> carry compared with <em>quiero</em>?', opts: ['a request rather than a demand', 'a stronger demand', 'an apology', 'a refusal'], a: 0, e: 'A request.' }
      ]
    },
    {
      slug: 'b2-24',
      n: '24',
      title: 'building an argument',
      es: 'Argumentar por escrito',
      mins: 26,
      can: [
        'Structure a short opinion piece in Spanish',
        'Order points and signpost them',
        'Concede, then answer the objection',
        'Close with a conclusion that does not repeat the introduction'
      ],
      video: { id: '-Mrv_5hd8d4', title: 'Stop Sounding Like a Beginner in Spanish | 18 Connectors You Must Know', channel: 'Spanish by Gala', len: '12 min' },
      sections: [
        {
          h: 'The skeleton',
          table: {
            head: ['Move', 'Spanish', 'Example'],
            rows: [
              ['Set the question', 'La cuestión es si...', 'La cuestión es si conviene ampliar el horario.'],
              ['First point', 'En primer lugar,', 'En primer lugar, los datos no son concluyentes.'],
              ['Second point', 'Por otro lado,', 'Por otro lado, el coste se dispara.'],
              ['Concede', 'Cierto es que...', 'Cierto es que hay demanda.'],
              ['Answer it', 'Ahora bien,', 'Ahora bien, la demanda no basta.'],
              ['Conclude', 'En definitiva,', 'En definitiva, no conviene hacerlo.']
            ]
          }
        },
        {
          h: 'Signposting without sounding like a manual',
          p: [
            '<em>En primer lugar</em>, <em>en segundo lugar</em> and <em>por último</em> are correct and safe. In a short piece, though, <em>primero</em>, <em>además</em> and <em>para terminar</em> read better.',
            'One signpost per paragraph is enough. Two make the text mechanical.'
          ],
          examples: [
            ['**Primero**, el coste. **Además**, el plazo. **Para terminar**, el riesgo legal.', 'First the cost. Also the deadline. Finally the legal risk.'],
            ['**Por un lado** es barato; **por otro**, es lento.', 'On the one hand it is cheap; on the other, it is slow.'],
            ['**En resumen**, hay tres problemas.', 'In short, there are three problems.']
          ]
        },
        {
          h: 'The concession that wins the argument',
          p: [
            'A strong B2 text names the best objection before the reader does. <em>Cierto es que</em>, <em>es verdad que</em>, <em>no cabe duda de que</em> all concede, and <em>ahora bien</em>, <em>dicho esto</em> and <em>sin embargo</em> take the argument back.',
            'The structure is: concede, narrow, conclude. Never concede and then simply repeat your first point.'
          ],
          examples: [
            ['**Cierto es que** hay demanda. **Ahora bien**, no es sostenible.', 'It is true that there is demand. That said, it is not sustainable.'],
            ['**No cabe duda de que** el proyecto es útil. **Dicho esto**, no hay dinero.', 'There is no doubt the project is useful. That said, there is no money.'],
            ['**Es verdad que** mejoraría la imagen. **Sin embargo**, el coste es alto.', 'It is true it would improve the image. However, the cost is high.']
          ]
        },
        {
          h: 'Ending',
          p: [
            'A conclusion in Spanish writing does not summarise the introduction; it states the position the argument has earned. <em>En definitiva</em>, <em>en suma</em> and <em>por todo lo anterior</em> introduce it.',
            '<em>Cabría concluir que</em> is the hedged version, and it is the one a report uses.'
          ],
          examples: [
            ['**En definitiva**, no conviene ampliar el horario.', 'In short, extending the hours is not advisable.'],
            ['**Por todo lo anterior**, recomiendo esperar.', 'For all the above, I recommend waiting.'],
            ['**Cabría concluir que** el modelo no es viable.', 'One could conclude that the model is not viable.']
          ]
        }
      ],
      vocab: [
        { es: 'en primer lugar', en: 'first of all' },
        { es: 'por otro lado', en: 'on the other hand' },
        { es: 'cierto es que', en: 'it is true that' },
        { es: 'ahora bien', en: 'that said' },
        { es: 'en definitiva', en: 'in short, in the end' },
        { es: 'cabría concluir', en: 'one could conclude' },
        { es: 'sostenible', en: 'sustainable' }
      ],
      ex: [
        { q: 'Which phrase sets the question?', opts: ['La cuestión es si...', 'En definitiva,...', 'Cierto es que...', 'Por último,...'], a: 0, e: 'La cuestión es si.' },
        { q: 'Complete: ___ primer lugar, los datos no son concluyentes.', opts: ['En', 'A', 'Por', 'De'], a: 0, e: 'En primer lugar.' },
        { q: 'Complete: ___ es que hay demanda. (cierto)', opts: ['Cierto', 'Claro', 'Seguro', 'Verdad'], a: 0, e: 'Cierto es que.' },
        { q: 'Complete: Cierto es que hay demanda. ___ , no es sostenible.', opts: ['Ahora bien', 'Por lo tanto', 'Asimismo', 'Ya que'], a: 0, e: 'Ahora bien takes the argument back.' },
        { q: 'What does <em>dicho esto</em> do?', opts: ['returns to the main point after conceding', 'adds a new example', 'closes the text', 'denies the previous sentence'], a: 0, e: 'Returns after a concession.' },
        { q: 'Complete: ___ definitiva, no conviene hacerlo.', opts: ['En', 'Por', 'A', 'De'], a: 0, e: 'En definitiva.' },
        { q: 'Complete: ___ concluir que el modelo no es viable. (caber)', opts: ['Cabría', 'Cabe', 'Cabrá', 'Cupiera'], a: 0, e: 'Cabría concluir.' },
        { q: 'Complete: ___ un lado es barato; por otro, es lento.', opts: ['Por', 'En', 'A', 'De'], a: 0, e: 'Por un lado.' },
        { q: 'Complete: No cabe duda ___ que el proyecto es útil.', opts: ['de', 'en', 'que', 'a'], a: 0, e: 'No cabe duda de que.' },
        { q: 'Complete: Es verdad que mejoraría la imagen. ___ , el coste es alto.', opts: ['Sin embargo', 'Porque', 'Ya que', 'Así que'], a: 0, e: 'Sin embargo.' },
        { q: 'Complete: Por todo ___ anterior, recomiendo esperar.', opts: ['lo', 'el', 'de', 'que'], a: 0, e: 'Por todo lo anterior.' },
        { q: 'Which is a conclusion marker?', opts: ['en suma', 'en primer lugar', 'por un lado', 'además'], a: 0, e: 'En suma.' },
        { q: 'Complete: En resumen, ___ tres problemas.', opts: ['hay', 'haya', 'había', 'habría'], a: 0, e: 'Indicative after en resumen.' },
        { q: 'What is wrong with two signposts per paragraph?', opts: ['the text reads mechanically', 'it is ungrammatical', 'it changes the register', 'it needs the subjunctive'], a: 0, e: 'Mechanical.' },
        { q: 'Complete: ___ terminar, el riesgo legal.', opts: ['Para', 'Por', 'A', 'En'], a: 0, e: 'Para terminar.' },
        { q: 'Complete: La cuestión es ___ conviene ampliar el horario.', opts: ['si', 'que', 'como', 'cuando'], a: 0, e: 'La cuestión es si.' },
        { q: 'Which concedes?', opts: ['No cabe duda de que', 'En definitiva', 'Por otro lado', 'En primer lugar'], a: 0, e: 'It concedes a fact.' },
        { q: 'Complete: Primero, el coste. ___, el plazo.', opts: ['Además', 'Sin embargo', 'Sino', 'En definitiva'], a: 0, e: 'Además.' },
        { q: 'Complete: Cabría concluir que el modelo no ___ viable. (ser)', opts: ['es', 'sea', 'fuera', 'sería'], a: 0, e: 'Indicative after cabría concluir que.' },
        { q: 'What should a conclusion do?', opts: ['state the position the argument earned', 'repeat the introduction', 'add a new argument', 'list the sources'], a: 0, e: 'State the position.' }
      ]
    }
  ]
};
