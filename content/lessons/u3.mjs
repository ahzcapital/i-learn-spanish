import { lesson27 } from './lesson27.mjs';

export default {
  n: 3,
  name: 'The present tense',
  es: 'El presente',
  color: 'green',
  tint: 'rgba(42,101,83,.13)',
  blurb: 'The tense that does most of the work in Spanish. Five lessons: the three regular patterns, the verb for having, the four irregulars you cannot avoid, and gustar, which is how you say what you like.',
  lessons: [
    /* ---------------------------------------------------------------- 09 */
    {
      slug: '09',
      title: 'Regular -ar verbs in the present',
      es: 'Los verbos en -ar',
      mins: 26,
      can: [
        'Conjugate any regular -ar verb in all six forms',
        'Use the present tense for habits, routines and things happening now',
        'Build a full sentence with a subject, a verb and an object',
        'Ask and answer questions with an -ar verb'
      ],
      video: { id: 'TF71Ca3def8', title: 'AR Verbs in Spanish', channel: 'The Language Tutor - Spanish', len: '11 min' },
      sections: [
        {
          h: 'A verb is a stem plus an ending',
          p: [
            'Every Spanish verb in the dictionary ends in <strong>-ar</strong>, <strong>-er</strong> or <strong>-ir</strong>. That is the infinitive, the form you look up. To use it, you cut off the ending and attach a new one that says who is doing the action.',
            'Take <em>hablar</em> (to speak). Remove <em>-ar</em> and you are left with <strong>habl-</strong>, the stem. The stem never changes for a regular verb. Only the ending moves.'
          ]
        },
        {
          h: 'hablar, in full',
          table: {
            head: ['Person', 'Ending', 'Form', 'Meaning'],
            rows: [
              ['yo', '-o', 'hablo', 'I speak'],
              ['tú', '-as', 'hablas', 'you speak'],
              ['él / ella / usted', '-a', 'habla', 'he / she / you (formal) speaks'],
              ['nosotros', '-amos', 'hablamos', 'we speak'],
              ['vosotros', '-áis', 'habláis', 'you all speak (Spain)'],
              ['ellos / ustedes', '-an', 'hablan', 'they / you all speak']
            ]
          },
          note: { kind: 'tip', title: 'The subject is already in the verb', body: 'Because the ending says who, Spanish drops the pronoun most of the time: <em>hablo español</em>, not <em>yo hablo español</em>. Keep the pronoun for emphasis or contrast: <em>yo hablo español, ella habla francés</em>.' }
        },
        {
          h: 'Ten -ar verbs you will use this week',
          table: {
            head: ['Verb', 'Meaning', 'Example'],
            rows: [
              ['trabajar', 'to work', 'Trabajo en un banco.'],
              ['estudiar', 'to study', 'Estudiamos español.'],
              ['comprar', 'to buy', 'Compro pan cada día.'],
              ['pagar', 'to pay', '¿Cómo pago?'],
              ['llegar', 'to arrive', 'Llego a las ocho.'],
              ['tomar', 'to take, to have (a drink)', 'Tomo un café.'],
              ['mirar', 'to look at, to watch', 'Miro la televisión.'],
              ['escuchar', 'to listen to', 'Escucho música.'],
              ['necesitar', 'to need', 'Necesito ayuda.'],
              ['buscar', 'to look for', 'Busco un hotel.']
            ]
          }
        },
        {
          h: 'One tense, three English tenses',
          p: ['The Spanish present covers three things English splits apart. Context decides which one you mean, and you do not need a different form.'],
          examples: [
            ['Hablo español.', 'I speak Spanish. (in general)'],
            ['Hablo español ahora.', 'I am speaking Spanish now. (right now)'],
            ['Hablo español todos los días.', 'I do speak Spanish every day. (habit, emphasis)'],
            ['Trabajo en El Cairo.', 'I work in Cairo. / I am working in Cairo.']
          ]
        },
        {
          h: 'Questions and negatives',
          p: ['To negate, put <strong>no</strong> before the verb. To ask, either raise your intonation with question marks, or put the subject after the verb.'],
          examples: [
            ['No trabajo hoy.', 'I am not working today.'],
            ['¿Trabajas aquí?', 'Do you work here?'],
            ['¿Estudia usted español?', 'Do you study Spanish? (formal)'],
            ['¿Dónde compras el pan?', 'Where do you buy bread?']
          ],
          note: { kind: 'warn', title: 'No double negative problem', body: 'Spanish uses double negatives happily: <em>no trabajo nunca</em> (I never work) is correct. English would call that wrong. In Spanish, <em>no</em> plus <em>nunca</em> is normal.' }
        },
        {
          h: 'A day, in -ar verbs',
          dialogue: [
            { who: 'Ana', es: '¿A qué hora llegas al trabajo?', en: 'What time do you get to work?' },
            { who: 'Luis', es: 'Llego a las nueve. Trabajo hasta las seis.', en: 'I arrive at nine. I work until six.' },
            { who: 'Ana', es: '¿Y qué haces para comer?', en: 'And what do you do for lunch?' },
            { who: 'Luis', es: 'Compro un bocadillo y tomo un café.', en: 'I buy a sandwich and have a coffee.' },
            { who: 'Ana', es: 'Yo también necesito café por la mañana.', en: 'I need coffee in the morning too.' }
          ]
        }
      ],
      key: [
        '-ar endings: -o, -as, -a, -amos, -áis, -an.',
        'Cut the -ar to get the stem, then add the ending: habl- + -o → hablo.',
        'The present covers "I speak", "I am speaking" and "I do speak".',
        'Subject pronouns are usually dropped: the ending already says who.',
        'Negate with no before the verb; Spanish allows double negatives.'
      ],
      vocab: [
        { es: 'hablar', en: 'to speak', say: 'ah-BLAR' },
        { es: 'trabajar', en: 'to work', say: 'trah-bah-HAR' },
        { es: 'estudiar', en: 'to study', say: 'es-too-DYAR' },
        { es: 'comprar', en: 'to buy', say: 'kohm-PRAR' },
        { es: 'pagar', en: 'to pay', say: 'pah-GAR' },
        { es: 'llegar', en: 'to arrive', say: 'yeh-GAR' },
        { es: 'tomar', en: 'to take, to have (a drink)', say: 'toh-MAR' },
        { es: 'mirar', en: 'to look at, watch', say: 'mee-RAR' },
        { es: 'escuchar', en: 'to listen to', say: 'es-koo-CHAR' },
        { es: 'necesitar', en: 'to need', say: 'neh-seh-see-TAR' },
        { es: 'buscar', en: 'to look for', say: 'boos-KAR' },
        { es: 'viajar', en: 'to travel', say: 'byah-HAR' },
        { es: 'cocinar', en: 'to cook', say: 'koh-see-NAR' },
        { es: 'esperar', en: 'to wait for, to hope', say: 'es-peh-RAR' },
        { es: 'llamar', en: 'to call', say: 'yah-MAR' },
        { es: 'el trabajo', en: 'the work, the job', say: 'el trah-BAH-hoh' },
        { es: 'el pan', en: 'the bread', say: 'el pahn' },
        { es: 'el bocadillo', en: 'the sandwich', say: 'el boh-kah-DEE-yoh' },
        { es: 'la ayuda', en: 'the help', say: 'lah ah-YOO-dah' },
        { es: 'hoy', en: 'today', say: 'oy' },
        { es: 'todos los días', en: 'every day', say: 'TOH-dohs lohs DEE-ahs' },
        { es: 'hasta', en: 'until', say: 'AHS-tah' },
        { es: 'por la mañana', en: 'in the morning', say: 'por lah mah-NYAH-nah' }
      ],
      ex: [
        { q: 'Complete: Yo ___ español. (hablar)', opts: ['hablas', 'hablo', 'habla', 'hablamos'], a: 1, e: 'Yo takes -o: hablo.' },
        { q: 'Complete: Nosotros ___ en un banco. (trabajar)', opts: ['trabajan', 'trabajamos', 'trabajáis', 'trabajo'], a: 1, e: 'Nosotros takes -amos.' },
        { q: 'What is the stem of <strong>comprar</strong>?', opts: ['compr', 'comprar', 'compro', 'compr-a'], a: 0, e: 'Drop -ar and you are left with compr-.' },
        { q: '<strong>Estudias</strong> means:', opts: ['I study', 'you study', 'he studies', 'we study'], a: 1, e: '-as is the tú ending.' },
        { q: 'Type: <em>I need a coffee</em>:', a: ['necesito un café', 'necesito un cafe'], e: 'Necesito un café.' },
        { q: 'How do you say <em>they pay</em>?', opts: ['pagan', 'pago', 'pagamos', 'pagas'], a: 0, e: 'Ellos/ellas/ustedes take -an: pagan.' },
        { q: 'Which sentence is correct?', opts: ['No hablo francés.', 'Hablo no francés.', 'No yo hablo francés.', 'Hablo francés no.'], a: 0, e: 'No goes directly before the verb.' },
        { q: 'Type: <em>We work every day</em>:', a: ['trabajamos todos los días', 'trabajamos todos los dias'], e: 'Trabajamos todos los días.' }
      ],
      speak: 'Say five things you do every day using five different -ar verbs, then ask someone else the same questions out loud: <em>¿trabajas? ¿estudias español? ¿compras el pan aquí?</em>'
    },

    /* ---------------------------------------------------------------- 10 */
    {
      slug: '10',
      title: 'Regular -er and -ir verbs',
      es: 'Los verbos en -er y -ir',
      mins: 25,
      can: [
        'Conjugate regular -er and -ir verbs in all six forms',
        'Tell the three conjugation patterns apart at a glance',
        'Use the verbs for eating, drinking, living, reading and writing',
        'Say how often you do something with adverbs of frequency'
      ],
      video: { id: 'P1i5BrPAELU', title: 'ER & IR Verbs for Beginners: Step-by-Step Guide', channel: 'The Language Tutor - Spanish', len: '14 min' },
      sections: [
        {
          h: 'comer and vivir, side by side',
          p: ['The -er and -ir verbs share almost everything. They differ in only two forms: <em>nosotros</em> and <em>vosotros</em>. Learn them together and you have halved the work.'],
          table: {
            head: ['Person', '-er: comer', '-ir: vivir'],
            rows: [
              ['yo', 'como', 'vivo'],
              ['tú', 'comes', 'vives'],
              ['él / ella / usted', 'come', 'vive'],
              ['nosotros', 'comemos', 'vivimos'],
              ['vosotros', 'coméis', 'vivís'],
              ['ellos / ustedes', 'comen', 'viven']
            ]
          },
          note: { kind: 'tip', title: 'The one place they split', body: 'Nosotros: -emos for -er, -imos for -ir. Vosotros: -éis for -er, -ís for -ir. Everywhere else they are identical.' }
        },
        {
          h: 'All three patterns at once',
          table: {
            head: ['Person', '-ar: hablar', '-er: comer', '-ir: vivir'],
            rows: [
              ['yo', '-o → hablo', '-o → como', '-o → vivo'],
              ['tú', '-as → hablas', '-es → comes', '-es → vives'],
              ['él / ella / usted', '-a → habla', '-e → come', '-e → vive'],
              ['nosotros', '-amos → hablamos', '-emos → comemos', '-imos → vivimos'],
              ['vosotros', '-áis → habláis', '-éis → coméis', '-ís → vivís'],
              ['ellos / ustedes', '-an → hablan', '-en → comen', '-en → viven']
            ]
          }
        },
        {
          h: 'The verbs you will meet constantly',
          table: {
            head: ['Verb', 'Meaning', 'Example'],
            rows: [
              ['comer', 'to eat', 'Como a las dos.'],
              ['beber', 'to drink', 'Bebo mucha agua.'],
              ['vivir', 'to live', 'Vivo en El Cairo.'],
              ['aprender', 'to learn', 'Aprendo español.'],
              ['leer', 'to read', 'Leo el periódico.'],
              ['escribir', 'to write', 'Escribo un correo.'],
              ['vender', 'to sell', 'Venden fruta.'],
              ['correr', 'to run', 'Corro por la mañana.'],
              ['abrir', 'to open', 'Abro la tienda a las nueve.'],
              ['subir', 'to go up, to get on', 'Subo al autobús.']
            ]
          }
        },
        {
          h: 'How often: adverbs of frequency',
          table: {
            head: ['Spanish', 'English', 'Where it goes'],
            rows: [
              ['siempre', 'always', 'before the verb, or at the start'],
              ['casi siempre', 'almost always', 'before the verb'],
              ['a menudo', 'often', 'end or start of the sentence'],
              ['a veces', 'sometimes', 'start or end'],
              ['casi nunca', 'almost never', 'before the verb'],
              ['nunca', 'never', 'before the verb, or after no'],
              ['todos los días', 'every day', 'end of the sentence']
            ]
          },
          examples: [
            ['Siempre desayuno en casa.', 'I always have breakfast at home.'],
            ['A veces ceno fuera.', 'Sometimes I eat out for dinner.'],
            ['No bebo café nunca.', 'I never drink coffee.'],
            ['Leo todos los días.', 'I read every day.']
          ],
          note: { kind: 'warn', title: 'nunca after the verb needs no', body: '<em>Nunca bebo café</em> and <em>no bebo café nunca</em> are both correct. <em>Bebo café nunca</em> is not: if nunca comes after the verb, <em>no</em> must come before it.' }
        },
        {
          h: 'A short exchange',
          dialogue: [
            { who: 'Ana', es: '¿Dónde vives?', en: 'Where do you live?' },
            { who: 'Luis', es: 'Vivo en el centro, cerca de la estación.', en: 'I live in the centre, near the station.' },
            { who: 'Ana', es: '¿Y qué desayunas?', en: 'And what do you have for breakfast?' },
            { who: 'Luis', es: 'Como pan con aceite y bebo café. ¿Y tú?', en: 'I have bread with oil and I drink coffee. And you?' },
            { who: 'Ana', es: 'Yo casi nunca desayuno. Solo bebo té.', en: 'I almost never have breakfast. I only drink tea.' }
          ]
        }
      ],
      key: [
        '-er endings: -o, -es, -e, -emos, -éis, -en.',
        '-ir endings: -o, -es, -e, -imos, -ís, -en.',
        'They differ only in nosotros and vosotros.',
        'Frequency adverbs usually go before the verb; nunca after the verb needs no before it.',
        'desayunar, comer and cenar are the three meals: breakfast, lunch, dinner.'
      ],
      vocab: [
        { es: 'comer', en: 'to eat', say: 'koh-MEHR' },
        { es: 'beber', en: 'to drink', say: 'beh-BEHR' },
        { es: 'vivir', en: 'to live', say: 'bee-BEER' },
        { es: 'aprender', en: 'to learn', say: 'ah-pren-DEHR' },
        { es: 'leer', en: 'to read', say: 'leh-EHR' },
        { es: 'escribir', en: 'to write', say: 'es-kree-BEER' },
        { es: 'vender', en: 'to sell', say: 'ben-DEHR' },
        { es: 'abrir', en: 'to open', say: 'ah-BREER' },
        { es: 'subir', en: 'to go up, to get on', say: 'soo-BEER' },
        { es: 'desayunar', en: 'to have breakfast', say: 'deh-sah-yoo-NAR' },
        { es: 'cenar', en: 'to have dinner', say: 'seh-NAR' },
        { es: 'el desayuno', en: 'breakfast', say: 'el deh-sah-YOO-noh' },
        { es: 'la cena', en: 'dinner', say: 'lah SEH-nah' },
        { es: 'el té', en: 'tea', say: 'el teh' },
        { es: 'el agua', en: 'water', say: 'el AH-gwah' },
        { es: 'siempre', en: 'always', say: 'SYEM-preh' },
        { es: 'casi siempre', en: 'almost always', say: 'KAH-see SYEM-preh' },
        { es: 'a menudo', en: 'often', say: 'ah meh-NOO-doh' },
        { es: 'a veces', en: 'sometimes', say: 'ah BEH-sehs' },
        { es: 'casi nunca', en: 'almost never', say: 'KAH-see NOON-kah' },
        { es: 'nunca', en: 'never', say: 'NOON-kah' },
        { es: 'todos los días', en: 'every day', say: 'TOH-dohs lohs DEE-ahs' },
        { es: 'fuera', en: 'outside, out', say: 'FWEH-rah' },
        { es: 'el correo', en: 'the mail, the email', say: 'el koh-RREH-oh' },
        { es: 'el periódico', en: 'the newspaper', say: 'el peh-RYOH-dee-koh' },
        { es: 'solo, solamente', en: 'only', say: 'SOH-loh' }
      ],
      ex: [
        { q: 'Complete: Yo ___ en Madrid. (vivir)', opts: ['vivo', 'vives', 'vive', 'vivimos'], a: 0, e: 'Yo takes -o: vivo.' },
        { q: 'Complete: Nosotros ___ paella. (comer)', opts: ['comemos', 'comimos', 'comen', 'coméis'], a: 0, e: '-er nosotros takes -emos.' },
        { q: 'Which form belongs to -ir verbs only?', opts: ['-emos', '-imos', '-en', '-es'], a: 1, e: '-imos is the -ir nosotros ending; -er takes -emos.' },
        { q: '<strong>Escriben</strong> means:', opts: ['I write', 'you write', 'they write', 'we write'], a: 2, e: '-en is the ellos/ustedes ending.' },
        { q: 'Type: <em>I drink tea every day</em>:', a: ['bebo té todos los días', 'bebo te todos los dias', 'tomo té todos los días'], e: 'Bebo té todos los días.' },
        { q: 'Where does <strong>siempre</strong> usually go?', opts: ['after the verb', 'before the verb', 'at the end only', 'it cannot be used'], a: 1, e: 'Siempre desayuno en casa: before the verb.' },
        { q: 'Which is correct?', opts: ['Bebo nunca café.', 'No bebo nunca café.', 'Nunca no bebo café.', 'No nunca bebo café.'], a: 1, e: 'If nunca follows the verb, no must come before it.' },
        { q: 'Type: <em>We live in Cairo</em>:', a: ['vivimos en el cairo', 'vivimos en cairo'], e: 'Vivimos en El Cairo.' }
      ],
      speak: 'Describe your meals and your week in six sentences using -er and -ir verbs and at least three frequency adverbs. Then say two things you never do.'
    },

    /* ---------------------------------------------------------------- 11 */
    {
      slug: '11',
      title: 'tener: having, age and tengo que',
      es: 'El verbo tener',
      mins: 25,
      can: [
        'Conjugate tener and use it for possession',
        'Say your age, and ask someone else\'s',
        'Use the tener idioms: hungry, thirsty, cold, hot, sleepy, scared, right',
        'Say what you have to do with tener que + infinitive'
      ],
      video: { id: 'A2ctNF_4DtA', title: 'Tener, how to conjugate the verb tener and tener expressions', channel: 'Teacher Catalina', len: '17 min' },
      sections: [
        {
          h: 'The forms',
          p: ['<strong>Tener</strong> is irregular in the first person and stem-changing everywhere else: the <em>e</em> becomes <em>ie</em> in four of the six forms, but not in nosotros or vosotros.'],
          table: {
            head: ['Person', 'Form', 'Say it'],
            rows: [
              ['yo', 'tengo', 'TEN-goh'],
              ['tú', 'tienes', 'TYEH-nehs'],
              ['él / ella / usted', 'tiene', 'TYEH-neh'],
              ['nosotros', 'tenemos', 'teh-NEH-mohs'],
              ['vosotros', 'tenéis', 'teh-NAYS'],
              ['ellos / ustedes', 'tienen', 'TYEH-nen']
            ]
          }
        },
        {
          h: 'Possession',
          examples: [
            ['Tengo un coche pequeño.', 'I have a small car.'],
            ['¿Tienes hermanos? — Sí, tengo dos hermanos.', 'Do you have siblings? — Yes, I have two brothers.'],
            ['No tenemos wifi en casa.', 'We do not have wifi at home.'],
            ['Tiene veinte años.', 'He is twenty years old.'],
            ['¿Cuántos hijos tienen?', 'How many children do they have?']
          ],
          note: { kind: 'warn', title: 'Age uses tener, not ser', body: 'English says "I am 25". Spanish says "I have 25 years": <em>tengo 25 años</em>. <em>Soy 25 años</em> is one of the classic beginner mistakes.' }
        },
        {
          h: 'The tener idioms',
          p: ['Where English says "I am hungry", Spanish says "I have hunger". These are fixed phrases and you will use them every day.'],
          table: {
            head: ['Spanish', 'Literal', 'English'],
            rows: [
              ['tener hambre', 'to have hunger', 'to be hungry'],
              ['tener sed', 'to have thirst', 'to be thirsty'],
              ['tener frío', 'to have cold', 'to be cold'],
              ['tener calor', 'to have heat', 'to be hot'],
              ['tener sueño', 'to have sleep', 'to be sleepy'],
              ['tener miedo', 'to have fear', 'to be scared'],
              ['tener prisa', 'to have hurry', 'to be in a hurry'],
              ['tener razón', 'to have reason', 'to be right'],
              ['tener suerte', 'to have luck', 'to be lucky']
            ]
          },
          examples: [
            ['Tengo hambre. ¿Comemos?', 'I am hungry. Shall we eat?'],
            ['¿Tienes frío? Cierra la ventana.', 'Are you cold? Close the window.'],
            ['No tienes razón.', 'You are not right.'],
            ['Tenemos mucha suerte.', 'We are very lucky.']
          ]
        },
        {
          h: 'tener que: what you have to do',
          p: ['<strong>tener que + infinitive</strong> means "to have to". The first verb is conjugated, the second stays in the infinitive.'],
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['Tengo que trabajar hoy.', 'I have to work today.'],
              ['Tienes que estudiar más.', 'You have to study more.'],
              ['Tenemos que pagar.', 'We have to pay.'],
              ['¿Tienen que salir ahora?', 'Do they have to leave now?'],
              ['No tengo que ir.', 'I do not have to go. (no obligation)']
            ]
          },
          note: { kind: 'warn', title: 'tener que vs no tener que', body: '<em>No tengo que ir</em> means "I do not have to go", not "I must not go". For "must not", Spanish uses <em>no puedo</em> or <em>no debo</em>.' }
        },
        {
          h: 'Talking about your week',
          dialogue: [
            { who: 'Ana', es: '¿Tienes planes para mañana?', en: 'Do you have plans for tomorrow?' },
            { who: 'Luis', es: 'Tengo que trabajar por la mañana, pero por la tarde estoy libre.', en: 'I have to work in the morning, but I am free in the afternoon.' },
            { who: 'Ana', es: 'Perfecto. Tengo dos entradas para el partido.', en: 'Perfect. I have two tickets for the match.' },
            { who: 'Luis', es: '¡Qué bien! Tengo mucha suerte.', en: 'Great! I am very lucky.' }
          ]
        }
      ],
      key: [
        'tener: tengo, tienes, tiene, tenemos, tenéis, tienen.',
        'Age uses tener: tengo 25 años.',
        'tener hambre / sed / frío / calor / sueño / miedo / prisa / razón / suerte.',
        'tener que + infinitive = to have to. The second verb stays in the infinitive.',
        'No tengo que = I do not have to, not I must not.'
      ],
      vocab: [
        { es: 'tener', en: 'to have', say: 'teh-NEHR' },
        { es: 'tengo', en: 'I have', say: 'TEN-goh' },
        { es: 'tienes', en: 'you have', say: 'TYEH-nehs' },
        { es: 'tiene', en: 'he / she has', say: 'TYEH-neh' },
        { es: 'tenemos', en: 'we have', say: 'teh-NEH-mohs' },
        { es: 'tienen', en: 'they have', say: 'TYEH-nen' },
        { es: 'el año', en: 'the year', say: 'el AH-nyoh' },
        { es: 'tener hambre', en: 'to be hungry', say: 'teh-NEHR AHM-breh' },
        { es: 'tener sed', en: 'to be thirsty', say: 'teh-NEHR sehd' },
        { es: 'tener frío', en: 'to be cold', say: 'teh-NEHR FREE-oh' },
        { es: 'tener calor', en: 'to be hot', say: 'teh-NEHR kah-LOR' },
        { es: 'tener sueño', en: 'to be sleepy', say: 'teh-NEHR SWEH-nyoh' },
        { es: 'tener miedo', en: 'to be scared', say: 'teh-NEHR MYEH-doh' },
        { es: 'tener prisa', en: 'to be in a hurry', say: 'teh-NEHR PREE-sah' },
        { es: 'tener razón', en: 'to be right', say: 'teh-NEHR rah-SOHN' },
        { es: 'tener suerte', en: 'to be lucky', say: 'teh-NEHR SWEHR-teh' },
        { es: 'tener que', en: 'to have to', say: 'teh-NEHR keh' },
        { es: 'el hermano, la hermana', en: 'brother, sister', say: 'ehr-MAH-noh' },
        { es: 'el hijo, la hija', en: 'son, daughter', say: 'EE-hoh' },
        { es: 'los planes', en: 'the plans', say: 'lohs PLAH-nehs' },
        { es: 'libre', en: 'free, available', say: 'LEE-breh' },
        { es: 'la entrada', en: 'the ticket (to an event)', say: 'lah en-TRAH-dah' },
        { es: 'el partido', en: 'the match, the game', say: 'el par-TEE-doh' },
        { es: 'la ventana', en: 'the window', say: 'lah ben-TAH-nah' },
        { es: 'salir', en: 'to go out, to leave', say: 'sah-LEER' }
      ],
      ex: [
        { q: 'Complete: Yo ___ dos hermanos.', opts: ['tengo', 'tiene', 'tienes', 'tener'], a: 0, e: 'Yo tengo.' },
        { q: 'How do you say <em>I am 30 years old</em>?', opts: ['Soy treinta años.', 'Tengo treinta años.', 'Estoy treinta años.', 'Tengo treinta.'], a: 1, e: 'Age uses tener + años.' },
        { q: '<strong>Tengo hambre</strong> means:', opts: ['I have food', 'I am hungry', 'I am thirsty', 'I want food'], a: 1, e: 'Literally "I have hunger".' },
        { q: 'Complete: ___ que estudiar. (I have to)', opts: ['Tengo', 'Tiene', 'Tener', 'Tienes'], a: 0, e: 'Tengo que + infinitive.' },
        { q: 'Type: <em>We have to pay</em>:', a: ['tenemos que pagar'], e: 'Tenemos que pagar.' },
        { q: '<strong>No tengo que ir</strong> means:', opts: ['I must not go', 'I do not have to go', 'I cannot go', 'I will not go'], a: 1, e: 'No obligation. For prohibition use no puedo or no debo.' },
        { q: 'Which phrase means <em>to be in a hurry</em>?', opts: ['tener sueño', 'tener prisa', 'tener suerte', 'tener calor'], a: 1, e: 'Tener prisa.' },
        { q: 'Complete: ¿___ frío? (are you cold, informal)', opts: ['Tienes', 'Tiene', 'Tengo', 'Tenéis'], a: 0, e: 'Tú tienes.' }
      ],
      speak: 'Say your age, three things you have, two things you have to do this week, and one thing you are (hungry, cold, sleepy). Then ask a friend the same questions.'
    },

    /* ---------------------------------------------------------------- 12 */
    {
      slug: '12',
      title: 'The irregulars you cannot avoid: hacer, ir, querer, poder',
      es: 'Verbos irregulares',
      mins: 27,
      can: [
        'Conjugate hacer, ir, querer and poder in the present',
        'Use two verbs together correctly: one conjugated, one infinitive',
        'Say what you do, where you go, what you want and what you can do',
        'Recognise the stem-changing pattern behind querer and poder'
      ],
      video: { id: 'l0rOmomHSxg', title: 'Irregular Verbs in Spanish', channel: 'The Language Tutor - Spanish', len: '12 min' },
      sections: [
        {
          h: 'Why these four',
          p: ['Regular verbs are the majority, but the four most frequent verbs in the language are irregular, and they are the ones a conversation needs first. You cannot say much for long without <em>hacer</em> (to do, to make), <em>ir</em> (to go), <em>querer</em> (to want) and <em>poder</em> (to be able to).'],
          note: { kind: 'tip', title: 'Irregular does not mean random', body: 'Most irregular verbs are irregular in the same way: the stressed vowel of the stem changes. <em>Querer</em> and <em>poder</em> follow the e→ie and o→ue pattern; <em>tener</em> does the same. Learn the pattern once and it covers dozens of verbs.' }
        },
        {
          h: 'The four, side by side',
          table: {
            head: ['Person', 'hacer', 'ir', 'querer', 'poder'],
            rows: [
              ['yo', 'hago', 'voy', 'quiero', 'puedo'],
              ['tú', 'haces', 'vas', 'quieres', 'puedes'],
              ['él / ella / usted', 'hace', 'va', 'quiere', 'puede'],
              ['nosotros', 'hacemos', 'vamos', 'queremos', 'podemos'],
              ['vosotros', 'hacéis', 'vais', 'queréis', 'podéis'],
              ['ellos / ustedes', 'hacen', 'van', 'quieren', 'pueden']
            ]
          },
          p2: '<p>Notice that <em>querer</em> and <em>poder</em> keep the plain stem in <strong>nosotros</strong> and <strong>vosotros</strong>: queremos, podéis. That is the stem-change pattern in one line.</p>'
        },
        {
          h: 'hacer: to do, to make',
          examples: [
            ['¿Qué haces?', 'What are you doing?'],
            ['Hago ejercicio por la mañana.', 'I exercise in the morning.'],
            ['Hacemos la compra los sábados.', 'We do the shopping on Saturdays.'],
            ['Hace frío.', 'It is cold. (weather uses hacer)'],
            ['Hace dos años que estudio español.', 'I have been studying Spanish for two years.']
          ]
        },
        {
          h: 'ir: to go, and the one contraction you need',
          p: ['<strong>Ir</strong> is used with <em>a</em> for the destination. <em>a + el</em> becomes <strong>al</strong>; <em>de + el</em> becomes <strong>del</strong>.'],
          examples: [
            ['Voy al trabajo en metro.', 'I go to work by metro.'],
            ['¿Vas a la playa este fin de semana?', 'Are you going to the beach this weekend?'],
            ['Vamos a casa.', 'We are going home.'],
            ['No van al centro.', 'They are not going to the centre.']
          ],
          note: { kind: 'warn', title: 'ir a + infinitive is the near future', body: '<em>Voy a estudiar</em> does not mean "I go to study" in the sense of a habit; it means "I am going to study". Unit 6 lesson 25 is entirely about this, and it is the easiest future in any language.' }
        },
        {
          h: 'querer and poder: the two verbs you will use most',
          p: ['Both are usually followed by a second verb in the infinitive. The first verb is conjugated for the person; the second never changes.'],
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['Quiero un café.', 'I want a coffee.'],
              ['Quiero tomar un café.', 'I want to have a coffee.'],
              ['¿Quieres venir?', 'Do you want to come?'],
              ['No puedo hoy.', 'I cannot today.'],
              ['¿Puedes hablar más despacio?', 'Can you speak more slowly?'],
              ['Podemos esperar.', 'We can wait.'],
              ['Quiero, pero no puedo.', 'I want to, but I cannot.'],
              ['Me gustaría, pero no puedo.', 'I would like to, but I cannot. (a set phrase; the conditional is above A1)']
            ]
          },
          note: { kind: 'tip', title: 'The politeness trick', body: '<em>¿Puedo…?</em> asks permission: <em>¿puedo pasar?</em> (may I come in?). <em>¿Puedes…?</em> asks someone to do something, and adding <em>por favor</em> makes it a request rather than an order.' }
        },
        {
          h: 'Two verbs in a row',
          p: ['This is the rule that unlocks a hundred sentences: when two verbs come together, only the first is conjugated. The second stays as it appears in the dictionary.'],
          examples: [
            ['Quiero aprender español.', 'I want to learn Spanish. (not quiero aprendo)'],
            ['Necesito comprar pan.', 'I need to buy bread.'],
            ['Puedo trabajar mañana.', 'I can work tomorrow.'],
            ['Vamos a cenar fuera.', 'We are going to have dinner out.'],
            ['No quiero salir hoy.', 'I do not want to go out today.']
          ]
        },
        {
          h: 'Making plans',
          dialogue: [
            { who: 'Ana', es: '¿Qué haces esta noche?', en: 'What are you doing tonight?' },
            { who: 'Luis', es: 'Nada. ¿Por qué?', en: 'Nothing. Why?' },
            { who: 'Ana', es: '¿Quieres ir al cine?', en: 'Do you want to go to the cinema?' },
            { who: 'Luis', es: 'Me gustaría, pero no puedo: tengo que trabajar.', en: 'I would like to, but I cannot: I have to work.' },
            { who: 'Ana', es: '¿Y mañana? Podemos ir mañana.', en: 'And tomorrow? We can go tomorrow.' },
            { who: 'Luis', es: 'Mañana sí. Voy a comprar las entradas.', en: 'Tomorrow yes. I will buy the tickets.' }
          ]
        }
      ],
      key: [
        'hacer: hago, haces, hace, hacemos, hacéis, hacen.',
        'ir: voy, vas, va, vamos, vais, van. a + el = al, de + el = del.',
        'querer: quiero, quieres, quiere, queremos, queréis, quieren.',
        'poder: puedo, puedes, puede, podemos, podéis, pueden.',
        'Two verbs in a row: conjugate the first, leave the second in the infinitive.',
        'querer and poder are stem-changing: e→ie and o→ue, except in nosotros and vosotros.'
      ],
      vocab: [
        { es: 'hacer', en: 'to do, to make', say: 'ah-SEHR' },
        { es: 'ir', en: 'to go', say: 'eer' },
        { es: 'querer', en: 'to want', say: 'keh-REHR' },
        { es: 'poder', en: 'to be able to, can', say: 'poh-DEHR' },
        { es: 'voy', en: 'I go', say: 'boy' },
        { es: 'vas', en: 'you go', say: 'bahs' },
        { es: 'vamos', en: 'we go', say: 'BAH-mohs' },
        { es: 'hago', en: 'I do', say: 'AH-goh' },
        { es: 'quiero', en: 'I want', say: 'KYEH-roh' },
        { es: 'puedo', en: 'I can', say: 'PWEH-doh' },
        { es: 'el ejercicio', en: 'exercise', say: 'el eh-hehr-SEE-syoh' },
        { es: 'la compra', en: 'the shopping', say: 'lah KOHM-prah' },
        { es: 'el cine', en: 'the cinema', say: 'el SEE-neh' },
        { es: 'la playa', en: 'the beach', say: 'lah PLAH-yah' },
        { es: 'el fin de semana', en: 'the weekend', say: 'el feen deh seh-MAH-nah' },
        { es: 'despacio', en: 'slowly', say: 'des-PAH-syoh' },
        { es: 'la entrada', en: 'the ticket', say: 'lah en-TRAH-dah' },
        { es: 'pasar', en: 'to come in, to pass', say: 'pah-SAR' },
        { es: 'esperar', en: 'to wait', say: 'es-peh-RAR' },
        { es: 'salir', en: 'to go out', say: 'sah-LEER' },
        { es: 'venir', en: 'to come', say: 'beh-NEER' },
        { es: 'nada', en: 'nothing', say: 'NAH-dah' },
        { es: 'esta noche', en: 'tonight', say: 'ES-tah NOH-cheh' },
        { es: 'mañana', en: 'tomorrow', say: 'mah-NYAH-nah' },
        { es: 'me gustaría', en: 'I would like (set phrase: the conditional is above A1, but people say it constantly)', say: 'meh goos-tah-REE-ah' }
      ],
      ex: [
        { q: 'Complete: Yo ___ al trabajo en metro. (ir)', opts: ['voy', 'vas', 'va', 'vamos'], a: 0, e: 'Ir is irregular: yo voy.' },
        { q: 'Complete: ¿___ venir? (do you want)', opts: ['Quieres', 'Quiere', 'Quiero', 'Querer'], a: 0, e: 'Tú quieres.' },
        { q: 'Which is correct?', opts: ['Quiero aprendo español.', 'Quiero aprender español.', 'Quiero aprendiendo español.', 'Quiero aprender español? no'], a: 1, e: 'The second verb stays in the infinitive.' },
        { q: 'Complete: No ___ ir hoy. (I cannot)', opts: ['puedo', 'puedes', 'puede', 'podemos'], a: 0, e: 'Yo puedo.' },
        { q: 'Type: <em>We are going to the cinema</em>:', a: ['vamos al cine'], e: 'Vamos al cine: a + el = al.' },
        { q: 'Which verb is used for the weather?', opts: ['ser', 'estar', 'hacer', 'tener'], a: 2, e: 'Hace frío, hace calor, hace sol.' },
        { q: '<strong>¿Puedes hablar despacio?</strong> means:', opts: ['Can you speak slowly?', 'Do you want to speak?', 'Are you speaking slowly?', 'Do you speak slowly?'], a: 0, e: 'Poder + infinitive = can.' },
        { q: 'Complete: Nosotros ___ estudiar. (we want)', opts: ['queremos', 'quieremos', 'quieren', 'quiero'], a: 0, e: 'The stem does not change in nosotros: queremos.' }
      ],
      speak: 'Answer four questions out loud without stopping: <em>¿Qué haces los fines de semana? ¿Adónde vas de vacaciones? ¿Qué quieres hacer este año? ¿Puedes hablar español en el trabajo?</em>'
    },

    /* ---------------------------------------------------------------- 13 */
    {
      slug: '13',
      title: 'gustar: what you like',
      es: 'El verbo gustar',
      mins: 24,
      can: [
        'Say what you like and do not like with me gusta and me gustan',
        'Get the singular and plural right',
        'Use encantar for things you love, and mucho, poco, nada to grade it',
        'Agree and disagree with también and tampoco'
      ],
      video: { id: 'BQOPSJ67fbQ', title: 'Me gusta — "to like" in Spanish', channel: 'Butterfly Spanish', len: '23 min' },
      sections: [
        {
          h: 'It works backwards',
          p: [
            'English says "I like coffee": I am the subject. Spanish says <em>me gusta el café</em>, which is closer to "coffee is pleasing to me". The coffee is the subject; you are the person it pleases.',
            'That one fact explains everything else on this page. The verb agrees with the <strong>thing</strong> liked, not with you.'
          ],
          examples: [
            ['Me gusta el café.', 'I like coffee. (one thing: gusta)'],
            ['Me gustan los gatos.', 'I like cats. (several things: gustan)'],
            ['Me gusta leer.', 'I like reading. (a verb: gusta, singular)'],
            ['¿Te gusta el vino?', 'Do you like wine?']
          ]
        },
        {
          h: 'Who it pleases',
          table: {
            head: ['Pronoun', 'Person', 'Example'],
            rows: [
              ['me', 'to me', 'me gusta'],
              ['te', 'to you (informal)', 'te gusta'],
              ['le', 'to him, her, you (formal)', 'le gusta'],
              ['nos', 'to us', 'nos gusta'],
              ['os', 'to you all (Spain)', 'os gusta'],
              ['les', 'to them, you all', 'les gusta']
            ]
          },
          note: { kind: 'tip', title: 'Clarify le and les', body: 'Since <em>le</em> could be him, her or usted, Spanish often adds the person: <em>a Juan le gusta</em>, <em>a ella le gusta</em>, <em>a mis padres les gusta</em>. The pronoun stays; the clarification is optional but common. These are the same pronouns that mark the indirect object in lesson 14, where they get a lesson of their own.' }
        },
        {
          h: 'Grading it: mucho, poco, nada',
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['Me gusta mucho.', 'I like it a lot.'],
              ['Me gusta bastante.', 'I quite like it.'],
              ['Me gusta un poco.', 'I like it a little.'],
              ['No me gusta mucho.', 'I do not like it much.'],
              ['No me gusta nada.', 'I do not like it at all.'],
              ['Me encanta.', 'I love it.'],
              ['Me encantan los libros.', 'I love books.']
            ]
          },
          note: { kind: 'warn', title: 'nada goes after the verb', body: '<em>No me gusta nada</em> is correct and means "I do not like it at all". <em>No me gusta mucho</em> is softer. Never <em>no me nada gusta</em>.' }
        },
        {
          h: 'Agreeing and disagreeing',
          p: ['<strong>También</strong> agrees with a positive statement; <strong>tampoco</strong> agrees with a negative one. They are not interchangeable, and getting them wrong is the fastest way to sound like a beginner.'],
          examples: [
            ['Me gusta el café. — A mí también.', 'I like coffee. — Me too.'],
            ['No me gusta el té. — A mí tampoco.', 'I do not like tea. — Me neither.'],
            ['Me encanta viajar. — A mí también.', 'I love travelling. — Me too.'],
            ['No me gusta nada madrugar. — A mí tampoco.', 'I hate getting up early. — Me neither.']
          ]
        },
        {
          h: 'Giving an opinion, agreeing, disagreeing',
          p: ['Liking something is the beginning of a conversation. Saying what you think about it is the rest, and these are the phrases that do it. All of them sit on the present tense you already have.'],
          table: {
            head: ['Spanish', 'English', 'Note'],
            rows: [
              ['¿Qué te parece?', 'What do you think of it?', 'the standard question'],
              ['Creo que sí. / Creo que no.', 'I think so. / I think not.', 'creo que + a statement'],
              ['Creo que es muy caro.', 'I think it is very expensive.', ''],
              ['Me parece bien.', 'It seems good to me.', 'softer than creo'],
              ['Estoy de acuerdo.', 'I agree.', ''],
              ['No estoy de acuerdo.', 'I do not agree.', ''],
              ['Tienes razón.', 'You are right.', ''],
              ['No sé.', 'I do not know.', ''],
              ['A lo mejor. / Quizá.', 'Maybe. / Perhaps.', 'both take the indicative at this level'],
              ['Claro. / Por supuesto.', 'Of course.', '']
            ]
          },
          examples: [
            ['¿Te gusta el cine? — Sí, me encanta. ¿Y a ti?', 'Do you like the cinema? — Yes, I love it. And you?'],
            ['¿Qué te parece este restaurante? — Creo que es caro, pero me gusta.', 'What do you think of this restaurant? — I think it is expensive, but I like it.'],
            ['Es muy bueno. — Tienes razón.', 'It is very good. — You are right.'],
            ['No me gusta nada madrugar. — Estoy de acuerdo.', 'I hate getting up early. — I agree.']
          ],
          note: { kind: 'tip', title: 'Disagree without saying no', body: 'Spanish disagreement is usually softened: <em>creo que no</em>, <em>no estoy seguro</em>, <em>a lo mejor</em>, or a <em>pero</em> in the middle. A flat <em>no</em> is for facts, not opinions.' }
        },
        {
          h: 'A conversation about tastes',
          dialogue: [
            { who: 'Ana', es: '¿Te gusta la comida picante?', en: 'Do you like spicy food?' },
            { who: 'Luis', es: 'Sí, me encanta. ¿Y a ti?', en: 'Yes, I love it. And you?' },
            { who: 'Ana', es: 'A mí no me gusta mucho, pero me gusta la comida italiana.', en: 'I do not like it much, but I like Italian food.' },
            { who: 'Luis', es: 'A mí también. ¿Te gustan los conciertos?', en: 'Me too. Do you like concerts?' },
            { who: 'Ana', es: 'Me gustan mucho. Vamos el sábado, si quieres.', en: 'I like them a lot. Let us go on Saturday, if you want.' }
          ]
        }
      ],
      key: [
        'gustar agrees with the thing liked: me gusta el café, me gustan los gatos.',
        'me / te / le / nos / os / les says who is pleased.',
        'me gusta + infinitive for activities: me gusta leer.',
        'encantar works the same way and means to love: me encanta, me encantan.',
        'también agrees with a positive, tampoco with a negative.',
        'nada at the end: no me gusta nada.'
      ],
      vocab: [
        { es: 'gustar', en: 'to please, to be liked', say: 'goos-TAR' },
        { es: 'me gusta', en: 'I like it', say: 'meh GOOS-tah' },
        { es: 'me gustan', en: 'I like them', say: 'meh GOOS-tahn' },
        { es: 'me encanta', en: 'I love it', say: 'meh en-KAHN-tah' },
        { es: 'no me gusta nada', en: 'I do not like it at all', say: 'noh meh GOOS-tah NAH-dah' },
        { es: 'también', en: 'also, too', say: 'tahm-BYEN' },
        { es: 'tampoco', en: 'neither', say: 'tahm-POH-koh' },
        { es: 'la música', en: 'music', say: 'lah MOO-see-kah' },
        { es: 'la comida', en: 'food', say: 'lah koh-MEE-dah' },
        { es: 'el deporte', en: 'sport', say: 'el deh-POR-teh' },
        { es: 'el fútbol', en: 'football', say: 'el FOOT-bohl' },
        { es: 'el cine', en: 'the cinema', say: 'el SEE-neh' },
        { es: 'la playa', en: 'the beach', say: 'lah PLAH-yah' },
        { es: 'la montaña', en: 'the mountain', say: 'lah mohn-TAH-nyah' },
        { es: 'viajar', en: 'to travel', say: 'byah-HAR' },
        { es: 'bailar', en: 'to dance', say: 'by-LAR' },
        { es: 'cantar', en: 'to sing', say: 'kahn-TAR' },
        { es: 'leer', en: 'to read', say: 'leh-EHR' },
        { es: 'cocinar', en: 'to cook', say: 'koh-see-NAR' },
        { es: 'madrugar', en: 'to get up early', say: 'mah-droo-GAR' },
        { es: 'picante', en: 'spicy', say: 'pee-KAHN-teh' },
        { es: 'el concierto', en: 'the concert', say: 'el kohn-SYEHR-toh' },
        { es: 'la cerveza', en: 'beer', say: 'lah sehr-BEH-sah' },
        { es: 'el gato', en: 'the cat', say: 'el GAH-toh' },
        { es: 'a mí también', en: 'me too', say: 'ah mee tahm-BYEN' },
        { es: 'a mí tampoco', en: 'me neither', say: 'ah mee tahm-POH-koh' }
      ],
      ex: [
        { q: 'Complete: ___ los gatos. (I like)', opts: ['Me gusta', 'Me gustan', 'Me gustas', 'Me gusto'], a: 1, e: 'Gatos is plural, so gustan.' },
        { q: 'Complete: Me ___ el café.', opts: ['gusta', 'gustan', 'gustas', 'gusto'], a: 0, e: 'El café is singular: gusta.' },
        { q: 'How do you say <em>I love books</em>?', opts: ['Me encanta los libros.', 'Me encantan los libros.', 'Me encanto los libros.', 'Me gusta mucho los libros.'], a: 1, e: 'Encantar agrees with the thing: encantan for plural.' },
        { q: 'Someone says <strong>No me gusta el té</strong>. You agree:', opts: ['A mí también.', 'A mí tampoco.', 'A mí sí.', 'Yo también.'], a: 1, e: 'Tampoco agrees with a negative.' },
        { q: 'Type: <em>I like reading</em>:', a: ['me gusta leer'], e: 'Me gusta leer: one activity, so gusta.' },
        { q: 'Which is correct?', opts: ['No me gusta nada.', 'No me nada gusta.', 'Me no gusta nada.', 'No me gusta no.'], a: 0, e: 'No before the verb, nada at the end.' },
        { q: '<strong>Le gustan</strong> could mean:', opts: ['he likes them', 'I like it', 'we like them', 'you like it'], a: 0, e: 'Le is him/her/usted; gustan means the thing is plural.' },
        { q: 'Type: <em>I do not like football at all</em>:', a: ['no me gusta nada el fútbol', 'no me gusta el fútbol nada', 'no me gusta nada el futbol'], e: 'No me gusta nada el fútbol.' }
      ],
      speak: 'Say five things you like, three you do not like, and two you love, then react to each one as if a friend had said it: <em>a mí también</em> or <em>a mí tampoco</em>.'
    },
    lesson27
  ]
};
