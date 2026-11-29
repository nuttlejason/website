import {readFile,stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

export const root=fileURLToPath(new URL('../',import.meta.url));
export const categories=['Engineering','Art','Code','Fabrication','Interactive','Experiment'];
export const mediaDir=path.join(root,'content/media/projects');
export const publicMediaDir=path.join(root,'dist/media/projects');
export const mediaPrefix='/media/projects/';
const flags=['featured','draft','hidden'];
const keys=new Set(['slug','title','date','date_label','tags',...flags,'thumbnail','source_order','source']);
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

export async function loadProjects(){
  return parseProjects(await readFile(path.join(root,'content/projects.md'),'utf8'));
}
export const isPublic=project=>!project.draft&&!project.hidden;
export function mediaPath(project,url){
  const prefix=mediaPrefix+project.slug+'/';
  if(!url.startsWith(prefix)||!filePattern.test(url.slice(prefix.length)))throw Error('Media path must use the project folder and naming convention: '+url+' ('+project.slug+')');
  return path.posix.join(project.slug,url.slice(prefix.length));
}
async function existsFile(file){return (await stat(file).catch(()=>null))?.isFile()===true;}
export async function videoPoster(project,url){
  if(!url.startsWith(mediaPrefix))return '';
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
