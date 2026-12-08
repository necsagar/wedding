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

let html = readFileSync(join(out, "index.html"), "utf8");
html = html.replaceAll('"/_next/', '"./assets/').replaceAll('\\"/_next/', '\\"./assets/').replaceAll('href="/icon', 'href="./icon');
for (const name of readdirSync(out)) {
  if (name.startsWith("icon")) cpSync(join(out, name), join(dest, name));
}
// Photographs sit beside the page, so their links become relative too. The credits file stays in the repository.
cpSync(join(out, "photos"), join(dest, "photos"), { recursive: true, filter: (path) => !path.endsWith(".md") });
html = html.replaceAll('"/photos/', '"./photos/').replaceAll('\\"/photos/', '\\"./photos/');
const note =
  '<meta name="claude:search" content="Preview of a home page for a Nepal destination wedding company. It presents four kinds of wedding places, three packages with prices, how booking works, a comparison table, questions and an enquiry form. Full-screen photographs of Nepal with large serif type in dark blue, cream and marigold."/>';
html = html.replace("</title>", "</title>" + note);

// The preview runs without the app's scripts, so it behaves the same wherever it is hosted.
// A few lines of plain script stand in for the interactive parts.
html = html
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
  .replace(/<link[^>]+as="script"[^>]*>/g, "");
const behaviour = `<script>(function(){
var header=document.querySelector('.header'),button=document.querySelector('.menu-button'),drawer=document.getElementById('mobile-menu'),burger=document.querySelector('.burger'),open=false;
function sync(){header.classList.toggle('is-solid',window.scrollY>24||open);drawer.hidden=!open;drawer.classList.toggle('is-open',open);burger.classList.toggle('is-open',open);button.setAttribute('aria-expanded',String(open));document.body.style.overflow=open?'hidden':'';}
window.addEventListener('scroll',sync,{passive:true});
button.addEventListener('click',function(){open=!open;sync();});
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;var t=document.getElementById(a.getAttribute('href').slice(1));if(!t)return;e.preventDefault();open=false;sync();t.scrollIntoView({behavior:'smooth'});});
document.querySelector('.search').addEventListener('submit',function(e){e.preventDefault();document.getElementById('packages').scrollIntoView({behavior:'smooth'});});
document.querySelector('.enquiry').addEventListener('submit',function(e){e.preventDefault();document.querySelector('.enquiry-note').textContent='Thank you. This preview does not send enquiries yet, so nothing has left your device.';});
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('is-in');io.unobserve(en.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:0.08});document.documentElement.classList.add('reveal-ready');document.querySelectorAll('[data-reveal]').forEach(function(el){io.observe(el);});}
sync();
})();</script>`;
html = html.replace("</body>", behaviour + "</body>");
writeFileSync(join(dest, "index.html"), html);
for (const file of walk(join(dest, "assets"))) {
  if (file.endsWith(".js")) rmSync(file);
}


console.log("Preview written to", dest, "with", walk(dest).length, "files");
