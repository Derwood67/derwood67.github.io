/* Pacing guides for the Standards Explorer.
   Curriculum order comes from published unit lists; quarters are approximate (by unit order and length).
   Codes are Common Core; the Explorer converts them to NC or another set as needed.
   Sources: Great Minds, "Eureka Math² Standards and Achievement Descriptors at a Glance" (Levels 4–5);
   Illustrative Mathematics K–5 unit lists (im.kendallhunt.com). */
(function(){
  var P={
    sources:{
      em2:{name:"Eureka Math²", kind:"curriculum", subj:"math",
           note:"Module order from Great Minds, with the standards each module lists. Durham Public Schools uses Eureka Math² for K–5 math.",
           url:"https://greatminds.org/programs/math/eureka-math-2/k-8"},
      dpsm:{name:"DPS Montessori (Upper Elementary)", kind:"montessori", subj:"all", grades:["4","5"], native:true,
           note:"A Montessori Upper Elementary pacing for DPS grades 4 and 5, all four subjects, built on DPS's core programs (Eureka Math², HMH Into Reading, CIBL science kits) and the NC Standard Course of Study, with the Montessori lessons and materials for each unit. Grade 4 Q2 fractions and the grade 5 Q2 map (NC.5.NF.1, 3, 4, 7, with decimal operations held for Q3) follow the DPS Montessori scope and sequence; the rest is a suggested order. DPS doesn't publish its Montessori pacing guide, so check this against your school's copy.",
           url:"https://central.dpsnc.net/dps-cooperative-program-resource-use-agreement/core-curriculum"},
      im:{name:"Illustrative Mathematics", kind:"curriculum", subj:"math",
          note:"Unit order from Illustrative Mathematics. Standards for each unit are my alignment by unit topic. LAUSD's adopted math program is Illustrative Mathematics.",
          url:"https://im.kendallhunt.com/"}
    },
    /* 2026–27 testing dates for North Carolina (DPS traditional calendar). Sources: NCDPI 2026–27 Operational Testing
       Calendar (June 2026) and the DPS 2026–27 Assessment Calendar. */
    calendar:{
      nc:{name:"DPS traditional calendar, 2026–27",
          quarters:{1:"Aug 24 – Oct 23",2:"Oct 26 – Jan 15",3:"Jan 20 – Apr 2",4:"Apr 6 – Jun 9"},
          tests:[
            {d:"Sep 1–25",q:1,k:"BOY",t:"i-Ready BOY: math (K–5); reading optional for grades 4–5",by:"DPS",g:["4","5"]},
            {d:"Oct 26–30",q:2,k:"RtA",t:"Read to Achieve (traditional calendar)",by:"DPS",g:["4"]},
            {d:"Dec 10–18",q:2,k:"MOY",t:"MOY Benchmark (elementary, traditional calendar)",by:"DPS",g:["4","5"]},
            {d:"Jan 11 – Mar 12",q:3,k:"ACCESS",t:"WIDA ACCESS for English learners",by:"NCDPI",g:["4","5"]},
            {d:"Apr 22–30",q:4,k:"EOY",t:"EOY Benchmark (elementary)",by:"DPS",g:["4","5"]},
            {d:"≈ May 26 – Jun 9",q:4,k:"EOG",t:"End-of-Grade tests: reading and math (grades 4–5) and science (grade 5), in the final 10 instructional days. Your school sets the exact days.",by:"NCDPI",g:["4","5"]}
          ],
          note:"BOY, MOY and EOY benchmark windows are from the DPS 2026–27 Assessment Calendar; EOG and ACCESS windows from the NCDPI 2026–27 Operational Testing Calendar. CDA dates come from DPS Curriculum & Instruction; add them under Add a date.",
          links:[["NCDPI testing calendar","https://www.dpi.nc.gov/documents/accountability/testing/2026-27-north-carolina-operational-testing-calendar/open"],
                 ["DPS assessment calendar","https://files-backend.assets.thrillshare.com/documents/asset/uploaded_file/5035/Dps/bd3d41b1-612a-4ba6-ab39-93541525752c/DPS-Assessments-Calendar-for-Website.pdf"],
                 ["DPS 2026–27 calendar","https://www.dpsnc.net/page/2026-2027-district-calendars"]]}
    },
    /* which curriculum is each place's district/default program */
    district:{
      nc:{name:"Durham Public Schools", math:"em2",
          note:"DPS core programs: Eureka Math² (math), HMH Into Reading (ELA), CIBL kits (science), Studies Weekly (social studies). DPS doesn't publish its quarter-by-quarter pacing guides publicly; math follows the Eureka Math² module order.",
          url:"https://www.dpsnc.net/page/curriculum-and-instruction/"},
      ca:{name:"Los Angeles Unified (LAUSD)", math:"im",
          note:"LAUSD's adopted math program is Illustrative Mathematics; its pacing toolkit is for LAUSD staff. Other subjects: paste your district's guide into My pacing.",
          url:"https://www.lausd.org/"},
      us:{name:"Common Core", math:"em2", note:"No district selected; showing Eureka Math² order for math."}
    },
    units:{
      /* DPS Montessori: units per subject; codes are NC codes (shown as they are) */
      dpsm:{
        math:{
          "4":[
            {u:"Unit 1",t:"Place value to a million; adding and subtracting",q:1,m:"Golden beads, stamp game, large bead frame, hierarchical material",c:["NC.4.NBT.1","NC.4.NBT.2","NC.4.NBT.7","NC.4.NBT.4","NC.4.OA.3"]},
            {u:"Unit 2",t:"Multiplication and multiplicative comparison",q:1,m:"Checkerboard, flat bead frame, bead bars (skip counting)",c:["NC.4.OA.1","NC.4.NBT.5","NC.4.MD.1","NC.4.MD.2"]},
            {u:"Unit 3",t:"Fractions: equivalence, comparing, adding and subtracting, multiplying by a whole number",q:2,m:"Metal fraction insets, fraction circles, fraction charts",c:["NC.4.NF.1","NC.4.NF.2","NC.4.NF.3","NC.4.NF.4","NC.4.MD.4"]},
            {u:"Unit 4",t:"Division, factors and multiples",q:3,m:"Racks and tubes, pegboard (factors and multiples), multiple charts",c:["NC.4.NBT.6","NC.4.OA.3","NC.4.OA.4"]},
            {u:"Unit 5",t:"Decimals: tenths and hundredths",q:3,m:"Decimal board, decimal fraction cubes, decimal checkerboard",c:["NC.4.NF.6","NC.4.NF.7","NC.4.MD.8"]},
            {u:"Unit 6",t:"Geometry and measurement: lines, angles, shapes, area and perimeter",q:4,m:"Geometry sticks, Montessori protractor, yellow area material, geometric cabinet",c:["NC.4.G.1","NC.4.G.2","NC.4.G.3","NC.4.MD.6","NC.4.MD.3","NC.4.OA.5"]}],
          "5":[
            {u:"Unit 1",t:"Place value, powers of ten and whole-number multiplying and dividing",q:1,m:"Bead cabinet (powers), checkerboard, racks and tubes, large bead frame",c:["NC.5.NBT.1","NC.5.NBT.3","NC.5.NBT.5","NC.5.NBT.6"]},
            {u:"Unit 2",t:"Fractions: unlike denominators, fractions as division, multiplying and dividing",q:2,m:"Fraction insets, fraction charts, area model with yellow material",c:["NC.5.NF.1","NC.5.NF.3","NC.5.NF.4","NC.5.NF.7","NC.5.OA.2","NC.5.MD.1","NC.5.MD.2"]},
            {u:"Unit 3",t:"Decimal operations",q:3,m:"Decimal board, decimal checkerboard, decimal racks and tubes",c:["NC.5.NBT.7","NC.5.NBT.1","NC.5.NBT.3"]},
            {u:"Unit 4",t:"Volume",q:4,m:"Cubes and prisms, volume material, sensorial volume boxes",c:["NC.5.MD.4","NC.5.MD.5"]},
            {u:"Unit 5",t:"Coordinate plane, patterns and quadrilaterals",q:4,m:"Graphing work, geometric cabinet, geometry sticks",c:["NC.5.G.1","NC.5.G.3","NC.5.OA.3"]}]
        },
        ela:{
          "4":[
            {u:"Unit 1",t:"Literature circles: characters, theme and summarizing",q:1,m:"Novel study groups, function of words (grammar symbols), word study with prefixes and suffixes",c:["RL.4.1","RL.4.2","RL.4.3","SL.4.1","L.4.1","L.4.4","RF.4.4","RF.4.5"]},
            {u:"Unit 2",t:"Personal narrative writing",q:1,m:"Writer's notebook, sentence analysis, editing checklists",c:["W.4.3","W.4.4","L.4.2","RF.4.2"]},
            {u:"Unit 3",t:"Informational reading: main idea, text structure and research",q:2,m:"Research cards, note-taking (bullet points and paraphrasing), timeline and chart work",c:["RI.4.1","RI.4.2","RI.4.3","RI.4.4","RI.4.5","W.4.5","W.4.6","W.4.2"]},
            {u:"Unit 4",t:"Poetry, drama and figurative language",q:3,m:"Poetry study, sentence diagramming, word study: roots and homophones",c:["RL.4.4","RL.4.5","RL.4.6","L.4.5","L.4.3"]},
            {u:"Unit 5",t:"Opinion writing and comparing texts",q:3,m:"Debates and Socratic seminar, outline and paragraph work",c:["W.4.1","RI.4.6","RI.4.8","RI.4.9","RL.4.9","SL.4.3"]},
            {u:"Unit 6",t:"Research presentations and review",q:4,m:"Going Out research, oral reports with visuals",c:["SL.4.4","SL.4.5","RI.4.7","RL.4.7","SL.4.2","L.4.6","RL.4.10","RI.4.10"]}],
          "5":[
            {u:"Unit 1",t:"Literature circles: theme, characters and narrator's point of view",q:1,m:"Novel study groups, advanced parts of speech, word study with Greek and Latin roots",c:["RL.5.1","RL.5.2","RL.5.3","RL.5.6","SL.5.1","L.5.1","L.5.4","RF.5.4","RF.5.5"]},
            {u:"Unit 2",t:"Narrative writing",q:1,m:"Writer's notebook, sentence analysis, editing checklists",c:["W.5.3","W.5.4","L.5.2","RF.5.2"]},
            {u:"Unit 3",t:"Informational reading and research across texts",q:2,m:"Research cards, note-taking and outlining, timeline work",c:["RI.5.1","RI.5.2","RI.5.3","RI.5.5","W.5.5","W.5.6","W.5.2"]},
            {u:"Unit 4",t:"Poetry, figurative language and text structure",q:3,m:"Poetry study, sentence diagramming, word study: shades of meaning",c:["RL.5.4","RL.5.5","L.5.5","L.5.3","RI.5.4"]},
            {u:"Unit 5",t:"Opinion writing, arguments and multiple accounts",q:3,m:"Debates and Socratic seminar, outline and paragraph work",c:["W.5.1","RI.5.6","RI.5.8","RI.5.9","RL.5.9","SL.5.3"]},
            {u:"Unit 6",t:"Research presentations and review",q:4,m:"Going Out research, oral reports with multimedia",c:["SL.5.4","SL.5.5","SL.5.2","RI.5.7","RL.5.7","L.5.6","RL.5.10","RI.5.10"]}]
        },
        sci:{
          "4":[
            {u:"Unit 1",t:"Earth, Sun and Moon (after the First Great Lesson)",q:1,m:"First Great Lesson: Story of the Universe, day and night and moon phase models",c:["ESS.4.1.1","ESS.4.1.2"]},
            {u:"Unit 2",t:"Rocks, minerals and a changing Earth",q:1,m:"Rock and mineral collections, layers of the Earth, landform work",c:["ESS.4.2.1","ESS.4.2.2","ESS.4.2.3"]},
            {u:"Unit 3",t:"Magnets, electricity and energy",q:2,m:"Physics experiments with charts: magnets, circuits, conductors and insulators",c:["PS.4.1.1","PS.4.1.2","PS.4.2.1","PS.4.2.2","PS.4.2.3"]},
            {u:"Unit 4",t:"Light and how it travels",q:3,m:"Light experiments: mirrors, prisms, absorption",c:["PS.4.3.1","PS.4.3.2"]},
            {u:"Unit 5",t:"Animal and plant structures and senses",q:3,m:"Second Great Lesson follow-up: botany and zoology parts and functions",c:["LS.4.1.1","LS.4.1.2","LS.4.1.3"]},
            {u:"Unit 6",t:"Fossils, environments and resources",q:4,m:"Timeline of Life, fossil study, environment research",c:["LS.4.2.1","LS.4.2.2","ESS.4.3.1","ESS.4.3.2","ESS.4.3.3"]}],
          "5":[
            {u:"Unit 1",t:"Weather, climate and the water cycle (CIBL kit, Q1)",q:1,m:"First Great Lesson: Story of the Universe, weather station, water cycle model",c:["ESS.5.1.1","ESS.5.1.2","ESS.5.1.3","ESS.5.1.4"]},
            {u:"Unit 2",t:"Ecosystems and food webs (CIBL kit, Q2)",q:2,m:"Second Great Lesson: Coming of Life, biomes, food chain charts",c:["LS.5.2.1","LS.5.2.2","LS.5.2.3"]},
            {u:"Unit 3",t:"Cells and the human body; behaviors and traits",q:3,m:"Third Great Lesson: Coming of Humans, body systems charts, needs of humans",c:["LS.5.1.1","LS.5.1.2","LS.5.3.1","LS.5.3.2"]},
            {u:"Unit 4",t:"Matter and force and motion (CIBL kit, Q4)",q:4,m:"Chemistry experiments: mixtures, heating and cooling; physics: gravity and friction",c:["PS.5.1.1","PS.5.1.2","PS.5.1.3","PS.5.2.1","PS.5.2.2"]}]
        },
        ss:{
          "4":[
            {u:"Unit 1",t:"North Carolina's regions and geography",q:1,m:"Puzzle maps, land and water forms, regions research",c:["4.G.1.1","4.G.1.2","4.H.1.5"]},
            {u:"Unit 2",t:"First peoples and colonial North Carolina",q:2,m:"Third Great Lesson follow-up: fundamental needs of people, timeline work",c:["4.B.1.1","4.B.1.2","4.H.1.1","4.H.1.2","4.G.1.3"]},
            {u:"Unit 3",t:"Revolution, reform and conflict in North Carolina",q:3,m:"Timeline of North Carolina, primary-source study",c:["4.H.1.3","4.H.1.4","4.H.1.6"]},
            {u:"Unit 4",t:"North Carolina government, citizenship and economy",q:4,m:"Classroom community meetings, micro-economy, Going Out to local government",c:["4.C&G.1.1","4.C&G.1.2","4.C&G.1.3","4.E.1.1","4.E.1.2","4.E.1.3","4.E.2.1","4.E.2.2"]}],
          "5":[
            {u:"Unit 1",t:"United States geography and migration",q:1,m:"Puzzle maps of the U.S., land and water forms, migration maps",c:["5.G.1.1","5.G.1.2","5.G.1.4","5.H.1.5"]},
            {u:"Unit 2",t:"Peoples and cultures of the United States",q:2,m:"Third Great Lesson follow-up: fundamental needs of people, culture research",c:["5.B.1.1","5.B.1.2","5.H.1.1","5.H.1.2"]},
            {u:"Unit 3",t:"Revolution, reform and major conflicts",q:3,m:"Timeline of the United States, primary-source study",c:["5.H.1.3","5.H.1.4","5.H.1.6","5.G.1.3"]},
            {u:"Unit 4",t:"Government, rights and the economy",q:4,m:"Classroom constitution, micro-economy and budgeting, mock elections",c:["5.C&G.1.1","5.C&G.1.2","5.C&G.2.1","5.C&G.2.2","5.E.1.1","5.E.1.2","5.E.1.3","5.E.1.4","5.E.2.1","5.E.2.2","5.E.2.3"]}]
        }
      },
      em2:{
        "4":[
          {u:"Module 1",t:"Place Value Concepts for Addition and Subtraction",q:1,c:["4.OA.1","4.OA.2","4.OA.3","4.NBT.1","4.NBT.2","4.NBT.3","4.NBT.4","4.MD.1","4.MD.2"]},
          {u:"Module 2",t:"Place Value Concepts for Multiplication and Division",q:2,c:["4.OA.2","4.OA.4","4.OA.5","4.NBT.5","4.NBT.6","4.MD.1","4.MD.2","4.MD.3"]},
          {u:"Module 3",t:"Multiplication and Division of Multi-Digit Numbers",q:2,c:["4.OA.3","4.NBT.5","4.NBT.6","4.MD.1","4.MD.2"]},
          {u:"Module 4",t:"Foundations for Fraction Operations",q:3,c:["4.NF.1","4.NF.2","4.NF.3a","4.NF.3b","4.NF.3c","4.NF.3d","4.NF.4a","4.NF.4b","4.NF.4c","4.MD.2","4.MD.4"]},
          {u:"Module 5",t:"Place Value Concepts for Decimal Fractions",q:4,c:["4.NF.5","4.NF.6","4.NF.7","4.MD.2"]},
          {u:"Module 6",t:"Angle Measurements and Plane Figures",q:4,c:["4.MD.5a","4.MD.5b","4.MD.6","4.MD.7","4.G.1","4.G.2","4.G.3"]}],
        "5":[
          {u:"Module 1",t:"Place Value Concepts for Multiplication and Division with Whole Numbers",q:1,c:["5.OA.1","5.OA.2","5.NBT.1","5.NBT.2","5.NBT.5","5.NBT.6","5.MD.1"]},
          {u:"Module 2",t:"Addition and Subtraction with Fractions",q:2,c:["5.NF.1","5.NF.2","5.NF.3","5.MD.2"]},
          {u:"Module 3",t:"Multiplication and Division with Fractions",q:3,c:["5.OA.1","5.OA.2","5.NF.4a","5.NF.5a","5.NF.5b","5.NF.6","5.NF.7a","5.NF.7b","5.NF.7c","5.MD.1"]},
          {u:"Module 4",t:"Place Value Concepts for Decimal Operations",q:3,c:["5.OA.1","5.OA.2","5.NBT.1","5.NBT.2","5.NBT.3a","5.NBT.3b","5.NBT.4","5.NBT.7","5.MD.1"]},
          {u:"Module 5",t:"Addition and Multiplication with Area and Volume",q:4,c:["5.NF.4b","5.NF.6","5.MD.3a","5.MD.3b","5.MD.4","5.MD.5a","5.MD.5b","5.MD.5c","5.G.3","5.G.4"]},
          {u:"Module 6",t:"Foundations to Geometry in the Coordinate Plane",q:4,c:["5.OA.3","5.NF.4b","5.G.1","5.G.2","5.G.4"]}]
      },
      im:{
        "4":[
          {u:"Unit 1",t:"Factors and Multiples",q:1,c:["4.OA.4"]},
          {u:"Unit 2",t:"Fraction Equivalence and Comparison",q:1,c:["4.NF.1","4.NF.2"]},
          {u:"Unit 3",t:"Extending Operations to Fractions",q:1,c:["4.NF.3a","4.NF.3b","4.NF.3c","4.NF.3d","4.NF.4a","4.NF.4b","4.NF.4c","4.MD.4"]},
          {u:"Unit 4",t:"From Hundredths to Hundred-thousands",q:2,c:["4.NF.5","4.NF.6","4.NF.7","4.NBT.1","4.NBT.2","4.NBT.3","4.NBT.4"]},
          {u:"Unit 5",t:"Multiplicative Comparison and Measurement",q:3,c:["4.OA.1","4.OA.2","4.MD.1","4.MD.2"]},
          {u:"Unit 6",t:"Multiplying and Dividing Multi-digit Numbers",q:3,c:["4.OA.3","4.NBT.5","4.NBT.6"]},
          {u:"Unit 7",t:"Angles and Angle Measurement",q:4,c:["4.MD.5a","4.MD.5b","4.MD.6","4.MD.7","4.G.1"]},
          {u:"Unit 8",t:"Properties of Two-dimensional Shapes",q:4,c:["4.G.1","4.G.2","4.G.3","4.MD.3","4.OA.5"]},
          {u:"Unit 9",t:"Putting It All Together",q:4,c:[]}],
        "5":[
          {u:"Unit 1",t:"Finding Volume",q:1,c:["5.MD.3a","5.MD.3b","5.MD.4","5.MD.5a","5.MD.5b","5.MD.5c","5.OA.1"]},
          {u:"Unit 2",t:"Fractions as Quotients and Fraction Multiplication",q:1,c:["5.NF.3","5.NF.4a","5.NF.4b","5.NF.6"]},
          {u:"Unit 3",t:"Multiplying and Dividing Fractions",q:2,c:["5.NF.4a","5.NF.5a","5.NF.5b","5.NF.6","5.NF.7a","5.NF.7b","5.NF.7c"]},
          {u:"Unit 4",t:"Wrapping Up Multiplication and Division with Multi-Digit Numbers",q:2,c:["5.NBT.1","5.NBT.2","5.NBT.5","5.NBT.6"]},
          {u:"Unit 5",t:"Place Value Patterns and Decimal Operations",q:3,c:["5.NBT.1","5.NBT.3a","5.NBT.3b","5.NBT.4","5.NBT.7"]},
          {u:"Unit 6",t:"More Decimal and Fraction Operations",q:3,c:["5.NF.1","5.NF.2","5.NBT.7","5.MD.1","5.MD.2"]},
          {u:"Unit 7",t:"Shapes on the Coordinate Plane",q:4,c:["5.G.1","5.G.2","5.G.3","5.G.4","5.OA.3"]},
          {u:"Unit 8",t:"Putting It All Together",q:4,c:[]}]
      }
    }
  };
  window.ECPacing=P;
})();
