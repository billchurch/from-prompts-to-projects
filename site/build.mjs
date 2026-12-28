// Run with Bun after editing the course outline, a written lesson or videos.json.
import {join} from 'node:path';
import assert from 'node:assert/strict';
import videos from './videos.json';

const root=join(import.meta.dir,'..');
const repo='https://github.com/billchurch/from-prompts-to-projects';
const series='From Prompts to Projects';
const read=path=>Bun.file(join(root,path)).text();
const esc=Bun.escapeHTML;
const chapters=new Map([
  ['01','From a paste to a project'],['05','Keep a working version'],
  ['09','Give Codex a plan'],['14','Build the monitor'],
  ['18','Review and recover'],['22','Take it to your own project']
]);
const outline=await read('README.md');
const lessons=[...outline.matchAll(/^\| \[(\d\d) · (.+?)\]\(lessons\/\1\.md\) \| (.+) \|$/gm)].map(([,id,title,summary])=>({id,title,summary}));
assert.equal(lessons.length,23);
// Optional side pages: one README row plus detours/<slug>.md. They are never part of the lesson sequence.
const detours=[...outline.matchAll(/^\| \[(.+?)\]\(detours\/([\w-]+)\.md\) \| \[(\d\d)\]\(lessons\/\3\.md\) \| (\d+) minutes \| (.+) \|$/gm)]
  .map(([,title,slug,after,minutes,summary])=>({title,slug,after,minutes,summary}));
