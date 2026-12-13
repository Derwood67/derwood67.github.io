// Edit contact details here.
const CONTACT = {
  linkedin: "https://www.linkedin.com/in/darrendechols",
};

const B = "https://derwood67.github.io/";
const A = "https://claude.ai/artifact/";
const C = B + "ela-courses/";
const S = B + "samples/";

const STRANDS = [
  { name: "Reading: literature", color: "var(--teal)", courses: [
    ["6","Who’s Telling? Point of View Detective","point-of-view-detective"],
    ["7","Theme Detectives: Beyond the Topic","theme-detectives",true],
    ["8","Say It Like You Mean It: Dialogue & Character","dialogue-and-character"],
    ["9","Time Travelers: Flashback & Foreshadowing","flashback-and-foreshadowing"],
    ["10","Tone Tuners: Word Choice & Mood","tone-and-mood"],
    ["12","Reading Between the Lines: Satire & Irony","satire-and-irony"]]},
  { name: "Reading: informational", color: "var(--sky)", courses: [
    ["6","The Heart of It: Central Idea & Summary","central-idea-and-summary"],
    ["7","Blueprints: Text Structure","text-structure-blueprints"],
    ["8","Two Sides, One Story: Conflicting Accounts","conflicting-accounts"],
    ["9","Claim Check: Evaluating a Speech","claim-check-evaluating-a-speech"],
    ["10","Founding Words: The Declaration of Independence","founding-words"],
    ["11","The Power of the Podium: Rhetoric in Douglass’s Fourth of July Speech","power-of-the-podium",true]]},
  { name: "Writing", color: "var(--coral)", courses: [
    ["6","Hook, Line & Sinker: Narrative Openings","narrative-hooks"],
    ["7","Explain It Clearly: Informative Paragraphs","informative-paragraphs"],
    ["8","Connect the Dots: Transitions in Argument","transitions-in-argument"],
    ["9","Build the Case: Claim, Evidence, Reasoning","build-the-case",true],
    ["10","The Other Side: Counterclaims & Rebuttals","counterclaims-and-rebuttals"],
    ["12","Many Voices: Planning a Synthesis Essay","synthesis-essay-planning"]]},
  { name: "Language: grammar", color: "var(--plum)", courses: [
    ["6","Pronoun Patrol","pronoun-patrol"],
    ["7","Misplaced & Dangling Modifiers","modifier-mix-ups"],
    ["8","Active or Passive? Verb Voice & Mood","verb-voice-and-mood"],
    ["9","Semicolon & Colon Workshop","semicolon-and-colon-workshop"],
    ["10","Parallel Lines: Parallel Structure","parallel-structure"],
    ["11","Style Choices: Hyphens & Syntax","hyphens-and-syntax"]]},
  { name: "Vocabulary", color: "var(--gold)", courses: [
    ["6","Root Hunters: Greek & Latin Roots","root-hunters"],
    ["7","Clue Finders: Context Clues","context-clues"],
    ["8","Shades of Meaning: Connotation","shades-of-meaning"],
    ["9","Figuratively Speaking","figuratively-speaking"],
    ["10","Word Relationships: Analogies","analogies-word-relationships"],
    ["12","Academic Words That Work","academic-vocabulary"]]},
  { name: "Research & media", color: "var(--ink-2)", courses: [
    ["6","Trust or Bust? Credible Sources","credible-sources"],
    ["7","Your Words, Their Ideas: Paraphrase vs. Plagiarism","paraphrase-vs-plagiarism"],
    ["8","Behind the Ad: Media Messages","behind-the-ad"],
    ["9","Cite It Right: MLA Basics","mla-citation-basics"],
    ["10","Spin Detectors: Bias in the News","bias-in-the-news"],
    ["12","The Big Question: Research Questions & Synthesis","research-questions"]]},
];

