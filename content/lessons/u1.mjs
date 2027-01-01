export default {
  n: 1,
  name: 'First sounds',
  es: 'Primeros sonidos',
  color: 'red',
  tint: 'rgba(201,60,28,.13)',
  blurb: 'Spanish is written the way it sounds, which is the best news a beginner gets. Four lessons on the alphabet, the greetings, saying who you are, and the numbers you will use every day.',
  lessons: [
    /* ---------------------------------------------------------------- 01 */
    {
      slug: '01',
      title: 'The alphabet and the five vowel sounds',
      es: 'El alfabeto y las vocales',
      mins: 25,
      can: [
        'Say all 27 letters of the Spanish alphabet and their names',
        'Pronounce the five vowels the way Spanish needs them, not the English way',
        'Read almost any Spanish word aloud on sight',
        'Know which letters behave differently from English: h, j, g, ll, ñ, rr, b/v, c/z'
      ],
      video: { id: 'CkPMSWJbF1M', title: 'Spanish Alphabet and Pronunciation Lesson', channel: 'Sr. Clark Spanish', len: '12 min' },
      sections: [
        {
          h: 'Spanish is spelled the way it sounds',
          p: [
            'English spelling is a memory test: <em>though</em>, <em>through</em> and <em>tough</em> share four letters and nothing else. Spanish does not do that. Once you know the 27 letters and their sounds, you can read a word you have never seen and say it correctly, and you can hear a word and write it down.',
            'That is why the course starts here. Not because the alphabet is fun, but because it turns every later lesson into something you can pronounce instead of something you memorise silently.'
          ]
        },
        {
          h: 'The five vowels: short, pure, always the same',
          p: ['Every Spanish vowel has one sound, and it never changes. English vowels glide: say "oh" and your mouth finishes in an <em>oo</em>. Spanish <strong>o</strong> stops where it starts. Keep them short and flat and you will already sound less foreign.'],
          table: {
            head: ['Letter', 'Sounds like', 'Example'],
            rows: [
              ['a', 'ah, as in <em>father</em>', 'casa <span class="say">CAH-sah</span>'],
              ['e', 'eh, as in <em>bet</em>', 'mesa <span class="say">MEH-sah</span>'],
              ['i', 'ee, as in <em>see</em>', 'sí <span class="say">see</span>'],
              ['o', 'oh, as in <em>more</em>, with no glide', 'solo <span class="say">SOH-loh</span>'],
              ['u', 'oo, as in <em>food</em>', 'luna <span class="say">LOO-nah</span>']
            ]
          },
          note: { kind: 'tip', title: 'One vowel, one sound', body: 'If you remember nothing else from this lesson: Spanish vowels do not change and do not glide. Say <em>no</em> and stop dead. Say <em>mi</em> and hold the <em>ee</em>.' }
        },
        {
          h: 'The 27 letters and their names',
          p: ['Spanish has one letter English does not: <strong>ñ</strong>. It is a letter in its own right, not an n with a decoration, which is why it sits in the alphabet between n and o.'],
          table: {
            head: ['Letter', 'Name', 'Letter', 'Name', 'Letter', 'Name'],
            rows: [
              ['a', 'a <span class="say">ah</span>', 'j', 'jota <span class="say">HOH-tah</span>', 'r', 'erre <span class="say">EH-rreh</span>'],
              ['b', 'be <span class="say">beh</span>', 'k', 'ka <span class="say">kah</span>', 's', 'ese <span class="say">EH-seh</span>'],
              ['c', 'ce <span class="say">seh</span>', 'l', 'ele <span class="say">EH-leh</span>', 't', 'te <span class="say">teh</span>'],
              ['d', 'de <span class="say">deh</span>', 'm', 'eme <span class="say">EH-meh</span>', 'u', 'u <span class="say">oo</span>'],
              ['e', 'e <span class="say">eh</span>', 'n', 'ene <span class="say">EH-neh</span>', 'v', 'uve <span class="say">OO-veh</span>'],
              ['f', 'efe <span class="say">EH-feh</span>', 'ñ', 'eñe <span class="say">EH-nyeh</span>', 'w', 'uve doble <span class="say">OO-veh DOH-bleh</span>'],
              ['g', 'ge <span class="say">heh</span>', 'o', 'o <span class="say">oh</span>', 'x', 'equis <span class="say">EH-kees</span>'],
              ['h', 'hache <span class="say">AH-cheh</span>', 'p', 'pe <span class="say">peh</span>', 'y', 'ye <span class="say">yeh</span>'],
              ['i', 'i <span class="say">ee</span>', 'q', 'cu <span class="say">koo</span>', 'z', 'zeta <span class="say">SEH-tah</span>']
            ]
          }
        },
        {
          h: 'The letters that catch English speakers',
          table: {
            head: ['Letter', 'What it does', 'Examples'],
            rows: [
              ['h', 'Always silent. Never breathe it.', 'hola <span class="say">OH-lah</span> · hotel <span class="say">oh-TEL</span>'],
              ['j', 'A harsh English h, from the throat.', 'jamón <span class="say">hah-MON</span> · trabajo <span class="say">trah-BAH-hoh</span>'],
              ['g', 'Before e or i it is that same harsh h; otherwise a hard g.', 'gente <span class="say">HEN-teh</span> · gato <span class="say">GAH-toh</span>'],
              ['ll', 'A y sound. In Argentina and Uruguay, closer to sh.', 'llave <span class="say">YAH-veh</span> · calle <span class="say">CAH-yeh</span>'],
              ['ñ', 'ny, as in <em>canyon</em>.', 'niño <span class="say">NEEN-yoh</span> · España <span class="say">es-PAH-nyah</span>'],
              ['rr, and r at the start', 'Rolled, tongue tapping the roof of the mouth.', 'perro <span class="say">PEH-rroh</span> · río <span class="say">RREE-oh</span>'],
              ['b and v', 'The same sound. A soft b between vowels.', 'vaca <span class="say">BAH-kah</span> · la vaca <span class="say">lah BAH-kah</span>'],
              ['c, z', 's in Latin America, th in most of Spain. c is k before a, o, u.', 'cerveza <span class="say">ser-VEH-sah</span> · casa <span class="say">CAH-sah</span>'],
              ['qu', 'k. The u is silent.', 'queso <span class="say">KEH-soh</span> · aquí <span class="say">ah-KEE</span>']
            ]
          },
          note: { kind: 'warn', title: 'The two that give you away', body: 'B and V are one sound in Spanish, and H is silent. Saying <em>vaca</em> with an English v, or breathing the h in <em>hola</em>, is the clearest sign that you are reading Spanish with English ears.' }
        },
        {
          h: 'Where the stress falls',
          p: ['Stress is not random, and getting it wrong is what makes a correct sentence hard to follow. Three rules cover almost everything:'],
          list: [
            'Words ending in a vowel, <strong>n</strong> or <strong>s</strong>: stress the second-to-last syllable. <em>hablo</em> → <strong>AH</strong>-bloh, <em>casas</em> → <strong>CAH</strong>-sahs.',
            'Words ending in any other consonant: stress the last syllable. <em>hablar</em> → ah-<strong>BLAR</strong>, <em>ciudad</em> → see-oo-<strong>DAD</strong>.',
            'If the stress breaks those rules, a written accent marks it: <em>café</em>, <em>teléfono</em>, <em>música</em>. The accent is a signpost, not decoration.'
          ],
          examples: [
            ['Question words always carry the accent', 'qué, cómo, dónde, cuándo, cuánto, quién, por qué'],
            ['Accents also split two words apart', 'el (the) / él (he) · si (if) / sí (yes) · tu (your) / tú (you)']
          ]
        },
        {
          h: 'Read this out loud',
          p: ['Cover the pronunciation and try each word before you look. This is the whole point of the lesson:'],
          examples: [
            ['casa · mesa · libro · gato', 'CAH-sah · MEH-sah · LEE-broh · GAH-toh'],
            ['perro · niño · llave · queso', 'PEH-rroh · NEEN-yoh · YAH-veh · KEH-soh'],
            ['gente · hotel · vino · zapato', 'HEN-teh · oh-TEL · BEE-noh · sah-PAH-toh']
          ]
        }
      ],
      key: [
        'Five vowels, one sound each, no gliding: a=ah, e=eh, i=ee, o=oh, u=oo.',
        'H is always silent. J is a harsh h. G before e/i behaves like j.',
        'LL sounds like y, Ñ like ny, RR is rolled, B and V are the same sound.',
        'Stress: second-to-last syllable if the word ends in a vowel, n or s; last syllable otherwise; a written accent overrides both.'
      ],
      vocab: [
        { es: 'el alfabeto', en: 'the alphabet', say: 'ahl-fah-BEH-toh' },
        { es: 'la letra', en: 'the letter', say: 'LEH-trah' },
        { es: 'la vocal', en: 'the vowel', say: 'boh-KAHL' },
        { es: 'la consonante', en: 'the consonant', say: 'kohn-soh-NAHN-teh' },
        { es: 'la palabra', en: 'the word', say: 'pah-LAH-brah' },
        { es: 'la sílaba', en: 'the syllable', say: 'SEE-lah-bah' },
        { es: 'el sonido', en: 'the sound', say: 'soh-NEE-doh' },
        { es: 'el acento', en: 'the accent, the stress', say: 'ah-SEN-toh' },
        { es: '¿Cómo se escribe?', en: 'How is it spelled?', say: 'KOH-moh seh es-KREE-beh' },
        { es: '¿Cómo se pronuncia?', en: 'How is it pronounced?', say: 'KOH-moh seh proh-noon-SEE-ah' },
        { es: 'la casa', en: 'the house', say: 'KAH-sah' },
        { es: 'la mesa', en: 'the table', say: 'MEH-sah' },
        { es: 'el libro', en: 'the book', say: 'LEE-broh' },
        { es: 'el gato', en: 'the cat', say: 'GAH-toh' },
        { es: 'el perro', en: 'the dog', say: 'PEH-rroh' },
        { es: 'el niño, la niña', en: 'the boy, the girl', say: 'NEEN-yoh, NEEN-yah' },
        { es: 'la llave', en: 'the key', say: 'YAH-veh' },
        { es: 'el queso', en: 'the cheese', say: 'KEH-soh' },
        { es: 'el zapato', en: 'the shoe', say: 'sah-PAH-toh' },
        { es: 'la gente', en: 'the people', say: 'HEN-teh' },
        { es: 'el hotel', en: 'the hotel', say: 'oh-TEL' },
        { es: 'el vino', en: 'the wine', say: 'BEE-noh' }
      ],
      ex: [
        { q: 'Which letter is never pronounced in Spanish?', opts: ['j', 'h', 'ñ', 'v'], a: 1, e: 'H is silent everywhere: hola is OH-lah, hotel is oh-TEL.' },
        { q: 'How does <strong>ñ</strong> sound?', opts: ['n followed by g', 'ny, as in canyon', 'a long n', 'ng'], a: 1, e: 'Ñ is a separate letter with a y built in: niño = NEEN-yoh.' },
        { q: 'In <strong>llave</strong>, what does the ll sound like?', opts: ['l followed by l', 'y', 'j', 'a soft g'], a: 1, e: 'LL is a y sound in most of the Spanish-speaking world: YAH-veh.' },
        { q: 'Which vowel sounds like <em>eh</em> in <em>bet</em>?', opts: ['a', 'e', 'i', 'o'], a: 1, e: 'E is eh. A is ah, I is ee, O is oh.' },
        { q: 'Type the letter that sounds like <em>ny</em>:', a: ['ñ'], e: 'That is ñ, the one letter Spanish has that English does not.' },
        { q: '<strong>Gente</strong> begins with which sound?', opts: ['a hard g as in get', 'a harsh h as in house', 'a soft j as in measure', 'a k'], a: 1, e: 'G before e or i is the harsh h of jota: HEN-teh.' },
        { q: 'Where is the stress in <strong>trabajo</strong>?', opts: ['TRA-ba-jo', 'tra-BA-jo', 'tra-ba-JO'], a: 1, e: 'It ends in a vowel, so the stress falls on the second-to-last syllable: tra-BAH-hoh.' },
        { q: 'Which two letters sound the same in Spanish?', opts: ['b and v', 'p and b', 'c and k', 's and z'], a: 0, e: 'B and V are one sound. Vaca and baca would be said identically.' },
        { q: 'Type the Spanish word for <em>cheese</em>:', a: ['queso'], e: 'Queso: qu is a k sound and the u is silent, so KEH-soh.' }
      ],
      speak: 'Say the five vowels out loud, twice, keeping each one short and flat. Then read these aloud: <em>casa, mesa, libro, gato, perro, niño, llave, queso, gente, hotel</em>. Record yourself and compare with the video.'
    },

    /* ---------------------------------------------------------------- 02 */
    {
      slug: '02',
      title: 'Greetings, goodbyes and the polite words',
      es: 'Saludos y despedidas',
      mins: 22,
      can: [
        'Greet someone correctly at any time of day, formally or informally',
        'Say please, thank you, sorry and excuse me, and answer them',
        'Open and close a short exchange without freezing',
        'Tell the difference between tú and usted, and use both'
      ],
      video: { id: 'AqfQQZVmTUw', title: 'Every Spanish Greeting You Need (Formal, Casual & Slang)', channel: 'The Language Tutor - Spanish', len: '10 min' },
      sections: [
        {
          h: 'The greetings, by time of day',
          p: ['Spanish splits the day into three greetings and uses them far more literally than English uses "good morning". <em>Buenos días</em> until roughly lunchtime, <em>buenas tardes</em> until it gets dark, <em>buenas noches</em> after that.'],
          table: {
            head: ['Spanish', 'English', 'When'],
            rows: [
              ['Buenos días', 'Good morning', 'Until about 2 pm'],
              ['Buenas tardes', 'Good afternoon', 'From about 2 pm until dark'],
              ['Buenas noches', 'Good evening / good night', 'After dark, and also as a goodbye at night'],
              ['Hola', 'Hi', 'Any time, any person, informal'],
              ['¿Qué tal?', "How's it going?", 'Casual, all day'],
              ['¿Cómo estás?', 'How are you?', 'Informal'],
              ['¿Cómo está usted?', 'How are you?', 'Formal']
            ]
          },
          note: { kind: 'tip', title: 'Buenas works on its own', body: 'In shops and lifts, people often just say <em>buenas</em>. It is short for whichever greeting fits, and it is never wrong.' }
        },
        {
          h: 'Answering "how are you"',
          p: ['The safe answer is short. Spaniards and Latin Americans rarely expect your actual day, and a long answer to <em>¿qué tal?</em> sounds stranger than a two-word one.'],
          examples: [
            ['Muy bien, gracias. ¿Y tú?', 'Very well, thanks. And you?'],
            ['Bien, bien. ¿Y usted?', 'Fine, fine. And you? (formal)'],
            ['Más o menos.', 'So-so.'],
            ['No muy bien, pero gracias.', 'Not very well, but thanks.']
          ]
        },
        {
          h: 'Please, thank you, sorry',
          p: ['These are the words that decide whether you sound rude. Spanish also matches them to the situation: <em>perdón</em> for a small bump, <em>disculpe</em> to get a stranger\'s attention, <em>lo siento</em> for something that actually went wrong.'],
          table: {
            head: ['Spanish', 'English', 'Use it when'],
            rows: [
              ['por favor', 'please', 'Attached to a request: un café, por favor'],
              ['gracias', 'thank you', 'Always'],
              ['muchas gracias', 'thank you very much', 'Someone did something for you'],
              ['de nada', "you're welcome", 'The answer to gracias'],
              ['perdón', 'sorry, pardon', 'You bumped into someone, or did not hear'],
              ['disculpe', 'excuse me', 'To get attention, formal'],
              ['perdone', 'sorry, excuse me', 'Formal apology'],
              ['lo siento', 'I am sorry', 'You did something wrong'],
              ['mucho gusto', 'pleased to meet you', 'On being introduced'],
              ['el señor / la señora', 'sir / madam', 'Before a surname, or alone, politely']
            ]
          }
        },
        {
          h: 'A door, a shop, a goodbye',
          dialogue: [
            { who: 'Ana', es: '¡Buenos días! ¿Qué tal?', en: 'Good morning! How are you?' },
            { who: 'Luis', es: 'Muy bien, gracias. ¿Y tú?', en: 'Very well, thanks. And you?' },
            { who: 'Ana', es: 'Bien. Un café con leche, por favor.', en: 'Good. A coffee with milk, please.' },
            { who: 'Luis', es: 'Aquí tienes. Son dos euros.', en: 'Here you go. That is two euros.' },
            { who: 'Ana', es: 'Gracias. ¡Hasta luego!', en: 'Thanks. See you later!' },
            { who: 'Luis', es: '¡Adiós! Que tengas un buen día.', en: 'Bye! Have a good day.' }
          ]
        },
        {
          h: 'Goodbyes',
          table: {
            head: ['Spanish', 'English', 'How final it is'],
            rows: [
              ['adiós', 'goodbye', 'Final'],
              ['hasta luego', 'see you later', 'The everyday goodbye'],
              ['hasta pronto', 'see you soon', 'Soon'],
              ['hasta mañana', 'see you tomorrow', 'Tomorrow'],
              ['nos vemos', 'see you', 'Casual'],
              ['chao', 'bye', 'Very casual']
            ]
          },
          note: { kind: 'warn', title: 'Two punctuation marks', body: 'Spanish questions and exclamations open with an upside-down mark: <em>¿Qué tal?</em> and <em>¡Hola!</em>. It tells you the tone before you start reading. Your phone keyboard has them; long-press the question mark.' }
        },
        {
          h: 'Tú and usted',
          p: ['Spanish has two ways to say "you". <strong>Tú</strong> is for friends, family, children, colleagues of your own age, and almost everyone under 40 in Spain. <strong>Usted</strong> is for strangers, older people, customers, and anyone you want to show respect to. It takes the same verb form as <em>él</em> and <em>ella</em>, which is why it matters grammatically and not just socially.'],
          examples: [
            ['¿Cómo estás? — ¿Cómo está usted?', 'How are you? (informal / formal)'],
            ['¿De dónde eres? — ¿De dónde es usted?', 'Where are you from? (informal / formal)'],
            ['When in doubt, use usted.', 'Being too formal is forgiven. Being too familiar is not.']
          ]
        }
      ],
      key: [
        'Buenos días / buenas tardes / buenas noches follow the actual time of day, more literally than in English.',
        'Buenas noches works as both a greeting and a goodbye.',
        'De nada answers gracias. Lo siento is a real apology; perdón is for small bumps.',
        'Tú for friends and peers, usted for strangers and respect; usted uses the él/ella verb form.',
        'Questions and exclamations open with ¿ and ¡.'
      ],
      vocab: [
        { es: 'hola', en: 'hi, hello', say: 'OH-lah' },
        { es: 'buenos días', en: 'good morning', say: 'BWEH-nohs DEE-ahs' },
        { es: 'buenas tardes', en: 'good afternoon', say: 'BWEH-nahs TAR-dehs' },
        { es: 'buenas noches', en: 'good evening / good night', say: 'BWEH-nahs NOH-chehs' },
        { es: '¿Qué tal?', en: "how's it going?", say: 'keh TAHL' },
        { es: '¿Cómo estás?', en: 'how are you? (informal)', say: 'KOH-moh es-TAHS' },
        { es: '¿Cómo está usted?', en: 'how are you? (formal)', say: 'KOH-moh es-TAH oos-TED' },
        { es: 'muy bien', en: 'very well', say: 'mooy BYEN' },
        { es: 'más o menos', en: 'so-so', say: 'mahs oh MEH-nohs' },
        { es: 'por favor', en: 'please', say: 'por fah-BOR' },
        { es: 'gracias', en: 'thank you', say: 'GRAH-syahs' },
        { es: 'muchas gracias', en: 'thank you very much', say: 'MOO-chahs GRAH-syahs' },
        { es: 'de nada', en: "you're welcome", say: 'deh NAH-dah' },
        { es: 'perdón', en: 'sorry, pardon', say: 'per-DOHN' },
        { es: 'disculpe', en: 'excuse me', say: 'dees-KOOL-peh' },
        { es: 'lo siento', en: 'I am sorry', say: 'loh SYEN-toh' },
        { es: 'mucho gusto', en: 'pleased to meet you', say: 'MOO-choh GOOS-toh' },
        { es: 'adiós', en: 'goodbye', say: 'ah-DYOHS' },
        { es: 'hasta luego', en: 'see you later', say: 'AHS-tah LWEH-goh' },
        { es: 'hasta mañana', en: 'see you tomorrow', say: 'AHS-tah mah-NYAH-nah' },
        { es: 'el señor', en: 'sir, Mr', say: 'seh-NYOR' },
        { es: 'la señora', en: 'madam, Mrs', say: 'seh-NYOH-rah' },
        { es: 'el café con leche', en: 'coffee with milk', say: 'kah-FEH kohn LEH-cheh' },
        { es: '¿Y tú?', en: 'and you?', say: 'ee TOO' }
      ],
      ex: [
        { q: 'It is 8 pm and you walk into a restaurant. What do you say?', opts: ['Buenos días', 'Buenas tardes', 'Buenas noches', 'Hasta luego'], a: 2, e: 'After dark it is buenas noches, and it works as a greeting as well as a goodbye.' },
        { q: 'Someone says <strong>gracias</strong>. You answer:', opts: ['por favor', 'de nada', 'lo siento', 'mucho gusto'], a: 1, e: 'De nada is literally "of nothing": it was nothing.' },
        { q: 'You step on someone\'s foot in a crowd. You say:', opts: ['de nada', 'mucho gusto', 'perdón', 'hasta luego'], a: 2, e: 'Perdón is the quick apology for a small accident. Lo siento is for something more serious.' },
        { q: 'You are introduced to your new boss, who is 60. Which do you use?', opts: ['¿Cómo estás?', '¿Cómo está usted?', '¿Qué tal?', '¿Y tú?'], a: 1, e: 'Usted for strangers, older people and anyone you show respect to.' },
        { q: 'Type the Spanish for <em>please</em>:', a: ['por favor'], e: 'Por favor. Two words, and they go at the end of the request: un café, por favor.' },
        { q: 'Which greeting is <em>not</em> used as a goodbye?', opts: ['adiós', 'hasta luego', 'buenos días', 'nos vemos'], a: 2, e: 'Buenos días only opens a conversation. The other three close one.' },
        { q: 'Your friend asks <strong>¿Qué tal?</strong> The most natural answer is:', opts: ['Muy bien, gracias. ¿Y tú?', 'Me llamo Ana.', 'Son dos euros.', 'Hasta mañana.'], a: 0, e: 'Answer the question, then hand it back with ¿y tú?' },
        { q: 'Type the word that means <em>excuse me</em> when you need to get past someone:', a: ['disculpe', 'perdón', 'perdone'], e: 'Disculpe to get attention politely, perdón for a small bump.' }
      ],
      speak: 'Greet an imaginary neighbour at 9 am, ask how they are, answer for them, and say goodbye until tomorrow. Then do the same with a shop assistant, using usted both times.'
    },

    /* ---------------------------------------------------------------- 03 */
    {
      slug: '03',
      title: 'Saying who you are',
      es: 'Me llamo…, soy…, soy de…',
      mins: 26,
      esVideo: true,
      can: [
        'Give your name with me llamo, and ask for someone else\'s',
        'Say where you are from, where you live, and what you do',
        'Use ser correctly in the first person and third person',
        'Match nationality adjectives to whether you are male or female'
      ],
      video: { id: 'Yo9KwQxh4T0', title: 'How to introduce yourself in Spanish', channel: 'Butterfly Spanish', len: '6 min' },
      sections: [
        {
          h: 'Your name: llamarse',
          p: ['Spanish does not say "my name is". It says "I call myself": <strong>me llamo</strong>. The verb is <em>llamarse</em>, and the little word in front changes with the person.'],
          table: {
            head: ['Person', 'Form', 'Meaning'],
            rows: [
              ['yo', 'me llamo', 'my name is (I call myself)'],
              ['tú', 'te llamas', 'your name is'],
              ['él / ella / usted', 'se llama', 'his / her / your (formal) name is'],
              ['nosotros', 'nos llamamos', 'our names are'],
              ['ellos / ellas / ustedes', 'se llaman', 'their / your names are']
            ]
          },
          examples: [
            ['¿Cómo te llamas? — Me llamo Adam.', 'What is your name? — My name is Adam.'],
            ['¿Cómo se llama usted? — Me llamo Adam Haddad.', 'Formal version, for a stranger or an official.'],
            ['Mi nombre es Adam.', 'Also correct, and slightly more formal: "my name is".']
          ],
          note: { kind: 'tip', title: 'Names and surnames', body: 'Spaniards and most Latin Americans have two surnames, the father\'s then the mother\'s. Expect to be asked <em>¿Cómo te llamas?</em> for the first name and to see both on any form.' }
        },
        {
          h: 'Where you are from: ser + de',
          p: ['<strong>Ser</strong> is the verb for identity, origin and profession. You will meet it properly in unit 2; for now you need four forms and one pattern: <em>ser + de + place</em>.'],
          table: {
            head: ['Person', 'Form of ser', 'Example'],
            rows: [
              ['yo', 'soy', 'Soy de Egipto. <span class="say">I am from Egypt.</span>'],
              ['tú', 'eres', '¿De dónde eres? <span class="say">Where are you from?</span>'],
              ['él / ella / usted', 'es', 'Ella es de México. <span class="say">She is from Mexico.</span>'],
              ['nosotros', 'somos', 'Somos de El Cairo. <span class="say">We are from Cairo.</span>'],
              ['ellos / ustedes', 'son', 'Son de España. <span class="say">They are from Spain.</span>']
            ]
          },
          note: { kind: 'warn', title: 'Soy de, not soy', body: '<em>Soy Egipto</em> means "I am Egypt". Origin needs <strong>de</strong>: soy <strong>de</strong> Egipto. Nationality is different: <em>soy egipcio</em> (no de).' }
        },
        {
          h: 'Nationalities change with gender',
          p: ['Adjectives agree with the person they describe. A man says <em>egipcio</em>, a woman says <em>egipcia</em>. Some nationalities end in -e or a consonant and do not change at all.'],
          table: {
            head: ['Country', 'Masculine', 'Feminine'],
            rows: [
              ['Egipto', 'egipcio', 'egipcia'],
              ['España', 'español', 'española'],
              ['México', 'mexicano', 'mexicana'],
              ['Argentina', 'argentino', 'argentina'],
              ['Inglaterra', 'inglés', 'inglesa'],
              ['Estados Unidos', 'estadounidense', 'estadounidense'],
              ['Marruecos', 'marroquí', 'marroquí']
            ]
          },
          p2: ''
        },
        {
          h: 'What you do',
          p: ['Three verbs cover most of it at this level: <em>trabajar</em> (to work), <em>estudiar</em> (to study) and <em>vivir</em> (to live). All three are regular, and all three take <strong>en</strong> for the place.'],
          examples: [
            ['Trabajo en un banco.', 'I work in a bank.'],
            ['Estudio español.', 'I study Spanish.'],
            ['Vivo en El Cairo.', 'I live in Cairo.'],
            ['Soy profesor. / Soy profesora.', 'I am a teacher. (male / female)'],
            ['Trabajo como ingeniero.', 'I work as an engineer.']
          ],
          note: { kind: 'tip', title: 'No "a" before a job', body: 'English says "I am a teacher". Spanish drops the article: <em>soy profesor</em>, not <em>soy un profesor</em>.' }
        },
        {
          h: 'A first conversation',
          dialogue: [
            { who: 'Ella', es: 'Hola, ¿cómo te llamas?', en: 'Hi, what is your name?' },
            { who: 'Tú', es: 'Me llamo Adam. ¿Y tú?', en: 'My name is Adam. And you?' },
            { who: 'Ella', es: 'Soy Lucía. ¿De dónde eres?', en: 'I am Lucía. Where are you from?' },
            { who: 'Tú', es: 'Soy de Egipto, de El Cairo. Vivo en Madrid ahora.', en: 'I am from Egypt, from Cairo. I live in Madrid now.' },
            { who: 'Ella', es: '¡Qué bien! ¿Y a qué te dedicas?', en: 'Nice! And what do you do?' },
            { who: 'Tú', es: 'Trabajo en un banco. Soy ingeniero.', en: 'I work in a bank. I am an engineer.' },
            { who: 'Ella', es: 'Mucho gusto.', en: 'Pleased to meet you.' }
          ]
        },
        {
          h: 'Three questions that open everything',
          table: {
            head: ['Question', 'English', 'Answer starts with'],
            rows: [
              ['¿Cómo te llamas?', 'What is your name?', 'Me llamo…'],
              ['¿De dónde eres?', 'Where are you from?', 'Soy de…'],
              ['¿A qué te dedicas?', 'What do you do?', 'Trabajo en… / Estudio… / Soy…']
            ]
          }
        }
      ],
      key: [
        'Me llamo / te llamas / se llama: the verb is llamarse, "to call oneself".',
        'Origin uses ser + de: soy de Egipto. Nationality uses ser alone: soy egipcio.',
        'Nationality adjectives agree: egipcio / egipcia, español / española, inglés / inglesa.',
        'No article before a profession: soy profesor, not soy un profesor.',
        'Trabajar, estudiar and vivir are regular and take en for the place.'
      ],
      vocab: [
        { es: 'me llamo', en: 'my name is', say: 'meh YAH-moh' },
        { es: '¿Cómo te llamas?', en: 'what is your name?', say: 'KOH-moh teh YAH-mahs' },
        { es: 'mi nombre es', en: 'my name is (formal)', say: 'mee NOHM-breh es' },
        { es: 'soy', en: 'I am', say: 'soy' },
        { es: 'eres', en: 'you are', say: 'EH-rehs' },
        { es: 'es', en: 'he / she / it is', say: 'es' },
        { es: '¿De dónde eres?', en: 'where are you from?', say: 'deh DOHN-deh EH-rehs' },
        { es: 'Soy de…', en: 'I am from…', say: 'soy deh' },
        { es: 'el país', en: 'the country', say: 'el pah-EES' },
        { es: 'la ciudad', en: 'the city', say: 'lah syoo-DAHD' },
        { es: 'vivir', en: 'to live', say: 'bee-BEER' },
        { es: 'vivo en', en: 'I live in', say: 'BEE-boh en' },
        { es: 'trabajar', en: 'to work', say: 'trah-bah-HAR' },
        { es: 'trabajo en', en: 'I work in', say: 'trah-BAH-hoh en' },
        { es: 'estudiar', en: 'to study', say: 'es-too-DYAR' },
        { es: 'estudio', en: 'I study', say: 'es-TOO-dyoh' },
        { es: '¿A qué te dedicas?', en: 'what do you do?', say: 'ah keh teh deh-DEE-kahs' },
        { es: 'el profesor, la profesora', en: 'teacher', say: 'proh-feh-SOR, proh-feh-SOH-rah' },
        { es: 'el estudiante', en: 'student', say: 'es-too-DYAHN-teh' },
        { es: 'el ingeniero, la ingeniera', en: 'engineer', say: 'een-heh-NYEH-roh' },
        { es: 'egipcio, egipcia', en: 'Egyptian', say: 'eh-HEEP-syoh, eh-HEEP-syah' },
        { es: 'español, española', en: 'Spanish', say: 'es-pah-NYOL, es-pah-NYOH-lah' },
        { es: 'mexicano, mexicana', en: 'Mexican', say: 'meh-hee-KAH-noh' },
        { es: 'inglés, inglesa', en: 'English', say: 'een-GLES, een-GLEH-sah' },
        { es: 'encantado, encantada', en: 'delighted to meet you', say: 'en-kahn-TAH-doh' }
      ],
      ex: [
        { q: 'Complete: ___ llamo Adam.', opts: ['Me', 'Te', 'Se', 'Mi'], a: 0, e: 'Me llamo = I call myself. The pronoun matches yo.' },
        { q: 'How do you ask a friend where they are from?', opts: ['¿De dónde es?', '¿De dónde eres?', '¿Dónde vives?', '¿Cómo te llamas?'], a: 1, e: 'Eres is the tú form of ser: ¿De dónde eres?' },
        { q: 'A woman from Mexico says:', opts: ['Soy mexicano', 'Soy mexicana', 'Soy de mexicana', 'Soy México'], a: 1, e: 'The adjective agrees with her: mexicana.' },
        { q: 'Which sentence is correct?', opts: ['Soy un profesor.', 'Soy profesor.', 'Soy de profesor.', 'Me llamo profesor.'], a: 1, e: 'No article before a profession in Spanish.' },
        { q: 'Type the Spanish for <em>I live in Cairo</em>:', a: ['vivo en el cairo', 'vivo en cairo'], e: 'Vivo en El Cairo. Vivir is regular: vivo, vives, vive.' },
        { q: '<strong>¿A qué te dedicas?</strong> asks about:', opts: ['your name', 'your country', 'your work', 'your age'], a: 2, e: 'Literally "what do you dedicate yourself to": your job or studies.' },
        { q: 'A man from England says:', opts: ['Soy inglés', 'Soy inglesa', 'Soy inglésa', 'Soy de inglés'], a: 0, e: 'Inglés for a man, inglesa for a woman.' },
        { q: 'Type the missing word: Somos ___ España.', a: ['de'], e: 'Origin always needs de: somos de España.' }
      ],
      speak: 'Introduce yourself in five sentences: name, where you are from, where you live, what you do, and one thing you study. Then say the same about a friend, changing the verb endings.'
    },

    /* ---------------------------------------------------------------- 04 */
    {
      slug: '04',
      title: 'Numbers, spelling and phone numbers',
      es: 'Los números del 0 al 100',
      mins: 24,
      can: [
        'Count from 0 to 100 and recognise the numbers when you hear them',
        'Give and understand a phone number',
        'Ask how a word is spelled and spell your own name',
        'Use uno, una, un and veintiún correctly before a noun'
      ],
      video: { id: 'qJ93x5PMMko', title: 'Learn Spanish - Count from 0 to 100', channel: 'Señor Jordan', len: '8 min' },
      sections: [
        {
          h: 'Zero to fifteen: one word each',
          p: ['These fifteen have to be memorised. After them, the system starts doing the work for you.'],
          table: {
            head: ['Number', 'Spanish', 'Number', 'Spanish'],
            rows: [
              ['0', 'cero', '8', 'ocho'],
              ['1', 'uno', '9', 'nueve'],
              ['2', 'dos', '10', 'diez'],
              ['3', 'tres', '11', 'once'],
              ['4', 'cuatro', '12', 'doce'],
              ['5', 'cinco', '13', 'trece'],
              ['6', 'seis', '14', 'catorce'],
              ['7', 'siete', '15', 'quince']
            ]
          }
        },
        {
          h: 'Sixteen to twenty-nine: three patterns',
          p: ['Sixteen to nineteen are "ten and six" compressed into one word. Twenty-one to twenty-nine are written as one word too, and that catches everyone out.'],
          table: {
            head: ['Number', 'Spanish', 'What it is'],
            rows: [
              ['16', 'dieciséis', 'diez + y + seis, joined'],
              ['17', 'diecisiete', 'diez + y + siete'],
              ['18', 'dieciocho', 'diez + y + ocho'],
              ['19', 'diecinueve', 'diez + y + nueve'],
              ['20', 'veinte', 'one word'],
              ['21', 'veintiuno', 'veinte + i + uno, one word'],
              ['22', 'veintidós', 'note the accent'],
              ['23', 'veintitrés', 'note the accent'],
              ['26', 'veintiséis', 'note the accent'],
              ['29', 'veintinueve', 'no accent']
            ]
          },
          note: { kind: 'warn', title: 'Accents on 22, 23, 26', body: 'Veintidós, veintitrés and veintiséis carry a written accent because the stress lands on the last syllable. The rest of the twenties do not.' }
        },
        {
          h: 'Thirty to one hundred: three words, two words, one word',
          table: {
            head: ['Number', 'Spanish', 'Pattern'],
            rows: [
              ['30', 'treinta', 'base'],
              ['31', 'treinta y uno', 'tens + y + unit, three words'],
              ['40', 'cuarenta', 'base'],
              ['45', 'cuarenta y cinco', 'three words'],
              ['50', 'cincuenta', 'base'],
              ['60', 'sesenta', 'base'],
              ['70', 'setenta', 'base'],
              ['80', 'ochenta', 'base'],
              ['90', 'noventa', 'base'],
              ['100', 'cien', 'one word, and cien not ciento before a noun']
            ]
          },
          p2: ''
        },
        {
          h: 'Uno becomes un before a noun',
          p: ['Standing alone, the number is <em>uno</em>. In front of a masculine noun it shortens to <strong>un</strong>, and in front of a feminine noun it becomes <strong>una</strong>. The same happens to <em>veintiuno</em>.'],
          examples: [
            ['Uno, dos, tres…', 'Counting: uno stays whole.'],
            ['un café, una cerveza', 'One coffee, one beer.'],
            ['veintiún euros', 'Twenty-one euros: veintiuno shortens to veintiún.'],
            ['Tengo veintiún años.', 'I am twenty-one years old.']
          ]
        },
        {
          h: 'Ordinal numbers: first to tenth',
          p: ['Ordinals say where something is in an order: the first floor, the second street on the right, the third time. They behave like adjectives, so they agree with the noun, and <strong>primero</strong> and <strong>tercero</strong> drop the -o in front of a masculine singular noun.'],
          table: {
            head: ['Ordinal', 'English', 'Example'],
            rows: [
              ['primero / primer', 'first', 'el primer día, la primera vez'],
              ['segundo / segunda', 'second', 'el segundo piso'],
              ['tercero / tercer', 'third', 'el tercer piso, la tercera calle'],
              ['cuarto / cuarta', 'fourth', 'la cuarta planta'],
              ['quinto / quinta', 'fifth', 'el quinto intento'],
              ['sexto / sexta', 'sixth', 'la sexta vez'],
              ['séptimo / séptima', 'seventh', 'el séptimo piso'],
              ['octavo / octava', 'eighth', 'la octava calle'],
              ['noveno / novena', 'ninth', 'el noveno día'],
              ['décimo / décima', 'tenth', 'la décima pregunta']
            ]
          },
          examples: [
            ['Vivo en el tercer piso.', 'I live on the third floor.'],
            ['Es la primera vez en España.', 'It is my first time in Spain.'],
            ['La farmacia es la segunda calle a la derecha.', 'The pharmacy is the second street on the right.'],
            ['Es mi segundo café del día.', 'It is my second coffee of the day.']
          ],
          note: { kind: 'tip', title: 'Ground floor is not the first floor', body: 'In Spain the street-level floor is <strong>la planta baja</strong> and the one above it is <strong>el primer piso</strong>. In much of Latin America street level is <strong>la planta baja</strong> too, but <em>el primer piso</em> can mean the ground floor. If you are meeting someone in a building, ask which one they mean.' }
        },
        {
          h: 'Phone numbers',
          p: ['Phone numbers are read in pairs, not digit by digit. 0102 2535 6 would be said "cero uno, cero dos, veinticinco, treinta y cinco, seis". Ask for a number with <strong>¿Cuál es tu número de teléfono?</strong>'],
          dialogue: [
            { who: 'Ana', es: '¿Cuál es tu número de teléfono?', en: 'What is your phone number?' },
            { who: 'Luis', es: 'Es el cero uno, cero dos, veinticinco, treinta y cinco, seis.', en: 'It is 0102 2535 6.' },
            { who: 'Ana', es: '¿Cómo se escribe tu apellido?', en: 'How do you spell your surname?' },
            { who: 'Luis', es: 'Hache, a, de, a, de: Haddad.', en: 'H, a, d, a, d: Haddad.' }
          ]
        },
        {
          h: 'Spelling out loud',
          p: ['You spell with letter names, and the small words <em>con</em> (with) and <em>sin</em> (without) settle the hard cases: <em>b de Barcelona</em>, <em>v de Valencia</em>.'],
          examples: [
            ['¿Cómo se escribe?', 'How is it spelled?'],
            ['Se escribe con h.', 'It is spelled with an h.'],
            ['Con be, no con uve.', 'With b, not with v.'],
            ['Doble ele, doble erre.', 'Double l, double r.']
          ]
        }
      ],
      key: [
        '16–19 are one word (dieciséis, diecisiete, dieciocho, diecinueve).',
        '21–29 are one word (veintiuno, veintidós, veintitrés…); 22, 23 and 26 carry accents.',
        '31 upwards are three words: treinta y uno, cuarenta y cinco.',
        'Uno shortens to un before a masculine noun and becomes una before a feminine one; veintiuno becomes veintiún.',
        'Phone numbers are read in pairs.'
      ],
      vocab: [
        { es: 'cero', en: 'zero', say: 'SEH-roh' },
        { es: 'uno, un, una', en: 'one', say: 'OO-noh, oon, OO-nah' },
        { es: 'dos', en: 'two', say: 'dohs' },
        { es: 'tres', en: 'three', say: 'trehs' },
        { es: 'cuatro', en: 'four', say: 'KWAH-troh' },
        { es: 'cinco', en: 'five', say: 'SEEN-koh' },
        { es: 'seis', en: 'six', say: 'sehs' },
        { es: 'siete', en: 'seven', say: 'SYEH-teh' },
        { es: 'ocho', en: 'eight', say: 'OH-choh' },
        { es: 'nueve', en: 'nine', say: 'NWEH-beh' },
        { es: 'diez', en: 'ten', say: 'dyehs' },
        { es: 'once', en: 'eleven', say: 'OHN-seh' },
        { es: 'doce', en: 'twelve', say: 'DOH-seh' },
        { es: 'quince', en: 'fifteen', say: 'KEEN-seh' },
        { es: 'dieciséis', en: 'sixteen', say: 'dyeh-see-SEHS' },
        { es: 'veinte', en: 'twenty', say: 'BEHN-teh' },
        { es: 'veintiuno', en: 'twenty-one', say: 'behn-tee-OO-noh' },
        { es: 'treinta', en: 'thirty', say: 'TREHN-tah' },
        { es: 'cuarenta', en: 'forty', say: 'kwah-REHN-tah' },
        { es: 'cincuenta', en: 'fifty', say: 'seen-KWEHN-tah' },
        { es: 'sesenta', en: 'sixty', say: 'seh-SEHN-tah' },
        { es: 'setenta', en: 'seventy', say: 'seh-TEHN-tah' },
        { es: 'ochenta', en: 'eighty', say: 'oh-CHEHN-tah' },
        { es: 'noventa', en: 'ninety', say: 'noh-BEHN-tah' },
        { es: 'cien', en: 'one hundred', say: 'syehn' },
        { es: 'el número', en: 'the number', say: 'NOO-meh-roh' },
        { es: 'el teléfono', en: 'the telephone', say: 'teh-LEH-foh-noh' },
        { es: '¿Cuál es tu número?', en: 'what is your number?', say: 'kwahl es too NOO-meh-roh' },
        { es: 'el apellido', en: 'the surname', say: 'ah-peh-YEE-doh' },
        { es: '¿Cuántos?', en: 'how many?', say: 'KWAHN-tohs' },
        { es: 'primero, primer', en: 'first', say: 'pree-MEH-roh' },
        { es: 'segundo, segunda', en: 'second', say: 'seh-GOON-doh' },
        { es: 'tercero, tercer', en: 'third', say: 'tehr-SEH-roh' },
        { es: 'cuarto, cuarta', en: 'fourth', say: 'KWAHR-toh' },
        { es: 'quinto, quinta', en: 'fifth', say: 'KEEN-toh' },
        { es: 'sexto, sexta', en: 'sixth', say: 'SEHS-toh' },
        { es: 'séptimo, séptima', en: 'seventh', say: 'SEHP-tee-moh' },
        { es: 'octavo, octava', en: 'eighth', say: 'ok-TAH-boh' },
        { es: 'noveno, novena', en: 'ninth', say: 'noh-BEH-noh' },
        { es: 'décimo, décima', en: 'tenth', say: 'DEH-see-moh' },
        { es: 'la planta baja', en: 'the ground floor', say: 'lah PLAHN-tah BAH-hah' }
      ],
      ex: [
        { q: 'How do you write 16?', opts: ['diez y seis', 'dieciséis', 'dieciseis', 'diez y séis'], a: 1, e: 'One word, with an accent: dieciséis.' },
        { q: 'How do you write 31?', opts: ['treintaiuno', 'treinta y uno', 'treintaiún', 'treinta uno'], a: 1, e: 'From 31 up it is three words: treinta y uno.' },
        { q: 'Which is correct before a masculine noun?', opts: ['uno café', 'un café', 'una café', 'unos café'], a: 1, e: 'Uno shortens to un before a masculine noun.' },
        { q: 'What is 45?', opts: ['cuarenta y cinco', 'cuatro y cinco', 'cincocuarenta', 'cuarenta cinco'], a: 0, e: 'Tens, then y, then the unit: cuarenta y cinco.' },
        { q: 'Type the number 22 in Spanish:', a: ['veintidós', 'veintidos'], e: 'Veintidós: one word, accent on the last syllable.' },
        { q: 'In Spain, a phone number is usually read:', opts: ['one digit at a time', 'in pairs', 'backwards', 'as one big number'], a: 1, e: 'In pairs: cero uno, cero dos, veinticinco…' },
        { q: 'How would you spell the letter <strong>h</strong>?', opts: ['hache', 'hache doble', 'jota', 'ache'], a: 0, e: 'Hache, and it is silent in every word.' },
        { q: 'Type <em>I am 21 years old</em>:', a: ['tengo veintiún años', 'tengo veintiun anos'], e: 'Tengo veintiún años. Age uses tener, which you will meet properly in unit 3.' },
        { q: 'Which is 100?', opts: ['cien', 'ciento', 'cien uno', 'mil'], a: 0, e: 'Cien before a noun or alone; ciento only inside a bigger number, like ciento veinte.' },
        { q: 'Complete: Vivo en el ___ piso. (third)', opts: ['tercero', 'tercer', 'tercera', 'terceros'], a: 1, e: 'Before a masculine singular noun, tercero drops the -o: el tercer piso.' },
        { q: 'Complete: Es la ___ vez. (first)', opts: ['primer', 'primera', 'primero', 'primeras'], a: 1, e: 'Vez is feminine: la primera vez.' },
        { q: 'Which is correct?', opts: ['el primero piso', 'el primer piso', 'la primer piso', 'el primera piso'], a: 1, e: 'Primero becomes primer before a masculine singular noun.' },
        { q: 'Type the ordinal for <em>tenth</em> (masculine):', a: ['décimo', 'decimo'], e: 'Décimo, with an accent on the first syllable.' },
        { q: 'What is <strong>la planta baja</strong>?', opts: ['the basement', 'the ground floor', 'the top floor', 'the roof'], a: 1, e: 'Street level. In Spain the floor above it is el primer piso.' }
      ],
      speak: 'Say your phone number out loud in pairs, then your year of birth, then count backwards from 20 to 0. Finish by spelling your surname letter by letter.'
    }
  ]
};
