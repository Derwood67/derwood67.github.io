/* Place Value Power tour. The shared demo adds the teacher part (sample dashboard, Lock & assign, Reading tool box) after these steps. */
ECDemo.teacherAt="#tbtn";
ECDemo.dash={cols:["Question set","Score","Status"],
  progress:["Decimals","Whole numbers","CDA Practice","Whole numbers","Mixed"],
  quiz:["10/10","8/10","10/10","5/10","7/10"]};
ECDemo.define(function(h){
  function rightOpt(){try{var a=S.q&&S.q.ans;if(typeof a==="number")return document.querySelector('#opts .opt[data-i="'+a+'"]')}catch(e){}return document.querySelector("#opts .opt")}
  return [
  ECDemo.signin("Ava"),
  {at:"h1",say:"This is Place Value Power. Students practice ten times and one tenth the value, the place value skill on the CDA and the EOG."},
  {at:".modes, .mode",say:"There are two ways to play. Practice is on your own, ten questions with steps after each answer. Group Review puts teams on the board with steals and a scoreboard."},
  {need:true,at:{text:"Decimals"},say:"Pick a question set: whole numbers for fourth grade, decimals for fifth grade, a mix of both, or CDA Practice in the test style."},
  {at:"#startBtn",do:"click",say:"Let's start with whole numbers. Tap Start practice.",wait:900},
  {at:"#qt",say:"Each question asks where a digit has ten times, or one tenth, the value of the same digit in another number. The key words are highlighted."},
  {need:true,at:"#hb",do:"click",say:"Stuck? Need a hint gives a nudge without giving the answer away.",wait:900},
  {at:"#opts",say:"Choose an answer.",run:async function(){var b=rightOpt();if(b)await h.click(b);await h.sleep(700)}},
  {need:true,at:"#ex",say:"Right or wrong, the steps show up right away. The place value chart lines up both numbers, so students can see the digit move one place left or right."},
  {need:true,at:"#nx",do:"click",say:"Next question keeps the round going. Ten questions, and the dots at the top track each answer.",wait:800},
  {need:true,at:"#dots",say:"Green dots are correct answers. At the end, students see their score and can try a new round with new numbers."}
]});
