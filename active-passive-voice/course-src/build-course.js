// Builds the Voice Detectives course into /active-passive-voice/course/ with the shared ELA course player.
// Run from the site folder: node active-passive-voice/course-src/build-course.js
const fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, '..', '..', 'ela-courses', '_source');
const tpl = fs.readFileSync(path.join(SRC, 'template.html'), 'utf8');
const engine = fs.readFileSync(path.join(SRC, 'engine.js'), 'utf8');
const bsrc = fs.readFileSync(path.join(SRC, 'build.js'), 'utf8');
const PAL = eval('(' + bsrc.slice(bsrc.indexOf('const PAL = {') + 12, bsrc.indexOf('};', bsrc.indexOf('const PAL = {')) + 1) + ')');
const c = eval(fs.readFileSync(path.join(__dirname, 'voice-detectives.js'), 'utf8'));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const theme = PAL[c.palette] + ';--read:"Nunito","Verdana",sans-serif';
const title = c.title.replace(/<[^>]+>/g, '');
const data = JSON.stringify(c).replace(/<\/script/gi, '<\\/script');
const html = tpl.replace('{{TITLE}}', esc(title)).replace('{{THEME}}', theme).replace('{{COURSE}}', () => data).replace('{{ENGINE}}', () => engine)
  .replace('{{ACCESS}}', '').replace('{{SITE_HEAD}}', '<link rel="stylesheet" href="/shared/brand.css">')
  .replace('{{SITE_SCRIPT}}', `<script src="/shared/frame.js" data-app="${esc(title)}" data-subject="ela" data-tags="E-learning course|${esc(c.grade)}" data-standards="off"></script>`);
const out = path.join(__dirname, '..', 'course'); fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), html);
console.log('built', title, '-', c.slides.length, 'slides,', c.slides.filter(s => s.scored).length, 'scored');
