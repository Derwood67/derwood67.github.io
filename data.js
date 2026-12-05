// Edit contact details here.
const CONTACT = {
  email: "darrenechols1@gmail.com",
  linkedin: "https://www.linkedin.com/in/darrendechols",
};

const B = "https://derwood67.github.io/";
const A = "https://claude.ai/artifact/";
const C = B + "ela-courses/";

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
    eyebrow: "Case study 01 · Foundations",
    title: "Grades 4 and 5 reading: where literacy for Grades 6–12 begins",
    summary: "Original passages, test-aligned questions and intervention data from my own 4th/5th grade class, and how those skills carry into middle and high school ELA.",
    chips: ["Grades 4 and 5", "Passage & item writing", "CDA · MOY · EOG", "Intervention data"],
    facts: [["Role","Teacher, writer & designer"],["Grades","Combined 4th/5th grade class"],["Standards","NCDPI ELA"],["Deliverables","Passages, question sets, apps, data"]],
    problem: "By Grade 6, students are expected to analyze theme, point of view, text structure and argument on their own. Those skills are built, or missed, in Grades 4 and 5. In my classroom I write the passages and questions that prepare students for district CDAs, the MOY benchmark and the EOG, and I track reading data in intervention groups to see which skills hold and which slip.",
    decisions: [
      ["Write to the test’s skills, not its answers","Original passages with question sets modeled on CDA, MOY and EOG items, so practice builds the skill the test measures."],
      ["Let the data set the groups","With our MTSS administrator, I form and adjust intervention groups from reading data, setting goals and tracking progress for each student."],
      ["Plan assessments as a team","I co-plan lessons and common assessments with upper elementary teachers and administrators in our weekly PLC."],
      ["One text, several levels","The same story is written up at different levels, such as simplified versions for Grade 3 readers and AIG extensions for advanced learners."],
      ["Foundations feed forward","Every Grade 4 and 5 skill maps to the Grade 6 and 7 course that builds on it, so the 6–12 library starts where my students leave off."],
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
      ["Passages","Grades 3–5 ELA Reading Passages","A set of original passages written for Grades 3–5.",A+"AJ8rw6uTyCUHHtiiLa1Ps7"],
      ["Passage + questions","The Lighthouse Keeper’s Cat","An original Grade 5 reading passage.",A+"XLSHEcPw8r1ZtuMpsxAA3q"],
      ["Fluency","Bog Bites Fluency Passages","Short passages for fluency practice.",A+"5XbZNpdJvjppiBGtFB4nQa"],
      ["Assessment","Reading Quiz: Short Passages","Short passages with a quiz and answer sheet.",[["Quiz",A+"UhSuAk7JABE3wiAB5AUYhJ"],["Answer sheet",A+"4o7g6bHmmTBjjAx3KtERLi"]]],
      ["Differentiation","Thunder Rose & In the Days of King Adobe","Open-ended question sets and exit tickets, plus simplified Grade 3 versions.",[["Open-ended worksheets",A+"2DFDXvG3xuAibT94FLFMbW"],["Grade 3 simplified",A+"7Ei4WEBd4ksT6FkuJyM5ce"],["Thunder Rose exit ticket",A+"2jg4QFXsvBauwvzY7LPfLB"],["King Adobe exit ticket",A+"Kmr8b236gZtyGSJt3wigUd"]]],
      ["AIG extension","AIG ELA Extension Classwork, Grades 4 and 5","Extension work for advanced readers.",A+"CDzBzBdhUrHa4gwLP1bxHs"],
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
    eyebrow: "Case study 02 · E-learning",
    title: "An ELA course library for Grades 6–12, built on Grade 4 and 5 foundations",
    summary: "36 Storyline-style e-learning courses across six strands and six grades, each storyboarded slide by slide and built to a shared design pattern.",
    chips: ["Grades 6–12", "36 courses", "Storyline 360 storyboards", "Builds on Grades 4 and 5"],
    facts: [["Role","Instructional designer & writer"],["Scope","36 courses · 6 strands"],["Audience","Grades 6–12"],["Deliverables","Scope & sequence, storyboards, 36 live courses"]],
    problem: "Teaching Grades 4 and 5, I see which reading and writing skills students carry into middle school and which they still need. I designed this library to pick up exactly where they leave off: each strand starts from a Grade 4 and 5 foundation and carries it, one grade at a time, to Grade 12. It’s a design project rather than classroom data: the courses haven’t been taught in Grades 6–12 yet.",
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
    eyebrow: "Case study 03 · Product system",
    title: "Read & Unlock: one builder, many novel studies",
    summary: "A reusable novel-study builder, and three complete studies made with it for The Egypt Game, Love, Amalia and The Lemonade War.",
    chips: ["Grades 4 and 5", "Reusable template", "Comprehension", "Game-based review"],
    facts: [["Role","Designer & content author"],["Scope","1 builder · 3 novels"],["Audience","Grades 4 and 5 readers"],["Deliverables","Builder, 6 live apps"]],
    problem: "Teachers rebuild novel units from scratch for every book. I designed a template that turns the same proven structure — chapter-by-chapter questions, mastery quizzes and a teacher dashboard — into a new novel study with far less effort.",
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
    eyebrow: "Case study 04 · Teacher tools",
    title: "Tools for data-informed teaching",
    summary: "A connected set of tools that follow a teacher’s week: plan to standards, prepare texts, assess, then group students for support.",
    chips: ["Teacher workflow", "Standards", "Assessment", "Intervention"],
    facts: [["Role","Designer & builder"],["Scope","8 tools"],["Audience","Classroom teachers"],["Deliverables","Live demos with sample data"]],
    problem: "Teachers spend hours moving between standards documents, grade books and spreadsheets to decide who needs help with what. I built small, focused tools for each step of my own week, designed around the decisions teachers actually make.",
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
  },
];

