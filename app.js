const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const html = document.documentElement;

const langBtn = $('#lang-btn'), themeBtn = $('#theme-btn');
const sLang = localStorage.getItem('it-lang') || 'en';
const sTheme = localStorage.getItem('it-theme') || 'dark';
html.setAttribute('data-lang', sLang);
html.setAttribute('data-theme', sTheme);
langBtn.textContent = sLang === 'en' ? 'EN' : '中';
langBtn.addEventListener('click', () => {
  const n = html.getAttribute('data-lang') === 'en' ? 'zh' : 'en';
  html.setAttribute('data-lang', n);
  localStorage.setItem('it-lang', n);
  langBtn.textContent = n === 'en' ? 'EN' : '中';
  renderNetwork();
});
themeBtn.addEventListener('click', () => {
  const n = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', n);
  localStorage.setItem('it-theme', n);
});

// Hero swarm
$('#tribe-viz').innerHTML = `
  <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
    <defs><filter id="b1"><feGaussianBlur stdDeviation="1.6"/></filter></defs>
    ${(() => {
      const cols = ['#5fdcff','#a87aff','#ff5fbf','#ffb04d','#5fe3a1','#f5d76e','#ff7b9d'];
      const nodes = [];
      for (let i = 0; i < 28; i++) {
        const r = 80 + Math.random() * 160;
        const a = Math.random() * 2 * Math.PI;
        nodes.push({ x: 250 + r * Math.cos(a), y: 250 + r * Math.sin(a), c: cols[i % cols.length], s: 4 + Math.random() * 8 });
      }
      const edges = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i+1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
          if (Math.sqrt(dx*dx + dy*dy) < 100) edges.push(`<line x1="${nodes[i].x}" y1="${nodes[i].y}" x2="${nodes[j].x}" y2="${nodes[j].y}" stroke="${nodes[i].c}" stroke-opacity="0.15" stroke-width="0.8"/>`);
        }
      }
      const dots = nodes.map(n => `<circle cx="${n.x}" cy="${n.y}" r="${n.s}" fill="${n.c}" opacity="0.9" filter="url(#b1)"/>`).join('');
      return edges.join('') + dots;
    })()}
    <circle cx="250" cy="250" r="14" fill="var(--tribe)" opacity="0.85"/>
  </svg>`;

