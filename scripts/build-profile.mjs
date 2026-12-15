// Builds the profile posters in assets/. Edit the content below, then run:
//   node scripts/build-profile.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
// Logo paths from Simple Icons (CC0).
const logos = JSON.parse(readFileSync(new URL('scripts/icons.json', root), 'utf8'));

// ---------- content ----------
const tagline = 'Senior full stack .NET engineer';
const domains = 'Insurance · Banking · eCommerce';
const experience = [
  ['shield', 'State Farm', 'Senior Software Engineer', 'Jun 2025 – now', 'Policy monolith to .NET 10 microservices on AWS EKS'],
  ['bank', 'Regions Bank', 'Software Engineer', '2023 – 2025', 'Banking apps and AI-driven loan recommendations'],
  ['bus', 'HCL Technologies', 'Software Engineer', '2018 – 2021', 'High-volume bus booking with live seat updates'],
];
const projects = [
  ['cricket-map', 'IPL match replays with a win-chance model', 'Rust', '#dea584'],
  ['redis-java', 'A Redis server with replication', 'Java', '#e0913a'],
  ['memory-agent', 'Chat agent with long-term memory', 'Python', '#4b8bbe'],
  ['pulse_dashboard', 'Animated fitness dashboard in Flutter', 'Dart', '#00b4ab'],
  ['eShop', 'A reference .NET application implementing an eCommerce site', 'C#', '#3fa535'],
];
const impact = [
  ['+35%', 'Transaction performance', 'State Farm'],
  ['−45%', 'API response times', 'Regions Bank'],
  ['−40%', 'Release lead time', 'Regions Bank'],
  ['85%+', 'Test coverage', 'State Farm'],
];
const education = [
  ['MS, Information Systems', 'Pace University · 2023'],
  ['BTech, Computer Science', 'JNTU Hyderabad · 2019'],
];
const focus = ['Microservices', 'Event-driven systems', 'Cloud and CI/CD', 'GenAI and RAG', 'Mobile development'];
const toolbox = [
  ['Languages', [['csharp', 'C#', '#3fa535'], ['typescript', 'TypeScript', '#3178c6'], ['openjdk', 'Java', '#e0913a'], ['python', 'Python', '#4b8bbe'], ['rust', 'Rust', '#d0794f'], ['dart', 'Dart', '#00a8a0']]],
  ['Web and mobile', [['dotnet', '.NET', '#7c5cf0'], ['angular', 'Angular', '#e5264a'], ['react', 'React', '#22b8d8'], ['blazor', 'Blazor', '#7c5cf0'], ['flutter', 'Flutter', '#2a9df4'], ['capacitor', 'Capacitor', '#119eff']]],
  ['Cloud and delivery', [['microsoftazure', 'Azure', '#1a8be0'], ['amazonaws', 'AWS', '#f29100'], ['docker', 'Docker', '#2496ed'], ['kubernetes', 'Kubernetes', '#4a7bea'], ['githubactions', 'GitHub Actions', '#2088ff'], ['azuredevops', 'Azure DevOps', '#1a8be0']]],
  ['Data and messaging', [['microsoftsqlserver', 'SQL Server', '#d9443f'], ['postgresql', 'PostgreSQL', '#4a7fb5'], ['mongodb', 'MongoDB', '#47a248'], ['redis', 'Redis', '#dc382d'], ['apachekafka', 'Kafka', null], ['rabbitmq', 'RabbitMQ', '#ff6600']]],
];

