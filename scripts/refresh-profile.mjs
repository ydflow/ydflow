import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseFragment } from 'parse5';

const root = new URL('../', import.meta.url);
const dayMs = 86400000;
const dateOf = time => new Date(time).toISOString().slice(0, 10);
const total = values => values.reduce((sum, n) => sum + n, 0);

export function readCalendar(html) {
  // 只读取未登录用户可见的日历，按日期关联每个格子的提示文字。
  const dates = new Map();
  const counts = new Map();
  function visit(node) {
    if (node.tagName === 'td' || node.tagName === 'tool-tip') {
      const attrs = Object.fromEntries(node.attrs.map(a => [a.name, a.value]));
      if (attrs['data-date']) dates.set(attrs['data-date'], attrs.id);
      if (node.tagName === 'tool-tip') {
        const match = /^(No|[\d,]+) contributions? on /.exec(node.childNodes[0]?.value?.trim());
        if (match) counts.set(attrs.for, match[1] === 'No' ? 0 : Number(match[1].replaceAll(',', '')));
      }
    }
    node.childNodes?.forEach(visit);
  }
  visit(parseFragment(html));
  const days = [...dates.keys()].sort().slice(-90).map(date => ({ date, count: counts.get(dates.get(date)) }));
  if (days.length !== 90 || days.some(({date, count}, i) => !Number.isInteger(count) ||
      Date.parse(date) !== Date.parse(days[0].date) + i * dayMs)) throw Error('Incomplete 90-day calendar');
  return days;
}

function pullRequests() {
  const pages = JSON.parse(execFileSync('gh', [
    'api', '-X', 'GET', 'search/issues', '-f', 'q=is:pr author:ydflow -user:ydflow is:public',
    '-f', 'per_page=100', '--paginate', '--slurp',
  ], {encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, timeout: 90000}));
  const items = pages.flatMap(p => p.items);
  if (!items.length || pages.some(p => p.incomplete_results || p.total_count !== items.length) ||
      new Set(items.map(pr => pr.id)).size !== items.length) throw Error('Incomplete PR search');
  return items;
}

export function summarize(items, days) {
  const merged = items.filter(pr => pr.pull_request.merged_at);
  const repos = new Set();
  const groups = { '腾讯': 0, '阿里': 0, '字节': 0, 'AI 开源社区': 0 };
  const weeks = Array(13).fill(0);
  for (const pr of merged) {
    const repo = new URL(pr.repository_url).pathname.slice('/repos/'.length);
    repos.add(repo);
    const owner = repo.split('/')[0].toLowerCase();
    const group = ({ tencent: '腾讯', tencentcloud: '腾讯', alibaba: '阿里', volcengine: '字节' })[owner];
    groups[group ?? 'AI 开源社区']++;
    const age = (Date.parse(days.at(-1).date) - Date.parse(pr.pull_request.merged_at.slice(0, 10))) / dayMs;
    if (age >= 0 && age < 90) weeks[12 - Math.floor(age / 7)]++;
  }
  return {merged: merged.length, repos: repos.size, open: items.filter(pr => pr.state === 'open').length, groups, weeks};
}

