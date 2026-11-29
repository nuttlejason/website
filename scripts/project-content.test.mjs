import test from 'node:test';
import assert from 'node:assert/strict';
import {parseProjects,isPublic,mediaPath,referencedMedia} from './project-content.mjs';

function block(slug,changes={},body='Description.'){
  const meta={slug,title:'Example',date:'2026-01-15',tags:'Art, Engineering',featured:'false',draft:'false',hidden:'false',thumbnail:'/media/projects/'+slug+'/thumbnail.jpg',...changes};
  return '---\n'+Object.entries(meta).map(([k,v])=>k+': '+v).join('\n')+'\n---\n\n'+body+'\n';
}
test('Repeated blocks preserve body, sort dates, and distinguish visibility flags',()=>{
  const projects=parseProjects(block('draft',{date:'2025',draft:'true'})+'\n'+block('hidden',{date:'2024',hidden:'true'})+'\n'+block('public',{},'Text.\n\n---\n\nMore text.'));
  assert.deepEqual(projects.map(p=>p.slug),['public','draft','hidden']);
  assert.deepEqual(projects.filter(isPublic).map(p=>p.slug),['public']);
  assert.match(projects[0].body,/---\n\nMore text/);
});
test('Duplicate slugs, invalid dates, unsafe slugs, and invalid flags fail',()=>{
  for(const source of [block('same')+block('same'),block('date',{date:'2025-02-30'}),block('../escape'),block('index'),block('flag',{hidden:'maybe'}),block('tag',{tags:'Unknown'}),block('flag',{draft:''})]){
    assert.throws(()=>parseProjects(source));
  }
});
test('Media names must stay within their project folder',()=>{
  const [project]=parseProjects(block('example'));
  assert.equal(mediaPath(project,'/media/projects/example/photo-01.jpg'),'example/photo-01.jpg');
  assert.equal(mediaPath(project,'/media/projects/example/video-01-poster.jpg'),'example/video-01-poster.jpg');
  for(const url of ['/media/projects/another/thumbnail.jpg','/media/projects/example/../thumbnail.jpg','/media/projects/example/random.jpg','/media/projects/example/video-1.mp4'])assert.throws(()=>mediaPath(project,url));
});
test('Unfinished and hidden projects may have no media; visible entries need a thumbnail',async()=>{
  for(const flag of ['draft','hidden']){
    const [project]=parseProjects(block('empty',{[flag]:'true',thumbnail:''}));
    assert.deepEqual(await referencedMedia(project),[]);
  }
  const [project]=parseProjects(block('empty',{thumbnail:''}));
  await assert.rejects(()=>referencedMedia(project),/requires thumbnail/);
  const [missing]=parseProjects(block('does-not-exist'));
  await assert.rejects(()=>referencedMedia(missing),/Missing project media/);
});
test('Fenced examples cannot accidentally become projects',()=>{
  const source=block('one',{},'```markdown\n---\nslug: example\n---\n```')+block('two');
  assert.deepEqual(parseProjects(source).map(p=>p.slug),['one','two']);
});