// 12 tribes
const tribes = [
  { id: 'cottagecore', glow: 'aesthetic',
    en_n: 'Cottagecore', zh_n: '田园核',
    en_a: 'soft pastoral, linen, slow-living, sourdough', zh_a: '柔和田园、亚麻、慢生活、酸种面包',
    en_i: 'a quiet escape from late-modernity, often gendered feminine, often anti-tech', zh_i: '从晚期现代性的安静逃离，常带有女性气质、常反技术',
    en_e: 'Tumblr (legacy), Pinterest, Substack', zh_e: 'Tumblr（遗产）、Pinterest、Substack' },
  { id: 'egirl', glow: 'signal',
    en_n: 'E-girl / E-boy', zh_n: 'E-女孩 / E-男孩',
    en_a: 'TikTok blush, dyed split hair, anime-mediated dress', zh_a: 'TikTok 腮红、染色分发、二次元化的着装',
    en_i: 'identity-as-edit; performance of vulnerability with explicit awareness it is a performance', zh_i: '身份即剪辑；带明确自觉的脆弱性表演',
    en_e: 'TikTok, Discord, Twitch', zh_e: 'TikTok、Discord、Twitch' },
  { id: 'dirtbag', glow: 'ideology',
    en_n: 'Dirtbag-Left', zh_n: '左翼脏鬼',
    en_a: 'shitposts, ironic socialism, Marxist memes, podcast culture', zh_a: '蹩脚发帖、反讽社会主义、马克思主义梗图、播客文化',
    en_i: 'class-first, anti-liberal, allergic to tone-policing, comfortable with bad taste', zh_i: '阶级优先、反自由主义、对语气警察过敏、对坏品味自在',
    en_e: 'Twitter, Patreon-podcast economy', zh_e: 'Twitter、Patreon 播客经济' },
  { id: 'rationalist', glow: 'tribe',
    en_n: 'Rationalist / EA', zh_n: '理性主义 / 有效利他',
    en_a: 'plain text, long-form, sequence-heavy, no-image-needed', zh_a: '纯文本、长文、序列化重、无需图像',
    en_i: 'priors, expected value, AI-as-civilizational-bottleneck; allergic to vibes-based reasoning', zh_i: '先验、期望值、AI 是文明瓶颈；对凭氛围推理过敏',
    en_e: 'LessWrong, EA Forum, Substack', zh_e: 'LessWrong、EA 论坛、Substack' },
  { id: 'postrat', glow: 'ecosystem',
    en_n: 'Post-Rationalist', zh_n: '后理性主义',
    en_a: 'aphoristic, vibe-poetry, Twitter-thread mysticism', zh_a: '格言式、氛围诗、Twitter 长串神秘主义',
    en_i: 'critique of pure rationalism from inside, embodied cognition, "vibes are data"', zh_i: '从内部批判纯粹理性主义，具身认知，"氛围即数据"',
    en_e: 'Twitter, group blogs, IRL meetups', zh_e: 'Twitter、群组博客、线下聚会' },
  { id: 'finance', glow: 'archive',
    en_n: 'Finance / Crypto', zh_n: '金融 / 加密',
    en_a: 'minimal, terminal-style, charts, money-as-religion', zh_a: '极简、终端风格、图表、金钱即宗教',
    en_i: 'markets-as-meaning, risk as identity, ironic reverence for the dollar amount', zh_i: '市场即意义，风险即身份，对美元数字的反讽式崇敬',
    en_e: 'Twitter (CT), Discord, Telegram, Substack', zh_e: 'Twitter (CT)、Discord、Telegram、Substack' },
  { id: 'fitness', glow: 'subculture',
    en_n: 'Fitness Brotherhood', zh_n: '健身兄弟会',
    en_a: 'progress photos, calisthenics, fasting, "based" register', zh_a: '进步照、徒手健身、断食、"based" 语域',
    en_i: 'self-mastery as foundational politics; suspicion of public-health authorities; pro-protein', zh_i: '自我掌控作为政治基础；对公共卫生权威怀疑；亲蛋白质',
    en_e: 'YouTube, Twitter, IG reels', zh_e: 'YouTube、Twitter、IG reels' },
  { id: 'art-twitter', glow: 'aesthetic',
    en_n: 'Art Twitter', zh_n: '艺术推特',
    en_a: 'curated reposts, MoMA-grade taste, archival feeds', zh_a: '精选转发、博物馆级品味、档案式时间线',
    en_i: 'taste-as-status; lineage of reference; quiet contempt for all four nearby tribes', zh_i: '品味即地位；引用谱系；对邻近四部落的安静蔑视',
    en_e: 'Twitter, Are.na, Tumblr, Instagram', zh_e: 'Twitter、Are.na、Tumblr、Instagram' },
  { id: 'sneakerhead', glow: 'subculture',
    en_n: 'Sneakerhead', zh_n: '球鞋党',
    en_a: 'bottega-bag-and-Jordan-1, drop calendars, resale economy', zh_a: '葆蝶家包配 Jordan 1、发售日历、转售经济',
    en_i: 'taste-as-quantified-asset; aesthetic loyalty as portfolio diversification', zh_i: '品味作为可量化资产；审美忠诚作为投资组合分散',
    en_e: 'Instagram, Discord, StockX', zh_e: 'Instagram、Discord、StockX' },
  { id: 'tradcath', glow: 'ideology',
    en_n: 'Trad / Tradcath', zh_n: '传统派 / 传统天主',
    en_a: 'baroque iconography, Latin-mass nostalgia, weekly mass posts', zh_a: '巴洛克圣像学、拉丁弥撒怀旧、每周弥撒贴文',
    en_i: 'pre-Vatican-II Catholicism, anti-modernity, often male and online', zh_i: '梵二前天主教、反现代性、常为线上的男性',
    en_e: 'Twitter, Substack, Catholic forums', zh_e: 'Twitter、Substack、天主教论坛' },
  { id: 'lit-academia', glow: 'archive',
    en_n: 'Light/Dark Academia', zh_n: '光/暗学院风',
    en_a: 'tweed, candlelit libraries, autumnal palette, study-with-me streams', zh_a: '粗花呢、烛光图书馆、秋季调色板、伴学直播',
    en_i: 'study as moral aesthetic; Oxbridge nostalgia, melancholy as flex', zh_i: '把学习作为道德美学；牛剑怀旧；忧郁即资本',
    en_e: 'TikTok, Tumblr, Pinterest', zh_e: 'TikTok、Tumblr、Pinterest' },
  { id: 'doomer', glow: 'signal',
    en_n: 'Climate / AI Doomer', zh_n: '气候 / AI 毁灭派',
    en_a: 'graphs, end-of-the-world memes, ironic resignation', zh_a: '图表、世界末日梗图、反讽式听天由命',
    en_i: 'civilizational risk as primary affect; unable to be entertained by the other eleven tribes', zh_i: '文明风险作为主导情感；无法被其余十一部落娱乐',
    en_e: 'Twitter, Substack, group chats', zh_e: 'Twitter、Substack、群聊' },
];

function renderTribes() {
  $('#tribes-grid').innerHTML = tribes.map(t => `
    <div class="card glow-${t.glow}">
      <div class="card-tag">${t.id}</div>
      <h3><span lang="en">${t.en_n}</span><span lang="zh">${t.zh_n}</span></h3>
      <p><strong style="color: var(--tribe);"><span lang="en">aesthetic</span><span lang="zh">美学</span>:</strong> <span lang="en">${t.en_a}</span><span lang="zh">${t.zh_a}</span></p>
      <p><strong style="color: var(--ideology);"><span lang="en">ideology</span><span lang="zh">意识形态</span>:</strong> <span lang="en">${t.en_i}</span><span lang="zh">${t.zh_i}</span></p>
      <div class="meta"><span lang="en">${t.en_e}</span><span lang="zh">${t.zh_e}</span></div>
    </div>`).join('');
}
renderTribes();

