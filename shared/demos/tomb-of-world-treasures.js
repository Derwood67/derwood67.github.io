ECDemo.teacherAt="#tTeach";
ECDemo.dash={cols:["Corridors cleared","Coins","Status"],progress:["12 of 12","7 of 12","4 of 12","2 of 12","9 of 12"],quiz:["640","310","150","60","420"]};
ECDemo.define(function(h){
  async function solveWords(){
    for(var i=0;i<8&&document.getElementById("ans");i++){
      var w=window.TombDemo.word();if(!w)break;
      await h.type("#ans",w);await h.sleep(500);await h.click("#ck");await h.sleep(1900);
    }
  }
  return [
  {at:"h1",say:"Welcome to Tomb of World Treasures, a reading and writing quest for grades three to twelve, for English learners and English speakers."},
  {at:"#nm",do:"type",value:"Maya",say:"Students type their first name. The Guardian calls them by name."},
  {at:"#gr",do:"select",value:"5",say:"Then they pick their grade. The words start at that level."},
  {at:"#go",do:"click",wait:1200},
  {at:"#hear",say:"At the gate, the Guardian says each word in a sentence. The caption never shows the spelling."},
  {at:"#mic",say:"Students spell the word out loud, letter by letter, or type it. Two misses on a word, and the gate denies entry for fifteen minutes."},
  {at:"#sp",say:"Let's spell all three words.",run:async function(){
    for(var i=0;i<3&&document.getElementById("sp");i++){var w=window.TombDemo.gate();if(!w)break;await h.type("#sp",w);await h.sleep(500);await h.click("#chk");await h.sleep(1800)}
  }},
  {at:{text:"Go inside"},do:"click",say:"The gate opens.",wait:1000},
  {at:".doors",say:"Inside are twelve corridors, each holding money from a different country. The doors shuffle every visit, and once you enter a corridor, you can't leave until you finish it."},
  {at:".door:not(.done)",do:"click",wait:1200},
  {at:"#wal",say:"Students earn coins for every answer. Hints are free in the first corridor. After that, each hint costs coins, and every hint costs more than the last."},
  {at:"#tl",say:"First, unscramble the words. They get longer and there are more of them as students go deeper.",run:solveWords},
  {at:".bad",need:true,say:"Then fix a sentence with grammar, capital letter, or punctuation mistakes.",run:async function(){
    var t=window.TombDemo.sentence();if(t){await h.type("#sx",t);await h.sleep(600);await h.click("#ck");await h.sleep(1600)}
  }},
  {at:".tl2, .small",need:true,say:"Two misses on any challenge, and the portal kicks the student out for five minutes."},
  {at:"#mv",need:true,do:"click",say:"Clear the corridor, and the Guardian says move on.",wait:1000},
  {at:".door:not(.done)",need:true,say:"Four corridors hide a secret passage written backwards, with a few misspelled words. Read two correctly, and you skip the spelling test at the gate."},
  {at:"#tomb",need:true,say:"Clear all twelve corridors to open the tomb. The Guardian says: Excellent, explorer. You are now super rich!"}
]});
