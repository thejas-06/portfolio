import assert from 'node:assert/strict';
import {readFile,access,readdir} from 'node:fs/promises';
import {projects,featuredProjects,profile} from '../src/projects.js';
const html=await readFile('dist/index.html','utf8');
assert.equal(projects.length,15,'All supplied projects must be included');
assert.equal(new Set(projects.map(p=>p.id)).size,15,'Project IDs must be unique');
for(const p of projects){
 assert.ok(html.includes(p.name.replaceAll('&','&amp;')),`${p.name} must appear in prerendered page`);
 assert.ok(html.includes(`href="${profile.github}/${p.repo}"`),`${p.name} needs a direct GitHub link`);
 assert.ok(p.problem&&p.solution&&p.evidence&&p.limitation&&p.decisions.length,'Case studies need evidence and scope');
}
for(const match of html.matchAll(/href="#([^"]+)"/g))assert.ok(html.includes(`id="${match[1]}"`),`Missing anchor ${match[1]}`);
assert.ok(html.includes(profile.linkedin),'Confirmed LinkedIn link must be present');
assert.ok(html.includes(`mailto:${profile.email}`),'Contact email must be linked');
assert.ok(!html.includes('href="#"'),'No placeholder links');
assert.ok(!html.includes('AI &amp; ML Engineer'),'No job title');
assert.equal((html.match(/<h1\b/g)||[]).length,1,'One main heading');
assert.ok(!html.includes('modulepreload'),'Heavy scene should remain a deferred import');
for(const file of ['favicon.svg','social.png','404.html','robots.txt','sitemap.xml'])await access(`dist/${file}`);
const assets=await readdir('dist/assets');
assert.ok(assets.some(f=>/^Scene-.*\.js$/.test(f)),'3D scene must be in a separate lazy loaded chunk');
console.log('Passed: 15 projects, complete case studies, navigation anchors, contact links, no job title, SEO assets, prerendered content, lazy 3D bundle.');

assert.ok(!/Knot|Orbit|Bloom/.test(html),'Removed shape options must stay removed');
assert.ok(!html.includes('featured-client'),'No oversized freelance feature');
assert.ok(html.includes('I’m Thejas AN.'),'Hero must use the full name');
assert.equal(projects[0].id,'lecture','Lead with the documented lecture application');
assert.equal(featuredProjects.length,4,'Show exactly four featured projects');
assert.equal((html.match(/class="project-card"/g)||[]).length,4,'Render four featured cards');
assert.deepEqual(featuredProjects.map(p=>p.id),projects.slice(0,4).map(p=>p.id),'Use the same leading order in both sections');
const readableHtml=html.replace(/<!--[\s\S]*?-->/g,'');
assert.ok(readableHtml.includes('15 selected projects') && readableHtml.includes('Explore all 15 projects.'),'Display the current project count');
console.log('Passed: direct links for all 15 repositories, full name, balanced project order, no shape picker.');