// network
const tribeIdx = Object.fromEntries(tribes.map((t, i) => [t.id, i]));
const edges = [
  ['cottagecore','lit-academia',1],
  ['cottagecore','tradcath',1],
  ['egirl','art-twitter',1],
  ['egirl','sneakerhead',1],
  ['rationalist','postrat',-1],
  ['rationalist','doomer',1],
  ['rationalist','finance',1],
  ['postrat','art-twitter',1],
  ['dirtbag','rationalist',-1],
  ['dirtbag','tradcath',-1],
  ['dirtbag','finance',-1],
  ['finance','fitness',1],
  ['finance','tradcath',1],
  ['fitness','tradcath',1],
  ['fitness','dirtbag',-1],
  ['art-twitter','sneakerhead',-1],
  ['art-twitter','finance',-1],
  ['lit-academia','tradcath',1],
  ['doomer','finance',-1],
  ['doomer','postrat',1],
  ['cottagecore','egirl',-1],
  ['cottagecore','dirtbag',-1],
];
function renderNetwork() {
  const cx = 360, cy = 240, R = 190;
  const n = tribes.length;
  const pts = tribes.map((t, i) => {
    const a = (-90 + i * 360 / n) * Math.PI / 180;
    return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a), id: t.id, label: t };
  });
  const lang = html.getAttribute('data-lang');
  const svgEdges = edges.map(([a, b, sign]) => {
    const A = pts[tribeIdx[a]], B = pts[tribeIdx[b]];
    const c = sign > 0 ? '#5fe3a1' : '#ff5fbf';
    return `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="${c}" stroke-width="${sign > 0 ? 1.4 : 1.2}" stroke-opacity="${sign > 0 ? 0.55 : 0.4}" ${sign < 0 ? 'stroke-dasharray="3 3"' : ''}/>`;
  }).join('');
  const svgNodes = pts.map((p, i) => {
    const c = ['#5fdcff','#ff5fbf','#a87aff','#ffb04d','#5fe3a1','#f5d76e','#ff7b9d','#5fdcff','#ffb04d','#ff5fbf','#a87aff','#5fe3a1'][i];
    const lab = lang === 'en' ? p.label.en_n : p.label.zh_n;
    return `<g><circle cx="${p.x}" cy="${p.y}" r="9" fill="${c}"/>
      <text x="${p.x}" y="${p.y - 16}" text-anchor="middle" font-family="Space Grotesk" font-size="11" fill="${c}" font-weight="600">${lab}</text></g>`;
  }).join('');
  $('#network-svg').innerHTML = `${svgEdges}${svgNodes}
    <text x="${cx}" y="460" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="var(--muted)" letter-spacing="2">— ANTAGONISM (DASHED RED)   ━ AFFINITY (SOLID GREEN) —</text>`;
}
renderNetwork();

// vibes
const vibes = [
  { en_y: '2010–11', zh_y: '2010–11', en: 'Tumblr indie',                      zh: 'Tumblr 独立',         en_n: 'pastel-saturated melancholy, the start of the curated feed', zh_n: '过饱和粉色调忧郁，精选时间线的起点' },
  { en_y: '2012–13', zh_y: '2012–13', en: 'Normcore',                          zh: '常规风',              en_n: 'a deliberate flight from indie; Gap fleece as anti-statement', zh_n: '从独立刻意撤离；Gap 抓绒作为反声明' },
  { en_y: '2014–15', zh_y: '2014–15', en: 'Vaporwave',                         zh: '蒸汽波',              en_n: 'mall-melancholy, Roman busts, the first internet-on-internet vibe', zh_n: '商场忧郁、罗马半身像、第一种互联网论互联网的氛围' },
  { en_y: '2016–17', zh_y: '2016–17', en: 'Post-Trump everything',             zh: '后特朗普一切',        en_n: 'the political consumed all subcultures; vibes were paused for two years', zh_n: '政治吞噬了所有亚文化；氛围被暂停两年' },
  { en_y: '2018–19', zh_y: '2018–19', en: 'Wellness / Goblincore',             zh: '健康主义 / 哥布林核',  en_n: 'split between glossy wellness and ironic mud-self', zh_n: '在光泽健康主义与反讽式泥泞自我之间分裂' },
  { en_y: '2020',    zh_y: '2020',    en: 'Cottagecore peaks',                 zh: '田园核达峰',          en_n: 'lockdown gave the pastoral imagination its largest audience', zh_n: '封城给田园想象其最大的观众' },
  { en_y: '2021',    zh_y: '2021',    en: 'Y2K revival',                       zh: 'Y2K 复古',            en_n: 'the first nostalgia cycle short enough to feel uncanny', zh_n: '第一个短到让人觉得诡异的怀旧周期' },
  { en_y: '2022',    zh_y: '2022',    en: 'Vibe shift / "indie sleaze"',       zh: '氛围位移 / 独立邋遢',  en_n: 'an explicit cultural correction toward 2007 grime', zh_n: '面向 2007 油腻感的明确文化纠正' },
  { en_y: '2023',    zh_y: '2023',    en: 'Quiet luxury',                      zh: '静奢风',              en_n: 'reaction to logo-saturation; minimalism as new exclusivity', zh_n: '对 logo 饱和的反应；以极简作为新的排他性' },
  { en_y: '2024–26', zh_y: '2024–26', en: 'AI-mediated everything',            zh: 'AI 媒介化的一切',     en_n: 'every tribe is now downstream of generative tooling; the vibe-shift cycle is shortening', zh_n: '每个部落现在都在生成式工具的下游；氛围位移周期在缩短' },
];
function renderVibes() {
  const lang = html.getAttribute('data-lang');
  const head = `<tr><th><span lang="en">Year</span><span lang="zh">年份</span></th><th><span lang="en">Vibe</span><span lang="zh">氛围</span></th><th><span lang="en">Note</span><span lang="zh">备注</span></th></tr>`;
  const body = vibes.map(v => `<tr>
    <td>${lang === 'en' ? v.en_y : v.zh_y}</td>
    <td><span lang="en">${v.en}</span><span lang="zh">${v.zh}</span></td>
    <td><span lang="en">${v.en_n}</span><span lang="zh">${v.zh_n}</span></td></tr>`).join('');
  $('#vibes-track').innerHTML = `<table><thead>${head}</thead><tbody>${body}</tbody></table>`;
}
renderVibes();