const CASES = [
  {
    id: "reading45",
    payoff: "Students learn to back up their thinking with the text.",
    eyebrow: "Case study 01 · Foundations",
    title: "Grades 4 and 5 reading: where literacy for Grades 6–12 begins",
    summary: "Original passages, test-aligned questions and intervention data from my own 4th/5th grade class, and how those skills carry into middle and high school ELA.",
    chips: ["Grades 4 and 5", "Passage & item writing", "CDA · MOY · EOG", "Intervention data"],
    facts: [["Role","Teacher, writer & designer"],["Grades","Combined 4th/5th grade class"],["Standards","NCDPI ELA"],["Deliverables","Passages, question sets, apps, data"]],
    problem: "By Grade 6, students are expected to analyze theme, point of view, text structure and argument on their own. Those skills are built, or missed, in Grades 4 and 5. In my classroom I write the passages and questions that prepare students for district CDAs, the MOY benchmark and the EOG, and I track reading data in intervention groups to see which skills hold and which slip.",
    learnHead: "What students walk away with",
    learn: [
      "They can tell me what a story is really about, and point to the part of the text that proves it.",
      "They notice who is telling the story and how the author set up the text, and why that matters.",
      "When they hit a new word, they break it into parts or use the sentences around it instead of skipping it.",
      "They read aloud smoothly, like they’re talking, not word by word.",
      "They write a paragraph or summary in their own words, not copied from the book.",
    ],
    decisions: [
      ["Write to the test’s skills, not its answers","Original passages with question sets modeled on CDA, MOY and EOG items, so practice builds the skill the test measures."],
      ["Let the data set the groups","With our MTSS administrator, I form and adjust intervention groups from reading data, setting goals and tracking progress for each student."],
      ["Plan assessments as a team","I co-plan lessons and common assessments with upper elementary teachers and administrators in our weekly PLC."],
      ["One text, several levels","The same story is written up at different levels, such as simplified versions for Grade 3 readers and AIG extensions for advanced learners."],
      ["Foundations feed forward","Every Grade 4 and 5 skill maps to the Grade 6 and 7 course that builds on it, so the 6–12 library starts where students leave off."],
    ],
    bridge: [
      ["Reading: literature","Theme, character and point of view in novel studies (Love, Amalia; The Lemonade War)","point-of-view-detective","Point of View Detective (6)","theme-detectives","Theme Detectives (7)"],
      ["Reading: informational","Main idea, summary and text structure in passages and Read & Unlock","central-idea-and-summary","Central Idea & Summary (6)","text-structure-blueprints","Text Structure Blueprints (7)"],
      ["Writing","Paragraphs, story structure and note-taking (Paragraph Quest, Story Lab, Note-Taking Lab)","narrative-hooks","Narrative Hooks (6)","informative-paragraphs","Informative Paragraphs (7)"],
      ["Language","Grammar practice and sentence writing checked for tense and punctuation","pronoun-patrol","Pronoun Patrol (6)","modifier-mix-ups","Modifier Mix-Ups (7)"],
      ["Vocabulary","Prefixes, roots and word parts (Word Parts Workshop, Word Wise Bingo)","root-hunters","Root Hunters (6)","context-clues","Context Clues (7)"],
      ["Research","Researching and taking notes from sources (Capital Research Lab, Note-Taking Lab)","credible-sources","Credible Sources (6)","paraphrase-vs-plagiarism","Paraphrase vs. Plagiarism (7)"],
    ],
    samples: [
      ["Passages","Grades 3–5 ELA Reading Passages","A set of original passages written for Grades 3–5.",S+"grades-3-5-reading-passages.pdf"],
      ["Passage + questions","The Lighthouse Keeper’s Cat","An original Grade 5 story with line-numbered evidence questions.",S+"lighthouse-keepers-cat.pdf"],
      ["Fluency","Bog Bites Fluency Passages","Short Grade 5 passages for fluency practice.",S+"bog-bites-fluency-passages.pdf"],
      ["Assessment","Reading Quiz: Short Passages","Ten short passages with test-style questions and an answer key.",[["Quiz",S+"reading-quiz.pdf"],["Answer key",S+"reading-quiz-answer-sheet.pdf"]]],
      ["Differentiation","Thunder Rose & In the Days of King Adobe","Open-ended question sets, plus simplified versions for Grade 3 readers.",[["Open-ended",S+"thunder-rose-open-ended.pdf"],["Grade 3 version",S+"thunder-rose-grade-3-simplified.pdf"]]],
      ["AIG extension","AIG ELA Extension Classwork, Grades 4 and 5","Extension work for advanced readers.",S+"aig-ela-extension.pdf"],
    ],
    items: [
      ["Respond","Intervention Groups (Demo)","Set reading goals, track progress and adjust groups from data.", B + "intervention-groups-demo/"],
      ["Prepare","Reading Level Check","Match texts to readers.", B + "reading-level-check/"],
      ["Read","Love, Amalia — Story Explorer","Adaptive comprehension questions for a novel read in Grades 4 and 5.", B + "love-amalia/"],
      ["Vocabulary","Word Parts Workshop","Prefixes and word parts, with sentence writing.", B + "word-parts/"],
      ["Fluency","Fluency Sprints","Short timed reading for fluency.", B + "fluency-sprints/"],
      ["Writing","Paragraph Quest","Build a paragraph step by step.", B + "paragraph-quest/"],
    ],
  },
  {
    id: "ela",
    payoff: "Students learn to read closely, argue clearly and write on purpose.",
    eyebrow: "Case study 02 · E-learning",
    title: "An ELA course library for Grades 6–12, built on Grade 4 and 5 foundations",
    summary: "36 Storyline-style e-learning courses across six strands and six grades, each storyboarded slide by slide and built to a shared design pattern.",
    chips: ["Grades 6–12", "36 courses", "Storyline 360 storyboards", "Builds on Grades 4 and 5"],
    facts: [["Role","Instructional designer & writer"],["Scope","36 courses · 6 strands"],["Audience","Grades 6–12"],["Deliverables","Scope & sequence, storyboards, 36 live courses"]],
    problem: "Teaching Grades 4 and 5, I see which reading and writing skills students carry into middle school and which they still need. I designed this library to pick up exactly where they leave off: each strand starts from a Grade 4 and 5 foundation and carries it, one grade at a time, to Grade 12. It’s a design project rather than classroom data: the courses haven’t been taught in Grades 6–12 yet.",
    learnHead: "What students walk away with",
    learn: [
      "They can explain an author’s message, point of view and tone, and back it up with the text.",
      "They can write an argument that makes a claim, proves it and answers the other side.",
      "They choose their words and sentences on purpose, not by accident.",
      "They can tell a trustworthy source from a weak one, and give credit the right way.",
    ],
    decisions: [
      ["One pattern, 36 courses","Every course opens with a student scenario, works from an original or public-domain text, then moves to practice and knowledge checks with feedback."],
      ["Mastery before moving on","Practice is mastery-locked: students unlock the next section only after showing they’ve got the skill."],
      ["Built for every learner","Narration, captions and transcripts for students who are deaf or hard of hearing, dyslexia-friendly reading tools and speech-to-text answering."],
      ["Planned end to end","I took the set from scope and sequence through writing, editing, build and publishing."],
      ["Storyboard first","Every course has a slide-by-slide storyboard — on-screen text, narration, interactions, scoring and feedback — mapped to Storyline 360."],
      ["Vertical progression","Each strand climbs a grade at a time — from credible sources in Grade 6 to research synthesis in Grade 12."],
      ["Real texts at the top","Upper-grade courses use primary sources such as the Declaration of Independence and Douglass’s Fourth of July speech."],
    ],
    links: [["Browse the course catalog", C],["See all 36 storyboards", C + "storyboards/"]],
  },
  {
    id: "novel",
    payoff: "Students follow a whole novel and prove they understand each chapter.",
    eyebrow: "Case study 03 · Product system",
    title: "Read & Unlock: one builder, many novel studies",
    summary: "A reusable novel-study builder, and three complete studies made with it for The Egypt Game, Love, Amalia and The Lemonade War.",
    chips: ["Grades 4 and 5", "Reusable template", "Comprehension", "Game-based review"],
    facts: [["Role","Designer & content author"],["Scope","1 builder · 3 novels"],["Audience","Grades 4 and 5 readers"],["Deliverables","Builder, 6 live apps"]],
    problem: "Teachers rebuild novel units from scratch for every book. I designed a template that turns the same proven structure — chapter-by-chapter questions, mastery quizzes and a teacher dashboard — into a new novel study with far less effort.",
    learnHead: "What students walk away with",
    learn: [
      "They keep track of who’s who and what’s happening from the first chapter to the last.",
      "They can tell me who’s telling the story, how the chapter is built and what it’s mostly about.",
      "They retell what they read in their own words.",
      "They show me they’ve got each chapter before they move on, so no one gets lost.",
    ],
    decisions: [
      ["Template over one-offs","The builder separates the structure from the book, so each new novel reuses what already works."],
      ["Quizzes unlock on mastery","Students move to the next chapter only after showing understanding, and teachers see progress on a dashboard."],
      ["Adaptive questions","In Love, Amalia, questions get easier after a miss and harder after a correct answer."],
      ["Skills, not just recall","Chapter questions target text structure, point of view, main idea and character."],
    ],
    items: [
      ["System","Read & Unlock: Novel Study Builder","Reusable template: chapter questions, mastery-locked quizzes and a teacher dashboard.", B + "novel-study/"],
      ["The Egypt Game","Read & Unlock: The Egypt Game","A full study made with the builder.", B + "egypt-game/"],
      ["Love, Amalia","Love, Amalia — Story Explorer","Adaptive comprehension: 25 questions that adjust to the reader, plus a written summary.", B + "love-amalia/"],
      ["The Lemonade War","Lemonade War Reading Stand","Mastery-gated reading sections with 10+ questions each and teacher progress tracking.", B + "lemonade-war/"],
      ["The Lemonade War","Lemonade War Question Quest","Game-based review of the novel.", B + "lemonade-war-quest/"],
      ["The Lemonade War","Comprehension Questions","The question set behind the study.", B + "lemonade-war-questions/"],
    ],
  },
  {
    id: "tools",
    payoff: "Students get the right practice and the right help, sooner.",
    eyebrow: "Case study 04 · Teacher tools",
    title: "Tools for data-informed teaching",
    summary: "A connected set of tools that follow a teacher’s week: plan to standards, prepare texts, assess, then group students for support.",
    chips: ["Teacher workflow", "Standards", "Assessment", "Intervention"],
    facts: [["Role","Designer & builder"],["Scope","8 tools"],["Audience","Classroom teachers"],["Deliverables","Live demos with sample data, plus a job aid video"]],
    problem: "Teachers spend hours moving between standards documents, grade books and spreadsheets to decide who needs help with what. I built small, focused tools for each step of my own week, designed around the decisions teachers actually make.",
    learnHead: "How these tools help students",
    learn: [
      "Every student gets books and practice at the right level for them.",
      "They see how they did on each skill, not just one grade at the top of the page.",
      "Right after a test, they get practice that fits where they are.",
      "If a student is struggling, I can pull them into a small group that same week.",
    ],
    decisions: [
      ["Follow the workflow","Tools are organized by when a teacher reaches for them, not by feature."],
      ["Sample data only","Every public demo uses invented students. Real student information never leaves the classroom."],
      ["Small and focused","Each tool does one job well and loads instantly — no logins, no setup."],
      ["Results become next steps","Smart Grading turns scores into Approaching, On-level and Advanced worksheets, so assessment leads straight to differentiation."],
    ],
    items: [
      ["Plan","States Standards & Pacing Guides","Look up standards and pacing across states.", B + "standards-explorer/"],
      ["Plan","Grade 4 and 5 Standards Planner","Map standards to units of study.", B + "standards/"],
      ["Plan","Grade 4 and 5 Plan Book","Plan the teaching week.", B + "plan-book/"],
      ["Prepare","Reading Level Check","Match texts to readers.", B + "reading-level-check/"],
      ["Prepare","Text Analyzer for Teachers","Returns a book’s summary, structure, theme, point of view and characters.", B + "text-analyzer/"],
      ["Assess","Smart Grading (Demo)","Scores work 1–4 on every standard an assignment covers, then produces class graphs, student reports and leveled worksheets.", B + "smart-grading-demo/"],
      ["Respond","Intervention Groups (Demo)","Set reading goals, track progress and adjust groups from the data. Used with my own intervention groups.", B + "intervention-groups-demo/"],
      ["Respond","Weekly Behavior Log (Demo)","Track patterns across a week.", B + "behavior-log/?visitor"],
    ],
    videos: [
      {
        title: "Job aid video: assign an app to students in Control Center",
        desc: "A 90-second narrated walkthrough I wrote, recorded and edited in Camtasia. It shows teachers how to give one app to only the students who need it, then how those students find it on their My Apps page.",
        src: "portfolio/media/assign-an-app-demo.mp4",
        poster: "portfolio/media/assign-an-app-demo.webp",
        captions: "portfolio/media/assign-an-app-demo.vtt",
      },
    ],
  },
];

