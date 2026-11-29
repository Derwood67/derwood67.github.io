/* Reading Level Check tour. The shared demo adds the teacher part (sample dashboard, Lock & assign, Reading tool box) after these steps. */
ECDemo.teacherAt="#b-teacher";
ECDemo.dash={cols:["Placement","Practice first","Status"],
  progress:["Level 6","Level 5","Level 5","Level 3","Level 4"],
  quiz:["Text evidence","Vocabulary","Informational","Literature","Vocabulary"]};
ECDemo.define(function(h){return [
  ECDemo.signin("Ava"),
  {at:"h1",say:"This is the Reading Level Check. Sixteen questions find the right reading level to start from."},
  {at:"#i-name",do:"type",value:"Ava",say:"Type your first name."},
  {at:"#i-grade",do:"select",value:"5",say:"Pick your grade. The check starts there."},
  {at:{text:"Start the check"},do:"click",wait:900},
  {at:".passage",say:"Read the short passage. If your teacher turned on read to me, buttons above it read the passage and the answers out loud, with captions."},
  {at:"#q-choices",say:"Choose the best answer, then tap Next.",run:async function(){var c=document.querySelector("#q-choices .choice");if(c)await h.click(c);await h.sleep(500);var n=document.querySelector("#b-next");if(n)await h.click(n)}},
  {at:"#trail",say:"Watch the trail. A right answer moves you up a level, and a miss moves you down, so the questions fit you.",
   run:async function(){for(var i=0;i<15;i++){var c=document.querySelectorAll("#q-choices .choice");if(!c.length)break;await h.click(c[i%3===2?1:0]);await h.sleep(120);var n=document.querySelector("#b-next");if(n)await h.click(n);await h.sleep(160)}await h.sleep(700)}},
  {need:true,at:"#r-level",say:"Ava's starting level, marked with a flag on the trail."},
  {need:true,at:"#r-skills",say:"Four skills, each with a score: literature, informational text, vocabulary in context, and text evidence."},
  {need:true,at:"#r-path",say:"Her reading path starts with the skill that needs the most practice. Each stop has a strategy and practice questions with instant feedback."}
]});
