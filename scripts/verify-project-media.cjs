const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const text = value => value.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
const home = read('index.html');
const pages = JSON.parse(read('docs/portfolio_md/site-content-map.json')).pages.slice(0, 14);
for (const {route, source} of pages) {
  const html = read(route);
  const title = read(source).match(/\*\*Title\*\*:\s*(.+)/)[1].replace(/`|\*\*/g, '').trim();
  assert.equal(text(html.match(/<h1>([\s\S]*?)<\/h1>/)[1]), title, route + ': personalized MD title');
  for (const id of ['overview', 'intent', 'troubleshooting', 'deliverables', 'retrospective']) {
    assert(html.includes('id="' + id + '"'), route + ': section ' + id);
  }
  const card = [...home.matchAll(/<article class="(?:featured-project-card|sub-project-card)"[\s\S]*?<\/article>/g)].map(m => m[0]).find(s => s.includes('href="' + route + '"'));
  assert(card, route + ': home card exists');
  assert(card.includes(title.replace(/&/g, '&amp;')), route + ': home title matches detail');
  const gallery = [...html.matchAll(/class="steam-thumb"[^>]+data-src="([^"]+)"/g)].map(m => m[1].replace(/^\.\.\//, ''));
  for (const image of [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map(m => m[1])) {
    assert(fs.existsSync(path.resolve(path.dirname(path.join(root, route)), image)), route + ': image exists ' + image);
  }
  if (route.includes('project-')) {
    for (const [control, direction] of [['prev','이전'],['next','다음']]) {
      const button = card.match(new RegExp('<button[^>]*data-gallery-' + control + '[^>]*>'))[0];
      assert(button.includes('aria-label="' + title.replace(/&/g, '&amp;') + ' ' + direction + ' 이미지"'), route + ': directional gallery label');
    }
    const slides = [...card.matchAll(/<figure class="gallery-slide"[\s\S]*?<img[^>]+src="([^"]+)"/g)].map(m => m[1]);
    assert.deepEqual(slides, gallery, route + ': home gallery matches detail in order');
  } else {
    const image = card.match(/<div class="sub-card-media"[^>]*><img src="([^"]+)"/);
    if (gallery.length) assert(image && gallery.includes(image[1]), route + ': card uses its own gallery asset');
    else assert(!image, route + ': no unrelated artwork used as missing project evidence');
  }
}
const limbus = read('projects/sub-08-limbus-analysis.html');
assert(limbus.includes('25분 49초') && limbus.includes('전투 1회당 평균'), 'Limbus source metrics are explicit');
assert(read('projects/sub-07-maple.html').includes('-39.47%'), 'Maple verified metric retained');
assert(read('projects/sub-06-winter.html').includes('가정 데이터') && read('projects/sub-06-winter.html').includes('3,000만'), 'Winter assumptions and budget retained');
console.log('PASS: 14 MD titles, page sections, project-owned media and home/detail gallery parity.');