// Gallery: featured apps (true) show first; "All apps" shows every app.
const GALLERY = [
  ["Literacy","Fluency Studio","Grades 6–12 video-led fluency lessons with read-aloud practice.","fluency-studio/",true],
  ["Literacy","Comprehension Studio","Grades 6–12 video-led close-reading lessons with text-based questions.","comprehension-studio/",true],
  ["Literacy","English Learner Studio","Grades 6–12 video-led reading and language lessons built for multilingual learners.","english-learner-studio/",true],
  ["Literacy","Word Parts Workshop","Prefixes and roots, a narrated bingo game and checked sentence writing.","word-parts/",true],
  ["Literacy","Active & Passive Voice","A narrated lesson, leveled sentence practice and an essay to revise, with Spanish support.","active-passive-voice/",true],
  ["Literacy","Voice Detectives","A Storyline-style course on active and passive voice with scored checks.","active-passive-voice/course/",true],
  ["Writing","Paragraph Quest","Students build a strong paragraph one step at a time.","paragraph-quest/",true],
  ["Writing","Story Lab","Students plan and draft stories using story structure.","story-lab/",true],
  ["Math","Fraction Summit","Mastery-gated fractions with head-to-head play and a teacher dashboard.","fraction-summit/",true],
  ["Math","Frog Hop Fractions","The number line and other fraction models, taught through play.","frog-hop-fractions/",true],
  ["Math","Fernando’s Fraction Pond","A Storyline-style course built around a student’s fraction misconception.","fraction-pond-course/",true],
  ["Science & social studies","Weather Watchers","A Grade 5 weather and water cycle lesson with notes and EOG-style questions.","weather-watchers/",true],
  ["Science & social studies","Science Lab","Grade 5 science units, including a standards-aligned water cycle unit.","science-lab/",true],
  ["Review","Road Trip Review","End-of-grade review as a road trip, stop by stop.","eog-road-trip/",true],
  ["Review","Check-In Challenge","EOG-style checks in science, fractions and long division, scored by standard.","check-in-challenge/",true],
  ["Review","Brain Blast Live","A whole-class game show review with team buzzers and a voice host.","brain-blast/",true],
  ["Literacy","Phonics Practice & Sprint","Phonics practice followed by timed one-minute sprints.","phonics-sprint/"],
  ["Literacy","Phonics Voice Sprint","Phonics practice that students read aloud.","phonics-voice/"],
  ["Literacy","Fluency Sprints","Short timed readings that build reading fluency.","fluency-sprints/"],
  ["Literacy","Minute Reading Sprint","One-minute reading practice with a running score.","minute-reading-sprint/"],
  ["Literacy","Minute Word Sprint","One-minute word-reading practice.","minute-word-sprint/"],
  ["Literacy","Spelling Studio","Grades 3–12 spelling with sentence writing; made-up words are rejected.","spelling/"],
  ["Literacy","Word Wise Bingo","Whole-class vocabulary bingo.","word-wise-bingo/"],
  ["Literacy","Puente Learning Studio","A bilingual helper for letter sounds, words and math facts.","puente/"],
  ["Writing","Story Trail","Stories, poems and articles with questions on theme and point of view.","story-trail/"],
  ["Writing","Note-Taking Lab","Teaches note-taking as finding the few words that matter.","note-taking-lab/"],
  ["Math","Fraction Hacktion","A fast-paced fraction practice game.","fraction-hacktion/"],
  ["Math","Fraction Bingo","Whole-class fraction bingo.","fraction-bingo/"],
  ["Math","Minute Math Sprint","One-minute math fact fluency.","minute-math-sprint/"],
  ["Math","Mountain Math Climb","Correct answers move climbers up the mountain, solo or in teams.","mountain-math-climb/"],
  ["Math","Cross Math","Cross-number puzzles with three levels, hints and best times.","cross-math/"],
  ["Math","Honeycomb Hustle","Two teams solve problems to build a path across the hive.","Honeycomb%20Hustle.html"],
  ["Math","Crack the Code","Logic puzzles for early finishers: use clues to open the safe.","crack-the-code/"],
  ["Science & social studies","Water Cycle Game Room","Games that review the water cycle.","water-cycle-games/"],
  ["Science & social studies","Water Cycle Practice 40","Forty practice questions on the water cycle.","water-cycle-practice/"],
  ["Science & social studies","Capital Research Lab","A research notebook comparing the U.S. capital with another country’s.","research-lab/"],
  ["Science & social studies","Landform Word Match","Matching practice for landform vocabulary.","landform-word-match/"],
  ["Review","Grade 4 Math Test Prep","Module-by-module test prep for Grade 4 math.","math-test-prep-4/"],
  ["Review","Grade 5 Math Test Prep","Module-by-module test prep for Grade 5 math.","math-test-prep-5/"],
  ["Tools","Scan to Doc","Turns a scanned page into an editable document.","scan-to-doc/"],
].map(([cat,title,desc,path,featured]) => ({cat,title,desc,url:B+path,featured:!!featured}));

