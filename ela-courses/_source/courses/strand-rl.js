(() => {
const coach = { name: 'Ms. Hart, ELA coach', skin: '#7A4B2F', hair: '#2B1B14', shirt: '#C4561F', style: 'puffs', glasses: 1 };
const C = (o) => Object.assign({ palette: 'rl', strand: 'Reading Literature' }, o);
const ch = (h, opts, x = {}) => Object.assign({ n: x.n || 'Check', type: 'choice', scored: 1, h, opts }, x);
return [
C({
  slug: 'point-of-view-detective', title: 'Who’s Telling? Point of View Detective', grade: 'Grade 6',
  kicker: 'Grade 6 · Reading Literature · Point of view · About 10 minutes',
  sub: 'Help Aaliyah see how a narrator’s point of view shapes what readers believe.',
  passages: { kid: { title: 'The New Kid', by: 'An original short story written for this lesson', paras: [
    ['I knew the new kid was going to be trouble the second he walked into Room 214.', 'He didn’t smile, he didn’t say hello, and he sat in my seat by the window like he owned it.', 'When Ms. Lopez asked him to introduce himself, he just stared at his shoes and mumbled, “Theo.”', 'Rude, I thought.'],
    ['At lunch, I watched him eat alone and decided he must think he was too good for us.', 'Then, on Friday, I saw him at the bus stop holding his little sister’s hand, signing to her with quick, careful fingers.', 'She laughed at something he signed, and for the first time all week, so did he.', 'I realized I had never once heard Theo’s side of anything.']] } },
  slides: [
    { type: 'title' },
    { n: 'Meet Aaliyah', type: 'scenario', h: 'Meet Aaliyah', who: { name: 'Aaliyah', skin: '#8A5A3C', hair: '#1A1210', shirt: '#2F7D8C', style: 'puffs' },
      line: 'The story says Theo is rude. So Theo is rude.', coach: Object.assign({ line: 'The story doesn’t say it. The <i>narrator</i> does. Let’s ask who’s telling.' }, coach), coachAt: 6,
      say: 'This is Aaliyah. She read a story about a new student named Theo, and she is sure Theo is rude because the story says so. Her coach, Ms. Hart, points out that it is the narrator who says so. Let’s find out who is telling the story, and whether we can trust them.' },
    { type: 'objectives', items: ['Identify first-person and third-person points of view', 'Tell a narrator’s opinions from facts', 'Explain how point of view shapes what readers know'], standards: 'explain how an author develops the point of view of the narrator (RL.6.6)' },
    { n: 'Points of view', type: 'teach', h: 'Who is telling the story?', cards: [['First person', 'The narrator is a character and uses <b>I</b> and <b>we</b>. We only know what this narrator sees and thinks.', '“I grabbed my backpack and ran.”'], ['Third person limited', 'An outside narrator uses <b>he</b>, <b>she</b> or <b>they</b> and follows one character’s thoughts.', '“Leo felt his stomach drop.”'], ['Third person omniscient', 'An outside narrator knows what <b>every</b> character thinks and feels.', '“Ana worried; across town, Ben hoped for snow.”']], aha: 'A first-person narrator can be wrong. Their opinions are not always facts.' },
    { type: 'passage', h: 'Read the story', passage: 'kid', tag: 'About 2 minutes', after: 'As you read, ask: Is the narrator telling facts, or opinions?' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Which point of view?', p: 'These lines come from different stories. Label each one.', cats: ['First person', 'Third limited', 'Third omniscient'],
      items: [['“I grabbed my backpack and ran for the bus.”', 0, 'The narrator says “I,” so it is first person.'], ['“Maya wondered whether anyone would notice she was gone.”', 1, 'An outside narrator shares one character’s thoughts.'], ['“Each friend kept a secret: Ana was moving, Ben was failing math, and Cal had lost the dog.”', 2, 'The narrator knows every character’s secret.'], ['“We had never seen a storm like that.”', 0, '“We” means the narrator is part of the story.'], ['“Leo felt his stomach drop as the coach read the list.”', 1, 'We are inside only Leo’s feelings.'], ['“Ana dreaded the test, while her brother secretly hoped it would snow.”', 2, 'We know what two different characters feel.']],
      good: 'You can tell who is telling a story by the pronouns and by whose thoughts we can see.', hint: 'Look for “I” or “we” first. Then ask: does the narrator know one character’s thoughts, or everyone’s?' },
    { n: 'Opinion or fact?', type: 'tap', scored: 1, h: 'Opinion or fact?', passage: 'kid', need: 2, answer: [0, 3, 4],
      p: 'Tap 2 sentences where the narrator’s <b>opinion</b>, not a fact, shapes how we see Theo.',
      good: 'The narrator decides Theo is “trouble,” “rude” and “too good for us” without ever asking him. Those are guesses, not facts.',
      hint: 'Facts can be seen by anyone. Look for sentences where the narrator <b>decides</b> or <b>thinks</b> something about Theo.',
      reveal: 'The green sentences are the narrator’s opinions: “trouble,” “rude” and “too good for us.”' },
    ch('What point of view is “The New Kid” told from?', [['Third person omniscient', 0, 'We never learn what Theo is thinking, so the narrator does not know everyone’s thoughts.'], ['First person', 1, 'The narrator is a student in the story who says “I,” so we only see what they see.'], ['Third person limited', 0, 'The narrator is not outside the story. They say “I” and are one of Theo’s classmates.']], { n: 'Check: point of view' }),
    ch('How does the narrator’s point of view affect the story?', [['We learn what every character thinks.', 0, 'We never hear Theo’s thoughts. That is the point.'], ['We see Theo only through the narrator’s unfair guesses, so we misjudge him too, until the end.', 1, 'Because the narrator is wrong about Theo, readers are surprised at the bus stop, just like the narrator.'], ['It makes the story funnier.', 0, 'The point of view creates surprise and a lesson about judging others, not jokes.']], { n: 'Check: the effect' }),
    { type: 'results', h: 'Aaliyah sees it now!', quote: '“The narrator thought Theo was rude, but the narrator didn’t know his side. That’s point of view.”' }
  ]
}),
C({
  slug: 'dialogue-and-character', title: 'Say It Like You Mean It: Dialogue & Character', grade: 'Grade 8',
  kicker: 'Grade 8 · Reading Literature · Dialogue and character · About 10 minutes',
  sub: 'Help Diego discover how a scene where “nothing happens” reveals who characters really are.',
  passages: { recipe: { title: 'The Recipe', by: 'An original short story written for this lesson', paras: [
    ['“You’re measuring it wrong,” Grandma Rosa said, before Lucia had even opened the flour.', '“I haven’t measured anything yet,” Lucia said.', '“Exactly,” said Grandma Rosa, and she almost smiled.'],
    ['Lucia scooped a cup of flour and leveled it with a knife, the way the video had shown her.', '“A knife,” Grandma Rosa said slowly, as if the word tasted strange.', '“Your grandfather used his hand,” she added. “So did I.”', '“Then show me,” Lucia said.'],
    ['For a long moment, Grandma Rosa didn’t move.', 'Then she rolled up her sleeves, took Lucia’s hand in her own floury one, and said quietly, “Like this. Feel how much. You’ll know.”']] } },
  slides: [
    { type: 'title' },
    { n: 'Meet Diego', type: 'scenario', h: 'Meet Diego', who: { name: 'Diego', skin: '#B97A4F', hair: '#1E140E', shirt: '#2F7D8C', style: 'short' },
      line: 'Nothing happens in this scene. They just talk about flour.', coach: Object.assign({ line: 'Listen to <i>how</i> they talk. Dialogue can show more than action.' }, coach), coachAt: 6,
      say: 'This is Diego. He read a scene about a girl baking with her grandmother, and he thinks nothing happens because the characters just talk. Ms. Hart says dialogue can reveal more than action. Let’s listen closely.' },
    { type: 'objectives', items: ['Tell direct characterization from indirect characterization', 'Explain what dialogue reveals about a character', 'Analyze how dialogue moves the plot'], standards: 'analyze how lines of dialogue reveal aspects of a character or provoke a decision (RL.8.3)' },
    { n: 'How we learn about characters', type: 'teach', h: 'How we learn about characters', cards: [['Direct characterization', 'The narrator <b>tells</b> us what a character is like.', '“Grandma Rosa was stubborn.”'], ['Indirect characterization', 'We <b>infer</b> it from what a character says, does, thinks or how others react.', '“A knife,” she said slowly.'], ['Dialogue moves the plot', 'A line can start a conflict, reveal a secret or push a character to decide.', '“Then show me.”']], aha: 'Ask: What does this line show about the speaker, and what changes because of it?' },
    { type: 'passage', h: 'Read the scene', passage: 'recipe', tag: 'About 2 minutes', after: 'As you read, notice how Grandma Rosa’s words change.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Direct or indirect?', p: 'Label how each line shows character.', cats: ['Direct', 'Indirect'],
      items: [['Grandma Rosa was stubborn.', 0, 'The narrator tells us her trait.'], ['“A knife,” Grandma Rosa said slowly, as if the word tasted strange.', 1, 'We infer her opinion from how she speaks.'], ['Lucia scooped a cup of flour and leveled it with a knife.', 1, 'Her action shows she likes following steps exactly.'], ['Lucia was patient and curious.', 0, 'The traits are stated outright.'], ['“Then show me,” Lucia said.', 1, 'We infer that she is open to learning.'], ['Everyone knew Grandma Rosa had a soft heart.', 0, 'The narrator states it directly.']],
      good: 'You can tell when an author tells us a trait and when the author makes us work it out.', hint: 'If the line names the trait (stubborn, patient), it is direct. If you have to figure it out from words or actions, it is indirect.' },
    { n: 'Find the change', type: 'tap', scored: 1, h: 'Grandma Rosa softens', passage: 'recipe', answer: [2, 8], p: 'Tap the 2 sentences that show Grandma Rosa beginning to soften toward Lucia.',
      good: 'She “almost smiled” early on, and at the end she takes Lucia’s hand and speaks “quietly.” Her words and actions grow warmer.',
      hint: 'Look for small actions and changes in <b>how</b> she speaks, not only what she says.', reveal: 'The green sentences show her softening: an almost-smile, then a quiet lesson hand in hand.' },
    ch('What does Lucia’s line “Then show me” reveal about her?', [['She is giving up on baking.', 0, 'She is asking to learn more, not quitting.'], ['She respects her grandmother’s way and wants to learn from her.', 1, 'Instead of arguing, she invites Grandma Rosa to teach her.'], ['She is angry at her grandmother.', 0, 'Her words are calm and short. They open a door rather than start a fight.']], { n: 'Check: what it reveals' }),
    ch('How does the dialogue move the plot of this scene?', [['It explains the recipe step by step.', 0, 'We never learn the full recipe. The dialogue is about the relationship.'], ['It turns a small argument about measuring into a moment of connection.', 1, 'Each line raises or eases the tension until Grandma Rosa decides to teach Lucia her way.'], ['It introduces a new character.', 0, 'Grandfather is mentioned, but the scene stays with Lucia and Grandma Rosa.']], { n: 'Check: moving the plot' }),
    { type: 'results', h: 'Diego hears it now!', quote: '“They’re not just talking about flour. They’re figuring each other out.”' }
  ]
}),
C({
  slug: 'flashback-and-foreshadowing', title: 'Time Travelers: Flashback & Foreshadowing', grade: 'Grade 9',
  kicker: 'Grade 9 · Reading Literature · Structure · About 10 minutes',
  sub: 'Help Zoe see why a story jumps back in time in the middle of the last four seconds of a game.',
  passages: { game: { title: 'The Last Shot', by: 'An original short story written for this lesson', paras: [
    ['The scoreboard read 54–53 with four seconds left, and the ball was in Kenji’s hands.'],
    ['Three years earlier, on a cracked driveway court, his father had told him, “Never rush the last shot. The clock is slower than you think.”', 'Kenji had laughed then, missing shot after shot until the streetlights came on.', 'His father had stayed outside until every ball went in.'],
    ['Now, in the roaring gym, Kenji took one breath, then another.', 'He noticed the defender’s left foot leaning, just slightly, toward the baseline.', 'Far up in the bleachers, a folded jacket rested on an empty seat, the one where his father always sat.', 'Kenji pump-faked, stepped right, and let the ball go.']] } },
  slides: [
    { type: 'title' },
    { n: 'Meet Zoe', type: 'scenario', h: 'Meet Zoe', who: { name: 'Zoe', skin: '#F1C7A1', hair: '#8A4B22', shirt: '#2F7D8C', style: 'long' },
      line: 'Why does it jump back three years? Just tell it in order!', coach: Object.assign({ line: 'Authors break time on purpose. Let’s find out what the jump does.' }, coach), coachAt: 6,
      say: 'This is Zoe. She read a story that jumps back three years right in the middle of a basketball game, and it confused her. Ms. Hart explains that authors break time on purpose. Let’s find out why.' },
    { type: 'objectives', items: ['Identify flashback and foreshadowing', 'Explain how structure creates tension', 'Analyze why an author orders events a certain way'], standards: 'analyze how an author’s choices about structure and order of events create tension or surprise (RL.9-10.5)' },
    { n: 'Bending time', type: 'teach', h: 'Bending time', cards: [['Flashback', 'A scene from <b>earlier</b> that interrupts the present story.', '“Three years earlier…”'], ['Foreshadowing', 'A <b>hint</b> about something that may happen or be revealed later.', 'An empty seat that is never explained.'], ['Pacing', 'Slowing down or speeding up time to build tension.', 'Four seconds that take a whole page.']], aha: 'Structure is a choice. Ask: Why tell it in this order?' },
    { type: 'passage', h: 'Read the story', passage: 'game', tag: 'About 2 minutes', after: 'As you read, notice when the story leaves the gym.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Present or flashback?', p: 'Label each sentence from the story.', cats: ['Present scene', 'Flashback'],
      items: [['The scoreboard read 54–53 with four seconds left.', 0, 'This is the game happening now.'], ['His father had told him, “Never rush the last shot.”', 1, '“Three years earlier” moves us back in time.'], ['Kenji had laughed then, missing shot after shot.', 1, '“Had laughed” and “then” show an earlier time.'], ['His father had stayed outside until every ball went in.', 1, 'Still on the driveway, years ago.'], ['Now, in the roaring gym, Kenji took one breath.', 0, '“Now” brings us back to the game.'], ['Kenji pump-faked, stepped right, and let the ball go.', 0, 'The final action of the present scene.']],
      good: 'Signal words like “three years earlier,” “had” and “now” tell readers when the story moves in time.', hint: 'Look for time signals: “earlier,” “then,” verbs with “had,” and “now.”' },
    { n: 'Find the hint', type: 'tap', scored: 1, h: 'Find the foreshadowing', passage: 'game', answer: [6], p: 'Tap the sentence that hints at something the reader may learn later.',
      good: 'The empty seat and folded jacket raise a question: where is Kenji’s father? That hint pulls readers forward.', hint: 'Look for a detail the story shows but does not explain.', reveal: 'The empty seat with the folded jacket hints that something has happened to Kenji’s father.' },
    ch('Why does the author put the flashback in the middle of the last four seconds?', [['To make the game easier to follow.', 0, 'The jump actually makes readers wait, which is the point.'], ['To slow time down, build tension and show why the father’s advice matters right now.', 1, 'Readers wait for the shot while learning what the moment means to Kenji.'], ['Because the author forgot to include it earlier.', 0, 'The placement is deliberate. It holds the shot in the air.']], { n: 'Check: the flashback' }),
    ch('What does the empty seat with the folded jacket most likely suggest?', [['The gym is not very crowded.', 0, 'The gym is “roaring.” One seat stands out because it matters.'], ['Kenji’s father is absent, raising the stakes and a question readers want answered.', 1, 'It foreshadows something the story may reveal later, and makes the shot even more personal.'], ['Someone forgot their jacket.', 0, 'Details in a short story are chosen on purpose. This one connects to the father.']], { n: 'Check: the foreshadowing' }),
    { type: 'results', h: 'Zoe gets the jump!', quote: '“The flashback freezes the shot in the air, and the empty seat makes me need to know what happened.”' }
  ]
}),
C({
  slug: 'tone-and-mood', title: 'Tone Tuners: Word Choice & Mood', grade: 'Grade 10',
  kicker: 'Grade 10 · Reading Literature · Figurative language and tone · About 10 minutes',
  sub: 'Help Ethan hear how word choice gives a story its tone and mood.',
  passages: { move: { title: 'Moving Day', by: 'An original short story written for this lesson', paras: [
    ['The apartment had been emptied like a pocket turned inside out.', 'Dust drifted through the light where the couch used to be, slow as a held breath.', 'Amara ran her hand along the doorframe, where pencil lines marked her height: age 5, age 8, age 12.'],
    ['The movers laughed in the hallway, loud and careless, their voices bouncing off bare walls.', 'Outside, the truck’s engine growled, impatient.', 'She pressed her palm flat against the last line, the one that said 15, as if she could keep it from leaving.']] } },
  slides: [
    { type: 'title' },
    { n: 'Meet Ethan', type: 'scenario', h: 'Meet Ethan', who: { name: 'Ethan', skin: '#E2B48F', hair: '#3A2516', shirt: '#2F7D8C', style: 'short', glasses: 1 },
      line: 'Tone and mood are the same thing, right?', coach: Object.assign({ line: 'Close! Tone is the author’s attitude. Mood is what <i>you</i> feel.' }, coach), coachAt: 6,
      say: 'This is Ethan. He thinks tone and mood mean the same thing. Ms. Hart explains the difference: tone is the author’s attitude, and mood is the feeling the reader gets. Let’s see how word choice creates both.' },
    { type: 'objectives', items: ['Identify similes, metaphors and personification', 'Tell tone from mood', 'Explain how word choice shapes tone'], standards: 'analyze the impact of word choices on meaning and tone (RL.9-10.4)' },
    { n: 'Tools of tone', type: 'teach', h: 'Tools of tone', cards: [['Simile and metaphor', 'Comparisons, with or without “like” or “as.”', '“slow as a held breath”'], ['Personification', 'Giving human traits to things that are not human.', '“The engine growled, impatient.”'], ['Tone vs. mood', '<b>Tone</b> is the author’s attitude. <b>Mood</b> is the feeling the reader gets.', 'Tender tone, wistful mood']], aha: 'Swap one word and the whole feeling can change.' },
    { type: 'passage', h: 'Read the story', passage: 'move', tag: 'About 1 minute', after: 'As you read, notice which words make you feel something.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Name the device', p: 'Label each phrase.', cats: ['Simile', 'Metaphor', 'Personification'],
      items: [['“emptied like a pocket turned inside out”', 0, 'A comparison using “like.”'], ['“slow as a held breath”', 0, 'A comparison using “as.”'], ['“the truck’s engine growled, impatient”', 2, 'An engine cannot feel impatient. That is a human trait.'], ['“The hallway was a tunnel of echoes.”', 1, 'It says the hallway <i>is</i> a tunnel, with no “like” or “as.”'], ['“Her memories were boxes no one could carry.”', 1, 'A direct comparison without “like” or “as.”'], ['“The wind whispered at the window.”', 2, 'Wind cannot whisper. That is personification.']],
      good: 'You can name each device, and each one adds to the story’s feeling.', hint: 'Look for “like” or “as” (simile), “is/was” comparisons (metaphor), or things acting human (personification).' },
    { n: 'Find the contrast', type: 'tap', scored: 1, h: 'Find the contrast', passage: 'move', answer: [3], p: 'Tap the sentence whose mood clashes with the rest of the story.',
      good: 'The movers’ loud, careless laughter clashes with Amara’s quiet goodbye, which makes her sadness stand out.', hint: 'Most of the story is quiet and slow. Look for something loud.', reveal: 'The movers’ loud laughter is the one moment that breaks the quiet mood.' },
    ch('Which best describes the tone of “Moving Day”?', [['Cheerful and excited', 0, 'Nothing in the story celebrates the move. Notice “emptied” and “keep it from leaving.”'], ['Wistful and tender', 1, 'Soft images like dust and pencil lines show a gentle, sad attitude toward leaving home.'], ['Angry and bitter', 0, 'The story is sad, but there is no anger in Amara’s actions.'], ['Neutral and scientific', 0, 'The figurative language is full of feeling, not neutral.']], { n: 'Check: tone' }),
    ch('Why does the author include the movers’ loud laughter?', [['To show the movers are bad at their job.', 0, 'The story never judges their work. Their noise is there for contrast.'], ['To contrast with Amara’s quiet grief and make it feel sharper.', 1, 'The careless noise shows that this moment matters only to her.'], ['To make the story funny.', 0, 'Their laughter makes the mood lonelier, not funnier.']], { n: 'Check: the contrast' }),
    { type: 'results', h: 'Ethan can hear the tone!', quote: '“The author’s tone is tender, and the mood makes me feel wistful. The word choice does both.”' }
  ]
}),
C({
  slug: 'satire-and-irony', title: 'Reading Between the Lines: Satire & Irony', grade: 'Grade 12',
  kicker: 'Grade 12 · Reading Literature · Satire and irony · About 12 minutes',
  sub: 'Help Leah tell the difference between what a satire says and what it means.',
  passages: { plan: { title: 'A Bold Plan to End Homework Complaints', by: 'An original satire written for this lesson', paras: [
    ['Students across the nation complain that they have too much homework, and the solution is obvious: assign more.', 'If students spend every waking hour on worksheets, they will have no free time left in which to complain.'],
    ['Some critics worry that teenagers need sleep, but sleep has never once raised a test score.', 'Others suggest that family dinners matter, yet no dinner in history has been graded on a rubric.'],
    ['Under this plan, students will finally learn the most important lesson of all: that being busy is the same as learning.', 'Surely no one could object to a system so efficient that it removes childhood entirely.']] } },
  slides: [
    { type: 'title' },
    { n: 'Meet Leah', type: 'scenario', h: 'Meet Leah', who: { name: 'Leah', skin: '#F3D2B8', hair: '#C8A15A', shirt: '#2F7D8C', style: 'long' },
      line: 'This writer is terrible. They want to get rid of sleep!', coach: Object.assign({ line: 'Do they? Or do they want you to see how ridiculous the idea is?' }, coach), coachAt: 6,
      say: 'This is Leah. She read an essay that seems to argue for more homework and less sleep, and she is outraged. Ms. Hart asks whether the writer really means it. Let’s read between the lines.' },
    { type: 'objectives', items: ['Define satire, verbal irony and hyperbole', 'Separate what a text says from what it means', 'Identify the real target of a satire'], standards: 'analyze a case in which grasping point of view requires distinguishing what is directly stated from what is really meant, such as satire and irony (RL.11-12.6)' },
    { n: 'Tools of satire', type: 'teach', h: 'Tools of satire', cards: [['Satire', 'Humor and exaggeration used to <b>criticize</b> a real problem.', 'A “plan” so extreme it exposes a bad idea.'], ['Verbal irony', 'Saying the opposite of what you mean.', '“The solution is obvious: assign more.”'], ['Hyperbole', 'Extreme exaggeration for effect.', '“removes childhood entirely”']], aha: 'If a claim is too extreme for a reasonable person to mean, look for the real target.' },
    { type: 'passage', h: 'Read the essay', passage: 'plan', tag: 'About 2 minutes', after: 'As you read, ask: What is the writer really criticizing?' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Says or means?', p: 'Label each statement about the essay.', cats: ['What it literally says', 'What it really means'],
      items: [['Schools should assign more homework.', 0, 'This is the surface argument.'], ['Too much homework crowds out sleep, family and free time.', 1, 'The exaggeration points to this real concern.'], ['Being busy is the same as learning.', 0, 'The essay states it, but it is meant ironically.'], ['Being busy is not the same as learning.', 1, 'The writer’s real point, shown through irony.'], ['Students complain too much.', 0, 'The surface claim the satire mocks.'], ['Students’ complaints about homework deserve to be taken seriously.', 1, 'The real message beneath the joke.']],
      good: 'You can see both layers of a satire: the ridiculous surface and the serious point beneath it.', hint: 'Ask: Would a reasonable person actually believe this? If not, it is the surface, and its opposite is the real meaning.' },
    { n: 'Find the irony', type: 'tap', scored: 1, h: 'Spot the irony', passage: 'plan', answer: [4, 5], p: 'Tap the sentence where the exaggeration most clearly reveals the writer’s real point.',
      good: 'No one truly wants to “remove childhood entirely,” and few believe busy equals learning. The extremes give the joke away.', hint: 'Look near the end, where the claims become impossible to take seriously.', reveal: 'Both final sentences push the idea so far that the real criticism shows through.' },
    ch('What is the writer’s real purpose?', [['To convince schools to assign more homework.', 0, 'The argument is so extreme that it cannot be meant literally.'], ['To criticize too much homework by exaggerating the argument for it.', 1, 'By taking “more homework” to an absurd extreme, the writer shows what it costs students.'], ['To explain how to grade family dinners.', 0, 'That line is a joke that shows how silly the plan is.']], { n: 'Check: purpose' }),
    ch('How can a reader tell this essay is satire?', [['It has a title.', 0, 'All essays have titles. Look at the claims instead.'], ['Its claims are too extreme for a reasonable writer to mean, and they target a real issue.', 1, 'Absurd claims plus a real target are the clearest signs of satire.'], ['It uses long sentences.', 0, 'Sentence length does not signal satire.']], { n: 'Check: spotting satire' }),
    { type: 'results', h: 'Leah gets the joke!', quote: '“The writer doesn’t want more homework. They want us to see how ridiculous too much homework is.”' }
  ]
})
];
})()
