(() => {
const coach = { name: 'Mr. Dawson, media coach', skin: '#7A4B2F', hair: '#120B07', shirt: '#137C8B', style: 'short', glasses: 1 };
const C = (o) => Object.assign({ palette: 'media', strand: 'Research & Media' }, o);
const ch = (h, opts, x = {}) => Object.assign({ n: x.n || 'Check', type: 'choice', scored: 1, h, opts }, x);
const sc = (name, skin, hair, style, line, say, coachLine) => ({ n: 'Meet ' + name, type: 'scenario', h: 'Meet ' + name, who: { name, skin, hair, shirt: '#D9622B', style }, line, coach: Object.assign({ line: coachLine }, coach), coachAt: 6, say });
return [
C({
  slug: 'credible-sources', title: 'Trust or Bust? Credible Sources', grade: 'Grade 6',
  kicker: 'Grade 6 · Research & Media · Credible sources · About 10 minutes',
  sub: 'Help Amir decide which sources to trust for a report on sea turtles.',
  passages: { src: { title: 'Amir’s sources on sea turtles', lines: 1, by: 'Source descriptions written for this lesson', paras: [[
    '<b>Source 1:</b> A page from a national wildlife agency about sea turtle nesting, updated this year.', '<b>Source 2:</b> A comment under a video that says sea turtles can live 500 years.', '<b>Source 3:</b> An article by a marine biologist at a university aquarium.', '<b>Source 4:</b> A website selling turtle-shaped jewelry with a “fun facts” section.', '<b>Source 5:</b> An encyclopedia entry with references listed at the bottom.', '<b>Source 6:</b> A blog post with no author name, last updated twelve years ago.']] } },
  slides: [
    { type: 'title' },
    sc('Amir', '#B98563', '#1A1210', 'short', 'I found six sources online. They’re all on the internet, so they’re all fine, right?', 'This is Amir. He found six sources for his sea turtle report and thinks they are all fine because they are online. Mr. Dawson says some sources deserve trust and some are a bust. Let’s check them.', 'Some are gold and some are junk. Let’s check who made them and why.'),
    { type: 'objectives', items: ['Ask four questions about any source', 'Sort sources you can trust from ones you can’t', 'Explain why a source’s purpose matters'], standards: 'gather information from multiple sources and assess the credibility of each (W.6.8)' },
    { n: 'Four questions', type: 'teach', h: 'Four questions for any source', gap: 2, cards: [['Who made it?', 'An expert, an agency or an unknown author?'], ['Why was it made?', 'To inform, or to sell or entertain?'], ['When was it updated?', 'Is the information current?'], ['Can I check it?', 'Does it list sources you can follow?']], aha: 'Ask who and why before you ask what it says.' },
    { type: 'passage', h: 'Read Amir’s sources', passage: 'src', tag: 'About 1 minute', after: 'Ask the four questions about each one.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Trust or bust?', p: 'Label each source.', cats: ['Trust', 'Bust'],
      items: [['National wildlife agency page, updated this year', 0, 'An expert agency with current information.'], ['A comment under a video', 1, 'Anyone can comment. No expert, no evidence.'], ['Article by a marine biologist at an aquarium', 0, 'Written by an expert.'], ['Jewelry store “fun facts”', 1, 'Its purpose is selling, not informing.'], ['Encyclopedia entry with references', 0, 'Reviewed, with sources you can check.'], ['Anonymous blog, twelve years old', 1, 'No author and out of date.']],
      good: 'You checked who, why, when and whether you could check it.', hint: 'Ask: Who made it? Why? Is it current? Can I check it?' },
    { n: 'Find the unknowns', type: 'tap', scored: 1, h: 'Find the unknown authors', passage: 'src', answer: [1, 5], p: 'Tap the 2 sources with no known expert author.',
      good: 'A video comment and an anonymous blog give you no way to know who wrote them or what they know.', hint: 'Look for sources where you can’t tell who wrote it.', reveal: 'Sources 2 and 6 have no known author.' },
    ch('What is the best question to ask first about a source?', [['Does it have nice pictures?', 0, 'Design doesn’t make information true.'], ['Who wrote this, and what do they know about the topic?', 1, 'An expert author is the first sign of a trustworthy source.'], ['Is it the first result in my search?', 0, 'Search order is not the same as quality.']], { n: 'Check: first question' }),
    ch('Why is the jewelry site a weak source, even if its facts are right?', [['Jewelry is not about turtles.', 0, 'It is about turtles. The issue is its purpose.'], ['Its main purpose is selling, so its facts may not be checked by experts.', 1, 'Sources made to sell or entertain are less reliable than ones made to inform.'], ['It is too short.', 0, 'Length isn’t the issue.']], { n: 'Check: purpose' }),
    { type: 'results', h: 'Amir can tell trust from bust!', quote: '“Who made it, and why? That tells me more than how it looks.”' }
  ]
}),
C({
  slug: 'paraphrase-vs-plagiarism', title: 'Your Words, Their Ideas: Paraphrase vs. Plagiarism', grade: 'Grade 7',
  kicker: 'Grade 7 · Research & Media · Using sources · About 10 minutes',
  sub: 'Help Grace use a source’s ideas without copying its words.',
  passages: { para: { title: 'One source, four student versions', lines: 1, by: 'Written for this lesson', paras: [
    ['<b>Original source:</b> “Only a small share of the plastic we throw away is ever recycled, so reducing how much plastic we use matters more than recycling alone.”'],
    ['<b>Student A:</b> Only a small share of the plastic we throw away is ever recycled, so reducing how much plastic we use matters more than recycling alone.', '<b>Student B:</b> Only a little of the plastic we throw out is ever recycled, so cutting how much plastic we use matters more than just recycling.', '<b>Student C:</b> According to the source, most plastic waste never gets recycled, which means using less plastic in the first place is the bigger solution.', '<b>Student D:</b> The source argues that “reducing how much plastic we use matters more than recycling alone.”']] } },
  slides: [
    { type: 'title' },
    sc('Grace', '#F3D2B8', '#5A3A22', 'long', 'I changed a few words, so it’s my writing now. Right?', 'This is Grace. She changed a few words in a source and thinks that makes it her writing. Mr. Dawson explains that real paraphrasing takes more than swapping words. Let’s compare.', 'Swapping words isn’t enough. Let’s see what real paraphrasing looks like.'),
    { type: 'objectives', items: ['Tell quoting, paraphrasing and plagiarism apart', 'Recognize “patchwriting”', 'Follow steps to paraphrase and give credit'], standards: 'quote or paraphrase the data and conclusions of others while avoiding plagiarism and following a standard format for citation (W.7.8)' },
    { n: 'Three ways to use a source', type: 'teach', h: 'Three ways to use a source', cards: [['Quote', 'The exact words, in quotation marks, with credit.'], ['Paraphrase', 'The idea in <b>your own</b> words and sentence structure, with credit.'], ['Plagiarism', 'Using someone’s words or ideas as your own, including swapping just a few words.']], aha: 'Read it, cover it, write it your way, then check it and give credit.' },
    { type: 'passage', h: 'Read the versions', passage: 'para', tag: 'About 1 minute', after: 'Compare each student version to the original.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'OK or plagiarism?', p: 'Label each student version.', cats: ['Acceptable', 'Plagiarism'],
      items: [['Student A: copies the sentence with no quotation marks or credit', 1, 'Copied word for word without credit.'], ['Student B: swaps a few words but keeps the sentence the same', 1, 'This is patchwriting. The structure is still the source’s.'], ['Student C: new words and structure, with “According to the source”', 0, 'A real paraphrase with credit.'], ['Student D: exact words in quotation marks, credited to the source', 0, 'A correct quotation.'], ['Copies a sentence, adds quotation marks, but names no source', 1, 'Quotation marks without credit still hide whose words they are.']],
      good: 'You can spot the difference between borrowing well and borrowing badly.', hint: 'Ask two things: Are the words and structure the student’s own? Is the source credited?' },
    { n: 'Find the good ones', type: 'tap', scored: 1, h: 'Find the honest versions', passage: 'para', answer: [3, 4], p: 'Tap the 2 student versions that avoid plagiarism.',
      good: 'Student C paraphrases with credit, and Student D quotes with credit.', hint: 'Look for credit to the source plus either quotation marks or truly new wording.', reveal: 'Students C and D use the source honestly.' },
    ch('What is wrong with Student B’s version?', [['Nothing. It changed some words.', 0, 'Changing a few words keeps the original’s structure and voice.'], ['It keeps the source’s sentence structure and gives no credit, so it is still plagiarism.', 1, 'This is called patchwriting.'], ['It is too short.', 0, 'Length isn’t the problem.']], { n: 'Check: patchwriting' }),
    ch('Which steps lead to a real paraphrase?', [['Find synonyms for every word.', 0, 'That leads to patchwriting.'], ['Read the source, cover it, write the idea from memory in your own words, then check it and give credit.', 1, 'Covering the source keeps its wording out of your head.'], ['Copy it, then change the order of the sentences.', 0, 'The words are still copied.']], { n: 'Check: how to paraphrase' }),
    { type: 'results', h: 'Grace paraphrases for real!', quote: '“Read it, cover it, write it my way, and give credit.”' }
  ]
}),
C({
  slug: 'behind-the-ad', title: 'Behind the Ad: Media Messages', grade: 'Grade 8',
  kicker: 'Grade 8 · Research & Media · Persuasive techniques · About 10 minutes',
  sub: 'Help Nico see the techniques an ad uses to persuade teens.',
  passages: { ad: { title: 'ZoomFuel ad', lines: 1, by: 'A made-up ad for a made-up product, written for this lesson', paras: [[
    'ZoomFuel: the drink every top athlete is talking about!', 'Pro skater “Blaze” Rivera says, “I never skate without it.”', 'Packed with 200% more energy!', 'Don’t be the only one left behind.', 'Each can contains 160 mg of caffeine.', 'Get yours today—limited time only!']] } },
  slides: [
    { type: 'title' },
    sc('Nico', '#D9A47E', '#2B1B14', 'short', 'This ad is awesome. I should get some ZoomFuel.', 'This is Nico. He saw an ad for an energy drink and now he wants one. Mr. Dawson asks him to look at how the ad is trying to persuade him. Let’s look behind the ad.', 'Before you buy, let’s see how the ad is working on you.'),
    { type: 'objectives', items: ['Name four persuasive techniques', 'Tell checkable facts from claims', 'Explain an ad’s purpose and audience'], standards: 'evaluate the advantages and disadvantages of different media (RI.8.7); analyze the purpose of information presented in diverse media (SL.8.2)' },
    { n: 'Persuasive techniques', type: 'teach', h: 'Four ad techniques', gap: 2, cards: [['Bandwagon', 'Everyone is doing it, so you should too.'], ['Testimonial', 'A famous or admired person says they use it.'], ['Vague claim', 'Sounds impressive, but can’t be checked.', '“200% more energy”'], ['Urgency', 'Act now, or miss out.', '“Limited time only!”']], aha: 'Ask: What can I actually check here?' },
    { type: 'passage', h: 'Read the ad', passage: 'ad', tag: 'About 1 minute', after: 'Find the technique in each line.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Name the technique', p: 'Label each line from the ad.', cats: ['Bandwagon', 'Testimonial', 'Vague claim', 'Fact'],
      items: [['The drink every top athlete is talking about!', 0, 'Suggests everyone is already on board.'], ['Pro skater “Blaze” Rivera says, “I never skate without it.”', 1, 'An admired person endorses it.'], ['Packed with 200% more energy!', 2, 'More than what? It can’t be checked.'], ['Each can contains 160 mg of caffeine.', 3, 'A specific, checkable fact.'], ['Don’t be the only one left behind.', 0, 'Pressure to join everyone else.'], ['The best-tasting drink ever made!', 2, 'An opinion dressed up as a claim.']],
      good: 'You can see how each line is trying to work on the reader.', hint: 'Ask: Is it about everyone, about a famous person, impossible to check, or a fact?' },
    { n: 'Find the fact', type: 'tap', scored: 1, h: 'Find the fact', passage: 'ad', answer: [4], p: 'Tap the only line that gives a specific, checkable fact.',
      good: 'You can check 160 mg of caffeine on the label. It’s also worth knowing before you drink it.', hint: 'Look for a number with a unit you could verify.', reveal: 'The caffeine amount is the only checkable fact.' },
    ch('What is the main purpose of this ad?', [['To teach skateboarding', 0, 'Skating is only there to make the drink look cool.'], ['To persuade teens to buy the drink', 1, 'Every line pushes the reader toward buying.'], ['To explain nutrition', 0, 'It gives almost no nutrition information.']], { n: 'Check: purpose' }),
    ch('What is wrong with “Packed with 200% more energy!”?', [['It uses a number.', 0, 'Numbers are fine when they can be checked.'], ['It doesn’t say compared to what, so it can’t be checked.', 1, 'A vague comparison sounds impressive but means nothing.'], ['It is too short.', 0, 'Length isn’t the problem.']], { n: 'Check: vague claim' }),
    { type: 'results', h: 'Nico sees behind the ad!', quote: '“Most of the ad was pressure. The only fact was the caffeine.”' }
  ]
}),
C({
  slug: 'mla-citation-basics', title: 'Cite It Right: MLA Basics', grade: 'Grade 9',
  kicker: 'Grade 9 · Research & Media · Citation · About 10 minutes',
  sub: 'Help Tess cite her sources in MLA style, in her essay and on her Works Cited page.',
  passages: { cite: { title: 'Tess’s citations', lines: 1, by: 'Authors and titles are made up for this lesson', paras: [[
    'Nguyen, Linda. <i>Rivers of the World</i>. Harbor Press, 2021.', '<i>Rivers of the World</i>, by Linda Nguyen, 2021, Harbor Press.', 'Okafor, Daniel. “Why Rivers Change Course.” <i>Science Weekly</i>, 4 Mar. 2023, pp. 12–15.', 'As one expert explains, “rivers are never finished” (Nguyen 42).', 'As one expert explains, “rivers are never finished” (Linda Nguyen, page 42, 2021).', '“Why Rivers Change Course.” Daniel Okafor. 2023.']] } },
  slides: [
    { type: 'title' },
    sc('Tess', '#F1C7A1', '#8A4B22', 'long', 'I just paste the website link at the end. Isn’t that a citation?', 'This is Tess. She pastes website links at the end of her essays and calls them citations. Mr. Dawson shows her how MLA style works. Let’s cite it right.', 'A link is a start. MLA tells readers who, what, where and when.'),
    { type: 'objectives', items: ['Put a Works Cited entry in MLA order', 'Write an in-text citation', 'Alphabetize a Works Cited page'], standards: 'gather information and follow a standard format for citation (W.9-10.8)' },
    { n: 'MLA basics', type: 'teach', h: 'MLA basics', cards: [['Book', 'Last, First. <i>Title</i>. Publisher, Year.', 'Nguyen, Linda. <i>Rivers of the World</i>. Harbor Press, 2021.'], ['Article', 'Last, First. “Article Title.” <i>Container</i>, Date, pages.', 'Okafor, Daniel. “Why Rivers Change Course.”…'], ['In-text', 'Author’s last name and page number in parentheses, with no comma.', '(Nguyen 42)']], aha: 'Works Cited is in alphabetical order by the author’s last name.' },
    { type: 'passage', h: 'Read Tess’s citations', passage: 'cite', tag: 'About 1 minute', after: 'Compare each one to the MLA patterns.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Correct MLA or needs fixing?', p: 'Label each citation.', cats: ['Correct MLA', 'Needs fixing'],
      items: [['Nguyen, Linda. <i>Rivers of the World</i>. Harbor Press, 2021.', 0, 'Author, title, publisher, year, in order.'], ['<i>Rivers of the World</i>, by Linda Nguyen, 2021, Harbor Press.', 1, 'The author’s name must come first, last name first.'], ['Okafor, Daniel. “Why Rivers Change Course.” <i>Science Weekly</i>, 4 Mar. 2023, pp. 12–15.', 0, 'A correct article entry.'], ['(Nguyen 42)', 0, 'A correct in-text citation.'], ['(Linda Nguyen, page 42, 2021)', 1, 'Use only the last name and page number, with no comma.'], ['“Why Rivers Change Course.” Daniel Okafor. 2023.', 1, 'Missing the author-first order, the container and the pages.']],
      good: 'You can spot the MLA pattern and fix entries that break it.', hint: 'Check the order: author (last, first), title, container, date, pages.' },
    { n: 'Find the in-text citation', type: 'tap', scored: 1, h: 'Find the correct in-text citation', passage: 'cite', answer: [3], p: 'Tap the sentence with a correct MLA in-text citation.',
      good: '“(Nguyen 42)” gives the last name and page, which point readers to the Works Cited entry.', hint: 'Look for a last name and a page number, with no comma.', reveal: '“(Nguyen 42)” is the correct in-text citation.' },
    ch('How are Works Cited entries ordered?', [['By the date they were published', 0, 'MLA doesn’t sort by date.'], ['Alphabetically by the author’s last name (or by title if there is no author)', 1, 'That way readers can match each in-text citation to its entry.'], ['In the order you used them', 0, 'That is a different citation style.']], { n: 'Check: order' }),
    ch('What goes inside the parentheses for an in-text citation with a page number?', [['The full title and year', 0, 'That belongs on the Works Cited page.'], ['The author’s last name and the page number, with no comma', 1, 'Like (Nguyen 42).'], ['The website link', 0, 'Links belong on the Works Cited page, if at all.']], { n: 'Check: in-text' }),
    { type: 'results', h: 'Tess cites it right!', quote: '“Last name and page in my essay. Full entry, in ABC order, on my Works Cited page.”' }
  ]
}),
C({
  slug: 'bias-in-the-news', title: 'Spin Detectors: Bias in the News', grade: 'Grade 10',
  kicker: 'Grade 10 · Research & Media · Bias and framing · About 10 minutes',
  sub: 'Help Jasmine see how word choice can spin the same story.',
  passages: { bus: { title: 'Three headlines and a story', lines: 1, by: 'Written for this lesson. The city is made up.', paras: [
    ['<b>Headline A:</b> City Council Approves New Bus Routes After Long Debate', '<b>Headline B:</b> Council Forces Costly Bus Plan on Fed-Up Taxpayers', '<b>Headline C:</b> Riders Celebrate Long-Overdue Bus Expansion'],
    ['The plan adds four routes and costs $3 million over five years.', 'Supporters say the routes will help workers reach jobs; opponents say ridership numbers don’t justify the cost.', 'Only a few loud complainers showed up to oppose the obviously needed plan.']] } },
  slides: [
    { type: 'title' },
    sc('Jasmine', '#8A5A3C', '#1A1210', 'puffs', 'Three headlines, three different stories. Which one is true?', 'This is Jasmine. She found three headlines about the same bus plan, and they seem to tell different stories. Mr. Dawson says they may all report the same facts with different spin. Let’s detect it.', 'Maybe all of them. The facts can be the same while the spin is different.'),
    { type: 'objectives', items: ['Spot loaded language', 'Tell neutral reporting from slanted reporting', 'Check a story by comparing sources'], standards: 'evaluate a speaker’s point of view, reasoning and use of evidence and rhetoric (SL.9-10.3); determine an author’s point of view (RI.9-10.6)' },
    { n: 'Spotting spin', type: 'teach', h: 'How spin works', cards: [['Loaded language', 'Words that carry strong feelings.', '“forces,” “fed-up,” “celebrate”'], ['Framing', 'Which facts come first, or get left out.', 'Cost first, or riders first?'], ['Neutral reporting', 'Plain facts and both sides, fairly stated.', '“Supporters say…; opponents say…”']], aha: 'Strip out the loaded words. What facts are left?' },
    { type: 'passage', h: 'Read the headlines and story', passage: 'bus', tag: 'About 1 minute', after: 'Which lines just report? Which lines push a view?' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Neutral or loaded?', p: 'Label each line.', cats: ['Neutral', 'Loaded'],
      items: [['City Council Approves New Bus Routes After Long Debate', 0, 'Plain facts about what happened.'], ['Council Forces Costly Bus Plan on Fed-Up Taxpayers', 1, '“Forces” and “fed-up” push readers against it.'], ['Riders Celebrate Long-Overdue Bus Expansion', 1, '“Celebrate” and “long-overdue” push readers for it.'], ['The plan adds four routes and costs $3 million over five years.', 0, 'Checkable facts.'], ['Supporters say…; opponents say…', 0, 'Both sides are stated fairly.'], ['Only a few loud complainers showed up to oppose the obviously needed plan.', 1, '“Loud complainers” and “obviously” mock one side.']],
      good: 'You can separate the facts from the spin.', hint: 'Look for words that make you feel something about the plan.' },
    { n: 'Find the fair lines', type: 'tap', scored: 1, h: 'Find the fair lines', passage: 'bus', answer: [3, 4], p: 'Tap the 2 story sentences that report facts or both sides fairly.',
      good: 'One gives checkable facts, and one fairly states both sides.', hint: 'Look in the story, below the headlines, for lines without loaded words.', reveal: 'The cost sentence and the both-sides sentence are fair.' },
    ch('Which words in Headline B show bias?', [['“Bus Plan”', 0, 'That just names the topic.'], ['“Forces,” “Costly” and “Fed-Up”', 1, 'Each word pushes readers to see the plan negatively.'], ['“Council”', 0, 'That just names who voted.']], { n: 'Check: loaded words' }),
    ch('What is the best way to check for bias in a news story?', [['Read only the headline.', 0, 'Headlines are where spin is often strongest.'], ['Compare several sources, separate facts from word choice, and notice what is left out.', 1, 'Comparing sources shows you the facts underneath the spin.'], ['Trust the source you agree with.', 0, 'That makes bias harder to see.']], { n: 'Check: checking bias' }),
    { type: 'results', h: 'Jasmine detects spin!', quote: '“Same facts, three spins. Take out the loaded words, and the facts are what’s left.”' }
  ]
}),
C({
  slug: 'research-questions', title: 'The Big Question: Research Questions & Synthesis', grade: 'Grade 12',
  kicker: 'Grade 12 · Research & Media · Research questions · About 10 minutes',
  sub: 'Help Kiara turn a topic into a strong, researchable question.',
  passages: { qs: { title: 'Kiara’s possible research questions', lines: 1, by: 'Questions written for this lesson', paras: [[
    'What is climate change?', 'How have rising summer temperatures since 2000 affected outdoor school sports in our state?', 'Is pizza good?', 'Should our school district change its heat policy for outdoor practices, and what does research on heat illness suggest?', 'When was the first air conditioner invented?', 'How do coastal towns and inland towns differ in their plans for extreme heat?']] } },
  slides: [
    { type: 'title' },
    sc('Kiara', '#6B4329', '#120B07', 'puffs', 'My research question is “What is climate change?” Done!', 'This is Kiara. Her research question is “What is climate change?” Mr. Dawson points out that one encyclopedia page could answer it. Let’s turn her topic into a question worth researching.', 'That’s answered in one encyclopedia page. Let’s find a question worth researching.'),
    { type: 'objectives', items: ['Tell a strong research question from a weak one', 'Narrow a broad topic', 'Explain why open-ended questions lead to synthesis'], standards: 'conduct short and sustained research projects to answer a question or solve a problem, narrowing or broadening the inquiry when appropriate (W.11-12.7)' },
    { n: 'Strong questions', type: 'teach', h: 'What makes a strong question', gap: 2, cards: [['Focused', 'Narrow enough to answer well.', 'Heat and school sports, not “climate.”'], ['Open-ended', 'Can’t be answered with a single fact.', '“How…?” “Should…?”'], ['Researchable', 'Real sources can help answer it.'], ['Worth arguing', 'Reasonable people could reach different answers.']], aha: 'If one search result answers it, keep digging for a better question.' },
    { type: 'passage', h: 'Read Kiara’s questions', passage: 'qs', tag: 'About 1 minute', after: 'Which ones would take real research to answer?' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Strong or needs work?', p: 'Label each question.', cats: ['Strong', 'Needs work'],
      items: [['What is climate change?', 1, 'Too broad, and a definition answers it.'], ['How have rising summer temperatures since 2000 affected outdoor school sports in our state?', 0, 'Focused, open-ended and researchable.'], ['Is pizza good?', 1, 'Just an opinion, with nothing to research.'], ['Should our district change its heat policy, and what does research suggest?', 0, 'Arguable and grounded in research.'], ['When was the first air conditioner invented?', 1, 'One fact answers it.'], ['How do coastal and inland towns differ in their plans for extreme heat?', 0, 'A comparison that needs several sources.']],
      good: 'You can tell a question worth researching from one a single search could answer.', hint: 'Ask: Could one fact or one opinion answer this? If so, it needs work.' },
    { n: 'Find the quick answers', type: 'tap', scored: 1, h: 'Find the one-fact questions', passage: 'qs', answer: [0, 4], p: 'Tap the 2 questions that a single fact or definition could answer.',
      good: 'A definition answers the first and a date answers the other. Neither needs real research.', hint: 'Look for “What is” and “When was.”', reveal: 'Questions 1 and 5 can each be answered with one fact.' },
    ch('Which is the best revision of “What is climate change?”', [['What does climate mean?', 0, 'Still a definition.'], ['How might rising temperatures change which crops farmers in our region can grow by 2050?', 1, 'Focused, open-ended, and it needs several sources to answer.'], ['Is climate change real?', 0, 'Too broad, and it can be answered with yes or no.']], { n: 'Check: revise it' }),
    ch('Why should a research question be open-ended?', [['So it is easier to answer.', 0, 'Open-ended questions take more work, and that is the point.'], ['So answering it requires gathering and weighing several sources.', 1, 'That is what turns research into synthesis.'], ['So you never have to finish.', 0, 'A focused open-ended question can be answered well.']], { n: 'Check: open-ended' }),
    { type: 'results', h: 'Kiara found her big question!', quote: '“My new question needs real research, and real sources that I have to put together.”' }
  ]
})
];
})()
