/* Weather Watchers tour. The shared demo adds the teacher part (sample dashboard, Lock & assign, Reading tool box) after these steps. */
ECDemo.teacherAt=false;
ECDemo.dash={cols:["Sections done","Exit ticket","Status"],
  progress:["8 of 8","8 of 8","8 of 8","4 of 8","6 of 8"],
  quiz:["8/8","6/8","8/8","3/8","5/8"]};
ECDemo.define(function(h){
  function first(sel){return document.querySelector(sel)}
  return [
  ECDemo.signin("Ava"),
  {at:"h1",say:"This is Weather Watchers, a grade 5 lesson on weather data, seasons, and the water cycle. The teacher projects it, and students use it on their own Chromebooks."},
  {need:true,at:"#proj",say:"Projector mode makes everything bigger for the board."},
  {at:"#wc",say:"The warm-up sorts each statement into weather or climate. Students tap a button and get feedback right away.",run:async function(){var b=first("#wc button");if(b)await h.click(b);await h.sleep(600)}},
  {need:true,at:"#vocab",say:"The word bank explains each science word in easy language. Tap a word to see what it means.",run:async function(){var b=first("#vocab button");if(b)await h.click(b);await h.sleep(600)}},
  {at:".tn",do:"click",say:"Every section has a Take notes button. It opens the student's notes panel, so they write while they learn.",wait:900},
  {need:true,at:"#nText",do:"type",value:"Weather changes every day. Climate is the usual weather over many years.",say:"Notes are saved with the student's first name, and they can copy them to turn in."},
  {need:true,at:"#nClose",do:"click",wait:500},
  {at:"#tools",say:"Next, a meteorologist's tools: thermometer, anemometer, wind vane, and rain gauge, with a wind compass to try."},
  {at:"#daily",say:"Then real weather data from one day in Durham, with a graph and EOG-style data questions."},
  {need:true,at:"#dq",say:"EOG-style questions are highlighted, and each explanation is written at an easy reading level.",run:async function(){var b=first("#dq button");if(b)await h.click(b);await h.sleep(700)}},
  {at:"#seasons",say:"Seasonal changes shows a whole year at Raleigh-Durham. Students switch between seasons and compare them.",run:async function(){var b=document.querySelectorAll("#seg button")[3];if(b)await h.click(b);await h.sleep(700)}},
  {at:"#cycle",say:"The water cycle model shows that the sun drives it all. Students turn the sun up or down and watch evaporation, condensation, and precipitation change."},
  {need:true,at:"#steps",say:"They tap each stage to learn about it, then put the stages in order.",run:async function(){var b=first("#steps button");if(b)await h.click(b);await h.sleep(700)}},
  {need:true,at:"#talk",say:"Partner talk has eight questions, a one minute timer, sentence starters, and shared notes."},
  {at:"#exit",say:"The lesson ends with an EOG-style exit ticket, scored right on the page.",run:async function(){var b=first("#ex button");if(b)await h.click(b);await h.sleep(700)}}
]});
