// Builds every course into dist/site/<slug>/index.html (for derwood67.github.io) and dist/standalone/<slug>.html
const fs = require('fs'), path = require('path');
const ROOT = __dirname;
const tpl = fs.readFileSync(path.join(ROOT, 'template.html'), 'utf8');
const engine = fs.readFileSync(path.join(ROOT, 'engine.js'), 'utf8');
const access = fs.readFileSync(path.join(ROOT, 'access.js'), 'utf8');
const PAL = {
  rl: '--bg:linear-gradient(180deg,#FFF3D6,#FFE2B8);--ink:#3B2314;--paper:#fff;--acc:#C4561F;--acc2:#2F7D8C;--soft:#7A5A44;--hi:#FFF1C2;--sel:#FFE08A',
  ri: '--bg:linear-gradient(180deg,#F4ECDD,#E6D7BC);--ink:#2A1E14;--paper:#FFFCF6;--acc:#8C2F39;--acc2:#2F5D50;--soft:#6B5844;--hi:#F8EFD9;--sel:#FFE08A',
  wr: '--bg:linear-gradient(180deg,#E6EEFB,#CCDCF4);--ink:#14244A;--paper:#fff;--acc:#2D5BD3;--acc2:#D93D52;--soft:#4E5F80;--hi:#EAF1FF;--sel:#FFE08A',
  lang: '--bg:linear-gradient(180deg,#E5F5EC,#CBEBD8);--ink:#123524;--paper:#fff;--acc:#1E8A55;--acc2:#D9622B;--soft:#4A6B5A;--hi:#E8F8EE;--sel:#FFE08A',
  vocab: '--bg:linear-gradient(180deg,#EFE9FB,#DDD2F5);--ink:#2A1A4A;--paper:#fff;--acc:#6A3FC9;--acc2:#D93D52;--soft:#5E5180;--hi:#F3EEFF;--sel:#FFE08A',
  media: '--bg:linear-gradient(180deg,#E2F4F6,#C6E8EC);--ink:#0F3440;--paper:#fff;--acc:#137C8B;--acc2:#D9622B;--soft:#4A6872;--hi:#E6F8FA;--sel:#FFE08A'
};
const all = [];
for (const f of fs.readdirSync(path.join(ROOT, 'courses')).sort()) {
  let v = eval(fs.readFileSync(path.join(ROOT, 'courses', f), 'utf8'));
  (Array.isArray(v) ? v : [v]).forEach(c => all.push(c));
}
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
for (const c of all) {
  const g = parseInt(String(c.grade).replace(/\D/g, ''), 10);
  let theme = c.theme || (PAL[c.palette] + (g >= 9 ? ';--read:Georgia,"Times New Roman",serif;--disp:"Fraunces",Georgia,serif' : ';--read:"Nunito","Verdana",sans-serif'));
  if (c.theme && !/--read/.test(theme)) theme += ';--read:"Nunito","Verdana",sans-serif';
  const title = c.title.replace(/<[^>]+>/g, '');
  const data = JSON.stringify(c).replace(/<\/script/gi, '<\\/script');
  const base = tpl.replace('{{TITLE}}', esc(title)).replace('{{THEME}}', theme)
    .replace('{{COURSE}}', () => data).replace('{{ENGINE}}', () => engine);
  const site = base.replace('{{ACCESS}}', '').replace('{{SITE_HEAD}}', '<link rel="stylesheet" href="/shared/brand.css">')
    .replace('{{SITE_SCRIPT}}', `<script src="/shared/frame.js" data-app="${esc(title)}" data-subject="ela" data-tags="E-learning course|${esc(c.grade)}" data-standards="off"></script>`);
  const solo = base.replace('{{ACCESS}}', () => '<script>' + access + '</script>').replace('{{SITE_HEAD}}', '').replace('{{SITE_SCRIPT}}', '');
  fs.mkdirSync(path.join(ROOT, 'dist/site', c.slug), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'dist/site', c.slug, 'index.html'), site);
  fs.mkdirSync(path.join(ROOT, 'dist/standalone'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'dist/standalone', c.slug + '.html'), solo);
}
fs.writeFileSync(path.join(ROOT, 'dist/catalog.json'), JSON.stringify(all.map(c => ({ slug: c.slug, title: c.title.replace(/<[^>]+>/g, ''), grade: c.grade, strand: c.strand, palette: c.palette || c.strandKey, sub: c.sub || (c.slides[0].sub), kicker: c.kicker, n: c.slides.length, scored: c.slides.filter(s => s.scored).length })), null, 1));
console.log('built', all.length, 'courses');
