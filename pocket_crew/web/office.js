// Read-only office screen. Every value from the server is written as text, never as markup.
import { ofisKur } from './pixel/motor.js';
import { makePlan, PHONE } from './plan.js';

const STEPS = [['choosing', 'Choose'], ['drafting', 'Draft'], ['reviewing', 'Review']];
const OUTCOME = { approved: 'Approved', fixed: 'Fixed by the lead', rejected: 'The lead rejected the draft', nothing: 'Nothing worth doing',
  failed: 'The run failed', interrupted: 'The run was interrupted', 'delivery uncertain': 'Delivery uncertain, check Telegram' };
const SCENES = { drafting: 'Specialist drafting', choosing: 'Lead choosing', reviewing: 'Lead reviewing',
  answering: 'Lead answering you', consulting: 'Lead asking a colleague', waiting: 'Waiting for a reply',
  failed: 'Run failed', empty: 'No work yet', stale: 'Old news' };
// The bot refreshes the file about once a minute. During a run it is silent for the length of one model call.
const STALE = 12 * 60e3;

const $ = id => document.getElementById(id);
const el = (tag, text, name) => {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (name) e.className = name;
  return e;
};
const fail = text => { $('status').textContent = text; throw new Error(text); };

const reply = await fetch('api/teams', { cache: 'no-store' });
if (!reply.ok) fail('teams.toml cannot be read. Fix it, then reload this page.');
const TEAMS = await reply.json();
const { PLAN, ROOMS, SIZE } = makePlan(TEAMS.map(t => t.id));

// Sample data is only for checking the design: open the page with ?demo.
let scene = new URLSearchParams(location.search).has('demo') ? 'drafting' : null;
let version = null, latest = null, open = null, noFile = false;

const cards = {}, bubbles = {}, names = {}, signs = {};
for (const t of TEAMS) {
  t.who = t.person || t.lead;
  const color = ROOMS[t.id].accent, card = cards[t.id] = el('section', '', 'card');
  card.style.setProperty('--color', color);
  const steps = el('ol', '', 'steps'), last = el('div', '', 'last'), text = el('p'), button = el('button', 'Open work');
  steps.append(...STEPS.map(s => el('li', s[1])));
  text.append(el('span'), el('small'));
  button.type = 'button';
  button.setAttribute('aria-label', `Open the work of ${t.name}`);
  button.onclick = () => { open = t.id; drawFile(); $('file').showModal(); };
  last.append(text, button);
  const heading = el('h2', t.name);
  if (t.person) heading.append(el('small', `${t.person}, ${t.lead}`));
  card.append(heading, steps, last);
  $('cards').append(card);
  signs[t.id] = el('span', t.name, 'sign');
  signs[t.id].style.setProperty('--color', color);
  $('labels').append(signs[t.id]);
  for (const role of ['lead', 'specialist']) {
    const id = ROOMS[t.id][role];
    $('labels').append(names[id] = el('span', role === 'lead' ? t.who : t.specialist, 'name'), bubbles[id] = el('span', '', 'bubble'));
  }
}

// The floor plan is chosen once, so turning the phone loads the other one.
matchMedia('(max-width: 600px)').onchange = () => location.reload();
const assets = await (await fetch('pixel/assets.json')).json();
let office = null;
office = await ofisKur($('office'), PLAN, assets, {
  azHareket: matchMedia('(prefers-reduced-motion: reduce)').matches,
  enYuksek: () => PHONE ? Infinity : Math.max(320, innerHeight - 100),
  herKare: label,
});
// Labels follow the characters: name at the feet (on the desk while seated), speech bubble above the head.
function label() {
  if (!office) return;
  const tile = office.kare(), width = SIZE[0] * tile;
  const put = (e, x, y) => {
    const half = e.offsetWidth / 2;
    e.style.transform = `translate(${Math.round(Math.min(Math.max(x, half + 2), width - half - 2) - half)}px,${Math.round(Math.max(0, y - e.offsetHeight))}px)`;
  };
  for (const t of TEAMS) {
    const room = ROOMS[t.id];
    put(signs[t.id], (room.x + 2.5) * tile, (room.y - 1) * tile);
    const other = office.yer(room.specialist);
    for (const id of [room.lead, room.specialist]) {
      const { x, bas: head, ayak: feet } = office.yer(id), height = names[id].offsetHeight;
      // Side by side, the lead's name goes one line lower so both stay readable.
      const beside = id === room.lead && Math.abs(feet - other.ayak) < height
        && Math.abs(x - other.x) < (names[id].offsetWidth + names[room.specialist].offsetWidth) / 2;
      put(names[id], x, feet + height * (beside ? 2 : 1));
      if (bubbles[id].textContent) put(bubbles[id], x, head - 6);
    }
  }
}

let before = null;
/** What each character does for a team's step: -1 rests, 0 lead chooses, 1 specialist drafts, 2 lead reviews.
 * `speech` is what a lead in a conversation is doing. */
function act(team, step, bubble, speech, writes) {
  const room = ROOMS[team];
  office.calis(room.lead, step === 0 || step === 2 ? 'Read' : writes ? 'Write' : null);
  office.calis(room.specialist, step === 1 ? 'Write' : null);
  bubbles[room.lead].textContent = ['Choosing an idea', '', 'Reviewing'][step] ?? (speech || bubble);
  bubbles[room.specialist].textContent = step === 1 ? 'Writing the draft' : '';
  // Only a step that was seen to change is acted out: the brief goes to the specialist, the draft to the lead.
  if ([0, 'speech'].includes(before?.[team]) && step === 1) office.ugra(room.lead, ...room.toSpecialist, 4);
  if (before?.[team] === 1 && step === 2) office.ugra(room.specialist, ...room.toLead, 4);
}

