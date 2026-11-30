(() => {
const coach = { name: 'Mr. Bell, writing coach', skin: '#E2B48F', hair: '#6B4A2E', shirt: '#D93D52', style: 'short', glasses: 1 };
const C = (o) => Object.assign({ palette: 'wr', strand: 'Writing' }, o);
const ch = (h, opts, x = {}) => Object.assign({ n: x.n || 'Check', type: 'choice', scored: 1, h, opts }, x);
return [
C({
  slug: 'narrative-hooks', title: 'Hook, Line & Sinker: Narrative Openings', grade: 'Grade 6',
  kicker: 'Grade 6 · Writing · Narrative openings · About 10 minutes',
  sub: 'Help Kai write a first line that makes readers need to keep going.',
  passages: { opens: { title: 'Six ways to begin the same story', lines: 1, by: 'Openings written for this lesson', paras: [[
    'This is a story about my dog.', 'My dog, Biscuit, is brown and white, and he is three years old.', 'The day Biscuit ate my homework, he also saved my life.', '“Biscuit, drop it!” I yelled, but the sandwich was already gone.', 'Have you ever wondered what dogs dream about?', 'I am going to tell you about the time my dog ran away.']] } },
  slides: [
    { type: 'title' },
    { n: 'Meet Kai', type: 'scenario', h: 'Meet Kai', who: { name: 'Kai', skin: '#D9A47E', hair: '#1A1210', shirt: '#2D5BD3', style: 'short' },
      line: 'My story starts: “This is a story about my dog.” Is that okay?', coach: Object.assign({ line: 'It’s clear, but it won’t hook anyone. Let’s cast a better line.' }, coach), coachAt: 6,
      say: 'This is Kai. He is writing a story about his dog, and his first sentence is: This is a story about my dog. Mr. Bell says it is clear, but it will not hook a reader. Let’s find a better opening.' },
    { type: 'objectives', items: ['Recognize strong and weak openings', 'Use action, dialogue, mystery or a question to hook readers', 'Revise a flat first line'], standards: 'engage the reader by establishing a context and introducing a narrator (W.6.3a); use narrative techniques such as dialogue (W.6.3b)' },
    { n: 'Four hooks', type: 'teach', h: 'Four kinds of hooks', gap: 2, cards: [['Action', 'Start in the middle of something happening.', 'The gate was open, and Biscuit was gone.'], ['Dialogue', 'Start with someone talking.', '“Biscuit, drop it!”'], ['Mystery', 'Raise a question the reader needs answered.', 'He also saved my life.'], ['Question', 'Ask the reader something to wonder about.', 'What do dogs dream about?']], aha: 'Skip the announcement. Start where the story gets interesting.' },
    { type: 'passage', h: 'Read the openings', passage: 'opens', tag: 'About 1 minute', after: 'Which ones make you want to keep reading?' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Hook or no hook?', p: 'Label each opening.', cats: ['Hooks the reader', 'Doesn’t hook'],
      items: [['This is a story about my dog.', 1, 'It announces the topic instead of starting the story.'], ['My dog, Biscuit, is brown and white, and he is three years old.', 1, 'Plain description, with nothing to wonder about yet.'], ['The day Biscuit ate my homework, he also saved my life.', 0, 'A mystery: how did a dog save a life?'], ['“Biscuit, drop it!” I yelled, but the sandwich was already gone.', 0, 'Dialogue and action drop us into a scene.'], ['Have you ever wondered what dogs dream about?', 0, 'A question that invites the reader in.'], ['I am going to tell you about the time my dog ran away.', 1, 'Another announcement. Just start the story.']],
      good: 'You can tell a line that announces from a line that hooks.', hint: 'Does the line make you ask “What happens next?” If not, it doesn’t hook.' },
    { n: 'Pick the best two', type: 'tap', scored: 1, h: 'Pick the strongest hooks', passage: 'opens', answer: [2, 3], p: 'Tap the 2 openings that drop the reader into action or mystery.',
      good: 'Both put the reader right inside a moment that needs explaining.', hint: 'Look for a line with something happening, or a surprise.', reveal: 'The mystery line and the dialogue line are the strongest hooks.' },
    ch('Which revision of “I am going to tell you about the time my dog ran away” is strongest?', [['This story is about when my dog ran away.', 0, 'Still an announcement, just reworded.'], ['The gate was open, the leash was empty, and Biscuit was gone.', 1, 'It starts in the moment, with details that make readers worry.'], ['My dog ran away one time, and it was bad.', 0, 'It tells us it was bad instead of showing us.']], { n: 'Check: revise it' }),
    ch('Why does “The day Biscuit ate my homework, he also saved my life” work?', [['It is the longest opening.', 0, 'Length is not what makes a hook.'], ['It raises a question the reader wants answered.', 1, 'How does a homework-eating dog save a life? Readers have to find out.'], ['It tells the reader everything that happens.', 0, 'It works because it holds something back.']], { n: 'Check: why it works' }),
    { type: 'results', h: 'Kai is hooked!', quote: '“My new first line is: The gate was open, the leash was empty, and Biscuit was gone.”' }
  ]
}),
C({
  slug: 'informative-paragraphs', title: 'Explain It Clearly: Informative Paragraphs', grade: 'Grade 7',
  kicker: 'Grade 7 · Writing · Informative writing · About 10 minutes',
  sub: 'Help Bianca build an informative paragraph that stays focused from the first sentence to the last.',
  passages: { volc: { title: 'Bianca’s paragraph: How volcanoes form', by: 'A student draft written for this lesson', paras: [[
    'Volcanoes form where melted rock, called magma, rises toward Earth’s surface.', 'Many volcanoes form along the edges of tectonic plates, the giant slabs of rock that make up Earth’s outer layer.', 'When pressure builds up underground, magma can burst through the surface as lava, ash and gas.', 'My cousin visited Hawaii last summer and said the beaches were beautiful.', 'For example, Kīlauea in Hawaii has erupted many times, sending lava flows all the way to the ocean.', 'As a result, volcanoes can both destroy land and build new land.', 'Understanding how volcanoes work helps scientists warn people before an eruption.']] } },
  slides: [
    { type: 'title' },
    { n: 'Meet Bianca', type: 'scenario', h: 'Meet Bianca', who: { name: 'Bianca', skin: '#C68B59', hair: '#2B1B14', shirt: '#2D5BD3', style: 'puffs' },
      line: 'My paragraph has lots of facts. Why did I get “needs focus”?', coach: Object.assign({ line: 'Facts are great. Let’s make sure every one does a job.' }, coach), coachAt: 6,
      say: 'This is Bianca. Her paragraph about volcanoes has lots of facts, but her teacher wrote “needs focus.” Mr. Bell says every sentence needs a job. Let’s check hers.' },
    { type: 'objectives', items: ['Identify a topic sentence, supporting details and a conclusion', 'Spot a sentence that wanders off topic', 'Use transitions to connect ideas'], standards: 'write informative texts with relevant facts, transitions and a concluding statement (W.7.2)' },
    { n: 'Parts of a paragraph', type: 'teach', h: 'Every sentence has a job', gap: 2, cards: [['Topic sentence', 'States the main idea the paragraph will explain.'], ['Supporting details', 'Facts, definitions and examples that explain the main idea.'], ['Transitions', 'Words like “for example” and “as a result” that connect ideas.'], ['Concluding sentence', 'Wraps up and shows why the idea matters.']], aha: 'If a sentence doesn’t support the topic sentence, it doesn’t belong.' },
    { type: 'passage', h: 'Read Bianca’s paragraph', passage: 'volc', tag: 'About 1 minute', after: 'Does every sentence explain how volcanoes form?' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'What job does it do?', p: 'Label each sentence from the paragraph.', cats: ['Topic sentence', 'Supporting detail', 'Off topic', 'Concluding sentence'],
      items: [['Volcanoes form where melted rock, called magma, rises toward Earth’s surface.', 0, 'It states the main idea.'], ['Many volcanoes form along the edges of tectonic plates.', 1, 'A fact that explains where volcanoes form.'], ['When pressure builds up, magma can burst through the surface.', 1, 'Explains how an eruption happens.'], ['My cousin visited Hawaii and said the beaches were beautiful.', 2, 'About a trip, not about how volcanoes form.'], ['For example, Kīlauea has erupted many times.', 1, 'An example that supports the idea.'], ['Understanding how volcanoes work helps scientists warn people.', 3, 'Wraps up and explains why it matters.']],
      good: 'Now every sentence has a clear job, and one sentence doesn’t have a job at all.', hint: 'Ask: Does it state the main idea, explain it, wrap it up, or wander away?' },
    { n: 'Find the transitions', type: 'tap', scored: 1, h: 'Find the transitions', passage: 'volc', answer: [4, 5], p: 'Tap the 2 sentences that begin with a transition.',
      good: '“For example” introduces an example, and “As a result” shows an effect.', hint: 'Look at the first words of each sentence.', reveal: '“For example” and “As a result” are the transitions.' },
    ch('Which sentence should Bianca cut?', [['Volcanoes form where melted rock rises toward Earth’s surface.', 0, 'That is her topic sentence. She needs it.'], ['My cousin visited Hawaii last summer and said the beaches were beautiful.', 1, 'It mentions Hawaii, but it is about beaches and a trip, not how volcanoes form.'], ['As a result, volcanoes can both destroy land and build new land.', 0, 'This explains an effect of eruptions, so it supports the topic.']], { n: 'Check: cut it' }),
    ch('What makes the first sentence a strong topic sentence?', [['It is the shortest sentence.', 0, 'Length doesn’t matter. Its job does.'], ['It states the main idea that the whole paragraph explains.', 1, 'Every other sentence connects back to it.'], ['It mentions Hawaii.', 0, 'It doesn’t mention Hawaii. It states the main idea.']], { n: 'Check: topic sentence' }),
    { type: 'results', h: 'Bianca’s paragraph is focused!', quote: '“Every sentence has a job now, and the beach sentence didn’t have one.”' }
  ]
}),
C({
  slug: 'transitions-in-argument', title: 'Connect the Dots: Transitions in Argument', grade: 'Grade 8',
  kicker: 'Grade 8 · Writing · Argument · About 10 minutes',
  sub: 'Help Jamal connect his reasons so his argument flows instead of sounding choppy.',
  passages: { garden: { title: 'Jamal’s argument: A school garden', by: 'A student draft written for this lesson', paras: [[
    'Our school should build a garden behind the gym.', 'For instance, science classes could study plant growth firsthand.', 'In addition, the vegetables could be served in the cafeteria.', 'Some people argue that a garden would cost too much.', 'However, local businesses have already offered to donate seeds and tools.', 'Therefore, a garden would give students hands-on learning at little cost to the school.']] } },
  slides: [
    { type: 'title' },
    { n: 'Meet Jamal', type: 'scenario', h: 'Meet Jamal', who: { name: 'Jamal', skin: '#5C3A24', hair: '#120B07', shirt: '#2D5BD3', style: 'short' },
      line: 'My reasons are good, but my teacher says my argument sounds choppy.', coach: Object.assign({ line: 'Your ideas need bridges. That’s what transitions are for.' }, coach), coachAt: 6,
      say: 'This is Jamal. His argument has good reasons, but his teacher says it sounds choppy. Mr. Bell says his ideas need bridges between them, and that is what transitions do.' },
    { type: 'objectives', items: ['Sort transitions by what they do', 'Choose a transition that fits the relationship between ideas', 'Use transitions to answer a counterclaim'], standards: 'use words, phrases and clauses to create cohesion and clarify relationships among claims, reasons and evidence (W.8.1c)' },
    { n: 'Transition jobs', type: 'teach', h: 'Every transition has a job', gap: 2, cards: [['Add', 'Adds another reason.', 'in addition, furthermore, also'], ['Example', 'Introduces evidence or an example.', 'for instance, for example'], ['Contrast', 'Turns to the other side or answers it.', 'however, on the other hand'], ['Result', 'Shows what follows.', 'therefore, as a result']], aha: 'Pick the transition that matches how two ideas connect.' },
    { type: 'passage', h: 'Read Jamal’s revised argument', passage: 'garden', tag: 'About 1 minute', after: 'Notice how each transition links one idea to the next.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'What job does it do?', p: 'Label each transition.', cats: ['Add', 'Example', 'Contrast', 'Result'],
      items: [['Furthermore', 0, 'Adds another point.'], ['For instance', 1, 'Introduces an example.'], ['However', 2, 'Turns to a different side.'], ['Therefore', 3, 'Shows a conclusion or result.'], ['On the other hand', 2, 'Presents a contrasting view.'], ['As a result', 3, 'Shows an effect.']],
      good: 'You know what each transition signals to a reader.', hint: 'Ask: Does it add, give an example, turn, or show a result?' },
    { n: 'Find the support', type: 'tap', scored: 1, h: 'Find the supporting transitions', passage: 'garden', answer: [1, 2], p: 'Tap the 2 sentences whose transitions add support to Jamal’s claim.',
      good: '“For instance” and “In addition” both build up his case.', hint: 'Look for transitions that add an example or another reason.', reveal: '“For instance” and “In addition” add support to the claim.' },
    ch('Which transition best fills the blank? “Gardens teach responsibility. ___, students must water the plants every day.”', [['However', 0, 'Nothing is being contrasted here.'], ['For example', 1, 'Watering every day is an example of responsibility.'], ['Therefore', 0, 'The second sentence is an example, not a result.'], ['On the other hand', 0, 'There is no opposite side here.']], { n: 'Check: fill the blank' }),
    ch('Which transition best fills the blank? “The garden will need care over the summer. ___, parent volunteers have signed up to help.”', [['Therefore', 0, 'Volunteers signing up is not caused by the need. It answers the concern.'], ['However', 1, 'It turns from a concern to its answer.'], ['For example', 0, 'Volunteers are not an example of summer care being needed.'], ['Similarly', 0, 'The second idea is not similar. It answers the first.']], { n: 'Check: answer the concern' }),
    { type: 'results', h: 'Jamal’s argument flows!', quote: '“My reasons were fine. They just needed bridges.”' }
  ]
}),
C({
  slug: 'counterclaims-and-rebuttals', title: 'The Other Side: Counterclaims & Rebuttals', grade: 'Grade 10',
  kicker: 'Grade 10 · Writing · Argument · About 12 minutes',
  sub: 'Help Elena make her argument stronger by taking the other side seriously.',
  passages: { phones: { title: 'Elena’s paragraph: Phones at lunch', by: 'A student draft written for this lesson', paras: [[
    'Our school should allow students to use phones during lunch.', 'Some people argue that phones keep students from talking to each other.', 'This concern deserves attention, since face-to-face conversation builds friendships.', 'However, phones also let students check assignments, contact family and finish group work.', 'A lunch-only rule would give students that access while keeping phones out of class time.', 'Therefore, allowing phones at lunch balances connection with responsibility.']] } },
  slides: [
    { type: 'title' },
    { n: 'Meet Elena', type: 'scenario', h: 'Meet Elena', who: { name: 'Elena', skin: '#E8B98F', hair: '#3A2516', shirt: '#2D5BD3', style: 'long' },
      line: 'Why should I mention the other side? Won’t that weaken my argument?', coach: Object.assign({ line: 'Ignoring it is what weakens you. Answering it makes you convincing.' }, coach), coachAt: 6,
      say: 'This is Elena. She worries that mentioning the other side will weaken her argument. Mr. Bell explains that answering it fairly is what makes an argument convincing.' },
    { type: 'objectives', items: ['Identify claim, counterclaim, concession and rebuttal', 'Choose a fair counterclaim', 'Explain why rebuttals persuade skeptical readers'], standards: 'develop claims and counterclaims fairly, supplying evidence for each while pointing out strengths and limitations (W.9-10.1b)' },
    { n: 'Answering the other side', type: 'teach', h: 'Answering the other side', gap: 2, cards: [['Counterclaim', 'The strongest point someone who disagrees would make.'], ['Concession', 'Admitting what is fair or true about that point.'], ['Rebuttal', 'Explaining why your claim still holds.'], ['Avoid the straw man', 'Don’t argue against a weak, silly version of the other side.']], aha: 'Take on the other side’s best point, not its worst.' },
    { type: 'passage', h: 'Read Elena’s paragraph', passage: 'phones', tag: 'About 1 minute', after: 'Find where she turns to the other side, and where she answers it.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Label her moves', p: 'Choose the job each sentence does.', cats: ['Claim', 'Counterclaim', 'Concession', 'Rebuttal'],
      items: [['Our school should allow students to use phones during lunch.', 0, 'Her position.'], ['Some people argue that phones keep students from talking to each other.', 1, 'The other side’s point.'], ['This concern deserves attention, since face-to-face conversation builds friendships.', 2, 'She admits the point has value.'], ['However, phones also let students check assignments and contact family.', 3, 'She answers the concern.'], ['A lunch-only rule would keep phones out of class time.', 3, 'More of her answer: a limit that addresses the worry.']],
      good: 'Elena’s paragraph has every move of a fair, convincing argument.', hint: 'Ask: Is it her position, the other side, an admission, or her answer?' },
    { n: 'Find the concession', type: 'tap', scored: 1, h: 'Find the concession', passage: 'phones', answer: [2], p: 'Tap the sentence where Elena admits the other side has a fair point.',
      good: 'Admitting that conversation matters makes Elena sound fair, which makes readers more likely to trust her.', hint: 'Look right after the counterclaim, before “However.”', reveal: 'Sentence 3 is the concession: she agrees the concern deserves attention.' },
    ch('Which counterclaim is the strongest and fairest to include?', [['Some people just hate fun.', 0, 'This is a straw man. No one will be persuaded by beating it.'], ['Phones at lunch could make it harder for new students to make friends.', 1, 'It is a real, reasonable concern, so answering it shows real strength.'], ['Teachers are against everything students like.', 0, 'This attacks people rather than stating a real point.']], { n: 'Check: fair counterclaim' }),
    ch('Why include a counterclaim at all?', [['To fill space in the essay.', 0, 'It does a job: it wins over doubters.'], ['It shows you understand the issue and makes your argument more convincing to readers who disagree.', 1, 'Skeptical readers listen when they see their concern taken seriously.'], ['To switch to the other side.', 0, 'You keep your claim. You just answer the other side.']], { n: 'Check: why it matters' }),
    { type: 'results', h: 'Elena’s argument is stronger!', quote: '“Answering the other side didn’t weaken my argument. It made people trust it.”' }
  ]
}),
C({
  slug: 'synthesis-essay-planning', title: 'Many Voices: Planning a Synthesis Essay', grade: 'Grade 12',
  kicker: 'Grade 12 · Writing · Research and synthesis · About 12 minutes',
  sub: 'Help Noor combine several sources into one argument instead of summarizing them one by one.',
  passages: { lib: { title: 'Sources on the library question', lines: 1, by: 'Sources written for this lesson. The town is made up.', paras: [[
    '<b>Source A (town budget report):</b> Renovating the current library would cost about half as much as building a new one.',
    '<b>Source B (resident survey):</b> Most residents said they want more study rooms and longer hours.',
    '<b>Source C (head librarian):</b> “Our building has no room to add study spaces, no matter how we rearrange.”',
    '<b>Source D (architect’s letter):</b> A renovation could add a second floor, though construction would close the library for a year.',
    '<b>Source E (anonymous blog):</b> Libraries are boring and nobody goes anymore.']] } },
  slides: [
    { type: 'title' },
    { n: 'Meet Noor', type: 'scenario', h: 'Meet Noor', who: { name: 'Noor', skin: '#B98563', hair: '#1A1210', shirt: '#2D5BD3', style: 'long', glasses: 1 },
      line: 'My essay summarizes Source A, then B, then C… Isn’t that synthesis?', coach: Object.assign({ line: 'That’s a book report times five. Synthesis puts the sources in conversation.' }, coach), coachAt: 6,
      say: 'This is Noor. Her essay summarizes each source one at a time. Mr. Bell explains that synthesis means putting sources in conversation to support her own claim. Let’s plan it.' },
    { type: 'objectives', items: ['Group sources by the position they support', 'Find sources that conflict', 'Write a sentence that synthesizes several sources'], standards: 'gather relevant information from multiple sources, assess their strengths and limitations, and integrate information (W.11-12.8); conduct research synthesizing multiple sources (W.11-12.7)' },
    { n: 'What synthesis means', type: 'teach', h: 'What synthesis means', cards: [['Your claim leads', 'Sources support <b>your</b> argument. They don’t replace it.'], ['Sources talk to each other', 'Show where they agree, conflict or build on one another.'], ['Weigh credibility', 'Strong sources carry more weight. Weak ones are left out or answered.']], aha: 'Not “Source A says… Source B says…” but “Although A shows…, C suggests…”' },
    { type: 'passage', h: 'Read the sources', passage: 'lib', tag: 'About 2 minutes', after: 'The question: Should the town renovate its library or build a new one?' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Which side does it support?', p: 'Label each source.', cats: ['Supports renovating', 'Supports building new', 'Weak source'],
      items: [['Source A: renovation costs about half as much', 0, 'Lower cost is a reason to renovate.'], ['Source C: no room to add study spaces', 1, 'If the building can’t fit study rooms, a new one may be needed.'], ['Source D: a renovation could add a second floor', 0, 'It answers the space problem without a new building.'], ['Source E: libraries are boring and nobody goes', 2, 'Anonymous opinion with no evidence.']],
      good: 'You grouped sources by what they support, and set aside the weak one.', hint: 'Ask: Does it make renovating look better, building new look better, or is it not credible?' },
    { n: 'Find the conflict', type: 'tap', scored: 1, h: 'Find the conflict', passage: 'lib', answer: [2, 3], p: 'Tap the 2 sources that disagree and need to be weighed against each other.',
      good: 'The librarian says there’s no room, and the architect says a second floor could make room. A strong essay weighs them.', hint: 'Look for two sources that make opposite claims about space.', reveal: 'Sources C and D conflict about whether the building can make room for study spaces.' },
    ch('Which sentence best synthesizes the sources?', [['Source A says renovating costs less. Source B says people want study rooms.', 0, 'This lists sources one by one without connecting them to a claim.'], ['Although renovating would cost half as much (Source A), the librarian’s point that the building can’t fit study rooms (Source C) suggests only a new library would meet residents’ top request (Source B).', 1, 'It connects three sources into one argument and makes a claim.'], ['Libraries are important, and everyone should use them.', 0, 'This is an opinion that uses no sources.']], { n: 'Check: synthesize' }),
    ch('What should Noor do with Source E?', [['Quote it as her main evidence.', 0, 'An anonymous opinion with no evidence is the weakest source here.'], ['Leave it out, or mention it only as a weak view that the survey (Source B) contradicts.', 1, 'Weak sources don’t earn weight. If used, they are answered.'], ['Treat it as equal to the budget report.', 0, 'Sources are not equal. Credibility matters.']], { n: 'Check: weak sources' }),
    { type: 'results', h: 'Noor’s sources are talking!', quote: '“My claim leads, and the sources argue it with me, even the ones that disagree.”' }
  ]
})
];
})()
