/* Comprehension Studio tour. */
ECDemo.teacherAt="#teach";
ECDemo.dash={cols:["Lesson","Score"],progress:["Inference","Claims and evidence","Inference","Metaphor and theme","Inference"],quiz:["5/5","4/5","5/5","3/5","4/5"]};
ECDemo.define(function(h){
  var go=function(i){return {run:async function(){VC.go(i);VC.reveal();await h.sleep(900)}}};
  return [
  ECDemo.signin("Ava"),
  {at:".lgrid",say:"This is Comprehension Studio, for grades six through twelve. It plays like an Articulate Storyline course, with Mr. Echols as the video host."},
  {at:'[data-l="reading-between-lines"]',do:"click",say:"Let's open the lesson on inference.",wait:1200},
  {at:"#side",say:"The menu on the left lists every slide. Slides unlock as the student finishes each activity. There's also a transcript and resources."},
  {at:"#host",say:"Mr. Echols welcomes students on video. Captions run below the slide."},
  go(1),
  {at:".tcards",say:"He teaches the strategy with cards that appear as he talks: a text clue, plus what you know, equals an inference."},
  go(3),
  {at:".tcards",say:"Then he thinks aloud, showing exactly how he makes an inference from two sentences."},
  go(4),
  {at:".passage",say:"Now the student finds the clues: tap the two sentences that show Mara missed her bus.",run:async function(){var a=VC.L.slides[4].answer;for(var i=0;i<a.length;i++){await h.click('.sent[data-i="'+a[i]+'"]');await h.sleep(400)}await h.click("#check");await h.sleep(1200)}},
  {need:true,at:".layer .card",say:"Feedback explains the answer. Next stays locked until the activity is done, just like Storyline triggers.",run:async function(){await h.sleep(800);var b=document.querySelector(".layer button");if(b)await h.click(b);await h.sleep(800)}},
  go(8),
  {at:"#wr",say:"Every lesson ends with a short written answer. A checklist shows what a strong answer needs, and made-up words aren't accepted.",do:"type",value:"At the end, Mara feels proud. I can tell because the text says she started the long walk home, “humming.” This shows she is happy she helped."},
  {at:"#check",do:"click",say:"Check my writing.",wait:1500},
  {need:true,at:".layer .card",say:"When everything on the checklist is there, the student sees a model answer to compare.",run:async function(){await h.sleep(800);var b=document.querySelector(".layer button");if(b)await h.click(b);await h.sleep(800)}},
  {need:true,at:".ec-meet",say:"Join Mr. Echols live opens Google Meet when he turns it on in Control Center."},
  {at:"#cc",say:"Captions, visual alerts and a transcript support students who are deaf or hard of hearing. Easier reading helps students with dyslexia. And the teacher can set the language to Spanish, French, Mandarin or Portuguese."}
]});
