import { lesson28 } from './lesson28.mjs';

export default {
  n: 5,
  name: 'Everyday life',
  es: 'La vida diaria',
  color: 'plum',
  tint: 'rgba(116,66,92,.13)',
  blurb: 'Family, your day, food, shops and the weather. The five situations where A1 Spanish stops being an exercise and starts being useful.',
  lessons: [
    /* ---------------------------------------------------------------- 18 */
    {
      slug: '18',
      title: 'Family and possessives',
      es: 'La familia y los posesivos',
      mins: 25,
      can: [
        'Name the members of a family, including in-laws and step-family',
        'Use mi, tu, su, nuestro and vuestro correctly',
        'Get the number right: mi hermano, mis hermanos',
        'Say whose something is without an apostrophe'
      ],
      video: { id: '1fihLMegrNw', title: 'Family Vocabulary — Spanish For Beginners', channel: 'AIB', len: '23 min' },
      video2: { id: 'rUaX5OqTEzE', title: 'Learn Spanish — Possessive adjectives (part 1)', channel: 'Señor Jordan', len: '5 min' },
      sections: [
        {
          h: 'The family',
          table: {
            head: ['Spanish', 'English', 'Spanish', 'English'],
            rows: [
              ['la madre', 'mother', 'el padre', 'father'],
              ['los padres', 'parents', 'los hermanos', 'brothers, siblings'],
              ['el hermano', 'brother', 'la hermana', 'sister'],
              ['el hijo', 'son', 'la hija', 'daughter'],
              ['el abuelo', 'grandfather', 'la abuela', 'grandmother'],
              ['el nieto', 'grandson', 'la nieta', 'granddaughter'],
              ['el tío', 'uncle', 'la tía', 'aunt'],
              ['el primo', 'cousin (m)', 'la prima', 'cousin (f)'],
              ['el sobrino', 'nephew', 'la sobrina', 'niece'],
              ['el marido', 'husband', 'la mujer', 'wife'],
              ['el suegro', 'father-in-law', 'la suegra', 'mother-in-law'],
              ['el cuñado', 'brother-in-law', 'la cuñada', 'sister-in-law'],
              ['el padrastro', 'stepfather', 'la madrastra', 'stepmother'],
              ['el novio', 'boyfriend, groom', 'la novia', 'girlfriend, bride']
            ]
          },
          note: { kind: 'tip', title: 'Plural means the pair', body: '<em>Los hermanos</em> can mean "the brothers" or "the siblings". <em>Los padres</em> almost always means "the parents", not "the fathers". Context settles it.' }
        },
        {
          h: 'The possessive adjectives',
          p: ['These go before the noun and agree in <strong>number</strong> with the thing owned, not with the owner. That is the one rule to hold on to.'],
          table: {
            head: ['Owner', 'Singular thing', 'Plural thing'],
            rows: [
              ['yo', 'mi hermano', 'mis hermanos'],
              ['tú', 'tu hermano', 'tus hermanos'],
              ['él / ella / usted', 'su hermano', 'sus hermanos'],
              ['nosotros', 'nuestro hermano / nuestra hermana', 'nuestros hermanos'],
              ['vosotros', 'vuestro hermano / vuestra hermana', 'vuestros hermanos'],
              ['ellos / ustedes', 'su hermano', 'sus hermanos']
            ]
          },
          examples: [
            ['Mi hermana se llama Ana.', 'My sister is called Ana.'],
            ['Mis padres viven en El Cairo.', 'My parents live in Cairo.'],
            ['Nuestra casa es pequeña.', 'Our house is small.'],
            ['¿Cómo se llaman tus primos?', 'What are your cousins called?']
          ],
          note: { kind: 'warn', title: 'Nuestro agrees with the thing, not the owner', body: 'A woman still says <em>nuestro coche</em> for "our car", because <em>coche</em> is masculine. <em>Nuestra casa</em>, because <em>casa</em> is feminine. Mi, tu and su never change for gender: <em>mi hermano</em>, <em>mi hermana</em>.' }
        },
        {
          h: 'su means his, her, your, their',
          p: ['<em>Su</em> is overloaded, so Spanish adds <strong>de + person</strong> when it matters. This is also how you say "someone\'s" without an apostrophe, because Spanish has no apostrophe-s.'],
          examples: [
            ['su casa', 'his house / her house / your house / their house'],
            ['la casa de él', 'his house (clarified)'],
            ['la casa de María', 'María\'s house'],
            ['el coche de mi padre', 'my father\'s car'],
            ['los hijos de mis vecinos', 'my neighbours\' children']
          ]
        },
        {
          h: 'Describing your family',
          examples: [
            ['Somos cinco en casa: mis padres, mis dos hermanas y yo.', 'There are five of us at home: my parents, my two sisters and me.'],
            ['Mi hermano mayor tiene treinta años y está casado.', 'My older brother is thirty and married.'],
            ['Mi hermana pequeña estudia medicina.', 'My little sister studies medicine.'],
            ['Mis abuelos viven en Alejandría.', 'My grandparents live in Alexandria.'],
            ['Mi tía es la hermana de mi madre.', 'My aunt is my mother\'s sister.']
          ],
          note: { kind: 'tip', title: 'mayor and menor', body: '<em>Mi hermano mayor</em> is my older brother and <em>mi hermana menor</em> my younger sister. For "little", <em>pequeño</em> works too but can sound like size rather than age.' }
        },
        {
          h: 'A family conversation',
          dialogue: [
            { who: 'Ana', es: '¿Tienes hermanos?', en: 'Do you have siblings?' },
            { who: 'Luis', es: 'Sí, una hermana mayor y un hermano pequeño.', en: 'Yes, an older sister and a younger brother.' },
            { who: 'Ana', es: '¿Y tus padres viven cerca?', en: 'And do your parents live nearby?' },
            { who: 'Luis', es: 'Viven en Valencia, en la casa de mis abuelos.', en: 'They live in Valencia, in my grandparents\' house.' },
            { who: 'Ana', es: 'Qué bien. Mi familia está lejos, en Argentina.', en: 'Nice. My family is far away, in Argentina.' }
          ]
        }
      ],
      key: [
        'mi / tu / su change only for number: mi hermano, mis hermanos.',
        'nuestro and vuestro also change for gender: nuestra casa, nuestros hijos.',
        'Possessives agree with the thing owned, not with the owner.',
        'su is ambiguous; clarify with de él, de ella, de usted, de ellos.',
        'No apostrophe-s: la casa de María, not María\'s casa.'
      ],
      vocab: [
        { es: 'la familia', en: 'the family', say: 'lah fah-MEE-lyah' },
        { es: 'la madre', en: 'the mother', say: 'lah MAH-dreh' },
        { es: 'el padre', en: 'the father', say: 'el PAH-dreh' },
        { es: 'los padres', en: 'the parents', say: 'lohs PAH-drehs' },
        { es: 'el hermano, la hermana', en: 'brother, sister', say: 'ehr-MAH-noh' },
        { es: 'el hijo, la hija', en: 'son, daughter', say: 'EE-hoh' },
        { es: 'el abuelo, la abuela', en: 'grandfather, grandmother', say: 'ah-BWEH-loh' },
        { es: 'el tío, la tía', en: 'uncle, aunt', say: 'el TEE-oh' },
        { es: 'el primo, la prima', en: 'cousin', say: 'el PREE-moh' },
        { es: 'el sobrino, la sobrina', en: 'nephew, niece', say: 'soh-BREE-noh' },
        { es: 'el marido', en: 'husband', say: 'el mah-REE-doh' },
        { es: 'la mujer', en: 'wife, woman', say: 'lah moo-HEHR' },
        { es: 'el suegro, la suegra', en: 'father-in-law, mother-in-law', say: 'el SWEH-groh' },
        { es: 'el cuñado, la cuñada', en: 'brother-in-law, sister-in-law', say: 'el koo-NYAH-doh' },
        { es: 'el novio, la novia', en: 'boyfriend, girlfriend', say: 'el NOH-byoh' },
        { es: 'casado, casada', en: 'married', say: 'kah-SAH-doh' },
        { es: 'soltero, soltera', en: 'single', say: 'sol-TEH-roh' },
        { es: 'mayor', en: 'older', say: 'mah-YOR' },
        { es: 'menor', en: 'younger', say: 'meh-NOR' },
        { es: 'mi, mis', en: 'my', say: 'mee, mees' },
        { es: 'tu, tus', en: 'your', say: 'too, toos' },
        { es: 'su, sus', en: 'his, her, your (formal), their', say: 'soo, soos' },
        { es: 'nuestro, nuestra', en: 'our', say: 'NWEHS-troh' },
        { es: 'el vecino, la vecina', en: 'neighbour', say: 'beh-SEE-noh' }
      ],
      ex: [
        { q: 'Complete: ___ padres viven en El Cairo. (my)', opts: ['Mi', 'Mis', 'Mío', 'Mia'], a: 1, e: 'Padres is plural: mis padres.' },
        { q: 'Complete: ___ casa es grande. (our)', opts: ['Nuestro', 'Nuestra', 'Nuestros', 'Nuestras'], a: 1, e: 'Casa is feminine: nuestra casa.' },
        { q: 'How do you say <em>María\'s house</em>?', opts: ['María\'s casa', 'la casa de María', 'la casa María', 'casa de la María'], a: 1, e: 'Spanish has no apostrophe-s: la casa de María.' },
        { q: '<strong>Su hermano</strong> could mean:', opts: ['my brother', 'his, her, your or their brother', 'our brother', 'your (informal) brother'], a: 1, e: 'Su covers él, ella, usted and ellos.' },
        { q: 'Type: <em>My sister is called Ana</em>:', a: ['mi hermana se llama ana'], e: 'Mi hermana se llama Ana.' },
        { q: 'Which is correct for a woman saying <em>our car</em>?', opts: ['nuestra coche', 'nuestro coche', 'nuestros coche', 'nuestras coche'], a: 1, e: 'Coche is masculine, so nuestro, whoever is speaking.' },
        { q: '<strong>Mi hermano mayor</strong> means:', opts: ['my older brother', 'my big brother (size)', 'my younger brother', 'my eldest uncle'], a: 0, e: 'Mayor with a sibling means older.' }
      ],
      speak: 'Describe your family in eight sentences: how many, who they are, where they live, what one of them does, and one thing about each of three people.'
    },

    /* ---------------------------------------------------------------- 19 */
    {
      slug: '19',
      title: 'Your day: reflexive verbs',
      es: 'La rutina diaria',
      mins: 26,
      can: [
        'Use reflexive verbs for things you do to yourself',
        'Describe a whole day with times and sequence words',
        'Put the reflexive pronoun in the right place',
        'Talk about someone else\'s routine in the third person'
      ],
      video: { id: 'Z50X8ZS7GXE', title: 'Talk About Your Daily Routine in Spanish — reflexive verbs and pronouns', channel: 'Why Not Spanish?', len: '6 min' },
      sections: [
        {
          h: 'What "reflexive" means',
          p: ['A reflexive verb describes something you do to yourself. <em>Lavo el coche</em> = I wash the car. <em>Me lavo</em> = I wash myself. The little word <strong>me</strong> is the difference, and it changes with the person.'],
          table: {
            head: ['Person', 'levantarse (to get up)', 'Meaning'],
            rows: [
              ['yo', 'me levanto', 'I get up'],
              ['tú', 'te levantas', 'you get up'],
              ['él / ella / usted', 'se levanta', 'he / she gets up'],
              ['nosotros', 'nos levantamos', 'we get up'],
              ['vosotros', 'os levantáis', 'you all get up'],
              ['ellos / ustedes', 'se levantan', 'they get up']
            ]
          }
        },
        {
          h: 'The verbs of a normal day',
          table: {
            head: ['Verb', 'Meaning', 'Example'],
            rows: [
              ['despertarse', 'to wake up', 'Me despierto a las siete.'],
              ['levantarse', 'to get up', 'Me levanto a las siete y cuarto.'],
              ['ducharse', 'to shower', 'Me ducho por la mañana.'],
              ['vestirse', 'to get dressed', 'Me visto rápido.'],
              ['afeitarse', 'to shave', 'Se afeita cada día.'],
              ['lavarse los dientes', 'to brush your teeth', 'Me lavo los dientes.'],
              ['peinarse', 'to comb your hair', 'Se peina delante del espejo.'],
              ['sentarse', 'to sit down', 'Nos sentamos aquí.'],
              ['acostarse', 'to go to bed', 'Me acuesto a las once.'],
              ['dormirse', 'to fall asleep', 'Se duerme en el sofá.']
            ]
          },
          note: { kind: 'warn', title: 'The pronoun goes before the conjugated verb', body: '<em>Me levanto</em>, never <em>levanto me</em>. With an infinitive you have a choice: <em>me voy a duchar</em> or <em>voy a ducharme</em>. Both are correct.' }
        },
        {
          h: 'A day, hour by hour',
          examples: [
            ['Me despierto a las seis y media.', 'I wake up at half past six.'],
            ['Me ducho, me visto y desayuno.', 'I shower, get dressed and have breakfast.'],
            ['Salgo de casa a las ocho y llego al trabajo a las nueve.', 'I leave home at eight and get to work at nine.'],
            ['Como a las dos y vuelvo a casa a las seis.', 'I eat at two and get back home at six.'],
            ['Ceno a las nueve, veo la televisión y me acuesto a las once.', 'I have dinner at nine, watch TV and go to bed at eleven.']
          ]
        },
        {
          h: 'Sequence words',
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['primero', 'first'],
              ['después', 'then, afterwards'],
              ['luego', 'then'],
              ['antes de + infinitive', 'before doing something'],
              ['después de + infinitive', 'after doing something'],
              ['por la mañana / tarde / noche', 'in the morning / afternoon / evening'],
              ['por la noche', 'at night'],
              ['todos los días', 'every day']
            ]
          },
          examples: [
            ['Antes de salir, desayuno.', 'Before leaving, I have breakfast.'],
            ['Después de cenar, leo un poco.', 'After dinner, I read a little.'],
            ['Primero me ducho, luego desayuno.', 'First I shower, then I have breakfast.']
          ]
        },
        {
          h: 'Someone else\'s day',
          p: ['The same verbs work for other people: change the pronoun and the ending together. This is where third-person practice pays off.'],
          examples: [
            ['Mi hermana se levanta a las cinco porque trabaja lejos.', 'My sister gets up at five because she works far away.'],
            ['Se acuesta muy temprano y no ve la televisión.', 'She goes to bed very early and does not watch TV.'],
            ['Nosotros nos levantamos tarde los domingos.', 'We get up late on Sundays.']
          ]
        },
        {
          h: 'Two routines',
          dialogue: [
            { who: 'Ana', es: '¿A qué hora te levantas?', en: 'What time do you get up?' },
            { who: 'Luis', es: 'Me levanto a las siete, pero los sábados duermo hasta las diez.', en: 'I get up at seven, but on Saturdays I sleep until ten.' },
            { who: 'Ana', es: '¿Desayunas en casa?', en: 'Do you have breakfast at home?' },
            { who: 'Luis', es: 'Sí, desayuno y después me ducho. ¿Y tú?', en: 'Yes, I have breakfast and then I shower. And you?' },
            { who: 'Ana', es: 'Yo me ducho antes de desayunar y salgo a las ocho.', en: 'I shower before breakfast and leave at eight.' }
          ]
        }
      ],
      key: [
        'Reflexive verbs take me, te, se, nos, os, se before the conjugated verb.',
        'The pronoun and the verb ending change together: me levanto, te levantas, se levanta.',
        'The pronoun goes before the verb, or attaches to an infinitive: voy a ducharme.',
        'Sequence: primero, después, luego, antes de + infinitive, después de + infinitive.',
        'Body parts take the article, not the possessive: me lavo las manos.'
      ],
      vocab: [
        { es: 'despertarse', en: 'to wake up', say: 'des-per-TAR-seh' },
        { es: 'levantarse', en: 'to get up', say: 'leh-bahn-TAR-seh' },
        { es: 'ducharse', en: 'to shower', say: 'doo-CHAR-seh' },
        { es: 'vestirse', en: 'to get dressed', say: 'bes-TEER-seh' },
        { es: 'afeitarse', en: 'to shave', say: 'ah-fay-TAR-seh' },
        { es: 'lavarse los dientes', en: 'to brush your teeth', say: 'lah-BAR-seh lohs DYEN-tehs' },
        { es: 'peinarse', en: 'to comb your hair', say: 'pay-NAR-seh' },
        { es: 'sentarse', en: 'to sit down', say: 'sen-TAR-seh' },
        { es: 'acostarse', en: 'to go to bed', say: 'ah-kos-TAR-seh' },
        { es: 'dormirse', en: 'to fall asleep', say: 'dor-MEER-seh' },
        { es: 'desayunar', en: 'to have breakfast', say: 'deh-sah-yoo-NAR' },
        { es: 'salir de casa', en: 'to leave home', say: 'sah-LEER deh KAH-sah' },
        { es: 'volver', en: 'to return, to come back', say: 'bol-BEHR' },
        { es: 'el espejo', en: 'the mirror', say: 'el es-PEH-hoh' },
        { es: 'la ducha', en: 'the shower', say: 'lah DOO-chah' },
        { es: 'el sofá', en: 'the sofa', say: 'el soh-FAH' },
        { es: 'la televisión', en: 'the television', say: 'lah teh-leh-bee-SYOHN' },
        { es: 'primero', en: 'first', say: 'pree-MEH-roh' },
        { es: 'después', en: 'afterwards, then', say: 'des-PWEHS' },
        { es: 'luego', en: 'then', say: 'LWEH-goh' },
        { es: 'antes de', en: 'before (+ infinitive)', say: 'AHN-tehs deh' },
        { es: 'después de', en: 'after (+ infinitive)', say: 'des-PWEHS deh' },
        { es: 'temprano', en: 'early', say: 'tem-PRAH-noh' },
        { es: 'hasta', en: 'until', say: 'AHS-tah' },
        { es: 'rápido', en: 'quickly, fast', say: 'RRAH-pee-doh' }
      ],
      ex: [
        { q: 'Complete: Yo ___ a las siete. (levantarse)', opts: ['me levanto', 'se levanta', 'te levantas', 'me levanta'], a: 0, e: 'Yo takes me + the yo ending: me levanto.' },
        { q: 'Complete: Ella ___ a las once. (acostarse)', opts: ['se acuesta', 'me acuesto', 'se acostar', 'acuesta se'], a: 0, e: 'Third person: se acuesta.' },
        { q: 'Which is correct?', opts: ['Voy a me duchar.', 'Voy a ducharme.', 'Me voy a ducho.', 'Voy me a duchar.'], a: 1, e: 'The pronoun attaches to the infinitive, or goes before voy: me voy a duchar.' },
        { q: 'How do you say <em>I brush my teeth</em>?', opts: ['Me lavo mis dientes.', 'Me lavo los dientes.', 'Lavo me los dientes.', 'Me lavo dientes.'], a: 1, e: 'Body parts take the article, not the possessive.' },
        { q: 'Type: <em>I wake up at six</em>:', a: ['me despierto a las seis'], e: 'Me despierto a las seis.' },
        { q: '<strong>Antes de salir</strong> means:', opts: ['before leaving', 'after leaving', 'while leaving', 'without leaving'], a: 0, e: 'Antes de + infinitive = before doing something.' },
        { q: 'Complete: Nosotros ___ tarde los domingos. (get up)', opts: ['nos levantamos', 'se levantan', 'me levanto', 'nos levantan'], a: 0, e: 'Nosotros takes nos + -amos.' }
      ],
      speak: 'Narrate your whole day out loud in ten sentences with times, using at least six reflexive verbs and three sequence words.'
    },

    /* ---------------------------------------------------------------- 20 */
    {
      slug: '20',
      title: 'Food, drink and ordering',
      es: 'La comida y el restaurante',
      mins: 26,
      can: [
        'Name the food and drink you will actually order',
        'Order in a bar or restaurant politely, and ask what something is',
        'Ask for the bill and pay',
        'Understand a menu: primero, segundo, postre, la cuenta'
      ],
      video: { id: 'Ext7J9LVB2I', title: 'Order food in Spanish: 74 restaurant phrases', channel: 'Speak Spanish Faster', len: '8 min' },
      sections: [
        {
          h: 'The three meals',
          table: {
            head: ['Spanish', 'English', 'When'],
            rows: [
              ['el desayuno', 'breakfast', 'early morning'],
              ['la comida', 'lunch (the main meal in Spain)', 'around 2 pm'],
              ['la merienda', 'afternoon snack', 'around 6 pm'],
              ['la cena', 'dinner', '9–10 pm in Spain']
            ]
          },
          note: { kind: 'tip', title: 'comida means food and lunch', body: '<em>La comida</em> is both "food" and "lunch". <em>¿A qué hora es la comida?</em> asks about lunch, not about food in general.' }
        },
        {
          h: 'What is on the table',
          table: {
            head: ['Spanish', 'English', 'Spanish', 'English'],
            rows: [
              ['el pan', 'bread', 'el agua', 'water'],
              ['el queso', 'cheese', 'el vino', 'wine'],
              ['la carne', 'meat', 'la cerveza', 'beer'],
              ['el pollo', 'chicken', 'el café', 'coffee'],
              ['el pescado', 'fish', 'el té', 'tea'],
              ['el arroz', 'rice', 'el zumo / el jugo', 'juice'],
              ['las verduras', 'vegetables', 'la leche', 'milk'],
              ['la ensalada', 'salad', 'la cuenta', 'the bill'],
              ['la sopa', 'soup', 'el postre', 'dessert'],
              ['el huevo', 'egg', 'la carta', 'the menu']
            ]
          }
        },
        {
          h: 'Ordering politely',
          p: ['<strong>Quiero</strong> is fine and direct. <strong>Quisiera</strong> is softer and sounds more polite, and it is what most learners should use in a restaurant. Adding <em>por favor</em> at the end completes it.'],
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['Quisiera un café, por favor.', 'I would like a coffee, please.'],
              ['Para mí, la sopa.', 'For me, the soup.'],
              ['¿Qué me recomienda?', 'What do you recommend?'],
              ['¿Qué lleva esto?', 'What is in this?'],
              ['¿Tienen algo sin carne?', 'Do you have anything without meat?'],
              ['Una ración de queso, por favor.', 'A portion of cheese, please.'],
              ['Sin sal, por favor.', 'No salt, please.'],
              ['La cuenta, por favor.', 'The bill, please.'],
              ['¿Me trae la cuenta?', 'Could you bring me the bill?']
            ]
          }
        },
        {
          h: 'Reading the menu',
          examples: [
            ['Primero: sopa o ensalada.', 'Starter: soup or salad.'],
            ['Segundo: pollo con arroz.', 'Main: chicken with rice.'],
            ['De postre, helado.', 'For dessert, ice cream.'],
            ['El menú del día cuesta doce euros.', 'The set menu costs twelve euros.'],
            ['¿Está incluido el pan?', 'Is the bread included?']
          ],
          note: { kind: 'warn', title: 'la carta is the menu, el menú is the set meal', body: '<em>La carta</em> is the full list of dishes. <em>El menú</em> is the fixed-price set meal, usually at lunchtime. Asking for <em>el menú</em> in a restaurant will get you the set meal, not the list.' }
        },
        {
          h: 'In a restaurant',
          dialogue: [
            { who: 'Camarero', es: 'Buenas tardes. ¿Qué desean?', en: 'Good afternoon. What would you like?' },
            { who: 'Ana', es: 'Para mí, la sopa y después el pollo, por favor.', en: 'For me, the soup and then the chicken, please.' },
            { who: 'Luis', es: 'Yo quisiera la ensalada y el pescado.', en: 'I would like the salad and the fish.' },
            { who: 'Camarero', es: '¿Para beber?', en: 'To drink?' },
            { who: 'Ana', es: 'Agua sin gas y una cerveza.', en: 'Still water and a beer.' },
            { who: 'Camarero', es: 'Muy bien. ¿Algo de postre?', en: 'Very good. Anything for dessert?' },
            { who: 'Luis', es: 'No, gracias. La cuenta, por favor.', en: 'No, thanks. The bill, please.' }
          ]
        }
      ],
      key: [
        'desayuno, comida, cena; la comida also means food.',
        'Quisiera + noun is the polite way to order; quiero also works.',
        'Para mí, … orders for yourself.',
        'la carta = the menu list; el menú = the set meal.',
        'La cuenta, por favor asks for the bill.',
        '¿Qué lleva esto? asks what a dish contains.'
      ],
      vocab: [
        { es: 'el desayuno', en: 'breakfast', say: 'el deh-sah-YOO-noh' },
        { es: 'la comida', en: 'food, lunch', say: 'lah koh-MEE-dah' },
        { es: 'la cena', en: 'dinner', say: 'lah SEH-nah' },
        { es: 'el pan', en: 'bread', say: 'el pahn' },
        { es: 'el queso', en: 'cheese', say: 'el KEH-soh' },
        { es: 'la carne', en: 'meat', say: 'lah KAR-neh' },
        { es: 'el pollo', en: 'chicken', say: 'el POH-yoh' },
        { es: 'el pescado', en: 'fish', say: 'el pes-KAH-doh' },
        { es: 'el arroz', en: 'rice', say: 'el ah-RROHS' },
        { es: 'las verduras', en: 'vegetables', say: 'lahs behr-DOO-rahs' },
        { es: 'la ensalada', en: 'salad', say: 'lah en-sah-LAH-dah' },
        { es: 'la sopa', en: 'soup', say: 'lah SOH-pah' },
        { es: 'el huevo', en: 'egg', say: 'el WEH-boh' },
        { es: 'el agua', en: 'water', say: 'el AH-gwah' },
        { es: 'el vino', en: 'wine', say: 'el BEE-noh' },
        { es: 'la cerveza', en: 'beer', say: 'lah sehr-BEH-sah' },
        { es: 'el zumo', en: 'juice (Latin America: el jugo)', say: 'el SOO-moh' },
        { es: 'la leche', en: 'milk', say: 'lah LEH-cheh' },
        { es: 'el postre', en: 'dessert', say: 'el POHS-treh' },
        { es: 'la carta', en: 'the menu (list)', say: 'lah KAR-tah' },
        { es: 'el menú', en: 'the set menu', say: 'el meh-NOO' },
        { es: 'la cuenta', en: 'the bill', say: 'lah KWEHN-tah' },
        { es: 'quisiera', en: 'I would like', say: 'kee-SYEH-rah' },
        { es: 'para mí', en: 'for me', say: 'PAH-rah mee' },
        { es: 'el camarero, la camarera', en: 'waiter, waitress', say: 'kah-mah-REH-roh' },
        { es: 'sin', en: 'without', say: 'seen' },
        { es: 'con', en: 'with', say: 'kohn' },
        { es: 'recomendar', en: 'to recommend', say: 'reh-koh-men-DAR' },
        { es: 'incluido', en: 'included', say: 'een-kloo-EE-doh' },
        { es: 'rico, rica', en: 'tasty, delicious', say: 'RREE-koh' }
      ],
      ex: [
        { q: 'How do you ask for the bill?', opts: ['La carta, por favor.', 'La cuenta, por favor.', 'El menú, por favor.', 'El postre, por favor.'], a: 1, e: 'La cuenta is the bill.' },
        { q: 'The polite way to order is:', opts: ['Dame un café.', 'Quisiera un café, por favor.', 'Café.', 'Yo café.'], a: 1, e: 'Quisiera + por favor is the polite register.' },
        { q: '<strong>Para mí, la sopa</strong> means:', opts: ['The soup is mine', 'For me, the soup', 'I do not want soup', 'The soup is for everyone'], a: 1, e: 'Ordering for yourself.' },
        { q: 'What is <strong>el postre</strong>?', opts: ['the starter', 'the dessert', 'the bill', 'the drink'], a: 1, e: 'Postre is dessert.' },
        { q: 'Type: <em>I would like water, please</em>:', a: ['quisiera agua, por favor', 'quisiera agua por favor'], e: 'Quisiera agua, por favor.' },
        { q: 'Which one is the fixed-price set meal?', opts: ['la carta', 'el menú', 'la cuenta', 'el postre'], a: 1, e: 'El menú del día is the set meal; la carta is the full list.' },
        { q: 'How do you ask what a dish contains?', opts: ['¿Qué lleva esto?', '¿Cuánto cuesta esto?', '¿Dónde está esto?', '¿Qué hora es?'], a: 0, e: '¿Qué lleva esto? = what does this have in it?' }
      ],
      speak: 'Order a full meal out loud: a starter, a main, a drink, no dessert, and the bill. Use quisiera, para mí and por favor at least once each.'
    },

    /* ---------------------------------------------------------------- 21 */
    lesson28,
    {
      slug: '21',
      title: 'Shopping, prices and clothes',
      es: 'Las compras y la ropa',
      mins: 25,
      listen: true,
      can: [
        'Ask how much something costs, singular and plural',
        'Count above a hundred and understand prices out loud',
        'Use este, ese and aquel to point at things',
        'Try something on, ask for a size and pay by card'
      ],
      video: { id: 'QYOITXdi99M', title: 'Shopping in Spanish — essential shopping phrases and vocabulary', channel: 'Spanish and Go', len: '13 min' },
      video2: { id: '63C5YqCrFKo', title: 'Clothing in Spanish: words you need to know', channel: 'The Language Tutor - Spanish', len: '9 min' },
      sections: [
        {
          h: 'Asking the price',
          table: {
            head: ['Spanish', 'English', 'When'],
            rows: [
              ['¿Cuánto cuesta?', 'How much does it cost?', 'one thing'],
              ['¿Cuánto cuestan?', 'How much do they cost?', 'several things'],
              ['¿Cuánto es?', 'How much is it?', 'at the till, total'],
              ['¿Cuánto vale?', 'How much is it worth?', 'also used for price'],
              ['Es caro / es barato.', 'It is expensive / cheap.', ''],
              ['¿Tiene algo más barato?', 'Do you have anything cheaper?', '']
            ]
          }
        },
        {
          h: 'Prices above a hundred',
          table: {
            head: ['Number', 'Spanish', 'Note'],
            rows: [
              ['100', 'cien', 'before a noun or alone'],
              ['101', 'ciento uno', 'ciento inside a bigger number'],
              ['150', 'ciento cincuenta', ''],
              ['200', 'doscientos', 'agrees: doscientas personas'],
              ['500', 'quinientos', 'irregular'],
              ['700', 'setecientos', 'irregular'],
              ['900', 'novecientos', 'irregular'],
              ['1000', 'mil', 'mil euros, not un mil']
            ]
          },
          examples: [
            ['Cuesta veinticinco euros con cincuenta.', 'It costs twenty-five euros fifty.'],
            ['Son ciento veinte euros.', 'That is one hundred and twenty euros.'],
            ['Doscientos gramos de queso.', 'Two hundred grams of cheese.']
          ],
          note: { kind: 'tip', title: 'Céntimos and euros', body: 'Prices are said as euros then cents: <em>doce con cincuenta</em> (12.50). In Spain, <em>un euro</em>; in Latin America the currency changes but the pattern does not.' }
        },
        {
          h: 'Pointing at things',
          table: {
            head: ['', 'this / these', 'that / those', 'that over there'],
            rows: [
              ['masculine singular', 'este', 'ese', 'aquel'],
              ['feminine singular', 'esta', 'esa', 'aquella'],
              ['masculine plural', 'estos', 'esos', 'aquellos'],
              ['feminine plural', 'estas', 'esas', 'aquellas']
            ]
          },
          examples: [
            ['¿Cuánto cuesta esta camisa?', 'How much is this shirt?'],
            ['Me gustan esos zapatos.', 'I like those shoes.'],
            ['Quiero aquellas gafas.', 'I want those sunglasses over there.'],
            ['Este es mi tamaño.', 'This is my size.']
          ]
        },
        {
          h: 'Clothes and trying them on',
          table: {
            head: ['Spanish', 'English', 'Spanish', 'English'],
            rows: [
              ['la camisa', 'shirt', 'los zapatos', 'shoes'],
              ['la camiseta', 'T-shirt', 'las zapatillas / los tenis', 'trainers'],
              ['el pantalón', 'trousers', 'el abrigo', 'coat'],
              ['la falda', 'skirt', 'la chaqueta', 'jacket'],
              ['el vestido', 'dress', 'el jersey / el suéter', 'jumper'],
              ['la talla', 'size (clothes)', 'el número', 'size (shoes)'],
              ['el probador', 'fitting room', 'las rebajas', 'the sales']
            ]
          },
          note: { kind: 'tip', title: 'The little words in a shop', body: 'Se la lleva and probármela carry the pronouns from lesson 14. <em>Se</em> is <em>le</em> turned into <em>se</em> before <em>la</em>, and <em>-mela</em> is <em>me</em> plus <em>la</em> attached to the infinitive: <em>probar + me + la</em>.' },
          examples: [
            ['¿Puedo probármelo?', 'Can I try it on?'],
            ['¿Tiene una talla más?', 'Do you have a bigger size?'],
            ['¿Dónde está el probador?', 'Where is the fitting room?'],
            ['Me queda bien / mal.', 'It fits me well / badly.'],
            ['Se la lleva.', 'You are taking it. (literally: you take it for yourself)'],
            ['¿Puedo pagar con tarjeta?', 'Can I pay by card?']
          ]
        },
        {
          h: 'se: the impersonal way',
          p: ['You will see <strong>se</strong> on signs, doors and menus all over Spain and Latin America. It is the way Spanish says what people do in general, or what is allowed, without naming anyone. The verb stays in the third person: singular for one thing, plural for several.'],
          table: {
            head: ['Spanish', 'English', 'Where you see it'],
            rows: [
              ['Se habla español.', 'Spanish is spoken.', 'shop windows, hotels'],
              ['Aquí se compra pan.', 'Bread is sold here.', 'bakeries'],
              ['Se puede pagar con tarjeta.', 'You can pay by card.', 'tills, restaurants'],
              ['No se puede fumar.', 'You cannot smoke.', 'bars, stations'],
              ['¿Se puede probar?', 'Can you try it on?', 'clothes shops'],
              ['Se venden billetes aquí.', 'Tickets are sold here.', 'stations'],
              ['Se ruega silencio.', 'Silence, please.', 'waiting rooms']
            ]
          },
          examples: [
            ['En esta tienda se habla inglés.', 'English is spoken in this shop.'],
            ['¿Se puede pagar con tarjeta? — Sí, se puede.', 'Can I pay by card? — Yes, you can.'],
            ['Aquí no se puede aparcar.', 'You cannot park here.'],
            ['Se venden flores en la plaza.', 'Flowers are sold in the square.']
          ],
          note: { kind: 'tip', title: 'One se, three jobs', body: 'This is the third use of <em>se</em> you have met: it is the reflexive pronoun (se levanta, lesson 19), it replaces <em>le</em> before <em>lo</em> (se lo doy, lesson 14), and here it makes a sentence impersonal. Context always tells you which one it is.' }
        },
        {
          h: 'In a shop',
          dialogue: [
            { who: 'Tú', es: 'Buenas, ¿cuánto cuesta esta camisa?', en: 'Hello, how much is this shirt?' },
            { who: 'Dependienta', es: 'Veinticinco euros.', en: 'Twenty-five euros.' },
            { who: 'Tú', es: '¿Puedo probármela?', en: 'Can I try it on?' },
            { who: 'Dependienta', es: 'Claro, el probador está al fondo.', en: 'Of course, the fitting room is at the back.' },
            { who: 'Tú', es: 'Me queda un poco grande. ¿Tiene una talla menos?', en: 'It is a bit big on me. Do you have a smaller size?' },
            { who: 'Dependienta', es: 'Sí, aquí tiene. ¿Se la lleva?', en: 'Yes, here you are. Are you taking it?' },
            { who: 'Tú', es: 'Sí. ¿Puedo pagar con tarjeta?', en: 'Yes. Can I pay by card?' }
          ]
        }
      ],
      key: [
        '¿Cuánto cuesta? for one thing, ¿cuánto cuestan? for several; ¿cuánto es? at the till.',
        'cien alone or before a noun; ciento inside a bigger number; doscientos agrees in gender.',
        'este / esta / estos / estas for this and these; ese and aquel for further away.',
        'la talla for clothes, el número for shoes.',
        '¿Puedo probármelo? and ¿puedo pagar con tarjeta?'
      ],
      vocab: [
        { es: '¿Cuánto cuesta?', en: 'how much does it cost?', say: 'KWAHN-toh KWEHS-tah' },
        { es: '¿Cuánto cuestan?', en: 'how much do they cost?', say: 'KWAHN-toh KWEHS-tahn' },
        { es: 'caro, cara', en: 'expensive', say: 'KAH-roh' },
        { es: 'barato, barata', en: 'cheap', say: 'bah-RAH-toh' },
        { es: 'cien', en: 'one hundred', say: 'syehn' },
        { es: 'doscientos', en: 'two hundred', say: 'dohs-SYEN-tohs' },
        { es: 'mil', en: 'one thousand', say: 'meel' },
        { es: 'el euro', en: 'the euro', say: 'el EH-roo-oh' },
        { es: 'este, esta', en: 'this', say: 'ES-teh, ES-tah' },
        { es: 'ese, esa', en: 'that', say: 'EH-seh, EH-sah' },
        { es: 'aquel, aquella', en: 'that over there', say: 'ah-KEHL' },
        { es: 'la camisa', en: 'the shirt', say: 'lah kah-MEE-sah' },
        { es: 'la camiseta', en: 'the T-shirt', say: 'lah kah-mee-SEH-tah' },
        { es: 'el pantalón', en: 'the trousers', say: 'el pahn-tah-LOHN' },
        { es: 'la falda', en: 'the skirt', say: 'lah FAHL-dah' },
        { es: 'el vestido', en: 'the dress', say: 'el bes-TEE-doh' },
        { es: 'los zapatos', en: 'the shoes', say: 'lohs sah-PAH-tohs' },
        { es: 'el abrigo', en: 'the coat', say: 'el ah-BREE-goh' },
        { es: 'la chaqueta', en: 'the jacket', say: 'lah chah-KEH-tah' },
        { es: 'la talla', en: 'the size (clothes)', say: 'lah TAH-yah' },
        { es: 'el número', en: 'the size (shoes)', say: 'el NOO-meh-roh' },
        { es: 'el probador', en: 'the fitting room', say: 'el proh-bah-DOR' },
        { es: 'probarse', en: 'to try on', say: 'proh-BAR-seh' },
        { es: 'quedar bien', en: 'to fit well', say: 'keh-DAR byen' },
        { es: 'pagar con tarjeta', en: 'to pay by card', say: 'pah-GAR kohn tar-HEH-tah' },
        { es: 'en efectivo', en: 'in cash', say: 'en eh-fek-TEE-boh' },
        { es: 'las rebajas', en: 'the sales', say: 'lahs reh-BAH-hahs' },
        { es: 'el dependiente, la dependienta', en: 'shop assistant', say: 'deh-pen-DYEN-teh' },
        { es: 'se habla español', en: 'Spanish is spoken', say: 'seh AH-blah es-pah-NYOL' },
        { es: 'se puede', en: 'you can, one can', say: 'seh PWEH-deh' },
        { es: 'no se puede', en: 'you cannot', say: 'noh seh PWEH-deh' },
        { es: 'se vende', en: 'for sale', say: 'seh BEHN-deh' },
        { es: 'se ruega', en: 'please (formal notice)', say: 'seh RWEH-gah' }
      ],
      ex: [
        { q: 'You want the price of one shirt. You ask:', opts: ['¿Cuánto cuestan?', '¿Cuánto cuesta?', '¿Cuántos son?', '¿Cuánto es la camisa?'], a: 1, e: 'One thing: ¿cuánto cuesta?' },
        { q: 'How do you say <em>two hundred</em>?', opts: ['dos cientos', 'doscientos', 'dosciento', 'dos mil'], a: 1, e: 'One word: doscientos.' },
        { q: '<strong>Este</strong> is used for:', opts: ['a masculine singular thing near you', 'a feminine thing', 'several things', 'something far away'], a: 0, e: 'Este libro: masculine singular, near.' },
        { q: 'How do you ask to try something on?', opts: ['¿Puedo probármelo?', '¿Puedo pagarlo?', '¿Puedo comerlo?', '¿Puedo verlo?'], a: 0, e: 'Probarse = to try on.' },
        { q: 'Type: <em>How much do the shoes cost?</em>:', a: ['¿cuánto cuestan los zapatos?', 'cuanto cuestan los zapatos'], e: 'Plural: ¿cuánto cuestan los zapatos?' },
        { q: '<strong>La talla</strong> is the size for:', opts: ['shoes', 'clothes', 'hats', 'rings'], a: 1, e: 'Clothes take la talla; shoes take el número.' },
        { q: 'How do you say <em>I would like to pay by card</em>?', opts: ['Quiero pagar con tarjeta.', 'Quiero pagar en efectivo.', 'Quiero pagar la cuenta.', 'Quiero pagar con dinero.'], a: 0, e: 'Con tarjeta = by card.' },
        { q: 'What does <strong>Se habla español</strong> mean on a shop door?', opts: ['I speak Spanish', 'Spanish is spoken here', 'Do you speak Spanish?', 'We speak Spanish to you'], a: 1, e: 'Impersonal se: Spanish is spoken here, by them, in general.' },
        { q: 'Complete: No ___ puede fumar aquí.', opts: ['se', 'le', 'lo', 'te'], a: 0, e: 'No se puede fumar: the impersonal se.' },
        { q: 'Complete: ___ venden flores en la plaza. (plural)', opts: ['Se', 'Es', 'Hay', 'Le'], a: 0, e: 'Se venden flores: plural thing, plural verb.' }
      ],
      speak: 'Shop out loud: ask the price of three items, say one is too expensive, ask for a smaller size, ask to try it on, and pay by card.'
    },

    /* ---------------------------------------------------------------- 22 */
    {
      slug: '22',
      title: 'The weather and the seasons',
      es: 'El tiempo y las estaciones',
      mins: 22,
      can: [
        'Describe the weather with hace, hay, estar and the weather verbs',
        'Say the temperature and the season',
        'Understand a short forecast',
        'Use the weather to open a conversation, the way Spanish speakers do'
      ],
      video: { id: 'F1vCxk4jCz4', title: 'Describing the Weather in Spanish', channel: 'The Language Tutor - Spanish', len: '8 min' },
      sections: [
        {
          h: 'Four ways to talk about the weather',
          p: ['Spanish does not have one verb for weather. It uses <strong>hacer</strong> for most of it, <strong>hay</strong> for what is in the sky, <strong>estar</strong> for a state, and two verbs that work on their own: <em>llover</em> and <em>nevar</em>.'],
          table: {
            head: ['Pattern', 'Examples', 'English'],
            rows: [
              ['hace + noun', 'hace frío, hace calor, hace sol, hace viento', 'it is cold, hot, sunny, windy'],
              ['hay + noun', 'hay nubes, hay niebla, hay tormenta', 'it is cloudy, foggy, stormy'],
              ['está + adjective', 'está nublado, está despejado', 'it is cloudy, clear'],
              ['verb alone', 'llueve, nieva', 'it rains, it snows']
            ]
          },
          note: { kind: 'tip', title: 'No "it" in Spanish weather', body: '<em>Llueve</em> is a complete sentence. There is no word for "it" and none is needed. <em>Está lloviendo</em> is also correct and means it is raining right now.' }
        },
        {
          h: 'The full set',
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['Hace sol.', 'It is sunny.'],
              ['Hace calor.', 'It is hot.'],
              ['Hace frío.', 'It is cold.'],
              ['Hace viento.', 'It is windy.'],
              ['Hace buen tiempo.', 'The weather is good.'],
              ['Hace mal tiempo.', 'The weather is bad.'],
              ['Llueve.', 'It is raining.'],
              ['Nieva.', 'It is snowing.'],
              ['Hay niebla.', 'It is foggy.'],
              ['Está nublado.', 'It is cloudy.'],
              ['Hay tormenta.', 'There is a storm.']
            ]
          }
        },
        {
          h: 'Temperature and seasons',
          examples: [
            ['Estamos a veinticinco grados.', 'It is twenty-five degrees.'],
            ['Hace treinta grados hoy.', 'It is thirty degrees today.'],
            ['En invierno hace frío y nieva en la montaña.', 'In winter it is cold and it snows in the mountains.'],
            ['En verano hace mucho calor en El Cairo.', 'In summer it is very hot in Cairo.'],
            ['En primavera hace buen tiempo.', 'In spring the weather is good.'],
            ['En otoño llueve bastante.', 'In autumn it rains quite a lot.']
          ],
          note: { kind: 'tip', title: 'Two ways to give the temperature', body: 'Estamos a veinticinco grados reports the reading on a thermometer, and it is the usual form in Spain. Hace veinticinco grados says how the weather feels, and it is the more common form in much of Latin America. Both are correct, and you will hear both in Spain.' },
          table: {
            head: ['Season', 'Spanish', 'Typical weather'],
            rows: [
              ['spring', 'la primavera', 'hace buen tiempo'],
              ['summer', 'el verano', 'hace mucho calor'],
              ['autumn', 'el otoño', 'hace viento, llueve'],
              ['winter', 'el invierno', 'hace frío, nieva']
            ]
          }
        },
        {
          h: 'Weather as small talk',
          p: ['In Spanish-speaking countries the weather is a normal way to open a conversation with a stranger, exactly as in English. Two or three words is the whole exchange.'],
          dialogue: [
            { who: 'Ana', es: '¡Qué frío hace hoy!', en: 'It is so cold today!' },
            { who: 'Luis', es: 'Sí, y dicen que mañana llueve.', en: 'Yes, and they say it will rain tomorrow.' },
            { who: 'Ana', es: '¿Llueve mucho aquí en invierno?', en: 'Does it rain a lot here in winter?' },
            { who: 'Luis', es: 'Bastante. Pero en verano hace mucho calor.', en: 'Quite a lot. But in summer it is very hot.' },
            { who: 'Ana', es: 'Prefiero el calor.', en: 'I prefer the heat.' }
          ]
        }
      ],
      key: [
        'hace + frío / calor / sol / viento / buen tiempo.',
        'hay + nubes / niebla / tormenta.',
        'está nublado / despejado.',
        'llueve and nieva are complete sentences with no subject.',
        'Seasons: primavera, verano, otoño, invierno.',
        'Temperature: estamos a 25 grados, or hace 30 grados.'
      ],
      vocab: [
        { es: 'el tiempo', en: 'the weather, the time', say: 'el TYEM-poh' },
        { es: 'hace sol', en: 'it is sunny', say: 'AH-seh sohl' },
        { es: 'hace calor', en: 'it is hot', say: 'AH-seh kah-LOR' },
        { es: 'hace frío', en: 'it is cold', say: 'AH-seh FREE-oh' },
        { es: 'hace viento', en: 'it is windy', say: 'AH-seh BYEN-toh' },
        { es: 'hace buen tiempo', en: 'the weather is good', say: 'AH-seh bwen TYEM-poh' },
        { es: 'llueve', en: 'it is raining', say: 'YWEH-beh' },
        { es: 'nieva', en: 'it is snowing', say: 'NYEH-bah' },
        { es: 'hay niebla', en: 'it is foggy', say: 'eye NYEH-blah' },
        { es: 'está nublado', en: 'it is cloudy', say: 'es-TAH noo-BLAH-doh' },
        { es: 'hay tormenta', en: 'there is a storm', say: 'eye tor-MEN-tah' },
        { es: 'los grados', en: 'the degrees', say: 'lohs GRAH-dohs' },
        { es: 'la primavera', en: 'spring', say: 'lah pree-mah-BEH-rah' },
        { es: 'el verano', en: 'summer', say: 'el beh-RAH-noh' },
        { es: 'el otoño', en: 'autumn', say: 'el oh-TOH-nyoh' },
        { es: 'el invierno', en: 'winter', say: 'el een-BYEHR-noh' },
        { es: 'la lluvia', en: 'the rain', say: 'lah YOO-byah' },
        { es: 'la nieve', en: 'the snow', say: 'lah NYEH-beh' },
        { es: 'el sol', en: 'the sun', say: 'el sohl' },
        { es: 'el viento', en: 'the wind', say: 'el BYEN-toh' },
        { es: 'el pronóstico', en: 'the forecast', say: 'el proh-NOHS-tee-koh' },
        { es: 'mañana', en: 'tomorrow', say: 'mah-NYAH-nah' },
        { es: 'preferir', en: 'to prefer', say: 'preh-feh-REER' }
      ],
      ex: [
        { q: 'How do you say <em>it is cold</em>?', opts: ['Es frío.', 'Hace frío.', 'Está frío.', 'Hay frío.'], a: 1, e: 'Weather with hacer: hace frío.' },
        { q: 'How do you say <em>it is raining</em>?', opts: ['Llueve.', 'Hace lluvia.', 'Hay llueve.', 'Está llueve.'], a: 0, e: 'Llueve is a complete sentence.' },
        { q: 'Which is used for fog?', opts: ['hace niebla', 'hay niebla', 'es niebla', 'llueve niebla'], a: 1, e: 'Hay niebla.' },
        { q: '<strong>Hace viento</strong> means:', opts: ['it is windy', 'it is sunny', 'it is raining', 'it is cold'], a: 0, e: 'Viento is wind.' },
        { q: 'Type: <em>In summer it is very hot</em>:', a: ['en verano hace mucho calor'], e: 'En verano hace mucho calor.' },
        { q: 'Which season is <strong>el otoño</strong>?', opts: ['spring', 'summer', 'autumn', 'winter'], a: 2, e: 'Otoño is autumn.' },
        { q: 'How do you say <em>it is 25 degrees</em>?', opts: ['Estamos a veinticinco grados.', 'Somos veinticinco grados.', 'Hay veinticinco grados.', 'Hace veinticinco grados y.'], a: 0, e: 'Estamos a 25 grados is the standard way.' }
      ],
      speak: 'Give a one-minute forecast out loud for today, tomorrow and the weekend in your city: sun, temperature, wind, rain, and what you are going to do about it.'
    }
  ]
};
