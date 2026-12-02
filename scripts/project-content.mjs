import {readFile,stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

export const root=fileURLToPath(new URL('../',import.meta.url));
export const categories=['Engineering','Art','Code','Fabrication','Interactive','Experiment'];
export const mediaDir=path.join(root,'content/media/projects');
export const publicMediaDir=path.join(root,'dist/media/projects');
export const mediaPrefix='/media/projects/';
const flags=['featured','draft','hidden'];
const keys=new Set(['slug','title','date','date_label','tags',...flags,'video_poster','thumbnail','source_order','source']);
const slugPattern=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const thumbPattern=/^thumbnail\.(?:jpe?g|png|webp|avif)$/;
const filePattern=/^(?:thumbnail\.(?:jpe?g|png|webp|avif)|photo-\d{2,}\.(?:jpe?g|png|webp|avif)|animation-\d{2,}\.gif|video-\d{2,}\.mp4|video-\d{2,}-poster\.(?:jpe?g|png|webp|avif))$/;
function validDate(value){
  if(!/^\d{4}(?:-\d{2}){0,2}$/.test(value))return false;
  const iso=value.length===4?value+'-01-01':value.length===7?value+'-01':value;
  const date=new Date(iso+'T00:00:00Z');
  return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===iso;
}

export function parseProjects(source){
  source=source.replace(/\r\n?/g,'\n').replace(/^\uFEFF/,'');
  // A block begins with --- followed by slug:. A bare rule in a body is not a block.
  // Ignore such markers inside fenced code examples.
  const lines=source.split('\n');
  const blocks=[];let current=null,fenced=false;
  for(let i=0;i<lines.length;i++){
    const line=lines[i];
    if(!fenced&&line==='---'&&/^slug\s*:/.test(lines[i+1]||'')){
      if(current)blocks.push(current.join('\n'));
      current=[];continue;
    }
    if(!current){
      if(line.trim())throw Error('projects.md must begin with --- followed by slug:');
      continue;
    }
    current.push(line);
    if(/^\s*```/.test(line))fenced=!fenced;
  }
  if(current)blocks.push(current.join('\n'));
  if(!blocks.length)throw Error('No project blocks found in projects.md');
  const seen=new Set();
  return blocks.map((block,i)=>{
    const end=block.indexOf('\n---\n');
    if(end<0)throw Error('Missing closing --- in project block '+(i+1));
    const meta=Object.create(null);
    for(const line of block.slice(0,end).split('\n')){
      const match=line.match(/^([a-z_]+):\s*(.*)$/);
      if(!match||!keys.has(match[1]))throw Error('Invalid project metadata line: '+line);
      if(Object.hasOwn(meta,match[1]))throw Error('Duplicate metadata key: '+match[1]);
      meta[match[1]]=match[2].trim();
    }
    const {slug,title}=meta;
    if(!slugPattern.test(slug||'')||slug==='index')throw Error('Invalid project slug: '+slug);
    if(seen.has(slug))throw Error('Duplicate project slug: '+slug);seen.add(slug);
    if(!title)throw Error('Missing title: '+slug);
    if(meta.date&&!validDate(meta.date))throw Error('Invalid date: '+slug);
    const tags=[...new Set((meta.tags||'').split(',').map(tag=>tag.trim()).filter(Boolean))];
    if(!tags.length||tags.some(tag=>!categories.includes(tag)))throw Error('Invalid project tags: '+slug);
    for(const flag of flags){
      if(!['true','false'].includes(meta[flag]))throw Error('Expected '+flag+': true or false for '+slug);
    }
    if(meta.source_order&&!/^\d+$/.test(meta.source_order))throw Error('Invalid source_order: '+slug);
    return {...meta,slug,title,tags,featured:meta.featured==='true',draft:meta.draft==='true',hidden:meta.hidden==='true',body:block.slice(end+5)};
  }).sort((a,b)=>(b.date||'').localeCompare(a.date||'')||Number(a.source_order||0)-Number(b.source_order||0)||a.slug.localeCompare(b.slug));
}


export function parseWebsite(source){
  const lines=source.replace(/\r\n?/g,'\n').replace(/^\uFEFF/,'').split('\n');
  const sections=Object.create(null);let section=null,fence=null;
  function fenceLine(line){
    const m=line.match(/^\s*(\x60{3,}|~{3,})/);
    if(m){if(!fence)fence=m[1];else if(m[1][0]===fence[0]&&m[1].length>=fence.length)fence=null;}
    return !!m;
  }
  for(const line of lines){
    const fenced=fenceLine(line);
    const heading=!fence&&!fenced&&line.match(/^## (Fonts|Palette|About|More links|Projects|Aesthetic|Project editing)$/);
    if(heading&&section!=='Projects'){
      section=heading[1];if(Object.hasOwn(sections,section))throw Error('Duplicate website section: '+section);sections[section]=[];
    }else if(section)sections[section].push(line);
  }
  for(const name of ['Fonts','Palette','About','More links','Projects','Aesthetic'])if(!sections[name])throw Error('Missing website section: '+name);
  function readTable(lines,header='| Setting | Value |'){
    let i=lines.findIndex(l=>l.trim());
    if(lines[i++]!==header||lines[i++]!=='| --- | --- |')throw Error('Invalid settings table: '+header);
    const entries=[];
    for(;i<lines.length&&lines[i].startsWith('|');i++){
      const m=lines[i].match(/^\|\s*([^|]+?)\s*\|\s*([^|]*?)\s*\|$/);
      if(!m)throw Error('Invalid table row: '+lines[i]);
      entries.push([m[1].trim(),m[2].trim()]);
    }
    return {entries,rest:lines.slice(i)};
  }
  function settings(name){
    const result=Object.create(null);
    for(const [key,value] of readTable(sections[name]).entries){
      if(Object.hasOwn(result,key)||!/^[a-z][a-z0-9-]*$/.test(key))throw Error('Invalid or duplicate setting: '+key);
      result[key]=value;
    }
    return result;
  }
  const fonts=settings('Fonts'),palette=settings('Palette');
  for(const [k,v] of Object.entries(fonts))if(!/^[A-Za-z0-9 ,'\"-]+$/.test(v))throw Error('Invalid font stack: '+k);
  for(const k of ['sans','mono'])if(!fonts[k])throw Error('Missing font stack: '+k);
  for(const [k,v] of Object.entries(palette))if(!/^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/i.test(v))throw Error('Invalid palette color: '+k);
  for(const k of ["bg","ink","muted","line","cyan","white","row-line","row-number","photo-bg","video-bg","code-bg","card-stack-dark","card-stack-light","card-paper","card-shadow","solution-blue","card-border","workspace-line","disabled-ink","board-bg","board-dot","button-ink","button-hover","overlay"])if(!palette[k])throw Error('Missing palette color: '+k);
  const links=readTable(sections['More links'],'| Label | URL |').entries.map(([label,url])=>{
    if(!label||!/^https:\/\/[^\s<>"']+$/.test(url))throw Error('Invalid More link: '+label);
    return {label,url};
  });
  const blocks=[];let current=null;fence=null;
  for(const line of sections.Projects){
    const fenced=fenceLine(line);
    const heading=!fence&&!fenced&&line.match(/^### Project: ([a-z0-9-]+)$/);
    if(heading){if(current)blocks.push(current);current={slug:heading[1],lines:[]};}
    else if(current)current.lines.push(line);
    else if(line.trim())throw Error('Expected project heading: '+line);
  }
  if(current)blocks.push(current);
  const projects=parseProjects(blocks.map(({slug,lines})=>{
    const {entries,rest}=readTable(lines);
    if(entries[0]?.[0]!=='slug'||entries[0][1]!==slug)throw Error('Project slug row must match heading: '+slug);
    return '---\n'+entries.map(([k,v])=>k+': '+v).join('\n')+'\n---\n'+rest.join('\n');
  }).join('\n'));
  const about=sections.About.join('\n').trim();
  if(!/^#\s+.+/m.test(about))throw Error('About requires a page heading');
  return {fonts,palette,links,about,projects,aesthetic:sections.Aesthetic.join('\n').trim()};
}
export async function loadWebsite(){
  return parseWebsite(await readFile(path.join(root,'content/website.md'),'utf8'));
}
export function themeCSS({fonts,palette}){
  return '/* Generated from content/website.md; do not edit. */\n:root{color-scheme:dark;'+Object.entries(palette).map(([k,v])=>'--'+k+':'+v+';').join('')+Object.entries(fonts).map(([k,v])=>'--font-'+k+':'+v+';').join('')+'}\n';
}

export async function loadProjects(){return (await loadWebsite()).projects;}
export const isPublic=project=>!project.draft&&!project.hidden;
export function mediaPath(project,url){
  const prefix=mediaPrefix+project.slug+'/';
  if(!url.startsWith(prefix)||!filePattern.test(url.slice(prefix.length)))throw Error('Media path must use the project folder and naming convention: '+url+' ('+project.slug+')');
  return path.posix.join(project.slug,url.slice(prefix.length));
}
async function existsFile(file){return (await stat(file).catch(()=>null))?.isFile()===true;}
export async function videoPoster(project,url){
  if(project.video_poster==='none'||!url.startsWith(mediaPrefix))return '';
  const relative=mediaPath(project,url);
  for(const ext of ['jpg','jpeg','png','webp','avif']){
    const poster=relative.replace(/\.mp4$/,'-poster.'+ext);
    if(await existsFile(path.join(mediaDir,poster)))return mediaPrefix+poster;
  }
  // The listing thumbnail can also be a video's poster, without duplicate files.
  return project.thumbnail||'';
}

export async function referencedMedia(project){
  if(!isPublic(project))return [];
  if(!project.thumbnail||!thumbPattern.test(project.thumbnail.split('/').at(-1)))throw Error('Public project requires thumbnail: /media/projects/'+project.slug+'/thumbnail.jpg');
  const urls=new Set([project.thumbnail]);
  let fenced=false;
  for(const line of project.body.split('\n')){
    if(/^\s*```/.test(line)){fenced=!fenced;continue;}
    if(fenced)continue;
    for(const match of line.matchAll(/!?\[[^\]]*\]\(([^\s)]+)\)/g)){
      const url=match[1];
      if(!url.startsWith(mediaPrefix))continue;
      urls.add(url);
      mediaPath(project,url);
      if(url.endsWith('.mp4')){
        const poster=await videoPoster(project,url);
        if(poster)urls.add(poster);
      }
    }
  }
  const paths=[];
  for(const url of urls){
    const relative=mediaPath(project,url);
    if(!await existsFile(path.join(mediaDir,relative)))throw Error('Missing project media: content/media/projects/'+relative);
    paths.push(relative);
  }
  return paths.sort();
}
