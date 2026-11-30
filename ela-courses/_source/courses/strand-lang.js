(() => {
const coach = { name: 'Mr. Reyes, ELA coach', skin: '#C68B59', hair: '#1E140E', shirt: '#1E8A55', style: 'short', glasses: 1 };
const C = (o) => Object.assign({ palette: 'lang', strand: 'Language' }, o);
const ch = (h, opts, x = {}) => Object.assign({ n: x.n || 'Check', type: 'choice', scored: 1, h, opts }, x);
const sc = (name, skin, hair, style, line, say, coachLine) => ({ n: 'Meet ' + name, type: 'scenario', h: 'Meet ' + name, who: { name, skin, hair, shirt: '#D9622B', style }, line, coach: Object.assign({ line: coachLine }, coach), coachAt: 6, say });
return [
C({
  slug: 'pronoun-patrol', title: 'Pronoun Patrol', grade: 'Grade 6',
  kicker: 'Grade 6 · Language · Pronouns · About 10 minutes',
  sub: 'Help Tyrell fix pronoun mix-ups so every sentence is clear and correct.',
  passages: { fair: { title: 'Tyrell’s science fair story', by: 'A student draft written for this lesson', paras: [[
    'Me and Jalen signed up for the science fair together.', 'Jalen told his brother that he needed a better idea.', 'Between you and I, our volcano idea was getting old.', 'So Jalen and I decided to build a solar oven instead.', 'Our teacher gave the blue ribbon to him and me.']] } },
  slides: [
    { type: 'title' },
    sc('Tyrell', '#6B4329', '#120B07', 'short', '“Me and Jalen” sounds right to me. Why is it wrong?', 'This is Tyrell. He wrote “Me and Jalen signed up,” and it sounds right to him. Mr. Reyes has a trick that makes pronoun case easy. Let’s patrol his draft.', 'Here’s a trick: take Jalen out and listen again.'),
    { type: 'objectives', items: ['Choose subject and object pronouns correctly', 'Use the “take one out” test', 'Fix vague pronouns that confuse readers'], standards: 'ensure pronouns are in the proper case (L.6.1a); recognize and correct vague pronouns (L.6.1d)' },
    { n: 'Pronoun rules', type: 'teach', h: 'Pronoun rules', cards: [['Subject pronouns', 'Do the action: <b>I, he, she, we, they</b>.', 'Jalen and <b>I</b> built it.'], ['Object pronouns', 'Receive the action or follow a preposition: <b>me, him, her, us, them</b>.', 'She gave it to Jalen and <b>me</b>.'], ['Vague pronouns', 'If “he” could mean two people, use a name.', 'Jalen told his brother that <b>he</b>… who?']], aha: 'Take the other person out: “Me signed up”? No. “I signed up.” So: Jalen and I.' },
    { type: 'passage', h: 'Read Tyrell’s draft', passage: 'fair', tag: 'About 1 minute', after: 'Use the take-one-out test on every pronoun.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Correct or needs fixing?', p: 'Label each sentence.', cats: ['Correct', 'Needs fixing'],
      items: [['Me and Jalen signed up for the science fair.', 1, '“Me signed up” is wrong. Use “Jalen and I.”'], ['Jalen told his brother that he needed a better idea.', 1, 'Vague: who needed the idea, Jalen or his brother?'], ['Between you and I, our idea was getting old.', 1, '“Between” needs an object pronoun: “between you and me.”'], ['So Jalen and I decided to build a solar oven.', 0, '“I decided” works, so “Jalen and I” is right.'], ['Our teacher gave the blue ribbon to him and me.', 0, '“Gave it to him” and “to me” both work.'], ['Her and her friend walked home.', 1, '“Her walked home” is wrong. Use “She and her friend.”']],
      good: 'The take-one-out test works every time.', hint: 'Remove the other person and read the sentence aloud. Does the pronoun still sound right?' },
    { n: 'Find the correct ones', type: 'tap', scored: 1, h: 'Find the correct ones', passage: 'fair', answer: [3, 4], p: 'Tap the 2 sentences where pronoun case is already correct.',
      good: '“Jalen and I decided” and “to him and me” both pass the take-one-out test.', hint: 'Try removing “Jalen” or “him” and listen.', reveal: 'Sentences 4 and 5 use the right pronoun case.' },
    ch('Which fixes “Me and Jalen signed up for the science fair together”?', [['Jalen and me signed up for the science fair together.', 0, '“Me signed up” is still wrong.'], ['Jalen and I signed up for the science fair together.', 1, '“I signed up” is correct, and it’s polite to name the other person first.'], ['Myself and Jalen signed up for the science fair together.', 0, '“Myself” is not a subject pronoun.']], { n: 'Check: fix it' }),
    ch('Which fixes the vague pronoun in “Jalen told his brother that he needed a better idea”?', [['Jalen told his brother that they needed a better idea.', 0, '“They” is still unclear.'], ['Jalen told his brother, “I need a better idea.”', 1, 'Now it’s clear that Jalen needs the idea.'], ['He told him that he needed a better idea.', 0, 'This makes it even more confusing.']], { n: 'Check: vague pronoun' }),
    { type: 'results', h: 'Tyrell passed pronoun patrol!', quote: '“Take one out and listen. ‘I signed up,’ so it’s ‘Jalen and I.’”' }
  ]
}),
C({
  slug: 'modifier-mix-ups', title: 'Misplaced & Dangling Modifiers', grade: 'Grade 7',
  kicker: 'Grade 7 · Language · Modifiers · About 10 minutes',
  sub: 'Help Owen fix sentences that accidentally say something silly.',
  passages: { mods: { title: 'Owen’s sentences', lines: 1, by: 'Sentences written for this lesson', paras: [[
    'Walking to school, the rain soaked my backpack.', 'Walking to school, I got caught in the rain.', 'We saw a deer driving down the highway.', 'Driving down the highway, we saw a deer.', 'She served sandwiches to the kids on paper plates.', 'She served the kids sandwiches on paper plates.']] } },
  slides: [
    { type: 'title' },
    sc('Owen', '#F1C7A1', '#C8A15A', 'short', 'My sentence says a deer was driving. I didn’t mean that!', 'This is Owen. He wrote a sentence that says a deer was driving down the highway. He did not mean that. Mr. Reyes says the problem is where Owen put his modifier.', 'That’s a misplaced modifier. Let’s park it in the right spot.'),
    { type: 'objectives', items: ['Spot misplaced and dangling modifiers', 'Place a modifier next to the word it describes', 'Revise confusing sentences'], standards: 'place phrases and clauses within a sentence, recognizing and correcting misplaced and dangling modifiers (L.7.1c)' },
    { n: 'Modifiers', type: 'teach', h: 'Keep modifiers close', cards: [['Modifier', 'A word or phrase that describes something.', '<i>covered in mud</i>'], ['Misplaced modifier', 'Sits next to the wrong word, so it describes the wrong thing.', 'We saw a deer <i>driving down the highway</i>.'], ['Dangling modifier', 'Has nothing in the sentence it can logically describe.', '<i>Walking to school</i>, the rain soaked…']], aha: 'Ask: Who or what is doing this? That word should come right next to the modifier.' },
    { type: 'passage', h: 'Read Owen’s sentences', passage: 'mods', tag: 'About 1 minute', after: 'Picture each sentence. Does anything silly happen?' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Clear or confusing?', p: 'Label each sentence.', cats: ['Clear', 'Misplaced or dangling'],
      items: [['Walking to school, the rain soaked my backpack.', 1, 'The rain wasn’t walking to school.'], ['Walking to school, I got caught in the rain.', 0, '“I” was walking. Clear.'], ['We saw a deer driving down the highway.', 1, 'It sounds like the deer was driving.'], ['Driving down the highway, we saw a deer.', 0, '“We” were driving. Clear.'], ['She served sandwiches to the kids on paper plates.', 1, 'It sounds like the kids were on the plates.'], ['She served the kids sandwiches on paper plates.', 0, 'The sandwiches are on the plates.']],
      good: 'You can picture each sentence and catch the silly ones.', hint: 'Picture each sentence literally. Who or what is the modifier describing?' },
    { n: 'Find the clear ones', type: 'tap', scored: 1, h: 'Find the clear ones', passage: 'mods', answer: [1, 3, 5], p: 'Tap the 3 sentences where every modifier sits next to what it describes.',
      good: 'In each one, the person or thing doing the action comes right after the modifier.', hint: 'Look for the sentence in each pair that you can picture correctly.', reveal: 'Sentences 2, 4 and 6 are the clear versions.' },
    ch('Which fixes “Covered in mud, Mom made the dog take a bath”?', [['Covered in mud, the bath was taken by the dog.', 0, 'Now the bath is covered in mud.'], ['Mom made the dog, covered in mud, take a bath.', 1, '“Covered in mud” now sits right next to the dog.'], ['Mom, covered in mud, made the dog take a bath.', 0, 'Now Mom is the muddy one.']], { n: 'Check: fix it' }),
    ch('What is a dangling modifier?', [['A modifier at the end of a sentence.', 0, 'Position alone doesn’t make it dangling.'], ['A modifier with no word in the sentence it can logically describe.', 1, 'Like “Walking to school, the rain…” where the walker never appears.'], ['A modifier that is too long.', 0, 'Length isn’t the problem. A missing target is.']], { n: 'Check: definition' }),
    { type: 'results', h: 'Owen parked his modifiers!', quote: '“Driving down the highway, we saw a deer. Now the deer isn’t driving.”' }
  ]
}),
C({
  slug: 'verb-voice-and-mood', title: 'Active or Passive? Verb Voice & Mood', grade: 'Grade 8',
  kicker: 'Grade 8 · Language · Verb voice and mood · About 10 minutes',
  sub: 'Help Gabe choose active or passive voice on purpose, and spot the subjunctive mood.',
  passages: { verbs: { title: 'Gabe’s sentences', lines: 1, by: 'Sentences written for this lesson', paras: [[
    'The window was broken by a baseball.', 'A baseball broke the window.', 'Mistakes were made.', 'If I were the coach, I would add more practices.', 'Close the door, please.', 'The museum was built in 1902.']] } },
  slides: [
    { type: 'title' },
    sc('Gabe', '#D9A47E', '#3A2516', 'short', 'My teacher wrote “passive voice?” on my essay. What does that mean?', 'This is Gabe. His teacher wrote “passive voice” on his essay, and he does not know what it means. Mr. Reyes explains that verb voice is a choice. Let’s learn when to use each.', 'It means the action happens <i>to</i> the subject. Sometimes that’s fine. Let’s see when.'),
    { type: 'objectives', items: ['Tell active voice from passive voice', 'Choose a voice on purpose', 'Recognize the subjunctive mood'], standards: 'form and use verbs in the active and passive voice and in different moods (L.8.1b, L.8.1c); use voice and mood for effect (L.8.3a)' },
    { n: 'Voice and mood', type: 'teach', h: 'Voice and mood', cards: [['Active voice', 'The subject <b>does</b> the action. Clear and direct.', 'A baseball broke the window.'], ['Passive voice', 'The action is done <b>to</b> the subject. Useful when the doer is unknown or unimportant.', 'The museum was built in 1902.'], ['Subjunctive mood', 'For wishes or things contrary to fact.', 'If I <b>were</b> the coach…']], aha: 'Ask: Who did it? If the doer matters, make them the subject.' },
    { type: 'passage', h: 'Read Gabe’s sentences', passage: 'verbs', tag: 'About 1 minute', after: 'In each sentence, find who does the action.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Active or passive?', p: 'Label each sentence.', cats: ['Active voice', 'Passive voice'],
      items: [['The window was broken by a baseball.', 1, 'The window receives the action.'], ['A baseball broke the window.', 0, 'The baseball does the action.'], ['Mistakes were made.', 1, 'Passive, and it hides who made them.'], ['The team won the game.', 0, 'The team does the action.'], ['The game was won by the team.', 1, 'The game receives the action.'], ['The cake was eaten.', 1, 'Passive: we don’t know who ate it.']],
      good: 'You can tell who is doing the action in every sentence.', hint: 'Look for “was” or “were” plus a past-tense verb, like “was broken.” That often signals passive voice.' },
    { n: 'Find the mood', type: 'tap', scored: 1, h: 'Find the subjunctive', passage: 'verbs', answer: [3], p: 'Tap the sentence written in the subjunctive mood.',
      good: '“If I were the coach” describes something that isn’t true, so it uses “were,” not “was.”', hint: 'Look for an “if” sentence about something that isn’t real.', reveal: '“If I were the coach…” is in the subjunctive mood.' },
    ch('When is passive voice a good choice?', [['Always, because it sounds more formal.', 0, 'Too much passive voice makes writing wordy and vague.'], ['When the doer is unknown or less important than the action, like “The museum was built in 1902.”', 1, 'Readers care about the museum, not the builders.'], ['Never.', 0, 'Passive voice has real uses. It’s a choice, not a mistake.']], { n: 'Check: when passive works' }),
    ch('Which sentence changes “The award was given to Lila by the principal” to active voice?', [['Lila was given the award by the principal.', 0, 'Still passive: Lila receives the action.'], ['The principal gave Lila the award.', 1, 'The principal, who does the action, is now the subject.'], ['The award was given.', 0, 'Still passive, and now the doer is missing.']], { n: 'Check: make it active' }),
    { type: 'results', h: 'Gabe chooses his voice!', quote: '“If the doer matters, I make them the subject. If not, passive voice is fine.”' }
  ]
}),
C({
  slug: 'semicolon-and-colon-workshop', title: 'Semicolon & Colon Workshop', grade: 'Grade 9',
  kicker: 'Grade 9 · Language · Punctuation · About 10 minutes',
  sub: 'Help Ava use semicolons and colons with confidence.',
  passages: { punc: { title: 'Ava’s sentences', lines: 1, by: 'Sentences written for this lesson', paras: [[
    'I wanted to go to the concert; my parents said no.', 'I wanted to go to the concert; but my parents said no.', 'Pack three things: a flashlight, water and a map.', 'My favorite subjects are: history, art and biology.', 'She studied for hours; as a result, she aced the test.', 'The storm knocked out the power, we read by candlelight.']] } },
  slides: [
    { type: 'title' },
    sc('Ava', '#F3D2B8', '#8A4B22', 'long', 'I never know when to use a semicolon, so I just avoid it.', 'This is Ava. She avoids semicolons because she is never sure when to use them. Mr. Reyes says there are just two simple tests. Let’s try them.', 'Two quick tests and you’ll use both like a pro.'),
    { type: 'objectives', items: ['Use a semicolon to join two complete sentences', 'Use a colon to introduce a list or explanation', 'Fix comma splices'], standards: 'use a semicolon to link closely related independent clauses (L.9-10.2a); use a colon to introduce a list or quotation (L.9-10.2b)' },
    { n: 'Two tests', type: 'teach', h: 'Two quick tests', cards: [['Semicolon test', 'Both sides could stand alone as sentences, and there is no “and,” “but” or “so” after it.', 'I wanted to go; my parents said no.'], ['Colon test', 'The part <b>before</b> the colon is a complete sentence.', 'Pack three things: a flashlight, water and a map.'], ['Comma splice', 'Two complete sentences joined by only a comma. Fix it with a semicolon or a period.', 'The power went out, we read by candlelight. ✖']], aha: 'Read what comes before a colon. If it can’t stand alone, drop the colon.' },
    { type: 'passage', h: 'Read Ava’s sentences', passage: 'punc', tag: 'About 1 minute', after: 'Use the two tests on each sentence.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Correct or incorrect?', p: 'Label each sentence.', cats: ['Correct', 'Incorrect'],
      items: [['I wanted to go to the concert; my parents said no.', 0, 'Two complete sentences, closely related.'], ['I wanted to go to the concert; but my parents said no.', 1, 'Don’t use a semicolon before “but.” Use a comma.'], ['Pack three things: a flashlight, water and a map.', 0, '“Pack three things” is complete, so the colon works.'], ['My favorite subjects are: history, art and biology.', 1, '“My favorite subjects are” can’t stand alone. Drop the colon.'], ['She studied for hours; as a result, she aced the test.', 0, 'A semicolon before a transition like “as a result” is correct.'], ['The storm knocked out the power, we read by candlelight.', 1, 'A comma splice: two sentences joined by only a comma.']],
      good: 'The two tests worked on every sentence.', hint: 'For a semicolon, can both sides stand alone? For a colon, can the part before it stand alone?' },
    { n: 'Find the semicolons', type: 'tap', scored: 1, h: 'Find the correct semicolons', passage: 'punc', answer: [0, 4], p: 'Tap the 2 sentences that use a semicolon correctly.',
      good: 'Both join two complete sentences without “and,” “but” or “so.”', hint: 'Check that both sides can stand alone, with no conjunction right after the semicolon.', reveal: 'Sentences 1 and 5 use semicolons correctly.' },
    ch('Which fixes “The storm knocked out the power, we read by candlelight”?', [['The storm knocked out the power; we read by candlelight.', 1, 'A semicolon correctly joins two closely related complete sentences.'], ['The storm knocked out the power: we read, by candlelight.', 0, 'The extra comma breaks up the sentence for no reason.'], ['The storm, knocked out the power we read by candlelight.', 0, 'This adds a wrong comma and removes the break between sentences.']], { n: 'Check: fix the splice' }),
    ch('When do you use a colon?', [['Before every list.', 0, 'Not after a verb like “are.” The part before it must be complete.'], ['After a complete sentence, to introduce a list, an explanation or a quotation.', 1, 'That is the colon test.'], ['Between any two sentences.', 0, 'That is closer to a semicolon’s job.']], { n: 'Check: colons' }),
    { type: 'results', h: 'Ava uses both now!', quote: '“Semicolon: both sides stand alone. Colon: the first part stands alone.”' }
  ]
}),
C({
  slug: 'parallel-structure', title: 'Parallel Lines: Parallel Structure', grade: 'Grade 10',
  kicker: 'Grade 10 · Language · Parallel structure · About 10 minutes',
  sub: 'Help Lucas give his sentences rhythm by keeping their parts in the same form.',
  passages: { para: { title: 'Lucas’s sentences', lines: 1, by: 'Sentences written for this lesson; the last is a famous saying often credited to Julius Caesar', paras: [[
    'I like hiking, swimming, and to ride bikes.', 'I like hiking, swimming, and biking.', 'The coach told us to stretch, to hydrate and that we should rest.', 'She was tired, hungry and wanted to go home.', 'Not only did he write the song, but he also performed it.', 'We came, we saw, we conquered.']] } },
  slides: [
    { type: 'title' },
    sc('Lucas', '#E2B48F', '#5A3A22', 'short', 'My sentences are correct, but they sound clunky. Why?', 'This is Lucas. His sentences are not wrong, but they sound clunky. Mr. Reyes thinks the problem is parallel structure. Let’s smooth them out.', 'When parts of a list don’t match, readers trip. Let’s line them up.'),
    { type: 'objectives', items: ['Recognize parallel and non-parallel structure', 'Revise lists and pairs into the same form', 'Explain why speakers use parallelism'], standards: 'use parallel structure (L.9-10.1a)' },
    { n: 'Parallel structure', type: 'teach', h: 'Keep the parts matching', cards: [['In lists', 'Every item uses the same form.', 'hiking, swimming and biking'], ['In pairs', '“Not only… but also” and “either… or” need matching parts.', 'Not only did he write it, but he also performed it.'], ['For effect', 'Speakers repeat a structure to create rhythm.', 'We came, we saw, we conquered.']], aha: 'Read each item in the list with the start of the sentence. Do they all fit the same way?' },
    { type: 'passage', h: 'Read Lucas’s sentences', passage: 'para', tag: 'About 1 minute', after: 'Listen for a part that doesn’t match.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Parallel or not?', p: 'Label each sentence.', cats: ['Parallel', 'Not parallel'],
      items: [['I like hiking, swimming, and to ride bikes.', 1, '“To ride” doesn’t match “hiking” and “swimming.”'], ['I like hiking, swimming, and biking.', 0, 'All three are “-ing” words.'], ['The coach told us to stretch, to hydrate and that we should rest.', 1, '“That we should rest” breaks the pattern.'], ['She was tired, hungry and wanted to go home.', 1, '“Wanted to go home” doesn’t match the adjectives.'], ['Not only did he write the song, but he also performed it.', 0, 'Both halves have matching clauses.'], ['We came, we saw, we conquered.', 0, 'Three matching clauses.']],
      good: 'You can hear when a list breaks its pattern.', hint: 'Check that every item in a list has the same grammatical form.' },
    { n: 'Find the parallel ones', type: 'tap', scored: 1, h: 'Find the parallel ones', passage: 'para', answer: [1, 4, 5], p: 'Tap the 3 sentences that use parallel structure.',
      good: 'In each one, every part follows the same pattern.', hint: 'Look for lists where every item has the same form.', reveal: 'Sentences 2, 5 and 6 are parallel.' },
    ch('Which fixes “The coach told us to stretch, to hydrate and that we should rest”?', [['The coach told us to stretch, hydrate and rest.', 1, 'All three are now simple verbs after “to.”'], ['The coach told us stretching, to hydrate and rest.', 0, 'Now there are three different forms.'], ['The coach told us to stretch, hydrating and that we rest.', 0, 'Still mixed forms.']], { n: 'Check: fix it' }),
    ch('Why do speakers use parallel structure?', [['To make sentences longer.', 0, 'Parallelism is about pattern, not length.'], ['It creates rhythm and makes ideas easy to remember and compare.', 1, 'Matching patterns stick in listeners’ minds.'], ['Because it is required in every sentence.', 0, 'It’s needed in lists and pairs, and chosen for effect elsewhere.']], { n: 'Check: the effect' }),
    { type: 'results', h: 'Lucas lined it up!', quote: '“I like hiking, swimming and biking. Now it sounds smooth.”' }
  ]
}),
C({
  slug: 'hyphens-and-syntax', title: 'Style Choices: Hyphens & Syntax', grade: 'Grade 11',
  kicker: 'Grade 11 · Language · Conventions and style · About 12 minutes',
  sub: 'Help Sienna follow hyphen rules and vary her sentences for effect.',
  passages: { hy: { title: 'Sienna’s sentences', lines: 1, by: 'Sentences written for this lesson', paras: [[
    'She is a well-known author.', 'The author is well known.', 'We need a two hour break.', 'He gave a very-good speech.', 'It was a hard-won victory.', 'The highly-rated film opened on Friday.']] } },
  slides: [
    { type: 'title' },
    sc('Sienna', '#F1C7A1', '#2B1B14', 'long', 'Why is it “well-known author” but “the author is well known”?', 'This is Sienna. She noticed that “well-known” sometimes has a hyphen and sometimes does not, and she wants to know why. Mr. Reyes says one rule explains it, and then we will look at sentence variety too.', 'One rule explains it. Then we’ll make your sentences sing.'),
    { type: 'objectives', items: ['Hyphenate compound modifiers before a noun', 'Leave hyphens out after the noun and after “-ly” words', 'Vary sentence structure for effect'], standards: 'observe hyphenation conventions (L.11-12.2a); vary syntax for effect (L.11-12.3a)' },
    { n: 'Hyphen rules', type: 'teach', h: 'Hyphens and style', cards: [['Before the noun', 'Join two words that act as one describer.', 'a <b>well-known</b> author'], ['After the noun', 'No hyphen needed.', 'The author is <b>well known</b>.'], ['No hyphen with “-ly” or “very”', 'These already describe the next word.', 'a <b>highly rated</b> film'], ['Vary your syntax', 'Mix long and short sentences. A short one after long ones adds punch.', 'Then, silence.']] },
    { type: 'passage', h: 'Read Sienna’s sentences', passage: 'hy', tag: 'About 1 minute', after: 'Check each describer: before or after the noun? Is there an “-ly” word?' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Correct or needs a fix?', p: 'Label each sentence.', cats: ['Correct', 'Needs a fix'],
      items: [['She is a well-known author.', 0, 'A compound describer before the noun takes a hyphen.'], ['The author is well known.', 0, 'After the noun, no hyphen.'], ['We need a two hour break.', 1, 'It should be “two-hour break,” before the noun.'], ['He gave a very-good speech.', 1, 'No hyphen after “very.”'], ['It was a hard-won victory.', 0, 'A compound describer before the noun.'], ['The highly-rated film opened on Friday.', 1, 'No hyphen after an “-ly” word: “highly rated.”']],
      good: 'You know when two words join forces and when they don’t need to.', hint: 'Is the describer before the noun? Does it start with an “-ly” word or “very”?' },
    { n: 'Find the correct ones', type: 'tap', scored: 1, h: 'Find the correct ones', passage: 'hy', answer: [0, 1, 4], p: 'Tap the 3 sentences that follow the hyphen rules.',
      good: 'Each one hyphenates only a compound describer that comes before the noun.', hint: 'Look for describers before a noun with no “-ly” or “very.” Also, describers after the noun take no hyphen.', reveal: 'Sentences 1, 2 and 5 follow the rules.' },
    ch('Which revision best varies the syntax of “The storm hit. The lights went out. We waited.”?', [['The storm hit, and the lights went out, and we waited.', 0, 'Joining with “and… and” is still flat.'], ['When the storm hit, the lights went out. We waited in the dark.', 1, 'A longer sentence builds up, and a short one lands with weight.'], ['The storm hit. The lights went out. We waited. It was dark.', 0, 'Even more short sentences in a row.']], { n: 'Check: vary it' }),
    ch('Why might a writer use a one-word sentence like “Silence.” after several long sentences?', [['It is a grammar mistake.', 0, 'Writers use fragments on purpose for effect.'], ['To create emphasis and a dramatic pause.', 1, 'The sudden short sentence makes readers stop.'], ['To fill space on the page.', 0, 'It is a deliberate style choice.']], { n: 'Check: style' }),
    { type: 'results', h: 'Sienna has style!', quote: '“A well-known author is well known. And a short sentence after long ones? Powerful.”' }
  ]
})
];
})()