// locator
const questions = [
  { id: 'q1', en: 'When you open a new browser tab, what is the first place you go?', zh: '当你打开一个新浏览器标签，你最先去哪里？',
    opts: [
      { en: 'A long-form blog or Substack', zh: '长文博客或 Substack', tribes: ['rationalist','postrat','dirtbag','doomer'] },
      { en: 'TikTok or YouTube reels', zh: 'TikTok 或 YouTube reels', tribes: ['egirl','fitness','lit-academia'] },
      { en: 'Twitter / X timeline', zh: 'Twitter / X 时间线', tribes: ['dirtbag','art-twitter','finance','rationalist','tradcath','doomer'] },
      { en: 'Pinterest or Are.na', zh: 'Pinterest 或 Are.na', tribes: ['cottagecore','art-twitter','lit-academia'] },
    ] },
  { id: 'q2', en: 'Which of these is the closest to your aesthetic floor?', zh: '以下哪一项最贴近你的美学基线？',
    opts: [
      { en: 'Linen, dried flowers, candles', zh: '亚麻、干花、烛光', tribes: ['cottagecore','tradcath','lit-academia'] },
      { en: 'Athleisure, gym selfies, progress photos', zh: '运动休闲、健身自拍、进步照', tribes: ['fitness','sneakerhead'] },
      { en: 'Dyed-hair, anime-mediated dress', zh: '染发、二次元化着装', tribes: ['egirl','art-twitter'] },
      { en: 'Plain prose, terminal aesthetics, no images', zh: '朴素散文、终端美学、无图像', tribes: ['rationalist','dirtbag','postrat'] },
    ] },
  { id: 'q3', en: 'Which sentence sounds least wrong to you?', zh: '以下哪句话对你来说最不刺耳？',
    opts: [
      { en: '"Vibes are data."', zh: '"氛围即数据。"', tribes: ['postrat','art-twitter'] },
      { en: '"The expected value is positive."', zh: '"期望值为正。"', tribes: ['rationalist','finance','doomer'] },
      { en: '"Class is the master variable."', zh: '"阶级是主控变量。"', tribes: ['dirtbag'] },
      { en: '"Beauty is a moral act."', zh: '"美是一种道德行动。"', tribes: ['cottagecore','tradcath','lit-academia','art-twitter'] },
    ] },
  { id: 'q4', en: 'Pick a Sunday afternoon ritual.', zh: '挑一种周日下午的仪式。',
    opts: [
      { en: 'Bake bread, water plants', zh: '烤面包、浇花', tribes: ['cottagecore','tradcath'] },
      { en: 'Long lift, fasted walk', zh: '长时间举铁、空腹散步', tribes: ['fitness'] },
      { en: 'Two hours of feed-scrolling and a screenshot collection', zh: '两小时刷推 + 一组截图收藏', tribes: ['art-twitter','egirl','sneakerhead','postrat'] },
      { en: 'A 30-tab session reading prediction markets', zh: '一次开 30 个标签页读预测市场', tribes: ['rationalist','finance','doomer'] },
    ] },
  { id: 'q5', en: 'Which complaint sounds most like yours?', zh: '哪一种抱怨最像你的？',
    opts: [
      { en: '"Everyone is talking past each other."', zh: '"大家都在彼此擦肩讲话。"', tribes: ['rationalist','postrat','art-twitter'] },
      { en: '"The aesthetic is bad and getting worse."', zh: '"美学很差，且在变差。"', tribes: ['cottagecore','art-twitter','tradcath','lit-academia'] },
      { en: '"The system is rigged and we know it."', zh: '"系统被操弄，我们都知道。"', tribes: ['dirtbag','doomer'] },
      { en: '"Everyone is soft, including me sometimes."', zh: '"所有人都太软，包括我有时也是。"', tribes: ['fitness','tradcath'] },
    ] },
  { id: 'q6', en: 'In ten years, which problem will you still care about?', zh: '十年后你仍会在意的问题？',
    opts: [
      { en: 'AI, civilizational risk, alignment', zh: 'AI、文明风险、对齐', tribes: ['rationalist','doomer','postrat'] },
      { en: 'Climate, water, food systems', zh: '气候、水、食物系统', tribes: ['cottagecore','doomer'] },
      { en: 'Class power, working-class politics', zh: '阶级权力、工人阶级政治', tribes: ['dirtbag'] },
      { en: 'My relationship to beauty and tradition', zh: '我与美与传统的关系', tribes: ['art-twitter','lit-academia','tradcath','cottagecore'] },
    ] },
];

