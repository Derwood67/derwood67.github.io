/* English Learner Studio tour. */
ECDemo.teacherAt="#teach";
ECDemo.dash={cols:["Lesson","Score"],progress:["My School Day","How To","My School Day","I Think… Because…","How To"],quiz:["3/3","3/3","2/3","3/3","2/3"]};
ECDemo.define(function(h){
  var go=function(i){return {run:async function(){VC.go(i);VC.reveal();await h.sleep(900)}}};
  return [
  ECDemo.signin("Ava"),
  {at:".lgrid",say:"This is English Learner Studio, for grades six through twelve. It follows the WIDA English language development standards that North Carolina uses."},
  {at:".lgrid",say:"There are three lessons, by English level: school words for newcomers, explaining steps, and making an argument."},
  {at:'[data-l="my-school-day"]',do:"click",say:"Let's open My School Day.",wait:1200},
  go(1),
  {at:".vgrid",say:"Students hear each word, say it into the microphone, and read a simple meaning. The app checks that the word was said clearly."},
  {at:"#lang",say:"The teacher sets a home language: Spanish, French, Mandarin or Portuguese. Then translations appear under the English, as a helper. The lesson itself stays in English."},
  go(2),
  {at:"#lq",say:"Listen and choose: students hear a sentence, slower if they want, and pick what they heard."},
  go(3),
  {at:"#bq",say:"Build the sentence: students tap words in the right order.",run:async function(){var a=VC.L.slides[3].items[0].answer.split(" ");for(var i=0;i<a.length;i++){var w=a[i],b=[].slice.call(document.querySelectorAll("[data-p]")).filter(function(x){return x.textContent===w})[0];if(b){await h.click(b);await h.sleep(300)}}await h.click("#bcheck");await h.sleep(1200);var l=document.querySelector(".layer button");if(l)await h.click(l);await h.sleep(600)}},
  go(4),
  {at:"#sq",say:"Say it: students repeat useful sentences, and the app listens for each word."},
  go(5),
  {at:".passage",say:"Then they read a short text. Underlined words show their meaning in the home language when tapped."},
  go(8),
  {at:"#wr",say:"Finally, they write with sentence frames, and a checklist shows what to include.",do:"type",value:"My first class is English. My favorite class is art because I like to draw."},
  {at:"#check",do:"click",say:"Check my writing.",wait:1500},
  {need:true,at:".layer .card",run:async function(){await h.sleep(800);var b=document.querySelector(".layer button");if(b)await h.click(b);await h.sleep(600)}},
  {need:true,at:".ec-meet",say:"Join Mr. Echols live opens Google Meet when he turns it on in Control Center."}
]});
