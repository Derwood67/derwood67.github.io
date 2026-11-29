ECDemo.define(function(h){return [
  {at:"h1",say:"Crack the Code! The Crown Jewels are locked in a safe. Use the clues to figure out the secret number."},
  ECDemo.signin("Sam"),
  {at:"#lvl",need:true,say:"Pick Easy, Medium or Hard. Harder safes have more digits and fewer clues."},
  {at:"#ch",need:true,say:"These are the clues. Each one is a guess someone already tried, and it tells you how many numbers are right, and whether they are in the right place."},
  {at:".tracker",need:true,say:"Use the number tracker to keep notes. Tap a number once to cross it out, and twice to circle it."},
  {at:'button[data-d="1"]',do:"click",say:"When you have an idea, tap numbers on the keypad to make a guess.",early:true,wait:300},
  {at:'button[data-d="2"]',do:"click",early:true,wait:300},
  {at:'button[data-d="3"]',do:"click",early:true,wait:300},
  {at:"#b-test",need:true,do:"click",say:"Test my guess checks your guess against every clue. A check mark means it fits that clue. An X means it doesn't.",wait:1200},
  {at:"#b-clue",need:true,say:"Stuck? You can get a new clue, or reveal one number. You earn more stars if you use fewer helps."},
  {at:"#b-open",need:true,say:"When your guess fits every clue, tap Open the safe. Now it's your turn to crack the code!"}
]});