const WRITING = [
  ["ELA passages","Grades 3–5 ELA Reading Passages","A collection of original reading passages written for Grades 3–5.",S+"grades-3-5-reading-passages.pdf"],
  ["ELA passage","The Lighthouse Keeper’s Cat","An original Grade 5 story with line-numbered evidence questions.",S+"lighthouse-keepers-cat.pdf"],
  ["ELA assessment","Reading Quiz: Short Passages","Ten short passages with test-style questions and an answer key.",[["Quiz",S+"reading-quiz.pdf"],["Answer key",S+"reading-quiz-answer-sheet.pdf"]]],
  ["Passage + assessment","Into the Deep: The Mariana Trench","An original informational passage with a matching end-of-selection test.",[["Passage",S+"mariana-trench-passage.pdf"],["Test",S+"mariana-trench-test.pdf"]]],
  ["ELA differentiation","Thunder Rose & In the Days of King Adobe","Open-ended question sets, plus simplified versions for Grade 3 readers.",[["Open-ended",S+"thunder-rose-open-ended.pdf"],["Grade 3 version",S+"thunder-rose-grade-3-simplified.pdf"]]],
  ["Math differentiation","Cargo Crew: on-grade and advanced versions","The same Grade 4 math unit written twice: on grade level and as an AIG extension.",[["On-grade",S+"cargo-crew-on-grade.pdf"],["AIG extension",S+"cargo-crew-aig-extension.pdf"]]],
];

