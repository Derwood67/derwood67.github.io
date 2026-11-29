/* Smart Grading demo tour: runs on the sample-student copy at /smart-grading-demo/ */
ECDemo.define([
  {at:"h1",say:"This is Smart Grading, a standards-based gradebook for a combined fourth and fifth grade class. Everything here uses sample students, not real class records."},
  {at:"#paper",say:"Start with student work. Upload a photo or scan of a paper, like this fractions check-in."},
  {at:"#gradeBtn",do:"click",say:"Press Grade this paper. Smart Grading checks every answer.",wait:2600},
  {at:"#paper",say:"Right answers get a green check. Wrong ones get a red X and a short correction in red, so the student knows what to fix."},
  {at:"#suggCard",say:"It suggests a one to four score for each standard on the page, based on how many problems for that standard were right."},
  {at:"#accept",do:"click",say:"Save the scores, and they go straight into the gradebook.",wait:900},
  {at:{text:"Gradebook",within:"#tabs"},do:"click",say:"The gradebook shows every student on every standard."},
  {at:"#gb",say:"Colors show the level at a glance: red is beginning, gold is developing, green is proficient, and blue is exceeds. Tap any score to change it."},
  {at:{text:"Class results",within:"#tabs"},do:"click",say:"Class results shows which standards the class has mastered."},
  {at:"#bars",say:"Each bar is the share of students at three or four. Anything under the seventy percent line is marked Reteach."},
  {at:"#plan",say:"So you know exactly what to reteach, and to whom."},
  {at:{text:"Student progress",within:"#tabs"},do:"click",say:"Student progress graphs one student's growth on a standard across the year."},
  {at:"#who",do:"select",value:"Fatima S.",say:"Pick any student and standard to see their line."},
  {at:{text:"Reports",within:"#tabs"},do:"click",say:"And Reports builds a grade list for each student."},
  {at:"#report",say:"Print it, or save it as a PDF to share with families at conferences."}
]);