// ---------- drawing ----------
const themes = {
  dark: { bg: '#0d1117', panel: '#1a1a2e', text: '#f0eefc', muted: '#aeb0c8', accent: '#a99aff', good: '#59dca8', line: '#2c2d42' },
  light: { bg: '#ffffff', panel: '#f1effc', text: '#1c1a33', muted: '#5c5b75', accent: '#5b41d6', good: '#0b7a50', line: '#dcd9ee' },
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const text = (x, y, cls, s, anchor) => `<text x="${x}" y="${y}" class="${cls}"${anchor ? ` text-anchor="${anchor}"` : ''}>${esc(s)}</text>`;
const rule = (x1, y, x2, c) => `<path d="M${x1} ${y}H${x2}" stroke="${c.line}" stroke-width="2"/>`;
const glyphs = {
  shield: 'M12 3l7.5 3v5.5c0 4.5-3 8-7.5 9.5-4.5-1.5-7.5-5-7.5-9.5V6zM9 12l2 2 4-4',
  bank: 'M3 9.5L12 4l9 5.5zM5.5 10v7M10 10v7M14 10v7M18.5 10v7M3 20h18',
  bus: 'M5 5h14v12H5zM5 11h14M8 17v2.5M16 17v2.5M8 14h.01M16 14h.01',
};
const glyph = (n, x, y, c) => `<path transform="translate(${x} ${y}) scale(1.25)" d="${glyphs[n]}" fill="none" stroke="${c.accent}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`;
const logo = (n, cx, y, size, fill) => `<path transform="translate(${cx - size / 2} ${y}) scale(${size / 24})" d="${logos[n]}" fill="${fill}"/>`;

// A suspension bridge at moonrise, drawn in a 760 x 270 box.
function bridge(c) {
  const deck = 186, top = 62, towers = [250, 590], sag = 166;
  const [a, b] = towers;
  const main = (x) => { const t = (x - (a + b) / 2) / ((b - a) / 2); return sag - (sag - top) * t * t; };
  const side = (x) => {
    const t = x < a ? (a - x) / 250 : (x - b) / 250;
    return top + (deck - top) * (1 - (1 - t) ** 1.6);
  };
  const cableY = (x) => (x < a || x > b ? side(x) : main(x));
  let cable = '', hangers = '', stays = '', water = '';
  for (let x = 0; x <= 760; x += 5) cable += `${x ? 'L' : 'M'}${x} ${Math.min(deck, cableY(x)).toFixed(1)}`;
  for (let x = 10; x < 760; x += 10) {
    const y = cableY(x);
    if (y < deck - 3) hangers += `M${x} ${y.toFixed(1)}V${deck}`;
  }
  for (const t of towers) for (let i = 1; i <= 7; i++) stays += `M${t} ${top + 6}L${t - i * 17} ${deck}M${t} ${top + 6}L${t + i * 17} ${deck}`;
  for (let r = 0; r < 8; r++) {
    const y = 206 + r * 8;
    for (let x = (r * 37) % 60 - 60; x < 760; x += 96 + (r % 3) * 22) water += `M${x} ${y}q12 -4 24 0t24 0`;
  }
  const tower = (x) => `<path fill-rule="evenodd" fill="${c.text}" d="M${x - 17} ${top - 6}h34v6h-3V212h-28V${top}h-3zM${x - 10} ${deck - 8}V102q0 -9 4.5 -14 4.5 5 4.5 14v${deck - 110}zM${x + 1} ${deck - 8}V102q0 -9 4.5 -14 4.5 5 4.5 14v${deck - 110}z"/>`;
  let glints = '';
  for (let i = 0; i < 7; i++) { const w = 92 - i * 11; glints += `M${420 - w / 2 + (i % 2 ? 7 : -5)} ${204 + i * 9}h${w}`; }
  return `<circle cx="420" cy="104" r="62" fill="${c.accent}"/>
<path d="${water}" fill="none" stroke="${c.accent}" stroke-width="1.5" opacity=".45"/>
<path d="${glints}" stroke="${c.accent}" stroke-width="3" stroke-linecap="round"/>
<path d="${hangers}" stroke="${c.text}" stroke-width="1" opacity=".5"/>
<path d="${stays}" stroke="${c.text}" stroke-width="1" opacity=".35"/>
<path d="${cable}" fill="none" stroke="${c.text}" stroke-width="3"/>
<path d="M0 ${deck}H760M0 ${deck + 7}H760" stroke="${c.text}" stroke-width="2.5"/>
${towers.map(tower).join('')}`;
}

function shell(w, h, c, nameSize, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="title description" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<title id="title">Abhinav Reddy on GitHub</title>
<desc id="description">${tagline} with 7 years of experience. Experience, measured impact, projects, education and toolbox.</desc>
<defs>
<linearGradient id="fade"><stop offset=".1" stop-color="#fff" stop-opacity="0"/><stop offset=".36" stop-color="#fff"/></linearGradient>
<mask id="sky"><rect width="760" height="270" fill="url(#fade)"/></mask>
<style>
text{fill:${c.text};font:400 21px 'Helvetica Neue',Arial,sans-serif}
.name{font-size:${nameSize}px;font-weight:700;letter-spacing:-2px}
.surname{font-family:Georgia,'Liberation Serif',serif;font-style:italic;font-weight:400;letter-spacing:-1px}
.intro{font-size:28px;letter-spacing:-.6px}
.heading{font-size:32px;font-weight:700;letter-spacing:-1px}
.sub{font-size:26px;font-weight:700;letter-spacing:-.6px}
.big{font-size:60px;font-weight:700;letter-spacing:-2px;fill:${c.accent}}
.mid{font-size:34px;font-weight:700;letter-spacing:-1px}
.label{font-size:23px;font-weight:600;letter-spacing:-.3px}
.small{font-size:19px}
.muted{fill:${c.muted}}
.good{fill:${c.good}}
</style>
</defs>
<rect width="100%" height="100%" fill="${c.bg}"/>
${body}
</svg>
`;
}

const nameText = (x, y, c) => `<text x="${x}" y="${y}" class="name">Abhinav <tspan class="surname">Reddy</tspan><tspan fill="${c.accent}">.</tspan></text>`;

function experienceRows(x1, x2, y, c, narrow) {
  let o = text(x1, y, 'heading', 'Experience') + text(x2, y, 'small muted', '7 years', 'end') + rule(x1, y + 22, x2, c);
  y += 22;
  for (const [icon, company, role, dates, line] of experience) {
    o += glyph(icon, x1 - 3, y + 20, c) + text(x1 + 44, y + 42, 'label', company) + text(x2, y + 42, 'small muted', dates, 'end');
    o += text(x1 + 44, y + 72, 'small muted', role) + text(x1 + 44, y + 102, narrow ? 'small' : '', line);
    y += 126;
    o += rule(x1, y, x2, c);
  }
  return [o, y];
}

function projectRows(x1, x2, y, c) {
  let o = text(x1, y, 'heading', 'Projects') + text(x2, y, 'small muted', 'Language', 'end') + rule(x1, y + 22, x2, c);
  y += 22;
  projects.forEach(([name, line, lang, dot], i) => {
    // Long descriptions take two lines on the phone layout.
    const cut = x2 - x1 < 600 && line.length > 50 ? line.lastIndexOf(' ', 45) : -1;
    if (cut < 0) o += text(x1, y + 43, 'label', name) + text(x1, y + 71, 'small muted', line);
    else o += text(x1, y + 33, 'label', name) + text(x1, y + 59, 'small muted', line.slice(0, cut)) + text(x1, y + 82, 'small muted', line.slice(cut + 1));
    o += `<circle cx="${x2 - 84}" cy="${y + 50}" r="7" fill="${dot}"/>` + text(x2 - 68, y + 57, 'small', lang);
    y += 101;
    if (i < projects.length - 1) o += rule(x1, y, x2, c);
  });
  return [o, y];
}

// Wide panels put the numbers in two columns. Returns the markup and the panel's bottom edge.
function impactPanel(x, y, w, c, minBottom = 0) {
  const wide = w > 400;
  const l = x + 29, r = x + w - 29;
  let o = text(l, y + 48, 'sub', 'Measured impact');
  let yy = y + 48;
  impact.forEach(([n, label, where], i) => {
    const lead = i < 2, second = wide && i % 2, cx = second ? x + w / 2 : l;
    if (second) yy -= 59;
    else yy += lead ? 72 : 54;
    o += text(lead ? cx - 3 : cx, yy, lead ? 'big' : 'mid', n) + text(cx, yy + 32, '', label) + text(cx, yy + 59, 'small muted', where);
    yy += 59;
  });
  yy += 32; o += rule(l, yy, r, c); yy += 44;
  o += text(l, yy, 'sub', 'Focus');
  for (const f of focus) { yy += 36; o += `<circle cx="${l + 5}" cy="${yy - 7}" r="4.5" fill="${c.accent}"/>` + text(l + 24, yy, '', f); }
  yy += 32; o += rule(l, yy, r, c); yy += 44;
  o += text(l, yy, 'sub', 'Education');
  for (const [d, s] of education) { yy += 37; o += text(l, yy, '', d); yy += 27; o += text(l, yy, 'small muted', s); }
  const bottom = Math.max(yy + 32, minBottom);
  return [`<rect x="${x}" y="${y}" width="${w}" height="${bottom - y}" rx="22" fill="${c.panel}"/>` + o, bottom];
}

function toolGroup([title, items], x, w, y, c) {
  let o = text(x, y, 'label muted', title);
  items.forEach(([id, name, fill], i) => {
    const cx = x + (w / 3) * ((i % 3) + 0.5), yy = y + 30 + Math.floor(i / 3) * 104;
    o += logo(id, cx, yy, 48, fill ?? c.text) + text(cx, yy + 76, '', name, 'middle');
  });
  return o;
}

function desktop(c) {
  let o = `<rect width="1120" height="270" fill="${c.panel}"/><g aria-hidden="true" transform="translate(490 0)"><g mask="url(#sky)">${bridge(c)}</g></g>`;
  o += nameText(44, 104, c) + text(46, 154, 'intro', tagline) + text(46, 196, 'muted', domains);
  const [e, y1] = experienceRows(44, 710, 336, c);
  const [p, y2] = projectRows(44, 710, y1 + 62, c);
  const [panel, bottom] = impactPanel(756, 303, 320, c, y2);
  o += e + p + panel;
  let y = bottom + 40;
  o += rule(44, y, 1076, c) + text(44, y + 60, 'heading', 'Toolbox');
  toolbox.forEach((group, i) => { o += toolGroup(group, i % 2 ? 586 : 44, 490, y + 108 + (i >> 1) * 268, c); });
  o += `<path d="M560 ${y + 90}V${y + 594}" stroke="${c.line}" stroke-width="2"/>`;
  return shell(1120, y + 624, c, 70, o);
}

function mobile(c) {
  let o = `<rect width="620" height="400" fill="${c.panel}"/><g aria-hidden="true" transform="translate(-110 130)">${bridge(c)}</g>`;
  o += nameText(32, 76, c) + text(34, 120, 'intro', tagline) + text(34, 156, 'muted', domains);
  const [e, y1] = experienceRows(32, 588, 462, c, true);
  const [panel, bottom] = impactPanel(32, y1 + 36, 556, c);
  o += e + panel;
  const [p, y2] = projectRows(32, 588, bottom + 66, c);
  o += p + rule(32, y2 + 10, 588, c) + text(32, y2 + 70, 'heading', 'Toolbox');
  toolbox.forEach((group, i) => { o += toolGroup(group, 32, 556, y2 + 116 + i * 268, c); });
  return shell(620, y2 + 1166, c, 66, o);
}

for (const [name, c] of Object.entries(themes)) {
  const suffix = name === 'dark' ? '-dark' : '';
  writeFileSync(new URL(`assets/profile${suffix}.svg`, root), desktop(c));
  writeFileSync(new URL(`assets/profile-mobile${suffix}.svg`, root), mobile(c));
}
