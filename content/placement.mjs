/* Placement test question bank.
   Not yet wired into the site: the picker at / and the /start/ page come next.
   Each question is tagged with the level it belongs to, so the result can be
   scored by band rather than by raw total.

   Routing, once built:
     - all of the A1 band correct, most of the A2 band wrong  -> start at A1
     - the A1 band correct and half or more of the A2 band    -> start at A2
     - the A1 and A2 bands correct, most of the C band wrong  -> start at B1 and check
     - almost everything correct, including the C band        -> start at B1 and check
   The test cannot honestly place anyone above B1 from a written multiple-choice
   test alone: listening and reading are what separate B1 from B2, so the top
   result is always "start at B1 and check", never a B2 placement. */

export const bands = {
  A1: 'You can handle the basics: introduce yourself, order, ask for things, talk about now.',
  A2: 'You can already use the present and the recent past. A2 is where you learn to tell a story.',
  B1: 'You are past A1 and A2 on paper. B1 is the level to start at, and its first lessons will tell you quickly if you need to come back.'
};

export const questions = [
  /* ---- A1 band: if these are wrong, start at the beginning ---- */
  { band: 'A1', q: 'Complete: ___ llamo Adam.', opts: ['Me', 'Mi', 'Te', 'Se'], a: 0 },
  { band: 'A1', q: 'Complete: Yo ___ de Egipto.', opts: ['soy', 'es', 'estoy', 'tengo'], a: 0 },
  { band: 'A1', q: 'Complete: ___ una farmacia cerca.', opts: ['Hay', 'Está', 'Es', 'Son'], a: 0 },
  { band: 'A1', q: 'Complete: Me ___ los gatos.', opts: ['gustan', 'gusta', 'gusto', 'gustas'], a: 0 },
  { band: 'A1', q: 'How do you ask for the bill?', opts: ['La cuenta, por favor.', 'La carta, por favor.', 'El postre, por favor.', 'El menú, por favor.'], a: 0 },
  { band: 'A1', q: 'What is 5:45?', opts: ['Son las seis menos cuarto.', 'Son las cinco menos cuarto.', 'Son las cinco y cuarto.', 'Son las seis y cuarto.'], a: 0 },
  { band: 'A1', q: 'Complete: ___ que estudiar. (I have to)', opts: ['Tengo', 'Tiene', 'Tener', 'Tienes'], a: 0 },
  { band: 'A1', q: 'How do you say <em>I am going to study</em>?', opts: ['Voy a estudiar.', 'Voy estudiar.', 'Voy a estudio.', 'Voy estudiaré.'], a: 0 },

  /* ---- A2 band: the narrative past, comparison, instruction ---- */
  { band: 'A2', q: 'Complete: Ayer ___ al cine. (ir, yo)', opts: ['fui', 'voy', 'iba a ir', 'he ido ayer'], a: 0 },
  { band: 'A2', q: 'Complete: Cuando era niño, ___ al colegio andando. (ir, yo)', opts: ['iba', 'fui', 'voy', 'he ido'], a: 0, e: 'Habit in the past takes the imperfect.' },
  { band: 'A2', q: 'Which sentence is right for a finished action last night?', opts: ['Anoche comí en casa.', 'Anoche comía en casa.', 'Anoche he comido en casa.', 'Anoche como en casa.'], a: 0 },
  { band: 'A2', q: 'Complete: ___ la puerta, por favor. (close it, usted)', opts: ['Cierre', 'Cierra', 'Cierras', 'Cerrar'], a: 0 },
  { band: 'A2', q: 'Which is the negative tú command of <em>comprar</em>?', opts: ['No compres.', 'No compra.', 'No compras.', 'No comprar.'], a: 0 },
  { band: 'A2', q: 'Madrid es ___ grande ___ Barcelona.', opts: ['tan / como', 'más / que', 'muy / como', 'tanto / que'], a: 0 },
  { band: 'A2', q: 'Which is the irregular comparative of <em>bueno</em>?', opts: ['mejor', 'más bueno', 'buenísimo', 'muy bueno'], a: 0 },
  { band: 'A2', q: 'Complete: Ahora ___ escribiendo una carta. (I am)', opts: ['estoy', 'soy', 'tengo', 'he'], a: 0 },
  { band: 'A2', q: 'Complete: Este regalo es ___ ti. (for you)', opts: ['para', 'por', 'a', 'de'], a: 0 },
  { band: 'A2', q: 'Complete: Mañana ___ a llover. (it is going to)', opts: ['va', 'vas', 'voy', 'van'], a: 0 },

  /* ---- C band: recognition only. These decide "start at B1", never higher. ---- */
  { band: 'C', q: 'Complete: Cuando llegué, ellos ya ___ comido.', opts: ['habían', 'han', 'habían sido', 'hubo'], a: 0 },
  { band: 'C', q: 'Which is a subjunctive form?', opts: ['hable', 'hablo', 'hablé', 'hablaré'], a: 0 },
  { band: 'C', q: 'Complete: Si ___ dinero, viajaría más.', opts: ['tuviera', 'tengo', 'tendré', 'tuve'], a: 0 },
  { band: 'C', q: 'Complete: Es importante que ___ temprano. (you arrive)', opts: ['llegues', 'llegas', 'llegarás', 'llegaste'], a: 0 },
  { band: 'C', q: 'Which means <em>I would have gone</em>?', opts: ['Habría ido.', 'Había ido.', 'He ido.', 'Iría.'], a: 0 },
  { band: 'C', q: 'Complete: Me pidió que ___ la verdad. (I tell)', opts: ['dijera', 'digo', 'diré', 'dije'], a: 0 }
];

/* Scoring, for the page that will use this:
   correct in A1 band < 6        -> A1
   A1 band >= 6 and A2 band < 4  -> A1 (finish it properly first)
   A2 band >= 4                 -> A2
   A2 band >= 8 and C band >= 4 -> B1 and check
   Nothing routes to B2 from a written test alone. */
export const routing = [
  { test: 'a1 < 6', result: 'A1' },
  { test: 'a1 >= 6 and a2 < 4', result: 'A1' },
  { test: 'a2 >= 4 and not (a2 >= 8 and c >= 4)', result: 'A2' },
  { test: 'a2 >= 8 and c >= 4', result: 'B1' }
];
