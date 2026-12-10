(() => {
/* Articulate Storyline-style course for Active & Passive Voice (Grades 4–5).
   Built with the ELA courses player: node active-passive-voice/course-src/build-course.js */
const coach = { name: 'Ms. Rivera, reading coach', skin: '#C68B59', hair: '#2A1A10', shirt: '#2453B3', style: 'long', glasses: 1 };
const ch = (h, opts, x = {}) => Object.assign({ n: x.n || 'Check', type: 'choice', scored: 1, h, opts }, x);
return {
  slug: 'voice-detectives', title: 'Voice Detectives: Who Did It?', grade: 'Grades 4–5', palette: 'wr', strand: 'Language',
  kicker: 'Grades 4–5 · Language · Active and passive voice · About 10 minutes',
  sub: 'Help Maya find the doer in every sentence and turn backward sentences around.',
  passages: { game: { title: 'Maya’s soccer report', by: 'A student draft written for this lesson', paras: [[
    'The game was won by our team on Saturday.', 'Kai kicked the first goal.', 'The second goal was scored by me.', 'Our coach cheered from the sideline.', 'Orange slices were brought by my mom.', 'Next week, we will play the Tigers.']] } },
  slides: [
    { type: 'title' },
    { n: 'Meet Maya', type: 'scenario', h: 'Meet Maya', who: { name: 'Maya', skin: '#8D5524', hair: '#1B110B', shirt: '#D93D52', style: 'puffs' },
      line: 'My teacher says some of my sentences sound backward. What does that mean?',
      coach: Object.assign({ line: 'Let’s be voice detectives. In every sentence, ask: who did it?' }, coach), coachAt: 6,
      say: 'This is Maya. She wrote a report about her soccer game. Her teacher says some sentences sound backward. Ms. Rivera will show her how to find the doer and turn those sentences around.' },
    { type: 'objectives', items: ['Find the doer in a sentence', 'Tell active voice from passive voice', 'Rewrite passive sentences in active voice, in the same tense'],
      standards: 'write clear sentences and use verb tenses correctly (L.4.1, L.5.1); an early start on active and passive voice (L.8.1b)' },
    { n: 'Active and passive', type: 'teach', h: 'Who did it?', cards: [
      ['Active voice', 'The <b>doer</b> comes <b>first</b> and does the action.', '<b>The dog</b> chased the ball.'],
      ['Passive voice', 'The thing that <b>gets</b> the action comes first. The doer comes after <b>by</b>.', 'The ball was chased <b>by the dog</b>.'],
      ['Three clues', 'A helping verb (<b>is, are, was, were, will be</b>) + an action word + <b>by</b> and the doer.', 'The cake <b>was eaten by</b> the children.']],
      aha: 'Ask: Who did it? If the doer is first, it is active. If the doer is after “by,” it is passive.' },
    { n: 'Every tense', type: 'teach', h: 'Passive voice in every tense', cards: [
      ['Present', 'Uses <b>is</b> or <b>are</b>.', 'The cookies <b>are baked</b> by Grandma. → Grandma <b>bakes</b> the cookies.'],
      ['Past', 'Uses <b>was</b> or <b>were</b>.', 'The cake <b>was eaten</b> by the children. → The children <b>ate</b> the cake.'],
      ['Future', 'Uses <b>will be</b>.', 'The pizza <b>will be delivered</b> by the driver. → The driver <b>will deliver</b> the pizza.']],
      aha: 'To fix it: move the doer to the front, take out the helping verb and “by,” and keep the same tense.' },
    { type: 'passage', h: 'Read Maya’s report', passage: 'game', tag: 'About 1 minute', after: 'Look for the three clues in every sentence.' },
    { n: 'Find the passive ones', type: 'tap', scored: 1, h: 'Find the passive sentences', passage: 'game', answer: [0, 2, 4], p: 'Tap the 3 sentences that are passive.',
      good: 'Each one has a helping verb, an action word, and “by” with the doer after it.', hint: 'Look for was or were, then the word “by.”', reveal: 'Sentences 1, 3 and 5 are passive.' },
    { n: 'Sort it out', type: 'sort', scored: 1, h: 'Active or passive?', p: 'Sort each sentence.', cats: ['Active', 'Passive'],
      items: [['Kai kicked the first goal.', 0, 'Kai is the doer, and Kai comes first.'], ['The second goal was scored by me.', 1, '“was scored by me” — the doer comes after “by.”'],
        ['Our coach cheered from the sideline.', 0, 'The coach did the cheering and comes first.'], ['Orange slices were brought by my mom.', 1, '“were brought by my mom” — passive.'],
        ['The trophy will be given by the coach.', 1, '“will be given by” — passive in the future tense.'], ['We will play the Tigers next week.', 0, '“We” are the doers, and we come first.']],
      good: 'You found the doer every time.', hint: 'Ask: who did it? Is the doer first, or after “by”?' },
    ch('Which sentence fixes “The game was won by our team on Saturday”?', [
      ['Our team won the game on Saturday.', 1, 'The doer (our team) comes first, and it stays in the past tense.'],
      ['Our team wins the game on Saturday.', 0, 'This changed the tense. The game already happened, so use “won.”'],
      ['The game won our team on Saturday.', 0, 'Now the game is doing the winning. That doesn’t make sense!']], { n: 'Fix it: past' }),
    ch('Which sentence fixes “The second goal was scored by me”?', [
      ['Me scored the second goal.', 0, 'Use “I” when you are the doer.'],
      ['I scored the second goal.', 1, '“I” is the doer, and it comes first.'],
      ['The second goal scored me.', 0, 'A goal can’t do the scoring.']], { n: 'Fix it: me or I' }),
    ch('Which sentence fixes “The trophy will be given by the coach”?', [
      ['The coach gave the trophy.', 0, 'This changed to the past tense. Keep it in the future.'],
      ['The coach will give the trophy.', 1, 'The doer comes first, and “will give” keeps the future tense.'],
      ['The trophy will give the coach.', 0, 'The trophy can’t do the giving.']], { n: 'Fix it: future' }),
    ch('Which sentence is in active voice?', [
      ['The cookies are baked by Grandma.', 0, '“are baked by” — passive.'],
      ['Grandma bakes the cookies.', 1, 'Grandma is the doer, and she comes first.'],
      ['The cookies were baked by Grandma.', 0, '“were baked by” — passive.']], { n: 'Check: spot active' }),
    { type: 'results', h: 'Maya is a voice detective!', quote: '“Who did it? Put the doer first. Keep the same tense.”' }
  ]
};
})()
