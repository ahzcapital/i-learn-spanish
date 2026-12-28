/* Extra practice for unit 4. */
export default {
  /* ---------------------------------------------------------------- 14 */
  '14': [
    { q: 'Complete: ¿___ es tu profesor? (who)', opts: ['Quién', 'Qué', 'Cuál', 'Cómo'], a: 0 },
    { q: 'Complete: ¿___ vas esta noche? (where to)', opts: ['Adónde', 'Dónde', 'De dónde', 'Cuándo'], a: 0, e: 'Adónde asks the destination: ¿adónde vas? Dónde asks where something is.' },
    { q: 'Complete: ¿___ cuándo vives aquí? (since when)', opts: ['Desde', 'De', 'Hasta', 'Por'], a: 0, e: 'Desde cuándo asks since when. The answer starts with desde: desde 2020.' },
    { q: 'Complete: ¿___ prefieres, té o café?', opts: ['Cuál', 'Qué', 'Quién', 'Cómo'], a: 0, e: 'Choosing between known options takes cuál, not qué.' },
    { q: 'Type: <em>When is the party?</em>', a: ['¿cuándo es la fiesta?', 'cuando es la fiesta?'] },
    { q: 'Complete: ¿___ es tu restaurante favorito?', opts: ['Cuál', 'Qué', 'Quién', 'Cuánto'], a: 0 },
    { q: 'Type: <em>Why are you studying Spanish?</em>', a: ['¿por qué estudias español?', 'por que estudias español?', '¿por qué estudias espanol?', 'por que estudias espanol?'] },
    { q: 'Which word asks about quantity?', opts: ['¿Cuánto?', '¿Cuál?', '¿Quién?', '¿Cómo?'], a: 0 },
    { q: 'Complete: ¿___ años tienes?', opts: ['Cuántos', 'Cuánto', 'Cuántas', 'Cuál'], a: 0, e: 'Años is masculine plural, so cuántos.' },
    { q: 'Type: <em>I work and I study</em>:', a: ['trabajo y estudio'] },
    { q: 'Complete: No hablo ni inglés ___ francés.', opts: ['ni', 'o', 'y', 'pero'], a: 0, e: 'Ni… ni replaces both the y and the o: ni inglés ni francés.' },
    { q: 'Which is correct?', opts: ['¿Qué es tu nombre?', '¿Cuál es tu nombre?', '¿Quién es tu nombre?', '¿Cómo es tu nombre?'], a: 1, e: 'For a name, a number or a choice, Spanish uses cuál: ¿cuál es tu nombre?, ¿cuál es tu número?' }
  ],

  /* ---------------------------------------------------------------- 15 */
  '15': [
    { q: 'Complete: No ___ nadie en casa.', opts: ['hay', 'está', 'es', 'son'], a: 0, e: 'Nadie is the subject here: no hay nadie.' },
    { q: 'Type: <em>I never drink coffee</em>:', a: ['no bebo nunca café', 'nunca bebo café', 'no bebo nunca cafe', 'nunca bebo cafe'] },
    { q: 'Complete: No me gusta ___.', opts: ['nada', 'nadie', 'nunca', 'tampoco'], a: 0, e: 'No me gusta nada: nothing at all.' },
    { q: '<em>Tampoco</em> is used to:', opts: ['agree with a negative statement', 'agree with a positive statement', 'ask a question', 'give an order'], a: 0 },
    { q: 'Complete: No hay ___ problema.', opts: ['ningún', 'ninguno', 'ninguna', 'nada'], a: 0, e: 'Before a masculine singular noun, ninguno shortens to ningún.' },
    { q: 'Which is correct?', opts: ['No veo nada.', 'Nada no veo.', 'No nada veo.', 'Veo no nada.'], a: 0 },
    { q: 'Complete: No conozco a ___. (nobody)', opts: ['nadie', 'nada', 'ninguno', 'nunca'], a: 0 },
    { q: 'Type: <em>I do not have any money</em>:', a: ['no tengo dinero', 'no tengo nada de dinero'] },
    { q: 'Which is wrong?', opts: ['No viene nadie.', 'Nadie viene.', 'No nadie viene.', 'Nunca viene nadie.'], a: 2, e: 'One negative is enough at the front. No nadie doubles it wrongly.' },
    { q: 'Complete: ___ he estado en España. (never, at the front of the sentence)', opts: ['Nunca', 'Nada', 'Nadie', 'Tampoco'], a: 0 },
    { q: 'Complete: No bebo café ___ té.', opts: ['ni', 'o', 'y', 'pero'], a: 0 },
    { q: 'Which means <em>me neither</em>?', opts: ['A mí tampoco.', 'A mí también.', 'Yo sí.', 'A mí nada.'], a: 0 }
  ],

  /* ---------------------------------------------------------------- 16 */
  '16': [
    { q: 'How do you say it is midday?', opts: ['Es el mediodía.', 'Es la medianoche.', 'Son las una.', 'Es la tarde.'], a: 0 },
    { q: 'What is 9:15?', opts: ['Son las nueve y cuarto.', 'Son las nueve y media.', 'Son las diez menos cuarto.', 'Son las nueve menos cuarto.'], a: 0 },
    { q: 'What is 1:30?', opts: ['Es la una y media.', 'Son las una y media.', 'Es la una y cuarto.', 'Son las dos menos media.'], a: 0, e: 'One o\'clock is the only time that takes es la: es la una, es la una y media.' },
    { q: 'Complete: La película empieza ___ ocho y media.', opts: ['a las', 'son las', 'es la', 'de las'], a: 0 },
    { q: 'Type: <em>It is 4:45</em>:', a: ['son las cinco menos cuarto', 'son las cuatro y cuarenta y cinco'] },
    { q: '<em>El tren sale a las siete en punto</em> means:', opts: ['The train leaves at seven exactly', 'at about seven', 'at half past seven', 'at seven in the evening only'], a: 0 },
    { q: 'Which is correct?', opts: ['Trabajo de nueve a cinco.', 'Trabajo a nueve de cinco.', 'Trabajo de nueve y cinco.', 'Trabajo en nueve a cinco.'], a: 0, e: 'From one time to another is de… a…: de nueve a cinco.' },
    { q: 'Complete: Son las tres ___ la tarde.', opts: ['de', 'en', 'a', 'por'], a: 0 },
    { q: 'Type: <em>What time is it?</em>', a: ['¿qué hora es?', 'que hora es?'] },
    { q: '<em>Llego temprano</em> means:', opts: ['I arrive early', 'I arrive late', 'I arrive on time', 'I arrive soon'], a: 0 },
    { q: 'Which word means <em>the platform</em>?', opts: ['el andén', 'el horario', 'la salida', 'el tren'], a: 0 },
    { q: 'Complete: ¿___ hora sale el tren?', opts: ['A qué', 'Qué', 'Cuál', 'Cuándo'], a: 0, e: 'Asking when something happens uses a qué hora: ¿a qué hora sale?' }
  ],

  /* ---------------------------------------------------------------- 17 */
  '17': [
    { q: 'Complete: El lunes ___ mi cumpleaños.', opts: ['es', 'está', 'son', 'hay'], a: 0, e: 'An event on a date takes ser: el lunes es mi cumpleaños.' },
    { q: 'Type: <em>Today is Tuesday</em>:', a: ['hoy es martes'] },
    { q: 'Which month comes straight after <em>junio</em>?', opts: ['julio', 'mayo', 'agosto', 'septiembre'], a: 0 },
    { q: 'Complete: Mi cumpleaños es ___ marzo.', opts: ['en', 'a', 'de', 'el'], a: 0, e: 'Months take en: en marzo. Days take el: el lunes.' },
    { q: 'Type: <em>the third of May</em>:', a: ['el tres de mayo'], e: 'Dates use the cardinal number: el tres de mayo, not el tercero.' },
    { q: 'Which is the first day of the week in the Spanish calendar?', opts: ['lunes', 'domingo', 'sábado', 'martes'], a: 0 },
    { q: 'Complete: Voy al gimnasio dos ___ por semana.', opts: ['veces', 'vez', 'veces al', 'tiempo'], a: 0 },
    { q: '<em>De vez en cuando</em> means:', opts: ['from time to time', 'every day', 'never', 'always'], a: 0 },
    { q: 'Type: <em>See you on Monday</em>:', a: ['hasta el lunes'] },
    { q: 'Complete: ___ veces voy al cine. (sometimes)', opts: ['A', 'De', 'En', 'Por'], a: 0 },
    { q: 'Which wish fits a birthday?', opts: ['¡Feliz cumpleaños!', '¡Buenas tardes!', '¡Que aproveche!', '¡Buen viaje!'], a: 0 },
    { q: 'Complete: La reunión es ___ viernes.', opts: ['el', 'en', 'a', 'de'], a: 0, e: 'A day of the week takes the article: el viernes. En is for months.' }
  ]
};
