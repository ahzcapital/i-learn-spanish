export default {
  n: 1,
  name: 'Why the subjunctive exists',
  es: 'El subjuntivo: para qué existe',
  color: 'green',
  tint: 'rgba(42,101,83,.12)',
  blurb: 'A2 ended with the tenses you need to say what happened. B1 starts with the mood you need to say what you want, what you doubt and what you feel about it. Four lessons on the present subjunctive: why it exists, how it is formed, and the two families of verbs that pull it into a sentence.',
  lessons: [
    /* ---------------------------------------------------------------- b1-01 */
    {
      slug: 'b1-01',
      title: 'Two ways of saying the same verb',
      es: 'Indicativo y subjuntivo',
      mins: 24,
      can: [
        'Explain in one sentence what the subjunctive is for',
        'Recognise the shape of a subjunctive sentence: main verb, que, a different subject',
        'Name the four things that pull the subjunctive into a sentence',
        'Know the three places where learners use it and should not'
      ],
      video: { id: 'CRvXpo45oHw', title: 'The Subjunctive in Spanish | The Language Tutor *Lesson 58*', channel: 'The Language Tutor - Spanish', len: '9 min' },
      sections: [
        {
          h: 'A mood, not a tense',
          p: [
            'Every tense you have learned so far lives in one mood: the <em>indicative</em>. The indicative states things. It says this is how it is, was, or will be. <em>Viene</em>, <em>vino</em>, <em>vendrá</em>: in each one the speaker presents the fact as real.',
            'The subjunctive is the other mood. It does not state. It presents the verb as wanted, hoped for, doubted, felt or judged, rather than as something that is simply true. The difference is not in the event; it is in what the speaker is doing with it.'
          ],
          note: { kind: 'tip', title: 'The one-line version', body: 'The indicative reports. The subjunctive reacts. If the sentence is doing something <em>to</em> the verb, rather than reporting it, Spanish reaches for the subjunctive.' }
        },
        {
          h: 'The same fact, two moods',
          p: ['Nothing changes in the world between these pairs. What changes is the speaker\'s position: one reports, the other wants, doubts or feels.'],
          examples: [
            ['Sé que <strong>viene</strong>.', 'I know he is coming. (reported as fact: indicative)'],
            ['Espero que <strong>venga</strong>.', 'I hope he comes. (wanted, not reported: subjunctive)'],
            ['Es verdad que <strong>está</strong> enfermo.', 'It is true that he is ill. (fact: indicative)'],
            ['Dudo que <strong>esté</strong> enfermo.', 'I doubt that he is ill. (doubted: subjunctive)'],
            ['Me alegro de que <strong>hayas</strong> venido.', 'I am glad you have come. (felt: subjunctive)'],
            ['Es importante que <strong>llegues</strong> a tiempo.', 'It is important that you arrive on time. (judged: subjunctive)']
          ]
        },
        {
          h: 'The shape of the sentence',
          p: [
            'A subjunctive sentence has three parts, and all three are needed: a main clause that expresses the wish, the doubt, the feeling or the judgement; the word <em>que</em>; and a second verb in a different subject.',
            'The two subjects are what make it possible. I want something of you: <em>quiero que vengas</em>. I want something of myself: <em>quiero venir</em>, with no que and no subjunctive. This rule has no exceptions at B1 and it is the one that removes most of the confusion.'
          ],
          table: {
            head: ['Main clause', 'que', 'Second subject, subjunctive'],
            rows: [
              ['Quiero', 'que', 'vengas. — I want you to come.'],
              ['Espero', 'que', 'llegues bien. — I hope you arrive safely.'],
              ['Te pido', 'que', 'me escuches. — I ask you to listen to me.'],
              ['Me alegra', 'que', 'estés aquí. — I am glad you are here.'],
              ['Es mejor', 'que', 'no salgas ahora. — It is better that you do not go out now.'],
              ['Dudo', 'que', 'sea verdad. — I doubt it is true.']
            ]
          },
          note: { kind: 'warn', title: 'One subject, no que', body: '<em>Quiero venir</em> (I want to come), never <em>quiero que yo venga</em>. <em>Espero llegar</em> (I hope to arrive), never <em>espero que yo llegue</em>. When both verbs have the same subject, the second verb goes in the infinitive.' }
        },
        {
          h: 'The four things that pull it in',
          p: ['At B1, almost every subjunctive you meet comes from one of these four. Learn to name the trigger and the mood follows.'],
          table: {
            head: ['What the main clause does', 'Typical triggers', 'Example'],
            rows: [
              ['Wishes and hope', 'querer que, esperar que, desear que, ojalá', 'Espero que <strong>puedas</strong> venir.'],
              ['Influence: asking, telling, advising', 'pedir que, decir que (an order), aconsejar que, recomendar que, sugerir que', 'Te aconsejo que <strong>descanses</strong>.'],
              ['Emotion', 'me alegra que, me molesta que, me da miedo que, siento que', 'Me molesta que <strong>llegues</strong> tarde.'],
              ['Evaluation and impersonal judgement', 'es importante que, es necesario que, es mejor que, es una pena que', 'Es necesario que <strong>hablemos</strong>.'],
              ['Doubt and denial (unit 2)', 'dudo que, no creo que, es posible que', 'No creo que <strong>venga</strong>.']
            ]
          }
        },
        {
          h: 'Three places it does not go',
          p: ['The commonest B1 errors are subjunctives in sentences that never asked for one. These three cover almost all of them.'],
          table: {
            head: ['Wrong', 'Right', 'Why'],
            rows: [
              ['Quiero que yo vaya.', 'Quiero ir.', 'Same subject: infinitive, no que.'],
              ['Creo que sea verdad.', 'Creo que es verdad.', 'Creo que affirms, so the indicative follows.'],
              ['Porque sea tarde, me voy.', 'Porque es tarde, me voy.', 'Porque gives a reason as a fact: indicative.'],
              ['Cuando vengas, hablamos. — correct', 'Cuando viene, siempre trae algo.', 'cuando + a real present habit is indicative; cuando + a future moment takes the subjunctive (unit 2).']
            ]
          }
        },
        {
          h: 'In use',
          examples: [
            ['Quiero que sepas una cosa: no estoy de acuerdo.', 'I want you to know one thing: I do not agree.'],
            ['Espero que todo salga bien mañana.', 'I hope everything goes well tomorrow.'],
            ['Es importante que llegues temprano, hay mucha gente.', 'It is important that you arrive early, there are a lot of people.'],
            ['Me alegra que hayas decidido estudiar español.', 'I am glad you have decided to study Spanish.'],
            ['Te pido que no se lo digas a nadie.', 'I ask you not to tell anyone.'],
            ['Dudo que el tren llegue a tiempo.', 'I doubt the train arrives on time.']
          ]
        }
      ],
      vocab: [
        { es: 'el deseo', en: 'the wish' },
        { es: 'la esperanza', en: 'the hope' },
        { es: 'la duda', en: 'the doubt' },
        { es: 'el miedo', en: 'the fear' },
        { es: 'desear', en: 'to wish' },
        { es: 'esperar', en: 'to hope (que + subjunctive); to wait for' },
        { es: 'pedir', en: 'to ask for, to request' },
        { es: 'aconsejar', en: 'to advise' },
        { es: 'recomendar', en: 'to recommend' },
        { es: 'sugerir', en: 'to suggest' },
        { es: 'dudar', en: 'to doubt' },
        { es: 'molestar', en: 'to bother, to annoy' },
        { es: 'alegrarse de', en: 'to be glad about' },
        { es: 'sentir', en: 'to be sorry about; to feel' },
        { es: 'importante', en: 'important' },
        { es: 'necesario', en: 'necessary' },
        { es: 'mejor', en: 'better' },
        { es: 'una pena', en: 'a shame' },
        { es: 'el jefe', en: 'the boss' },
        { es: 'el compañero', en: 'the colleague' },
        { es: 'a tiempo', en: 'on time' },
        { es: 'temprano', en: 'early' }
      ],
      ex: [
        { q: 'Which mood reports something as a fact?', opts: ['the indicative', 'the subjunctive', 'the imperative', 'the conditional'], a: 0, e: 'The indicative reports. The subjunctive reacts to it.' },
        { q: 'Which sentence needs the subjunctive?', opts: ['Espero que ___ (venir, tú).', 'Sé que ___ (venir, tú).', 'Es verdad que ___ (venir, tú).', 'Me dice que ___ (venir, tú).'], a: 0, e: 'Espero que introduces a hope, so vengas. The other three report.' },
        { q: 'Quiero ___ a casa. (ir, yo)', opts: ['ir', 'que vaya', 'que voy', 'vaya'], a: 0, e: 'Same subject: infinitive, no que.' },
        { q: 'Quiero que ___ a casa. (ir, tú)', opts: ['vayas', 'vas', 'ir', 'que vas'], a: 0, e: 'Two subjects, a wish: vayas.' },
        { q: 'Creo que ___ verdad.', opts: ['es', 'sea', 'será que', 'fuera'], a: 0, e: 'Creo que affirms, so the indicative.' },
        { q: 'No creo que ___ verdad.', opts: ['sea', 'es', 'era', 'será'], a: 0, e: 'No creo que denies, so the subjunctive. Unit 2 takes this apart.' },
        { q: 'Es importante que ___ (llegar, usted) temprano.', opts: ['llegue', 'llega', 'llegará', 'llegaba'], a: 0, e: 'Impersonal judgement plus a different subject: llegue.' },
        { q: 'Me alegra que ___ aquí. (estar, tú)', opts: ['estés', 'estás', 'estar', 'estabas'], a: 0, e: 'Emotion pulls the subjunctive: estés.' },
        { q: 'Which sentence is wrong?', opts: ['Espero que yo pueda ir.', 'Espero poder ir.', 'Espero que puedas ir.', 'Espero que pueda ir él.'], a: 0, e: 'Same subject takes the infinitive: espero poder ir.' },
        { q: 'Te pido que me ___ (escuchar).', opts: ['escuches', 'escuchas', 'escuchar', 'escucharás'], a: 0, e: 'A request to a different subject: escuches.' },
        { q: 'The word que is needed when:', opts: ['the two verbs have different subjects', 'the verb is irregular', 'the sentence is negative', 'the main verb is in the past'], a: 0, e: 'Different subjects is the condition. Same subject takes the infinitive.' },
        { q: 'Which is a judgement rather than a fact?', opts: ['Es mejor que vengas.', 'Es verdad que vienes.', 'Sé que vienes.', 'Me dice que viene.'], a: 0, e: 'Es mejor que evaluates, so the subjunctive follows.' },
        { q: 'Porque ___ tarde, nos vamos. (ser)', opts: ['es', 'sea', 'será', 'fuera'], a: 0, e: 'Porque gives the reason as a fact: indicative.' },
        { q: 'Dudo que ___ (él, tener) razón.', opts: ['tenga', 'tiene', 'tener', 'tendrá'], a: 0, e: 'Doubt: tenga.' },
        { q: 'Es una pena que no ___ (poder, vosotros) venir.', opts: ['podáis', 'podéis', 'poder', 'podréis'], a: 0, e: 'Evaluation plus a different subject: podáis.' },
        { q: 'Which sentence says I want to leave?', opts: ['Quiero irme.', 'Quiero que me vaya.', 'Quiero que te vayas.', 'Quiero que se vaya.'], a: 0, e: 'Same subject as querer: the infinitive.' },
        { q: 'Aconsejo que ___ (descansar, usted) un poco.', opts: ['descanse', 'descansa', 'descansar', 'descansará'], a: 0, e: 'Advice to a different subject: descanse.' },
        { q: 'Complete: Espero que ___ (hacer, tú) lo que te digo.', opts: ['hagas', 'haces', 'hacer', 'harás'], a: 0, e: 'Espero que + tú: hagas.' },
        { q: 'Which of these is NOT a trigger for the subjunctive?', opts: ['porque', 'ojalá', 'es necesario que', 'me molesta que'], a: 0, e: 'Porque gives a reason as a fact.' },
        { q: 'Complete: Me alegro de que ___ (venir, vosotros).', opts: ['hayáis venido', 'habéis venido', 'venir', 'vendréis'], a: 0, e: 'A feeling about something already done takes the present perfect subjunctive, which unit 3 builds on.' }
      ]
    },
    /* ---------------------------------------------------------------- b1-02 */
    {
      slug: 'b1-02',
      title: 'The forms: one recipe, six irregulars',
      es: 'El presente de subjuntivo',
      mins: 28,
      can: [
        'Build any regular subjunctive from the yo form of the present',
        'Produce the six irregulars without stopping to think',
        'Handle the spelling changes and the stem-changing verbs',
        'Keep the subjunctive and the indicative apart when they look alike'
      ],
      video: { id: 'KaMPpLtOqj8', title: 'PRESENT SUBJUNCTIVE: How to form (conjugate) verbs in Spanish', channel: 'MaestroKaplan', len: '10 min' },
      sections: [
        {
          h: 'One recipe, no exceptions',
          p: [
            'The present subjunctive is built from a form you already know: the <em>yo</em> form of the present indicative. Take it, drop the -o, and add the opposite vowel. Verbs in -ar take e; verbs in -er and -ir take a.',
            'That is the whole rule, and it is why the subjunctive is easier than it looks. You are not learning a new tense; you are swapping one vowel.'
          ],
          table: {
            head: ['', 'hablar → habl-', 'comer → com-', 'vivir → viv-'],
            rows: [
              ['yo', 'hable', 'coma', 'viva'],
              ['tú', 'hables', 'comas', 'vivas'],
              ['él / ella / usted', 'hable', 'coma', 'viva'],
              ['nosotros', 'hablemos', 'comamos', 'vivamos'],
              ['vosotros', 'habléis', 'comáis', 'viváis'],
              ['ellos / ustedes', 'hablen', 'coman', 'vivan']
            ]
          },
          note: { kind: 'tip', title: 'Why the opposite vowel', body: 'Because it makes the two moods unmistakable in sound. <em>Hablo</em> I speak, <em>hable</em> that I may speak. <em>Habla</em> he speaks, <em>hable</em> speak (usted). The vowel is the signal.' }
        },
        {
          h: 'The six irregulars',
          p: ['Six verbs do not follow the recipe, and all six appear constantly. Learn them as words, not as rules.'],
          table: {
            head: ['Verb', 'Subjunctive', 'Example'],
            rows: [
              ['ser', 'sea, seas, sea, seamos, seáis, sean', 'Es importante que <strong>sea</strong> claro.'],
              ['ir', 'vaya, vayas, vaya, vayamos, vayáis, vayan', 'Quiero que <strong>vayas</strong> al médico.'],
              ['haber', 'haya, hayas, haya, hayamos, hayáis, hayan', 'Es posible que <strong>haya</strong> un problema.'],
              ['saber', 'sepa, sepas, sepa, sepamos, sepáis, sepan', 'No creo que <strong>sepa</strong> la respuesta.'],
              ['dar', 'dé, des, dé, demos, deis, den', 'Espero que me <strong>dé</strong> tiempo.'],
              ['estar', 'esté, estés, esté, estemos, estéis, estén', 'Me alegra que <strong>estés</strong> aquí.']
            ]
          },
          note: { kind: 'warn', title: 'Two accents, no more', body: '<em>Dé</em> and <em>esté</em> carry a written accent to keep them apart from <em>de</em> (of) and <em>este</em> (this). The other four have none in the forms above. If you find yourself writing <em>séa</em> or <em>váya</em>, the accent is wrong.' }
        },
        {
          h: 'The verbs that keep their stem change',
          p: ['Every verb with a stem change in the present keeps it here, and the change behaves the same way: it applies to everyone except <em>nosotros</em> and <em>vosotros</em>.'],
          table: {
            head: ['Verb', 'Subjunctive', 'The change'],
            rows: [
              ['pensar', 'piense, pienses, piense, pensemos, penséis, piensen', 'e → ie'],
              ['contar', 'cuente, cuentes, cuente, contemos, contéis, cuenten', 'o → ue'],
              ['jugar', 'juegue, juegues, juegue, juguemos, juguéis, jueguen', 'u → ue'],
              ['pedir', 'pida, pidas, pida, pidamos, pidáis, pidan', 'e → i'],
              ['dormir', 'duerma, duermas, duerma, durmamos, durmáis, duerman', 'o → ue, and o → u in nosotros'],
              ['seguir', 'siga, sigas, siga, sigamos, sigáis, sigan', 'e → i']
            ]
          }
        },
        {
          h: 'Spelling changes that protect the sound',
          p: ['The same spelling changes you met in the preterite appear again, for the same reason: the letter has to keep its sound before the new vowel.'],
          table: {
            head: ['Verb', 'Subjunctive', 'Why'],
            rows: [
              ['sacar', 'saque', 'c → qu before e'],
              ['llegar', 'llegue', 'gu keeps the hard g'],
              ['empezar', 'empiece', 'z → c before e'],
              ['coger', 'coja', 'g → j before a'],
              ['conocer', 'conozca', 'c → z before a'],
              ['tener', 'tenga', 'irregular stem, regular endings'],
              ['poner', 'ponga', 'irregular stem'],
              ['venir', 'venga', 'irregular stem'],
              ['decir', 'diga', 'irregular stem'],
              ['hacer', 'haga', 'irregular stem'],
              ['salir', 'salga', 'irregular stem'],
              ['oír', 'oiga', 'irregular stem'],
              ['traer', 'traiga', 'irregular stem'],
              ['ver', 'vea', 'regular, and easy to confuse with ve (ir)']
            ]
          }
        },
        {
          h: 'Telling the two moods apart',
          p: ['The forms overlap with the indicative in one place: <em>nosotros</em>. There the subjunctive is the one with the opposite vowel, and there is no accent in either.'],
          table: {
            head: ['Indicative', 'Subjunctive', 'Meaning'],
            rows: [
              ['hablamos', 'hablemos', 'we speak / that we speak'],
              ['comemos', 'comamos', 'we eat / that we eat'],
              ['vivimos', 'vivamos', 'we live / that we live'],
              ['hablo', 'hable', 'I speak / that I speak'],
              ['habla', 'hable', 'he speaks / speak (usted)']
            ]
          },
          note: { kind: 'tip', title: 'The test that always works', body: 'Put the verb in the first person present indicative, drop the -o, add the opposite vowel. Do it out loud for ten verbs a day for a week and the form stops being a calculation.' }
        },
        {
          h: 'The forms in a sentence',
          examples: [
            ['Quiero que <strong>vengas</strong> conmigo.', 'I want you to come with me.'],
            ['Es necesario que <strong>hablemos</strong> del tema.', 'It is necessary that we talk about it.'],
            ['Espero que <strong>sepas</strong> perdonarme.', 'I hope you know how to forgive me.'],
            ['No creo que <strong>haya</strong> sitio.', 'I do not think there is room.'],
            ['Es mejor que <strong>se lo digas</strong> tú.', 'It is better that you tell him yourself.'],
            ['Quiero que <strong>hagas</strong> lo que puedas.', 'I want you to do what you can.'],
            ['Es importante que <strong>estés</strong> tranquilo.', 'It is important that you stay calm.']
          ]
        }
      ],
      vocab: [
        { es: 'el médico', en: 'the doctor' },
        { es: 'el sitio', en: 'the room, the space, the place' },
        { es: 'el tema', en: 'the topic' },
        { es: 'la respuesta', en: 'the answer' },
        { es: 'el problema', en: 'the problem' },
        { es: 'perdonar', en: 'to forgive' },
        { es: 'tranquilo', en: 'calm' },
        { es: 'claro', en: 'clear' },
        { es: 'seguir', en: 'to continue, to follow' },
        { es: 'coger', en: 'to take, to catch (Spain)' },
        { es: 'sacar', en: 'to take out, to get (a mark)' },
        { es: 'conocer', en: 'to know (a person, a place)' },
        { es: 'oír', en: 'to hear' },
        { es: 'traer', en: 'to bring' },
        { es: 'decir', en: 'to say' },
        { es: 'hacer', en: 'to do, to make' },
        { es: 'salir', en: 'to go out' },
        { es: 'volver', en: 'to come back' },
        { es: 'empezar', en: 'to begin' },
        { es: 'jugar', en: 'to play' },
        { es: 'dormir', en: 'to sleep' },
        { es: 'pedir', en: 'to ask for' }
      ],
      ex: [
        { q: 'What is the subjunctive of <em>hablar</em> in the yo form?', opts: ['hable', 'hablo', 'habla', 'hablaré'], a: 0, e: 'Habl- plus e: hable.' },
        { q: 'What is the subjunctive of <em>comer</em> in the tú form?', opts: ['comas', 'comes', 'coma', 'comerás'], a: 0, e: '-er verbs take a: comas.' },
        { q: 'What is the subjunctive of <em>vivir</em> in the nosotros form?', opts: ['vivamos', 'vivimos', 'vivamos con acento', 'viveremos'], a: 0, e: 'Vivamos, with no accent.' },
        { q: 'Which is the subjunctive of <em>ser</em>?', opts: ['sea', 'será', 'soy', 'fuera'], a: 0, e: 'Sea, seas, sea, seamos, seáis, sean.' },
        { q: 'Which is the subjunctive of <em>ir</em>?', opts: ['vaya', 'voy', 'va', 'iré'], a: 0, e: 'Vaya, from an irregular stem.' },
        { q: 'Which is the subjunctive of <em>haber</em> (there is / there are)?', opts: ['haya', 'hay', 'habrá', 'había'], a: 0, e: 'Haya: es posible que haya un problema.' },
        { q: 'Which is the subjunctive of <em>saber</em>?', opts: ['sepa', 'sé', 'sabré', 'sabía'], a: 0, e: 'Sepa. No creo que sepa la respuesta.' },
        { q: 'Which is the subjunctive of <em>dar</em> in the yo form?', opts: ['dé', 'de', 'doy', 'daré'], a: 0, e: 'Dé, with an accent to separate it from de (of).' },
        { q: 'Which is the subjunctive of <em>estar</em> in the tú form?', opts: ['estés', 'estás', 'está', 'estarás'], a: 0, e: 'Estés, with an accent.' },
        { q: 'Complete: Es mejor que ___ (pensar, tú) antes de hablar.', opts: ['pienses', 'piensas', 'pensarás', 'pensabas'], a: 0, e: 'Stem change e → ie, and the nosotros/vosotros forms keep the e.' },
        { q: 'Complete: Quiero que ___ (contar, vosotros) la verdad.', opts: ['contéis', 'cuentéis', 'contáis', 'contaréis'], a: 0, e: 'Vosotros keeps the stem: contéis.' },
        { q: 'Complete: Es necesario que ___ (dormir, tú) más.', opts: ['duermas', 'duermes', 'dormirás', 'dormías'], a: 0, e: 'o → ue: duermas.' },
        { q: 'Complete: Espero que ___ (pedir, él) ayuda.', opts: ['pida', 'pide', 'pedirá', 'pedía'], a: 0, e: 'e → i: pida.' },
        { q: 'Complete: No creo que ___ (sacar, yo) buena nota.', opts: ['saque', 'sace', 'saco', 'sacaré'], a: 0, e: 'c → qu before e: saque.' },
        { q: 'Complete: Es mejor que ___ (llegar, tú) antes de las ocho.', opts: ['llegues', 'llegas', 'llegarás', 'llegabas'], a: 0, e: 'gu keeps the hard sound: llegues.' },
        { q: 'Complete: Espero que ___ (empezar, vosotros) pronto.', opts: ['empecéis', 'empezéis', 'empezáis', 'empezaréis'], a: 0, e: 'z → c before e: empecéis.' },
        { q: 'Complete: Quiero que ___ (hacer, tú) la cena.', opts: ['hagas', 'haces', 'harás', 'hacías'], a: 0, e: 'Hacer is irregular: haga, hagas, haga.' },
        { q: 'Complete: Es importante que ___ (venir, ellos) a la reunión.', opts: ['vengan', 'vienen', 'vendrán', 'venían'], a: 0, e: 'Venir: venga, vengan.' },
        { q: 'Complete: No creo que ___ (ver, yo) bien sin gafas.', opts: ['vea', 'veo', 'veré', 'veía'], a: 0, e: 'Ver follows the recipe: vea.' },
        { q: 'Which form is NOT subjunctive?', opts: ['hablamos', 'hablemos', 'hable', 'hablen'], a: 0, e: 'Hablamos is the indicative. Hablemos is the subjunctive.' }
      ]
    },
    /* ---------------------------------------------------------------- b1-03 */
    {
      slug: 'b1-03',
      title: 'Wishing and hoping: querer que, esperar que, ojalá',
      es: 'El subjuntivo del deseo',
      mins: 22,
      can: [
        'Ask for something on behalf of someone else with querer que',
        'Use esperar que for hope, and esperar for waiting, without confusing them',
        'Use ojalá for a wish you cannot control',
        'Keep the infinitive when the subject does not change'
      ],
      video: { id: 'WVSOpxfuCds', title: 'Learn Easy Spanish Grammar: "Espero que..." using subjunctive', channel: 'Butterfly Spanish', len: '12 min' },
      sections: [
        {
          h: 'Querer que: I want you to',
          p: [
            'English says I want you to come. Spanish cannot say it that way: it needs a full second clause, <em>quiero que vengas</em>, with the verb in the subjunctive because what is wanted is not yet a fact.',
            'The subject of the second verb decides its form. This is the sentence you will use most at B1, and the one that shows immediately whether the mood has clicked.'
          ],
          table: {
            head: ['Person wanted', 'Form', 'Example'],
            rows: [
              ['tú', 'vengas', 'Quiero que vengas conmigo.'],
              ['usted', 'venga', 'Quiero que venga a mi oficina.'],
              ['él / ella', 'venga', 'Quiere que su hijo estudie medicina.'],
              ['nosotros', 'vengamos', 'Quieren que vengamos antes de las ocho.'],
              ['vosotros', 'vengáis', 'Quiero que vengáis todos.'],
              ['ellos / ustedes', 'vengan', 'Queremos que vengan a la boda.']
            ]
          },
          note: { kind: 'warn', title: 'The mistake everyone makes', body: '<em>Quiero que vienes</em> is the single most common B1 error in Spanish. If the sentence has <em>que</em> and two subjects, the verb after it is subjunctive. No exceptions.' }
        },
        {
          h: 'Esperar: hope, wait, expect',
          p: [
            'Esperar covers three English verbs, and the structure tells you which one is meant. <em>Espero que llegues bien</em> is hope. <em>Espero el autobús</em> is wait for. <em>Espero poder ayudar</em> is hope to, with the same subject and no que.',
            'The negative is worth learning as a phrase: <em>espero que no</em>. It is what people say instead of a bare no when they mean they hope not.'
          ],
          examples: [
            ['Espero que <strong>llegues</strong> bien.', 'I hope you arrive safely.'],
            ['Espero que no <strong>llueva</strong> mañana.', 'I hope it does not rain tomorrow.'],
            ['Esperamos que todo <strong>salga</strong> bien.', 'We hope everything turns out well.'],
            ['Espero <strong>poder</strong> ir.', 'I hope to be able to go. (same subject)'],
            ['Espero <strong>el autobús</strong> desde hace veinte minutos.', 'I have been waiting for the bus for twenty minutes.'],
            ['— ¿Va a venir? — Espero que <strong>sí</strong>.', '— Is he coming? — I hope so.']
          ]
        },
        {
          h: 'Ojalá: the wish you cannot control',
          p: [
            '<em>Ojalá</em> comes from Arabic and means, roughly, if God wills. It is used for wishes about things outside your control, and it always takes the subjunctive: <em>ojalá venga</em>, <em>ojalá no llueva</em>, <em>ojalá sea verdad</em>.',
            'With the imperfect subjunctive it points at the present: <em>ojalá tuviera más tiempo</em> means I wish I had more time now. That form is unit 5; at this stage learn to recognise it when you hear it.'
          ],
          table: {
            head: ['Spanish', 'English', 'What it does'],
            rows: [
              ['Ojalá venga.', 'I hope he comes.', 'a wish about the future'],
              ['Ojalá no llueva.', 'I hope it does not rain.', 'a wish about the weather'],
              ['Ojalá sea verdad.', 'I hope it is true.', 'a wish you cannot check'],
              ['Ojalá puedas venir.', 'I hope you can come.', 'the polite version of quiero que vengas'],
              ['Ojalá tuviera más tiempo.', 'I wish I had more time.', 'a wish about now, with the imperfect subjunctive']
            ]
          }
        },
        {
          h: 'The pronoun goes with the second verb',
          p: ['With querer que and esperar que, the pronoun belongs to the verb after que, because that is the verb whose subject it is.'],
          examples: [
            ['Quiero que <strong>me</strong> lo digas.', 'I want you to tell me.'],
            ['Espero que <strong>te</strong> acuerdes de mí.', 'I hope you remember me.'],
            ['Quiero que <strong>se</strong> lo des a tu madre.', 'I want you to give it to your mother.'],
            ['Espero que <strong>nos</strong> avises a tiempo.', 'I hope you let us know in time.']
          ]
        },
        {
          h: 'In use',
          examples: [
            ['Quiero que sepas que puedes contar conmigo.', 'I want you to know you can count on me.'],
            ['Espero que encontréis un piso pronto.', 'I hope you find a flat soon.'],
            ['Ojalá el examen salga mejor que el último.', 'I hope the exam goes better than the last one.'],
            ['Quiero que me llames cuando llegues.', 'I want you to call me when you arrive.'],
            ['Espero que no te moleste la pregunta.', 'I hope the question does not bother you.'],
            ['Ojalá podamos vernos en verano.', 'I hope we can see each other in summer.']
          ]
        }
      ],
      vocab: [
        { es: 'ojalá', en: 'I hope, if only' },
        { es: 'el piso', en: 'the flat, the apartment' },
        { es: 'la boda', en: 'the wedding' },
        { es: 'el verano', en: 'the summer' },
        { es: 'contar con', en: 'to count on' },
        { es: 'acordarse de', en: 'to remember' },
        { es: 'avisar', en: 'to let someone know' },
        { es: 'salir bien', en: 'to go well, to turn out well' },
        { es: 'encontrar', en: 'to find' },
        { es: 'la pregunta', en: 'the question' },
        { es: 'molestar', en: 'to bother' },
        { es: 'la verdad', en: 'the truth' },
        { es: 'la suerte', en: 'luck' },
        { es: 'el examen', en: 'the exam' },
        { es: 'juntos', en: 'together' },
        { es: 'pronto', en: 'soon' },
        { es: 'quizá', en: 'maybe' },
        { es: 'el mensaje', en: 'the message' }
      ],
      ex: [
        { q: 'Complete: Quiero que ___ (venir, tú) a cenar.', opts: ['vengas', 'vienes', 'venir', 'vendrás'], a: 0, e: 'Querer que plus a different subject: vengas.' },
        { q: 'Complete: Quiero ___ a cenar. (venir, yo)', opts: ['venir', 'que venga', 'que vengo', 'venga'], a: 0, e: 'Same subject: infinitive.' },
        { q: 'Complete: Espero que ___ (llegar, vosotros) bien.', opts: ['lleguéis', 'llegáis', 'llegar', 'llegaréis'], a: 0, e: 'Esperar que plus vosotros: lleguéis.' },
        { q: 'Complete: Espero ___ ir contigo.', opts: ['poder', 'que pueda', 'pueda', 'que puedo'], a: 0, e: 'Same subject: espero poder.' },
        { q: 'Complete: Ojalá ___ (hacer) buen tiempo mañana.', opts: ['haga', 'hace', 'hará', 'hacía'], a: 0, e: 'Ojalá always takes the subjunctive: haga.' },
        { q: 'What does ojalá express?', opts: ['a wish about something you cannot control', 'a finished action', 'a command', 'a comparison'], a: 0, e: 'Ojalá is a wish, usually about something outside your control.' },
        { q: 'Complete: Quiero que me lo ___ (decir, tú) ahora.', opts: ['digas', 'dices', 'dirás', 'decir'], a: 0, e: 'The pronoun goes with the second verb: me lo digas.' },
        { q: 'Complete: Espero que no ___ (ser) nada grave.', opts: ['sea', 'es', 'será', 'era'], a: 0, e: 'Espero que no + subjunctive: sea.' },
        { q: 'Which sentence is wrong?', opts: ['Quiero que vienes conmigo.', 'Quiero que vengas conmigo.', 'Quiero venir contigo.', 'Espero que vengas conmigo.'], a: 0, e: 'Quiero que vienes mixes a wish with the indicative.' },
        { q: 'Complete: Esperamos que todo ___ (salir) bien.', opts: ['salga', 'sale', 'saldrá', 'salía'], a: 0, e: 'Salga, from salir.' },
        { q: 'How do you say I hope so?', opts: ['Espero que sí.', 'Espero sí.', 'Espero que es.', 'Ojalá sí es.'], a: 0, e: 'Espero que sí, with the subjunctive understood rather than repeated.' },
        { q: 'Complete: Quiero que ___ (estar, ustedes) cómodos.', opts: ['estén', 'están', 'estar', 'estarán'], a: 0, e: 'Estén, the ustedes form.' },
        { q: 'Complete: Ojalá no ___ (llover) el sábado.', opts: ['llueva', 'llueve', 'lloverá', 'llovía'], a: 0, e: 'Llueva, from llover.' },
        { q: 'Which sentence means I hope to see you?', opts: ['Espero verte.', 'Espero que te vea.', 'Espero que verte.', 'Ojalá verte.'], a: 0, e: 'Same subject: espero verte, with the infinitive.' },
        { q: 'Complete: Quiero que se lo ___ (dar, tú) a Ana.', opts: ['des', 'das', 'darás', 'dar'], a: 0, e: 'Dar: des.' },
        { q: 'Complete: Espero que ___ (poder, ellos) venir.', opts: ['puedan', 'pueden', 'podrán', 'podían'], a: 0, e: 'Puedan.' },
        { q: 'Which is more polite?', opts: ['Ojalá puedas venir.', 'Quiero que vengas.', 'Ven.', 'Tienes que venir.'], a: 0, e: 'Ojalá softens a wish into a hope, which is why it is the polite choice.' },
        { q: 'Complete: Quiero que ___ (saber, tú) una cosa.', opts: ['sepas', 'sabes', 'sabrás', 'saber'], a: 0, e: 'Saber: sepas.' },
        { q: 'Complete: Espero que ___ (tener, yo) tiempo mañana.', opts: ['tenga', 'tengo', 'tendré', 'tenía'], a: 0, e: 'Espero que + yo: tenga.' },
        { q: 'What does espero que no mean?', opts: ['I hope not', 'I do not hope', 'I am not waiting', 'I do not expect it'], a: 0, e: 'Espero que no: I hope not.' }
      ]
    },
    /* ---------------------------------------------------------------- b1-04 */
    {
      slug: 'b1-04',
      title: 'Influence and emotion: pedir, aconsejar, me alegra que',
      es: 'El subjuntivo de la influencia y la emoción',
      mins: 26,
      can: [
        'Ask, advise, suggest and insist on something for another person',
        'Say what a situation makes you feel, with the right verb',
        'Use impersonal judgements: es importante que, es una pena que',
        'Keep me alegra que and me alegro de que apart'
      ],
      video: { id: 'dVNeakxKjHk', title: 'SPANISH SUBJUNCTIVE | How to express emotions and feelings', channel: 'Speak Spanish With Paula', len: '13 min' },
      sections: [
        {
          h: 'Influence: getting someone else to act',
          p: [
            'Every verb that tries to move another person takes the subjunctive, because what you are asking for has not happened yet. <em>Te pido que me escuches</em>, <em>le aconsejo que descanse</em>, <em>insisto en que vengas</em>.',
            'Watch <em>decir</em>. With <em>que</em> and an order it means tell to, and takes the subjunctive: <em>le digo que venga</em>, I am telling him to come. Reporting what someone said takes the indicative: <em>me dice que viene</em>, he tells me he is coming.'
          ],
          table: {
            head: ['Verb', 'Meaning', 'Example'],
            rows: [
              ['pedir que', 'to ask someone to', 'Te pido que me <strong>ayudes</strong>.'],
              ['decir que', 'to tell someone to', 'Le digo que <strong>espere</strong>.'],
              ['aconsejar que', 'to advise someone to', 'Te aconsejo que <strong>descanses</strong>.'],
              ['recomendar que', 'to recommend that', 'Recomiendo que <strong>reserves</strong> pronto.'],
              ['sugerir que', 'to suggest that', 'Sugiero que <strong>lo hablemos</strong> mañana.'],
              ['insistir en que', 'to insist that', 'Insiste en que <strong>vayamos</strong> todos.'],
              ['prohibir que', 'to forbid someone to', 'Prohíben que <strong>fumen</strong> dentro.']
            ]
          }
        },
        {
          h: 'Emotion: the reaction is not the fact',
          p: [
            'When the main clause expresses a feeling about something, the thing felt goes in the subjunctive. The speaker is not reporting the event; they are reacting to it.',
            'The verb agrees with the thing that causes the feeling, not with the person who feels it. <em>Me alegra que estés aquí</em>: the subject of alegrar is the fact that you are here.'
          ],
          table: {
            head: ['Spanish', 'English'],
            rows: [
              ['Me alegra que <strong>estés</strong> mejor.', 'I am glad you are better.'],
              ['Me molesta que <strong>lleguen</strong> tarde.', 'It bothers me that they arrive late.'],
              ['Me da miedo que <strong>conduzcas</strong> de noche.', 'I am afraid of you driving at night.'],
              ['Me sorprende que no <strong>haya</strong> nadie.', 'I am surprised there is nobody.'],
              ['Siento que no <strong>puedas</strong> venir.', 'I am sorry you cannot come.'],
              ['Me encanta que <strong>hablemos</strong> claro.', 'I love that we speak plainly.']
            ]
          },
          note: { kind: 'warn', title: 'Me alegra against me alegro de', body: 'Both take the subjunctive, and they are built differently. <em>Me alegra que vengas</em>: the fact gladdens me. <em>Me alegro de que vengas</em>: I am glad about it. Same meaning, different verb, same mood. What you must not write is <em>me alegro que vengas</em>, with the de missing.' }
        },
        {
          h: 'Impersonal judgements',
          p: ['An opinion stated as a general truth about a situation takes the subjunctive too, as long as the second clause has its own subject.'],
          table: {
            head: ['Expression', 'Example'],
            rows: [
              ['es importante que', 'Es importante que <strong>llegues</strong> a tiempo.'],
              ['es necesario que', 'Es necesario que <strong>hablemos</strong>.'],
              ['es mejor que', 'Es mejor que <strong>no salgas</strong> ahora.'],
              ['es posible que', 'Es posible que <strong>llueva</strong>.'],
              ['es una pena que', 'Es una pena que <strong>te vayas</strong> tan pronto.'],
              ['es raro que', 'Es raro que no <strong>haya</strong> llamado.'],
              ['no es verdad que', 'No es verdad que <strong>sea</strong> tan difícil.']
            ]
          },
          note: { kind: 'tip', title: 'The ones that stay indicative', body: 'When the impersonal expression states a fact, the indicative follows: <em>es verdad que viene</em>, <em>es evidente que está cansado</em>, <em>está claro que lo sabe</em>. Truth claims report; judgements react.' }
        },
        {
          h: 'Putting the two together',
          examples: [
            ['Le he pedido que me acompañe a la reunión.', 'I have asked him to come with me to the meeting.'],
            ['Mi jefe insiste en que lleguemos antes de las nueve.', 'My boss insists that we arrive before nine.'],
            ['Te recomiendo que no cojas el coche hoy.', 'I recommend you do not take the car today.'],
            ['Me alegra que hayas encontrado trabajo.', 'I am glad you have found work.'],
            ['Es una pena que no podáis quedaros.', 'It is a shame you cannot stay.'],
            ['Me molesta que no me avises cuando cambias de plan.', 'It bothers me that you do not let me know when you change plans.'],
            ['Es mejor que se lo cuentes tú.', 'It is better that you tell him yourself.']
          ]
        }
      ],
      vocab: [
        { es: 'el jefe', en: 'the boss' },
        { es: 'la reunión', en: 'the meeting' },
        { es: 'acompañar', en: 'to go with, to accompany' },
        { es: 'insistir en', en: 'to insist on' },
        { es: 'prohibir', en: 'to forbid' },
        { es: 'permitir', en: 'to allow' },
        { es: 'sorprender', en: 'to surprise' },
        { es: 'encantar', en: 'to love (something)' },
        { es: 'dar miedo', en: 'to frighten, to make afraid' },
        { es: 'evidente', en: 'obvious' },
        { es: 'raro', en: 'strange' },
        { es: 'grave', en: 'serious' },
        { es: 'cómodo', en: 'comfortable' },
        { es: 'conducir', en: 'to drive' },
        { es: 'cambiar de plan', en: 'to change plans' },
        { es: 'quedarse', en: 'to stay' },
        { es: 'tan pronto', en: 'so soon' },
        { es: 'la noticia', en: 'the news, the piece of news' }
      ],
      ex: [
        { q: 'Complete: Te pido que me ___ (escuchar) un momento.', opts: ['escuches', 'escuchas', 'escucharás', 'escuchar'], a: 0, e: 'Pedir que plus tú: escuches.' },
        { q: 'Complete: Le aconsejo que ___ (descansar, usted).', opts: ['descanse', 'descansa', 'descansará', 'descansar'], a: 0, e: 'Aconsejar que plus usted: descanse.' },
        { q: 'Complete: Me alegra que ___ (estar, tú) mejor.', opts: ['estés', 'estás', 'estar', 'estarás'], a: 0, e: 'Emotion plus a different subject: estés.' },
        { q: 'Complete: Me alegro de que ___ (venir, vosotros).', opts: ['vengáis', 'venís', 'venir', 'vendréis'], a: 0, e: 'Me alegro de que takes the subjunctive: vengáis.' },
        { q: 'Complete: Es importante que ___ (llegar, tú) a tiempo.', opts: ['llegues', 'llegas', 'llegarás', 'llegar'], a: 0, e: 'Impersonal judgement: llegues.' },
        { q: 'Complete: Es verdad que ___ (venir) mañana.', opts: ['viene', 'venga', 'venga o viene', 'viniera'], a: 0, e: 'Es verdad que reports a fact: indicative.' },
        { q: 'Complete: Es posible que ___ (llover) esta tarde.', opts: ['llueva', 'llueve', 'lloverá', 'llovía'], a: 0, e: 'Possibility: llueva.' },
        { q: 'Complete: Mi jefe insiste en que ___ (llegar, nosotros) antes de las nueve.', opts: ['lleguemos', 'llegamos', 'llegaremos', 'llegar'], a: 0, e: 'Insistir en que plus nosotros: lleguemos.' },
        { q: 'Complete: Te recomiendo que no ___ (coger, tú) el coche.', opts: ['cojas', 'coges', 'cogerás', 'coger'], a: 0, e: 'Coger: coja, cojas. g → j before a.' },
        { q: 'Complete: Me molesta que no me ___ (avisar, ellos) nunca.', opts: ['avisen', 'avisan', 'avisarán', 'avisar'], a: 0, e: 'Emotion: avisen.' },
        { q: 'Which is wrong?', opts: ['Me alegro que vengas.', 'Me alegro de que vengas.', 'Me alegra que vengas.', 'Espero que vengas.'], a: 0, e: 'Me alegro needs the de: me alegro de que vengas.' },
        { q: 'Complete: Es una pena que no ___ (poder, vosotros) quedaros.', opts: ['podáis', 'podéis', 'podréis', 'poder'], a: 0, e: 'Evaluation: podáis.' },
        { q: 'Complete: Le digo que ___ (esperar, él) un momento. (an order)', opts: ['espere', 'espera', 'esperará', 'esperar'], a: 0, e: 'Decir que as an order takes the subjunctive: espere.' },
        { q: 'Complete: Me dice que ___ (venir, él) mañana. (reporting)', opts: ['viene', 'venga', 'vendrá', 'viniera'], a: 0, e: 'Reporting what someone said keeps the indicative: viene.' },
        { q: 'Complete: Sugiero que lo ___ (hablar, nosotros) mañana.', opts: ['hablemos', 'hablamos', 'hablaremos', 'hablar'], a: 0, e: 'Sugerir que: hablemos.' },
        { q: 'Complete: Es mejor que se lo ___ (contar, tú) tú.', opts: ['cuentes', 'cuentas', 'contarás', 'contar'], a: 0, e: 'Contar: cuente, cuentes.' },
        { q: 'Complete: Me da miedo que ___ (conducir, tú) de noche.', opts: ['conduzcas', 'conduces', 'conducirás', 'conducir'], a: 0, e: 'Conducir: conduzca, conduzcas. c → z before a.' },
        { q: 'Complete: Prohíben que se ___ (fumar) dentro.', opts: ['fume', 'fuma', 'fumará', 'fumar'], a: 0, e: 'Prohibir que takes the subjunctive: fume.' },
        { q: 'Which expression does NOT take the subjunctive?', opts: ['está claro que', 'es importante que', 'es mejor que', 'me alegra que'], a: 0, e: 'Está claro que states a fact: indicative.' },
        { q: 'Complete: Siento que no ___ (poder, tú) venir a la boda.', opts: ['puedas', 'puedes', 'podrás', 'poder'], a: 0, e: 'Sentir (to be sorry) plus a different subject: puedas.' }
      ]
    }
  ]
};
