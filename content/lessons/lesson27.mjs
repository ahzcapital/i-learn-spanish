export const lesson27 = {
  slug: '27',
  title: 'Object pronouns: lo, la, le',
  es: 'Los pronombres de objeto',
  mins: 27,
  can: [
    'Replace a thing already mentioned with lo, la, los or las',
    'Say who receives something with me, te, le, nos, os, les',
    'Put the pronoun in the right place: before the verb, or attached to an infinitive',
    'Use both together, and know when le turns into se'
  ],
  video: { id: 'hVXSusr9nTg', title: 'Learn Spanish! How to use direct objects (lo, la, los, las)', channel: 'Señor Jordan', len: '7 min' },
  video2: { id: 'x8Ucv793wNU', title: 'Indirect Object Pronouns in Spanish', channel: 'The Language Tutor - Spanish', len: '9 min' },
  sections: [
    {
      h: 'Stop repeating the noun',
      p: [
        'Once a thing has been named, Spanish does not name it again. English does the same with "it", but Spanish changes the little word to match the gender and number of the thing it replaces, and puts it in front of the verb.',
        'This is the piece that makes a beginner sound like a beginner: <em>¿Tienes el libro? Sí, tengo el libro</em> is understandable and wrong. Nobody says it twice.'
      ],
      examples: [
        ['¿Tienes el libro? — Sí, lo tengo.', 'Do you have the book? — Yes, I have it.'],
        ['¿Compras el pan? — Sí, lo compro.', 'Are you buying the bread? — Yes, I am buying it.'],
        ['¿Ves la llave? — No, no la veo.', 'Do you see the key? — No, I do not see it.'],
        ['¿Dónde están las llaves? — Las tengo yo.', 'Where are the keys? — I have them.']
      ]
    },
    {
      h: 'The direct object pronouns',
      p: ['The pronoun takes the gender and number of the thing it replaces, not of the person speaking.'],
      table: {
        head: ['Pronoun', 'Replaces', 'Example'],
        rows: [
          ['me', 'me', '¿Me ves? — Do you see me?'],
          ['te', 'you (informal)', 'Te veo mañana. — I will see you tomorrow.'],
          ['lo', 'him, it (masculine)', 'El libro: lo tengo.'],
          ['la', 'her, it (feminine)', 'La llave: la tengo.'],
          ['nos', 'us', 'Nos invitan a cenar. — They are inviting us to dinner.'],
          ['os', 'you all (Spain)', 'Os veo luego. — See you later.'],
          ['los', 'them (masculine)', 'Los libros: los tengo.'],
          ['las', 'them (feminine)', 'Las llaves: las tengo.']
        ]
      },
      note: { kind: 'warn', title: 'lo is not "it"', body: 'English has one word, "it". Spanish has two: <strong>lo</strong> for a masculine noun and <strong>la</strong> for a feminine one. If you do not know the gender of the noun, you cannot choose the pronoun, which is why lesson 05 comes before this one.' }
    },
    {
      h: 'Where the pronoun goes',
      table: {
        head: ['Structure', 'Position', 'Example'],
        rows: [
          ['one conjugated verb', 'before the verb', 'Lo tengo.'],
          ['verb + infinitive', 'before the first verb, or attached to the infinitive', 'Lo quiero comprar. / Quiero comprarlo.'],
          ['perfect tense', 'before haber', 'Lo he comprado.'],
          ['affirmative command', 'attached to the command', 'Cómpralo.'],
          ['negative command', 'before the verb', 'No lo compres.'],
          ['with se (reflexive)', 'before the whole thing', 'Me lo pongo.']
        ]
      },
      examples: [
        ['No lo entiendo.', 'I do not understand it.'],
        ['¿Puedes repetirlo?', 'Can you repeat it?'],
        ['Ya lo he hecho.', 'I have already done it.'],
        ['No las he visto.', 'I have not seen them.']
      ]
    },
    {
      h: 'The indirect object: to whom, for whom',
      p: ['The indirect object says who receives the thing or benefits from the action. It uses a different set of pronouns, and <strong>le</strong> covers him, her and usted.'],
      table: {
        head: ['Pronoun', 'Meaning', 'Example'],
        rows: [
          ['me', 'to me', 'Me das el libro.'],
          ['te', 'to you', 'Te digo la verdad.'],
          ['le', 'to him, to her, to you (formal)', 'Le doy el libro a Ana.'],
          ['nos', 'to us', 'Nos traen la cuenta.'],
          ['os', 'to you all (Spain)', 'Os mando un mensaje.'],
          ['les', 'to them, to you all', 'Les escribo a mis padres.']
        ]
      },
      note: { kind: 'tip', title: 'le is clarified with a', body: 'Because <em>le</em> is ambiguous, Spanish often adds the person: <em>le doy el libro <strong>a Ana</strong></em>. The pronoun stays even when the name is there. It is not one or the other.' }
    },
    {
      h: 'Both together: me lo, te la, se lo',
      p: ['When a sentence has both, the indirect comes first. And when <em>le</em> or <em>les</em> would sit in front of <em>lo, la, los, las</em>, it changes to <strong>se</strong>. That is a sound rule, not a meaning rule.'],
      table: {
        head: ['Sentence', 'English'],
        rows: [
          ['Me lo das.', 'You give it to me.'],
          ['Te la compro.', 'I will buy it for you.'],
          ['Nos los traen.', 'They bring them to us.'],
          ['Se lo doy a Ana.', 'I give it to Ana. (not le lo)'],
          ['Se las mando mañana.', 'I will send them to them tomorrow.']
        ]
      },
      note: { kind: 'warn', title: 'le lo does not exist', body: '<em>Le lo doy</em> is impossible in Spanish. The sequence is always <strong>se lo</strong>, <strong>se la</strong>, <strong>se los</strong>, <strong>se las</strong>. It is the one place where <em>se</em> does not mean "himself".' }
    },
    {
      h: 'The verbs that take an indirect object',
      table: {
        head: ['Verb', 'Meaning', 'Example'],
        rows: [
          ['dar', 'to give', 'Le doy las llaves.'],
          ['decir', 'to say, to tell', 'Te digo una cosa.'],
          ['mandar / enviar', 'to send', 'Nos mandan un correo.'],
          ['prestar', 'to lend', '¿Me prestas el bolígrafo?'],
          ['regalar', 'to give as a gift', 'Le regalo un libro.'],
          ['traer', 'to bring', 'Tráeme el menú.'],
          ['comprar', 'to buy (for someone)', 'Te compro un café.'],
          ['escribir', 'to write (to someone)', 'Les escribo una carta.']
        ]
      }
    },
    {
      h: 'In a shop, with a gift',
      dialogue: [
        { who: 'Dependienta', es: '¿Busca algo?', en: 'Are you looking for something?' },
        { who: 'Tú', es: 'Sí, busco una camiseta para mi hermano. ¿La tiene en azul?', en: 'Yes, I am looking for a T-shirt for my brother. Do you have it in blue?' },
        { who: 'Dependienta', es: 'Sí, aquí está. ¿Se la lleva?', en: 'Yes, here it is. Are you taking it?' },
        { who: 'Tú', es: 'Sí, me la llevo. ¿Me la puede envolver para regalo?', en: 'Yes, I will take it. Can you wrap it for me as a gift?' },
        { who: 'Dependienta', es: 'Claro. Se la envuelvo en un momento.', en: 'Of course. I will wrap it for you in a moment.' },
        { who: 'Tú', es: 'Gracias. ¿Y el precio? ¿Me lo dice?', en: 'Thanks. And the price? Can you tell me?' }
      ]
    }
  ],
  key: [
    'Direct object pronouns: me, te, lo, la, nos, os, los, las. They match the gender and number of the thing replaced.',
    'Indirect object pronouns: me, te, le, nos, os, les. le covers him, her and usted.',
    'Before the conjugated verb; attached to an infinitive or an affirmative command; before haber in the perfect.',
    'Indirect comes first: me lo, te la, nos los.',
    'le and les become se before lo, la, los, las: se lo doy.',
    'Verbs of giving, saying, sending, lending and buying take an indirect object.'
  ],
  vocab: [
    { es: 'lo, la', en: 'it, him, her (direct object)', say: 'loh, lah' },
    { es: 'los, las', en: 'them (direct object)', say: 'lohs, lahs' },
    { es: 'me', en: 'me, to me', say: 'meh' },
    { es: 'te', en: 'you, to you', say: 'teh' },
    { es: 'le', en: 'to him, to her, to you (formal)', say: 'leh' },
    { es: 'nos', en: 'us, to us', say: 'nohs' },
    { es: 'les', en: 'to them, to you all', say: 'lehs' },
    { es: 'se lo', en: 'it to him / her / them', say: 'seh loh' },
    { es: 'dar', en: 'to give', say: 'dar' },
    { es: 'decir', en: 'to say, to tell', say: 'deh-SEER' },
    { es: 'mandar', en: 'to send', say: 'mahn-DAR' },
    { es: 'prestar', en: 'to lend', say: 'pres-TAR' },
    { es: 'regalar', en: 'to give as a gift', say: 'reh-gah-LAR' },
    { es: 'traer', en: 'to bring', say: 'trah-EHR' },
    { es: 'envolver', en: 'to wrap', say: 'en-bol-BEHR' },
    { es: 'el regalo', en: 'the gift', say: 'el reh-GAH-loh' },
    { es: 'el bolígrafo', en: 'the pen', say: 'el boh-LEE-grah-foh' },
    { es: 'la carta', en: 'the letter', say: 'lah KAR-tah' },
    { es: 'las llaves', en: 'the keys', say: 'lahs YAH-vehs' },
    { es: 'el mensaje', en: 'the message', say: 'el men-SAH-heh' },
    { es: 'la verdad', en: 'the truth', say: 'lah behr-DAHD' },
    { es: 'repetir', en: 'to repeat', say: 'reh-peh-TEER' },
    { es: 'entender', en: 'to understand', say: 'en-ten-DEHR' }
  ],
  ex: [
    { q: 'Complete: ¿Tienes el libro? — Sí, ___ tengo.', opts: ['lo', 'la', 'los', 'le'], a: 0, e: 'El libro is masculine singular: lo tengo.' },
    { q: 'Complete: ¿Ves las llaves? — No, no ___ veo.', opts: ['lo', 'la', 'las', 'les'], a: 2, e: 'Las llaves is feminine plural: las veo.' },
    { q: 'Where does the pronoun go with an infinitive?', opts: ['only before the first verb', 'only attached to the infinitive', 'either, both are correct', 'after the infinitive, separated'], a: 2, e: 'Lo quiero comprar and quiero comprarlo are both correct.' },
    { q: 'Complete: ___ doy el libro a Ana. (to her)', opts: ['Le', 'La', 'Lo', 'Les'], a: 0, e: 'Indirect object for her: le doy.' },
    { q: 'Which is correct?', opts: ['Le lo doy.', 'Se lo doy.', 'Lo le doy.', 'Le lo doy a él.'], a: 1, e: 'le becomes se before lo: se lo doy.' },
    { q: 'Type: <em>I do not understand it</em> (el problema):', a: ['no lo entiendo'], e: 'No lo entiendo.' },
    { q: 'Complete: ¿Me ___ el bolígrafo? (can you lend me)', opts: ['prestas', 'presta', 'presto', 'prestan'], a: 0, e: 'Tú prestas: ¿me prestas el bolígrafo?' },
    { q: '<strong>Te la compro</strong> means:', opts: ['I buy it from you', 'I buy it for you', 'you buy it for me', 'I buy you'], a: 1, e: 'Te is the indirect object: for you.' },
    { q: 'Type: <em>I have already done it</em>:', a: ['ya lo he hecho'], e: 'Ya lo he hecho: the pronoun goes before haber.' },
    { q: 'Which sentence is wrong?', opts: ['No lo compres.', 'Cómpralo.', 'No cómpralo.', 'No lo he comprado.'], a: 2, e: 'With a negative command the pronoun goes before the verb: no lo compres.' }
  ],
  speak: 'Answer out loud, using a pronoun every time: ¿Tienes el móvil? ¿Ves las llaves? ¿Entiendes la pregunta? ¿Me prestas un bolígrafo? ¿Me lo puedes explicar otra vez?'
};
