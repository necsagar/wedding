// Turns the static export in /out into a folder that works from any address, including a sub-path,
// by making asset links relative. Run with: npm run preview:bundle
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = new URL("../out/", import.meta.url).pathname;
const dest = new URL("../preview/", import.meta.url).pathname;

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });
// Some hosts reserve names that start with an underscore, so the assets folder is renamed.
cpSync(join(out, "_next"), join(dest, "assets"), { recursive: true });

// The preview is one file. Every page of the site becomes a "view" inside it, and a few lines of plain
// script show one view at a time. Links between pages become links between views.
const read = (name) => readFileSync(join(out, name), "utf8");
const mainOf = (page) => page.match(/<main\b[\s\S]*<\/main>/)[0];
const titleOf = (page) => page.match(/<title>([^<]*)<\/title>/)[1];

// Ids must stay unique once the pages share a document, so each added view gets its own prefix.
const scoped = (main, prefix) =>
  main
    .replace(/\b(id|for|aria-labelledby|aria-controls)="([^"]+)"/g, (_, attr, value) => `${attr}="${prefix}${value}"`)
    .replace(/href="#([^"]+)"/g, (_, value) => `href="#${prefix}${value}"`)
    // A view that is not on screen should not load its pictures until it is opened.
    .replace(/<img\b(?![^>]*\bloading=)/g, '<img loading="lazy"');

let html = read("index.html");
const slugs = readdirSync(join(out, "packages"))
  .filter((name) => name.endsWith(".html"))
  .map((name) => name.slice(0, -5))
  .sort();

const view = (id, prefix, page, hidden = true) =>
  `<div class="view" id="${id}" data-prefix="${prefix}" data-title="${titleOf(page)}"${hidden ? " hidden" : ""}>${prefix ? scoped(mainOf(page), prefix) : mainOf(page)}</div>`;

const views = [
  view("view-home", "", html, false),
  view("all-packages", "p-", read("packages.html")),
  ...slugs.map((slug, i) => view(`pkg-${slug}`, `k${i + 1}-`, read(`packages/${slug}.html`))),
];
html = html.replace(/<main\b[\s\S]*<\/main>/, () => views.join(""));

html = html
  .replace(/href="\/packages\/([^"#]+)"/g, 'href="#pkg-$1"')
  .replace(/href="\/packages#([^"]+)"/g, 'href="#p-$1"')
  .replaceAll('href="/packages"', 'href="#all-packages"')
  .replace(/href="\/#([^"]+)"/g, 'href="#$1"')
  .replaceAll('href="/"', 'href="#top"');

html = html.replaceAll('"/_next/', '"./assets/').replaceAll('\\"/_next/', '\\"./assets/').replaceAll('href="/icon', 'href="./icon');
for (const name of readdirSync(out)) {
  if (name.startsWith("icon")) cpSync(join(out, name), join(dest, name));
}
// Photographs sit beside the page, so their links become relative too. The credits file stays in the repository.
cpSync(join(out, "photos"), join(dest, "photos"), { recursive: true, filter: (path) => !path.endsWith(".md") });
html = html.replaceAll('"/photos/', '"./photos/').replaceAll('\\"/photos/', '\\"./photos/');
const note = `<meta name="claude:search" content="Preview of a website for a Nepal destination wedding company: a home page, a packages page with ${slugs.length} fixed-price wedding packages in five kinds of place, and a page for each package with its day-by-day itinerary, what is included, practical notes, questions and an enquiry form. Full-screen photographs of Nepal with large serif type in dark blue, cream and marigold."/>`;
html = html.replace("</title>", "</title>" + note);

// The preview runs without the app's scripts, so it behaves the same wherever it is hosted.
// A few lines of plain script stand in for the interactive parts.
html = html
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
  .replace(/<link[^>]+as="script"[^>]*>/g, "");
const behaviour = `<script>(function(){
var header=document.querySelector('.header'),button=document.querySelector('.menu-button'),drawer=document.getElementById('mobile-menu'),burger=document.querySelector('.burger'),open=false;
var views=[].slice.call(document.querySelectorAll('.view')),active=views[0];
var calm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function sync(){header.classList.toggle('is-solid',window.scrollY>24||open);drawer.hidden=!open;drawer.classList.toggle('is-open',open);burger.classList.toggle('is-open',open);button.setAttribute('aria-expanded',String(open));document.body.style.overflow=open?'hidden':'';}
function show(v){if(v===active)return false;active.hidden=true;v.hidden=false;active=v;document.title=v.getAttribute('data-title');return true;}
function find(id){return document.getElementById(active.getAttribute('data-prefix')+id)||document.getElementById(id);}
function go(id,remember){var t=find(id);if(!t)return false;var v=t.closest('.view'),changed=v?show(v):false;
if(changed&&remember){try{location.hash=v===views[0]?'top':v.id;}catch(e){}}
if(t===v||id==='top'){window.scrollTo(0,0);}else{t.scrollIntoView({behavior:changed||calm?'auto':'smooth'});}
sync();return true;}
window.addEventListener('scroll',sync,{passive:true});
button.addEventListener('click',function(){open=!open;sync();});
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute('href').slice(1);if(!find(id))return;e.preventDefault();open=false;go(id,true);});
window.addEventListener('hashchange',function(){var id=location.hash.slice(1)||'top',t=document.getElementById(id);if(!t)return;var v=t.closest('.view');if(v&&show(v)){window.scrollTo(0,0);sync();}});
var places={};[].forEach.call(document.querySelectorAll('.cat-nav a'),function(a){places[a.querySelector('.cat-nav-name').textContent]=a.getAttribute('href').slice(1);});
document.querySelector('.search').addEventListener('submit',function(e){e.preventDefault();go(places[e.target.elements.where.value]||'all-packages',true);});
[].forEach.call(document.querySelectorAll('.enquiry'),function(form){form.addEventListener('submit',function(e){e.preventDefault();form.querySelector('.enquiry-note').textContent='Thank you. This preview does not send enquiries yet, so nothing has left your device.';});});
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('is-in');io.unobserve(en.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:0.08});document.documentElement.classList.add('reveal-ready');document.querySelectorAll('[data-reveal]').forEach(function(el){io.observe(el);});}
if(location.hash.length>1)go(location.hash.slice(1),false);
sync();
})();</script>`;
html = html.replace("</body>", () => behaviour + "</body>");
writeFileSync(join(dest, "index.html"), html);
for (const file of walk(join(dest, "assets"))) {
  if (file.endsWith(".js")) rmSync(file);
}


console.log("Preview written to", dest, "with", walk(dest).length, "files");