const answers = {};
function renderLocator() {
  const html_ = questions.map(q => `
    <div class="q">
      <div class="q-text"><span lang="en">${q.en}</span><span lang="zh">${q.zh}</span></div>
      <div class="opts">${q.opts.map((o, i) => `<button class="opt ${answers[q.id] === i ? 'on' : ''}" data-q="${q.id}" data-i="${i}"><span lang="en">${o.en}</span><span lang="zh">${o.zh}</span></button>`).join('')}</div>
    </div>`).join('');
  $('#locator').innerHTML = `${html_}<button class="go" id="locate-go"><span lang="en">Locate me</span><span lang="zh">定位我</span></button><div class="locator-out" id="locator-out"></div>`;
  $$('#locator .opt').forEach(b => b.addEventListener('click', () => {
    answers[b.dataset.q] = +b.dataset.i;
    renderLocator();
  }));
  $('#locate-go').addEventListener('click', locate);
}
function locate() {
  const tally = {};
  for (const q of questions) {
    const ans = answers[q.id];
    if (ans === undefined) continue;
    for (const t of q.opts[ans].tribes) tally[t] = (tally[t] || 0) + 1;
  }
  const sorted = Object.entries(tally).sort((a, b) => b[1] - a[1]);
  if (!sorted.length) {
    $('#locator-out').textContent = html.getAttribute('data-lang') === 'en' ? 'Pick at least one option per question.' : '每题至少选一项。';
    return;
  }
  const total = Object.values(tally).reduce((a, b) => a + b, 0);
  const primary = tribes.find(t => t.id === sorted[0][0]);
  const adjacent = sorted[1] ? tribes.find(t => t.id === sorted[1][0]) : null;
  const conf = Math.round(100 * sorted[0][1] / total);
  const lang = html.getAttribute('data-lang');
  if (lang === 'en') {
    $('#locator-out').innerHTML = `
      <h4>Primary tribe: ${primary.en_n}</h4>
      <div class="conf">CONFIDENCE: ${conf}%</div>
      <p style="font-size: 14px;">${primary.en_a}. Ideology: ${primary.en_i}.</p>
      ${adjacent ? `<div class="conf" style="margin-top: 14px;">ADJACENT TRIBE: ${adjacent.en_n}</div><p style="font-size: 14px;">${adjacent.en_a}.</p>` : ''}
      <p style="margin-top: 14px; color: var(--muted); font-size: 13px; font-style: italic;">Reading: most adults score primary + adjacent rather than a single hit. The adjacent tribe is the one whose ecosystem you visit without claiming.</p>`;
  } else {
    $('#locator-out').innerHTML = `
      <h4>主要部落：${primary.zh_n}</h4>
      <div class="conf">置信度：${conf}%</div>
      <p style="font-size: 14px;">${primary.zh_a}。意识形态：${primary.zh_i}。</p>
      ${adjacent ? `<div class="conf" style="margin-top: 14px;">邻近部落：${adjacent.zh_n}</div><p style="font-size: 14px;">${adjacent.zh_a}。</p>` : ''}
      <p style="margin-top: 14px; color: var(--muted); font-size: 13px; font-style: italic;">读法：多数成年人会得到"主 + 邻"，而非单一命中。邻近部落是那个你常造访其生态、却不主张归属的部落。</p>`;
  }
}
renderLocator();