function activity(days, weeks) {
  const peak = Math.max(1, ...days.map(d => d.count));
  const bars = Math.max(1, ...weeks);
  const cells = days.map(({date, count}, i) => {
    const x = 25 + Math.floor((i+1)/7)*20;
    const y = 56 + ((i+1)%7)*20;
    const level = count === 0 ? 0 : Math.ceil(4 * Math.sqrt(count / peak));
    return `<rect x="${x}" y="${y}" width="16" height="16" rx="4" class="v${level}"><title>${date} · ${count}</title></rect>`;
  });
  // 沿日期列交替上下移动，保留每一天的原始色阶。
  const route = Array.from({length: 13}, (_, i) => (i ? 'H' + (33+i*20) : 'M33 84') + (i%2 ? 'V64' : 'V184')).join('');
  const chart = weeks.map((n, i) => {
    const height = Math.round(92 * n / bars);
    const x = 355+i*30;
    return `<rect x="${x}" y="${192-height}" width="18" height="${height}" rx="4" fill="url(#blue)"/><text x="${x+9}" y="${185-height}" text-anchor="middle">${n}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="238" viewBox="0 0 760 238" role="img" aria-labelledby="title">
  <title id="title">${days[0].date} – ${days.at(-1).date} · ${total(days.map(d=>d.count))} contributions · ${total(weeks)} merged PRs</title>
  <style>
    svg {--text:#24384c;--muted:#51697f;--rule:#d0d7de;--snake:#642db8}
    .v0{fill:#e6edf3}.v1{fill:#c0e5fa}.v2{fill:#75bfea}.v3{fill:#348cd3}.v4{fill:#1759a4}
    @media (prefers-color-scheme: dark) {
      svg {--text:#daebfa;--muted:#9eb3c8;--rule:#303e50;--snake:#dbbdff}
      .v0{fill:#1b2636}.v1{fill:#233f62}.v2{fill:#246ba4}.v3{fill:#53a3ed}.v4{fill:#9bddff}
    }
    text{font:14px "Segoe UI",Arial,sans-serif;fill:var(--muted)}
    .title{font-size:18px;font-weight:600;fill:var(--text)}
    @media(max-width:560px){text{font-size:19px}.title{font-size:23px}}
    @keyframes eat{to{stroke-dashoffset:-100}}
    .snake{fill:none;stroke-linecap:round;stroke:var(--snake);stroke-dasharray:.02 101;animation:eat 24s linear alternate infinite}
  </style>
  <defs>
    <linearGradient id="blue" x2="0" y2="1"><stop stop-color="#4cbeb5"/><stop offset="1" stop-color="#3c8cd7"/></linearGradient>
    <path id="walk" pathLength="100" d="${route}"/>
  </defs>
  <path stroke="var(--rule)" d="M316 20v198"/>
  <text class="title" x="25" y="32">Contributions</text>
  <text class="title" x="355" y="32">Upstream PRs merged</text>
  ${cells.join('\n  ')}
  <g stroke-width="11">
    ${Array.from({length:7}, (_,i) => `<use href="#walk" class="snake" style="animation-delay:-${((6-i)*.26).toFixed(2)}s" opacity="${(1-i*.13).toFixed(2)}"/>`).join('\n    ')}
  </g>
  <text x="25" y="218">${days[0].date.slice(5)}</text>
  <text x="281" y="218" text-anchor="end">${days.at(-1).date.slice(5)}</text>
  ${chart.join('\n  ')}
  <text x="355" y="218">${days[0].date.slice(5)}</text>
  <text x="733" y="218" text-anchor="end">${days.at(-1).date.slice(5)}</text>
</svg>\n`;
}

// 保留原有 Shields 徽章的色块、字距和 GitHub 标志，数值在本地更新。
function badge(label, labelWidth, n, color) {
  const valueWidth = 24 + String(n).length * 8.25;
  const width = labelWidth + valueWidth;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="28" viewBox="0 0 ${width} 28" role="img" aria-label="${label}: ${n}">
  <title>${label}: ${n}</title>
  <g shape-rendering="crispEdges">
    <rect width="${labelWidth}" height="28" fill="#25364a"/>
    <rect x="${labelWidth}" width="${valueWidth}" height="28" fill="#${color}"/>
  </g>
  <g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" font-size="10" text-rendering="geometricPrecision">
    <g transform="translate(9 7) scale(.583333)"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></g>
    <text x="${labelWidth / 2 + 8.5}" y="17.5" textLength="${labelWidth - 41}">${label}</text>
    <text x="${labelWidth + valueWidth / 2}" y="17.5" textLength="${valueWidth - 24}" font-weight="bold">${n}</text>
  </g>
</svg>\n`;
}

async function refresh() {
  const response = await fetch('https://github.com/users/ydflow/contributions', {
    headers: {'Accept-Language':'en'}, signal: AbortSignal.timeout(30000)
  });
  if (!response.ok) throw Error('GitHub calendar HTTP ' + response.status);
  const days = readCalendar(await response.text());
  const end = days.at(-1).date;
  if (Math.abs(Date.now()-Date.parse(end)) > 2*dayMs) throw Error('Stale contribution calendar');
  const stats = summarize(pullRequests(), days);
  const {merged, repos, open, weeks, groups} = stats;
  const search = state => 'https://github.com/search?q=is%3Apr+author%3Aydflow+is%3A'+state+'+-user%3Aydflow+is%3Apublic&amp;type=pullrequests';
  const breakdown = Object.entries(groups).map(([key, n]) => key+' **'+n+'**').join(' · ');
  const count = total(days.map(d => d.count));
  const active = days.filter(d => d.count).length;
  const rows = [
    `<a href="${search('merged')}"><img src="./assets/profile/merged.svg" alt="已合并 PR ${merged}"></a>`,
    `<a href="${search('merged')}"><img src="./assets/profile/repos.svg" alt="上游仓库 ${repos}"></a>`,
    `<a href="${search('open')}"><img src="./assets/profile/open.svg" alt="开放中 PR ${open}"></a>`, '',
    `${breakdown}　<sub>截至 ${end} · 公开上游仓库</sub>`, '',
    '<details>', '<summary><b>📈 查看 GitHub 活跃度</b></summary>', '',
    `近 90 天 · **${count.toLocaleString('en-US')}** 次贡献 · **${active}** 天活跃 · **${total(weeks)}** 个上游 PR 合并`, '',
    '<picture>',
    '  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/profile/activity-static.svg">',
    '  <img src="./assets/profile/activity.svg" width="100%" alt="近 90 天贡献日历与每周上游 PR 合并数">',
    '</picture>', '',
    `<sub>${days[0].date} 至 ${end} · 贡献数取自 [GitHub 公开日历](https://github.com/ydflow?tab=overview)。合并数按 UTC 分组，首列 6 天，其余每列 7 天。</sub>`, '',
    '</details>',
  ];
  const file = new URL('README.md', root);
  const readme = readFileSync(file, 'utf8');
  const start = '<!-- profile:stats -->', stop = '<!-- /profile:stats -->';
  if (readme.split(start).length !== 2 || readme.split(stop).length !== 2 ||
      readme.indexOf(start)>readme.indexOf(stop)) throw Error('Invalid profile markers');
  const output = {
    activity: activity(days, weeks),
    merged: badge('MERGED PRS', 119.5, merged, '2ea44f'),
    repos: badge('UPSTREAM REPOS', 150.5, repos, '397ac4'),
    open: badge('OPEN PRS', 102, open, '168b83'),
  };
  const loop = readFileSync(new URL('assets/profile/agent-loop.svg',root),'utf8');
  for (const [name, svg] of [['agent-loop', loop], ['activity', output.activity]]) {
    output[name+'-static'] = svg.replace('</style>', '  .snake,.pulse,.flow{display:none;animation:none}\n  </style>');
  }
  for (const [name, svg] of Object.entries(output)) writeFileSync(new URL('assets/profile/'+name+'.svg',root), svg);
  writeFileSync(file,readme.slice(0, readme.indexOf(start)+start.length)+'\n\n'+rows.join('\n')+'\n\n'+readme.slice(readme.indexOf(stop)));
  console.log({end, count, active, ...stats});
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await refresh();
