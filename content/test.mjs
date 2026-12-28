export const testSections = [
  {
    title: 'Vocabulary',
    intro: 'One right answer each. These words all appear in the course.',
    questions: [
      { q: 'What does <strong>la llave</strong> mean?', opts: ['the key', 'the street', 'the shop', 'the table'], a: 0, e: 'La llave is the key. LL sounds like y.' },
      { q: 'What does <strong>el desayuno</strong> mean?', opts: ['dinner', 'breakfast', 'lunch', 'the bill'], a: 1, e: 'Breakfast. Lunch is la comida, dinner is la cena.' },
      { q: 'Which is a <strong>mes</strong>?', opts: ['lunes', 'marzo', 'invierno', 'sábado'], a: 1, e: 'Marzo is a month; the others are a day, a day and a season.' },
      { q: '<strong>Cansado</strong> means:', opts: ['busy', 'tired', 'ill', 'happy'], a: 1, e: 'Tired.' },
      { q: 'Which word means <em>cheap</em>?', opts: ['caro', 'barato', 'grande', 'bueno'], a: 1, e: 'Barato is cheap; caro is expensive.' },
      { q: 'Where would you buy bread?', opts: ['la farmacia', 'la panadería', 'la estación', 'el banco'], a: 1, e: 'La panadería is the bakery. You also met el pan in the food lesson.' },
      { q: '<strong>El suegro</strong> is:', opts: ['your stepfather', 'your father-in-law', 'your uncle', 'your grandfather'], a: 1, e: 'Father-in-law. Stepfather is el padrastro.' },
      { q: 'Which one is a colour?', opts: ['verde', 'verano', 'ventana', 'viernes'], a: 0, e: 'Verde is green.' },
      { q: '<strong>La cuenta</strong> in a restaurant is:', opts: ['the menu', 'the bill', 'the tip', 'the waiter'], a: 1, e: 'The bill. The menu list is la carta.' },
      { q: 'Which means <em>never</em>?', opts: ['siempre', 'a veces', 'nunca', 'tampoco'], a: 2, e: 'Nunca is never; siempre is always.' }
    ]
  },
  {
    title: 'Grammar',
    intro: 'The rules from units 2 to 6.',
    questions: [
      { q: 'Complete: ___ mesa es grande.', opts: ['El', 'La', 'Los', 'Las'], a: 1, e: 'Mesa is feminine: la mesa.' },
      { q: 'Complete: Yo ___ de Egipto.', opts: ['soy', 'estoy', 'es', 'eres'], a: 0, e: 'Origin takes ser: soy de Egipto.' },
      { q: 'Complete: El banco ___ en la plaza.', opts: ['hay', 'está', 'es', 'son'], a: 1, e: 'A known thing, located: está.' },
      { q: 'Complete: ___ dos farmacias cerca.', opts: ['Hay', 'Está', 'Es', 'Son'], a: 0, e: 'Existence, plural: hay dos farmacias.' },
      { q: 'Complete: Nosotros ___ en Madrid. (vivir)', opts: ['vivimos', 'vivemos', 'viven', 'vivo'], a: 0, e: '-ir nosotros takes -imos: vivimos.' },
      { q: 'Complete: Ella ___ veinticinco años.', opts: ['es', 'está', 'tiene', 'hay'], a: 2, e: 'Age uses tener.' },
      { q: 'Complete: ___ los gatos. (I like)', opts: ['Me gusta', 'Me gustan', 'Me gusto', 'Me gustas'], a: 1, e: 'Gatos is plural: me gustan.' },
      { q: 'Which is correct?', opts: ['Quiero aprendo español.', 'Quiero aprender español.', 'Quiero aprendiendo español.', 'Quiero aprender español?'], a: 1, e: 'Two verbs: conjugate the first, infinitive the second.' },
      { q: 'Complete: Mañana ___ a trabajar.', opts: ['voy', 'vas', 'va', 'van'], a: 0, e: 'Yo: voy a trabajar.' },
      { q: 'Complete: Hoy ___ comido en casa.', opts: ['he', 'has', 'ha', 'hemos'], a: 0, e: 'Yo: he comido.' },
      { q: 'Which is correct?', opts: ['No me gusta nada.', 'No me nada gusta.', 'Me no gusta nada.', 'No me gusta no.'], a: 0, e: 'No before the verb, nada at the end.' },
      { q: 'Complete: ___ casa es pequeña. (our)', opts: ['Nuestro', 'Nuestra', 'Nuestros', 'Nuestras'], a: 1, e: 'Casa is feminine: nuestra casa.' }
    ]
  },
  {
    title: 'Reading',
    intro: 'Read the email, then answer. Do not translate word by word; look for the information.',
    passage: [
      '<strong>Hola Marta:</strong>',
      '¿Qué tal? Yo estoy muy bien. Ahora vivo en un piso nuevo en el centro, cerca de la estación. Es pequeño pero muy luminoso. Hay dos habitaciones, una cocina grande y un balcón.',
      'Trabajo en una tienda de ropa, de martes a sábado, de diez a siete. El trabajo es interesante, pero los sábados hay mucha gente y llego a casa muy cansada.',
      'Este fin de semana no trabajo. El sábado por la mañana voy a ir al mercado y por la tarde vamos a cenar en casa de mis padres. Mi madre hace una paella muy buena. ¿Quieres venir? Hay un tren a las seis y cuarto.',
      'Un abrazo, <strong>Lucía</strong>'
    ],
    questions: [
      { q: 'Where does Lucía live now?', opts: ['in a house outside the city', 'in a new flat in the centre', 'with her parents', 'near her work'], a: 1, e: '"Ahora vivo en un piso nuevo en el centro."' },
      { q: 'How many bedrooms are there?', opts: ['one', 'two', 'three', 'none'], a: 1, e: '"Hay dos habitaciones."' },
      { q: 'Which days does she work?', opts: ['Monday to Friday', 'Tuesday to Saturday', 'Saturday and Sunday', 'every day'], a: 1, e: '"de martes a sábado".' },
      { q: 'Why is she tired on Saturdays?', opts: ['she works long hours', 'there are a lot of people in the shop', 'she travels', 'she cooks'], a: 1, e: '"los sábados hay mucha gente".' },
      { q: 'What are they going to do on Saturday evening?', opts: ['go to the market', 'have dinner at her parents\' house', 'take a train', 'work'], a: 1, e: '"por la tarde vamos a cenar en casa de mis padres".' },
      { q: 'What time is the train she mentions?', opts: ['six o\'clock', 'quarter past six', 'quarter to six', 'seven'], a: 1, e: '"un tren a las seis y cuarto".' }
    ]
  },
  {
    title: 'Translation',
    intro: 'Write the Spanish. Accents are welcome but not required; the mark ignores them. Only the structures taught in the course are expected.',
    questions: [
      { q: 'I am from Egypt.', a: ['soy de egipto'], e: 'Soy de Egipto.' },
      { q: 'My sister is a teacher.', a: ['mi hermana es profesora', 'mi hermana es maestra'], e: 'Mi hermana es profesora. No article before the profession.' },
      { q: 'There is a bank near here.', a: ['hay un banco cerca', 'hay un banco cerca de aquí', 'hay un banco cerca de aqui'], e: 'Hay un banco cerca.' },
      { q: 'I get up at seven.', a: ['me levanto a las siete'], e: 'Me levanto a las siete.' },
      { q: 'How much does this shirt cost?', a: ['¿cuánto cuesta esta camisa?', 'cuanto cuesta esta camisa', '¿cuanto cuesta esta camisa?'], e: '¿Cuánto cuesta esta camisa?' },
      { q: 'I am going to travel to Spain next week.', a: ['voy a viajar a españa la semana que viene', 'la semana que viene voy a viajar a españa', 'voy a viajar a espana la semana que viene'], e: 'Voy a viajar a España la semana que viene.' },
      { q: 'I do not like coffee at all.', a: ['no me gusta nada el café', 'no me gusta el café nada', 'no me gusta nada el cafe'], e: 'No me gusta nada el café.' },
      { q: 'Have you ever been to Seville?', a: ['¿has estado alguna vez en sevilla?', 'has estado alguna vez en sevilla', '¿has estado en sevilla alguna vez?'], e: '¿Has estado alguna vez en Sevilla?' },
      { q: 'It is cold and it is raining.', a: ['hace frío y llueve', 'hace frio y llueve'], e: 'Hace frío y llueve.' },
      { q: 'The bank is next to the pharmacy.', a: ['el banco está al lado de la farmacia', 'el banco esta al lado de la farmacia'], e: 'El banco está al lado de la farmacia.' }
    ]
  }
];