const ago = ms => ms < 90e3 ? 'just now' : ms < 5400e3 ? `${Math.round(ms / 60e3)} min ago` : `${Math.round(ms / 3600e3)} hours ago`;
const date = day => new Date(day + 'T12:00').toLocaleDateString('en-US', { day: 'numeric', month: 'long' });
const hidden = Object.fromEntries(TEAMS.map(t => [t.id, t.private]));
const title = run => run.title || (hidden[run.team] ? 'Private brief' : 'Untitled');
const about = run => [date(run.day), OUTCOME[run.outcome] ?? run.outcome, run.reply && `Your reply: ${run.reply}`].filter(Boolean).join(' · ');

function draw(data) {
  const age = data ? Date.now() - Date.parse(data.updated) : NaN;
  const active = data?.active ?? null;
  const known = age < STALE && age > -2 * 60e3;
  const runs = data?.runs ?? [];
  // "Leo, used" answers that team's newest delivered draft, so one draft per team can wait.
  const waiting = TEAMS.filter(t => {
    const newest = runs.find(r => r.team === t.id && ['approved', 'fixed'].includes(r.outcome));
    return newest && !newest.reply;
  });
  const who = known ? TEAMS.find(t => t.id === active?.team) : null;
  const asker = who && TEAMS.find(t => t.id === active.asker);
  const talks = who && ['answering', 'consulting'].includes(active.step);
  $('stage').classList.toggle('unknown', !known);
  office.durdur(!known);
  const now = {};
  for (const t of TEAMS) {
    const card = cards[t.id], run = runs.find(r => r.team === t.id);
    const step = known && active?.team === t.id ? STEPS.findIndex(s => s[0] === active.step) : -1;
    const writes = talks && who === t;
    const speech = writes ? asker ? `Advising ${asker.who}` : 'Writing to you' : asker === t ? `Asking ${who.who}` : '';
    card.classList.toggle('live', step >= 0 || !!speech);
    card.querySelectorAll('.steps li').forEach((li, n) => {
      li.className = n < step ? 'done' : n === step ? 'now' : '';
      if (n === step) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
    const waits = waiting.includes(t);
    now[t.id] = speech ? 'speech' : step;
    act(t.id, step, !known ? '' : waits ? 'Waiting for your reply' : run?.outcome === 'failed' ? 'Run not finished' : '', speech, writes);
    const [top, small] = [card.querySelector('.last span'), card.querySelector('.last small')];
    top.textContent = !run ? (data ? 'No work yet' : 'No information') : 'Last: ' + title(run);
    small.textContent = !run ? '' : waits ? `Reply in Telegram: ${t.person || t.id}, used (or edited, rejected)` : about(run);
    small.className = waits ? 'waiting' : '';
    card.querySelector('button').hidden = !run;
  }
  before = known ? now : null;
  $('status').textContent = !data ? noFile ? 'The bot has not written its status yet. Start it with: python3 -m pocket_crew run' : 'The status cannot be read. The bot may still be running.'
    : !known ? `Status unknown. Last news: ${ago(age)}.`
    : asker ? `${asker.who} is asking ${who.who}.`
    : talks ? `${who.who} is writing to you.`
    : who ? `${who.name} is working.`
    : waiting.length ? `Waiting for your reply: ${waiting.map(t => t.name).join(', ')}.` : 'The crew is idle. Start a run from Telegram.';
}

function drawFile() {
  const t = TEAMS.find(x => x.id === open);
  if (!t) return;
  $('file-name').textContent = `Work of ${t.name}`;
  $('runs').replaceChildren(...(latest?.runs ?? []).filter(r => r.team === t.id).map(run => {
    const a = el('article');
    a.append(el('h3', title(run)), el('p', about(run)));
    if (t.private) a.append(el('p', 'This team is marked private, so its text is not shown here. Read it in Telegram.'));
    else if (run.draft) {
      const copy = el('button', 'Copy draft');
      copy.type = 'button';
      copy.onclick = async () => {
        try { await navigator.clipboard.writeText(run.draft); copy.textContent = 'Copied'; }
        catch {
          // The phone address has no clipboard permission, so select the draft and copy it the old way.
          getSelection().selectAllChildren(copy.previousElementSibling);
          copy.textContent = document.execCommand('copy') ? 'Copied' : 'Could not copy, select the text by hand';
        }
      };
      a.append(el('div', run.draft, 'draft'), copy);
    }
    return a;
  }));
}
$('close').onclick = () => $('file').close();
$('file').onclick = e => { if (e.target === $('file')) $('file').close(); };
$('file').onclose = () => { open = null; };

for (const [id, name] of Object.entries(SCENES)) {
  const b = el('button', name);
  b.type = 'button';
  b.onclick = () => { scene = id; refresh(); };
  b.dataset.id = id;
  $('scenes').append(b);
}

async function refresh() {
  const wanted = scene;
  let data = null;
  try {
    const answer = await fetch('api/status' + (wanted ? '?scene=' + wanted : ''), { cache: 'no-store' });
    noFile = answer.status === 404;
    const fresh = answer.headers.get('X-Version');
    if (version && fresh && fresh !== version) return location.reload();
    version = fresh ?? version;
    if (answer.ok) data = await answer.json();
  } catch { noFile = false; /* shown as unreadable */ }
  if (wanted !== scene) return;
  latest = data;
  $('demo').hidden = !scene;
  document.querySelectorAll('#scenes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === scene));
  draw(data);
}
await refresh();
setInterval(refresh, 2000);
