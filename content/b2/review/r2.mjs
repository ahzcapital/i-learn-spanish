/* Review 2 for B2: impersonality, the passives and reported claims. */
export default {
  slug: 'b2-r2',
  title: 'Review 2: nobody in particular',
  es: 'Repaso 2',
  mins: 24,
  listen: true,
  can: [
    'Choose between se impersonal, se passive and the ser passive',
    'Keep the agreement right in every passive',
    'Tell an action from a resulting state',
    'Report a claim while keeping the source vague'
  ],
  video: { id: '1cL1Ql5j1ow', title: '5 Minutes of Real Spanish: Can You Catch Every Word?', channel: 'My Daily Spanish', len: '6 min' },
  sections: [
    {
      h: 'Unit 2 on one page',
      table: {
        head: ['What you want', 'Form', 'Example'],
        rows: [
          ['what people do in general', 'se + third person singular', '<strong>Se</strong> trabaja mejor por la mañana.'],
          ['a thing done, doer unknown', 'se + verb agreeing with the thing', 'Los pisos <strong>se vendieron</strong> en un mes.'],
          ['a thing done, doer named', 'ser + participle + por', 'El cuadro <strong>fue pintado por</strong> Goya.'],
          ['the state left behind', 'estar + participle', 'La puerta <strong>está cerrada</strong>.'],
          ['a claim, source vague', 'se dice que / dicen que / al parecer', '<strong>Se dice que</strong> va a dimitir.'],
          ['an allegation, carefully', 'presuntamente / supuestamente', '<strong>Presuntamente</strong> hubo irregularidades.'],
          ['a named source', 'según + noun', '<strong>Según</strong> fuentes del ministerio, ...']
        ]
      }
    },
    {
      h: 'A news item, rewritten four ways',
      p: ['The same event, told with each tool. Notice what each one does to the doer.'],
      examples: [
        ['**Se** construyó un nuevo hospital en el barrio.', 'A new hospital was built in the neighbourhood.'],
        ['El nuevo hospital **fue construido por** una empresa local.', 'The new hospital was built by a local company.'],
        ['El hospital **está construido** y **abierto** desde marzo.', 'The hospital is built and open since March.'],
        ['**Según** fuentes municipales, el hospital abrirá en marzo.', 'According to municipal sources, the hospital will open in March.'],
        ['**Al parecer**, el presupuesto **se** quedó corto.', 'Apparently, the budget fell short.'],
        ['**Presuntamente**, hubo irregularidades en el contrato.', 'Allegedly, there were irregularities in the contract.']
      ]
    },
    {
      h: 'The four that still go wrong',
      table: {
        head: ['Wrong', 'Right', 'Why'],
        rows: [
          ['Se vende pisos.', 'Se venden pisos.', 'The verb agrees with the thing.'],
          ['La puerta es cerrada. (as a state)', 'La puerta está cerrada.', 'A state takes estar.'],
          ['Al parecer que no viene.', 'Al parecer, no viene.', 'Al parecer takes no que.'],
          ['Se hablan inglés.', 'Se habla inglés.', 'One language: singular.']
        ]
      }
    }
  ],
  vocab: [
    { es: 'el presupuesto', en: 'the budget' },
    { es: 'municipal', en: 'municipal' },
    { es: 'la empresa', en: 'the company' },
    { es: 'el barrio', en: 'the neighbourhood' },
    { es: 'el contrato', en: 'the contract' },
    { es: 'la irregularidad', en: 'the irregularity' },
    { es: 'quedarse corto', en: 'to fall short' }
  ],
  ex: [
    { q: 'Complete: Aquí ___ español. (hablar)', opts: ['se habla', 'se hablan', 'habla', 'hablan'], a: 0, e: 'Se habla.' },
    { q: 'Complete: ___ pisos en el centro. (vender)', opts: ['Se venden', 'Se vende', 'Venden', 'Se vendió'], a: 0, e: 'Se venden.' },
    { q: 'Complete: El puente ___ en 1990. (construir)', opts: ['se construyó', 'se construyeron', 'construyó', 'fue construyó'], a: 0, e: 'Se construyó.' },
    { q: 'Complete: El cuadro ___ por Goya. (pintar, ser)', opts: ['fue pintado', 'fue pintada', 'se pintó', 'está pintado'], a: 0, e: 'Fue pintado.' },
    { q: 'Complete: La puerta ___ cerrada. (estar)', opts: ['está', 'es', 'fue', 'se'], a: 0, e: 'Está.' },
    { q: 'Complete: ___ dice que va a dimitir. (se)', opts: ['Se', 'Le', 'Es', 'Hay'], a: 0, e: 'Se dice.' },
    { q: 'Which expression takes no que?', opts: ['al parecer', 'se dice', 'dicen', 'es posible'], a: 0, e: 'Al parecer.' },
    { q: 'Complete: ___ fuentes municipales, abrirá en marzo. (según)', opts: ['Según', 'Al', 'Por', 'Con'], a: 0, e: 'Según.' },
    { q: 'Complete: Presuntamente ___ irregularidades. (haber)', opts: ['hubo', 'haya', 'habrá', 'hubiera'], a: 0, e: 'Hubo.' },
    { q: 'What does <em>se ruega silencio</em> mean?', opts: ['silence is requested', 'I request silence', 'they request silence from me', 'silence is prohibited'], a: 0, e: 'Silence is requested.' },
    { q: 'Complete: Las solicitudes ___ en la oficina. (presentar)', opts: ['se presentan', 'se presenta', 'presentan', 'se presentó'], a: 0, e: 'Se presentan.' },
    { q: 'Complete: El informe ya ___ revisado. (estar)', opts: ['está', 'es', 'fue', 'ha'], a: 0, e: 'Está.' },
    { q: 'Which is the more usual passive in speech?', opts: ['se passive', 'ser passive', 'estar passive', 'none'], a: 0, e: 'The se passive.' },
    { q: 'Complete: ___ han perdido las llaves. (se)', opts: ['Se', 'Es', 'Le', 'Hay'], a: 0, e: 'Se han perdido.' },
    { q: 'What does <em>está aburrido</em> mean?', opts: ['he is bored', 'he is boring', 'he is tired', 'he is fun'], a: 0, e: 'Bored.' },
    { q: 'Complete: No se dice que ___ (haber) ningún problema.', opts: ['haya', 'ha', 'hay', 'había'], a: 0, e: 'Haya.' },
    { q: 'Complete: En esa tienda ___ ropa de segunda mano. (vender)', opts: ['se vende', 'se venden', 'vende', 'se vendió'], a: 0, e: 'Se vende: ropa is singular.' },
    { q: 'How does Spanish usually say <em>his arm was broken</em>?', opts: ['Le rompieron el brazo.', 'Su brazo fue roto.', 'Se rompió su brazo por ellos.', 'Su brazo está roto por ellos.'], a: 0, e: 'Active with an impersonal they.' },
    { q: 'Complete: La ley ___ aprobada hoy. (ser, perfect)', opts: ['ha sido', 'está', 'se ha', 'fue estar'], a: 0, e: 'Ha sido aprobada.' },
    { q: 'Complete: ___ parece, no van a venir. (según)', opts: ['Según', 'Al', 'Como', 'Tal'], a: 0, e: 'Según parece.' }
  ]
};
