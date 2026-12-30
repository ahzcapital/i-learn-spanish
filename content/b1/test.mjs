/* B1 practice test, in the same five-part shape as the A1 and A2 tests. */
export const b1TestSections = [
  {
    title: 'Vocabulary',
    intro: 'One right answer each. Every word appears in the course.',
    questions: [
      { q: '<strong>La reclamación</strong> is:', opts: ['the complaint', 'the refund', 'the receipt', 'the guarantee'], a: 0, e: 'A complaint. Hacer una reclamación is to make one.' },
      { q: '<strong>El encargado</strong> is:', opts: ['the manager', 'the owner', 'the customer', 'the waiter'], a: 0, e: 'The manager, the person in charge.' },
      { q: 'Which word means <em>nevertheless</em>?', opts: ['no obstante', 'además', 'por lo tanto', 'es decir'], a: 0, e: 'No obstante is nevertheless; además adds.' },
      { q: '<strong>El plazo</strong> is:', opts: ['the deadline, the instalment', 'the place', 'the square', 'the term of office'], a: 0, e: 'A deadline, or an instalment when paying.' },
      { q: '<strong>Resulta que…</strong> introduces:', opts: ['a twist in a story', 'a conclusion', 'a comparison', 'a command'], a: 0, e: 'The twist, the thing that turns out to be true.' },
      { q: 'Which verb means <em>to advise</em>?', opts: ['aconsejar', 'avisar', 'acercar', 'acostumbrar'], a: 0, e: 'Aconsejar. Avisar is to let someone know.' },
      { q: '<strong>La devolución</strong> is:', opts: ['the refund', 'the return journey', 'the answer', 'the turnover'], a: 0, e: 'The refund.' },
      { q: 'Which word means <em>however</em>, in writing?', opts: ['sin embargo', 'aunque', 'sino', 'mientras'], a: 0, e: 'Sin embargo.' },
      { q: '<strong>De antemano</strong> means:', opts: ['in advance', 'beforehand at hand', 'at once', 'from now on'], a: 0, e: 'In advance: les agradezco de antemano.' },
      { q: '<strong>El horario</strong> is:', opts: ['the timetable', 'the schedule of prices', 'the clock', 'the time zone'], a: 0, e: 'The timetable, the hours something runs.' }
    ]
  },
  {
    title: 'Grammar',
    intro: 'One right answer each. The explanations tell you why.',
    questions: [
      { q: 'Complete: Espero que ___ (venir, tú).', opts: ['vengas', 'vienes', 'vendrás', 'venir'], a: 0, e: 'Espero que plus a different subject: vengas.' },
      { q: 'Complete: No creo que ___ (ser) verdad.', opts: ['sea', 'es', 'será', 'era'], a: 0, e: 'Denial: sea.' },
      { q: 'Complete: Quiero ___ a casa. (ir, yo)', opts: ['ir', 'que vaya', 'que voy', 'vaya'], a: 0, e: 'Same subject: infinitive.' },
      { q: 'Complete: Cuando ___ (llegar, yo) a casa, te llamo.', opts: ['llegue', 'llego', 'llegaré', 'llegaba'], a: 0, e: 'A future moment: llegue.' },
      { q: 'Complete: Antes de que ___ (salir, tú), firma aquí.', opts: ['salgas', 'sales', 'saldrás', 'salir'], a: 0, e: 'Antes de que always takes the subjunctive.' },
      { q: 'Complete: Aunque ___ (ser) caro, lo compro. (even if)', opts: ['sea', 'es', 'era', 'será'], a: 0, e: 'A hypothesis: sea.' },
      { q: 'Complete: Hoy ___ (trabajar, yo) mucho.', opts: ['he trabajado', 'trabajé', 'trabajaba', 'había trabajado'], a: 0, e: 'Hoy keeps the frame open: he trabajado.' },
      { q: 'Complete: Cuando llegué, ya ___ (irse, ellos).', opts: ['se habían ido', 'se fueron', 'se han ido', 'se iban'], a: 0, e: 'Past before past: se habían ido.' },
      { q: 'Complete: Si ___ (tener, yo) tiempo, iría.', opts: ['tuviera', 'tengo', 'tenga', 'tendría'], a: 0, e: 'Si never takes the conditional.' },
      { q: 'Complete: ___ durmiendo. (estar, él)', opts: ['Estará', 'Está', 'Estuvo', 'Estaría'], a: 0, e: 'A guess about now: estará.' },
      { q: 'Complete: Me dijo que ___ (venir, él).', opts: ['viniera', 'venga', 'vendría', 'vino'], a: 0, e: 'Reported instruction in the past: viniera.' },
      { q: 'Complete: Busco a alguien que ___ (hablar) inglés.', opts: ['hable', 'habla', 'hablará', 'hablar'], a: 0, e: 'The person may not exist: hable.' },
      { q: 'Complete: Conozco a alguien que ___ (hablar) inglés.', opts: ['habla', 'hable', 'hablará', 'hablar'], a: 0, e: 'Known to exist: indicative.' },
      { q: 'Complete: No es rojo, ___ azul.', opts: ['sino', 'pero', 'sin embargo', 'además'], a: 0, e: 'Sino after a negative.' },
      { q: 'Complete: Es verdad que ___ (venir, él).', opts: ['viene', 'venga', 'viniera', 'vendría'], a: 0, e: 'A truth claim: indicative.' }
    ]
  },
  {
    title: 'Reading',
    intro: 'Read the message, then answer. Every question can be answered from the text.',
    passage: [
      '<strong>Asunto: reclamación — reserva 4471</strong>',
      'Estimados señores: Les escribo en relación con la reserva número 4471, realizada el 3 de mayo. Al llegar al hotel el viernes por la noche, la habitación no se correspondía con la reservada: no tenía vistas y el aire acondicionado no funcionaba. Lo comuniqué en recepción y me dijeron que no había otras habitaciones disponibles esa noche. Al día siguiente me cambiaron a una habitación correcta, pero perdí la primera noche.',
      'Les solicito la devolución del importe de esa noche, tal como se indica en sus condiciones. Quedo a la espera de su respuesta. Atentamente, A. A.'
    ],
    questions: [
      { q: 'What is the writer complaining about?', opts: ['a room that did not match the booking', 'a cancelled booking', 'a late check-in', 'the price of breakfast'], a: 0, e: 'The room had no view and the air conditioning did not work.' },
      { q: 'When did they get a different room?', opts: ['the following day', 'the same night', 'two days later', 'never'], a: 0, e: 'Al día siguiente me cambiaron.' },
      { q: 'What do they want?', opts: ['a refund for the first night', 'a free weekend', 'an apology only', 'a different hotel'], a: 0, e: 'La devolución del importe de esa noche.' },
      { q: 'Which register is the message in?', opts: ['formal, with usted', 'informal, with tú', 'a mixture of both', 'neutral, with no pronouns'], a: 0, e: 'Les escribo, les solicito, su respuesta.' },
      { q: 'What does <em>tal como se indica en sus condiciones</em> mean?', opts: ['as stated in your terms', 'as I indicated in my letter', 'as is usual in these cases', 'as the law requires'], a: 0, e: 'As stated in your terms.' }
    ]
  },
  {
    title: 'Translation',
    intro: 'Translate into Spanish. The mood and the tense are the point of each one.',
    questions: [
      { q: 'I hope you can come.', opts: ['Espero que puedas venir.', 'Espero que puedes venir.', 'Espero poder venir.', 'Espero que vendrás.'], a: 0, e: 'Espero que plus a different subject: puedas.' },
      { q: 'I do not think it is true.', opts: ['No creo que sea verdad.', 'No creo que es verdad.', 'Creo que no es verdad que sea.', 'No creo que será verdad.'], a: 0, e: 'No creo que takes the subjunctive.' },
      { q: 'When I arrived, they had already left.', opts: ['Cuando llegué, ya se habían ido.', 'Cuando llegué, ya se fueron.', 'Cuando llegaba, ya se han ido.', 'Cuando llegué, ya se iban.'], a: 0, e: 'Past before past: se habían ido.' },
      { q: 'If I had time, I would go.', opts: ['Si tuviera tiempo, iría.', 'Si tendría tiempo, iría.', 'Si tengo tiempo, iría.', 'Si tuviera tiempo, iré.'], a: 0, e: 'Imperfect subjunctive plus conditional.' },
      { q: 'He told me to come at eight.', opts: ['Me dijo que viniera a las ocho.', 'Me dijo que venga a las ocho.', 'Me dijo que vendría a las ocho.', 'Me dijo que venir a las ocho.'], a: 0, e: 'Reported instruction: viniera.' },
      { q: 'I am looking for someone who speaks English.', opts: ['Busco a alguien que hable inglés.', 'Busco a alguien que habla inglés.', 'Busco a alguien que hablar inglés.', 'Busco a alguien quien hable inglés.'], a: 0, e: 'Unknown person: hable.' }
    ]
  },
  {
    title: 'Writing',
    task: 'Write 120 to 150 words. Choose one: (a) a complaint to a hotel about a problem with your room, asking for a solution; (b) a story about a day that went wrong, using the imperfect for the scene and the preterite for the events; (c) an email to a language school asking about a course, its timetable and its price.',
    model: 'Estimados señores: Les escribo en relación con la reserva 4471, del 3 de mayo. Al llegar al hotel, la habitación no se correspondía con la reservada: no tenía vistas y el aire acondicionado no funcionaba. Lo comuniqué en recepción y me ofrecieron una solución al día siguiente, pero perdí la primera noche. Les solicito la devolución del importe de esa noche, tal como se indica en sus condiciones. Si no es posible, me gustaría que me lo confirmaran por escrito para poder reclamar por la vía correspondiente. Les agradezco de antemano su ayuda y quedo a la espera de su respuesta. Atentamente, A. A.'
  }
];
