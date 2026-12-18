// Builds the downloadable résumés from the same data the site uses, so they never drift from the portfolio:
// public/curriculo.pdf (src/data/profile.ts) and public/resume-en.pdf (src/data/profile.en.ts). Run: npm run resume
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const load = (file) => import(pathToFileURL(join(root, 'src/data', file)).href);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const host = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const link = (u, label = host(u)) => `<a href="${esc(u)}">${esc(label)}</a>`;

const LABELS = {
  pt: {
    lang: 'pt-BR',
    file: 'curriculo.pdf',
    doc: 'Currículo',
    role: 'Engenheiro de Software · Back-end e Full Stack · Node.js · NestJS · TypeScript',
    summary:
      'Engenheiro de software com foco em back-end e full stack. Node.js, NestJS e TypeScript no dia a dia, além de Laravel e Python, ' +
      'com PostgreSQL, Redis, Docker, AWS e CI/CD. Trabalhei com pagamentos e tracking numa operação de doações de cerca de R$ 20 milhões por mês ' +
      'e desenvolvi o Atlas, plataforma interna de dados da V4 Company. Contribuidor e maintainer no open source do Jenkins, em Java.',
    h: ['Resumo', 'Competências', 'Experiência profissional', 'Open source — Jenkins', 'Projetos em destaque', 'Formação e certificações', 'Idiomas'],
    others: 'Outros projetos com prints e código:',
    credential: 'credencial',
    allCerts: 'Todos os certificados no LinkedIn',
    moving: (cur, next) => `${cur}, em transição para o ${next}`,
    studying: (s) => `, cursando na ${s.join(' e na ')}`,
    site: '/',
  },
  en: {
    lang: 'en',
    file: 'resume-en.pdf',
    doc: 'Résumé',
    role: 'Software Engineer · Back-end and Full Stack · Node.js · NestJS · TypeScript',
    summary:
      'Software engineer focused on back-end and full stack work. Node.js, NestJS and TypeScript day to day, plus Laravel and Python, ' +
      'with PostgreSQL, Redis, Docker, AWS and CI/CD. Worked on payments and tracking in a donation operation of about R$ 20 million per month ' +
      'and built Atlas, the internal data platform at V4 Company. Contributor and maintainer in Jenkins open source, in Java.',
    h: ['Summary', 'Skills', 'Experience', 'Open source — Jenkins', 'Selected projects', 'Education and certificates', 'Languages'],
    others: 'Other projects with screenshots and code:',
    credential: 'credential',
    allCerts: 'All certificates on LinkedIn',
    moving: (cur, next) => `${cur}, moving to ${next}`,
    studying: (s) => `, studying at ${s.join(' and ')}`,
    site: '/en/',
  },
};

