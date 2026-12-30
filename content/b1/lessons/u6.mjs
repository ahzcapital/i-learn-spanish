export default {
  n: 6,
  name: 'Describing and joining',
  es: 'Las relativas y los conectores',
  color: 'green',
  tint: 'rgba(42,101,83,.12)',
  blurb: 'B1 is where sentences stop being single and start carrying weight: a clause that describes a noun, a connector that turns an argument, and the difference between a relative clause that states a fact and one that looks for something that may not exist.',
  lessons: [
    /* ---------------------------------------------------------------- b1-21 */
    {
      slug: 'b1-21',
      title: 'The clause that describes: que, quien, el cual',
      es: 'Las oraciones de relativo',
      mins: 24,
      can: [
        'Join two sentences with que, quien, el cual and donde',
        'Use cuyo for whose, and make it agree',
        'Choose between que, quien and el cual by register and position',
        'Use el que and lo que when the noun is not repeated'
      ],
      video: { id: 'rdMvwTNGRHU', title: 'Spanish Grammar: How to Use Relative Pronouns', channel: 'Learn Spanish with SpanishPod101.com', len: '9 min' },
      sections: [
        {
          h: 'que does most of the work',
          p: [
            'A relative clause describes a noun by attaching a second sentence to it. In Spanish the joint is <em>que</em>, and unlike English it is almost never left out.',
            '<em>Tengo un piso. El piso es pequeño.</em> becomes <em>tengo un piso que es pequeño</em>. English can say the flat I have; Spanish cannot drop the que.'
          ],
          table: {
            head: ['Two sentences', 'One sentence'],
            rows: [
              ['Conozco a una mujer. La mujer vive aquí.', 'Conozco a una mujer <strong>que</strong> vive aquí.'],
              ['Vi una película. La película ganó un premio.', 'Vi una película <strong>que</strong> ganó un premio.'],
              ['Es un amigo. El amigo trabaja conmigo.', 'Es un amigo <strong>que</strong> trabaja conmigo.'],
              ['Leí un libro. El libro me cambió.', 'Leí un libro <strong>que</strong> me cambió.']
            ]
          }
        },
        {
          h: 'The pronouns, by what they replace',
          table: {
            head: ['Pronoun', 'What it replaces', 'Example'],
            rows: [
              ['que', 'a person or a thing, the default', 'El hombre <strong>que</strong> vino era mi tío.'],
              ['quien / quienes', 'a person, especially after a preposition', 'La persona <strong>a quien</strong> escribí no contestó.'],
              ['el cual / la cual / los cuales', 'a person or thing, formal, and after long prepositions', 'La empresa <strong>para la cual</strong> trabajo es alemana.'],
              ['el que / la que / los que', 'a person or thing, when the noun is not repeated', 'El <strong>que</strong> llegue tarde no entra.'],
              ['lo que', 'an idea, a whole clause', 'No entiendo <strong>lo que</strong> dices.'],
              ['cuyo / cuya / cuyos / cuyas', 'whose, and it agrees with the thing owned', 'El autor <strong>cuya</strong> novela leí es peruano.'],
              ['donde', 'a place', 'El pueblo <strong>donde</strong> nací es pequeño.']
            ]
          },
          note: { kind: 'warn', title: 'cuyo agrees with the thing, not the owner', body: '<em>El hombre cuya hija es médica</em>: cuya agrees with hija. <em>Los alumnos cuyo profesor está enfermo</em>: cuyo agrees with profesor. It is the one relative word that changes for gender and number.' }
        },
        {
          h: 'After a preposition',
          p: ['When the relative clause starts with a preposition, Spanish chooses between <em>que</em> and <em>quien</em> / <em>el cual</em>. With people, <em>quien</em> is the careful choice; with things, <em>que</em> or <em>el cual</em>.'],
          examples: [
            ['El hombre <strong>con quien</strong> hablé es mi vecino.', 'The man I spoke to is my neighbour.'],
            ['La persona <strong>a quien</strong> escribí no contestó.', 'The person I wrote to did not answer.'],
            ['Los amigos <strong>con quienes</strong> viajé viven en El Cairo.', 'The friends I travelled with live in Cairo.'],
            ['El proyecto <strong>en el que</strong> trabajo es nuevo.', 'The project I am working on is new.'],
            ['La empresa <strong>para la cual</strong> trabajo es alemana.', 'The company I work for is German.']
          ]
        },
        {
          h: 'The one that is not repeated',
          p: ['When the noun is obvious or has already been said, Spanish uses <em>el que</em> or <em>lo que</em> instead of repeating it. <em>El que</em> points at a person or thing; <em>lo que</em> points at an idea.'],
          examples: [
            ['<strong>El que</strong> llegue tarde no entra.', 'Whoever arrives late does not get in.'],
            ['<strong>La que</strong> lleva el sombrero es mi hermana.', 'The one with the hat is my sister.'],
            ['No entiendo <strong>lo que</strong> dices.', 'I do not understand what you are saying.'],
            ['<strong>Lo que</strong> más me gusta es viajar.', 'What I like most is travelling.'],
            ['<strong>Lo que</strong> no entiendo es por qué no llamó.', 'What I do not understand is why he did not call.']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['El piso que alquilamos está en el centro.', 'The flat we rented is in the centre.'],
            ['La gente que conocí en Sevilla fue muy amable.', 'The people I met in Seville were very kind.'],
            ['Es el restaurante donde comimos el año pasado.', 'It is the restaurant where we ate last year.'],
            ['El profesor que tuve en el colegio me enseñó a leer.', 'The teacher I had at school taught me to read.'],
            ['Trabajo con una persona cuyo hermano es traductor.', 'I work with a person whose brother is a translator.']
          ]
        }
      ],
      vocab: [
        { es: 'el vecino', en: 'the neighbour' },
        { es: 'la empresa', en: 'the company' },
        { es: 'el proyecto', en: 'the project' },
        { es: 'el autor', en: 'the author' },
        { es: 'la novela', en: 'the novel' },
        { es: 'el sombrero', en: 'the hat' },
        { es: 'alquilar', en: 'to rent' },
        { es: 'el traductor', en: 'the translator' },
        { es: 'alemán / alemana', en: 'German' },
        { es: 'peruano', en: 'Peruvian' }
      ],
      ex: [
        { q: 'Complete: Conozco a una mujer ___ vive aquí.', opts: ['que', 'quien', 'cual', 'cuya'], a: 0, e: 'Que is the default.' },
        { q: 'Complete: La persona a ___ escribí no contestó.', opts: ['quien', 'que', 'cual', 'cuya'], a: 0, e: 'After a preposition with a person: quien.' },
        { q: 'Complete: No entiendo ___ dices.', opts: ['lo que', 'que', 'el que', 'cuya'], a: 0, e: 'Lo que for an idea.' },
        { q: 'Complete: El pueblo ___ nací es pequeño.', opts: ['donde', 'que', 'cual', 'cuyo'], a: 0, e: 'Donde for a place.' },
        { q: 'Complete: El autor ___ novela leí es peruano.', opts: ['cuya', 'cuyo', 'que', 'quien'], a: 0, e: 'Cuya agrees with novela.' },
        { q: 'Complete: Los alumnos ___ profesor está enfermo no tienen clase.', opts: ['cuyo', 'cuya', 'que', 'quienes'], a: 0, e: 'Cuyo agrees with profesor.' },
        { q: 'Complete: La empresa para la ___ trabajo es alemana.', opts: ['cual', 'que', 'quien', 'cuya'], a: 0, e: 'After a long preposition, el cual/la cual.' },
        { q: 'Complete: ___ que llegue tarde no entra.', opts: ['El', 'Lo', 'La', 'Los'], a: 0, e: 'El que, a person not named again.' },
        { q: 'Complete: ___ que más me gusta es viajar.', opts: ['Lo', 'El', 'La', 'Los'], a: 0, e: 'Lo que, an idea.' },
        { q: 'Which is correct?', opts: ['el libro que leí', 'el libro leí', 'el libro que lo leí', 'el libro quien leí'], a: 0, e: 'Que cannot be dropped.' },
        { q: 'Complete: Los amigos con ___ viajé viven en El Cairo.', opts: ['quienes', 'que', 'cuales', 'cuyos'], a: 0, e: 'Quienes, plural.' },
        { q: 'What does cuyo agree with?', opts: ['the thing owned', 'the owner', 'the verb', 'nothing'], a: 0, e: 'The thing owned.' },
        { q: 'Complete: Es el restaurante ___ comimos el año pasado.', opts: ['donde', 'que', 'cual', 'cuyo'], a: 0, e: 'Donde.' },
        { q: 'Complete: La gente ___ conocí fue muy amable.', opts: ['que', 'quien', 'cual', 'cuya'], a: 0, e: 'Que.' },
        { q: 'Which pronoun replaces a whole clause?', opts: ['lo que', 'el que', 'quien', 'cuyo'], a: 0, e: 'Lo que.' },
        { q: 'Complete: El proyecto en el ___ trabajo es nuevo.', opts: ['que', 'cual', 'quien', 'cuyo'], a: 0, e: 'En el que.' },
        { q: 'Complete: ___ que lleva el sombrero es mi hermana.', opts: ['La', 'El', 'Lo', 'Los'], a: 0, e: 'La que, feminine.' },
        { q: 'Which sentence is wrong?', opts: ['El hombre que con hablé era mi tío.', 'El hombre con quien hablé era mi tío.', 'El hombre con el que hablé era mi tío.', 'El hombre que vino era mi tío.'], a: 0, e: 'The preposition goes first.' },
        { q: 'Complete: Trabajo con una persona ___ hermano es traductor.', opts: ['cuyo', 'cuya', 'que', 'quien'], a: 0, e: 'Cuyo agrees with hermano.' },
        { q: 'Complete: Vi una película ___ ganó un premio.', opts: ['que', 'quien', 'cual', 'cuya'], a: 0, e: 'Que.' }
      ]
    },
    /* ---------------------------------------------------------------- b1-22 */
    {
      slug: 'b1-22',
      title: 'Known or not: the relative clause and the subjunctive',
      es: 'Relativas con y sin subjuntivo',
      mins: 24,
      can: [
        'Tell a defining clause from a non-defining one, and punctuate it',
        'Use the subjunctive when the thing described may not exist',
        'Keep the indicative when the thing is known to exist',
        'Recognise the same contrast after no hay nadie que'
      ],
      video: { id: '68L7C2pxCx4', title: 'How to Speak More Advanced Spanish with EL QUE, LO QUE, EL CUAL, LO CUAL', channel: 'Hola Spanish', len: '13 min' },
      sections: [
        {
          h: 'Defining and non-defining',
          p: [
            'A defining clause tells you which one: <em>los alumnos que estudiaron aprobaron</em>, the students who studied passed (and the others did not). It takes no commas.',
            'A non-defining clause adds information about something already identified: <em>los alumnos, que estudiaron, aprobaron</em>, the students, who studied, passed. It takes commas, and in careful writing <em>el cual</em> is common there.'
          ],
          table: {
            head: ['Defining', 'Non-defining'],
            rows: [
              ['Los alumnos <strong>que</strong> estudiaron aprobaron.', 'Los alumnos, <strong>que</strong> estudiaron, aprobaron.'],
              ['Mi hermano <strong>que</strong> vive en Roma es médico.', 'Mi hermano, <strong>que</strong> vive en Roma, es médico.'],
              ['La casa <strong>que</strong> compramos es vieja.', 'La casa, <strong>la cual</strong> compramos el año pasado, es vieja.']
            ]
          }
        },
        {
          h: 'The subjunctive: does it exist?',
          p: [
            'This is the most useful thing in the unit. If the noun is known to exist, the relative clause takes the indicative. If it may not exist, or you are looking for it, the clause takes the subjunctive.',
            '<em>Busco a alguien que habla inglés</em> says: I am looking for someone, and I know one exists. <em>Busco a alguien que hable inglés</em> says: I am looking for someone who speaks English, and I do not know whether such a person is here.'
          ],
          table: {
            head: ['Indicative: it exists', 'Subjunctive: it may not'],
            rows: [
              ['Busco a alguien <strong>que habla</strong> inglés. (I know one)', 'Busco a alguien <strong>que hable</strong> inglés. (anyone)'],
              ['Conozco a una persona <strong>que sabe</strong> arreglarlo.', 'Necesito una persona <strong>que sepa</strong> arreglarlo.'],
              ['Hay alguien <strong>que puede</strong> ayudarte.', 'No hay nadie <strong>que pueda</strong> ayudarte.'],
              ['Tengo un libro <strong>que explica</strong> esto.', 'Quiero un libro <strong>que explique</strong> esto.'],
              ['Vivo en una casa <strong>que tiene</strong> jardín.', 'Busco una casa <strong>que tenga</strong> jardín.']
            ]
          },
          note: { kind: 'tip', title: 'Negation is the giveaway', body: '<em>No hay nadie que…</em>, <em>no conozco a nadie que…</em>, <em>no tengo nada que…</em>: after a negative, the thing does not exist, so the subjunctive follows. This is the same logic as <em>no creo que</em>.' }
        },
        {
          h: 'The same contrast elsewhere',
          examples: [
            ['No conozco a nadie <strong>que hable</strong> ruso.', 'I do not know anyone who speaks Russian.'],
            ['¿Hay algo <strong>que pueda</strong> hacer?', 'Is there anything I can do?'],
            ['No hay nada <strong>que sea</strong> perfecto.', 'There is nothing that is perfect.'],
            ['Necesito un piso <strong>que esté</strong> cerca del centro.', 'I need a flat that is near the centre.'],
            ['He encontrado un piso <strong>que está</strong> cerca del centro.', 'I have found a flat that is near the centre.']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['Busco a alguien que sepa arreglar una bici.', 'I am looking for someone who can fix a bike.'],
            ['Hay una persona en la oficina que sabe arreglarlo.', 'There is a person in the office who can fix it.'],
            ['No hay ningún restaurante en este barrio que abra los domingos.', 'There is no restaurant in this neighbourhood that opens on Sundays.'],
            ['Quiero un trabajo que me deje tiempo libre.', 'I want a job that leaves me free time.'],
            ['Tengo un amigo que ha vivido en Japón.', 'I have a friend who has lived in Japan.']
          ]
        }
      ],
      vocab: [
        { es: 'arreglar', en: 'to fix, to repair' },
        { es: 'la bici', en: 'the bike' },
        { es: 'el barrio', en: 'the neighbourhood' },
        { es: 'el jardín', en: 'the garden' },
        { es: 'el tiempo libre', en: 'free time' },
        { es: 'cerca de', en: 'near' },
        { es: 'el ruso', en: 'Russian' },
        { es: 'perfecto', en: 'perfect' }
      ],
      ex: [
        { q: 'Complete: Busco a alguien que ___ (hablar) inglés.', opts: ['hable', 'habla', 'hablará', 'hablar'], a: 0, e: 'The person may not exist: subjunctive.' },
        { q: 'Complete: Conozco a alguien que ___ (hablar) inglés.', opts: ['habla', 'hable', 'hable o habla', 'hablar'], a: 0, e: 'Known to exist: indicative.' },
        { q: 'Complete: No hay nadie que ___ (poder) ayudarte.', opts: ['pueda', 'puede', 'podrá', 'poder'], a: 0, e: 'Negative: subjunctive.' },
        { q: 'Complete: Hay alguien que ___ (poder) ayudarte.', opts: ['puede', 'pueda', 'podrá', 'poder'], a: 0, e: 'Exists: indicative.' },
        { q: 'Complete: Necesito un piso que ___ (estar) cerca del centro.', opts: ['esté', 'está', 'estará', 'estar'], a: 0, e: 'Esté.' },
        { q: 'Complete: He encontrado un piso que ___ (estar) cerca del centro.', opts: ['está', 'esté', 'estuviera', 'estar'], a: 0, e: 'Está.' },
        { q: 'Complete: No conozco a nadie que ___ (hablar) ruso.', opts: ['hable', 'habla', 'hablará', 'hablar'], a: 0, e: 'Hable.' },
        { q: 'Complete: ¿Hay algo que ___ (poder, yo) hacer?', opts: ['pueda', 'puedo', 'podré', 'poder'], a: 0, e: 'Pueda.' },
        { q: 'Complete: No hay nada que ___ (ser) perfecto.', opts: ['sea', 'es', 'será', 'era'], a: 0, e: 'Sea.' },
        { q: 'Which clause is non-defining?', opts: ['Mi hermano, que vive en Roma, es médico.', 'Mi hermano que vive en Roma es médico.', 'El que vive en Roma es mi hermano.', 'Quien vive en Roma es mi hermano.'], a: 0, e: 'The commas make it non-defining.' },
        { q: 'Complete: Quiero un trabajo que me ___ (dejar) tiempo libre.', opts: ['deje', 'deja', 'dejará', 'dejar'], a: 0, e: 'Deje.' },
        { q: 'Complete: Tengo un amigo que ___ (vivir) en Japón.', opts: ['ha vivido', 'haya vivido', 'viviera', 'vivir'], a: 0, e: 'A known friend: indicative.' },
        { q: 'Which word forces the subjunctive in a relative clause?', opts: ['a negative antecedent', 'a plural noun', 'a past main verb', 'a place'], a: 0, e: 'No hay nadie que, no conozco a nadie que.' },
        { q: 'Complete: No hay ningún restaurante que ___ (abrir) los domingos.', opts: ['abra', 'abre', 'abrirá', 'abrir'], a: 0, e: 'Abra.' },
        { q: 'Complete: Busco una casa que ___ (tener) jardín.', opts: ['tenga', 'tiene', 'tendrá', 'tener'], a: 0, e: 'Tenga.' },
        { q: 'Complete: Vivo en una casa que ___ (tener) jardín.', opts: ['tiene', 'tenga', 'tuviera', 'tener'], a: 0, e: 'Tiene.' },
        { q: 'What does the subjunctive signal in a relative clause?', opts: ['the thing may not exist or is unknown', 'the thing is plural', 'the clause is formal', 'the verb is irregular'], a: 0, e: 'Existence is the question.' },
        { q: 'Complete: Necesito una persona que ___ (saber) arreglarlo.', opts: ['sepa', 'sabe', 'sabrá', 'saber'], a: 0, e: 'Sepa.' },
        { q: 'Complete: Conozco a una persona que ___ (saber) arreglarlo.', opts: ['sabe', 'sepa', 'supiera', 'saber'], a: 0, e: 'Sabe.' },
        { q: 'Complete: No tengo nada que ___ (decir, yo).', opts: ['diga', 'digo', 'diré', 'decir'], a: 0, e: 'Diga.' }
      ]
    },
    /* ---------------------------------------------------------------- b1-23 */
    {
      slug: 'b1-23',
      title: 'Connectors that carry an argument',
      es: 'Los conectores del discurso',
      mins: 24,
      can: [
        'Add, contrast, explain and conclude with the right connector',
        'Choose between pero, sin embargo and no obstante by register',
        'Give a reason with porque, ya que, puesto que and como',
        'Recognise the connectors that change a sentence from speech to writing'
      ],
      video: { id: '-Mrv_5hd8d4', title: 'Stop Sounding Like a Beginner in Spanish | 18 Connectors You Must Know', channel: 'Spanish by Gala', len: '14 min' },
      sections: [
        {
          h: 'Five jobs, five families',
          p: ['An argument needs to add, contrast, explain, conclude and give examples. Spanish has a set of connectors for each, and they are what make the difference between speech and writing.'],
          table: {
            head: ['Job', 'Connectors', 'Example'],
            rows: [
              ['add', 'además, es más, encima, incluso', 'Además, es más barato.'],
              ['contrast', 'pero, sin embargo, no obstante, en cambio', 'Sin embargo, hay un problema.'],
              ['cause', 'porque, ya que, puesto que, como', 'Ya que estamos aquí, preguntemos.'],
              ['consequence', 'por eso, por lo tanto, así que, de modo que', 'Por lo tanto, no podemos esperar.'],
              ['conclude', 'en resumen, en conclusión, total, al final', 'En resumen, es la mejor opción.'],
              ['explain', 'es decir, o sea, en otras palabras', 'Es decir, no viene.'],
              ['exemplify', 'por ejemplo, como', 'Por ejemplo, el lunes.'],
              ['concede', 'aunque, a pesar de, si bien', 'Aunque es caro, vale la pena.']
            ]
          }
        },
        {
          h: 'but, however, nevertheless',
          p: ['<em>Pero</em> is the everyday one, and it goes at the start of the clause. <em>Sin embargo</em> and <em>no obstante</em> are the written ones, and they are stronger: they mark a genuine reversal.'],
          table: {
            head: ['Register', 'Word', 'Example'],
            rows: [
              ['speech', 'pero', 'Es caro, <strong>pero</strong> lo compro.'],
              ['neutral writing', 'sin embargo', 'Es caro. <strong>Sin embargo</strong>, lo compro.'],
              ['formal writing', 'no obstante', 'Es caro. <strong>No obstante</strong>, lo compramos.'],
              ['on the other hand', 'en cambio', 'Yo prefiero el campo; él, <strong>en cambio</strong>, prefiere la ciudad.'],
              ['on the contrary', 'por el contrario', 'No es difícil; <strong>por el contrario</strong>, es muy fácil.']
            ]
          },
          note: { kind: 'warn', title: 'Pero and sino are not the same', body: '<em>Sino</em> replaces a negative: <em>no es rojo, sino azul</em>, it is not red but blue. <em>Pero</em> adds a contrast to a positive or a general statement: <em>es caro, pero bueno</em>.' }
        },
        {
          h: 'Reason and consequence',
          p: ['Four words for because, and they differ in register and position. <em>Como</em> goes at the beginning of the sentence; the others go after the main clause.'],
          table: {
            head: ['Connector', 'Register and position'],
            rows: [
              ['porque', 'the everyday one, after the main clause'],
              ['ya que', 'neutral, slightly more formal, after the main clause'],
              ['puesto que', 'formal, after the main clause'],
              ['como', 'at the start of the sentence'],
              ['por eso', 'that is why, in speech and writing'],
              ['por lo tanto', 'therefore, formal'],
              ['así que', 'so, in speech'],
              ['de modo que', 'so that, formal']
            ]
          },
          examples: [
            ['No vino <strong>porque</strong> estaba enfermo.', 'He did not come because he was ill.'],
            ['<strong>Como</strong> estaba enfermo, no vino.', 'As he was ill, he did not come.'],
            ['<strong>Ya que</strong> estamos aquí, preguntemos.', 'Since we are here, let us ask.'],
            ['<strong>Puesto que</strong> no hay plazas, buscaremos otro curso.', 'Since there are no places, we will look for another course.'],
            ['No hay plazas; <strong>por lo tanto</strong>, buscaremos otro curso.', 'There are no places; therefore, we will look for another course.']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['El piso es pequeño. Sin embargo, está muy bien situado.', 'The flat is small. However, it is very well located.'],
            ['No es caro; al contrario, es bastante barato.', 'It is not expensive; on the contrary, it is quite cheap.'],
            ['Además de caro, es feo.', 'Besides being expensive, it is ugly.'],
            ['Es decir, que no vamos a poder ir.', 'That is to say, we are not going to be able to go.'],
            ['En resumen, necesitamos más tiempo y menos gente.', 'In short, we need more time and fewer people.'],
            ['A pesar de la lluvia, salimos.', 'In spite of the rain, we went out.']
          ]
        }
      ],
      vocab: [
        { es: 'sin embargo', en: 'however' },
        { es: 'no obstante', en: 'nevertheless' },
        { es: 'por lo tanto', en: 'therefore' },
        { es: 'ya que', en: 'since, as' },
        { es: 'puesto que', en: 'given that, since' },
        { es: 'es decir', en: 'that is to say' },
        { es: 'en resumen', en: 'in short' },
        { es: 'a pesar de', en: 'in spite of' },
        { es: 'en cambio', en: 'on the other hand' },
        { es: 'al contrario', en: 'on the contrary' },
        { es: 'la plaza', en: 'the place, the seat' },
        { es: 'situado', en: 'located' },
        { es: 'la lluvia', en: 'the rain' },
        { es: 'feo', en: 'ugly' }
      ],
      ex: [
        { q: 'Which connector adds a second reason?', opts: ['además', 'sin embargo', 'por lo tanto', 'es decir'], a: 0, e: 'Además.' },
        { q: 'Which connector turns the argument?', opts: ['sin embargo', 'además', 'porque', 'por ejemplo'], a: 0, e: 'Sin embargo.' },
        { q: 'Which connector draws a conclusion?', opts: ['por lo tanto', 'además', 'aunque', 'ya que'], a: 0, e: 'Por lo tanto.' },
        { q: 'Which connector explains in other words?', opts: ['es decir', 'sin embargo', 'porque', 'además'], a: 0, e: 'Es decir.' },
        { q: 'Complete: Es caro; ___, vale la pena.', opts: ['sin embargo', 'además', 'porque', 'es decir'], a: 0, e: 'Sin embargo.' },
        { q: 'Complete: No es rojo, ___ azul.', opts: ['sino', 'pero', 'sin embargo', 'además'], a: 0, e: 'Sino replaces a negative.' },
        { q: 'Complete: ___ estaba enfermo, no vino.', opts: ['Como', 'Porque', 'Ya que', 'Puesto que'], a: 0, e: 'Como goes at the start.' },
        { q: 'Complete: No vino ___ estaba enfermo.', opts: ['porque', 'como', 'ya que al inicio', 'puesto que al inicio'], a: 0, e: 'Porque after the main clause.' },
        { q: 'Complete: No hay plazas; ___, buscaremos otro curso.', opts: ['por lo tanto', 'sin embargo', 'además', 'es decir'], a: 0, e: 'Por lo tanto.' },
        { q: 'Complete: Es pequeño. ___, está bien situado.', opts: ['Sin embargo', 'Además', 'Porque', 'Es decir'], a: 0, e: 'Sin embargo.' },
        { q: 'Which is the most formal way to say however?', opts: ['no obstante', 'pero', 'aunque', 'así que'], a: 0, e: 'No obstante.' },
        { q: 'Complete: ___ de la lluvia, salimos.', opts: ['A pesar', 'Sin embargo', 'Además', 'Por'], a: 0, e: 'A pesar de.' },
        { q: 'Which pair are synonyms?', opts: ['ya que / puesto que', 'pero / además', 'sin embargo / por lo tanto', 'es decir / por ejemplo'], a: 0, e: 'Both mean since.' },
        { q: 'Complete: Es decir, ___ no vamos a poder ir.', opts: ['que', 'como', 'pues', 'pero'], a: 0, e: 'Es decir, que…' },
        { q: 'Complete: ___ resumen, necesitamos más tiempo.', opts: ['En', 'Por', 'De', 'A'], a: 0, e: 'En resumen.' },
        { q: 'Which connector gives an example?', opts: ['por ejemplo', 'por lo tanto', 'sin embargo', 'además'], a: 0, e: 'Por ejemplo.' },
        { q: 'Complete: No es difícil; ___, es muy fácil.', opts: ['al contrario', 'además', 'porque', 'en resumen'], a: 0, e: 'Al contrario.' },
        { q: 'Which is the most colloquial conclusion?', opts: ['total', 'en conclusión', 'por consiguiente', 'no obstante'], a: 0, e: 'Total, in speech.' },
        { q: 'Complete: ___ estamos aquí, preguntemos.', opts: ['Ya que', 'Porque', 'Como que', 'Sino'], a: 0, e: 'Ya que.' },
        { q: 'Which connector concedes a point?', opts: ['aunque', 'por eso', 'es decir', 'además'], a: 0, e: 'Aunque.' }
      ]
    },
    /* ---------------------------------------------------------------- b1-24 */
    {
      slug: 'b1-24',
      title: 'Saying what you think, in order',
      es: 'La opinión y el argumento',
      mins: 24,
      can: [
        'Structure an opinion with a reason, an example and a conclusion',
        'Hedge a claim without weakening it into a doubt',
        'Concede a point and then answer it',
        'Write a paragraph that sounds like a person, not a list'
      ],
      video: { id: 'g_s59VWd-6E', title: 'Want to Speak Fluent Spanish? Learn These 12 Connectors', channel: 'Spring Spanish - Learn Spanish with Chunks', len: '12 min' },
      sections: [
        {
          h: 'The shape of an opinion',
          p: [
            'At B1 an opinion is four moves: what you think, why, an example, and a conclusion or a concession. The connectors do the work between them.',
            'In speech the moves are short and mixed. In writing they are explicit, and the connectors are what the examiner or the reader is looking for.'
          ],
          table: {
            head: ['Move', 'Phrases', 'Example'],
            rows: [
              ['opinion', 'creo que, en mi opinión, a mi parecer, para mí', 'En mi opinión, el transporte público es mejor.'],
              ['reason', 'porque, ya que, puesto que', 'Ya que no hay aparcamiento en el centro.'],
              ['example', 'por ejemplo, como', 'Por ejemplo, en mi barrio.'],
              ['concession', 'aunque, es verdad que, si bien', 'Es verdad que a veces va lleno.'],
              ['conclusion', 'por eso, así que, en resumen', 'Por eso, prefiero el metro.']
            ]
          }
        },
        {
          h: 'Hedging that keeps the claim',
          p: [
            'Hedging is what makes an opinion sound considered rather than naive. In Spanish it is done with the conditional, with <em>me parece</em>, and with the impersonal <em>se</em>.',
            'None of these weakens the claim into a doubt, so none of them takes the subjunctive: <em>diría que es</em>, <em>me parece que es</em>, <em>se diría que es</em>.'
          ],
          examples: [
            ['<strong>Diría que</strong> es la mejor opción.', 'I would say it is the best option.'],
            ['<strong>Me parece</strong> que hay que esperar un poco más.', 'I think we have to wait a little longer.'],
            ['<strong>Se podría decir</strong> que el problema es otro.', 'One could say the problem is a different one.'],
            ['<strong>No estoy del todo seguro</strong>, pero creo que sí.', 'I am not entirely sure, but I think so.'],
            ['<strong>Hasta cierto punto</strong>, tienes razón.', 'Up to a point, you are right.']
          ]
        },
        {
          h: 'Conceding and answering',
          p: ['A good B1 argument admits the other side before answering it. The pattern is concession, then contrast.'],
          examples: [
            ['<strong>Es verdad que</strong> es más caro, <strong>pero</strong> dura mucho más.', 'It is true that it is more expensive, but it lasts much longer.'],
            ['<strong>Aunque</strong> estoy de acuerdo en parte, creo que hay otra solución.', 'Although I partly agree, I think there is another solution.'],
            ['<strong>Si bien</strong> es cierto que funciona, no es lo que buscamos.', 'While it is true that it works, it is not what we are looking for.'],
            ['<strong>No digo que</strong> sea mala idea, <strong>sino que</strong> no es el momento.', 'I am not saying it is a bad idea, but that it is not the moment.']
          ]
        },
        {
          h: 'A paragraph, marked up',
          examples: [
            ['**En mi opinión**, vivir en el centro tiene más ventajas que inconvenientes.', 'In my opinion, living in the centre has more advantages than disadvantages.'],
            ['**En primer lugar**, no necesitas coche: todo está cerca.', 'First, you do not need a car: everything is close.'],
            ['**Además**, hay más vida en la calle, más tiendas y más gente.', 'Also, there is more life in the street, more shops and more people.'],
            ['**Es verdad que** el alquiler es más caro y hay más ruido.', 'It is true that rent is more expensive and there is more noise.'],
            ['**Sin embargo**, el tiempo que ahorras en desplazamientos compensa.', 'However, the time you save travelling makes up for it.'],
            ['**Por lo tanto**, si el presupuesto lo permite, yo elegiría el centro.', 'Therefore, if the budget allows it, I would choose the centre.']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['A mi parecer, el problema no es el precio sino la calidad.', 'In my view, the problem is not the price but the quality.'],
            ['No estoy de acuerdo con esa idea, aunque la entiendo.', 'I do not agree with that idea, although I understand it.'],
            ['Por un lado es cómodo; por otro, es caro.', 'On the one hand it is convenient; on the other, it is expensive.'],
            ['Lo importante, en mi opinión, es decidir pronto.', 'The important thing, in my opinion, is to decide soon.'],
            ['Dicho de otro modo, no hay una solución perfecta.', 'Put another way, there is no perfect solution.']
          ]
        }
      ],
      vocab: [
        { es: 'en mi opinión', en: 'in my opinion' },
        { es: 'a mi parecer', en: 'in my view' },
        { es: 'estar de acuerdo', en: 'to agree' },
        { es: 'la ventaja', en: 'the advantage' },
        { es: 'el inconveniente', en: 'the disadvantage' },
        { es: 'el alquiler', en: 'the rent' },
        { es: 'el presupuesto', en: 'the budget' },
        { es: 'ahorrar', en: 'to save' },
        { es: 'compensar', en: 'to make up for, to be worth it' },
        { es: 'en primer lugar', en: 'firstly' },
        { es: 'por un lado', en: 'on the one hand' },
        { es: 'por otro', en: 'on the other hand' },
        { es: 'dicho de otro modo', en: 'put another way' },
        { es: 'la calidad', en: 'the quality' }
      ],
      ex: [
        { q: 'Which phrase introduces an opinion?', opts: ['en mi opinión', 'por lo tanto', 'sin embargo', 'por ejemplo'], a: 0, e: 'En mi opinión.' },
        { q: 'Which phrase introduces a concession?', opts: ['es verdad que', 'por eso', 'además', 'en resumen'], a: 0, e: 'Es verdad que.' },
        { q: 'Which phrase introduces a conclusion?', opts: ['por lo tanto', 'por ejemplo', 'aunque', 'además'], a: 0, e: 'Por lo tanto.' },
        { q: 'Complete: ___ que es la mejor opción. (decir, yo, conditional)', opts: ['Diría', 'Digo', 'Dijera', 'Diré'], a: 0, e: 'Diría.' },
        { q: 'Complete: ___ verdad que es más caro, pero dura más.', opts: ['Es', 'Está', 'Hay', 'Sea'], a: 0, e: 'Es verdad que.' },
        { q: 'Complete: No digo que ___ (ser) mala idea.', opts: ['sea', 'es', 'será', 'era'], a: 0, e: 'No digo que takes the subjunctive.' },
        { q: 'Complete: No digo que sea mala idea, ___ que no es el momento.', opts: ['sino', 'pero', 'sin embargo', 'además'], a: 0, e: 'Sino after a negative.' },
        { q: 'Which is the most formal?', opts: ['a mi parecer', 'creo que', 'yo pienso que', 'me parece'], a: 0, e: 'A mi parecer.' },
        { q: 'Complete: ___ primer lugar, no necesitas coche.', opts: ['En', 'Por', 'De', 'A'], a: 0, e: 'En primer lugar.' },
        { q: 'Complete: Por un lado es cómodo; ___ otro, es caro.', opts: ['por', 'en', 'de', 'a'], a: 0, e: 'Por otro.' },
        { q: 'Which connector answers a concession?', opts: ['sin embargo', 'además', 'por ejemplo', 'en primer lugar'], a: 0, e: 'Sin embargo.' },
        { q: 'Complete: ___ cierto punto, tienes razón.', opts: ['Hasta', 'En', 'Por', 'A'], a: 0, e: 'Hasta cierto punto.' },
        { q: 'Complete: Aunque ___ (estar) de acuerdo en parte, creo que hay otra solución.', opts: ['estoy', 'esté', 'estuviera', 'estaré'], a: 0, e: 'Aunque with a fact: indicative.' },
        { q: 'Which sentence hedges without doubting?', opts: ['Diría que es así.', 'Dudo que sea así.', 'No creo que sea así.', 'Es posible que sea así.'], a: 0, e: 'Diría que keeps the claim.' },
        { q: 'Complete: ___ de otro modo, no hay solución perfecta.', opts: ['Dicho', 'Dicho de', 'Diciendo', 'Decir'], a: 0, e: 'Dicho de otro modo.' },
        { q: 'Which pair contrasts two sides of an argument?', opts: ['por un lado / por otro', 'es decir / o sea', 'además / encima', 'por eso / así que'], a: 0, e: 'Por un lado, por otro.' },
        { q: 'Complete: El tiempo que ahorras ___ (compensar).', opts: ['compensa', 'compense', 'compensará que', 'compensara'], a: 0, e: 'Compensa.' },
        { q: 'Which phrase softens a disagreement?', opts: ['hasta cierto punto', 'es evidente', 'sin duda', 'desde luego'], a: 0, e: 'Hasta cierto punto.' },
        { q: 'Complete: A mi parecer, el problema no es el precio ___ la calidad.', opts: ['sino', 'pero', 'además', 'sin embargo'], a: 0, e: 'Sino.' },
        { q: 'What does an argument need at B1?', opts: ['opinion, reason, example, conclusion', 'only an opinion', 'a list of facts', 'three examples'], a: 0, e: 'The four moves.' }
      ]
    }
  ]
};
