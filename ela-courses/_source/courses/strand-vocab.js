(() => {
const coach = { name: 'Ms. Lin, vocabulary coach', skin: '#F0CDA8', hair: '#120B07', shirt: '#6A3FC9', style: 'bun', glasses: 1 };
const C = (o) => Object.assign({ palette: 'vocab', strand: 'Vocabulary' }, o);
const ch = (h, opts, x = {}) => Object.assign({ n: x.n || 'Check', type: 'choice', scored: 1, h, opts }, x);
const sc = (name, skin, hair, style, line, say, coachLine) => ({ n: 'Meet ' + name, type: 'scenario', h: 'Meet ' + name, who: { name, skin, hair, shirt: '#D93D52', style }, line, coach: Object.assign({ line: coachLine }, coach), coachAt: 6, say });
return [
C({
  slug: 'root-hunters', title: 'Root Hunters: Greek & Latin Roots', grade: 'Grade 6',
  kicker: 'Grade 6 · Vocabulary · Greek and Latin roots · About 10 minutes',
  sub: 'Help Daniela unlock long words by finding the roots inside them.',
  passages: { roots: { title: 'Daniela’s word hunt', lines: 1, by: 'Sentences written for this lesson', paras: [[
    'A biologist studies living things.', 'The telescope let us see distant planets.', 'Please transport the boxes to the gym.', 'The audience could barely hear the actor.', 'Write your autograph on the poster.', 'The geology class collected rocks.']] } },
  slides: [
    { type: 'title' },
    sc('Daniela', '#C68B59', '#2B1B14', 'long', 'Long words scare me. I just skip them.', 'This is Daniela. When she sees a long word, she skips it. Ms. Lin says many long words are built from small Greek and Latin roots. Let’s go root hunting.', 'Long words are just roots snapped together. Let’s take them apart.'),
    { type: 'objectives', items: ['Find Greek and Latin roots inside words', 'Use roots to figure out a word’s meaning', 'Build meaning from a root plus a prefix or suffix'], standards: 'use Greek or Latin affixes and roots as clues to meaning (L.6.4b)' },
    { n: 'Common roots', type: 'teach', h: 'Roots to know', gap: 1.8, cards: [['bio', 'life', 'biology'], ['tele', 'far', 'telescope'], ['port', 'carry', 'transport'], ['aud', 'hear', 'audience'], ['graph / scrib', 'write', 'autograph, scribble'], ['spect / scope', 'see, look', 'spectator, microscope']], aha: 'Root + root = meaning. Tele (far) + scope (see) = a tool to see far.' },
    { type: 'passage', h: 'Read the sentences', passage: 'roots', tag: 'About 1 minute', after: 'Find a root in each sentence.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'What does the root mean?', p: 'Label each word by its root’s meaning.', cats: ['write', 'see', 'carry'],
      items: [['autograph', 0, '“graph” means write: you write your own name.'], ['inscribe', 0, '“scrib” means write: to write on something.'], ['spectator', 1, '“spect” means see: someone who watches.'], ['microscope', 1, '“scope” means see: a tool to see tiny things.'], ['portable', 2, '“port” means carry: easy to carry.'], ['export', 2, '“port” means carry: to carry goods out.']],
      good: 'You used roots to unlock six words.', hint: 'Find graph/scrib (write), spect/scope (see), or port (carry) inside each word.' },
    { n: 'Find the study words', type: 'tap', scored: 1, h: 'Find “the study of”', passage: 'roots', answer: [0, 5], p: 'Tap the 2 sentences with a word built on a root that means “the study of.”',
      good: '“Biologist” and “geology” both contain “-log,” from the Greek for word or study.', hint: 'Look for words with “log” in them.', reveal: '“Biologist” and “geology” both come from the root for “study.”' },
    ch('Using roots, what does “telephoto” most likely mean?', [['A photo of a telephone', 0, 'Think about what “tele” means: far.'], ['A camera lens that photographs things far away', 1, 'Tele (far) + photo (light, picture) = a picture of something far away.'], ['A very old photo', 0, 'No root here means old.']], { n: 'Check: telephoto' }),
    ch('“Bene” means good and “vol” means wish. A benevolent person is…', [['kind and wishes others well', 1, 'Good + wish = someone who wants good things for others.'], ['always in a hurry', 0, 'Neither root means fast.'], ['very loud', 0, '“Vol” here means wish, not volume.']], { n: 'Check: benevolent' }),
    { type: 'results', h: 'Daniela is a root hunter!', quote: '“Tele means far and scope means see. Long words aren’t scary anymore.”' }
  ]
}),
C({
  slug: 'context-clues', title: 'Clue Finders: Context Clues', grade: 'Grade 7',
  kicker: 'Grade 7 · Vocabulary · Context clues · About 10 minutes',
  sub: 'Help Ben figure out unknown words using the words around them.',
  passages: { clues: { title: 'Ben’s reading', lines: 1, by: 'Sentences written for this lesson', paras: [[
    'The hikers were famished after the long climb; they had not eaten since breakfast.', 'Unlike her gregarious brother, who chatted with everyone, Mia was quiet and shy.', 'The old bridge was precarious, swaying and creaking with every step.', 'The coach was adamant, or firmly unwilling to change her mind, about the new rule.', 'The lake was serene, as calm and peaceful as a sleeping cat.']] } },
  slides: [
    { type: 'title' },
    sc('Ben', '#F1C7A1', '#5A3A22', 'short', 'Every time I see a hard word, I stop and look it up.', 'This is Ben. He stops to look up every hard word, and it takes forever. Ms. Lin says the sentence around a word often gives it away. Let’s find the clues.', 'Often the sentence gives it away. Let’s look for clues first.'),
    { type: 'objectives', items: ['Identify four kinds of context clues', 'Use clues to figure out an unknown word', 'Check a guess against the sentence'], standards: 'use context as a clue to the meaning of a word or phrase (L.7.4a)' },
    { n: 'Four clues', type: 'teach', h: 'Four kinds of context clues', gap: 2, cards: [['Definition', 'The sentence tells you the meaning, often after “or” or dashes.', 'adamant, or firmly unwilling…'], ['Contrast', 'A word like “unlike” or “but” shows an opposite.', 'Unlike her gregarious brother…'], ['Example or description', 'Details show what the word looks like.', 'swaying and creaking'], ['Synonym', 'A word with a similar meaning is nearby.', 'serene, as calm and peaceful…']], aha: 'Read around the word. The meaning is often hiding in plain sight.' },
    { type: 'passage', h: 'Read the sentences', passage: 'clues', tag: 'About 1 minute', after: 'For each bold-feeling word, look around it for clues.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'What kind of clue?', p: 'Label the clue type for each word.', cats: ['Definition', 'Contrast', 'Example', 'Synonym'],
      items: [['adamant (“or firmly unwilling to change her mind”)', 0, 'The sentence defines it after “or.”'], ['gregarious (“Unlike… Mia was quiet and shy”)', 1, '“Unlike” shows it means the opposite of shy.'], ['precarious (“swaying and creaking”)', 2, 'The details describe it.'], ['serene (“as calm and peaceful”)', 3, 'Similar words sit right next to it.'], ['ancient (“very old — and crumbling”)', 0, 'The meaning is given between dashes.'], ['tranquil (“Unlike the noisy cafeteria”)', 1, '“Unlike” signals the opposite of noisy.']],
      good: 'You can name the clue, and the clue gives you the meaning.', hint: 'Look for “or” and dashes (definition), “unlike” (contrast), details (example), or similar words (synonym).' },
    { n: 'Find the contrast', type: 'tap', scored: 1, h: 'Find the contrast clue', passage: 'clues', answer: [1], p: 'Tap the sentence where a word’s meaning is shown by its opposite.',
      good: '“Unlike” tells us gregarious is the opposite of quiet and shy: it means outgoing and social.', hint: 'Look for the word “unlike.”', reveal: 'The gregarious sentence uses a contrast clue.' },
    ch('In sentence 1, “famished” means…', [['tired', 0, 'They might be tired, but the clue is about not eating since breakfast.'], ['extremely hungry', 1, 'The clue “had not eaten since breakfast” points to hunger.'], ['lost', 0, 'Nothing in the sentence suggests they were lost.']], { n: 'Check: famished' }),
    ch('In sentence 3, “precarious” means…', [['brand new', 0, 'An old, creaking bridge is not new.'], ['unsteady and dangerous', 1, '“Swaying and creaking” describe something unsafe.'], ['beautiful', 0, 'The details are about danger, not beauty.']], { n: 'Check: precarious' }),
    { type: 'results', h: 'Ben found the clues!', quote: '“I don’t stop for every word now. The sentence usually tells me.”' }
  ]
}),
C({
  slug: 'shades-of-meaning', title: 'Shades of Meaning: Connotation', grade: 'Grade 8',
  kicker: 'Grade 8 · Vocabulary · Connotation · About 10 minutes',
  sub: 'Help Hana see how words with the same meaning can carry very different feelings.',
  passages: { review: { title: 'A restaurant review', by: 'A review written for this lesson. The restaurant is made up.', paras: [[
    'The new restaurant downtown is cozy, with tables tucked close together.', 'The chef is bold with spices, and every dish smells inviting.', 'Our server was persistent, checking on us every few minutes.', 'The prices are modest for such generous portions.', 'Overall, it’s a lively spot for a weekend dinner.']] } },
  slides: [
    { type: 'title' },
    sc('Hana', '#F0CDA8', '#120B07', 'long', 'Cozy and cramped mean the same thing, right?', 'This is Hana. She thinks “cozy” and “cramped” mean the same thing. Ms. Lin agrees they describe the same room, but they feel very different. Let’s explore connotation.', 'Same room, very different feeling. That’s connotation.'),
    { type: 'objectives', items: ['Tell denotation from connotation', 'Sort words by positive, negative or neutral feeling', 'Explain how word choice shapes a reader’s opinion'], standards: 'distinguish among the connotations of words with similar denotations (L.8.5c)' },
    { n: 'Denotation and connotation', type: 'teach', h: 'Denotation and connotation', cards: [['Denotation', 'A word’s dictionary meaning.', 'small: not large'], ['Connotation', 'The feeling a word carries.', 'cozy 🙂 · cramped 🙁'], ['Writers choose', 'The same fact sounds different with a different word.', 'thrifty vs. stingy']], aha: 'Ask: Would I want to be described with this word?' },
    { type: 'passage', h: 'Read the review', passage: 'review', tag: 'About 1 minute', after: 'Does this reviewer like the restaurant? Which words tell you?' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Positive, negative or neutral?', p: 'Label each word’s connotation.', cats: ['Positive', 'Negative', 'Neutral'],
      items: [['confident', 0, 'Sounds like a strength.'], ['arrogant', 1, 'Too confident, in a bad way.'], ['curious', 0, 'A good kind of interest.'], ['nosy', 1, 'Interest that oversteps.'], ['thin', 2, 'Just a description.'], ['scrawny', 1, 'Thin in an unhealthy or unflattering way.']],
      good: 'You can feel the difference between words that mean nearly the same thing.', hint: 'Imagine someone calling you each word. Would you be pleased, upset, or neither?' },
    { n: 'Find the two-sided word', type: 'tap', scored: 1, h: 'Find the two-sided word', passage: 'review', answer: [2], p: 'Tap the sentence with a word that could be read as positive or negative.',
      good: '“Persistent” can mean attentive or pushy. Checking “every few minutes” leaves readers unsure which.', hint: 'Look for a word that could be a compliment or a complaint.', reveal: '“Persistent” could mean helpful or annoying.' },
    ch('Why did the reviewer write “cozy” instead of “cramped”?', [['Because the tables were far apart.', 0, '“Tucked close together” shows they were close.'], ['The facts are the same, but “cozy” makes readers want to visit.', 1, 'Connotation lets the writer shape how readers feel about the same fact.'], ['Because “cramped” is a harder word.', 0, 'Both are common words. The difference is feeling.']], { n: 'Check: word choice' }),
    ch('Which word has the most negative connotation for someone who saves money?', [['thrifty', 0, 'Thrifty sounds smart and careful.'], ['economical', 0, 'Economical sounds practical.'], ['stingy', 1, 'Stingy suggests being selfish with money.'], ['frugal', 0, 'Frugal is mostly neutral or positive.']], { n: 'Check: most negative' }),
    { type: 'results', h: 'Hana feels the difference!', quote: '“Cozy and cramped describe the same room, but only one makes me want to eat there.”' }
  ]
}),
C({
  slug: 'figuratively-speaking', title: 'Figuratively Speaking', grade: 'Grade 9',
  kicker: 'Grade 9 · Vocabulary · Figures of speech · About 10 minutes',
  sub: 'Help Felix interpret phrases that don’t mean exactly what they say.',
  passages: { figs: { title: 'Felix’s family story', lines: 1, by: 'A short piece written for this lesson', paras: [[
    'Grandpa passed away last spring, and the house has been quiet ever since.', 'At the service, there was a deafening silence before the music began.', 'My little brother cried a river when his ice cream fell.', 'Mom said we had to bite the bullet and clean out the attic.', 'We found a box of old letters that was pretty ugly but full of treasures.', 'I’ve told you a million times to label the boxes!']] } },
  slides: [
    { type: 'title' },
    sc('Felix', '#D9A47E', '#1E140E', 'short', '“Cried a river”? That’s impossible. This makes no sense.', 'This is Felix. He read that his little brother cried a river, and he thinks that makes no sense. Ms. Lin explains that writers often say things that are not literally true on purpose. Let’s decode them.', 'It’s not literal. It’s a figure of speech. Let’s decode them.'),
    { type: 'objectives', items: ['Identify euphemism, oxymoron, hyperbole and idiom', 'Interpret figurative phrases in context', 'Explain the effect of a figure of speech'], standards: 'interpret figures of speech such as euphemism and oxymoron in context (L.9-10.5a)' },
    { n: 'Figures of speech', type: 'teach', h: 'Four figures of speech', gap: 2, cards: [['Euphemism', 'A gentle way to say something hard.', 'passed away'], ['Oxymoron', 'Two opposite words side by side.', 'deafening silence'], ['Hyperbole', 'Huge exaggeration.', 'a million times'], ['Idiom', 'A phrase whose meaning isn’t in its words.', 'bite the bullet']], aha: 'If it can’t be literally true, ask what feeling or idea it’s really showing.' },
    { type: 'passage', h: 'Read the story', passage: 'figs', tag: 'About 1 minute', after: 'Find the phrase in each sentence that isn’t meant literally.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Name the figure of speech', p: 'Label each phrase.', cats: ['Euphemism', 'Oxymoron', 'Hyperbole', 'Idiom'],
      items: [['“passed away”', 0, 'A gentle way to say died.'], ['“deafening silence”', 1, 'Deafening and silence are opposites.'], ['“cried a river”', 2, 'A huge exaggeration of crying.'], ['“bite the bullet”', 3, 'Means to do something hard you can’t avoid.'], ['“pretty ugly”', 1, 'Pretty and ugly are opposites.'], ['“a million times”', 2, 'An exaggeration of how often.']],
      good: 'You decoded every figure of speech in the story.', hint: 'Is it gentle (euphemism), opposite words (oxymoron), exaggerated (hyperbole), or an expression (idiom)?' },
    { n: 'Find the euphemism', type: 'tap', scored: 1, h: 'Find the euphemism', passage: 'figs', answer: [0], p: 'Tap the sentence that softens a painful fact.',
      good: '“Passed away” is a gentle way to say that Grandpa died.', hint: 'Look for the saddest fact in the story.', reveal: '“Passed away” is the euphemism.' },
    ch('What is the effect of “deafening silence”?', [['It shows the room was very loud.', 0, 'There was silence. It just felt powerful.'], ['It shows the silence felt so intense that it was almost loud.', 1, 'The oxymoron captures a heavy, emotional quiet.'], ['It is a mistake by the writer.', 0, 'Oxymorons are chosen on purpose.']], { n: 'Check: oxymoron' }),
    ch('What does “bite the bullet” mean?', [['Eat something hard', 0, 'Idioms don’t mean what their words say.'], ['Do something unpleasant that can’t be avoided', 1, 'Cleaning the attic is a chore they have to face.'], ['Be very brave in a fight', 0, 'Close, but here it’s about facing a chore.']], { n: 'Check: idiom' }),
    { type: 'results', h: 'Felix gets it!', quote: '“My brother didn’t really cry a river. He just cried a lot. That’s hyperbole.”' }
  ]
}),
C({
  slug: 'analogies-word-relationships', title: 'Word Relationships: Analogies', grade: 'Grade 10',
  kicker: 'Grade 10 · Vocabulary · Analogies · About 10 minutes',
  sub: 'Help Isaiah find the relationship behind an analogy and complete it.',
  passages: { speech: { title: 'A team captain’s speech', lines: 1, by: 'A short speech written for this lesson', paras: [[
    'A team is like a clock: if one gear stops, the whole thing stops.', 'Practice is to a game what rehearsal is to a play.', 'Our captain is a compass; she points us in the right direction.', 'Giving up halfway is like baking half a cake.', 'Coach Ruiz has been coaching for twelve years.', 'Losing teaches us more than winning, the way falling teaches a toddler to walk.']] } },
  slides: [
    { type: 'title' },
    sc('Isaiah', '#5C3A24', '#120B07', 'short', 'Analogies on tests always trip me up.', 'This is Isaiah. Analogy questions on tests always trip him up. Ms. Lin says the trick is to name the relationship first. Let’s practice.', 'Name the relationship first. Then the answer almost picks itself.'),
    { type: 'objectives', items: ['Name common word relationships', 'Complete analogies by matching relationships', 'Interpret analogies in writing'], standards: 'analyze nuances in word meanings and relationships between words (L.9-10.5b)' },
    { n: 'Relationships', type: 'teach', h: 'Common relationships', gap: 2, cards: [['Synonyms', 'Same meaning.', 'candid : frank'], ['Antonyms', 'Opposite meaning.', 'frugal : wasteful'], ['Part to whole', 'One is part of the other.', 'page : book'], ['Cause and effect', 'One leads to the other.', 'drought : famine']], aha: 'Make a sentence: “A page is part of a book.” Then test the answer in the same sentence.' },
    { type: 'passage', h: 'Read the speech', passage: 'speech', tag: 'About 1 minute', after: 'Notice how the captain compares things.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Name the relationship', p: 'Label each word pair.', cats: ['Synonyms', 'Antonyms', 'Part to whole', 'Cause and effect'],
      items: [['page : book', 2, 'A page is part of a book.'], ['petal : flower', 2, 'A petal is part of a flower.'], ['candid : frank', 0, 'Both mean honest and direct.'], ['frugal : wasteful', 1, 'Opposites about spending.'], ['drought : famine', 3, 'A drought can cause a famine.'], ['practice : improvement', 3, 'Practice leads to improvement.']],
      good: 'Naming the relationship makes every analogy easier.', hint: 'Make a sentence linking the two words, like “A ___ is part of a ___.”' },
    { n: 'Find the odd one out', type: 'tap', scored: 1, h: 'Find the odd one out', passage: 'speech', answer: [4], p: 'Tap the sentence that makes no comparison at all.',
      good: 'It simply states a fact. Every other sentence compares two things.', hint: 'Look for a sentence with no “like,” “is to” or comparison.', reveal: '“Coach Ruiz has been coaching for twelve years” is a plain fact.' },
    ch('Complete the analogy. brush : painter :: scalpel : ___', [['hospital', 0, 'A scalpel is used in a hospital, but a brush isn’t “used in” a painter.'], ['surgeon', 1, 'A brush is a painter’s tool, and a scalpel is a surgeon’s tool.'], ['cut', 0, 'That names what it does, not who uses it.']], { n: 'Check: complete it' }),
    ch('In “Our captain is a compass,” what is being compared?', [['The captain’s size and a compass’s size', 0, 'The comparison is about what they do.'], ['The captain guides the team the way a compass guides travelers.', 1, 'Both show the right direction.'], ['The captain likes hiking.', 0, 'It’s a comparison, not a fact about hobbies.']], { n: 'Check: interpret it' }),
    { type: 'results', h: 'Isaiah cracked analogies!', quote: '“A brush is a painter’s tool, so a scalpel is a surgeon’s tool. Name it first.”' }
  ]
}),
C({
  slug: 'academic-vocabulary', title: 'Academic Words That Work', grade: 'Grade 12',
  kicker: 'Grade 12 · Vocabulary · Academic language · About 10 minutes',
  sub: 'Help Mateo replace vague words with precise academic verbs.',
  passages: { draft: { title: 'Mateo’s essay draft', by: 'A student draft written for this lesson', paras: [[
    'The author talks about how social media affects teens.', 'She says a lot of stuff about sleep and stress.', 'The author cites a school survey showing that students who scroll after midnight report more stress.', 'This is a big deal because it shows a pattern.', 'The author contrasts teens who set screen limits with those who do not.', 'In the end, the author evaluates whether schools should teach digital habits.']] } },
  slides: [
    { type: 'title' },
    sc('Mateo', '#C68B59', '#1E140E', 'short', 'My teacher says my essay is “too casual.” But it’s all correct!', 'This is Mateo. His essay is accurate, but his teacher says it sounds too casual. Ms. Lin says precise academic words would help. Let’s upgrade his draft.', 'Correct is good. Precise is better. Let’s upgrade your verbs.'),
    { type: 'objectives', items: ['Spot vague, casual words in academic writing', 'Choose precise academic verbs', 'Explain what key academic words mean'], standards: 'acquire and use accurately general academic words and phrases (L.11-12.6)' },
    { n: 'Precise verbs', type: 'teach', h: 'Verbs that do more', gap: 1.8, cards: [['argues', 'Takes a position and supports it.'], ['analyzes', 'Breaks something into parts to explain it.'], ['contrasts', 'Shows how two things differ.'], ['cites', 'Names a source as evidence.'], ['evaluates', 'Judges how strong or useful something is.'], ['infers', 'Reaches a conclusion from evidence.']], aha: 'Swap “talks about” and “says stuff” for a verb that shows exactly what the author does.' },
    { type: 'passage', h: 'Read Mateo’s draft', passage: 'draft', tag: 'About 1 minute', after: 'Which sentences sound precise? Which sound casual?' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Vague or precise?', p: 'Label each word or phrase.', cats: ['Vague', 'Precise'],
      items: [['talks about', 0, 'Doesn’t say what the author is doing.'], ['a lot of stuff', 0, 'Casual and unclear.'], ['a big deal', 0, 'Casual. Say “significant” instead.'], ['cites', 1, 'Shows the author names a source.'], ['contrasts', 1, 'Shows the author compares differences.'], ['evaluates', 1, 'Shows the author judges something.']],
      good: 'You can hear the difference between casual and academic language.', hint: 'Would this word fit in a textbook? Does it say exactly what the author does?' },
    { n: 'Find the precise verbs', type: 'tap', scored: 1, h: 'Find the precise verbs', passage: 'draft', answer: [2, 4, 5], p: 'Tap the 3 sentences that use precise academic verbs.',
      good: '“Cites,” “contrasts” and “evaluates” each tell exactly what the author does.', hint: 'Look for verbs from the teaching slide.', reveal: 'Sentences 3, 5 and 6 use precise academic verbs.' },
    ch('Which is the best revision of “The author talks about how social media affects teens”?', [['The author says stuff about teens and social media.', 0, 'Still vague and casual.'], ['The author argues that social media harms teens’ sleep and raises their stress.', 1, '“Argues” shows the author takes a position, and the claim is specific.'], ['The author is talking about social media a lot.', 0, 'Still vague.']], { n: 'Check: revise it' }),
    ch('What does it mean to “infer”?', [['To copy a quotation exactly', 0, 'That is quoting.'], ['To reach a conclusion from evidence and reasoning, not from a direct statement', 1, 'An inference reads between the lines using evidence.'], ['To disagree with an author', 0, 'That is critiquing or refuting.']], { n: 'Check: infer' }),
    { type: 'results', h: 'Mateo sounds academic!', quote: '“The author doesn’t just talk about it. She argues, cites and evaluates.”' }
  ]
})
];
})()