// Gallery (draft — Step 3 selections still to be confirmed)
const GALLERY = [
  ["Literacy","Phonics Practice & Sprint","Practice, then timed sprints.","phonics-sprint/"],
  ["Literacy","Phonics Voice Sprint","Phonics practice read aloud.","phonics-voice/"],
  ["Literacy","Fluency Sprints","Short timed reading for fluency.","fluency-sprints/"],
  ["Literacy","Minute Reading Sprint","One-minute reading practice.","minute-reading-sprint/"],
  ["Literacy","Minute Word Sprint","One-minute word practice.","minute-word-sprint/"],
  ["Literacy","Word Parts Workshop","Word-part practice with a narrated bingo game and sentence writing.","word-parts/"],
  ["Literacy","Spelling Studio","Grades 3–12: students write a sentence with each word; made-up words are rejected.","spelling/"],
  ["Literacy","Crack the Code","Decoding practice.","crack-the-code/"],
  ["Literacy","Word Wise Bingo","Vocabulary bingo for the class.","word-wise-bingo/"],
  ["Literacy","Puente Learning Studio","A learning studio for students.","puente/"],
  ["Writing","Paragraph Quest","Build a paragraph step by step.","paragraph-quest/"],
  ["Writing","Story Lab","Plan and draft stories.","story-lab/"],
  ["Writing","Story Trail","Follow story structure.","story-trail/"],
  ["Writing","Note-Taking Lab","Practice taking notes.","note-taking-lab/"],
  ["Math","Fernando’s Fraction Pond","An e-learning course on fractions.","fraction-pond-course/"],
  ["Math","Fraction Summit","Mastery-gated fractions game with head-to-head play and a teacher dashboard.","fraction-summit/"],
  ["Math","Frog Hop Fractions","The number line and other fraction models, taught through play.","frog-hop-fractions/"],
  ["Math","Fraction Hacktion","Fraction practice game.","fraction-hacktion/"],
  ["Math","Fraction Bingo","Whole-class fraction bingo.","fraction-bingo/"],
  ["Math","Minute Math Sprint","One-minute fact fluency.","minute-math-sprint/"],
  ["Math","Mountain Math Climb","Math review as a climb.","mountain-math-climb/"],
  ["Math","Cross Math","Number puzzles.","cross-math/"],
  ["Math","Honeycomb Hustle","Math game.","Honeycomb%20Hustle.html"],
  ["Science & social studies","Science Lab","Grade 5 science lab, including a standards-aligned water cycle unit.","science-lab/"],
  ["Science & social studies","Water Cycle Game Room","Games on the water cycle.","water-cycle-games/"],
  ["Science & social studies","Water Cycle Practice 40","40 practice items.","water-cycle-practice/"],
  ["Science & social studies","Capital Research Lab","Research practice.","research-lab/"],
  ["Science & social studies","Landform Word Match","Landform vocabulary.","landform-word-match/"],
  ["Review","Road Trip Review","End-of-grade practice as a road trip.","eog-road-trip/"],
  ["Review","Brain Blast Live","Live whole-class review.","brain-blast/"],
  ["Review","Check-In Challenge","Quick checks for understanding.","check-in-challenge/"],
  ["Review","Grade 4 Math Test Prep","Test prep for Grade 4.","math-test-prep-4/"],
  ["Review","Grade 5 Math Test Prep","Test prep for Grade 5.","math-test-prep-5/"],
  ["Tools","Scan to Doc","Turn a scanned page into a document.","scan-to-doc/"],
].map(([cat,title,desc,path]) => ({cat,title,desc,url:B+path}));

