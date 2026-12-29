/* Paper Dragon tour: a short sample game, then word toss. Works in all three schools (dragon, phoenix, hurricane). */
ECDemo.teacherAt=false;
ECDemo.define(function(h){
  function right(){try{var q=document.querySelector("#q").textContent,o=[].slice.call(document.querySelectorAll(".opts button"));for(var l in READ){var A=READ[l].k.concat.apply(READ[l].k,READ[l].p.map(function(p){return p.q}));for(var i=0;i<A.length;i++)if(A[i][1]===q)for(var j=0;j<o.length;j++)if(o[j].querySelector("span").textContent===A[i][2])return o[j]}}catch(e){}return document.querySelector(".opts button")}
  return [
  {need:true,at:"#cg-name",do:"type",value:"Ava",say:"First, type your first name, just like you do in class."},
  {need:true,at:{text:"Start"},do:"click",say:"Then tap Start.",wait:900},
  {need:true,at:".goal",say:"This is Paper Dragon. Students answer reading and math questions, and each set of right answers lets them build something in 3D."},
  {need:true,at:"[data-ready]",do:"click",say:"The instructions show a finished game first. Let's start playing.",wait:900},
  {need:true,at:"#school",say:"The School menu changes the whole game. Elementary folds a dragon, middle school raises a phoenix, and high school builds a hurricane."},
  {at:"[data-go=read]",do:"click",say:"Let's try reading. The wings flap, and a question drops down.",wait:1200},
  {at:"[data-t='*']",do:"click",say:"Every question can explain itself. What does this mean gives a definition in plain words.",wait:900},
  {at:".opts",say:"Choose an answer. A first miss gives a hint. A second miss shows the answer and the reason.",run:async function(){var b=right();if(b)await h.click(b);await h.sleep(900)}},
  {need:true,at:".dragon",say:"After every set of right answers, students slide to make the next fold with their own hands."},
  {need:true,at:"[data-v=home]",do:"click",say:"Work is saved, so a student can stop and come back.",wait:900},
  {need:true,at:"[data-toss=math]",do:"click",say:"Word toss practices vocabulary. The creature throws out words, and students catch the one that fits the meaning.",wait:2600},
  {need:true,at:"[data-hold]",do:"click",say:"Hold words still helps students who need more time."},
  {need:true,at:{text:"Stop playing"},do:"click",say:"A ten-question quiz checks each level, and the scores go to the teacher.",wait:800}
]});
