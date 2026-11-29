'use strict';
(() => {
  const svg=document.querySelector('#about-tangram'),button=document.querySelector('#pause-dance');
  const motion=window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused=false,visible=true;
  const shapes=window.TangramShapes;
  const center=points=>points.reduce((c,p)=>[c[0]+p[0]/points.length,c[1]+p[1]/points.length],[0,0]);
  const local=points=>{const c=center(points);return points.map(p=>[p[0]-c[0],p[1]-c[1]]);};
  const bases=shapes[0].pieces.map(local);
  // Match congruent vertices, allowing the parallelogram to turn over.
  // Every settled form uses rigid pieces, never a polygon morph.
  function orientation(base,target){
    const [ax,ay]=base[0];
    for(const flip of [1,-1])for(const [bx,by] of target){
      if(Math.abs(Math.hypot(ax,ay)-Math.hypot(bx,by))>1e-6)continue;
      const angle=Math.atan2(by,bx)-Math.atan2(ay,ax*flip);
      const c=Math.cos(angle),s=Math.sin(angle);
      if(base.every(([x,y])=>target.some(([u,v])=>Math.hypot(x*flip*c-y*s-u,x*flip*s+y*c-v)<1e-6)))
        return {angle:angle*180/Math.PI,flip};
    }
    throw new Error('Tangram piece is not congruent');
  }
  // One physical size for the set, including during transitions.
  const unit=Math.min(48,...shapes.flatMap(({pieces})=>{
    const points=pieces.flat(), xs=points.map(p=>p[0]), ys=points.map(p=>p[1]);
    return [560/(Math.max(...xs)-Math.min(...xs)),260/(Math.max(...ys)-Math.min(...ys))];
  }));
  const poses=shapes.map(shape=>{
    const points=shape.pieces.flat(),xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
    const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
    const scale=unit;
    return shape.pieces.map((points,i)=>{
      const [cx,cy]=center(points);
      return {x:360+(cx+(shape.name==='BUNNY' && i===6?Math.SQRT2/4:0)-(left+right)/2)*scale,y:160+(cy+(shape.name==='DOLPHIN' && i===2?Math.SQRT2/4:0)-(top+bottom)/2)*scale,scale,...orientation(bases[i],local(points))};
    });
  });
  // Draw in viewBox units. The browser scales the finished figure as one SVG.
  const tiles=bases.map((_,i)=>{
    const tile=document.createElementNS('http://www.w3.org/2000/svg','polygon');
    tile.setAttribute('fill',i===4?'#4a8fd8':'#e7e7e4');
    svg.appendChild(tile);
    return tile;
  });
  const hold=1680,travel=3640,firstHold=250;
  const cycle=hold+travel;
  let elapsed=hold-firstHold,previous=null,frame=null,lastRest=-1;
  function draw(time){
    const step=Math.floor(time/cycle)%poses.length;
    const phase=time%cycle;
    const progress=Math.max(0,Math.min(1,(phase-hold)/travel));
    if(progress===0 && lastRest===step)return;
    lastRest=progress===0?step:-1;
    const t=progress*progress*(3-2*progress);
    bases.forEach((vertices,i)=>{
      const from=poses[step][i],to=poses[(step+1)%poses.length][i];
      const period=i===4?90:i===6?180:360;
      const delta=to.angle-from.angle;
      const angle=(from.angle+t*(delta-period*Math.round(delta/period)))*Math.PI/180;
      const c=Math.cos(angle),s=Math.sin(angle);
      const cx=from.x+(to.x-from.x)*t,cy=from.y+(to.y-from.y)*t;
      // Only the reversible parallelogram turns edge-on when changing handedness.
      const facing=from.flip===to.flip?from.flip:from.flip*Math.cos(Math.PI*t);
      const points=vertices.map(([x,y])=>{
        const u=x*facing*unit*.975,v=y*unit*.975;
        return (cx+c*u-s*v)+','+(cy+s*u+c*v);
      });
      tiles[i].setAttribute('points',points.join(' '));
    });
  }
  function tick(now){
    if(previous!==null)elapsed=(elapsed+now-previous)%(cycle*poses.length);
    previous=now;
    draw(elapsed);
    frame=window.requestAnimationFrame(tick);
  }
  function sync(){
    const reduced=motion && motion.matches;
    button.hidden=!!reduced || !window.requestAnimationFrame;
    button.textContent=paused?'Play motion':'Pause motion';
    if(reduced){elapsed=hold-firstHold;draw(elapsed);}
    if(button.hidden || paused || !visible || document.hidden){
      if(frame!==null)window.cancelAnimationFrame(frame);
      frame=null;previous=null;
    }else if(frame===null)frame=window.requestAnimationFrame(tick);
  }
  draw(0);
  button.addEventListener('click',()=>{paused=!paused;sync();});
  document.addEventListener('visibilitychange',sync);
  if(motion && motion.addEventListener)motion.addEventListener('change',sync);
  else if(motion && motion.addListener)motion.addListener(sync);
  if(window.IntersectionObserver)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(svg);
  sync();
})();
