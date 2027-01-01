/* Review lessons: one after each unit. They only revisit — no new grammar,
   no new vocabulary — and the questions are drawn from the units already done,
   weighted towards the most recent one. Merged into the course by build.mjs. */
export default {
  slug: 'r1',
  title: 'Review 1: sounds, greetings, who you are, numbers',
  es: 'Repaso 1',
  mins: 20,
  listen: true,
  can: [
    'Read a Spanish word aloud and know where the stress falls',
    'Open and close a short exchange without freezing, formal or informal',
    'Say who you are, where you are from and what you do, and ask the same back',
    'Understand and give numbers, prices and a phone number'
  ],
  video: { id: 'Dji9oiC8c3k', title: 'Spanish Introductions and Greetings | Easy Spanish Conversations', channel: 'Spanish Playground', len: '2 min' },
  sections: [
    {
      h: 'What unit 1 actually gave you',
      p: ['Nothing new in this lesson. This is the unit again, from a different angle: the four rules that carry everything, and then twenty questions that mix them up the way a real conversation does.'],
      table: {
        head: ['If you remember one thing', 'The rule in a line'],
        rows: [
          ['Reading aloud', 'Five pure vowels, h silent, ll a y, ñ a ny, j a harsh h'],
          ['Stress', 'Ends in a vowel, n or s: second-to-last syllable. Ends in any other consonant: last syllable'],
          ['Greetings', 'Buenos días until lunch, buenas tardes until dark, buenas noches after'],
          ['Politeness', 'Por favor asks, gracias thanks, de nada answers, lo siento apologises'],
          ['Who you are', 'Me llamo…, Soy de…, Soy profesor, Vivo en…'],
          ['Numbers', 'One word to 15, one word 16 to 29, three words from 31']
        ]
      },
      note: { kind: 'tip', title: 'Say it before you read it', body: 'Read each Spanish line on this page out loud before you look at the English. If you can say it, you know it. If you can only recognise it, you have met it, not learned it.' }
    },
    {
      h: 'A first conversation, start to finish',
      p: ['Everything in unit 1 fits into this exchange. It is the conversation you will actually have in the first five minutes of meeting someone.'],
      examples: [
        ['— Buenos días. ¿Qué tal?', 'Good morning. How are you?'],
        ['— Muy bien, gracias. ¿Y usted?', 'Very well, thanks. And you? (formal)'],
        ['— Bien. ¿Cómo se llama?', 'Fine. What is your name?'],
        ['— Me llamo Adam. ¿Y tú?', 'My name is Adam. And you?'],
        ['— Ana. Mucho gusto. ¿De dónde eres?', 'Ana. Pleased to meet you. Where are you from?'],
        ['— Soy de Egipto, de El Cairo. Vivo en Madrid y trabajo en un hotel.', 'I am from Egypt, from Cairo. I live in Madrid and I work in a hotel.'],
        ['— ¿Cómo se escribe tu apellido?', 'How do you spell your surname?'],
        ['— A, de, a, eme. ¿Y tu número de teléfono?', 'A, d, a, m. And your phone number?'],
        ['— Seis, cinco, cuatro, tres, dos, uno.', 'Six, five, four, three, two, one.']
      ]
    },
    {
      h: 'The four things that still trip people',
      p: ['These are the four mistakes that survive the first week, in the order they usually happen.'],
      table: {
        head: ['The mistake', 'What to do instead'],
        rows: [
          ['Mi llamo Ana', 'Me llamo Ana. Mi means "my", me is the pronoun the verb needs'],
          ['Soy de Egipto, soy un ingeniero', 'Soy de Egipto, soy ingeniero. No article before a job'],
          ['¿Cómo estás? to an older stranger', '¿Cómo está usted? Usted until they offer tú'],
          ['Saying the h in hotel', 'oh-TEL. The h is decoration, never a sound']
        ]
      },
      note: { kind: 'warn', title: 'One number to watch', body: '<em>Un</em> before a masculine noun, <em>una</em> before a feminine one, <em>uno</em> when it stands alone or when you count: <em>un café</em>, <em>una mesa</em>, <em>uno, dos, tres</em>.' }
    }
  ],
  vocab: [],
  ex: [
    { q: 'Which letter is silent in <em>hola</em>?', opts: ['h', 'o', 'l', 'a'], a: 0, e: 'H is never pronounced: OH-lah.' },
    { q: 'It is 3 pm and you greet a colleague. You say:', opts: ['Buenos días', 'Buenas tardes', 'Buenas noches', 'Hasta luego'], a: 1, e: 'Tardes runs from about 2 pm until dark.' },
    { q: 'Complete: ¿Cómo ___ llamas?', opts: ['te', 'me', 'se', 'le'], a: 0, e: 'Asking tú, so te. The answer is me llamo.' },
    { q: 'Complete: Yo ___ de Egipto.', opts: ['soy', 'es', 'estoy', 'tengo'], a: 0, e: 'Origin takes ser: soy de.' },
    { q: 'Type the number 16 in Spanish:', a: ['dieciséis', 'dieciseis'], e: 'Dieciséis, one word and accented. It is diez y seis only in older books.' },
    { q: 'A woman from Mexico says:', opts: ['Soy mexicano.', 'Soy mexicana.', 'Soy de mexicana.', 'Soy México.'], a: 1, e: 'The adjective agrees with the speaker, and origin needs de: soy de México.' },
    { q: 'Someone says <em>gracias</em>. You answer:', opts: ['De nada.', 'Por favor.', 'Perdón.', 'Mucho gusto.'], a: 0 },
    { q: 'How do you ask your boss how they are?', opts: ['¿Qué tal?', '¿Cómo estás?', '¿Cómo está usted?', '¿Y tú?'], a: 2, e: 'Usted for the boss until they invite tú.' },
    { q: 'Type the Spanish for <em>I live in Cairo</em>:', a: ['vivo en el cairo', 'vivo en cairo'], e: 'Vivo en El Cairo. Vivir is a regular -ir verb: vivo, vives, vive.' },
    { q: 'Which letter sounds like <em>ny</em>?', opts: ['n', 'ñ', 'll', 'rr'], a: 1 },
    { q: 'What is <em>cuarenta y cinco</em>?', opts: ['54', '45', '35', '40'], a: 1, e: 'Cuarenta is 40, y cinco makes 45.' },
    { q: 'Complete: ___ llamo Adam.', opts: ['Me', 'Mi', 'Te', 'Se'], a: 0, e: 'Me llamo. Mi would be "my".' },
    { q: 'Type the Spanish for <em>please</em>:', a: ['por favor'] },
    { q: 'Which is correct before a masculine noun?', opts: ['un café', 'uno café', 'una café', 'unos café'], a: 0, e: 'Un before a masculine singular noun. Uno stands alone: uno, dos, tres.' },
    { q: 'How do you spell the letter <em>j</em> out loud?', opts: ['jota', 'hache', 'ge', 'ka'], a: 0, e: 'Jota. Hache is h, ge is g, ka is k.' },
    { q: 'Type the Spanish for <em>goodbye</em>:', a: ['adiós', 'adios'] },
    { q: 'Complete: Es la ___ vez que vengo. (first)', opts: ['primero', 'primera', 'primer', 'primeras'], a: 1, e: 'Vez is feminine, so primera. Primero shortens to primer only before a masculine singular noun: el primer piso.' },
    { q: 'Type the Spanish for <em>the dog</em>:', a: ['el perro'], e: 'El perro. RR trills, and that is what separates perro from pero.' },
    { q: 'It is 9 pm and you meet a neighbour in the street. You say:', opts: ['Buenos días', 'Buenas tardes', 'Buenas noches', 'Hasta mañana'], a: 2 },
    { q: 'Type: <em>What do you do for a living?</em>', a: ['¿a qué te dedicas?', 'a que te dedicas?'] }
  ],
  speak: 'Do the conversation above out loud, both parts, twice. Then answer these five out loud without writing: ¿Cómo te llamas? ¿De dónde eres? ¿Dónde vives? ¿A qué te dedicas? ¿Cuál es tu número de teléfono? Say your phone number digit by digit, in Spanish.'
};
