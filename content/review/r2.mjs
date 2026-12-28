/* Review 2: units 1 and 2. Weighted to unit 2, with unit 1 kept alive. */
export default {
  slug: 'r2',
  title: 'Review 2: gender, ser, estar and description',
  es: 'Repaso 2',
  mins: 22,
  can: [
    'Give any noun the right article, singular and plural, including the awkward ones',
    'Choose between ser, estar and hay without stopping to think',
    'Describe a person or a thing so that the adjective agrees',
    'Still handle greetings, introductions and numbers from unit 1'
  ],
  video: { id: 'BFmmvdANZl0', title: 'Ser or estar? [Speaking Spanish]', channel: 'Butterfly Spanish', len: '10 min' },
  sections: [
    {
      h: 'Units 1 and 2, on one page',
      p: ['Nothing new here. This is the two units again, arranged the way the decisions actually arrive in a sentence: which article, which verb for "to be", which adjective form.'],
      table: {
        head: ['The decision', 'What settles it'],
        rows: [
          ['el / la / los / las', 'The noun\'s own gender, which you learn with the noun. -o is usually masculine, -a usually feminine, and the exceptions are the ones worth memorising: el día, el mapa, el problema, el idioma, la mano'],
          ['un / una / unos / unas', 'Same gender, and the number of things: una silla, unas sillas'],
          ['Plural', 'Vowel: add -s. Consonant: add -es. Ends in -z: -ces. No accent on the plural of a word ending in -n or -s: el examen, los exámenes'],
          ['ser', 'Identity, origin, nationality, job, relationship, what something is made of, defining character'],
          ['estar', 'Location of a known thing, and temporary states: cansado, contento, abierto, cerrado'],
          ['hay', 'Something exists or is there at all, and it never takes el or la'],
          ['Adjective', 'Agrees in gender and number, and normally follows the noun']
        ]
      }
    },
    {
      h: 'One street, three verbs',
      p: ['The same three verbs in one small scene, because that is how they turn up: something exists, someone is somewhere, and something is a certain way.'],
      examples: [
        ['¿Hay una farmacia cerca?', 'Is there a pharmacy near here?'],
        ['Sí, hay una en la plaza.', 'Yes, there is one on the square.'],
        ['¿Dónde está?', 'Where is it?'],
        ['Está al lado del banco, enfrente de la iglesia.', 'It is next to the bank, opposite the church.'],
        ['¿Es grande?', 'Is it big?'],
        ['No, es pequeña, pero es muy buena.', 'No, it is small, but it is very good.'],
        ['Mi hermano está enfermo y la farmacia está cerrada.', 'My brother is ill and the pharmacy is closed.']
      ]
    },
    {
      h: 'The three that still go wrong',
      p: ['These survive longer than anything else in unit 2, usually because English uses one word where Spanish uses three.'],
      table: {
        head: ['Wrong', 'Right', 'Why'],
        rows: [
          ['Hay el banco', 'Hay un banco / El banco está', 'Hay never takes a definite article'],
          ['Soy cansado', 'Estoy cansado', 'A state, not a trait'],
          ['La problema', 'El problema', 'A Greek -ma word, masculine despite the -a'],
          ['Es muy mucho caro', 'Es muy caro', 'Muy with adjectives, mucho with nouns']
        ]
      },
      note: { kind: 'warn', title: 'Learn the noun with its article', body: 'Do not learn <em>mesa</em>, learn <em>la mesa</em>. Do not learn <em>problema</em>, learn <em>el problema</em>. The gender comes free that way, and you stop guessing in the middle of a sentence.' }
    }
  ],
  vocab: [],
  ex: [
    { q: 'Which is correct?', opts: ['la problema', 'el problema', 'los problema', 'la problemas'], a: 1, e: 'Problema is masculine: el problema, los problemas.' },
    { q: 'Complete: Yo ___ de Egipto, pero ahora ___ en Madrid.', opts: ['soy / estoy', 'estoy / soy', 'soy / soy', 'estoy / estoy'], a: 0, e: 'Origin takes ser, location takes estar.' },
    { q: 'Complete: ___ dos farmacias en la calle.', opts: ['Están', 'Hay', 'Son', 'Es'], a: 1, e: 'Existence takes hay, singular or plural.' },
    { q: 'Type the plural of <em>la ciudad</em>:', a: ['las ciudades'] },
    { q: 'Choose the correct form: una casa ___', opts: ['blanco', 'blanca', 'blancos', 'blancas'], a: 1 },
    { q: 'Which is wrong?', opts: ['Hay un hotel.', 'Hay el hotel.', 'El hotel está cerca.', 'Hay muchos hoteles.'], a: 1 },
    { q: 'Complete: Ellos ___ estudiantes.', opts: ['son', 'es', 'está', 'están'], a: 0 },
    { q: 'Type: <em>I am tired</em>:', a: ['estoy cansado', 'estoy cansada'] },
    { q: 'Which noun is feminine?', opts: ['el mapa', 'el día', 'la mano', 'el idioma'], a: 2 },
    { q: 'Complete: El baño está ___ de la cocina. (next to)', opts: ['al lado', 'encima', 'detrás', 'entre'], a: 0 },
    { q: 'Type: <em>We are from Spain</em>:', a: ['somos de españa', 'somos de espana'] },
    { q: 'Which adjective does not change for gender?', opts: ['alto', 'grande', 'nuevo', 'rojo'], a: 1 },
    { q: 'Complete: Es ___ caro. (very)', opts: ['mucho', 'muy', 'mucha', 'muchos'], a: 1 },
    { q: 'Type the plural of <em>el lápiz</em>:', a: ['los lápices', 'los lapices'] },
    { q: '<em>¿Dónde está la estación?</em> asks:', opts: ['whether the station exists', 'where the station is', 'what the station is like', 'when the station opens'], a: 1 },
    { q: 'Which sentence is correct?', opts: ['Soy cansado hoy.', 'Estoy de México.', 'Soy de México y estoy cansado.', 'Soy en casa.'], a: 2 },
    { q: 'Type the article for <em>___ agua está fría</em>:', a: ['el'], e: 'Agua is feminine but starts with a stressed a, so it takes el.' },
    { q: 'Complete: ___ una tienda cerca. (there is)', opts: ['Hay', 'Está', 'Es', 'Son'], a: 0 },
    { q: 'Which means <em>some women</em>?', opts: ['unas mujeres', 'unos mujeres', 'las mujer', 'una mujeres'], a: 0 },
    { q: 'Type: <em>My brother is tall and hard-working</em>:', a: ['mi hermano es alto y trabajador'] }
  ],
  speak: 'Describe three people you know out loud, two sentences each: who they are and where they are from with ser, how they are and where they are with estar, and one adjective that agrees. Then describe your street: what there is, where it is, and what it is like. Use hay, está and es in that order.'
};
