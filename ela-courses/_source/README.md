# ELA e-learning courses: source

Each course is data in `courses/` (one file per strand). `engine.js` is the Storyline-style player and `template.html` its page.

    node build.js     # writes dist/site/<slug>/index.html for every course
    node gen-site.js  # writes the catalog (/ela-courses/) and the storyboards page

Copy `dist/site/*` into `/ela-courses/`. Standalone previews (with the Reading tools built in) go to `dist/standalone/`.
