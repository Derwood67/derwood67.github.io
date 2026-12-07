/* English Learner Studio lessons (grades 6–12). Aligned to the WIDA English Language Development Standards Framework
   (2020 edition), which North Carolina uses for English learners, plus NC ELA standards.
   Home-language helpers: es (Spanish), fr (French), zh (Mandarin, simplified Chinese), pt (Portuguese). */
(() => {
const words = v => (v.match(/[A-Za-z’']+/g) || []).length;
const has = (...w) => v => w.some(x => new RegExp('\\b' + x, 'i').test(v));
const H = {
  vocab: { es: 'Escucha cada palabra, dila en voz alta y lee lo que significa.', fr: 'Écoute chaque mot, dis-le à voix haute et lis ce qu’il veut dire.', zh: '听每个单词，大声说出来，然后读它的意思。', pt: 'Ouça cada palavra, diga-a em voz alta e leia o que significa.' },
  listen: { es: 'Escucha la oración. Elige lo que escuchaste.', fr: 'Écoute la phrase. Choisis ce que tu as entendu.', zh: '听句子。选择你听到的内容。', pt: 'Ouça a frase. Escolha o que você ouviu.' },
  build: { es: 'Toca las palabras en orden para formar la oración.', fr: 'Touche les mots dans l’ordre pour former la phrase.', zh: '按顺序点击单词，组成句子。', pt: 'Toque nas palavras na ordem certa para formar a frase.' },
  say: { es: 'Escucha y luego di la oración en voz alta.', fr: 'Écoute, puis dis la phrase à voix haute.', zh: '先听，然后大声说出这个句子。', pt: 'Ouça e depois diga a frase em voz alta.' },
  read: { es: 'Lee el texto. Toca una palabra subrayada para verla en tu idioma.', fr: 'Lis le texte. Touche un mot souligné pour le voir dans ta langue.', zh: '阅读短文。点击带下划线的单词，查看它在你的语言中的意思。', pt: 'Leia o texto. Toque numa palavra sublinhada para vê-la no seu idioma.' },
  write: { es: 'Escribe tu respuesta en inglés. Usa el modelo de oración.', fr: 'Écris ta réponse en anglais. Utilise le modèle de phrase.', zh: '用英语写出你的答案。请使用句型。', pt: 'Escreva sua resposta em inglês. Use o modelo de frase.' },
  choice: { es: 'Lee la pregunta y elige la mejor respuesta.', fr: 'Lis la question et choisis la meilleure réponse.', zh: '阅读问题，选择最佳答案。', pt: 'Leia a pergunta e escolha a melhor resposta.' },
  sort: { es: 'Clasifica cada oración.', fr: 'Classe chaque phrase.', zh: '给每个句子分类。', pt: 'Classifique cada frase.' },
  tap: { es: 'Toca las oraciones que responden a la pregunta.', fr: 'Touche les phrases qui répondent à la question.', zh: '点击回答问题的句子。', pt: 'Toque nas frases que respondem à pergunta.' }
};
const W = (en, def, es, fr, zh, pt, ex) => [en, def, { es, fr, zh, pt }, ex];
const G = list => Object.fromEntries(list.map(w => [w[0], { en: w[1], ...w[2] }]));

const v1 = [
  W('schedule', 'a list of times for your classes', 'horario', 'emploi du temps', '课程表', 'horário', 'My schedule has six classes.'),
  W('teacher', 'a person who helps students learn', 'profesor / profesora', 'professeur', '老师', 'professor / professora', 'My teacher is Mr. Echols.'),
  W('locker', 'a small metal closet for your things at school', 'casillero', 'casier', '储物柜', 'armário', 'I put my coat in my locker.'),
  W('hallway', 'the long space between classrooms', 'pasillo', 'couloir', '走廊', 'corredor', 'The hallway is busy after the bell.'),
  W('bell', 'the sound that tells you class starts or ends', 'timbre', 'sonnerie', '铃声', 'sinal', 'The bell rings at 8:15.'),
  W('lunch', 'the meal in the middle of the day', 'almuerzo', 'déjeuner', '午饭', 'almoço', 'We eat lunch at noon.'),
  W('library', 'a room with books you can borrow', 'biblioteca', 'bibliothèque', '图书馆', 'biblioteca', 'I borrow books from the library.'),
  W('homework', 'school work you do at home', 'tarea', 'devoirs', '家庭作业', 'dever de casa', 'I do my homework after dinner.')];
const v2 = [
  W('ingredients', 'the foods you need to make something', 'ingredientes', 'ingrédients', '材料', 'ingredientes', 'The ingredients are fruit, yogurt and milk.'),
  W('slice', 'to cut into thin pieces', 'rebanar', 'couper en tranches', '切片', 'fatiar', 'Slice the banana.'),
  W('measure', 'to find out how much of something you have', 'medir', 'mesurer', '量', 'medir', 'Measure one cup of milk.'),
  W('add', 'to put something in with other things', 'añadir', 'ajouter', '加入', 'adicionar', 'Add the strawberries.'),
  W('blend', 'to mix very well in a machine until smooth', 'licuar', 'mixer', '搅拌', 'bater no liquidificador', 'Blend for one minute.'),
  W('pour', 'to make a liquid flow out of a container', 'verter', 'verser', '倒', 'despejar', 'Pour the smoothie into a glass.'),
  W('until', 'up to the time that', 'hasta que', 'jusqu’à ce que', '直到', 'até que', 'Blend until it is smooth.'),
  W('finally', 'at the end; the last step', 'finalmente', 'finalement', '最后', 'finalmente', 'Finally, enjoy your smoothie.')];
const v3 = [
  W('opinion', 'what a person thinks or believes', 'opinión', 'opinion', '观点', 'opinião', 'In my opinion, school should start later.'),
  W('claim', 'the main idea a writer wants you to believe', 'afirmación', 'affirmation', '主张', 'afirmação', 'My claim is that uniforms are helpful.'),
  W('reason', 'why you believe something', 'razón', 'raison', '理由', 'razão', 'One reason is that uniforms save time.'),
  W('evidence', 'facts or examples that prove an idea', 'evidencia', 'preuve', '证据', 'evidência', 'The survey is good evidence.'),
  W('agree', 'to have the same opinion', 'estar de acuerdo', 'être d’accord', '同意', 'concordar', 'I agree with you.'),
  W('disagree', 'to have a different opinion', 'no estar de acuerdo', 'ne pas être d’accord', '不同意', 'discordar', 'Some students disagree.'),
  W('however', 'a word that shows a different idea is coming', 'sin embargo', 'cependant', '然而', 'no entanto', 'Uniforms cost money. However, they last all year.'),
  W('convince', 'to make someone believe or do something', 'convencer', 'convaincre', '说服', 'convencer', 'I want to convince my principal.')];

window.EL_APP = {
  id: 'english-learner-studio', name: 'English Learner Studio', el: true, kicker: 'Grades 6–12 · English language development · With Mr. Echols',
  home: { h: 'Listen. Speak. Read. Write.', p: 'Learn school English with Mr. Echols: hear new words, say them out loud, build sentences, read a short text and write with sentence frames. Your teacher can turn on help in Spanish, French, Mandarin or Portuguese.' },
  lessons: [
  {
    id: 'my-school-day', title: 'My School Day', band: 'Grades 6–12 · WIDA levels 1–2 (Entering, Emerging)', grade: 7, skill: 'Language to inform', minutes: 15,
    sub: 'Learn the words you need for school and talk about your day.',
    subHL: { es: 'Aprende las palabras que necesitas en la escuela y habla de tu día.', fr: 'Apprends les mots dont tu as besoin à l’école et parle de ta journée.', zh: '学习在学校需要的单词，并谈论你的一天。', pt: 'Aprenda as palavras de que precisa na escola e fale sobre o seu dia.' },
    standards: [['WIDA ELD Standard 1', 'Language for Social and Instructional Purposes'], ['Key Language Use: Inform', 'Share facts about your day'], ['NC SL.6.1', 'Take part in collaborative discussions']],
    glossary: G(v1),
    passages: { day: { title: 'Ana’s School Day', by: 'Written for this lesson', paras: [['My name is Ana.', 'I am in the seventh grade.', 'The bell rings at 8:15.', 'First, I go to my locker in the hallway.', 'My first class is math.', 'My teacher is kind and helpful.', 'At noon, I eat lunch with my friends.', 'After lunch, I go to the library.', 'I like to read books about animals.', 'At home, I do my homework.', 'My favorite class is science because we do experiments.']] } },
    slides: [
      { type: 'title', say: 'Hi, I’m Mr. Echols. Welcome! Today you will learn words for your school day. You will listen, speak, read and write in English. Let’s start.' },
      { n: 'Words for school', type: 'vocab', clip: 'words', h: 'Words for school', hl: H.vocab, words: v1, say: 'Here are eight words for school. Press Hear it to listen. Then press Say it and say the word out loud. Read what each word means.' },
      { n: 'Listen', type: 'listen', h: 'Listen and choose', hl: H.listen, items: [
        { say: 'My first class is math.', opts: ['My first class is math.', 'My first class is art.', 'My last class is math.'], answer: 0 },
        { say: 'I put my coat in my locker.', opts: ['I put my book in my bag.', 'I put my coat in my locker.', 'I put my coat on the chair.'], answer: 1 },
        { say: 'We eat lunch at noon.', opts: ['We eat lunch at one.', 'We eat dinner at noon.', 'We eat lunch at noon.'], answer: 2 },
        { say: 'The bell rings at eight fifteen.', opts: ['The bell rings at 8:15.', 'The bell rings at 8:50.', 'The bus comes at 8:15.'], answer: 0 }] },
      { n: 'Build sentences', type: 'build', h: 'Build the sentence', hl: H.build, items: [
        { answer: 'My first class is math.', hint: 'Start with “My.”' },
        { answer: 'I go to the library after lunch.', hint: 'Start with “I.” Who? What do you do? Where? When?' },
        { answer: 'My teacher is kind and helpful.', hint: 'Start with “My teacher.”' },
        { answer: 'I do my homework at home.', hint: 'Start with “I.”' }] },
      { n: 'Say it', type: 'say', clip: 'speak', h: 'Say it with me', hl: H.say, items: ['Good morning! How are you?', 'Where is the library?', 'Can you help me, please?', 'My favorite class is science.'], say: 'Now let’s practice speaking. Listen to each sentence, then say it out loud. These are sentences you can use at school every day.' },
      { n: 'Read', type: 'passage', h: 'Read about Ana’s day', passage: 'day', tag: 'About 1 minute', p: 'Read about Ana. Press Listen to hear it.', hl: H.read },
      { n: 'Check: Ana', type: 'choice', scored: 1, passage: 'day', h: 'What does Ana do after lunch?', hl: H.choice, opts: [['She goes to the library.', 1, 'Yes! “After lunch, I go to the library.”'], ['She goes to math class.', 0, 'Math is her first class, in the morning.'], ['She goes home.', 0, 'She goes home later. After lunch, she goes to the library.']] },
      { n: 'Check: why', type: 'choice', scored: 1, passage: 'day', h: 'Why is science Ana’s favorite class?', hl: H.choice, opts: [['Because she reads about animals.', 0, 'She reads about animals in the library.'], ['Because they do experiments.', 1, 'Yes! “My favorite class is science because we do experiments.”'], ['Because it is her first class.', 0, 'Her first class is math.']] },
      { n: 'Write', type: 'write', scored: 1, h: 'Write about your day', hl: H.write, p: 'Write 2 sentences about your school day. Use the sentence frames.', frame: 'My first class is ___. My favorite class is ___ because ___.',
        checks: [{ label: 'At least 2 sentences', test: v => (v.match(/[.!?]/g) || []).length >= 2 }, { label: 'At least 12 words', test: v => words(v) >= 12 }, { label: 'Says your favorite class', test: has('favorite', 'like') }, { label: 'Gives a reason with “because”', test: has('because') }],
        sample: 'My first class is English. My favorite class is art because I like to draw.' },
      { type: 'results', h: 'Great job today!', quote: 'You learned 8 school words, listened, spoke, read and wrote in English.', say: 'Great job today! You learned new words, you listened, you spoke, you read about Ana and you wrote about your own day. Keep practicing. See you next time.' }
    ]
  },
  {
    id: 'how-to-smoothie', title: 'How To: Explain the Steps', band: 'Grades 6–12 · WIDA level 3 (Developing)', grade: 8, skill: 'Language to explain', minutes: 15,
    sub: 'Use order words like first, next, then and finally to explain how to do something.',
    subHL: { es: 'Usa palabras de orden como first, next, then y finally para explicar cómo hacer algo.', fr: 'Utilise des mots d’ordre comme first, next, then et finally pour expliquer comment faire quelque chose.', zh: '使用 first、next、then 和 finally 等顺序词来解释怎样做一件事。', pt: 'Use palavras de sequência como first, next, then e finally para explicar como fazer algo.' },
    standards: [['WIDA ELD Standard 2', 'Language for Language Arts'], ['Key Language Use: Explain', 'Explain a process in order'], ['NC W.8.2', 'Write informative texts with transitions that show order']],
    glossary: G(v2),
    passages: { smoothie: { title: 'How to Make a Fruit Smoothie', by: 'Written for this lesson', lines: 1, paras: [['Making a fruit smoothie is quick and easy.', 'First, gather your ingredients: one banana, six strawberries, one cup of yogurt and half a cup of milk.', 'Next, slice the banana and remove the green tops from the strawberries.', 'Then, add the fruit, yogurt and milk to the blender.', 'After that, blend everything for about one minute, until it is smooth.', 'Finally, pour the smoothie into a glass and enjoy it right away.']] } },
    slides: [
      { type: 'title', say: 'Hi, it’s Mr. Echols. Today you will learn how to explain steps in order, like a recipe. You will use words like first, next, then and finally. Let’s go.' },
      { n: 'Words for steps', type: 'vocab', clip: 'words', h: 'Words for explaining steps', hl: H.vocab, words: v2, say: 'Here are the words you need to explain how to make a smoothie. Listen to each word, say it, and read what it means.' },
      { n: 'Order words', type: 'host', clip: 'strategy', h: 'Order words show the steps', hl: { es: 'Las palabras de orden muestran los pasos.', fr: 'Les mots d’ordre montrent les étapes.', zh: '顺序词表示步骤。', pt: 'As palavras de sequência mostram os passos.' },
        cards: [['First', 'The first step.', 'First, gather your ingredients.', { es: 'primero', fr: 'd’abord', zh: '首先', pt: 'primeiro' }], ['Next / Then / After that', 'The middle steps, in order.', 'Next, slice the banana.', { es: 'luego / después', fr: 'ensuite / puis', zh: '接下来 / 然后', pt: 'depois / em seguida' }], ['Finally', 'The last step.', 'Finally, pour the smoothie.', { es: 'finalmente / por último', fr: 'enfin', zh: '最后', pt: 'finalmente / por último' }]],
        aha: 'Put a comma after the order word: First, … Next, … Finally, …', ahaHL: { es: 'Pon una coma después de la palabra de orden.', fr: 'Mets une virgule après le mot d’ordre.', zh: '在顺序词后面加逗号。', pt: 'Coloque uma vírgula depois da palavra de sequência.' },
        say: 'When you explain how to do something, order words help your listener follow the steps. First is for the first step. Next, then and after that are for the middle steps. Finally is for the last step. And remember: put a comma after the order word.' },
      { n: 'Read', type: 'passage', h: 'Read the recipe', passage: 'smoothie', tag: 'About 1 minute', p: 'Read the steps. Look for the order words.', hl: H.read },
      { n: 'Find order words', type: 'tap', scored: 1, h: 'Find the order words', hl: H.tap, passage: 'smoothie', answer: [1, 5], p: 'Tap the 2 sentences that start the process and end the process.',
        good: '“First” starts the process, and “Finally” ends it.', hint: 'Look for “First” and “Finally.”', reveal: 'Sentence 2 starts with “First” and sentence 6 starts with “Finally.”' },
      { n: 'Put in order', type: 'sort', scored: 1, h: 'Which step is it?', hl: H.sort, p: 'Label each step: beginning, middle or end.', cats: ['Beginning', 'Middle', 'End'],
        items: [['Gather your ingredients.', 0, 'You need the ingredients before anything else.'], ['Slice the banana.', 1, 'You cut the fruit after you gather it.'], ['Add the fruit to the blender.', 1, 'You add the fruit after you cut it.'], ['Blend until it is smooth.', 1, 'You blend after everything is in the blender.'], ['Pour the smoothie into a glass.', 2, 'This is the last step.']],
        good: 'You put the steps in order.', hint: 'Think: what do you need to do before you can do this step?' },
      { n: 'Build sentences', type: 'build', h: 'Build the step', hl: H.build, items: [
        { answer: 'First, gather your ingredients.', hint: 'Start with the order word “First,”.' },
        { answer: 'Next, slice the banana.', hint: 'Start with “Next,”.' },
        { answer: 'Then, add the fruit to the blender.', hint: 'Start with “Then,”.' },
        { answer: 'Finally, pour the smoothie into a glass.', hint: 'Start with “Finally,”.' }] },
      { n: 'Say it', type: 'say', h: 'Explain it out loud', hl: H.say, items: ['First, gather your ingredients.', 'Next, slice the banana.', 'After that, blend everything until it is smooth.', 'Finally, pour the smoothie into a glass.'] },
      { n: 'Check: order', type: 'choice', scored: 1, passage: 'smoothie', h: 'What do you do right before you pour the smoothie?', hl: H.choice, opts: [['Slice the banana.', 0, 'That happens earlier, in step 2.'], ['Blend everything until it is smooth.', 1, 'Yes! You blend, and then you pour.'], ['Gather the ingredients.', 0, 'That is the first step.']] },
      { n: 'Write', type: 'write', scored: 1, h: 'Explain how to do something', hl: H.write, p: 'Explain how to make something you like to eat or drink, or how to do something you know well. Write at least 4 steps.', frame: 'First, ___. Next, ___. Then, ___. Finally, ___.',
        checks: [{ label: 'Uses “First”', test: has('first') }, { label: 'Uses “Next,” “Then” or “After that”', test: has('next', 'then', 'after that') }, { label: 'Uses “Finally”', test: has('finally') }, { label: 'At least 4 sentences', test: v => (v.match(/[.!?]/g) || []).length >= 4 }, { label: 'At least 20 words', test: v => words(v) >= 20 }],
        sample: 'First, boil water in a pot. Next, add the rice and some salt. Then, cover the pot and cook it for twenty minutes. Finally, put the rice on a plate and eat it.' },
      { type: 'results', h: 'You can explain the steps!', quote: 'First, next, then, finally: order words help people follow you.', say: 'Excellent work. You used order words to explain a process, and you wrote your own steps. You can use these words in science, in math and every day. See you next time.' }
    ]
  },
  {
    id: 'i-think-because', title: 'I Think… Because…: Make an Argument', band: 'Grades 6–12 · WIDA levels 3–4 (Developing, Expanding)', grade: 9, skill: 'Language to argue', minutes: 15,
    sub: 'Give your opinion, support it with reasons and answer the other side.',
    subHL: { es: 'Da tu opinión, apóyala con razones y responde al otro lado.', fr: 'Donne ton opinion, appuie-la avec des raisons et réponds à l’autre point de vue.', zh: '说出你的观点，用理由支持它，并回应不同的意见。', pt: 'Dê a sua opinião, apoie-a com razões e responda ao outro lado.' },
    standards: [['WIDA ELD Standard 2', 'Language for Language Arts'], ['Key Language Use: Argue', 'Make a claim and support it with reasons and evidence'], ['NC W.9-10.1', 'Write arguments to support claims with clear reasons and relevant evidence']],
    glossary: G(v3),
    passages: { uniforms: { title: 'Should Our School Have Uniforms?', by: 'A student opinion written for this lesson', lines: 1, paras: [['I believe our school should have uniforms.', 'One reason is that uniforms save time in the morning, because students do not have to choose clothes.', 'Another reason is that uniforms can help students feel equal, because everyone wears the same thing.', 'In a survey at our school, 60 percent of students said they worry about what to wear.', 'Some people think uniforms take away freedom.', 'However, students can still show their style with shoes, bags and hair.', 'For these reasons, uniforms are a good choice for our school.']] } },
    slides: [
      { type: 'title', say: 'Hi, it’s Mr. Echols. Today you will learn how to give your opinion in English and support it with reasons. This is called making an argument. Let’s practice.' },
      { n: 'Argument words', type: 'vocab', clip: 'words', h: 'Words for an argument', hl: H.vocab, words: v3, say: 'Here are eight words people use when they argue. Listen to each word, say it and read what it means.' },
      { n: 'Sentence frames', type: 'host', clip: 'strategy', h: 'Sentence frames for an argument', hl: { es: 'Modelos de oración para un argumento', fr: 'Modèles de phrases pour un argument', zh: '论证的句型', pt: 'Modelos de frase para um argumento' },
        cards: [['Claim', 'Say what you believe.', 'I believe ___ should ___.', { es: 'Afirmación: di lo que crees.', fr: 'Affirmation : dis ce que tu crois.', zh: '主张：说出你相信什么。', pt: 'Afirmação: diga o que você acredita.' }], ['Reasons', 'Say why, with “because.”', 'One reason is ___ because ___.', { es: 'Razones: di por qué, con “because”.', fr: 'Raisons : dis pourquoi, avec « because ».', zh: '理由：用 “because” 说明为什么。', pt: 'Razões: diga por quê, com “because”.' }], ['Other side', 'Show you understand the other opinion, then answer it.', 'Some people think ___. However, ___.', { es: 'El otro lado: muestra que entiendes la otra opinión y respóndela.', fr: 'L’autre point de vue : montre que tu comprends l’autre opinion, puis réponds.', zh: '另一方：表示你理解不同的观点，然后回应。', pt: 'O outro lado: mostre que entende a outra opinião e responda.' }]],
        aha: 'A strong argument has a claim, reasons, evidence and an answer to the other side.', ahaHL: { es: 'Un argumento fuerte tiene una afirmación, razones, evidencia y una respuesta al otro lado.', fr: 'Un bon argument a une affirmation, des raisons, des preuves et une réponse à l’autre point de vue.', zh: '有力的论证包括主张、理由、证据和对另一方的回应。', pt: 'Um argumento forte tem uma afirmação, razões, evidências e uma resposta ao outro lado.' },
        say: 'Here are the sentence frames for an argument. Start with your claim: I believe something should happen. Then give reasons with because: One reason is this, because of that. Then show you understand the other side: Some people think this. However, and give your answer. A strong argument has all of these parts.' },
      { n: 'Read', type: 'passage', h: 'Read the argument', passage: 'uniforms', tag: 'About 1 minute', p: 'Read the opinion. Find the claim and the reasons.', hl: H.read },
      { n: 'Label the parts', type: 'sort', scored: 1, h: 'What part of the argument is it?', hl: H.sort, p: 'Label each sentence.', cats: ['Claim', 'Reason or evidence', 'Other side'],
        items: [['I believe our school should have uniforms.', 0, '“I believe” shows the claim.'], ['Uniforms save time in the morning.', 1, 'This is a reason.'], ['Uniforms can help students feel equal.', 1, 'This is another reason.'], ['60 percent of students said they worry about what to wear.', 1, 'A number from a survey is evidence.'], ['Some people think uniforms take away freedom.', 2, '“Some people think” shows the other side.']],
        good: 'You found every part of the argument.', hint: 'Look for “I believe,” “One reason,” numbers, and “Some people think.”' },
      { n: 'Find the answer', type: 'tap', scored: 1, h: 'How does the writer answer the other side?', hl: H.tap, passage: 'uniforms', answer: [5], p: 'Tap the 1 sentence that answers the other side.',
        good: '“However” shows the writer is answering the other side: students can still show their style.', hint: 'Look for the word “However.”', reveal: 'Sentence 6 starts with “However” and answers the other side.' },
      { n: 'Build sentences', type: 'build', h: 'Build an argument sentence', hl: H.build, items: [
        { answer: 'I believe students should have more time for lunch.', hint: 'Start with “I believe.”' },
        { answer: 'One reason is that students need time to eat.', hint: 'Start with “One reason is.”' },
        { answer: 'Some people think lunch is long enough.', hint: 'Start with “Some people think.”' },
        { answer: 'However, many students are still hungry in class.', hint: 'Start with “However,”.' }] },
      { n: 'Say it', type: 'say', h: 'Say your opinion', hl: H.say, items: ['I believe our school should have a garden.', 'One reason is that students can learn about plants.', 'Some people think it costs too much.', 'However, families can donate seeds and tools.'] },
      { n: 'Check: evidence', type: 'choice', scored: 1, passage: 'uniforms', h: 'Which sentence is evidence, not just an opinion?', hl: H.choice, opts: [['I believe our school should have uniforms.', 0, 'That is the claim, an opinion.'], ['In a survey at our school, 60 percent of students said they worry about what to wear.', 1, 'Yes! A survey with a number is evidence.'], ['Uniforms are a good choice for our school.', 0, 'That is the writer’s opinion.']] },
      { n: 'Write', type: 'write', scored: 1, h: 'Write your argument', hl: H.write, p: 'Choose a topic: Should students have homework every night? Should phones be allowed at lunch? Write your argument with a claim, two reasons and an answer to the other side.',
        frame: 'I believe ___. One reason is ___ because ___. Another reason is ___. Some people think ___. However, ___.',
        checks: [{ label: 'Has a claim (I believe / I think / should)', test: has('I believe', 'I think', 'should') }, { label: 'Gives a reason with “because”', test: has('because') }, { label: 'Has a second reason', test: has('another reason', 'also', 'second', 'in addition') }, { label: 'Answers the other side (Some people… However…)', test: v => /some people|others/i.test(v) && /however|but/i.test(v) }, { label: 'At least 35 words', test: v => words(v) >= 35 }],
        sample: 'I believe phones should be allowed at lunch. One reason is that students can call their families because some parents work late. Another reason is that students can relax. Some people think phones stop students from talking. However, students can still talk to their friends and use their phones for a short time.' },
      { type: 'results', h: 'You made an argument in English!', quote: 'Claim, reasons with because, and “However” to answer the other side.', say: 'Fantastic work. You learned the words and sentence frames for an argument, and you wrote your own. You can use these frames in every class when you need to give your opinion. See you next time.' }
    ]
  }]
};
})();
