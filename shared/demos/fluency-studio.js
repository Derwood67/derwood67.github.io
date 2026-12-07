/* Fluency Studio tour. The shared demo adds the teacher part (sample dashboard, Lock & assign, Reading tool box) after these steps. */
ECDemo.teacherAt="#bTeach";
ECDemo.dash={cols:["Words correct per minute","Questions"],
  progress:["112 → 131","98 → 120","140 → 152","76 → 95","121 → 138"],
  quiz:["5/5","4/5","5/5","3/5","4/5"]};
ECDemo.define(function(h){
  var go=function(i){return {run:async function(){window.__fs.go(i);await h.sleep(900)}}};
  return [
  ECDemo.signin("Ava"),
  {at:".hero h2",say:"This is Fluency Studio, for grades six through twelve. Mr. Echols teaches each lesson on video, then students read aloud and answer questions."},
  {at:".cards",say:"There are three lessons: a story for grades six to eight, a science article for nine and ten, and the Gettysburg Address for eleven and twelve. Each one lists its North Carolina standards."},
  {at:'[data-go="night-shift"]',do:"click",say:"Let's open The Night Shift.",wait:1200},
  {at:"#steps",say:"Every lesson has eight steps across the top: watch, listen, think, read, practice, read again, questions and wrap-up. Students can go back to any step they have reached."},
  {at:"#scr",say:"Mr. Echols introduces the lesson on video, with captions. Until a clip is recorded, the lesson is narrated instead."},
  {need:true,at:".vocab",say:"Words to know are taught before the reading."},
  go(1),
  {at:"#pan .text",say:"In the Listen step, Mr. Echols reads the story and the words light up as he reads, so students can follow along."},
  go(2),
  {at:"#pan",say:"In the Think step, he explains what he did as a reader, and tips appear beside the video."},
  go(3),
  {at:".readbar",say:"Now it's the student's turn. They press Start and read out loud. The app listens, turns words green as they read, and counts words correct per minute and accuracy."},
  go(4),
  {at:"#ph",say:"Then they practice the hardest sentences in short phrases, hearing a model first."},
  go(6),
  {at:"#qq",say:"After a second read, they answer five comprehension questions with the passage right below.",run:async function(){var Q=window.__fs.L[0].questions[0],r=Q.opts.findIndex(function(o){return o[1]});await h.click('.opt[data-j="'+r+'"]');await h.sleep(900)}},
  {need:true,at:"#qfb",say:"Every answer explains why. A wrong answer sends the student back to the text for one more try."},
  {need:true,at:".ec-meet",say:"When Mr. Echols turns it on in Control Center, students can tap Join Mr. Echols live to get help on Google Meet."},
  {at:"#bCC",say:"Captions, a full transcript and visual alerts support students who are deaf or hard of hearing. Easier reading turns on a dyslexia-friendly font, wider spacing and a reading ruler."},
  {at:"#bLang",say:"The teacher can switch instructions and questions to Spanish, French, Mandarin or Portuguese. The reading stays in English."}
]});
