ECDemo.define(function(h){return [
  {at:"h1",say:"Honeycomb Hustle! Two teams race to build a path of hexagons across the beehive."},
  ECDemo.signin("Sam"),
  {at:"#gradeSeg",need:true,say:"First pick a grade, the kind of problems, and the size of the board."},
  {at:"#modeSeg",need:true,say:"Play two teams against each other, or one team against the computer."},
  {at:"#card",say:"This card shows whose turn it is."},
  {at:"#board g.cell.open",do:"click",say:"Tap any open hexagon to get a problem.",wait:900},
  {at:"#card .q",need:true,say:"Read the problem carefully. Use scratch paper if you need it."},
  {at:"#card .choices",need:true,say:"Then pick your answer. You can tap it, or press the number key next to it."},
  {at:"#card .choice",need:true,do:"click",say:"Right answers claim the hexagon for your team. A wrong answer leaves it open for the other team.",wait:1400},
  {at:"#board",say:"Connect your hexagons from one side of the hive to the other to win."},
  {at:"#newGame",say:"Tap New game any time to start over. Now it's your turn!"}
]});