assert.equal(detours.length,[...outline.matchAll(/\]\(detours\//g)].length,'Malformed detour row in README.md');
for (const {slug,after} of detours) assert(lessons.some(l=>l.id===after),`Invalid lesson for detour ${slug}`);
// Lesson and detour Markdown link to each other and to the README as .md files.
const toHtml=html=>html.replaceAll('href="../README.md','href="../index.html')
  .replace(/href="((?:\.\.\/(?:lessons|detours)\/)?[\w-]+)\.md(?=[#"])/g,'href="$1.html');
const render=md=>toHtml(Bun.markdown.html(md.slice(md.indexOf('\n')),{tables:true,headings:{ids:true}}));
assert.equal(new Set(Object.values(videos)).size,Object.keys(videos).length);
for (const [id,video] of Object.entries(videos)) {
  assert(lessons.some(l=>l.id===id) && /^[\w-]{11}$/.test(video),`Invalid video for ${id}`);
}
const watch = id => videos[id] ? `<a class="watch" href="https://youtu.be/${videos[id]}" aria-label="Watch Lesson ${id} on YouTube">Watch on YouTube <span aria-hidden="true">↗</span></a>` : '';
const lab=(id,base='')=>`<a class="lab" href="${base}exercises/${id}/index.html" aria-label="Practice Lesson ${id}">Practice lab</a>`;
const zip=`<a href="${repo}/archive/refs/heads/main.zip">Download ZIP</a>`;
function page(title,body,base='') {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<link rel="stylesheet" href="${base}site/course.css">
</head>
<body>
<header><nav><a class="brand" href="${base}index.html"><span aria-hidden="true">&gt;_</span> ${series}</a><a href="${base}index.html#lessons">Lessons</a><a href="${repo}">GitHub</a></nav></header>
<main>${body}</main>
<footer><span>${series} · Bill Church</span>${zip}<a href="${repo}">Course repository</a></footer>
</body></html>\n`;
}
const intro=`<section class="intro"><div><p class="eyebrow">A hands-on course for Mac</p>
<h1>From Prompts<br>to Projects</h1>
<p>You changed one button. Now the thermometer is stuck. Which line broke it?</p>
<p>Learn Git, GitHub and Codex as you build an ESP32 dashboard. Start in a browser. No board required.</p>
<div class="actions"><a class="primary" href="lessons/01.html">Start Lesson 01 →</a><a href="https://www.youtube.com/playlist?list=PLBnxy4_ZLR94">Watch the YouTube playlist <span aria-hidden="true">↗</span></a></div></div>
<figure><figcaption><span>app.js</span>git diff</figcaption>
<pre><del>- button.textContent = "Go";</del>\n<ins>+ button.textContent = "Read";</ins>\n  refresh();\n<del>- setInterval(refresh, 5000);</del></pre>
<div class="sensor"><div><small>Desk sensor</small><strong>72 °F</strong></div><div><small>Last reading</small><b>6 hours ago</b></div></div></figure></section>`;
const overview=`<section id="start-in-a-browser"><h2>Start in a browser</h2><p>Browse <a href="#lessons">all 23 lessons</a>. Read or watch a lesson, then try the lab. The labs work without an account.</p><p>Working offline? ${zip}, extract the whole folder, then open <code>index.html</code>. Keep the files together. Videos need an internet connection.</p></section>`;
let catalog='<section id="lessons"><h2>Course outline</h2>';
for (const [i,{id,title,summary}] of lessons.entries()) {
  assert.equal(id,String(i+1).padStart(2,'0'));
  const md=await read(`lessons/${id}.md`);
  assert(md.startsWith(`# ${id} · ${title}\n`),id);
  if (chapters.has(id)) catalog+=`<h3>${chapters.get(id)}</h3>`;
  const goal=Bun.markdown.html(summary).trim();
  catalog+=`<article class="lesson"><span class="number">${id}</span><div><h4><a href="lessons/${id}.html">${esc(title)}</a></h4>${goal}</div><div class="links">${watch(id)}${lab(id)}</div></article>\n`;
  for (const d of detours.filter(d=>d.after===id)) {
    assert(md.includes(`](../detours/${d.slug}.md)`),`Lesson ${id} must link to detour ${d.slug}`);
    catalog+=`<aside class="lesson side"><span class="number" aria-hidden="true">↳</span><div><p class="eyebrow">Optional detour · about ${d.minutes} minutes</p><h4><a href="detours/${d.slug}.html">${esc(d.title)}</a></h4>${Bun.markdown.html(d.summary).trim()}</div></aside>\n`;
  }
  const body=render(md).replaceAll('<blockquote>\n<p><strong>Optional detour','<blockquote class="detour">\n<p><strong>Optional detour');
  const adjacent=(lesson,label)=>lesson ? `<a href="${lesson.id}.html">${label} ${lesson.id} · ${esc(lesson.title)}</a>` : '<a href="../index.html#lessons">All lessons</a>';
  const content=`<article class="reading"><p class="eyebrow">Lesson ${id} / ${lessons.length}</p><h1>${esc(title)}</h1>
<div class="actions">${watch(id)}${lab(id,'../')}</div>${body}
<nav class="paging">${adjacent(lessons[i-1],'←')}${adjacent(lessons[i+1],'Next:')}</nav></article>`;
  await Bun.write(join(root,`lessons/${id}.html`),page(`${id} · ${title} | ${series}`,content,'../'));
}
for (const {title,slug,after,minutes} of detours) {
  const md=await read(`detours/${slug}.md`);
  assert(md.startsWith(`# ${title}\n`),slug);
  assert(md.includes(`about ${minutes} minutes`),`${slug}: time differs from README.md`);
  for (const back of [`](../lessons/${after}.md`,`](../exercises/${after}/index.html)`]) assert(md.includes(back),`${slug}: missing way back ${back}`);
  let body=render(md);
  // Diagrams are SVG files so GitHub can show them; inline them here with the Markdown alt text as their label.
  for (const [tag,src,alt] of body.matchAll(/<p><img src="(img\/[\w-]+\.svg)" alt="([^"]*)"\s*\/?><\/p>/g)) {
    const svg=(await read(`detours/${src}`)).replace(/ width="\d+" height="\d+">/,` role="img" aria-label="${alt}">`);
    body=body.replace(tag,()=>`<figure class="diagram">${svg}</figure>`);
  }
  assert(!body.includes('<img '),`${slug}: diagram not inlined`);
  const content=`<article class="reading"><h1>${esc(title)}</h1>${body}</article>`;
  await Bun.write(join(root,`detours/${slug}.html`),page(`${title} | ${series}`,content,'../'));
}
await Bun.write(join(root,'index.html'),page(series,intro+overview+catalog+'</section>'));
console.log(`Built ${lessons.length} lessons, ${detours.length} detours and ${Object.keys(videos).length} video links.`);
