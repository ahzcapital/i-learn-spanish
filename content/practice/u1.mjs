/* Extra practice for unit 1. Merged into each lesson's `ex` array by build.mjs,
   so the lesson files stay readable and the drill bank can grow without
   touching the teaching text. */
export default {
  /* ---------------------------------------------------------------- 01 */
  '01': [
    { q: 'Which letter is silent in <em>hotel</em>?', opts: ['h', 'o', 't', 'l'], a: 0, e: 'H is never pronounced in Spanish. Hotel is oh-TEL.' },
    { q: 'What does <strong>rr</strong> sound like?', opts: ['a single tap, like the tt in "butter"', 'a rolled, trilled r', 'a w', 'a d'], a: 1, e: 'RR is the trill. Perro rolls, pero taps, and that is the whole difference between a dog and the word "but".' },
    { q: 'In <em>gato</em>, the g is:', opts: ['a hard g as in "get"', 'the harsh h of jota', 'a soft j as in "measure"', 'silent'], a: 0, e: 'G before a, o or u is hard. It only turns harsh before e and i: gente, girasol.' },
    { q: 'Which word is stressed on the last syllable?', opts: ['casa', 'hotel', 'mesa', 'libro'], a: 1, e: 'Words ending in a consonant other than n or s stress the last syllable: ho-TEL, pro-fe-SOR. Words ending in a vowel, n or s stress the second-to-last: CA-sa, ME-sa.' },
    { q: 'Type the Spanish for <em>the table</em>:', a: ['la mesa'], e: 'Mesa: MEH-sah, stressed on the second-to-last syllable because the word ends in a vowel.' },
    { q: 'Type the Spanish for <em>the key</em>:', a: ['la llave'], e: 'Llave: YAH-veh. LL is a y sound in most of the Spanish-speaking world.' },
    { q: 'Which letter comes straight after <strong>ñ</strong> in the alphabet?', opts: ['n', 'o', 'm', 'p'], a: 1, e: 'Ñ is a letter of its own and sits between n and o.' },
    { q: '<em>¿Cómo se escribe?</em> means:', opts: ['How do you spell it?', 'How do you pronounce it?', 'What does it mean?', 'How do you say it?'], a: 0, e: 'Escribir is to write, so it asks for the letters. For pronunciation you ask <em>¿cómo se pronuncia?</em>' },
    { q: 'In <em>queso</em>, the u is:', opts: ['pronounced oo', 'silent', 'pronounced w', 'a y sound'], a: 1, e: 'QU is always a k sound and the u is silent: KEH-soh. Same in que, qui, aquí.' },
    { q: 'Where does the stress fall in <em>sábado</em>?', opts: ['SÁ-ba-do', 'sa-BA-do', 'sa-ba-DO'], a: 0, e: 'The stress is on the third syllable from the end, which is why the word carries a written accent to warn you.' },
    { q: 'Which two letters make the same sound in <em>gente</em> and <em>jirafa</em>?', opts: ['g and j', 'e and i', 'n and r', 't and f'], a: 0, e: 'G before e or i and j are the same harsh h: HEN-teh, hee-RAH-fah.' },
    { q: 'Type the Spanish for <em>the book</em>:', a: ['el libro'], e: 'Libro: LEE-broh. B and v are one sound, so libro and livio would sound the same.' }
  ],

  /* ---------------------------------------------------------------- 02 */
  '02': [
    { q: 'It is 9 am and you walk into a shop. You say:', opts: ['Buenas noches', 'Buenos días', 'Buenas tardes', 'Hasta luego'], a: 1, e: 'Buenos días runs until roughly lunchtime. Buenas noches is for after dark.' },
    { q: 'You are introduced to someone and they say <em>mucho gusto</em>. The natural reply is:', opts: ['Igualmente.', 'De nada.', 'Lo siento.', 'Por favor.'], a: 0, e: 'Igualmente means likewise, and it is the standard answer.' },
    { q: 'Which goodbye is the most final?', opts: ['Adiós', 'Hasta luego', 'Hasta pronto', 'Nos vemos'], a: 0, e: 'Adiós closes the conversation. The others all assume you will meet again.' },
    { q: 'You need to get past someone in a crowd. You say:', opts: ['¡Oye!', 'Disculpe, por favor.', 'De nada.', 'Mucho gusto.'], a: 1, e: 'Disculpe gets a stranger\'s attention politely. ¡Oye! is how you call a friend, and it is rude to a stranger.' },
    { q: 'Someone waited twenty minutes for you. You say:', opts: ['De nada.', 'Lo siento.', 'Por favor.', 'Igualmente.'], a: 1, e: 'Lo siento is for something that actually went wrong. Perdón would be too light here.' },
    { q: 'Type the Spanish for <em>thank you very much</em>:', a: ['muchas gracias'] },
    { q: 'Type the usual answer to <em>gracias</em>:', a: ['de nada'] },
    { q: 'You meet your friend\'s grandmother for the first time. Which do you ask?', opts: ['¿Cómo estás?', '¿Cómo está usted?', '¿Qué tal?', '¿Y tú?'], a: 1, e: 'Usted for an older stranger. The other three are all informal.' },
    { q: 'Which is correctly punctuated?', opts: ['¿Qué tal?', 'Que tal?', '¿Que tal.', 'Que tal.'], a: 0, e: 'A Spanish question opens with ¿ and closes with ?.' },
    { q: 'Someone says just <em>buenas</em> as they get into the lift. They mean:', opts: ['good morning only', 'whichever greeting fits the time of day', 'goodbye', 'excuse me'], a: 1, e: 'Buenas is short for whichever greeting fits, and it is never wrong.' },
    { q: 'Type the Spanish for <em>see you later</em>:', a: ['hasta luego'] },
    { q: 'Type the phrase a man uses to say <em>pleased to meet you</em>:', a: ['mucho gusto', 'encantado'], e: 'Mucho gusto works for anyone. A man may also say encantado, a woman encantada.' }
  ],

  /* ---------------------------------------------------------------- 03 */
  '03': [
    { q: 'Complete: ¿Cómo ___ llamas?', opts: ['te', 'se', 'me', 'le'], a: 0, e: 'The question is to tú, so the pronoun is te: ¿cómo te llamas?' },
    { q: 'Complete: ___ llamo Ana.', opts: ['Me', 'Mi', 'Te', 'Se'], a: 0, e: 'Me llamo is the reflexive verb. Mi without it means "my": mi nombre es Ana.' },
    { q: 'Complete: Ella ___ de Egipto.', opts: ['soy', 'eres', 'es', 'está'], a: 2, e: 'Ella takes es. Origin uses ser, never estar.' },
    { q: 'You are describing yourself: ___ estudiante.', opts: ['Soy', 'Es', 'Estoy', 'Tengo'], a: 0, e: 'Soy estudiante: ser for who you are, and no article before the job or role.' },
    { q: 'Type the question <em>where are you from?</em> to a friend:', a: ['¿de dónde eres?', 'de donde eres?'] },
    { q: 'A woman from Spain says:', opts: ['Soy español.', 'Soy española.', 'Soy española de.', 'Soy de española.'], a: 1, e: 'Nationality adjectives agree: a woman is española.' },
    { q: 'How do you ask someone what they do for a living?', opts: ['¿A qué te dedicas?', '¿De dónde eres?', '¿Cómo te llamas?', '¿Dónde vives?'], a: 0, e: 'Dedicarse is the verb in the standard question. Trabajar also works: ¿dónde trabajas?' },
    { q: 'Type: <em>I work in a hospital</em>:', a: ['trabajo en un hospital'] },
    { q: 'Complete: Nosotros ___ estudiantes.', opts: ['soy', 'somos', 'son', 'estáis'], a: 1, e: 'Nosotros takes somos.' },
    { q: '<em>el estudiante</em> in the feminine is:', opts: ['la estudiante', 'la estudianto', 'la estudianta', 'la estudiantes'], a: 0, e: 'Words ending in -e do not change for gender: el estudiante, la estudiante.' },
    { q: 'Type the nationality for a woman from Egypt:', a: ['egipcia'] },
    { q: 'Type: <em>Where are you from?</em> to an older stranger (formal):', a: ['¿de dónde es usted?', 'de donde es usted?'] }
  ],

  /* ---------------------------------------------------------------- 04 */
  '04': [
    { q: 'What is <em>ochenta y siete</em>?', opts: ['87', '78', '67', '97'], a: 0, e: 'Ochenta is 80, y siete makes 87.' },
    { q: 'Which is the correct way to write 21?', opts: ['veintiuno', 'veinte y uno', 'vientiuno', 'veintiún'], a: 0, e: 'Twenty-one to twenty-nine are one word: veintiuno, veintidós, veintitrés. Before a masculine noun it shortens to veintiún.' },
    { q: 'Type the number 100 in Spanish:', a: ['cien', 'ciento'], e: 'Cien alone or before a noun; ciento when a bigger number follows: ciento veinte.' },
    { q: 'Which spelling of 50 is correct?', opts: ['cincuenta', 'cincoenta', 'cinquenta', 'cincuenta y'], a: 0, e: 'Cincuenta, with a c. The y only appears from 31 upwards.' },
    { q: 'Type the ordinal for <em>fourth</em>, feminine:', a: ['cuarta'] },
    { q: 'Complete: Es la ___ vez que vengo. (third)', opts: ['tercero', 'tercer', 'tercera', 'terceras'], a: 2, e: 'Vez is feminine, so the ordinal is tercera. Tercero shortens to tercer only before a masculine singular noun: el tercer piso.' }
  ]
};
