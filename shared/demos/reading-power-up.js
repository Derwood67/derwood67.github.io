/* Reading Power-Up tour. The shared demo adds the teacher part (sample dashboard, Lock & assign, Reading tool box) after these steps. */
ECDemo.teacherAt="#tbtn";
ECDemo.dash={cols:["Skills mastered","Last skill","Status"],
  progress:["14 of 18","9 of 18","12 of 18","3 of 18","7 of 18"],
  quiz:["RL.5.2 · 5/5","RI.5.2 · 4/5","RL.5.6 · 5/5","RL.5.1 · 2/5","RI.5.3 · 4/5"]};
ECDemo.define(function(h){
  function rightOpt(){try{var a=cur.qs[cur.i][2];return document.querySelector('#opts .opt[data-o="'+a+'"]')}catch(e){}return document.querySelector("#opts .opt")}
  return [
  ECDemo.signin("Ava"),
  {at:"h1",say:"This is Reading Power-Up. It covers the fifth grade reading standards from the class report, one skill at a time."},
  {need:true,at:"#mtxt",say:"The bar shows how many of the eighteen skills a student has mastered."},
  {at:"#shelves",say:"Skills are sorted into shelves from the class report: Fix first in red, Almost there, New skills, and Keep it strong. Students start with the red shelf."},
  {at:".sk.R",do:"click",say:"Let's open the first skill, Quote to prove it.",wait:900},
  {need:true,at:"#sfull",say:"The full standard is at the top, so students know exactly what they are working on."},
  {need:true,at:"#paper",say:"The passage stays on the screen the whole time, with numbered paragraphs. Some skills have two passages, with tabs to switch."},
  {need:true,at:".learn",say:"Learn it first gives a short lesson before any questions."},
  {at:"#ready",do:"click",say:"When they're ready, they start the five questions.",wait:900},
  {at:"#opts",say:"Choose an answer.",run:async function(){var b=rightOpt();if(b)await h.click(b);await h.sleep(700)}},
  {need:true,at:"#ex",say:"Every answer gets an explanation right away. A miss shows the correct letter and why."},
  {at:"#work",say:"Then the rest of the round.",run:async function(){for(var i=0;i<6;i++){var n=document.querySelector("#nx");if(n){await h.click(n);await h.sleep(500)}var b=document.querySelector("#opts .opt:not(:disabled)");if(!b)break;b=rightOpt()||b;await h.click(b);await h.sleep(500)}await h.sleep(600)}},
  {need:true,at:".res",say:"Five out of five earns Mastery. Fewer than five shows Almost, Not yet, or Sorry, with a nudge to review the lesson and try a new round."},
  {need:true,at:".rq-pill",say:"Each student also takes the required quiz, and the score goes straight to Mr. Echols."}
]});