const WRITING = [
  ["ELA passage","The Lighthouse Keeper’s Cat","An original Grade 5 reading passage with questions.",A+"XLSHEcPw8r1ZtuMpsxAA3q"],
  ["ELA assessment","Reading Quiz: Short Passages","Short passages with a quiz and answer key, modeled on test items.",[["Quiz",A+"UhSuAk7JABE3wiAB5AUYhJ"],["Answer sheet",A+"4o7g6bHmmTBjjAx3KtERLi"]]],
  ["ELA differentiation","Thunder Rose & In the Days of King Adobe","Open-ended questions and exit tickets, with simplified Grade 3 versions.",[["Open-ended worksheets",A+"2DFDXvG3xuAibT94FLFMbW"],["Grade 3 simplified",A+"7Ei4WEBd4ksT6FkuJyM5ce"],["Thunder Rose exit ticket",A+"2jg4QFXsvBauwvzY7LPfLB"],["King Adobe exit ticket",A+"Kmr8b236gZtyGSJt3wigUd"]]],
  ["Differentiation","Cargo Crew: on-grade and advanced versions","The same Grade 4 math unit written twice: on grade level and as an AIG extension.",[["On-grade",A+"GMP5ayqqASrwtKs2onS1H8"],["AIG extension",A+"CaJF7nXGJpqYuWZUUo5f4f"]]],
  ["Differentiation","Power-Up Quest: on-grade and advanced versions","Grade 5 remainders and exponents, written for two levels of readiness.",[["On-grade",A+"Q5JpVTcksuwmrDtoiwy33x"],["AIG extension",A+"SGg5Uhz88p4M6VFRwWKt6q"]]],
  ["Passage + assessment","Into the Deep: The Mariana Trench","An original informational passage with a matching end-of-selection test.",[["Passage",A+"AkkEg71AQ23XPFx7bgEDFK"],["Test",A+"DrYyixrPK66KLrzoTJQEG6"]]],
  ["Unit materials","North Carolina in United States History","A Grade 5 social studies packet.",A+"WNU4ngRDGoKCTJ48gKGeDz"],
];

// Grade 4 and 5 results. Add real numbers here and they appear on case study 01.
// Example: ["Students meeting reading goals", "from 40% to 65%", "Fall to winter MOY, intervention groups"]
const RESULTS = [];
