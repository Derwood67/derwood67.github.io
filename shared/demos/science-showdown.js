ECDemo.define([
  ECDemo.signin("Sam"),
  {at:"#home h1",say:"Science Showdown is a live review game. The teacher runs it on the big screen, and every student plays on their own Chromebook."},
  {at:"#pin",say:"Students type the four-number game PIN from the big screen. Their first name fills in from class sign-in."},
  {at:"#hostbtn",say:"The teacher hosts with the teacher code.",run:function(){window.SDDemo&&SDDemo.lobby()},wait:300},
  {at:".pinbox",say:"The game PIN shows on the big screen. New PIN makes a fresh number at any time."},
  {at:"#chips",say:"Names pop up as students join. These are sample students. Tap a name to remove it."},
  {at:"#topic",say:"Pick the topic, the number of questions and the seconds for each one."},
  {at:"#hqt",say:"The question goes up with a countdown, and it can be read aloud.",run:function(){window.SDDemo&&SDDemo.ask()}},
  {at:"#htiles",say:"Students tap the matching color and shape on their Chromebooks. The faster a right answer comes in, the more points it earns."},
  {at:"#why",say:"When time is up, the answer is shown and read out loud, with how many students chose each answer and a short explanation tied to the standard.",run:function(){window.SDDemo&&SDDemo.reveal()}},
  {at:"#rows",say:"A leaderboard shows the top five after every question.",run:function(){window.SDDemo&&SDDemo.board()}},
  {at:"#pod",say:"At the end, the top three take the podium, and every student's score goes to the teacher's grades in Control Center.",run:function(){window.SDDemo&&SDDemo.podium()},wait:1500}
]);
