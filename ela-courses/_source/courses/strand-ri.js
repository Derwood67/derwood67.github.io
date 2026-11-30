(() => {
const coach = { name: 'Ms. Adeyemi, ELA teacher', skin: '#6B4329', hair: '#1A110B', shirt: '#8C2F39', style: 'bun', glasses: 1 };
const C = (o) => Object.assign({ palette: 'ri', strand: 'Reading Informational Text' }, o);
const ch = (h, opts, x = {}) => Object.assign({ n: x.n || 'Check', type: 'choice', scored: 1, h, opts }, x);
return [
C({
  slug: 'central-idea-and-summary', title: 'The Heart of It: Central Idea & Summary', grade: 'Grade 6',
  kicker: 'Grade 6 · Reading Informational Text · Central idea · About 10 minutes',
  sub: 'Help Malik find the central idea of an article and write a summary that is short, accurate and free of opinions.',
  passages: { bees: { title: 'Why Bees Dance', by: 'An informational article written for this lesson', paras: [
    ['Honeybees can’t draw maps, but they can dance them.', 'When a forager bee finds a patch of flowers, she returns to the hive and performs a “waggle dance” on the honeycomb.', 'The direction of her waggle shows the direction of the food compared to the sun.', 'The length of the waggle shows how far away the food is: the longer the waggle, the longer the trip.'],
    ['Other bees crowd around, follow her movements, and then fly off to find the flowers.', 'Scientist Karl von Frisch spent years decoding this dance, and in 1973 he shared a Nobel Prize for his work on animal behavior.', 'Thanks to his research, we know that a tiny insect can give other bees surprisingly precise directions.']] } },
  slides: [
    { type: 'title' },
    { n: 'Meet Malik', type: 'scenario', h: 'Meet Malik', who: { name: 'Malik', skin: '#5C3A24', hair: '#120B07', shirt: '#8C2F39', style: 'short' },
      line: 'My summary is done! I wrote down every sentence.', coach: Object.assign({ line: 'That’s a copy, not a summary. Let’s find the heart of it.' }, coach), coachAt: 6,
      say: 'This is Malik. He was asked to summarize an article, so he copied down every sentence. Ms. Adeyemi explains that a summary is short and focuses on the central idea. Let’s find the heart of the article.' },
    { type: 'objectives', items: ['Find the central idea of an informational text', 'Tell supporting details from details that don’t belong', 'Choose a short, objective summary'], standards: 'determine a central idea and provide a summary distinct from personal opinions (RI.6.2)' },
    { n: 'Central idea and summary', type: 'teach', h: 'Central idea and summary', cards: [['Central idea', 'The most important point the whole text makes.', 'Bees use a dance to share where food is.'], ['Supporting details', 'Facts and examples that explain or prove the central idea.', 'The waggle’s length shows distance.'], ['Objective summary', 'A few sentences in your own words: central idea plus key details, with <b>no opinions</b>.', 'Not: “Bees are amazing!”']], aha: 'A summary is shorter than the text and leaves you out of it.' },
    { type: 'passage', h: 'Read the article', passage: 'bees', tag: 'About 2 minutes', after: 'As you read, ask: What is the one big point here?' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Central idea, detail or doesn’t belong?', p: 'Label each statement for a summary of “Why Bees Dance.”', cats: ['Central idea', 'Supporting detail', 'Doesn’t belong'],
      items: [['Honeybees use a dance to tell other bees where to find food.', 0, 'This is the big point of the whole article.'], ['The direction of the waggle shows the direction of the food.', 1, 'It explains how the dance works.'], ['The length of the waggle shows the distance.', 1, 'Another detail about how the dance works.'], ['Bees are the coolest insects in the world.', 2, 'This is an opinion. Summaries stay objective.'], ['Karl von Frisch figured out what the dance means.', 1, 'It supports the idea by explaining how we know.'], ['I got stung by a bee at a picnic once.', 2, 'A personal story does not belong in a summary.']],
      good: 'You can separate the big idea, the details that support it, and the things a summary should leave out.', hint: 'Ask: Is it the main point, a fact that explains it, or an opinion or personal story?' },
    { n: 'Find the central idea', type: 'tap', scored: 1, h: 'Find the central idea', passage: 'bees', need: 1, answer: [0, 6], p: 'Tap the sentence that best states the central idea of the whole article.',
      good: 'This sentence sums up the whole article: bees share directions to food through their dance.', hint: 'Look at the very beginning or the very end, where authors often state the big idea.', reveal: 'The first and last sentences both state the central idea: bees dance to share directions.' },
    ch('Which is the best objective summary?', [['Bees are amazing, and everyone should protect them because their dances are so cool.', 0, 'This is mostly opinion and leaves out how the dance works.'], ['Honeybees perform a waggle dance that shows other bees the direction and distance of food, a code that scientist Karl von Frisch figured out.', 1, 'It is short, accurate and objective, and it includes the central idea and key details.'], ['A bee finds flowers. She goes back. She dances. Other bees watch. They fly away. A scientist won a prize in 1973.', 0, 'This lists events without explaining the central idea.']], { n: 'Check: the summary' }),
    ch('Why doesn’t “I think bees are the smartest animals” belong in a summary?', [['It is too long.', 0, 'Length is not the problem. The problem is whose idea it is.'], ['It is the reader’s opinion, and a summary should only report what the text says.', 1, 'An objective summary leaves out personal opinions.'], ['It is not about bees.', 0, 'It is about bees, but it is an opinion, not a point the article makes.']], { n: 'Check: objective' }),
    { type: 'results', h: 'Malik found the heart of it!', quote: '“A summary is the central idea and a few key details, in my words, with my opinions left out.”' }
  ]
}),
C({
  slug: 'text-structure-blueprints', title: 'Blueprints: Text Structure', grade: 'Grade 7',
  kicker: 'Grade 7 · Reading Informational Text · Text structure · About 10 minutes',
  sub: 'Help Sofia see the blueprint behind an informational article.',
  passages: { heat: { title: 'Cooling the City', by: 'An informational article written for this lesson', paras: [
    ['On summer afternoons, some city neighborhoods can be several degrees hotter than nearby parks.', 'This happens because dark roads and roofs soak up sunlight and release it as heat.', 'Neighborhoods with few trees have little shade to block that sunlight.'],
    ['To solve this problem, many cities have started planting trees along streets and painting roofs in light colors that reflect the sun.', 'Shade from trees cools the surfaces beneath them, and lighter roofs stay cooler than dark ones.', 'These changes take time, but they can make summers safer for the people who live there.']] } },
  slides: [
    { type: 'title' },
    { n: 'Meet Sofia', type: 'scenario', h: 'Meet Sofia', who: { name: 'Sofia', skin: '#D9A47E', hair: '#2B1B14', shirt: '#8C2F39', style: 'long' },
      line: 'Every article looks the same to me. It’s just facts.', coach: Object.assign({ line: 'Every article has a blueprint. Find it, and the facts fall into place.' }, coach), coachAt: 6,
      say: 'This is Sofia. To her, every article is just a list of facts. Ms. Adeyemi explains that authors organize facts with a structure, like a blueprint. Let’s learn to spot it.' },
    { type: 'objectives', items: ['Identify four common text structures', 'Use signal words to spot a structure', 'Explain how a structure helps an author’s purpose'], standards: 'analyze the structure an author uses to organize a text (RI.7.5)' },
    { n: 'Four blueprints', type: 'teach', h: 'Four blueprints', gap: 2, cards: [['Chronological', 'Events in time order.', 'first, next, then, in 1903'], ['Compare & contrast', 'How things are alike and different.', 'both, unlike, however'], ['Cause & effect', 'Why something happens and what results.', 'because, so, as a result'], ['Problem & solution', 'A problem and ways to fix it.', 'to solve this, one answer is']], aha: 'Signal words are clues to the blueprint.' },
    { type: 'passage', h: 'Read the article', passage: 'heat', tag: 'About 1 minute', after: 'As you read, look for signal words.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Name the structure', p: 'Label each short passage.', cats: ['Chronological', 'Compare & contrast', 'Cause & effect', 'Problem & solution'],
      items: [['First the eggs hatch. Next, the tadpoles grow legs. Finally, they become frogs.', 0, '“First,” “next” and “finally” show time order.'], ['Unlike alligators, crocodiles have narrow, pointed snouts.', 1, '“Unlike” signals a contrast.'], ['Because the river flooded, farmers lost their crops.', 2, '“Because” links a cause to its effect.'], ['The library was too crowded, so the town built a second branch.', 3, 'A problem (too crowded) and a fix (a new branch).'], ['Both tablets and laptops run apps, but only laptops have built-in keyboards.', 1, '“Both” and “but” compare two things.'], ['In 1903, the Wright brothers flew. By 1927, Charles Lindbergh flew alone across the Atlantic.', 0, 'Dates in order show a chronological structure.']],
      good: 'Signal words led you to each blueprint.', hint: 'Find the signal word in each one: time words, “unlike/both,” “because/so,” or a problem and a fix.' },
    { n: 'Find the turn', type: 'tap', scored: 1, h: 'Find the solution', passage: 'heat', answer: [3], p: 'Tap the sentence where the article turns from the problem to a solution.',
      good: '“To solve this problem” signals the turn from problem to solution.', hint: 'Look for a signal phrase that names a fix.', reveal: '“To solve this problem” is the turning point of the article.' },
    ch('What is the overall structure of “Cooling the City”?', [['Chronological', 0, 'The article is not organized by time order.'], ['Problem & solution', 1, 'It explains a problem (hot neighborhoods) and then solutions (trees and light roofs). The cause-and-effect sentences explain the problem.'], ['Compare & contrast', 0, 'It mentions parks, but it does not mainly compare two things.']], { n: 'Check: overall structure' }),
    ch('Which set of signal words points to cause and effect?', [['first, next, finally', 0, 'Those words show time order.'], ['because, so, as a result', 1, 'These words connect causes to effects.'], ['both, unlike, similarly', 0, 'Those words compare and contrast.']], { n: 'Check: signal words' }),
    { type: 'results', h: 'Sofia sees the blueprint!', quote: '“The article names a problem, explains its causes, then gives solutions. The structure fits the purpose.”' }
  ]
}),
C({
  slug: 'conflicting-accounts', title: 'Two Sides, One Story: Conflicting Accounts', grade: 'Grade 8',
  kicker: 'Grade 8 · Reading Informational Text · Comparing accounts · About 10 minutes',
  sub: 'Help Andre compare two accounts of the same event and figure out why they disagree.',
  passages: { skate: { title: 'Two accounts of the skate park vote', by: 'Both accounts were written for this lesson. The town is made up.', paras: [
    ['<b>Account 1 (student newspaper):</b> On Tuesday, the town council voted 4–1 to build a skate park behind the library.', 'More than 60 students packed the meeting, and many spoke about needing a safe place to skate.', 'Council members praised the students for their respectful, well-prepared speeches.', 'Construction will begin in the spring.'],
    ['<b>Account 2 (letter from a neighbor):</b> On Tuesday, the council rushed through a vote to put a skate park behind the library.', 'A crowd of teenagers filled the room, and neighbors who worried about noise barely had a chance to speak.', 'The vote was 4–1, with the lone no vote coming from the member who represents our street.', 'No one has explained who will pay to clean up the area.']] } },
  slides: [
    { type: 'title' },
    { n: 'Meet Andre', type: 'scenario', h: 'Meet Andre', who: { name: 'Andre', skin: '#7A4B2F', hair: '#120B07', shirt: '#8C2F39', style: 'short' },
      line: 'These two stories don’t match. One of them must be lying.', coach: Object.assign({ line: 'Maybe. Or maybe they chose different facts and different words. Let’s check.' }, coach), coachAt: 6,
      say: 'This is Andre. He read two accounts of the same town meeting, and since they do not match, he thinks one must be lying. Ms. Adeyemi suggests that the writers may have chosen different facts and different words. Let’s compare them.' },
    { type: 'objectives', items: ['Find facts two accounts agree on', 'Spot details only one account includes', 'Explain how a writer’s view shapes an account'], standards: 'analyze cases in which two texts provide conflicting information on the same topic (RI.8.9)' },
    { n: 'Comparing accounts', type: 'teach', h: 'How to compare accounts', cards: [['Shared facts', 'Details both accounts report. These are most likely accurate.', 'The vote was 4–1.'], ['Selected details', 'Facts only one writer chose to include.', 'Who will pay for cleanup?'], ['Word choice', 'Words that show the writer’s view of the same fact.', '“voted” vs. “rushed through”']], aha: 'Different isn’t always dishonest. Ask what each writer chose and why.' },
    { type: 'passage', h: 'Read both accounts', passage: 'skate', tag: 'About 2 minutes', after: 'As you read, notice what each writer chose to include.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Who reports it?', p: 'Label each detail.', cats: ['Both accounts', 'Only Account 1', 'Only Account 2'],
      items: [['The council voted 4–1.', 0, 'Both report the same vote count.'], ['The skate park will be behind the library.', 0, 'Both name the same location.'], ['The vote happened on Tuesday.', 0, 'Both give the same day.'], ['The students’ speeches were respectful and well prepared.', 1, 'Only the student newspaper says this.'], ['Neighbors barely had a chance to speak.', 2, 'Only the neighbor’s letter says this.'], ['No one has explained who will pay for cleanup.', 2, 'Only the neighbor raises this concern.']],
      good: 'The accounts agree on the basic facts and differ on what they emphasize.', hint: 'Check each detail against both accounts. Is it in one, or both?' },
    { n: 'Find the slant', type: 'tap', scored: 1, h: 'Find the slant', passage: 'skate', need: 2, answer: [2, 4, 5], p: 'Tap 2 sentences where word choice shows a writer’s view of the event.',
      good: 'Words like “praised,” “rushed through” and “barely had a chance” show how each writer feels about the same meeting.', hint: 'Look for words that judge the event, not just report it.', reveal: 'The green sentences use judging words: “praised,” “rushed through,” “barely had a chance.”' },
    ch('Why are the two accounts so different?', [['One writer must be making up the vote.', 0, 'Both report the same vote, day and place. The basic facts match.'], ['Each writer’s perspective shaped which details they included and how they described them.', 1, 'Students and neighbors cared about different parts of the same meeting.'], ['The meeting happened twice.', 0, 'Both describe the same Tuesday vote.']], { n: 'Check: why they differ' }),
    ch('What is the best way to get a fuller picture of the meeting?', [['Trust the account you agree with.', 0, 'That only confirms what you already think.'], ['Compare both, note the facts they share, and check another source, like the meeting minutes.', 1, 'Shared facts plus an extra source give the most reliable picture.'], ['Ignore both accounts.', 0, 'Both contain useful facts. The skill is weighing them.']], { n: 'Check: next steps' }),
    { type: 'results', h: 'Andre sees both sides!', quote: '“Nobody lied about the vote. They each chose different details and different words.”' }
  ]
}),
C({
  slug: 'claim-check-evaluating-a-speech', title: 'Claim Check: Evaluating a Speech', grade: 'Grade 9',
  kicker: 'Grade 9 · Reading Informational Text · Evaluating arguments · About 12 minutes',
  sub: 'Help Hannah judge a campaign speech by its reasons, not by how confident it sounds.',
  passages: { speech: { title: 'Campaign speech for class president', by: 'Written for this lesson. The candidate and school are made up.', paras: [[
    'Fellow students, I am running for class president because our school deserves better lunches.',
    'Last year, cafeteria food waste dropped by a third after the school added a salad bar, which shows that students choose healthy food when it is offered.',
    'Everyone I know is voting for me, so you should too.',
    'My opponent can’t even keep his locker clean, so how could he run a student council?',
    'Since the new principal arrived, test scores went up, which proves that new leadership always works.',
    'If you elect me, I will survey every grade and bring the results to the cafeteria staff within a month.']] } },
  slides: [
    { type: 'title' },
    { n: 'Meet Hannah', type: 'scenario', h: 'Meet Hannah', who: { name: 'Hannah', skin: '#F1C7A1', hair: '#5A3A22', shirt: '#2F5D50', style: 'long', glasses: 1 },
      line: 'He sounds so confident. His argument must be strong.', coach: Object.assign({ line: 'Confidence isn’t evidence. Let’s check each reason.' }, coach), coachAt: 6,
      say: 'This is Hannah. She heard a campaign speech that sounded confident, so she assumed the argument was strong. Ms. Adeyemi reminds her that confidence is not evidence. Let’s check each reason.' },
    { type: 'objectives', items: ['Tell sound reasoning from faulty reasoning', 'Name three common fallacies', 'Revise a faulty claim to make it fair'], standards: 'evaluate the argument and claims in a text, assessing whether reasoning is valid and evidence relevant and sufficient (RI.9-10.8)' },
    { n: 'Faulty reasoning', type: 'teach', h: 'Three fallacies to catch', cards: [['Bandwagon', '“Everyone is doing it, so you should too.”', 'Popularity is not proof.'], ['Personal attack', 'Attacking the person instead of their ideas.', 'A messy locker says nothing about leadership.'], ['Faulty cause', 'Assuming one thing caused another just because it came first.', '“Scores rose after X, so X caused it.”']], aha: 'Sound reasoning uses relevant evidence that actually supports the claim.' },
    { type: 'passage', h: 'Read the speech', passage: 'speech', tag: 'About 1 minute', after: 'As you read, ask of each sentence: Is this a good reason?' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Sound or faulty?', p: 'Label the reasoning in each line.', cats: ['Sound reasoning', 'Bandwagon', 'Personal attack', 'Faulty cause'],
      items: [['Food waste dropped by a third after a salad bar was added.', 0, 'Relevant evidence that connects to his claim about lunches.'], ['Everyone I know is voting for me, so you should too.', 1, 'Popularity is not a reason.'], ['My opponent can’t even keep his locker clean.', 2, 'It attacks the person, not his ideas.'], ['Test scores rose after the new principal arrived, which proves new leadership always works.', 3, 'One result does not prove a cause, and “always” overreaches.'], ['I will survey every grade within a month.', 0, 'A specific, checkable plan.'], ['Everybody already agrees the old lunches were terrible.', 1, 'Another appeal to what “everybody” thinks.']],
      good: 'You can separate the reasons that hold up from the ones that just sound good.', hint: 'Ask: Does this give evidence about lunches, or does it lean on popularity, insults or a shaky cause?' },
    { n: 'Find the support', type: 'tap', scored: 1, h: 'Find the strong support', passage: 'speech', answer: [1, 5], p: 'Tap the 2 sentences that give relevant support for his claim about lunches.',
      good: 'The salad bar data and the survey plan both connect directly to better lunches.', hint: 'Look for evidence and plans about food, not about popularity or people.', reveal: 'The salad bar evidence and the survey plan are the only sound support.' },
    ch('Which revision fixes the faulty cause in sentence 5?', [['Since the new principal arrived, everything at school has improved.', 0, 'This makes the claim even broader.'], ['Test scores rose after the new principal arrived; new leadership may be one reason, along with others.', 1, 'It reports the fact without claiming one cause or saying “always.”'], ['The new principal is the best principal ever.', 0, 'This is an opinion, not a fair claim.']], { n: 'Check: revise it' }),
    ch('Why do faulty reasons weaken the whole speech?', [['They make it too short.', 0, 'Length is not the issue. Trust is.'], ['Listeners who notice them start to doubt the sound reasons too.', 1, 'One weak argument can make an audience question everything else.'], ['They are against school rules.', 0, 'The problem is logic, not rules.']], { n: 'Check: the effect' }),
    { type: 'results', h: 'Hannah checked the claims!', quote: '“Two of his reasons were strong. The rest only sounded strong.”' }
  ]
}),
C({
  slug: 'founding-words', title: 'Founding Words: The Declaration of Independence', grade: 'Grade 10',
  kicker: 'Grade 10 · Reading Informational Text · Seminal documents · About 12 minutes',
  sub: 'Help Carlos see the argument built into the most famous sentences of the Declaration of Independence.',
  passages: { decl: { title: 'From the Declaration of Independence', by: 'Second Continental Congress · July 4, 1776 · Public domain · Line breaks added; [ . . . ] marks omitted text', omit: 1, paras: [
    ['We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.', 'That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed,', 'That whenever any Form of Government becomes destructive of these ends, it is the Right of the People to alter or to abolish it, and to institute new Government, laying its foundation on such principles and organizing its powers in such form, as to them shall seem most likely to effect their Safety and Happiness.'],
    ['Prudence, indeed, will dictate that Governments long established should not be changed for light and transient causes;', 'But when a long train of abuses and usurpations, pursuing invariably the same Object evinces a design to reduce them under absolute Despotism, it is their right, it is their duty, to throw off such Government, and to provide new Guards for their future security.']] } },
  slides: [
    { type: 'title' },
    { n: 'Meet Carlos', type: 'scenario', h: 'Meet Carlos', who: { name: 'Carlos', skin: '#C68B59', hair: '#1E140E', shirt: '#2F5D50', style: 'short' },
      line: 'Isn’t the Declaration just a list of complaints about a king?', coach: Object.assign({ line: 'The complaints come later. First comes the argument that makes them matter.' }, coach), coachAt: 6,
      say: 'This is Carlos. He thinks the Declaration of Independence is just a list of complaints about a king. Ms. Adeyemi points out that before the complaints, the authors build an argument. Let’s trace it.' },
    { type: 'objectives', items: ['Trace the steps of the Declaration’s argument', 'Explain how the authors answer an objection', 'Analyze the purpose of this passage'], standards: 'analyze seminal U.S. documents of historical and literary significance (RI.9-10.9); delineate the argument (RI.9-10.8)' },
    { n: 'The argument', type: 'teach', h: 'Four steps in one argument', gap: 2, cards: [['1. Basic beliefs', 'People have equal, natural rights.'], ['2. Purpose of government', 'Governments exist to protect those rights, with the people’s consent.'], ['3. The people’s right', 'When a government destroys those rights, people may change it.'], ['4. The proof', 'A “long train of abuses” shows that time has come, so the grievances follow.']], aha: 'The list of complaints is the evidence. This passage is the claim.' },
    { type: 'passage', h: 'Read the passage', passage: 'decl', tag: 'About 3 minutes', after: 'As you read, follow the steps: beliefs, purpose, right, proof.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Which step is it?', p: 'Label each phrase from the passage.', cats: ['Basic belief', 'Purpose of government', 'When to change government'],
      items: [['“all men are created equal”', 0, 'A truth the authors call self-evident.'], ['“endowed … with certain unalienable Rights”', 0, 'A belief about rights people are born with.'], ['“to secure these rights, Governments are instituted”', 1, 'Why governments exist.'], ['“deriving their just powers from the consent of the governed”', 1, 'Where a government’s power comes from.'], ['“should not be changed for light and transient causes”', 2, 'A limit on when change is justified.'], ['“a long train of abuses and usurpations”', 2, 'The condition that justifies change.']],
      good: 'You traced the argument from beliefs, to the purpose of government, to the conditions for change.', hint: 'Ask: Is this phrase about rights, about what government is for, or about when people may replace it?' },
    { n: 'Find the conclusion', type: 'tap', scored: 1, h: 'Find the conclusion', passage: 'decl', need: 1, answer: [2, 4], p: 'Tap the line that says when the people have the right to change or throw off a government.',
      good: 'This line states the conclusion the whole argument builds toward.', hint: 'Look for the words “right” and “abolish” or “throw off.”', reveal: 'Lines 3 and 5 both state when people may change or throw off a government.' },
    ch('Why do the authors include “Governments long established should not be changed for light and transient causes”?', [['To argue against independence.', 0, 'They still conclude that independence is justified.'], ['To answer the objection that they are being reckless, showing that this break is serious, not hasty.', 1, 'Admitting that change should be rare makes their case stronger: this is not a light cause.'], ['To praise the king.', 0, 'The line is about governments in general, not praise for the king.']], { n: 'Check: the objection' }),
    ch('What is the main purpose of this passage within the Declaration?', [['To list every complaint against the king.', 0, 'That list comes later, as evidence.'], ['To establish principles that justify independence before the grievances are listed.', 1, 'The passage is the claim and reasoning. The grievances are the evidence.'], ['To describe the colonies’ geography.', 0, 'The passage is about rights and government.']], { n: 'Check: purpose' }),
    { type: 'results', h: 'Carlos traced the argument!', quote: '“It’s not just complaints. It’s an argument: rights, purpose of government, then proof.”' }
  ]
})
];
})()