// reader probes
const probes = [
  { id: 'belong-multiple',
    en_t: 'Belonging to Multiple Tribes', zh_t: '属于多个部落',
    en_h: 'I follow people from three different tribes. Which one am I?',
    zh_h: '我关注三个不同部落的人。我是哪一个？',
    en_a: `Probably none of the three exclusively, and that's the answer.

Internet identity is a coordinate, not a category. The people who fit cleanly into one tribe are statistical minorities — usually they are very online, have professionalised their identity around it, or have unusually low cross-tribe curiosity. Following three tribes is the median state, not a confusion.

Three diagnostic questions to find your actual location. (1) Which one do you defend? You'll know which is primary by which set of people you instinctively defend when an outsider mocks them — even when you privately agree with the mockery. The defense reflex is more diagnostic than the consumption pattern. (2) Which one are you a tourist in? Of the three you follow, one or two are usually places you visit for entertainment without committing to. The follows that come from boredom or curiosity are the adjacencies, not the primaries. (3) Which one would you mind being mistaken for? The one that produces the strongest "no, I'm not one of them" reflex is — counterintuitively — usually the one closest to your actual primary; pure adjacencies don't trigger denial.

The honest reframe: instead of asking "which tribe am I," ask "what are my primary, adjacent, and tourist tribes." That triple is a much better description of where you actually live than any single label.

What this engine refuses to pretend: that the answer is durable. Tribe coordinates shift over five-year windows; the primary you have now is unlikely to be the primary you have at forty if you're under thirty.`,
    zh_a: `多半三个都不专属，而这就是答案。

互联网身份是坐标，不是范畴。能干净嵌入单一部落的人是统计少数派——通常是极度在线、把身份职业化围绕之、或跨部落好奇心异常低。关注三个部落是中位数状态，不是迷茫。

三个诊断问题以找到你的真实位置。(1) 你为哪一个辩护？你会通过自己在外人嘲笑某一群体时本能为其辩护——哪怕你私下也同意那嘲笑——来知道哪个是你的主部落。辩护反射比消费模式更具诊断性。(2) 你在哪一个里只是游客？你关注的三个里，通常一两个是你为娱乐而访问、不做承诺的地方。源于无聊或好奇的关注是邻近，不是主部落。(3) 你最介意被认错为哪一个？产生最强烈"不，我不是他们"反射的那个——反直觉地——通常正是与你真实主部落最接近的；纯粹邻近不会触发否认。

诚实的重构：与其问"我是哪一个部落"，不如问"我的主部落、邻近部落、游客部落各是什么"。那个三元组是比任何单一标签都更好的"你实际居住在哪"的描述。

本引擎拒绝假装的事：答案是耐久的。部落坐标在五年窗口里会移动；你现在拥有的主部落，若你不到三十岁，不太可能是你四十岁时拥有的主部落。` },
  { id: 'tribe-shame',
    en_t: 'Tribe Embarrassment', zh_t: '部落难为情',
    en_h: 'I am clearly in tribe X but I am embarrassed by it. What does that mean?',
    zh_h: '我明显在 X 部落，却因此难为情。这意味着什么？',
    en_a: `It usually means one of three things, and they have different implications.

(1) The tribe is in a public bad-taste cycle. Most tribes pass through six-month windows where their public face is dominated by their worst contributors, and being seen with the tribe in those windows is genuinely costly even if your private practice within it is fine. This is a temporary embarrassment and the right response is patience — the cycle turns.

(2) You have outgrown the tribe but haven't found the next one. The embarrassment in this case is not about the tribe; it is about the part of you the tribe is no longer flattering. People who have just outgrown a tribe usually stay in it for two to three years longer than they should, because leaving without a destination feels worse than staying. The signal that this is what's happening: the embarrassment is selective — you're embarrassed about specific aspects, not the whole.

(3) You are in a tribe whose public reputation is worse than its actual practice. Some tribes are net unfairly maligned in their median form (the public discourse is dominated by their worst representatives). If your friends inside the tribe are not the tribe's public face, this is the most likely explanation, and the right response is to defend the median — not the loudest — examples.

What this engine will not pretend: that "leave the tribe" is the obvious fix. Tribes, even embarrassing ones, do load-bearing identity work. Leaving without replacement leaves a hole that usually fills with something worse — most commonly a kind of free-floating contempt for everyone, including yourself.`,
    zh_a: `通常意味着三件事之一，它们各有不同含义。

(1) 部落正处于一段公众坏品味周期。多数部落都会经过半年窗口，其公共面貌由最糟的贡献者主导——在那些窗口里与部落同框确实有真实代价，即使你在其内部的私下实践没问题。这是暂时的难为情，恰当的回应是耐心——周期会转。

(2) 你已超出部落的尺寸，但还没找到下一个。此时的难为情不是关于部落本身，而是关于"你身上那个部落不再奉承的部分"。刚刚超出部落尺寸的人，通常会比应当停留的时间多停留两到三年，因为"无目的地离开"比"留下"感觉更糟。这一情况的信号是：难为情是选择性的——你为具体方面难为情，不是整体。

(3) 你处于一个其公众名声比其实际实践更差的部落。某些部落的中位数形态被不公平地污名化（公共讨论被其最糟的代表者主导）。如果你部落内的朋友并不是部落的公众面貌，这是最可能的解释，恰当的回应是为中位数——不是最响亮——的例证辩护。

本引擎不会假装的事："离开部落"是显而易见的解药。部落，即使令人难为情的部落，也在做承重的身份工作。无替代地离开会留下一个洞，通常会被某些更糟的东西填满——最常见的是对所有人（包括你自己）的、自由飘浮的轻蔑。` },
  { id: 'tribe-warfare',
    en_t: 'Tribe Warfare', zh_t: '部落战争',
    en_h: 'Two tribes I follow constantly fight each other. Which one is right?',
    zh_h: '我关注的两个部落不断互相攻击。哪一个是对的？',
    en_a: `Almost always the wrong question.

Tribes don't fight because one of them is right. They fight because their value functions are calibrated against different reference points and most disagreements between them aren't propositional — they're aesthetic, methodological, and tribal-membership signals. The "fight" is partly a market for in-group reputation, partly a real disagreement about priorities, and partly a coordination mechanism that helps each tribe define its boundary by reference to the other.

Three useful diagnostic moves. (1) Find the proposition both tribes would agree to if it were stripped of tone. Most tribal fights have a 60–80% factual overlap that the format hides. The actual disagreement is usually 10–20% of the surface volume. (2) Identify what each tribe is using the fight for. One tribe usually needs the other to define itself; the dependence is rarely symmetric. The tribe that needs the fight more is the one that loses by ending it. (3) Notice which side you're tempted to take. If your reflex is one-sided, the reflex is more about your tribal location than about the merits.

What this engine will not produce: a verdict on which tribe is right. The verdict would be a rhetorical move on this site's part — picking a side in a tribal dispute is a tribal act, and we'd rather refuse than pretend to neutrality we don't have. The honest move is to read the disagreement as it is — partly substantive, mostly performative — and treat the substantive part on its own merits in any specific case.`,
    zh_a: `这几乎总是错问题。

部落彼此攻击不是因为一个对。它们攻击是因为各自的价值函数对照不同参照点而被校准；它们之间的多数分歧并非命题性的——而是美学的、方法论的、与部落成员资格相关的信号。"战争"部分是内群体名望市场，部分是关于优先级的真实分歧，部分是帮助每个部落以"对方"为参照来定义自己边界的协调机制。

三个有用的诊断手势。(1) 找出"两个部落如果剥去语气都会同意的命题"。多数部落战争有 60–80% 的事实重叠被形式遮蔽；真实分歧通常只占表面音量的 10–20%。(2) 识别每个部落用这场战争做什么。一个部落通常需要另一个来定义自己；这种依赖很少对称。更需要这场战争的部落，是结束战争时输得更多的那个。(3) 注意你倾向于站哪一边。若你的反射是一边倒的，这反射多半与你的部落位置有关，而非与是非有关。

本引擎不会产出的：哪个部落是对的判决。下判决在本站这边会是一次修辞动作——在部落争议中选边，本身就是部落行为，我们宁可拒绝，也不假装一种我们没有的中立。诚实的动作是按其本来面目读这场分歧——部分实质、多数表演——并在任何具体案例中按其自身价值对待实质部分。` },
  { id: 'leaving-tribe',
    en_t: 'Leaving a Tribe', zh_t: '离开一个部落',
    en_h: 'I am leaving my tribe and feel ungrounded. Now what?',
    zh_h: '我正离开我的部落，感到失去依靠。然后呢？',
    en_a: `Tribe-leaving without replacement is one of the harder transitions in adult internet life, and most adults do it badly. Three things you should know.

First, the ungrounded feeling is real and not a sign you are wrong to leave. Tribes do load-bearing identity work — they tell you which podcasts to like, which complaints are legitimate, which aesthetic moves count as taste. When you leave, that scaffolding goes, and the body experiences the absence as a kind of vertigo. The vertigo is not a verdict on the leaving; it is a feature of the architecture you removed.

Second, the most common mistake is to fill the vertigo with contempt. Newly tribe-less people often spend their first year being loudly anti-everything-they-just-left and quietly anti-everything-else. This is not a signal of growth; it is a signal that the load-bearing function has been replaced by a free-floating critique that is cheaper to produce than belonging. Watch for this in yourself; it is rarely flattering in retrospect.

Third, the path that works for most people is plural-tribe membership at low intensity, not solo flight. Pick three or four tribes you can be a tourist in without committing to, and let the diversification do what a single replacement primary would have done badly. The internet rewards plural-shallow more than mono-deep at this point in its evolution; the cost of the latter is increasingly higher than it used to be.

What this engine will not pretend: that the vertigo passes quickly. It usually takes 18 months. If it lasts longer than two years, the issue is no longer tribe-shaped — it's identity-shaped, and that's a different site.`,
    zh_a: `无替代地离开部落，是成年互联网生活里较难的过渡之一，多数成年人做得很糟。三件事你应当知道。

第一，那种"失去依靠"的感觉是真实的，并非"你错离了"的信号。部落在做承重的身份工作——它告诉你该喜欢哪些播客、哪些抱怨是合法的、哪些美学手势算得上品味。当你离开，那套脚手架随之消失，身体把它的缺席体验为一种眩晕。眩晕不是对离开的判决，是你拆掉那个建筑的特征。

第二，最常见的错误是用轻蔑填补眩晕。新近无部落的人，经常在第一年里大声反对自己刚刚离开的一切、并安静地反对其他一切。这不是成长的信号，是承重功能被一种"比归属更便宜"的、自由飘浮的批评所替代的信号。在自己身上留意它；事后回看时它很少奉承。

第三，对多数人有效的路径是低强度的复数部落成员资格，不是单飞。挑三到四个你可以做游客而不承诺的部落，让分散去做一个"单一替代主部落"会做得糟的事。在互联网当前演化阶段，"复数浅入"比"单一深入"奖励更多；后者的代价比从前更高。

本引擎不会假装的事：眩晕快速过去。通常需要 18 个月。若超过两年，问题就不再是部落形状的——是身份形状的，而那是另一个网站。` },
  { id: 'create-tribe',
    en_t: 'Starting a Tribe', zh_t: '建立一个部落',
    en_h: 'Can I start my own internet tribe?',
    zh_h: '我能开启自己的互联网部落吗？',
    en_a: `Almost certainly not, and the question is more interesting than it sounds.

What looks like "starting a tribe" is almost always a recombination of two or three existing tribes — pulling aesthetic from one, ideology from another, ecosystem from a third — and giving the recombination a name. The name is often the only new thing. This is not a criticism; this is how culture works. New tribes that are genuinely new — distinct aesthetic + distinct ideology + distinct ecosystem — appear roughly once every 3–5 years and are mostly the result of a platform shift, not a marketing effort.

If you want to try anyway, three things to know. (1) Naming is the cheapest part and the part everyone over-invests in. (2) Aesthetic is the second-cheapest; one designer can produce a recognizable one in a week. (3) The expensive part is the ecosystem — the platform structure, the in-jokes, the ritual practices, the recurring antagonists, the shared archive. None of those can be willed; they accrete from a few hundred people doing similar things over many months without coordinating.

The real path most "tribe founders" walk: they identify an under-served combination of existing tribal vectors, build a small node around it, and over five to ten years that node either accretes into a tribe by accident or decays. Almost no one builds a tribe on purpose. The ones who appear to have done so are usually retroactive narrators of a process that was largely emergent.

What this engine will not pretend: that founding a tribe is a respectable goal. It is sometimes a respectable side-effect.`,
    zh_a: `几乎肯定不能，而这个问题比听起来有意思。

看起来像"建立一个部落"的事，几乎总是对两三个既有部落的重组——从一个抓美学，从另一个抓意识形态，从第三个抓生态——并给这次重组起个名字。名字往往是唯一新的东西。这不是批评，是文化运行的方式。真正全新——独特美学 + 独特意识形态 + 独特生态——的部落大约每 3–5 年出现一次，多半是平台位移的结果，不是营销努力的结果。

若你仍想尝试，三件需知道的事。(1) 起名是最便宜的部分，也是所有人过度投资的部分。(2) 美学是次便宜的；一名设计师一周内能造出可辨识的一种。(3) 昂贵的部分是生态——平台结构、内部段子、仪式实践、反复出现的对手、共享的档案。这些都无法靠意志，它们由几百人在数月内做相似的事、且不协调而堆积出来。

多数"部落创始人"走的真实路径：他们识别既有部落向量的某个被漏服务的组合，围绕它建一个小节点；五到十年后那个节点要么意外堆积成一个部落，要么衰减。几乎无人故意建出一个部落。那些看似做到了的人，通常是对一个本质涌现的过程进行的、事后型叙事者。

本引擎不会假装的事：建立一个部落是值得尊敬的目标。它有时是值得尊敬的副作用。` },
];

