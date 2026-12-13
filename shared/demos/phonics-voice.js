ECDemo.define([
  ECDemo.signin("Sam"),
  {at:"h1",say:"Phonics Voice Sprint listens to the student read."},
  {at:"#student",do:"type",value:"Sam",say:"Type the student's name."},
  {at:{text:"CVC words"},do:"click",say:"Pick a skill. Voice works best for short C V C words."},
  {at:"#voiceOn",say:"With Listen to the student on, the computer hears each word and scores it."},
  {at:"#startPractice",say:"Start practice first, then skip to the one-minute sprint. The browser will ask to use the microphone."},
  {at:"#bOk",say:"Stay nearby. If the computer gets one wrong, tap Correct or Not yet to fix it."}
]);
