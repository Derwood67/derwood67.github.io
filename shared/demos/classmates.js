ECDemo.define(function(h){return [
  {at:"#title",say:"How Well Do You Know Your Classmates? A spinning word game for the whole class, with a voice in English and Spanish."},
  ECDemo.signin("Sam"),
  {need:true,at:"#startGame",do:"click",say:"Press Start. The title spins, and the voice says the name of the game and reads the directions.",wait:3500},
  {at:"#scores",say:"The scoreboard lists the class. These are sample names, not real students."},
  {at:"#spinName",do:"click",say:"Spin for a player. The letters spin and stop on the next student's name.",wait:5000},
  {need:true,at:"#go",do:"click",say:"That student gets five minutes on the clock.",wait:4500},
  {at:"#tiles",say:"The letters spin and stop on a scrambled word that describes a person, like zany, plucky or curious."},
  {at:"#slots",run:function(){window.CMDemo&&CMDemo.solve()},say:"Tap the letters in order to spell the word. A right answer gets a point, confetti, and the word's meaning.",wait:3500},
  {need:true,at:"#clue",say:"Stuck? Clue gives a hint."},
  {need:true,at:"#spinL",say:"The Spin letters button stays locked until the teacher unlocks it in Control Center."},
  {at:"#stage",run:function(){window.CMDemo&&CMDemo.part(2)},say:"Part 2: Can you spell your classmate's name? Classmates' names come up scrambled, and Clue says the name out loud.",wait:4500},
  {at:"#stage",run:function(){window.CMDemo&&CMDemo.part(3)},say:"Part 3: Can you decode the clues? Students read an original mystery story, unscramble the secret clue word, then decide who did it.",wait:5000},
  {need:true,at:"#readS",say:"Read to me reads the whole mystery out loud, in English and then in Spanish."},
  {at:"#timer",say:"When time runs out, a buzzer rings, and the letters spin to pick the next player. Students can also video record their turn and send it to the teacher."}
]});