function renderProbes() {
  $('#prompt-grid').innerHTML = probes.map(p => `
    <button class="prompt-btn" data-id="${p.id}">
      <span class="pt-tag">probe</span>
      <strong><span lang="en">${p.en_t}</span><span lang="zh">${p.zh_t}</span></strong>
      <div style="margin-top:6px; color: var(--muted); font-size: 12px;"><span lang="en">${p.en_h}</span><span lang="zh">${p.zh_h}</span></div>
    </button>`).join('');
  $$('.prompt-btn').forEach(b => b.addEventListener('click', () => {
    const p = probes.find(x => x.id === b.dataset.id);
    const lang = html.getAttribute('data-lang');
    $('#mirror-out').textContent = lang === 'en' ? p.en_a : p.zh_a;
  }));
}
renderProbes();

function heuristicRead(text) {
  const lang = html.getAttribute('data-lang');
  const t = text.toLowerCase();
  const found = [];
  if (/cottage|pinterest|linen|baking|田园|烘焙/.test(t)) found.push('cottagecore');
  if (/tiktok|egirl|eboy|anime|染|reels/.test(t)) found.push('e-girl/e-boy');
  if (/dirtbag|class|union|chapo|阶级|工人/.test(t)) found.push('dirtbag-left');
  if (/lesswrong|bayes|prior|expected value|先验|贝叶斯/.test(t)) found.push('rationalist');
  if (/postrat|vibe is data|vibes are|氛围/.test(t)) found.push('post-rationalist');
  if (/finance|crypto|trade|btc|eth|金融|加密/.test(t)) found.push('finance/crypto');
  if (/gym|fasting|protein|健身|断食/.test(t)) found.push('fitness');
  if (/are\.na|moma|gallery|画廊|艺术/.test(t)) found.push('art-twitter');
  if (/sneaker|jordan|stockx|球鞋/.test(t)) found.push('sneakerhead');
  if (/tradcath|latin mass|catholic|传统|天主/.test(t)) found.push('tradcath');
  if (/academia|tweed|library|学院|图书馆/.test(t)) found.push('lit-academia');
  if (/doomer|ai risk|alignment|climate|末日|风险/.test(t)) found.push('doomer');

  if (lang === 'en') {
    return `Heuristic read · vocabulary detected from tribes: ${found.length ? found.join(' · ') : 'none flagged'}.

Three things to consider:

(1) ${found.length === 0 ? `No tribal vocabulary surfaced. Either you're describing your relationship to the internet at a level above tribe (a fair register, but the locator above is the right tool) or your tribe is sufficiently quiet that its language doesn't leak.` : found.length <= 2 ? `${found.length} tribe(s) named. The locator above with six questions will give you a primary + adjacent assignment with a confidence value, which is more useful than free-text reading.` : `Multiple tribes named (${found.length}). This is the median state — being adjacent to many tribes without belonging to one is the actual experience of most adults online. Don't read the multiplicity as a problem.`}

(2) ${/(belong|fit|where|属于|归属|哪个)/.test(t) ? `You're asking a belonging question. The probe "Belonging to Multiple Tribes" above is the cleaner answer.` : `Your question doesn't read as a primary belonging question — try the other probes for tribe-warfare, tribe-shame, leaving-a-tribe, or starting one.`}

(3) The probes above are cleaner than this fallback. Pick the closest one for a fully written response.`;
  } else {
    return `启发式读取 · 检测到的部落词汇：${found.length ? found.join(' · ') : '无标记'}。

三点可考虑的：

(1) ${found.length === 0 ? `未浮现部落词汇。要么你在描述自己与互联网的关系，但语域在部落之上（合理的语域，但定位器是恰当的工具）；要么你的部落足够安静，其语言不会泄漏。` : found.length <= 2 ? `命名了 ${found.length} 个部落。上方定位器的六题会给你一个"主 + 邻"归属与一个置信值，比自由文本读取更有用。` : `命名了多个部落（${found.length}）。这是中位数状态——邻近多个部落而不归属其一，正是多数成年人在线的真实体验。不要把多元性读作问题。`}

(2) ${/(belong|fit|where|属于|归属|哪个)/.test(t) ? `你在问归属问题。上方"属于多个部落"探针是更干净的答案。` : `你的问题读起来不是主要归属问题——试试其他探针：部落战争、部落难为情、离开部落、建立部落。`}

(3) 上方的探针比这个回退更干净。挑最贴近的一个，可得到完整成型的回答。`;
  }
}

$('#mirror-go').addEventListener('click', () => {
  const text = $('#mirror-input').value.trim();
  if (!text) return;
  $('#mirror-out').textContent = heuristicRead(text);
});
