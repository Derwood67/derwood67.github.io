/* Words correct per minute, 50th and 25th percentile. Source: Hasbrouck & Tindal (2017). */
const ORF={1:[null,[29,16],[60,34]],2:[[50,36],[84,59],[100,72]],3:[[83,59],[97,79],[112,91]],4:[[94,75],[120,95],[133,105]],5:[[121,87],[133,109],[146,119]],6:[[132,112],[145,116],[146,122]]};
const COURSE={key:'reading-pd-v1',tabs:['check','design'],lessons:[
{k:'a',view:'hear',name:'Hear it',act:{type:'match',who:['Accuracy','Pace','Expression'],perfect:'You have a trained ear.',note:'Most readers show a mix. Name the clearest need first.',items:[
["She reads “house” for “horse” and keeps going.",0,"The word is wrong, and it changes the meaning."],
["He stops for a breath after every word.",1,"The words are right, but the reading isn’t smooth."],
["She reads “Where are you?” in a flat voice.",2,"Her voice doesn’t show the question."],
["He goes so quickly that the words blur together.",1,"Too fast is a pace problem, too."],
["He leaves out small words such as “the” and “of.”",0,"Skipped words count as errors."],
["She makes the wolf’s voice sound sneaky.",2,"That’s strong expression. She understands the wolf."]]}},
{k:'b',view:'build',name:'Build fluency',act:{type:'order',perfect:'That’s a strong fluency routine.',note:'The pattern: hear it, read it together, practice with a purpose, and then perform. Get the words right before you work on expression.',items:[
["Partners read it to get every word right","The first purpose",3,"Accuracy comes before expression."],
["You read the poem aloud","Students follow along with a finger",1,"Students hear how it should sound."],
["Groups perform it for the class","Two minutes each",5,"An audience gives all that practice a point."],
["The whole class reads it with you","Choral reading",2,"Many voices make the first try safe."],
["Partners read it again to show feeling","The second purpose",4,"Now that the words are easy, they can play with the voice."]]}},
{k:'c',view:'meaning',name:'Make meaning',act:{type:'scene',bar:'Moment',yes:'The picture gets clearer',no:'Still foggy',mood:['Lost','Foggy','Some clues','Getting it','Clear','Crystal clear'],items:[
{t:"Before reading",s:"Your fifth graders are about to read an article on coral reefs. Most have never seen the ocean.",o:[["Read them the article’s last paragraph.",0,"They know how it ends, but they don’t know what a reef is.","Build knowledge, not spoilers."],["Show a two-minute reef video and teach “coral” and “algae.”",1,"“Wait, coral is alive?” Now they want to read.","A little background goes a long way."],["Start reading right away to save time.",0,"By the second paragraph, half the class is lost.","The time you save now, you lose later."]]},
{t:"The first section",s:"Students finish the first section: warm water makes coral lose its algae and turn white. What do you ask?",o:[["“Any questions?”",0,"Silence. Some of them understood, and you can’t tell which.","Ask something that needs a real answer."],["“What word is in bold on line four?”",0,"“Bleaching!” they call out. Nobody can say what it means.","Finding a word isn’t understanding it."],["“Why would coral turn white in warm water?”",1,"“Because it lost the algae. That’s where the color comes from!”","Good questions make readers connect ideas."]]},
{t:"Find the gist",s:"Rosa writes this gist: “This part is about coral and fish and water and algae and the color white and the sun.”",o:[["Ask, “Who or what is it mostly about? What’s the most important thing?”",1,"“Coral turns white when the water gets too warm.” That’s it.","The routine turns a list into an idea."],["Tell her the right gist so that she can copy it.",0,"Her page is correct. Her thinking hasn’t changed.","Let her do the work, with your help."],["Mark it wrong and move on.",0,"She crosses it out and leaves the line blank.","She needed one good question."]]},
{t:"A hard sentence",s:"The next sentence is long and tricky. You see puzzled faces.",o:[["Skip it. It’s only one sentence.",0,"The rest of the page depends on that sentence.","Don’t skip the part that matters."],["Think out loud: “That confused me. I’ll reread it and break it up.”",1,"Three students start rereading, too.","They saw what good readers do when they’re stuck."],["Say, “Read more carefully, please.”",0,"They stare harder at the same words.","Show them how."]]},
{t:"The end of the article",s:"Ten minutes are left. How do you finish?",o:[["Give a ten-question worksheet on details.",0,"They hunt for answers and never put the ideas together.","Finding facts isn’t the same as understanding."],["Partners use their gists to explain the article in three sentences.",1,"“Warm water hurts coral, so fish lose their homes, and people can help.”","Small gists add up to a strong summary."],["Ask who liked it.",0,"Most hands go up. You still don’t know what they learned.","Liking it is nice. Check the meaning."]]}]}},
{k:'d',view:'match',name:'Match the help',act:{type:'match',who:['Reading words','Fluency','Making meaning'],perfect:'Every reader gets the right help.',note:'Some students need more than one kind of help. Choose the best place to start.',items:[
["Misses one word in every five.",0,"With that many errors, start with the words."],
["Reads every word correctly, but at half the class’s pace.",1,"Accuracy is strong. Work on smooth, easy reading."],
["Reads beautifully, then says, “I don’t know what happened.”",2,"The words are easy. The ideas need work."],
["Guesses at long words from the first two letters.",0,"Teach the student to break long words into parts."],
["Reads correctly in a flat voice and runs past the periods.",1,"Work on phrasing and expression."],
["Answers “right there” questions but never “why” questions.",2,"Practice questions that put clues together."],
["Understands a chapter you read aloud, but can’t read most of the words alone.",0,"The understanding is there. The words are in the way."]]}}],
extra(S,save,$,esc){const f=['ckW','ckE','ckG','ckS'],x=S.x;x.f=x.f||['86','4','4','1'];f.forEach((id,i)=>{$(id).value=x.f[i];$(id).oninput=()=>{x.f[i]=$(id).value;draw();save()}});
const bar=(l,v,m,c)=>`<div class="bar2"><span>${l}</span><div><i style="width:${Math.min(100,v/m*100)}%;background:${c}"></i></div><b>${v}</b></div>`;
function draw(){const w=Math.floor(+x.f[0]),e=Math.floor(+x.f[1]),g=x.f[2],n=ORF[g][+x.f[3]],o=$('ckOut');
if(x.f[0]===''||x.f[1]===''||!(w>0)||!(e>=0)||e>w||w>400){o.innerHTML='<p>Enter the words the student read in one minute, up to 400, and the number of errors.</p>';return}
const s=w-e,a=Math.round(s/w*100);let h=`<p class="score" style="margin-bottom:0">${s}</p><p>words correct per minute, with <b>${a}%</b> accuracy</p>`;
if(!n){o.innerHTML=h+'<p>There are no fall norms for grade 1. Check again in winter.</p>';return}
const d=s-n[0],m=Math.max(s,n[0])*1.08;h+=bar('This student',s,m,'var(--sky)')+bar('Middle of grade '+g,n[0],m,'var(--teal)')+bar('Lowest quarter',n[1],m,'#7c98b3');
h+='<h3 style="margin-top:22px">What to try first</h3>'+(a<95?'<p>Look at the errors. When accuracy is below about 95%, start with <b>reading words</b>, then build fluency.</p>':d<=-10?'<p>The words are mostly right, but the pace is 10 or more below the middle of the grade. That points to <b>fluency practice</b>: model, read together, and reread short texts with a purpose.</p>':'<p>Pace and accuracy look on track. Now ask, “What was that about?” If the answer is weak, work on <b>making meaning</b>.</p>');
o.innerHTML=h}draw()}};
