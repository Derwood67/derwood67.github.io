/* Place Value & Operations Review tour. The shared demo adds the teacher part (sample dashboard, Lock & assign, Reading tool box) after these steps. */
ECDemo.teacherAt="#tbtn";
ECDemo.dash={cols:["Questions right","Needs work on","Status"],
  progress:["20 of 20","16 of 20","19 of 20","10 of 20","14 of 20"],
  quiz:["—","Powers of 10","Estimating","Place value","Division"]};
ECDemo.define(function(h){
  function rightOpt(){try{if(S.q&&S.q.type!=="input")return document.querySelectorAll("#opts .opt")[S.q.ans]}catch(e){}return document.querySelector("#opts .opt")}
  return [
  ECDemo.signin("Ava"),
  {at:"h1",say:"This is Place Value and Operations Review, a practice check built like the Grade 5 Module 1 assessment, for a class review before the real one."},
  {at:"#start",say:"Students practice on their own at their own pace, or the class plays Group Review with teams, steals, and a scoreboard."},
  {need:true,at:"#mix",say:"The teacher can mix up the order of the questions."},
  {at:"#startBtn",do:"click",say:"Let's start practice.",wait:900},
  {at:"#stem",say:"Each question looks like the assessment. The tag shows the skill, like ten times and one tenth the value."},
  {need:true,at:"#readB",say:"Read it to me reads the question out loud, and Need a hint gives a nudge."},
  {at:"#opts",say:"Choose an answer.",run:async function(){var b=rightOpt();if(b)await h.click(b);await h.sleep(700)}},
  {need:true,at:"#ex",say:"The detailed explanation shows the answer and every step, so the class can talk it through."},
  {need:true,at:"#nextB",do:"click",say:"Next question moves on. The dots at the top track every answer.",wait:800},
  {need:true,at:".rq-pill",say:"Each student also takes the required quiz, and the score goes straight to Mr. Echols."}
]});
