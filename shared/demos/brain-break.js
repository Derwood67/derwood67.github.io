/* Take a Me Time Break tour */
ECDemo.teacherAt=false;
ECDemo.define([
  {at:"#start h1",say:"This is Take a Me Time Break, a short rest for teachers. Pick a place, sit back and listen."},
  {at:".len",say:"Choose three, five, ten or fifteen minutes, or turn the timer off."},
  {at:"[data-w=lake]",do:"click",say:"There are five worlds in 3D. Let's sit by the mountain lake.",wait:3200},
  {need:true,at:"[data-a=view]",do:"click",say:"Change seat moves you around. You can also drag to look in any direction.",wait:3400},
  {need:true,at:"[data-a=tune]",do:"click",say:"The soft jazz is original music, made right in the page. There are six tunes.",wait:1500},
  {need:true,at:"[data-a=breathe]",do:"click",say:"Breathe with me guides slow breaths: in for four, out for six.",wait:7000},
  {need:true,at:"[data-a=breathe]",do:"click",say:"Tap it again to stop."},
  {need:true,at:"[data-a=let]",do:"click",say:"Let something go is for the thing on your mind.",wait:700},
  {need:true,at:"#tx",do:"type",value:"That stack of grading",say:"Write it down. Nobody sees it, and it isn't saved."},
  {need:true,at:"[data-a=send]",do:"click",say:"Then watch it float away.",wait:9000},
  {need:true,at:"[data-a=home]",do:"click",say:"When the timer ends, you can stay a little longer or head back."}
]);
