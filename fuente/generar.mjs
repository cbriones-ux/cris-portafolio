import {readFileSync, writeFileSync, mkdirSync, existsSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {destacados} from './obras.mjs';

const source = dirname(fileURLToPath(import.meta.url));
const dist = join(source, '..','Portafolio_Cristian_v10_ComoyComo_NUEVO');
const load = file => readFileSync(join(source,file),'utf8').trim();
const muestras = JSON.parse(load('muestras.json'));
const medidas = JSON.parse(load('medidas.json'));
const firma = load('firma.svg');
const redes = load('redes.html');
const instagram = 'https://www.instagram.com/juan.lemmons/';
const sections = {
  'trabajos':'Todos', 'stands-btl':'Stands BTL', 'ilustraciones':'Ilustraciones',
  'key-visuals':'Key visuals', 'material-pop':'Material POP'
};
const menu = {'':'Inicio', ...sections, 'sobre-mi':'Sobre mí','contacto':'Contacto'};
const all = [...destacados,...muestras];
const pad = n => String(n).padStart(2,'0');
const esc = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const path = slug => slug ? '/' + slug + '/' : '/';
const section = p => Object.keys(sections).find(key => sections[key]===p.cat);
const asset = f => {
  if (!existsSync(join(dist,'assets',f))) throw Error('Falta '+f);
  return '/assets/'+f;
};
const chevron = '<svg aria-hidden="true" viewBox="0 0 40 21"><path d="M1 20 20 2l19 18" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
const aboutText = 'Del primer boceto a una idea que se puede vivir.';
const tagline = 'Diseño · Ilustración · Experiencias de marca';
const intro = 'Ideas que pasan del papel al espacio: ilustraciones, key visuals, stands BTL y material POP. Un portafolio para descubrir cada proyecto a tu ritmo.';
const introBlock = `<div class="bio"><h1>Cristian Briones, <strong>diseño gráfico e ilustración.</strong></h1> <p>${intro}</p> <p>${tagline}</p></div>`;
const note = 'Alaguapato 2025 presenta el proyecto y su registro en vivo. Las piezas identificadas como muestras conceptuales son provisionales y las iremos reemplazando por nuevos trabajos.';

function page(slug,title,description,body,{current=slug,project=false,extra=''}={}) {
  const nav = Object.entries(menu).map(([key,label])=>`<a href="${path(key)}"${key===current?' aria-current="page"':''}>${key==='trabajos'?'Trabajos':label}</a>`).join('\n      ');
  const html = `<!doctype html>
<html lang="es-CL">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(title)} — ${slug?'Cristian Briones':'Diseño e ilustración'}</title>
  <meta name="description" content="${esc(description)}">
  ${!slug?'<link rel="preload" as="image" href="/assets/juan-lemmons-signature.png">':''}
  <link rel="stylesheet" href="/estilos.css">
  <script src="/sitio.js" defer></script>
  ${extra}
</head>
<body id="inicio" class="${project?'proyecto':slug?'interior':'inicio'}">
  <a class="skip" href="#contenido">Ir al contenido</a>
  <header class="bar">
    <button id="menu" aria-label="Abrir menú" aria-expanded="false" aria-haspopup="dialog" aria-controls="panel"><span></span><span></span><span></span></button>
  </header>
  <dialog id="panel" aria-label="Menú principal">
    <button class="close" aria-label="Cerrar menú" autofocus></button>
    <nav class="sections" aria-label="Secciones">
      ${nav}
    </nav>
    ${redes}
  </dialog>
  <main id="contenido">
    ${body}
  </main>
  <footer>
    <a class="up" href="#inicio" aria-label="Volver arriba">${chevron}</a>
    ${redes}
    <a href="/">© 2026 Cristian Briones</a>
    <span>Diseño gráfico · Ilustración · Experiencias</span>
  </footer>
  ${project?`<dialog id="visor" aria-label="Imagen ampliada">
    <button class="close" aria-label="Cerrar imagen" autofocus></button>
    <div class="zoom"><img alt=""></div>
    <p aria-live="polite"></p>
  </dialog>`:''}
</body>
</html>
`;
  mkdirSync(join(dist,slug),{recursive:true});
  writeFileSync(join(dist,slug,'index.html'),html);
}

function card(project, feature=false, file=project.cover, anchor='') {
  const {slug,title,cat,alt,color,motion,parts} = project;
  const attrs = feature ? 'class="feature '+slug+'"' : 'class="tile '+slug+'"';
  const label = anchor? title+' · '+anchor : title;
  const url = path(slug)+(anchor?'#'+file.split('/').pop().split('.')[0]:'');
  const media = feature && motion
    ? `<video muted playsinline loop preload="none" poster="${asset(file)}" data-preview="${asset(motion)}" aria-label="${alt}"></video>`
    : `<img src="${asset(file)}" alt="${esc(anchor||alt||title)}" ${feature&&['fartman','yipao'].includes(slug)?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
  return `<a ${attrs} href="${url}" aria-label="${esc(label)}"${color?` style="background-color:${color}"`:''}>
      ${media}
      <span class="overlay"><strong>${title}</strong><span>– ${cat} –</span>${parts?'<small>Muestra conceptual</small>':''}</span>
    </a>`;
}

const [fartman,yipao,como,agua] = destacados;
const [night,personajes,kv,flora,orbita] = muestras;
const mosaic = [
  card(night),card(fartman,false,'protagonista.webp','Protagonista y entintado'),
  card(personajes),card(yipao,false,'portavasos.webp','Portavasos Yipao'),
  card(kv),card(agua),card(como,false,'boceto.webp','Boceto'),card(flora),
  card(yipao,false,'exhibidor.webp','Exhibidor de mesa'),card(orbita),
  card(fartman,false,'accion.webp','Personaje secundario y acción'),card(como,false,'bolsa.webp','Packaging')
];
const slides = [
  ['ciudad.webp',aboutText,'Sobre mí','/sobre-mi/'],
  ['cafe.webp','¿Creamos algo juntos?','Contacto','/contacto/'],
  ['etiqueta.webp','@juan.lemmons','Seguir en Instagram',instagram]
];
page('', 'Cristian Briones', intro, `<section class="intro">
      <a href="/" class="signature" aria-label="Juan Lemmons, inicio">${firma}</a>
      ${introBlock}
    </section>
    <section class="features" id="ilustraciones" aria-label="Proyectos destacados">
      ${destacados.map(p=>card(p,true)).join('\n      ')}
    </section>
    <section class="mosaic" id="trabajos" aria-label="Explora los proyectos">
      ${mosaic.join('\n      ')}
    </section>
    <section class="slides" aria-label="Sobre mí y contacto" aria-roledescription="carrusel">
      <div class="frames" aria-live="polite">
      ${slides.map(([file,t,text,url],i)=>`<a class="frame" href="${url}"${i?' hidden':''}>
        <img src="${asset(file)}" alt="" loading="lazy">
        <span><strong>${t}</strong>${text}</span></a>`).join('\n      ')}
      </div>
      <button aria-label="Anterior" data-step="-1">${chevron}</button>
      <button aria-label="Siguiente" data-step="1">${chevron}</button>
      <div class="pips">${slides.map((sl,i)=>`<button aria-label="Mostrar ${sl[2]}" aria-pressed="${!i}"></button>`).join('')}</div>
    </section>`);

for (const [slug,cat] of Object.entries(sections)) {
  const selected=all.filter(p=>slug==='trabajos'||p.cat===cat);
  const heading=slug==='trabajos'?'Explora los proyectos':cat;
  page(slug,heading,tagline,`<div class="collection">
      <h1>${heading}</h1><p>${pad(selected.length)} ${selected.length===1?'proyecto':'proyectos'}</p>
      <a class="down" href="#galeria" aria-label="Ver proyectos">${chevron}</a>
    </div>
    <section class="mosaic category" id="galeria" aria-label="${heading}">
      ${selected.map(p=>card(p)).join('\n      ')}
    </section>
    <nav class="filters" aria-label="Filtrar proyectos">
      ${Object.entries(sections).map(([key,text])=>`<a href="${path(key)}"${key===slug?' aria-current="page"':''}>${text}</a>`).join('')}
    </nav>
    ${slug==='trabajos'?`<p class="note">${note}</p>`:''}`);
}

function gallery(p) {
  let index = 0;
  const rows=p.rows||[[{file:p.cover,title:p.title}]];
  return rows.map(row=>{
    if(!Array.isArray(row)) return `<div class="chapter"><h2>${row.title}</h2><p>${row.note}</p></div>`;
    return `<div class="spread">
      ${row.map(m=>{
        const [w,h]=medidas[m.file]||[800,600];
        const id=m.file.split('/').pop().split('.')[0];
        const alt=esc(m.alt||m.note||m.title);
        const src=asset(m.file);
        const attrs=`width="${w}" height="${h}"`;
        const caption=m.file==='yipao.webp'?'':pad(++index)+' · ';
        return `<figure id="${id}" style="--proportion:${(w/h).toFixed(5)}">
          ${m.poster?`<video controls playsinline preload="none" ${attrs} poster="${asset(m.poster)}" src="${src}" aria-label="${alt}"></video>`:
          `<a href="${src}" class="enlarge" aria-label="Ampliar ${esc(m.title)}"><img src="${src}" alt="${alt}" ${attrs} ${index>2?'loading="lazy"':''} decoding="async"></a>`}
          <figcaption><strong>${caption}${m.title}</strong>${m.note?`<span>${m.note}</span>`:''}</figcaption>
        </figure>`;
      }).join('\n      ')}
    </div>`;
  }).join('\n    ');
}
for(const p of all) {
  const cut=p.parts?`<section class="breakdown">${p.parts.map((item,i)=>{
      const [heading,para]=item.split('|');return `<div><h2>${pad(i+1)} / ${heading}</h2><p>${para}</p></div>`;
    }).join('')}</section><p class="note">Proyecto ficticio de muestra para revisar la estructura. No corresponde a un encargo realizado.</p>`:'';
  const meta=p.client?`<h2>Cliente</h2><p>${esc(p.client)}</p>`:p.parts?'<h2>Muestra conceptual</h2>':p.area?`<h2>${p.area}</h2>`:'';
  page(p.slug,p.title,p.desc,`<article class="work ${p.slug}">
      <div class="lead">
        <div><h1>${p.title}</h1><a href="${path(section(p))}">${p.sub}</a></div>
        <div class="facts">${meta}<p class="description">${p.desc}</p></div>
      </div>
      <div class="gallery">
        ${gallery(p)}
      </div>
      ${cut}
    </article>`,{project:true,current:section(p)});
}

page('sobre-mi','Sobre mí',intro,`<section class="profile">
    <h1>Sobre mí</h1>
    <div class="signature">${firma}</div>
    <div><h2>${aboutText}</h2>
      <p>Cristian Briones, diseño gráfico e ilustración. ${intro}</p>
      <p>Un espacio para contar tu enfoque, tu proceso y lo que hace particular tu trabajo. Este texto es provisional y lo ajustaremos con tu presentación.</p>
      <a class="link" href="/contacto/">¿Creamos algo juntos?</a>
    </div>
  </section>`);
page('contacto','Contacto','¿Creamos algo juntos?',`<section class="profile">
    <h1>Contacto</h1>
    <img src="/assets/cafe.webp" alt="Aplicación de ComoyComo en vasos de café">
    <div>
      <h2>¿Creamos algo juntos?</h2>
      <p>Este espacio tendrá tu correo y tus redes profesionales. Los datos de contacto se incorporarán en la siguiente versión.</p>
      <p>En Instagram <a class="link" href="${instagram}" target="_blank" rel="noopener noreferrer">@juan.lemmons</a></p>
      <a class="link" href="${instagram}" target="_blank" rel="noopener noreferrer">Seguir en Instagram</a>
    </div>
  </section>
  <section id="instagram" aria-label="En Instagram"><div class="elfsight-app-16c21190-7024-4531-ad8a-59103a47074a" data-elfsight-app-lazy></div></section>`,{extra:'<script async src="https://elfsightcdn.com/platform.js"></script>'});

