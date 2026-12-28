export default {
  n: 2,
  name: 'People and things',
  es: 'Personas y cosas',
  color: 'gold',
  tint: 'rgba(184,118,20,.15)',
  blurb: 'Nouns have a gender, "to be" is two different verbs, and adjectives have to agree with what they describe. This is the unit where Spanish stops being English with Spanish words.',
  lessons: [
    /* ---------------------------------------------------------------- 05 */
    {
      slug: '05',
      title: 'Gender, articles and plurals',
      es: 'El género y los artículos',
      mins: 26,
      can: [
        'Tell whether a noun is masculine or feminine, and know the exceptions',
        'Use el, la, los, las and un, una, unos, unas correctly',
        'Turn any noun into a plural, including the awkward ones',
        'Stop guessing: know how to learn a noun so the gender sticks'
      ],
      video: { id: 'YeTIwDcKwZ4', title: 'Definite and Indefinite Articles in Spanish', channel: 'The Language Tutor - Spanish', len: '6 min' },
      sections: [
        {
          h: 'Every noun has a gender',
          p: [
            'In Spanish, every single thing is masculine or feminine. Not because anyone decided a table is female, but because the grammar needs it: the article in front, and any adjective attached, have to match. A table is <em>la mesa</em>, a book is <em>el libro</em>, and nothing about the objects explains why.',
            'This is the first place English speakers get lost, because English has one word for "the" and no gender at all. The fix is simple and boring: learn each noun with its article attached. Not <em>mesa</em> but <em>la mesa</em>. Do that from today and you will rarely get it wrong.'
          ]
        },
        {
          h: 'The definite article: the',
          table: {
            head: ['', 'Singular', 'Plural'],
            rows: [
              ['masculine', 'el libro <span class="say">the book</span>', 'los libros <span class="say">the books</span>'],
              ['feminine', 'la mesa <span class="say">the table</span>', 'las mesas <span class="say">the tables</span>']
            ]
          },
          note: { kind: 'tip', title: 'el with a feminine noun', body: 'A few feminine nouns start with a stressed <em>a</em> sound and take <strong>el</strong> to avoid two a sounds colliding: <em>el agua</em>, <em>el aula</em>, <em>el hambre</em>. They are still feminine: <em>el agua fría</em>.' }
        },
        {
          h: 'The indefinite article: a, some',
          table: {
            head: ['', 'Singular', 'Plural'],
            rows: [
              ['masculine', 'un libro <span class="say">a book</span>', 'unos libros <span class="say">some books</span>'],
              ['feminine', 'una mesa <span class="say">a table</span>', 'unas mesas <span class="say">some tables</span>']
            ]
          },
          examples: [
            ['Tengo un perro y dos gatos.', 'I have a dog and two cats.'],
            ['Necesito unas sillas.', 'I need some chairs.'],
            ['Es una ciudad pequeña.', 'It is a small city.']
          ]
        },
        {
          h: 'The -o / -a rule, and the exceptions worth knowing',
          p: ['Most nouns ending in <strong>-o</strong> are masculine and most ending in <strong>-a</strong> are feminine. That covers roughly four out of five nouns. The rest you learn as you meet them, and these are the ones you will meet first:'],
          table: {
            head: ['Noun', 'Gender', 'Why it matters'],
            rows: [
              ['el día', 'masculine', 'Ends in -a but takes el: el día, buenos días'],
              ['el mapa', 'masculine', 'From Greek, like el problema and el idioma'],
              ['el problema', 'masculine', 'el problema, un problema'],
              ['el idioma', 'masculine', 'el idioma español'],
              ['la mano', 'feminine', 'Ends in -o but takes la: la mano'],
              ['la foto', 'feminine', 'Short for la fotografía'],
              ['la moto', 'feminine', 'Short for la motocicleta'],
              ['el planeta', 'masculine', 'el planeta Tierra']
            ]
          },
          note: { kind: 'warn', title: 'Words in -ción, -dad, -tad, -umbre', body: 'These are always feminine: <em>la estación</em>, <em>la ciudad</em>, <em>la libertad</em>, <em>la costumbre</em>. Words in <em>-ma</em> from Greek are usually masculine. Two reliable patterns worth memorising.' }
        },
        {
          h: 'Plurals: three rules and two traps',
          table: {
            head: ['If the noun ends in…', 'Add', 'Example'],
            rows: [
              ['a vowel', '-s', 'libro → libros · mesa → mesas'],
              ['a consonant', '-es', 'ciudad → ciudades · hotel → hoteles'],
              ['-z', '-ces', 'lápiz → lápices · luz → luces'],
              ['-ión', '-ones, accent dropped', 'estación → estaciones'],
              ['a stressed final vowel with an accent', 'the accent disappears', 'joven → jóvenes keeps it, examen → exámenes moves it']
            ]
          },
          examples: [
            ['el libro → los libros', 'The article changes too, not just the noun.'],
            ['la ciudad → las ciudades', 'Feminine plural takes las.'],
            ['un lápiz → unos lápices', 'z becomes c before -es.'],
            ['el examen → los exámenes', 'The accent moves to keep the stress where it was.']
          ]
        },
        {
          h: 'How to actually learn this',
          list: [
            'Never write a noun alone. Write <strong>la mesa</strong>, <strong>el libro</strong>, and say the article out loud with it.',
            'Group by ending, not by topic: all the -ción words together are all feminine, and that is one fact instead of twenty.',
            'When you get one wrong, correct the article immediately and out loud. The mistake lives in the article, not the noun.',
            'Plural first, then gender: if you can say <em>las ciudades</em>, you already own the gender.'
          ]
        }
      ],
      key: [
        'Every noun is masculine or feminine, and the article and adjectives must match.',
        'el / la / los / las for "the"; un / una / unos / unas for "a, some".',
        'Most -o nouns are masculine, most -a nouns feminine; el día, el mapa, el problema, el idioma and la mano are the exceptions to know first.',
        '-s after a vowel, -es after a consonant, -z → -ces; articles pluralise with the noun.',
        'Learn every noun with its article attached.'
      ],
      vocab: [
        { es: 'el libro', en: 'the book', say: 'el LEE-broh' },
        { es: 'la mesa', en: 'the table', say: 'lah MEH-sah' },
        { es: 'la casa', en: 'the house', say: 'lah KAH-sah' },
        { es: 'el coche', en: 'the car (Latin America: el carro, el auto)', say: 'el KOH-cheh' },
        { es: 'la ciudad', en: 'the city', say: 'lah syoo-DAHD' },
        { es: 'el día', en: 'the day', say: 'el DEE-ah' },
        { es: 'el mapa', en: 'the map', say: 'el MAH-pah' },
        { es: 'el problema', en: 'the problem', say: 'el proh-BLEH-mah' },
        { es: 'el idioma', en: 'the language', say: 'el ee-DYOH-mah' },
        { es: 'la mano', en: 'the hand', say: 'lah MAH-noh' },
        { es: 'el hombre', en: 'the man', say: 'el OHM-breh' },
        { es: 'la mujer', en: 'the woman', say: 'lah moo-HEHR' },
        { es: 'el amigo, la amiga', en: 'the friend', say: 'el ah-MEE-goh' },
        { es: 'el restaurante', en: 'the restaurant', say: 'el res-tow-RAHN-teh' },
        { es: 'la estación', en: 'the station', say: 'lah es-tah-SYOHN' },
        { es: 'el país', en: 'the country', say: 'el pah-EES' },
        { es: 'la calle', en: 'the street', say: 'lah KAH-yeh' },
        { es: 'el lápiz', en: 'the pencil', say: 'el LAH-pees' },
        { es: 'la luz', en: 'the light', say: 'lah looth' },
        { es: 'el examen', en: 'the exam', say: 'el ek-SAH-men' },
        { es: 'el agua', en: 'the water', say: 'el AH-gwah' },
        { es: 'la foto', en: 'the photo', say: 'lah FOH-toh' },
        { es: 'la silla', en: 'the chair', say: 'lah SEE-yah' },
        { es: 'el perro, la perra', en: 'the dog', say: 'el PEH-rroh' },
        { es: 'el gato, la gata', en: 'the cat', say: 'el GAH-toh' }
      ],
      ex: [
        { q: 'Which is correct?', opts: ['el mesa', 'la mesa', 'los mesa', 'la libro'], a: 1, e: 'Mesa ends in -a, so it is feminine: la mesa.' },
        { q: 'Choose the right article: ___ problema', opts: ['la', 'el', 'las', 'una'], a: 1, e: 'Problema comes from Greek and is masculine despite the -a.' },
        { q: 'What is the plural of <strong>la ciudad</strong>?', opts: ['las ciudads', 'las ciudades', 'los ciudades', 'las ciudadas'], a: 1, e: 'Consonant ending takes -es, and the article follows: las ciudades.' },
        { q: 'What is the plural of <strong>el lápiz</strong>?', opts: ['los lápizes', 'los lápices', 'los lápizs', 'las lápices'], a: 1, e: 'Z becomes c before -es: lápices.' },
        { q: 'Which noun is feminine?', opts: ['el día', 'la mano', 'el mapa', 'el idioma'], a: 1, e: 'La mano is the classic -o exception.' },
        { q: 'Type the missing article: ___ agua está fría.', a: ['el'], e: 'El agua, because a stressed a needs el, but the adjective stays feminine: fría.' },
        { q: '<strong>Unos</strong> means:', opts: ['one', 'some (masculine)', 'some (feminine)', 'the'], a: 1, e: 'Unos libros: some books, masculine plural.' },
        { q: 'Which pair is wrong?', opts: ['la estación / las estaciones', 'el examen / los exámenes', 'la foto / las fotas', 'el hotel / los hoteles'], a: 2, e: 'Foto keeps its -o in the plural: las fotos.' }
      ],
      speak: 'Look around the room and name ten objects with their article out loud: <em>la mesa, el libro, la silla…</em> Then say five of them in the plural.'
    },

    /* ---------------------------------------------------------------- 06 */
    {
      slug: '06',
      title: 'ser: who you are, and what things are',
      es: 'El verbo ser',
      mins: 25,
      can: [
        'Conjugate ser in all six forms',
        'Use ser for identity, origin, nationality, profession and relationships',
        'Say what something is made of, and who it belongs to',
        'Recognise the cases where English "is" is actually estar, not ser'
      ],
      video: { id: 'bmpPhSNt1J4', title: 'Master the Verb SER in Spanish', channel: 'The Language Tutor - Spanish', len: '10 min' },
      sections: [
        {
          h: 'The six forms',
          p: ['<strong>Ser</strong> is irregular in the first person and in the stress pattern, and it is the most useful verb in the language. Learn the six forms as a chant; they come back in every lesson from here.'],
          table: {
            head: ['Person', 'Form', 'Say it'],
            rows: [
              ['yo', 'soy', 'soy'],
              ['tú', 'eres', 'EH-rehs'],
              ['él / ella / usted', 'es', 'es'],
              ['nosotros / nosotras', 'somos', 'SOH-mohs'],
              ['vosotros / vosotras', 'sois', 'soys'],
              ['ellos / ellas / ustedes', 'son', 'sohn']
            ]
          },
          note: { kind: 'tip', title: 'vosotros is Spain only', body: 'In Latin America the plural "you" is <strong>ustedes</strong> and it takes <em>son</em>. In Spain, <em>vosotros</em> with <em>sois</em> is for friends; ustedes with <em>son</em> is formal. You only need to recognise vosotros; you can always use ustedes.' }
        },
        {
          h: 'What ser is for',
          table: {
            head: ['Use', 'Example', 'English'],
            rows: [
              ['identity', 'Soy Adam.', 'I am Adam.'],
              ['origin', 'Soy de Egipto.', 'I am from Egypt.'],
              ['nationality', 'Es española.', 'She is Spanish.'],
              ['profession', 'Somos estudiantes.', 'We are students.'],
              ['relationships', 'Ella es mi hermana.', 'She is my sister.'],
              ['defining traits', 'Es alto y muy simpático.', 'He is tall and very friendly.'],
              ['the time and dates', 'Son las tres. Hoy es lunes.', 'It is three o\'clock. Today is Monday.'],
              ['material and possession', 'Es de madera. Es de Ana.', 'It is made of wood. It is Ana\'s.']
            ]
          },
          p2: ''
        },
        {
          h: 'Defining traits, not moods',
          p: ['The line between ser and estar is the subject of unit 2 lesson 7, but you can hold this much now: <strong>ser</strong> describes what something <em>is</em>, the part that would still be true next month. <strong>Estar</strong> describes how it <em>is right now</em>.'],
          examples: [
            ['Soy alegre.', 'I am a cheerful person. (my character)'],
            ['Estoy alegre hoy.', 'I am happy today. (my mood)'],
            ['Es guapa.', 'She is good-looking. (how she is)'],
            ['Está guapa esta noche.', 'She looks good tonight. (right now)'],
            ['Es aburrido.', 'He is boring. (a boring person)'],
            ['Está aburrido.', 'He is bored. (right now)']
          ],
          note: { kind: 'warn', title: 'Two sentences that change the meaning', body: '<em>Es aburrido</em> insults someone\'s personality. <em>Está aburrido</em> says they are bored. The same pair works with <em>listo</em>: <em>es listo</em> (clever) and <em>está listo</em> (ready).' }
        },
        {
          h: 'Asking and answering',
          dialogue: [
            { who: 'Ana', es: '¿Eres de aquí?', en: 'Are you from here?' },
            { who: 'Luis', es: 'No, soy de Sevilla, pero vivo en Madrid.', en: 'No, I am from Seville, but I live in Madrid.' },
            { who: 'Ana', es: '¿Y a qué te dedicas?', en: 'And what do you do?' },
            { who: 'Luis', es: 'Soy profesor de historia. ¿Y tú?', en: 'I am a history teacher. And you?' },
            { who: 'Ana', es: 'Soy médica. Trabajo en el hospital.', en: 'I am a doctor. I work at the hospital.' },
            { who: 'Luis', es: '¡Qué bien! ¿Son difíciles los turnos?', en: 'Nice! Are the shifts hard?' }
          ]
        },
        {
          h: 'Negation and questions with ser',
          p: ['To make a sentence negative, put <strong>no</strong> directly before the verb. To ask a yes/no question, you can simply raise your intonation and add the question marks: the word order does not have to change.'],
          examples: [
            ['No soy de aquí.', 'I am not from here.'],
            ['¿Eres estudiante? — Sí, soy estudiante.', 'Are you a student? — Yes, I am.'],
            ['¿Son españoles? — No, son mexicanos.', 'Are they Spanish? — No, they are Mexican.'],
            ['¿Es de madera? — Sí, es de madera.', 'Is it made of wood? — Yes, it is.']
          ]
        }
      ],
      key: [
        'ser: soy, eres, es, somos, sois, son.',
        'Use ser for identity, origin, nationality, profession, relationships, defining traits, time and material.',
        'No article before a profession: soy profesor.',
        'ser = what something is; estar = how it is right now. Es aburrido vs está aburrido.',
        'Negate with no before the verb; a yes/no question can keep the same word order.'
      ],
      vocab: [
        { es: 'soy', en: 'I am', say: 'soy' },
        { es: 'eres', en: 'you are', say: 'EH-rehs' },
        { es: 'es', en: 'he / she / it is', say: 'es' },
        { es: 'somos', en: 'we are', say: 'SOH-mohs' },
        { es: 'sois', en: 'you all are (Spain)', say: 'soys' },
        { es: 'son', en: 'they / you all are', say: 'sohn' },
        { es: 'el profesor, la profesora', en: 'teacher', say: 'proh-feh-SOR' },
        { es: 'el médico, la médica', en: 'doctor', say: 'el MEH-dee-koh' },
        { es: 'el estudiante', en: 'student', say: 'es-too-DYAHN-teh' },
        { es: 'el abogado, la abogada', en: 'lawyer', say: 'ah-boh-GAH-doh' },
        { es: 'el ingeniero, la ingeniera', en: 'engineer', say: 'een-heh-NYEH-roh' },
        { es: 'alto, alta', en: 'tall', say: 'AHL-toh' },
        { es: 'bajo, baja', en: 'short (height)', say: 'BAH-hoh' },
        { es: 'joven', en: 'young', say: 'HOH-ben' },
        { es: 'viejo, vieja', en: 'old', say: 'BYEH-hoh' },
        { es: 'simpático, simpática', en: 'friendly, nice', say: 'seem-PAH-tee-koh' },
        { es: 'inteligente', en: 'intelligent', say: 'een-teh-lee-HEN-teh' },
        { es: 'trabajador, trabajadora', en: 'hard-working', say: 'trah-bah-hah-DOR' },
        { es: 'alegre', en: 'cheerful', say: 'ah-LEH-greh' },
        { es: 'aburrido, aburrida', en: 'boring / bored', say: 'ah-boo-RREE-doh' },
        { es: 'listo, lista', en: 'clever / ready', say: 'LEES-toh' },
        { es: 'de madera', en: 'made of wood', say: 'deh mah-DEH-rah' },
        { es: 'mi hermana', en: 'my sister', say: 'mee ehr-MAH-nah' },
        { es: 'el turno', en: 'the shift (at work)', say: 'el TOOR-noh' }
      ],
      ex: [
        { q: 'Complete: Yo ___ de Egipto.', opts: ['soy', 'es', 'eres', 'somos'], a: 0, e: 'First person of ser is soy.' },
        { q: 'Complete: Ellos ___ estudiantes.', opts: ['son', 'es', 'sois', 'somos'], a: 0, e: 'Ellos takes son.' },
        { q: 'Which is correct?', opts: ['Soy un médico.', 'Soy médico.', 'Soy de médico.', 'Me llamo médico.'], a: 1, e: 'No article before a profession.' },
        { q: '<strong>Es aburrido</strong> means:', opts: ['he is bored', 'he is boring', 'he is boring right now', 'he was boring'], a: 1, e: 'With ser it is a defining trait: a boring person. Está aburrido is bored.' },
        { q: 'Type: <em>We are from Spain</em> (group of women):', a: ['somos de españa', 'somos de espana'], e: 'Somos de España. The verb does not change for gender.' },
        { q: 'Which sentence uses ser correctly?', opts: ['Estoy español.', 'Soy en el parque.', 'Soy de Marruecos.', 'Soy cansado.'], a: 2, e: 'Origin takes ser + de. Location and states take estar.' },
        { q: '<strong>Son las tres</strong> means:', opts: ['They are three.', 'It is three o\'clock.', 'There are three.', 'We are three.'], a: 1, e: 'Telling the time uses ser: son las tres.' },
        { q: 'Type the missing word: ¿___ tú español? (are you…)', a: ['eres'], e: '¿Eres tú español? Eres is the tú form.' }
      ],
      speak: 'Describe yourself with ser in six sentences: name, origin, nationality, job, one personality trait, one relationship. Then describe a friend using the él/ella forms.'
    },

    /* ---------------------------------------------------------------- 07 */
    {
      slug: '07',
      title: 'estar and hay: where things are',
      es: 'Estar y hay',
      mins: 26,
      can: [
        'Conjugate estar and use it for location and temporary states',
        'Use hay for "there is" and "there are", singular and plural',
        'Choose correctly between hay and está in a sentence',
        'Say where something is with the prepositions of place'
      ],
      video: { id: '5-QwV1YpgGc', title: 'Hay, Es & Está: Which to Use & When?', channel: 'Tell Me In Spanish', len: '7 min' },
      sections: [
        {
          h: 'The six forms of estar',
          table: {
            head: ['Person', 'Form', 'Say it'],
            rows: [
              ['yo', 'estoy', 'es-TOY'],
              ['tú', 'estás', 'es-TAHS'],
              ['él / ella / usted', 'está', 'es-TAH'],
              ['nosotros', 'estamos', 'es-TAH-mohs'],
              ['vosotros', 'estáis', 'es-TYSS'],
              ['ellos / ellas / ustedes', 'están', 'es-TAHN']
            ]
          },
          p2: ''
        },
        {
          h: 'What estar is for',
          table: {
            head: ['Use', 'Example', 'English'],
            rows: [
              ['location of a known thing', 'El banco está en la plaza.', 'The bank is in the square.'],
              ['temporary states', 'Estoy cansado.', 'I am tired.'],
              ['feelings right now', 'Está contenta hoy.', 'She is happy today.'],
              ['ongoing actions', 'Estamos estudiando.', 'We are studying.'],
              ['conditions', 'La tienda está cerrada.', 'The shop is closed.']
            ]
          },
          note: { kind: 'tip', title: 'Location always takes estar', body: 'Even for a building that will never move: <em>Madrid está en España</em>. If you are saying <em>where</em>, the verb is estar.' }
        },
        {
          h: 'hay: there is, there are',
          p: ['<strong>Hay</strong> is one word for both singular and plural. It never changes, and it never takes an article: <em>hay un banco</em>, <em>hay dos bancos</em>, <em>hay bancos</em>. Use it to say that something exists, without saying exactly which one.'],
          examples: [
            ['Hay un supermercado en mi calle.', 'There is a supermarket on my street.'],
            ['Hay tres habitaciones.', 'There are three rooms.'],
            ['¿Hay wifi?', 'Is there wifi?'],
            ['No hay leche.', 'There is no milk.'],
            ['Hay mucha gente.', 'There are a lot of people.'],
            ['¿Cuántos hay?', 'How many are there?']
          ]
        },
        {
          h: 'hay or está: the one rule that settles it',
          p: ['Use <strong>hay</strong> when the thing is new to the conversation, indefinite, or one of many: "there exists". Use <strong>está / están</strong> when you are talking about a specific thing you both already know: "it is located".'],
          table: {
            head: ['Sentence', 'Why'],
            rows: [
              ['Hay una farmacia cerca.', 'A pharmacy, any pharmacy: new information.'],
              ['La farmacia está cerca.', 'The pharmacy, the one we both mean: known.'],
              ['¿Hay un baño aquí?', 'Asking whether one exists.'],
              ['El baño está al fondo.', 'Telling you where that one is.'],
              ['Hay muchos hoteles.', 'A quantity of them.'],
              ['Mi hotel está en el centro.', 'One specific hotel, mine.']
            ]
          },
          note: { kind: 'warn', title: 'Never hay el', body: '<em>Hay el banco</em> is wrong. If the noun takes <em>el</em> or <em>la</em>, you are talking about a known thing, so you need <em>está</em>: <em>el banco está…</em>. If you need hay, drop the article: <em>hay un banco</em>.' }
        },
        {
          h: 'Prepositions of place',
          table: {
            head: ['Spanish', 'English', 'Example'],
            rows: [
              ['en', 'in, on, at', 'en el centro'],
              ['al lado de', 'next to', 'al lado del banco'],
              ['enfrente de', 'opposite', 'enfrente de la estación'],
              ['delante de', 'in front of', 'delante del hotel'],
              ['detrás de', 'behind', 'detrás de la iglesia'],
              ['cerca de', 'near', 'cerca de aquí'],
              ['lejos de', 'far from', 'lejos del centro'],
              ['encima de', 'on top of', 'encima de la mesa'],
              ['debajo de', 'under', 'debajo de la silla'],
              ['entre', 'between', 'entre la farmacia y el bar'],
              ['a la derecha de', 'to the right of', 'a la derecha de la plaza'],
              ['a la izquierda de', 'to the left of', 'a la izquierda del museo']
            ]
          },
          note: { kind: 'tip', title: 'de + el = del', body: 'Two contractions only: <em>de + el → del</em> and <em>a + el → al</em>. So it is <em>al lado del banco</em>, never <em>al lado de el banco</em>.' }
        },
        {
          h: 'A street conversation',
          dialogue: [
            { who: 'Tú', es: 'Perdón, ¿hay un banco cerca?', en: 'Excuse me, is there a bank near here?' },
            { who: 'Ella', es: 'Sí, hay uno al lado de la farmacia.', en: 'Yes, there is one next to the pharmacy.' },
            { who: 'Tú', es: '¿Y la farmacia dónde está?', en: 'And where is the pharmacy?' },
            { who: 'Ella', es: 'Está enfrente de la plaza, a la derecha.', en: 'It is opposite the square, on the right.' },
            { who: 'Tú', es: '¿Está lejos?', en: 'Is it far?' },
            { who: 'Ella', es: 'No, está muy cerca. Cinco minutos.', en: 'No, it is very close. Five minutes.' }
          ]
        }
      ],
      key: [
        'estar: estoy, estás, está, estamos, estáis, están.',
        'estar for location, temporary states, feelings right now and ongoing actions.',
        'hay means "there is / there are" and never changes form. Never hay el or hay la.',
        'hay introduces something new or indefinite; está locates something already known.',
        'de + el → del, a + el → al.'
      ],
      vocab: [
        { es: 'estoy', en: 'I am (state, location)', say: 'es-TOY' },
        { es: 'estás', en: 'you are', say: 'es-TAHS' },
        { es: 'está', en: 'he / she / it is', say: 'es-TAH' },
        { es: 'estamos', en: 'we are', say: 'es-TAH-mohs' },
        { es: 'están', en: 'they are', say: 'es-TAHN' },
        { es: 'hay', en: 'there is / there are', say: 'eye' },
        { es: 'cansado, cansada', en: 'tired', say: 'kahn-SAH-doh' },
        { es: 'contento, contenta', en: 'happy, pleased', say: 'kohn-TEN-toh' },
        { es: 'triste', en: 'sad', say: 'TREES-teh' },
        { es: 'enfermo, enferma', en: 'ill', say: 'en-FEHR-moh' },
        { es: 'ocupado, ocupada', en: 'busy', say: 'oh-koo-PAH-doh' },
        { es: 'libre', en: 'free, available', say: 'LEE-breh' },
        { es: 'abierto, abierta', en: 'open', say: 'ah-BYEHR-toh' },
        { es: 'cerrado, cerrada', en: 'closed', say: 'seh-RRAH-doh' },
        { es: 'aquí', en: 'here', say: 'ah-KEE' },
        { es: 'allí', en: 'there', say: 'ah-YEE' },
        { es: 'cerca', en: 'near', say: 'SEHR-kah' },
        { es: 'lejos', en: 'far', say: 'LEH-hohs' },
        { es: 'al lado de', en: 'next to', say: 'ahl LAH-doh deh' },
        { es: 'enfrente de', en: 'opposite', say: 'en-FREN-teh deh' },
        { es: 'detrás de', en: 'behind', say: 'deh-TRAHS deh' },
        { es: 'delante de', en: 'in front of', say: 'deh-LAHN-teh deh' },
        { es: 'encima de', en: 'on top of', say: 'en-SEE-mah deh' },
        { es: 'debajo de', en: 'under', say: 'deh-BAH-hoh deh' },
        { es: 'entre', en: 'between', say: 'EN-treh' },
        { es: 'el baño', en: 'the bathroom', say: 'el BAH-nyoh' },
        { es: 'la cocina', en: 'the kitchen', say: 'lah koh-SEE-nah' },
        { es: 'el dormitorio', en: 'the bedroom', say: 'el dor-mee-TOH-ryoh' },
        { es: 'la tienda', en: 'the shop', say: 'lah TYEN-dah' },
        { es: 'el banco', en: 'the bank', say: 'el BAHN-koh' },
        { es: 'la farmacia', en: 'the pharmacy', say: 'lah far-MAH-syah' },
        { es: 'la plaza', en: 'the square', say: 'lah PLAH-sah' },
        { es: 'el parque', en: 'the park', say: 'el PAR-keh' },
        { es: 'el centro', en: 'the centre', say: 'el SEN-troh' }
      ],
      ex: [
        { q: 'Complete: ___ una farmacia cerca.', opts: ['Está', 'Hay', 'Es', 'Son'], a: 1, e: 'Announcing that one exists: hay.' },
        { q: 'Complete: El baño ___ al fondo.', opts: ['hay', 'está', 'es', 'son'], a: 1, e: 'A known thing, located: está.' },
        { q: 'Which sentence is wrong?', opts: ['Hay un hotel.', 'Hay el hotel.', 'El hotel está aquí.', 'Hay dos hoteles.'], a: 1, e: 'Hay never takes el or la.' },
        { q: 'Complete: Estoy ___ (tired).', opts: ['cansado', 'cansada', 'cansados', 'cansado y'], a: 0, e: 'A man says cansado; a woman says cansada.' },
        { q: 'Type: <em>There are three rooms</em>:', a: ['hay tres habitaciones'], e: 'Hay covers both singular and plural: hay tres habitaciones.' },
        { q: '<strong>Está</strong> is used for:', opts: ['identity', 'origin', 'location and temporary states', 'profession'], a: 2, e: 'Location and how things are right now.' },
        { q: 'Complete: El banco está al lado ___ la plaza.', opts: ['de', 'del', 'a', 'en'], a: 0, e: 'Al lado de la plaza: la does not contract.' },
        { q: 'Complete: Voy ___ supermercado.', opts: ['a el', 'al', 'del', 'de el'], a: 1, e: 'a + el becomes al.' },
        { q: 'Which asks whether something exists?', opts: ['¿Dónde está el baño?', '¿Hay un baño aquí?', '¿Es un baño?', '¿Está el baño?'], a: 1, e: 'Hay asks about existence; está asks about location.' }
      ],
      speak: 'Describe your home out loud in eight sentences, using hay for what exists and está for where each thing is: <em>Hay dos dormitorios. La cocina está al lado del salón.</em>'
    },

    /* ---------------------------------------------------------------- 08 */
    {
      slug: '08',
      title: 'Adjectives: agreement, position and description',
      es: 'Los adjetivos',
      mins: 25,
      can: [
        'Make any adjective agree in gender and number',
        'Put adjectives in the right place, and know when the meaning changes',
        'Use the colours and the twenty adjectives that describe people',
        'Tell muy from mucho'
      ],
      video: { id: 'dN1519IBJtk', title: 'Adjectives in Spanish, Learn Spanish now with Teacher Catalina', channel: 'Teacher Catalina', len: '14 min' },
      sections: [
        {
          h: 'Four forms, not one',
          p: ['An adjective describes a noun, so it has to match it: masculine or feminine, singular or plural. That gives four possible forms for a regular adjective, and you get all four by changing the ending.'],
          table: {
            head: ['', 'Singular', 'Plural'],
            rows: [
              ['masculine', 'el chico alto', 'los chicos altos'],
              ['feminine', 'la chica alta', 'las chicas altas']
            ]
          },
          examples: [
            ['Un libro nuevo. / Una casa nueva.', 'A new book. / A new house.'],
            ['Dos libros nuevos. / Dos casas nuevas.', 'Two new books. / Two new houses.'],
            ['El hombre es simpático. / La mujer es simpática.', 'The man is friendly. / The woman is friendly.']
          ]
        },
        {
          h: 'Adjectives that do not change for gender',
          p: ['Adjectives ending in <strong>-e</strong> or in a consonant only change for plural. This is a big relief: <em>grande</em>, <em>inteligente</em>, <em>fácil</em>, <em>difícil</em>, <em>joven</em> and <em>azul</em> work for both genders.'],
          table: {
            head: ['Adjective', 'Masculine', 'Feminine'],
            rows: [
              ['grande', 'un chico grande', 'una chica grande'],
              ['inteligente', 'un hombre inteligente', 'una mujer inteligente'],
              ['fácil', 'un examen fácil', 'una pregunta fácil'],
              ['difícil', 'un libro difícil', 'una tarea difícil'],
              ['azul', 'un coche azul', 'una casa azul'],
              ['joven', 'un chico joven', 'una chica joven']
            ]
          },
          note: { kind: 'warn', title: 'The four that end in -or', body: 'Adjectives ending in -or add <strong>-a</strong> for feminine: <em>trabajador / trabajadora</em>, <em>hablador / habladora</em>. Nationalities in -és, -án, -ón do the same: <em>inglés / inglesa</em>, <em>alemán / alemana</em>.' }
        },
        {
          h: 'Where the adjective goes',
          p: ['Spanish normally puts the adjective <strong>after</strong> the noun. This is the opposite of English, and it is not a stylistic choice: <em>un coche rojo</em>, not <em>un rojo coche</em>.'],
          examples: [
            ['una casa blanca', 'a white house'],
            ['un café pequeño', 'a small coffee'],
            ['dos chicas españolas', 'two Spanish girls'],
            ['los libros nuevos', 'the new books']
          ],
          p2: '<p>A few adjectives can go before the noun, and then they usually say something more general or emotional: <em>un gran hombre</em> (a great man) against <em>un hombre grande</em> (a big man). Numbers and possessives always go first.</p>'
        },
        {
          h: 'The colours',
          table: {
            head: ['Spanish', 'English', 'Note'],
            rows: [
              ['rojo', 'red', 'rojo / roja / rojos / rojas'],
              ['azul', 'blue', 'azul / azules'],
              ['verde', 'green', 'verde / verdes'],
              ['amarillo', 'yellow', 'amarillo / amarilla'],
              ['negro', 'black', 'negro / negra'],
              ['blanco', 'white', 'blanco / blanca'],
              ['gris', 'grey', 'gris / grises'],
              ['naranja', 'orange', 'does not change'],
              ['rosa', 'pink', 'does not change'],
              ['marrón', 'brown', 'marrón / marrones']
            ]
          },
          examples: [
            ['Tengo una camisa blanca y unos zapatos negros.', 'I have a white shirt and black shoes.'],
            ['Mi coche es rojo. Mi casa es blanca.', 'My car is red. My house is white.']
          ]
        },
        {
          h: 'muy and mucho',
          p: ['Two words that both translate as "very" or "a lot", and they are not interchangeable. <strong>Muy</strong> goes before an adjective or adverb. <strong>Mucho</strong> goes with a verb, or before a noun where it has to agree.'],
          table: {
            head: ['Use', 'Example', 'English'],
            rows: [
              ['muy + adjective', 'Es muy alto.', 'He is very tall.'],
              ['muy + adverb', 'Habla muy rápido.', 'He speaks very fast.'],
              ['mucho + verb', 'Trabajo mucho.', 'I work a lot.'],
              ['mucho/a/os/as + noun', 'Tengo muchos amigos.', 'I have a lot of friends.'],
              ['mucho + comparative', 'Es mucho más caro.', 'It is much more expensive.']
            ]
          },
          note: { kind: 'warn', title: 'Never muy mucho', body: '<em>Es muy mucho caro</em> is a classic beginner sentence and it is wrong twice. Either <em>es muy caro</em> or <em>es mucho más caro</em>.' }
        },
        {
          h: 'Describing a person',
          p: ['This is the paragraph you will actually use: a physical description, a personality, and one thing they are doing.'],
          examples: [
            ['Mi hermana es alta y delgada. Tiene el pelo negro y los ojos marrones.', 'My sister is tall and slim. She has black hair and brown eyes.'],
            ['Es muy simpática y bastante trabajadora, pero hoy está cansada.', 'She is very friendly and quite hard-working, but today she is tired.'],
            ['Mi mejor amigo es bajo, gracioso y un poco perezoso.', 'My best friend is short, funny and a little lazy.']
          ]
        }
      ],
      key: [
        'Adjectives agree in gender and number: alto / alta / altos / altas.',
        'Adjectives in -e or a consonant only change for plural: grande, inteligente, azul, fácil.',
        'The adjective normally follows the noun: un coche rojo.',
        'A few adjectives before the noun change the meaning: un gran hombre vs un hombre grande.',
        'muy before adjectives and adverbs; mucho with verbs and nouns, where it agrees.'
      ],
      vocab: [
        { es: 'rojo, roja', en: 'red', say: 'RROH-hoh' },
        { es: 'azul', en: 'blue', say: 'ah-SOOL' },
        { es: 'verde', en: 'green', say: 'BEHR-deh' },
        { es: 'amarillo, amarilla', en: 'yellow', say: 'ah-mah-REE-yoh' },
        { es: 'negro, negra', en: 'black', say: 'NEH-groh' },
        { es: 'blanco, blanca', en: 'white', say: 'BLAHN-koh' },
        { es: 'gris', en: 'grey', say: 'grees' },
        { es: 'naranja', en: 'orange', say: 'nah-RAHN-hah' },
        { es: 'marrón', en: 'brown', say: 'mah-RROHN' },
        { es: 'grande', en: 'big', say: 'GRAHN-deh' },
        { es: 'pequeño, pequeña', en: 'small', say: 'peh-KEH-nyoh' },
        { es: 'alto, alta', en: 'tall', say: 'AHL-toh' },
        { es: 'bajo, baja', en: 'short', say: 'BAH-hoh' },
        { es: 'delgado, delgada', en: 'slim', say: 'del-GAH-doh' },
        { es: 'gordo, gorda', en: 'fat, overweight', say: 'GOR-doh' },
        { es: 'guapo, guapa', en: 'good-looking', say: 'GWAH-poh' },
        { es: 'nuevo, nueva', en: 'new', say: 'NWEH-boh' },
        { es: 'viejo, vieja', en: 'old', say: 'BYEH-hoh' },
        { es: 'amable', en: 'kind', say: 'ah-MAH-bleh' },
        { es: 'gracioso, graciosa', en: 'funny', say: 'grah-SYOH-soh' },
        { es: 'serio, seria', en: 'serious', say: 'SEH-ryoh' },
        { es: 'tranquilo, tranquila', en: 'calm', say: 'trahn-KEE-loh' },
        { es: 'perezoso, perezosa', en: 'lazy', say: 'peh-reh-SOH-soh' },
        { es: 'trabajador, trabajadora', en: 'hard-working', say: 'trah-bah-hah-DOR' },
        { es: 'caro, cara', en: 'expensive', say: 'KAH-roh' },
        { es: 'barato, barata', en: 'cheap', say: 'bah-RAH-toh' },
        { es: 'fácil', en: 'easy', say: 'FAH-seel' },
        { es: 'difícil', en: 'difficult', say: 'dee-FEE-seel' },
        { es: 'el pelo', en: 'the hair', say: 'el PEH-loh' },
        { es: 'los ojos', en: 'the eyes', say: 'lohs OH-hohs' },
        { es: 'muy', en: 'very', say: 'mooy' },
        { es: 'mucho', en: 'a lot, much', say: 'MOO-choh' },
        { es: 'bastante', en: 'quite', say: 'bahs-TAHN-teh' },
        { es: 'un poco', en: 'a little', say: 'oon POH-koh' }
      ],
      ex: [
        { q: 'Choose the correct form: una casa ___', opts: ['blanco', 'blanca', 'blancos', 'blancas'], a: 1, e: 'Casa is feminine singular: blanca.' },
        { q: 'Choose the correct form: dos chicos ___', opts: ['alto', 'alta', 'altos', 'altas'], a: 2, e: 'Masculine plural: altos.' },
        { q: 'Which adjective does NOT change for gender?', opts: ['alto', 'simpático', 'grande', 'nuevo'], a: 2, e: 'Grande ends in -e, so it only changes for plural.' },
        { q: 'Where does the adjective normally go?', opts: ['before the noun', 'after the noun', 'at the end of the sentence', 'before the verb'], a: 1, e: 'Un coche rojo, not un rojo coche.' },
        { q: 'Type: <em>a very tall woman</em>:', a: ['una mujer muy alta'], e: 'Muy goes before the adjective, and alta agrees with mujer.' },
        { q: 'Which is correct?', opts: ['Trabajo muy.', 'Es muy mucho caro.', 'Trabajo mucho.', 'Tengo muy amigos.'], a: 2, e: 'Mucho with a verb; muy with adjectives.' },
        { q: 'Complete: Tengo ___ amigos en Madrid.', opts: ['muy', 'muchos', 'mucha', 'mucho'], a: 1, e: 'Muchos agrees with amigos, masculine plural.' },
        { q: '<strong>Un gran hombre</strong> means:', opts: ['a big man', 'a great man', 'a tall man', 'an old man'], a: 1, e: 'Before the noun, gran means great. Un hombre grande is a big man.' }
      ],
      speak: 'Describe three people you know in three sentences each: two physical adjectives, two personality adjectives, and one thing they are doing right now with estar.'
    }
  ]
};
