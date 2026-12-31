export default {
  n: 4,
  name: 'Questions and time',
  es: 'Preguntas y tiempo',
  color: 'blue',
  tint: 'rgba(43,86,127,.12)',
  blurb: 'How to ask anything, how to say no, and how to talk about the clock and the calendar. Four lessons that turn a list of words into a conversation you can steer.',
  lessons: [
    /* ---------------------------------------------------------------- 14 */
    {
      slug: '14',
      title: 'Questions and question words',
      es: 'Las preguntas',
      mins: 25,
      can: [
        'Ask yes/no questions without changing the word order',
        'Use all eight question words, with the right preposition',
        'Hear the difference between qué and cuál',
        'Answer a question the way a Spanish speaker would, not word for word'
      ],
      video: { id: '6rWMHHFBRAc', title: "Spanish question words - With or without an accent? | CBS Show 2.01", channel: "Coffee Break Spanish", len: '16 min' },
      sections: [
        {
          h: 'The eight words that ask everything',
          table: {
            head: ['Spanish', 'English', 'Example'],
            rows: [
              ['¿Qué?', 'What?', '¿Qué es esto?'],
              ['¿Quién? / ¿Quiénes?', 'Who?', '¿Quién es?'],
              ['¿Dónde?', 'Where?', '¿Dónde vives?'],
              ['¿Cuándo?', 'When?', '¿Cuándo llegas?'],
              ['¿Cómo?', 'How?', '¿Cómo estás?'],
              ['¿Cuánto? / ¿Cuánta?', 'How much?', '¿Cuánto cuesta?'],
              ['¿Cuántos? / ¿Cuántas?', 'How many?', '¿Cuántos años tienes?'],
              ['¿Cuál? / ¿Cuáles?', 'Which?', '¿Cuál es tu número?'],
              ['¿Por qué?', 'Why?', '¿Por qué estudias español?']
            ]
          },
          note: { kind: 'tip', title: 'Every question word carries an accent', body: 'Qué, quién, dónde, cuándo, cómo, cuánto, cuál and por qué are written with an accent <em>when they ask a question</em>. Without the accent they are ordinary words: <em>que</em> (that), <em>como</em> (like), <em>donde</em> (where, as a relative).' }
        },
        {
          h: 'Yes/no questions need no new word order',
          p: ['To turn a statement into a question you can simply add the question marks and let your voice rise. Putting the subject after the verb is also correct, and slightly more emphatic.'],
          examples: [
            ['Hablas español. → ¿Hablas español?', 'You speak Spanish. → Do you speak Spanish?'],
            ['¿Habla usted español?', 'Formal version, with the subject after the verb.'],
            ['Tienes hermanos. → ¿Tienes hermanos?', 'You have siblings. → Do you have siblings?'],
            ['¿Está abierto?', 'Is it open?']
          ]
        },
        {
          h: 'Prepositions travel with the question word',
          p: ['English often leaves the preposition at the end ("who with?"). Spanish puts it at the front, attached to the question word.'],
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['¿De dónde eres?', 'Where are you from?'],
              ['¿Adónde vas?', 'Where are you going (to)?'],
              ['¿Con quién vives?', 'Who do you live with?'],
              ['¿Para qué estudias español?', 'What do you study Spanish for?'],
              ['¿Por qué no vienes?', 'Why are you not coming?'],
              ['¿Desde cuándo vives aquí?', 'Since when have you lived here?']
            ]
          }
        },
        {
          h: 'qué or cuál',
          p: ['Both translate as "what" or "which" and beginners mix them constantly. The rule: <strong>qué</strong> asks for a definition or an open answer; <strong>cuál</strong> asks you to pick from a known set, and it is the one that goes before <em>ser</em> when you are asking for a specific piece of information.'],
          table: {
            head: ['Question', 'Why'],
            rows: [
              ['¿Qué es esto?', 'Asking for a definition: what is this thing?'],
              ['¿Cuál es tu nombre?', 'Asking for a specific item from a known set: your name.'],
              ['¿Cuál es tu número de teléfono?', 'Same pattern: one specific number.'],
              ['¿Qué hora es?', 'Fixed phrase: what time is it?'],
              ['¿Cuál prefieres, té o café?', 'Choosing between two known options.'],
              ['¿Qué quieres comer?', 'Open question, no set to choose from.']
            ]
          }
        },
        {
          h: 'Answering like a person, not a translation',
          examples: [
            ['¿Tienes hermanos? — Sí, dos.', 'Not "yes, I have two brothers", just "yes, two".'],
            ['¿Dónde vives? — En el centro.', 'The verb is dropped in the answer.'],
            ['¿Por qué estudias español? — Porque trabajo con españoles.', 'Porque answers por qué, in one word.'],
            ['¿Cuánto cuesta? — Cinco euros.', 'No need to repeat the verb.'],
            ['¿Cuándo es tu cumpleaños? — En marzo.', 'The month, not a full sentence.']
          ]
        },
        {
          h: 'Joining sentences: y, o, pero, porque, que',
          p: ['A conversation is not a list of separate sentences. These five words are how you connect them, and each one has one job.'],
          table: {
            head: ['Word', 'Meaning', 'Example'],
            rows: [
              ['y', 'and', 'Estudio español y trabajo en un banco.'],
              ['o', 'or', '¿Prefieres té o café?'],
              ['pero', 'but', 'Es caro, pero es muy bueno.'],
              ['porque', 'because', 'Estudio español porque trabajo con españoles.'],
              ['que', 'that, which, who', 'El libro que leo es difícil.']
            ]
          },
          examples: [
            ['Hablo inglés y un poco de español.', 'I speak English and a little Spanish.'],
            ['Vivo en El Cairo, pero soy de Alejandría.', 'I live in Cairo, but I am from Alexandria.'],
            ['No me gusta el té ni el café.', 'I like neither tea nor coffee.'],
            ['La chica que trabaja aquí es mi hermana.', 'The girl who works here is my sister.'],
            ['El piso que quiero es pequeño.', 'The flat I want is small.']
          ],
          note: { kind: 'tip', title: 'que does two jobs', body: 'As a question word it asks <em>what</em>: <em>¿Qué quieres?</em> As a connector it means <em>that</em>, <em>which</em> or <em>who</em>, and it never takes an accent: <em>el libro que leo</em>. Same word, two jobs, and the accent is what tells them apart in writing.' }
        },
        {
          h: 'An interview',
          dialogue: [
            { who: 'Ana', es: '¿Cómo te llamas y de dónde eres?', en: 'What is your name, and where are you from?' },
            { who: 'Luis', es: 'Me llamo Luis, soy de Valencia.', en: 'My name is Luis, I am from Valencia.' },
            { who: 'Ana', es: '¿Cuántos años tienes?', en: 'How old are you?' },
            { who: 'Luis', es: 'Veintiocho.', en: 'Twenty-eight.' },
            { who: 'Ana', es: '¿Por qué estudias español?', en: 'Why are you studying Spanish?' },
            { who: 'Luis', es: 'Porque mi novia es española.', en: 'Because my girlfriend is Spanish.' },
            { who: 'Ana', es: '¿Y cuál es tu restaurante favorito?', en: 'And which is your favourite restaurant?' }
          ]
        }
      ],
      key: [
        'All question words carry an accent when they ask a question.',
        'Yes/no questions can keep statement word order: ¿Hablas español?',
        'Prepositions go before the question word: ¿de dónde?, ¿con quién?',
        'qué asks for a definition; cuál asks you to pick one from a set.',
        'porque answers por qué.',
        'Answers usually drop the verb: ¿dónde vives? — en el centro.'
      ],
      vocab: [
        { es: '¿Qué?', en: 'what?', say: 'keh' },
        { es: '¿Quién?', en: 'who?', say: 'kyen' },
        { es: '¿Dónde?', en: 'where?', say: 'DOHN-deh' },
        { es: '¿Cuándo?', en: 'when?', say: 'KWAHN-doh' },
        { es: '¿Cómo?', en: 'how?', say: 'KOH-moh' },
        { es: '¿Cuánto?', en: 'how much?', say: 'KWAHN-toh' },
        { es: '¿Cuántos?', en: 'how many?', say: 'KWAHN-tohs' },
        { es: '¿Cuál?', en: 'which?', say: 'kwahl' },
        { es: '¿Por qué?', en: 'why?', say: 'por keh' },
        { es: 'porque', en: 'because', say: 'POR-keh' },
        { es: '¿Adónde?', en: 'where to?', say: 'ah-DOHN-deh' },
        { es: '¿Con quién?', en: 'with whom?', say: 'kohn kyen' },
        { es: '¿Desde cuándo?', en: 'since when?', say: 'DEHS-deh KWAHN-doh' },
        { es: 'el cumpleaños', en: 'the birthday', say: 'el koom-pleh-AH-nyohs' },
        { es: 'el restaurante', en: 'the restaurant', say: 'el res-tow-RAHN-teh' },
        { es: 'favorito, favorita', en: 'favourite', say: 'fah-boh-REE-toh' },
        { es: 'la novia, el novio', en: 'girlfriend, boyfriend', say: 'lah NOH-byah' },
        { es: 'esto', en: 'this (thing)', say: 'ES-toh' },
        { es: 'preferir', en: 'to prefer', say: 'preh-feh-REER' },
        { es: 'la pregunta', en: 'the question', say: 'lah preh-GOON-tah' },
        { es: 'la respuesta', en: 'the answer', say: 'lah res-PWES-tah' },
        { es: 'y', en: 'and', say: 'ee' },
        { es: 'o', en: 'or', say: 'oh' },
        { es: 'pero', en: 'but', say: 'PEH-roh' },
        { es: 'porque', en: 'because', say: 'POR-keh' },
        { es: 'que', en: 'that, which, who', say: 'keh' },
        { es: 'ni… ni', en: 'neither… nor', say: 'nee… nee' }
      ],
      ex: [
        { q: 'Complete: ¿___ vives? (where)', opts: ['Dónde', 'Cuando', 'Quién', 'Cuál'], a: 0, e: '¿Dónde vives?' },
        { q: 'Complete: ¿___ es tu número de teléfono?', opts: ['Qué', 'Cuál', 'Quién', 'Cómo'], a: 1, e: 'Cuál before ser when asking for one specific item.' },
        { q: 'How do you ask <em>where are you from?</em>', opts: ['¿Dónde eres?', '¿De dónde eres?', '¿Adónde eres?', '¿Cómo eres?'], a: 1, e: 'The preposition comes first: ¿de dónde?' },
        { q: '<strong>Porque</strong> means:', opts: ['why', 'because', 'for', 'what'], a: 1, e: 'Por qué asks, porque answers.' },
        { q: 'Type: <em>How old are you?</em> (informal):', a: ['¿cuántos años tienes?', 'cuantos años tienes', '¿cuantos años tienes?'], e: '¿Cuántos años tienes? Age uses tener.' },
        { q: 'Which question is asking for a definition?', opts: ['¿Cuál es tu nombre?', '¿Qué es esto?', '¿Cuál prefieres?', '¿Cuál es tu número?'], a: 1, e: 'Qué asks what something is; cuál picks from a set.' },
        { q: 'Complete: ¿___ quién vives? (with)', opts: ['Con', 'De', 'A', 'En'], a: 0, e: '¿Con quién vives?' },
        { q: 'A natural answer to <strong>¿Dónde vives?</strong> is:', opts: ['Vivo en el centro, sí.', 'En el centro.', 'Soy el centro.', 'Dónde el centro.'], a: 1, e: 'Drop the verb: en el centro.' },
        { q: 'Complete: Es caro, ___ es muy bueno.', opts: ['pero', 'porque', 'y', 'que'], a: 0, e: 'Contrast takes pero: but.' },
        { q: 'Complete: Estudio español ___ trabajo con españoles.', opts: ['porque', 'pero', 'o', 'que'], a: 0, e: 'Reason takes porque.' },
        { q: 'Which sentence is correct?', opts: ['El libro qué leo es difícil.', 'El libro que leo es difícil.', 'El libro que leo es difícil?', 'El libro, que, leo es difícil.'], a: 1, e: 'As a connector, que has no accent.' },
        { q: 'Type: <em>I like neither tea nor coffee</em>:', a: ['no me gusta el té ni el café', 'no me gusta ni el té ni el café', 'no me gusta el te ni el cafe'], e: 'No me gusta el té ni el café.' }
      ],
      speak: 'Ask eight questions out loud, one with each question word, as if interviewing a new neighbour. Then answer them all yourself in the short way.'
    },

    /* ---------------------------------------------------------------- 15 */
    {
      slug: '15',
      title: 'Saying no: negation',
      es: 'La negación',
      mins: 22,
      can: [
        'Negate any sentence with no in the right place',
        'Use nunca, nada, nadie, tampoco and ni…ni',
        'Use double negatives correctly, the way Spanish does',
        'Turn algún and algo into ningún and nada'
      ],
      video: { id: 'Y887wmI0O_o', title: 'Understanding Negation Words in Spanish', channel: 'The Language Tutor - Spanish', len: '22 min' },
      sections: [
        {
          h: 'The basic rule',
          p: ['Put <strong>no</strong> directly before the verb. That is the whole rule, and it covers most sentences.'],
          examples: [
            ['No hablo francés.', 'I do not speak French.'],
            ['No trabajo hoy.', 'I am not working today.'],
            ['No es mi coche.', 'It is not my car.'],
            ['No me gusta el té.', 'I do not like tea. (no goes before the whole verb phrase, including me)']
          ],
          note: { kind: 'warn', title: 'Where no goes with pronouns', body: 'The negative goes before the object pronoun, not after: <em>no me gusta</em>, <em>no lo tengo</em>, <em>no te entiendo</em>. Never <em>me no gusta</em>.' }
        },
        {
          h: 'The negative words',
          table: {
            head: ['Spanish', 'English', 'Positive counterpart'],
            rows: [
              ['nunca, jamás', 'never', 'siempre'],
              ['nada', 'nothing', 'algo'],
              ['nadie', 'nobody', 'alguien'],
              ['tampoco', 'neither, not either', 'también'],
              ['ninguno, ninguna', 'none, not any', 'alguno, alguna'],
              ['ni… ni', 'neither… nor', 'o… o']
            ]
          }
        },
        {
          h: 'Double negatives are correct',
          p: ['English forbids "I do not see nobody". Spanish requires it. If a negative word comes after the verb, <strong>no</strong> stays in front of the verb as well.'],
          examples: [
            ['No veo a nadie.', 'I do not see anybody. (literally: I do not see nobody)'],
            ['No tengo nada.', 'I have nothing.'],
            ['No voy nunca al gimnasio.', 'I never go to the gym.'],
            ['No quiero ni café ni té.', 'I want neither coffee nor tea.']
          ],
          note: { kind: 'tip', title: 'Or move the negative word to the front', body: '<em>Nunca voy al gimnasio</em> and <em>Nada tengo</em> are also correct, and then the no disappears. Both patterns are used; the double negative is more common in speech.' }
        },
        {
          h: 'algún becomes ningún',
          p: ['The positive words have negative partners, and the masculine singular shortens in front of a noun.'],
          table: {
            head: ['Positive', 'Negative', 'Example'],
            rows: [
              ['algo', 'nada', 'No hay nada.'],
              ['alguien', 'nadie', 'No hay nadie en casa.'],
              ['algún libro', 'ningún libro', 'No tengo ningún libro.'],
              ['alguna pregunta', 'ninguna pregunta', 'No tengo ninguna pregunta.'],
              ['también', 'tampoco', 'Yo tampoco.']
            ]
          }
        },
        {
          h: 'Answering with a negative',
          dialogue: [
            { who: 'Ana', es: '¿Tienes hermanos?', en: 'Do you have siblings?' },
            { who: 'Luis', es: 'No, no tengo ninguno.', en: 'No, I do not have any.' },
            { who: 'Ana', es: '¿Vives solo?', en: 'Do you live alone?' },
            { who: 'Luis', es: 'Sí, pero nunca estoy solo: siempre hay gente en casa.', en: 'Yes, but I am never alone: there are always people at home.' },
            { who: 'Ana', es: 'Yo tampoco vivo sola. Vivo con dos amigos.', en: 'I do not live alone either. I live with two friends.' }
          ]
        }
      ],
      key: [
        'no goes directly before the verb, and before any object pronoun: no me gusta.',
        'nunca, nada, nadie, tampoco and ninguno are the negative partners of siempre, algo, alguien, también and alguno.',
        'Double negatives are correct: no veo a nadie.',
        'If the negative word comes first, no is dropped: nunca voy.',
        'ningún and ninguna before a noun; ni…ni for neither…nor.'
      ],
      vocab: [
        { es: 'no', en: 'no, not', say: 'noh' },
        { es: 'nunca', en: 'never', say: 'NOON-kah' },
        { es: 'jamás', en: 'never (stronger)', say: 'hah-MAHS' },
        { es: 'nada', en: 'nothing', say: 'NAH-dah' },
        { es: 'nadie', en: 'nobody', say: 'NAH-dyeh' },
        { es: 'tampoco', en: 'neither', say: 'tahm-POH-koh' },
        { es: 'ninguno, ninguna', en: 'none, not any', say: 'neen-GOO-noh' },
        { es: 'ni… ni', en: 'neither… nor', say: 'nee… nee' },
        { es: 'algo', en: 'something', say: 'AHL-goh' },
        { es: 'alguien', en: 'somebody', say: 'AHL-gyen' },
        { es: 'algún, alguna', en: 'some, any', say: 'ahl-GOON' },
        { es: 'siempre', en: 'always', say: 'SYEM-preh' },
        { es: 'solo, sola', en: 'alone', say: 'SOH-loh' },
        { es: 'el gimnasio', en: 'the gym', say: 'el heem-NAH-syoh' },
        { es: 'la gente', en: 'people', say: 'lah HEN-teh' },
        { es: 'entender', en: 'to understand', say: 'en-ten-DEHR' },
        { es: 'ver', en: 'to see', say: 'behr' },
        { es: 'la pregunta', en: 'the question', say: 'lah preh-GOON-tah' },
        { es: 'con', en: 'with', say: 'kohn' },
        { es: 'tener razón', en: 'to be right', say: 'teh-NEHR rah-SOHN' }
      ],
      ex: [
        { q: 'Which is correct?', opts: ['Me no gusta.', 'No me gusta.', 'No gusta me.', 'Gusta no me.'], a: 1, e: 'No goes before the pronoun and the verb.' },
        { q: 'Complete: No veo a ___.', opts: ['nadie', 'alguien', 'nada', 'nunca'], a: 0, e: 'Nadie is nobody; alguien would make the sentence positive.' },
        { q: '<strong>No tengo nada</strong> means:', opts: ['I do not have anything', 'I have nothing', 'both a and b', 'I have something'], a: 2, e: 'Both translations are the same sentence.' },
        { q: 'Complete: No tengo ___ libro.', opts: ['ninguno', 'ningún', 'ninguna', 'nada'], a: 1, e: 'Before a masculine singular noun, ninguno shortens to ningún.' },
        { q: 'Type: <em>I never go to the gym</em> (double negative form):', a: ['no voy nunca al gimnasio', 'nunca voy al gimnasio'], e: 'No voy nunca al gimnasio, or nunca voy al gimnasio.' },
        { q: 'Someone says <strong>No me gusta el frío</strong>. You agree:', opts: ['También.', 'Tampoco.', 'Sí.', 'Nunca.'], a: 1, e: 'Tampoco agrees with a negative.' },
        { q: 'Complete: No quiero ___ café ___ té.', opts: ['ni / ni', 'o / o', 'nada / nada', 'no / no'], a: 0, e: 'Ni… ni means neither… nor.' },
        { q: 'Which sentence is wrong?', opts: ['Nunca voy al cine.', 'No voy nunca al cine.', 'No nunca voy al cine.', 'No voy al cine nunca.'], a: 2, e: 'Nunca and no cannot both sit before the verb.' }
      ],
      speak: 'Answer these out loud with full negatives: <em>¿Tienes coche? ¿Vas al gimnasio? ¿Comes carne? ¿Hay alguien en casa? ¿Te gusta madrugar?</em>'
    },

    /* ---------------------------------------------------------------- 16 */
    {
      slug: '16',
      title: 'Telling the time',
      es: 'La hora',
      mins: 23,
      can: [
        'Ask for the time and tell it, on the hour and with minutes',
        'Use y cuarto, y media and menos cuarto',
        'Say at what time something happens with a las',
        'Read a timetable: opening hours, departures, de… a…'
      ],
      video: { id: '_FRiRJz_r4g', title: 'Tick-Tock Español: your guide to telling time in Spanish', channel: 'The Language Tutor - Spanish', len: '13 min' },
      sections: [
        {
          h: 'One o\'clock is different',
          p: ['The hour uses <strong>ser</strong> with a definite article. Singular for one o\'clock, plural for everything else. This is the only tricky part of the whole system.'],
          table: {
            head: ['Time', 'Spanish', 'Note'],
            rows: [
              ['1:00', 'Es la una.', 'Singular: es la'],
              ['2:00', 'Son las dos.', 'Plural: son las'],
              ['3:00', 'Son las tres.', ''],
              ['12:00', 'Son las doce.', ''],
              ['What time is it?', '¿Qué hora es?', 'Always singular here']
            ]
          }
        },
        {
          h: 'Adding minutes',
          p: ['For the first half hour, add <strong>y</strong> and the number. From half past, Spanish counts back from the next hour with <strong>menos</strong>.'],
          table: {
            head: ['Time', 'Spanish'],
            rows: [
              ['2:10', 'Son las dos y diez.'],
              ['2:15', 'Son las dos y cuarto.'],
              ['2:30', 'Son las dos y media.'],
              ['2:40', 'Son las tres menos veinte.'],
              ['2:45', 'Son las tres menos cuarto.'],
              ['1:15', 'Es la una y cuarto.'],
              ['12:45', 'Es la una menos cuarto.']
            ]
          },
          note: { kind: 'tip', title: 'In Latin America, menos is often replaced', body: 'Many speakers say <em>son las dos y cuarenta</em> instead of <em>las tres menos veinte</em>. Both are understood everywhere. Choose one and stay consistent.' }
        },
        {
          h: 'At what time: a las',
          p: ['To say when something happens, use <strong>a las</strong> (or <strong>a la</strong> for one o\'clock). Add the part of the day if it matters.'],
          examples: [
            ['La clase es a las nueve.', 'The class is at nine.'],
            ['Como a la una y media.', 'I eat at half past one.'],
            ['El tren sale a las siete de la mañana.', 'The train leaves at seven in the morning.'],
            ['¿A qué hora abren?', 'What time do they open?'],
            ['Trabajo de nueve a cinco.', 'I work from nine to five.']
          ]
        },
        {
          h: 'Parts of the day and the timetable words',
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['la mañana', 'the morning'],
              ['la tarde', 'the afternoon, the evening'],
              ['la noche', 'the night'],
              ['de la mañana / de la tarde / de la noche', 'in the morning / afternoon / evening'],
              ['el mediodía', 'midday'],
              ['la medianoche', 'midnight'],
              ['abre', 'it opens'],
              ['cierra', 'it closes'],
              ['el horario', 'the timetable, opening hours'],
              ['de lunes a viernes', 'Monday to Friday'],
              ['el tren sale / llega', 'the train leaves / arrives'],
              ['temprano / tarde', 'early / late']
            ]
          },
          note: { kind: 'warn', title: 'tarde means both afternoon and late', body: '<em>La tarde</em> is the afternoon; <em>tarde</em> alone is "late". <em>Llego tarde</em> = I am late. <em>Por la tarde</em> = in the afternoon.' }
        },
        {
          h: 'At the station',
          dialogue: [
            { who: 'Tú', es: 'Perdón, ¿qué hora es?', en: 'Excuse me, what time is it?' },
            { who: 'Ella', es: 'Son las seis y veinte.', en: 'It is twenty past six.' },
            { who: 'Tú', es: '¿A qué hora sale el tren a Sevilla?', en: 'What time does the train to Seville leave?' },
            { who: 'Ella', es: 'A las seis y media, del andén dos.', en: 'At half past six, from platform two.' },
            { who: 'Tú', es: '¿Y llega tarde?', en: 'And is it late?' },
            { who: 'Ella', es: 'No, es puntual. Llega a las nueve menos cuarto.', en: 'No, it is on time. It arrives at quarter to nine.' }
          ]
        }
      ],
      key: [
        'Es la una for one o\'clock; son las + number for everything else.',
        '¿Qué hora es? asks the time, always with es.',
        'y cuarto, y media; menos cuarto, menos veinte for the second half hour.',
        'a las + time says when: la clase es a las nueve.',
        'de la mañana / de la tarde / de la noche narrows it down.',
        'tarde = late; la tarde = the afternoon.'
      ],
      vocab: [
        { es: '¿Qué hora es?', en: 'what time is it?', say: 'keh OH-rah es' },
        { es: 'Es la una.', en: 'It is one o\'clock.', say: 'es lah OO-nah' },
        { es: 'Son las dos.', en: 'It is two o\'clock.', say: 'sohn lahs dohs' },
        { es: 'y cuarto', en: 'quarter past', say: 'ee KWAHR-toh' },
        { es: 'y media', en: 'half past', say: 'ee MEH-dyah' },
        { es: 'menos cuarto', en: 'quarter to', say: 'MEH-nohs KWAHR-toh' },
        { es: 'en punto', en: 'on the dot', say: 'en POON-toh' },
        { es: 'la mañana', en: 'the morning', say: 'lah mah-NYAH-nah' },
        { es: 'la tarde', en: 'the afternoon', say: 'lah TAR-deh' },
        { es: 'la noche', en: 'the night', say: 'lah NOH-cheh' },
        { es: 'el mediodía', en: 'midday', say: 'el meh-dyoh-DEE-ah' },
        { es: 'la medianoche', en: 'midnight', say: 'lah meh-dyah-NOH-cheh' },
        { es: '¿A qué hora?', en: 'at what time?', say: 'ah keh OH-rah' },
        { es: 'a las…', en: 'at … o\'clock', say: 'ah lahs' },
        { es: 'de nueve a cinco', en: 'from nine to five', say: 'deh NWEH-beh ah SEEN-koh' },
        { es: 'abrir', en: 'to open', say: 'ah-BREER' },
        { es: 'cerrar', en: 'to close', say: 'seh-RRAR' },
        { es: 'el horario', en: 'the timetable, opening hours', say: 'el oh-RAH-ryoh' },
        { es: 'el tren', en: 'the train', say: 'el trehn' },
        { es: 'el andén', en: 'the platform', say: 'el ahn-DEN' },
        { es: 'salir', en: 'to leave, to depart', say: 'sah-LEER' },
        { es: 'llegar', en: 'to arrive', say: 'yeh-GAR' },
        { es: 'temprano', en: 'early', say: 'tem-PRAH-noh' },
        { es: 'tarde', en: 'late', say: 'TAR-deh' },
        { es: 'puntual', en: 'on time, punctual', say: 'poon-TWAHL' },
        { es: 'la clase', en: 'the class', say: 'lah KLAH-seh' }
      ],
      ex: [
        { q: 'How do you say <em>it is one o\'clock</em>?', opts: ['Son las una.', 'Es la una.', 'Es las una.', 'Son la una.'], a: 1, e: 'One o\'clock is singular: es la una.' },
        { q: 'What is 3:30?', opts: ['Son las tres y media.', 'Son las tres y cuarto.', 'Son las cuatro menos media.', 'Es la tres y media.'], a: 0, e: 'Half past three: y media.' },
        { q: 'What is 5:45?', opts: ['Son las cinco y cuarenta y cinco.', 'Son las seis menos cuarto.', 'Son las cinco menos cuarto.', 'Son las seis y cuarto.'], a: 1, e: 'Quarter to six: las seis menos cuarto.' },
        { q: 'Complete: La clase es ___ nueve.', opts: ['a las', 'son las', 'es la', 'de las'], a: 0, e: 'A las nueve: at nine.' },
        { q: 'Type: <em>It is 2:15</em>:', a: ['son las dos y cuarto'], e: 'Son las dos y cuarto.' },
        { q: '<strong>Llego tarde</strong> means:', opts: ['I arrive in the afternoon', 'I am late', 'I arrive early', 'I arrive at the afternoon'], a: 1, e: 'Tarde alone means late; la tarde is the afternoon.' },
        { q: 'How do you ask <em>what time do they open?</em>', opts: ['¿Qué hora abren?', '¿A qué hora abren?', '¿Cuándo hora abren?', '¿Qué hora es abren?'], a: 1, e: 'A qué hora for "at what time".' },
        { q: 'Complete: Trabajo ___ nueve ___ cinco.', opts: ['de / a', 'a / de', 'en / a', 'desde / por'], a: 0, e: 'De nueve a cinco: from nine to five.' }
      ],
      speak: 'Say out loud what time you do five things today: wake up, start work, eat, finish, go to bed. Then read a timetable: <em>abre de nueve a dos y de cinco a ocho</em>.'
    },

    /* ---------------------------------------------------------------- 17 */
    {
      slug: '17',
      title: 'Days, dates and how often',
      es: 'Los días y las fechas',
      mins: 22,
      can: [
        'Name the days and months and give any date',
        'Say when something happens: on Monday, in March, on the 5th',
        'Say your birthday and ask for someone else\'s',
        'Talk about how often you do something'
      ],
      video: { id: 'fVNMU4xj9Nk', title: 'Spanish Dates for Beginners: Easy and Fun!', channel: 'The Language Tutor - Spanish', len: '4 min' },
      video2: { id: '1JLsFpqtFV8', title: 'Basic Spanish: Days of the week in Spanish', channel: 'Butterfly Spanish', len: '5 min' },
      sections: [
        {
          h: 'The days of the week',
          table: {
            head: ['Spanish', 'English', 'Note'],
            rows: [
              ['lunes', 'Monday', ''],
              ['martes', 'Tuesday', ''],
              ['miércoles', 'Wednesday', 'the accent is on the first e'],
              ['jueves', 'Thursday', ''],
              ['viernes', 'Friday', ''],
              ['sábado', 'Saturday', ''],
              ['domingo', 'Sunday', '']
            ]
          },
          note: { kind: 'tip', title: 'Lower case, and the week starts on Monday', body: 'Days and months are written in lower case in Spanish: <em>lunes</em>, not <em>Lunes</em>. Calendars start on Monday, and the weekend is Saturday and Sunday.' }
        },
        {
          h: 'The months',
          table: {
            head: ['Spanish', 'English', 'Spanish', 'English'],
            rows: [
              ['enero', 'January', 'julio', 'July'],
              ['febrero', 'February', 'agosto', 'August'],
              ['marzo', 'March', 'septiembre', 'September'],
              ['abril', 'April', 'octubre', 'October'],
              ['mayo', 'May', 'noviembre', 'November'],
              ['junio', 'June', 'diciembre', 'December']
            ]
          }
        },
        {
          h: 'Giving a date',
          p: ['The formula is fixed: <strong>el</strong> + number + <strong>de</strong> + month. The first of the month uses <em>el uno</em>, not <em>el primero</em>.'],
          examples: [
            ['Hoy es el cinco de mayo.', 'Today is the fifth of May.'],
            ['Mi cumpleaños es el uno de enero.', 'My birthday is the first of January.'],
            ['La reunión es el doce de marzo.', 'The meeting is on the twelfth of March.'],
            ['Estamos a veintiocho de diciembre.', 'It is the twenty-eighth of December today.'],
            ['¿A qué fecha estamos?', 'What is the date today?']
          ],
          note: { kind: 'warn', title: 'The number stays a cardinal', body: 'English says "the fifth"; Spanish says "the five": <em>el cinco de mayo</em>. Only the first is special: <em>el uno de mayo</em>.' }
        },
        {
          h: 'On Monday, or every Monday',
          p: ['With an article the day becomes a habit. This distinction matters more than it looks.'],
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['el lunes', 'on Monday (this coming Monday)'],
              ['los lunes', 'on Mondays (every Monday)'],
              ['el lunes por la mañana', 'on Monday morning'],
              ['todos los martes', 'every Tuesday'],
              ['este fin de semana', 'this weekend'],
              ['la semana que viene', 'next week']
            ]
          }
        },
        {
          h: 'How often',
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['todos los días', 'every day'],
              ['una vez a la semana', 'once a week'],
              ['dos veces al mes', 'twice a month'],
              ['cada día / cada semana', 'each day / each week'],
              ['siempre / nunca', 'always / never'],
              ['de vez en cuando', 'from time to time']
            ]
          },
          examples: [
            ['Voy al gimnasio tres veces a la semana.', 'I go to the gym three times a week.'],
            ['Los sábados ceno con mi familia.', 'On Saturdays I have dinner with my family.'],
            ['De vez en cuando viajo por trabajo.', 'From time to time I travel for work.']
          ]
        },
        {
          h: 'Wishes and congratulations',
          p: ['The birthday lesson is the one place these belong, because a date is usually an occasion. Four phrases cover almost every one.'],
          table: {
            head: ['Spanish', 'English', 'When'],
            rows: [
              ['¡Feliz cumpleaños!', 'Happy birthday!', 'the day itself'],
              ['¡Felicidades!', 'Congratulations!', 'birthdays, graduations, good news'],
              ['¡Enhorabuena!', 'Congratulations!', 'a promotion, a wedding, a baby'],
              ['Que cumplas muchos más.', 'Many happy returns.', 'after feliz cumpleaños'],
              ['¡Que tengas un buen día!', 'Have a good day!', 'any occasion'],
              ['¡Salud!', 'Cheers! / Bless you!', 'a toast, or a sneeze']
            ]
          },
          examples: [
            ['¡Feliz cumpleaños! Que cumplas muchos más.', 'Happy birthday! Many happy returns.'],
            ['Mi cumpleaños es el veinte de septiembre. — ¡Felicidades!', 'My birthday is the twentieth of September. — Congratulations!'],
            ['He aprobado el examen. — ¡Enhorabuena!', 'I passed the exam. — Congratulations!']
          ],
          note: { kind: 'tip', title: 'felicidades or enhorabuena', body: 'Both mean congratulations. <em>Felicidades</em> is the everyday one and covers birthdays and Christmas; <em>enhorabuena</em> is for an achievement. Using <em>felicidades</em> for a promotion is fine; using <em>enhorabuena</em> for a birthday sounds slightly formal but is not wrong.' }
        },
        {
          h: 'Birthdays',
          dialogue: [
            { who: 'Ana', es: '¿Cuándo es tu cumpleaños?', en: 'When is your birthday?' },
            { who: 'Luis', es: 'Es el veinte de septiembre. ¿Y el tuyo?', en: 'It is the twentieth of September. And yours?' },
            { who: 'Ana', es: 'El tres de febrero. ¿Qué día es hoy?', en: 'The third of February. What day is it today?' },
            { who: 'Luis', es: 'Hoy es lunes, veintiocho de diciembre.', en: 'Today is Monday, the twenty-eighth of December.' },
            { who: 'Ana', es: 'Entonces el viernes es el uno de enero.', en: 'Then Friday is the first of January.' }
          ]
        }
      ],
      key: [
        'Days and months are lower case; the week starts on Monday.',
        'Date formula: el + number + de + month. The first is el uno.',
        'el lunes = on Monday; los lunes = on Mondays.',
        'una vez a la semana, dos veces al mes for frequency.',
        '¿Cuándo es tu cumpleaños? — el veinte de septiembre.'
      ],
      vocab: [
        { es: 'lunes', en: 'Monday', say: 'LOO-nehs' },
        { es: 'martes', en: 'Tuesday', say: 'MAR-tehs' },
        { es: 'miércoles', en: 'Wednesday', say: 'MYEHR-koh-lehs' },
        { es: 'jueves', en: 'Thursday', say: 'HWEH-behs' },
        { es: 'viernes', en: 'Friday', say: 'BYEHR-nehs' },
        { es: 'sábado', en: 'Saturday', say: 'SAH-bah-doh' },
        { es: 'domingo', en: 'Sunday', say: 'doh-MEEN-goh' },
        { es: 'enero', en: 'January', say: 'eh-NEH-roh' },
        { es: 'febrero', en: 'February', say: 'feh-BREH-roh' },
        { es: 'marzo', en: 'March', say: 'MAR-soh' },
        { es: 'abril', en: 'April', say: 'ah-BREEL' },
        { es: 'mayo', en: 'May', say: 'MAH-yoh' },
        { es: 'junio', en: 'June', say: 'HOO-nyoh' },
        { es: 'julio', en: 'July', say: 'HOO-lyoh' },
        { es: 'agosto', en: 'August', say: 'ah-GOHS-toh' },
        { es: 'septiembre', en: 'September', say: 'sep-TYEM-breh' },
        { es: 'octubre', en: 'October', say: 'ok-TOO-breh' },
        { es: 'noviembre', en: 'November', say: 'noh-BYEM-breh' },
        { es: 'diciembre', en: 'December', say: 'dee-SYEM-breh' },
        { es: 'la fecha', en: 'the date', say: 'lah FEH-chah' },
        { es: 'el cumpleaños', en: 'the birthday', say: 'el koom-pleh-AH-nyohs' },
        { es: 'la semana', en: 'the week', say: 'lah seh-MAH-nah' },
        { es: 'el mes', en: 'the month', say: 'el mehs' },
        { es: 'la estación', en: 'the season', say: 'lah es-tah-SYOHN' },
        { es: 'el verano', en: 'the summer', say: 'el beh-RAH-noh' },
        { es: 'el invierno', en: 'the winter', say: 'el een-BYEHR-noh' },
        { es: 'la primavera', en: 'the spring', say: 'lah pree-mah-BEH-rah' },
        { es: 'el otoño', en: 'the autumn', say: 'el oh-TOH-nyoh' },
        { es: 'una vez', en: 'once', say: 'OO-nah behs' },
        { es: 'dos veces', en: 'twice', say: 'dohs BEH-sehs' },
        { es: 'de vez en cuando', en: 'from time to time', say: 'deh behs en KWAHN-doh' },
        { es: 'la reunión', en: 'the meeting', say: 'lah reh-oo-NYOHN' }
      ],
      ex: [
        { q: 'How do you write <em>5 May</em>?', opts: ['el cinco de mayo', 'el quinto de mayo', 'el mayo cinco', 'cinco mayo'], a: 0, e: 'el + cardinal number + de + month.' },
        { q: 'How do you say <em>on Mondays</em>?', opts: ['el lunes', 'los lunes', 'en lunes', 'un lunes'], a: 1, e: 'Plural article for a habit: los lunes.' },
        { q: 'Which month is <strong>agosto</strong>?', opts: ['April', 'August', 'October', 'June'], a: 1, e: 'Agosto is August.' },
        { q: 'How do you write <em>the first of January</em>?', opts: ['el primero de enero', 'el uno de enero', 'el uno enero', 'el primer de enero'], a: 1, e: 'Spanish uses el uno, not el primero.' },
        { q: 'Type: <em>My birthday is the twentieth of September</em>:', a: ['mi cumpleaños es el veinte de septiembre', 'mi cumpleanos es el veinte de septiembre'], e: 'Mi cumpleaños es el veinte de septiembre.' },
        { q: '<strong>Una vez a la semana</strong> means:', opts: ['once a week', 'once a month', 'every week', 'one week'], a: 0, e: 'Una vez a la semana: once a week.' },
        { q: 'Which day comes after <strong>miércoles</strong>?', opts: ['martes', 'jueves', 'viernes', 'lunes'], a: 1, e: 'Miércoles then jueves.' },
        { q: 'How do you ask someone\'s birthday?', opts: ['¿Cuándo es tu cumpleaños?', '¿Qué es tu cumpleaños?', '¿Cuál cumpleaños?', '¿Dónde es tu cumpleaños?'], a: 0, e: '¿Cuándo es tu cumpleaños?' }
      ],
      speak: 'Say today\'s day and date, your birthday, three things you do every week and how often, and one thing you do only from time to time.'
    }
  ]
};
