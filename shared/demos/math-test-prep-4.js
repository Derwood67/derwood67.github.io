/* Grade 4 Math Test Prep tour. The shared demo adds the teacher part (sample dashboard, Lock & assign, Reading tool box) after these steps. */
ECDemo.teacherAt="#teachBtn";
ECDemo.dash={cols:["Practice right","Module test","Status"],
  progress:["Module 3 · 100%","Module 3 · 70%","Module 2 · 100%","Module 1 · 40%","Module 2 · 75%"],
  quiz:["Module 2 · 9/10","Module 2 · 8/10","Module 2 · 10/10","Locked","Module 1 · 7/10"]};
ECDemo.define(function(h){
  async function tryUntilRight(){var q=document.querySelector("#app .q");if(!q)return;
    var bs=q.querySelectorAll(".choices button");
    for(var i=0;i<bs.length;i++){if(q.querySelector(".fb.y"))break;if(bs[i].disabled)continue;await h.click(bs[i]);await h.sleep(900)}}
  return [
  ECDemo.signin("Ava"),
  {at:"h1",say:"This is Grade "+(ECDemo.slug.slice(-1))+" Math Test Prep, built on Eureka Math squared and the NCDPI standards. Each module is separate, with lesson examples."},
  {at:".mods",say:"Students pick a module. Each card shows the module's lessons and its standards."},
  {at:".mod",do:"click",say:"Let's open Module 1.",wait:900},
  {at:"#mt",say:"The module test stays locked until every practice question in the module is answered correctly. The button counts how many are done."},
  {need:true,at:"#app .card h2, #lesson h2",say:"Every lesson has a big idea, its standard, and a worked example."},
  {need:true,at:"#nx",do:"click",say:"Show step reveals the worked example one step at a time, and Read aloud reads it to the student.",wait:900},
  {need:true,at:"#all",do:"click",wait:900},
  {at:"#app .q",say:"In Try it, students answer each practice question. A wrong answer says Not yet, try again, until they get it right.",run:async function(){await tryUntilRight()}},
  {need:true,at:"#app .q .fb.y",say:"A right answer shows why it's right, and counts toward unlocking the module test."},
  {need:true,at:"#nl",say:"Next goes on to the following lesson."},
  {at:"#mixBtn",do:"click",say:"EOG mixed review pulls questions from every module, like the end-of-grade test.",wait:900},
  {need:true,at:"#app h2",say:"Twenty questions in a mix of standards, each tagged with its standard and module."}
]});