function render(d, L) {
  const { person, experience, stack, academic, certificates, certificationsUrl, projects, jenkins, languages } = d;
  const featured = projects.filter((p) => p.featured);
  return `<!doctype html><html lang="${L.lang}"><head><meta charset="utf-8"><title>${esc(person.name)} — ${L.doc}</title>
<style>
  /* Same look as "Curriculo Igor de Souza Cardoso.pdf": Arial, uppercase headings with a rule, blue links. */
  @page { size: A4; margin: 14mm 15mm 12mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 9.2pt/1.38 Arial, 'Liberation Sans', Helvetica, sans-serif; color: #111; }
  a { color: #1f4e9c; text-decoration: none; }
  h1 { font-size: 21pt; line-height: 1.1; margin: 0; font-weight: 700; color: #111; }
  .role { font-size: 10.5pt; font-weight: 700; margin-top: 3px; }
  .contact { margin-top: 3px; font-size: 8.8pt; color: #444; }
  section { margin-top: 8px; }
  h2 { font-size: 10.5pt; margin: 0 0 5px; padding-bottom: 2px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; border-bottom: 1.4px solid #111; break-after: avoid; }
  p { margin: 0; }
  ul { margin: 2px 0 0; padding-left: 16px; }
  li { margin: 1px 0; }
  .skills p { margin: 1px 0; }
  .job { margin-top: 6px; }
  .job-head { break-after: avoid; font-weight: 700; }
  .job-head span { font-weight: 400; color: #555; }
  .muted { color: #333; }
  .lead { font-weight: 700; }
  .proj { margin-top: 6px; break-inside: avoid; }
  .stackline { font-size: 8.6pt; color: #5d636d; }
  .cert { margin-top: 5px; break-inside: avoid; }
</style></head><body>
<header>
  <h1>${esc(person.name)}</h1>
  <p class="role">${esc(L.role)}</p>
  <p class="contact">${esc(person.location)} · ${esc(person.email)}</p>
  <p class="contact">${[person.linkedin, person.github, person.site + L.site].map((u) => link(u)).join(' · ')}</p>
</header>

<section><h2>${L.h[0]}</h2><p>${esc(L.summary)}</p></section>

<section class="skills"><h2>${L.h[1]}</h2>
  ${stack.map((g) => `<p><b>${esc(g.title)}:</b> ${esc(g.items.join(', '))}</p>`).join('')}
</section>

<section><h2>${L.h[2]}</h2>
${experience
  .map(
    (e) => `<div class="job">
  <p class="job-head">${esc(e.role)} — ${esc(e.company)}<span> · ${esc(e.period)}</span></p>
  <p class="muted">${esc(e.summary)}</p>
  <ul>${e.groups
    .flatMap((g) => (g.title ? [`<li><span class="lead">${esc(g.title)}.</span> ${esc(g.items.join(' '))}</li>`] : g.items.map((i) => `<li>${esc(i)}</li>`)))
    .join('')}</ul>
</div>`,
  )
  .join('')}
</section>

<section><h2>${L.h[3]}</h2>
  <p>${esc(jenkins.subtitle)} ${esc(jenkins.line)} ${jenkins.plugins.map((p) => link(p.href, 'jenkinsci/' + host(p.href).split('/').pop())).join(' · ')}</p>
  <p class="stackline">${esc([...jenkins.javaTech, ...jenkins.tech.slice(0, 6)].join(', '))}</p>
</section>

<section><h2>${L.h[4]}</h2>
${featured
  .map(
    (p) => `<div class="proj"><p><span class="lead">${esc(p.name)}.</span> ${esc(p.summary)}</p>
  <p class="stackline">Stack: ${esc(p.tech.join(', '))} · ${link(p.links[0].href)}</p></div>`,
  )
  .join('')}
  <p class="stackline" style="margin-top:5px">${L.others} ${esc(projects.filter((p) => !p.featured).map((p) => p.name).join(', '))} — ${link(person.site + L.site + '#projetos', host(person.site))}</p>
</section>

<section><h2>${L.h[5]}</h2>
  ${academic.map((e) => `<p class="job-head">${esc(e.title)} — ${esc(e.org)}<span> · ${esc(e.date ?? '')}</span></p>`).join('')}
  ${certificates
    .map(
      (c) => `<div class="cert"><p class="job-head">${esc(c.title)} — ${esc(c.org)}${c.date ? `<span> · ${esc(c.date)}</span>` : ''}${c.href ? ` · ${link(c.href, L.credential)}` : ''}</p>
    ${c.learned ? `<ul>${c.learned.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}</div>`,
    )
    .join('')}
  <p style="margin-top:5px">${link(certificationsUrl, L.allCerts)}</p>
</section>

<section><h2>${L.h[6]}</h2>
  <p>${languages
    .map((l) => `<b>${esc(l.name)}:</b> ${esc(l.cefr ? L.moving(l.cefr, l.next) : l.level.toLowerCase())}${l.schools ? esc(L.studying(l.schools)) : ''}`)
    .join(' · ')}</p>
</section>
</body></html>`;
}

const browser = await chromium.launch();
for (const [lang, file] of [['pt', 'profile.ts'], ['en', 'profile.en.ts']]) {
  const L = LABELS[lang];
  const html = render(await load(file), L);
  const out = join(root, 'public', L.file);
  mkdirSync(dirname(out), { recursive: true });
  if (process.env.RESUME_HTML) writeFileSync(process.env.RESUME_HTML.replace(/(\.html)?$/, `.${lang}.html`), html);
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'load' });
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await page.close();
  console.log('wrote', out);
}
await browser.close();
