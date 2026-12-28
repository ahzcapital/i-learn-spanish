export const lesson28 = {
  slug: '28',
  title: 'The body, and saying what hurts',
  es: 'El cuerpo y el dolor',
  mins: 26,
  can: [
    'Name the parts of the body you might have to point at',
    'Say what hurts with me duele and me duelen',
    'Describe a symptom: fever, cough, a sore throat, feeling sick',
    'Handle a pharmacy, and ask for a doctor'
  ],
  video: { id: 'b8l7ThHka2Q', title: 'Spanish Health Vocabulary for Total Beginners', channel: 'The Language Tutor - Spanish', len: '12 min' },
  video2: { id: 'mEi2ec4uxeA', title: 'Me duele, me duelen', channel: 'Teacher Catalina', len: '8 min' },
  sections: [
    {
      h: 'The body',
      p: ['You will not need most of these in a normal week, and all of them on the day you do. Pointing plus the word works, but the word on its own works better.'],
      table: {
        head: ['Spanish', 'English', 'Spanish', 'English'],
        rows: [
          ['la cabeza', 'the head', 'el brazo', 'the arm'],
          ['el ojo, los ojos', 'the eye, the eyes', 'la mano', 'the hand'],
          ['la nariz', 'the nose', 'el dedo', 'the finger'],
          ['la boca', 'the mouth', 'el pecho', 'the chest'],
          ['la oreja', 'the ear', 'la espalda', 'the back'],
          ['el diente, los dientes', 'the tooth, teeth', 'el estómago', 'the stomach'],
          ['el cuello', 'the neck', 'la pierna', 'the leg'],
          ['la garganta', 'the throat', 'el pie', 'the foot']
        ]
      },
      note: { kind: 'tip', title: 'mano is feminine', body: 'It is <strong>la mano</strong>, one of the few -o nouns that are feminine, from lesson 05. So it is <em>me duele la mano</em>, and the adjective agrees with it: <em>la mano derecha</em>.' }
    },
    {
      h: 'Saying what hurts',
      p: ['Spanish does not say "my head hurts". It says "the head hurts me", and the verb agrees with the body part, not with you. One part, <strong>duele</strong>; several parts, <strong>duelen</strong>.'],
      table: {
        head: ['Spanish', 'English', 'Why'],
        rows: [
          ['Me duele la cabeza.', 'My head hurts.', 'one part: duele'],
          ['Me duelen los pies.', 'My feet hurt.', 'several parts: duelen'],
          ['¿Te duele algo?', 'Does anything hurt?', ''],
          ['Le duele la espalda.', 'His / her back hurts.', ''],
          ['Me duele aquí.', 'It hurts here.', 'pointing works too']
        ]
      },
      note: { kind: 'warn', title: 'The article, not the possessive', body: '<em>Me duele mi cabeza</em> is wrong. Body parts take the article: <em>me duele <strong>la</strong> cabeza</em>. English uses "my", Spanish does not, because <em>me</em> already says whose head it is.' }
    },
    {
      h: 'Symptoms',
      table: {
        head: ['Spanish', 'English'],
        rows: [
          ['Tengo fiebre.', 'I have a fever.'],
          ['Tengo tos.', 'I have a cough.'],
          ['Tengo dolor de garganta.', 'I have a sore throat.'],
          ['Estoy resfriado / resfriada.', 'I have a cold.'],
          ['Me siento mal.', 'I feel bad.'],
          ['Tengo náuseas.', 'I feel sick.'],
          ['Estoy mareado / mareada.', 'I feel dizzy.'],
          ['No puedo dormir.', 'I cannot sleep.'],
          ['Me he cortado el dedo.', 'I have cut my finger.']
        ]
      }
    },
    {
      h: 'At the pharmacy',
      p: ['In Spain you go to the pharmacy first; the pharmacist gives advice and sells most of what you need. <em>La farmacia</em> is marked with a green cross.'],
      examples: [
        ['¿Tiene algo para el dolor de cabeza?', 'Do you have something for a headache?'],
        ['Necesito algo para la tos.', 'I need something for a cough.'],
        ['Una caja de pastillas, por favor.', 'A box of tablets, please.'],
        ['¿Cada cuántas horas?', 'How often do I take them?'],
        ['Cada ocho horas, después de comer.', 'Every eight hours, after food.'],
        ['¿Necesito receta?', 'Do I need a prescription?'],
        ['¿Cuánto cuesta?', 'How much is it?']
      ],
      note: { kind: 'tip', title: 'Words you will see on the box', body: '<em>Pastillas</em> or <em>comprimidos</em> are tablets, <em>jarabe</em> is syrup, <em>pomada</em> is ointment, <em>receta</em> is a prescription, <em>caducidad</em> is the expiry date.' }
    },
    {
      h: 'At the doctor, and in an emergency',
      table: {
        head: ['Spanish', 'English'],
        rows: [
          ['Tengo una cita con el médico.', 'I have an appointment with the doctor.'],
          ['Me duele desde ayer.', 'It has hurt since yesterday.'],
          ['Aquí, cuando lo toco.', 'Here, when I touch it.'],
          ['¿Puede llamar a un médico?', 'Can you call a doctor?'],
          ['Necesito una ambulancia.', 'I need an ambulance.'],
          ['¡Socorro!', 'Help!'],
          ['Llame a urgencias.', 'Call the emergency services.'],
          ['Soy alérgico / alérgica a la penicilina.', 'I am allergic to penicillin.']
        ]
      },
      note: { kind: 'warn', title: '112 is the number', body: 'In Spain and most of Europe the emergency number is <strong>112</strong>, and it is free. Say <em>necesito una ambulancia</em> and give the address. In Latin America the number varies by country, so check it when you arrive.' }
    },
    {
      h: 'At the pharmacy, with a headache',
      dialogue: [
        { who: 'Tú', es: 'Buenos días. Me duele mucho la cabeza desde ayer.', en: 'Good morning. My head has hurt a lot since yesterday.' },
        { who: 'Farmacéutica', es: '¿Tiene fiebre?', en: 'Do you have a fever?' },
        { who: 'Tú', es: 'No, pero no puedo dormir.', en: 'No, but I cannot sleep.' },
        { who: 'Farmacéutica', es: 'Tome estas pastillas, una cada ocho horas.', en: 'Take these tablets, one every eight hours.' },
        { who: 'Tú', es: '¿Con agua? ¿Y necesito receta?', en: 'With water? And do I need a prescription?' },
        { who: 'Farmacéutica', es: 'Con agua, y no, no necesita receta.', en: 'With water, and no, you do not need a prescription.' },
        { who: 'Tú', es: 'Gracias. ¿Cuánto es?', en: 'Thanks. How much is it?' }
      ]
    }
  ],
  key: [
    'me duele + one body part; me duelen + several.',
    'Body parts take the article, not the possessive: me duele la cabeza.',
    'Symptoms: tengo fiebre, tengo tos, tengo dolor de garganta, estoy resfriado.',
    'Pharmacy: ¿tiene algo para…?, una caja de pastillas, ¿necesito receta?',
    'Emergency: necesito una ambulancia, ¡socorro!, 112 in Spain and most of Europe.'
  ],
  vocab: [
    { es: 'la cabeza', en: 'the head', say: 'lah kah-BEH-sah' },
    { es: 'el ojo', en: 'the eye', say: 'el OH-hoh' },
    { es: 'la nariz', en: 'the nose', say: 'lah nah-REES' },
    { es: 'la boca', en: 'the mouth', say: 'lah BOH-kah' },
    { es: 'la oreja', en: 'the ear', say: 'lah oh-REH-hah' },
    { es: 'los dientes', en: 'the teeth', say: 'lohs DYEN-tehs' },
    { es: 'el cuello', en: 'the neck', say: 'el KWEH-yoh' },
    { es: 'la garganta', en: 'the throat', say: 'lah gar-GAHN-tah' },
    { es: 'el brazo', en: 'the arm', say: 'el BRAH-soh' },
    { es: 'la mano', en: 'the hand', say: 'lah MAH-noh' },
    { es: 'el dedo', en: 'the finger', say: 'el DEH-doh' },
    { es: 'el pecho', en: 'the chest', say: 'el PEH-choh' },
    { es: 'la espalda', en: 'the back', say: 'lah es-PAHL-dah' },
    { es: 'el estómago', en: 'the stomach', say: 'el es-TOH-mah-goh' },
    { es: 'la pierna', en: 'the leg', say: 'lah PYEHR-nah' },
    { es: 'el pie', en: 'the foot', say: 'el pyeh' },
    { es: 'doler', en: 'to hurt', say: 'doh-LEHR' },
    { es: 'me duele', en: 'it hurts (one thing)', say: 'meh DWEH-leh' },
    { es: 'me duelen', en: 'they hurt (several)', say: 'meh DWEH-lehn' },
    { es: 'la fiebre', en: 'the fever', say: 'lah FYEH-breh' },
    { es: 'la tos', en: 'the cough', say: 'lah tohs' },
    { es: 'el dolor', en: 'the pain', say: 'el doh-LOR' },
    { es: 'resfriado, resfriada', en: 'having a cold', say: 'res-FRYAH-doh' },
    { es: 'mareado, mareada', en: 'dizzy', say: 'mah-reh-AH-doh' },
    { es: 'la farmacia', en: 'the pharmacy', say: 'lah far-MAH-syah' },
    { es: 'la pastilla', en: 'the tablet', say: 'lah pas-TEE-yah' },
    { es: 'el jarabe', en: 'the syrup', say: 'el hah-RAH-beh' },
    { es: 'la receta', en: 'the prescription', say: 'lah reh-SEH-tah' },
    { es: 'el médico, la médica', en: 'the doctor', say: 'el MEH-dee-koh' },
    { es: 'la cita', en: 'the appointment', say: 'lah SEE-tah' },
    { es: 'la ambulancia', en: 'the ambulance', say: 'lah ahm-boo-LAHN-syah' },
    { es: '¡Socorro!', en: 'Help!', say: 'soh-KOH-rroh' },
    { es: 'alérgico, alérgica', en: 'allergic', say: 'ah-LEHR-hee-koh' }
  ],
  ex: [
    { q: 'Complete: ___ la cabeza. (my head hurts)', opts: ['Me duele', 'Me duelen', 'Tengo duele', 'Me duele la'], a: 0, e: 'One part: me duele la cabeza.' },
    { q: 'Complete: Me ___ los pies.', opts: ['duele', 'duelen', 'duelo', 'duele'], a: 1, e: 'Several parts: me duelen los pies.' },
    { q: 'Which is correct?', opts: ['Me duele mi cabeza.', 'Me duele la cabeza.', 'Me duele cabeza.', 'La cabeza me duele mi.'], a: 1, e: 'Body parts take the article, not the possessive.' },
    { q: 'How do you say <em>I have a fever</em>?', opts: ['Soy fiebre.', 'Estoy fiebre.', 'Tengo fiebre.', 'Hay fiebre.'], a: 2, e: 'Tengo fiebre.' },
    { q: 'Type: <em>I have a sore throat</em>:', a: ['tengo dolor de garganta'], e: 'Tengo dolor de garganta.' },
    { q: 'At the pharmacy, how do you ask for something for a cough?', opts: ['¿Tiene algo para la tos?', '¿Dónde está la tos?', '¿Cuánto es la tos?', '¿Es la tos?'], a: 0, e: '¿Tiene algo para la tos?' },
    { q: 'What is <strong>una receta</strong>?', opts: ['a receipt', 'a prescription', 'a recipe', 'a tablet'], a: 1, e: 'A prescription. The pharmacist will ask ¿necesita receta? only if the medicine requires one.' },
    { q: 'What is the emergency number in Spain?', opts: ['911', '112', '999', '100'], a: 1, e: '112, free across Europe.' },
    { q: 'Complete: La ___ derecha. (right hand)', opts: ['mano', 'manos', 'manas', 'mano derechas'], a: 0, e: 'La mano is feminine: la mano derecha.' },
    { q: 'Type: <em>It hurts here</em>:', a: ['me duele aquí', 'me duele aqui'], e: 'Me duele aquí.' }
  ],
  speak: 'Describe an imaginary bad day out loud: three body parts that hurt, two symptoms, what you ask for at the pharmacy, and what you say if you need an ambulance.'
};