// Grade 4 and 5 results. Add real numbers here and they appear on case study 01.
// Example: ["Students meeting reading goals", "from 40% to 65%", "Fall to winter MOY, intervention groups"]
const RESULTS = [];

// Two portfolios. Each grade band picks its own case studies, apps and samples.
const SIXTWELVE_APPS = ["fluency-studio/","comprehension-studio/","english-learner-studio/","active-passive-voice/","active-passive-voice/course/","spelling/"];
const BANDS = {
  "K-2": {
    label: "Grades K–2",
    cases: [],
    // NC standards (NCDPI) each app practices at Grades K–2
    gallery: [["puente/","NC.K.RF.3 · NC.1.RF.2 · NC.1.RF.3 · NC.2.OA.2"],["phonics-sprint/","NC.K.RF.3a · NC.1.RF.3"],["phonics-voice/","NC.K.RF.3a · NC.1.RF.3"]]
      .map(([p,std]) => ({...GALLERY.find(g => g.url === B + p), featured:true, std})),
    writing: [],
    eyebrow: "Grades K–2 portfolio · Early reading and math",
    h1: "I build practice that helps <em>beginning readers</em> find their footing.",
    lede: "Phonics practice and one-minute sprints aligned to the NCDPI Kindergarten and Grade 1 foundational reading standards, plus a bilingual English and Spanish helper for letter sounds, words and math facts.",
    stats: [["3","apps for beginning readers"],["K and 1","NCDPI phonics standards the apps practice (RF.3)"],["2","languages in Puente: English and Spanish"],["1 minute","timed phonics sprints"]],
  },
  "3-5": {
    label: "Grades 3–5",
    cases: ["reading45","novel"],
    gallery: GALLERY.filter(g => g.url === B + "spelling/" || !SIXTWELVE_APPS.some(p => g.url === B + p)),
    writing: WRITING,
    writingLede: "Original passages, assessments and differentiated classwork written for Grades 3–5.",
    eyebrow: "Grades 3–5 portfolio · ELA, math and science",
    h1: "I design learning that <em>teachers trust</em> and students enjoy.",
    lede: "I’m Darren D. Echols, a Grade 4 and 5 teacher. I write standards-aligned reading passages and questions, build the apps my class uses every day, and track what students learn.",
    stats: [["4 and 5","the grades I teach, write for and track data in"],["30+","learning apps students use through Google Classroom"],["3","complete novel studies from one reusable builder"],["6","original writing samples, free to read"]],
  },
  "6-12": {
    label: "Grades 6–12",
    cases: ["ela"],
    gallery: [
      ...GALLERY.filter(g => SIXTWELVE_APPS.some(p => g.url === B + p)).map(g => ({...g, featured:true})),
      {cat:"Literacy",title:"Theme Detectives",desc:"Grade 7 course: finding a story’s message beyond its topic.",url:C+"theme-detectives/",featured:true},
      {cat:"Writing",title:"Build the Case",desc:"Grade 9 course: claim, evidence and reasoning in argument writing.",url:C+"build-the-case/",featured:true},
      {cat:"Literacy",title:"The Power of the Podium",desc:"Grade 11 course: rhetoric in Douglass’s Fourth of July speech.",url:C+"power-of-the-podium/",featured:true},
    ],
    writing: [
      ["Course catalog","Grades 6–12 ELA Course Library","All 36 courses across six strands, from Grade 6 to Grade 12.",C],
      ["Storyboards","36 Course Storyboards","Slide-by-slide storyboards: on-screen text, narration, interactions and feedback.",C+"storyboards/"],
      ["Argument writing","Build the Case: Claim, Evidence, Reasoning","A Grade 9 course with an original scenario and scored practice.",C+"build-the-case/"],
      ["Primary sources","The Power of the Podium","A Grade 11 course on rhetoric in Frederick Douglass’s Fourth of July speech.",C+"power-of-the-podium/"],
    ],
    writingLede: "Course writing for Grades 6–12: storyboards, scenarios, practice items and feedback.",
    eyebrow: "Grades 6–12 portfolio · ELA courses and e-learning",
    h1: "I design ELA courses that take students from <em>reading closely</em> to writing with purpose.",
    lede: "I’m Darren D. Echols. I’ve taught Grade 9 English in Florida, Grades 7–12 reading as a coach, and Years 6–11 in England. I designed a 36-course ELA library for Grades 6–12 and video-led studios for fluency, comprehension and English learners.",
    stats: [["36","ELA e-learning courses for Grades 6–12"],["6","literacy strands, each climbing a grade at a time"],["3","video-led studios for fluency, comprehension and English learners"],["7–12","grades I’ve taught in Florida and England"]],
  },
};
