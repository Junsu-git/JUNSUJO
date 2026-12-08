// Detail galleries are the single source for home previews. Run after changing a project's media.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const write = (file, content) => fs.writeFileSync(path.join(root, file), content);
const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const attrs = tag => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
const pages = JSON.parse(read('docs/portfolio_md/site-content-map.json')).pages.slice(0, 14);
const previews = {
  'sub-01-pawn.html': 'pawn-boss-battle.png',
  'sub-03-damda.html': 'damda-pip-switching.png',
  'sub-05-chuseok.html': 'chuseok-attendance-ui.png',
  'sub-06-winter.html': 'winter-landing-main.png',
  'sub-07-maple.html': 'maple-growth-dashboard.png',
  'sub-08-limbus-analysis.html': 'limbus-keyword-comparison.png',
  'sub-09-wow.html': 'wow-test-characters.png',
  'sub-10-emoticons.html': 'emoticon-15-grid.jpg'
};
const summaries = {
  'project-04-capstone.html': '비공개 입찰 경매와 타워 디펜스를 결합한 캡스톤입니다. C# TCP 서버·프로토콜과 Unity 클라이언트를 설계·구현했습니다.',
  'sub-05-chuseok.html': '생활 콘텐츠와 명절 보상·출석 UI를 결합하고 예상 개발비 4,500~7,000만 원을 산정한 수업용 이벤트 제안입니다.',
  'sub-06-winter.html': '가정 데이터와 3,000만 원 예산 상한 아래 연주·토벌 보스 분기, DB 테이블과 QA 방어 항목을 설계한 제안입니다.',
  'sub-07-maple.html': '14일간 4개 계층을 수동 기록하고 7n 구간 전투력 대비 데미지 비율 -39.47%를 관찰한 QA·밸런스 분석입니다.',
  'sub-08-limbus-analysis.html': '8종 덱의 전체 시간과 전투 1회당 평균 시간을 비교했습니다. 측정 조건에서 화상 덱이 총 25분 49초로 가장 빨랐습니다.',
  'sub-09-wow.html': '서버·종족·직업 변인을 순차 고정하고 시간과 이동 거리를 비교했습니다. 측정한 일반 직업 중 사냥꾼이 1:53:28을 기록했습니다.'
};
let home = read('index.html');
const media = [];
for (const {route, source} of pages) {
  let detail = read(route);
  const title = read(source).match(/\*\*Title\*\*:\s*(.+)/)[1].replace(/`|\*\*/g, '').trim();
  detail = detail.replace(/<h1>[\s\S]*?<\/h1>/, '<h1>' + escape(title) + '</h1>')
    .replace(/(<div class="steam-title-copy"><h2>)[\s\S]*?(<\/h2>)/, '$1' + escape(title) + '$2')
    .replace(/<title>[\s\S]*?<\/title>/, '<title>' + escape(title) + ' | 조준수 포트폴리오</title>');
  write(route, detail);
  const gallery = [...detail.matchAll(/<button[^>]+class="steam-thumb"[^>]*>/g)].map(m => attrs(m[0])).map(a => ({src:a['data-src'].replace(/^\.\.\//, ''),alt:a['data-alt'],caption:a['data-caption']}));
  home = home.replace(/<article class="(?:featured-project-card|sub-project-card)"[\s\S]*?<\/article>/g, card => {
    if (!card.includes('href="' + route + '"')) return card;
    if (route.includes('project-')) {
      const slides = gallery.map(a => '<figure class="gallery-slide"><img src="' + a.src + '" alt="' + a.alt + '" loading="lazy" decoding="async"><figcaption>' + a.caption + '</figcaption></figure>').join('');
      card = card.replace(/(<div class="gallery-slides">)[\s\S]*?(<\/div>)/, '$1' + slides + '$2');
      card = card.replace(/(<h4 class="project-card-title">)[\s\S]*?(<\/h4>)/, '$1' + escape(title) + '$2');
      const label = escape(title);
      card = card.replace(/<div class="project-gallery"[^>]*>/, tag => tag.replace(/aria-label="[^"]*"/, 'aria-label="' + label + ' 이미지"'));
      for (const [control, direction] of [['prev','이전'],['next','다음']]) {
        card = card.replace(new RegExp('<button[^>]*data-gallery-' + control + '[^>]*>'), tag => tag.replace(/aria-label="[^"]*"/, 'aria-label="' + label + ' ' + direction + ' 이미지"'));
      }
    } else {
      card = card.replace(/(<h4 class="sub-card-title"><a[^>]*>)[\s\S]*?(<\/a>)/, '$1' + escape(title) + '$2');
      if (gallery.length) {
        const preferred = previews[path.basename(route)];
        const image = gallery.find(a => preferred && a.src.endsWith(preferred)) || gallery[0];
        card = card.replace(/<div class="sub-card-media"[^>]*>[\s\S]*?(?=<div class="sub-card-bottom">)/, '<div class="sub-card-media" data-media-fit="contain"><img src="' + image.src + '" alt="' + image.alt + '" loading="lazy" decoding="async"></div>');
      }
    }
    const summary = summaries[path.basename(route)];
    if (summary) card = card.replace(/(<p class="(?:project-card-description|sub-card-desc)">)[\s\S]*?(<\/p>)/, '$1' + escape(summary) + '$2');
    return card;
  });
  media.push({route,source,title,gallery,missingGallery:gallery.length===0});
}
write('index.html', home);
write('docs/portfolio_md/project-media-manifest.json', JSON.stringify({updatedAt:'2026-12-09',projects:media}, null, 2) + '\n');
console.log('Synced 14 project titles and gallery previews; ' + media.filter(p => p.missingGallery).length + ' galleries await user screenshots.');
