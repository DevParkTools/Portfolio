const UI={};
const cv=document.getElementById('cv'),ctx=cv.getContext('2d');
let W=360,H=640,DPR=1,SC=1,mode='title',time=0,tsc=1,heroR={x:0,y:0,w:360,h:300};
const R={on:false,t:0,dur:60,depth:1,startDepth:1,cleared:0,xp:0,need:4,lvl:1,soap:0,kills:0,maxCombo:0,paused:false,ended:false,bossAlive:false,gems:0,gbHit:0,bossKills:0};
const stars=[],sbubs=[],blobs=[],bubbles=[],parts=[],texts=[],rings=[],arcs=[],coins=[],pops=[],amb=[],bpool=[],ppool=[],tbuf=[];
let gb=null,gbT=10,spawnT=0,fireAcc=0,shake=0,aim=-Math.PI/2,recoil=0,muzzle=0,flashA=0,flashC='255,255,255';
let rivalOn=false,wl=null,inChain=false;
let happyT=0,combo=0,comboT=0,skCd={},coinTX=40,coinTY=30,coinN=0,inExp=false,bannerT=0,bannerS='';
const rnd=(a,b)=>a+Math.random()*(b-a);
const zoneOf=d=>Math.floor((d-1)/10)%4;
const BN=['벽돌 대장','콘크리트 왕','유리 군주','강철 마왕'];
const updHero=()=>{
  const e=document.getElementById('hero');
  if(e){const r=e.getBoundingClientRect();if(r.width>0)heroR={x:r.left,y:r.top,w:r.width,h:r.height};}
};
const resize=()=>{
  DPR=Math.min(2,window.devicePixelRatio||1);
  W=window.innerWidth;H=window.innerHeight;
  cv.width=Math.floor(W*DPR);cv.height=Math.floor(H*DPR);
  cv.style.width=W+'px';cv.style.height=H+'px';
  SC=Math.max(.7,Math.min(1.6,Math.min(W,H*.8)/520));
  updHero();
};
const burst=(x,y,n,col,sp,glow)=>{
  for(let i=0;i<n;i++){
    if(parts.length>=260)return;
    const a=rnd(0,6.283),s=rnd(.3,1)*sp*SC;
    const p=ppool.pop()||{x:0,y:0,vx:0,vy:0,life:0,max:.7,r:2,col:'',g:0,grav:260};
    p.x=x;p.y=y;p.vx=Math.cos(a)*s;p.vy=Math.sin(a)*s;p.life=rnd(.35,.8);p.max=p.life;p.r=rnd(2,5)*SC;p.col=col;p.g=glow?1:0;p.grav=260;
    parts.push(p);
  }
};
const confetti=(x,y,n)=>{
  const cols=['#ff4f7a','#ffd23d','#3de0a0','#4fc3ff','#b56bff','#ff8a3d'];
  for(let i=0;i<n;i++){
    if(parts.length>=300)return;
    const a=rnd(-2.6,-.5),s=rnd(200,520)*SC;
    const p=ppool.pop()||{x:0,y:0,vx:0,vy:0,life:0,max:.7,r:2,col:'',g:0,grav:260};
    p.x=x;p.y=y;p.vx=Math.cos(a)*s;p.vy=Math.sin(a)*s;p.life=rnd(1,1.8);p.max=p.life;p.r=rnd(3,6)*SC;p.col=cols[i%6];p.g=0;p.grav=520;
    parts.push(p);
  }
};
const floatText=(x,y,n,col,pre)=>{
  if(texts.length>=26)return;
  texts.push({x,y,s:(pre||'')+fmt(n),col,life:.8,big:0});
};
const pop=(s,col,life)=>{pops.push({s,col,life:life||1.1,max:life||1.1});if(pops.length>4)pops.shift();};
const ring=(x,y,r,col,life,grow,lw)=>{if(rings.length<30)rings.push({x,y,r,col,life,max:life,grow,lw:lw||3});};
const flash=(a,c)=>{flashA=Math.max(flashA,a);flashC=c||'255,255,255';};
const spawnCoins=(x,y,n)=>{
  for(let i=0;i<n;i++){
    if(coins.length>=40)return;
    coins.push({sx:x+rnd(-14,14)*SC,sy:y+rnd(-10,10)*SC,t:-rnd(0,.25),dur:rnd(.55,.8)});
  }
};
const hurt=(b,d,x,y,crit)=>{
  if(b.dead)return;
  b.hp-=d;b.hit=.1;b.sq=.18;
  burst(x,y,crit?5:2,crit?'#ffd34d':'#9be7ff',110,crit);
  if(stars.length<40)stars.push({x,y,life:.28,max:.28,r:(crit?26:14)*SC,rot:rnd(0,3)});
  if(crit)ring(x,y,10*SC,'255,226,120',.3,3,3);
  const t=floatText(x+rnd(-8,8)*SC,y-8*SC,d,crit?'#ffd34d':'#ffffff');
  if(crit&&texts.length)texts[texts.length-1].big=1;
  if(b.hp<=0)kill(b);
};
const explode=b=>{
  if(inExp)return;
  inExp=true;
  const rr=140*SC,d=shotBase()*P.ex;
  ring(b.x,b.y,20*SC,'255,140,60',.4,rr/(20*SC),4);
  for(let i=blobs.length-1;i>=0;i--){
    const o=blobs[i];
    if(o===b||o.dead)continue;
    if(Math.hypot(o.x-b.x,o.y-b.y)<rr)hurt(o,d,o.x,o.y,false);
  }
  inExp=false;
};
const kill=b=>{
  if(b.dead)return;
  b.dead=true;
  const i=blobs.indexOf(b);
  if(i>=0)blobs.splice(i,1);
  const rw=rewardOf(b.max);
  S.soap+=rw;R.soap+=rw;S.kills++;S.m.kill++;R.kills++;
  combo=Math.min(30,combo+1);comboT=3;
  if(combo>R.maxCombo)R.maxCombo=combo;
  if(combo%5===0){pop('연쇄 x'+combo+'!','#ffb020',.8);Snd.sfx('combo');}
  if(combo===10||combo===20||combo===30){pop('대박 연쇄!','#ff6ad5',1.3);shake=.4;flash(.35,'255,200,255');ring(W/2,H*.4,40*SC,'255,106,213',.6,8,5);}
  if(b.kind===3&&!b.mini){for(let k=-1;k<=1;k+=2)blobs.push({kind:0,mini:1,x:Math.max(20,Math.min(W-20,b.x+k*b.r*.8)),y:b.y,r:b.r*.6,hp:b.max*.35,max:b.max*.35,vy:rnd(60,80)*SC,boss:false,ph:rnd(0,6.28),hit:0,sq:.2,dead:false,z:b.z,say:null});ring(b.x,b.y,b.r,'255,140,220',.4,2.5,4);}
  if(combo>=10&&!inChain){
    inChain=true;let n=null,bd=1e9;
    for(const o of blobs){if(o.dead)continue;const d=Math.hypot(o.x-b.x,o.y-b.y);if(d<bd){bd=d;n=o;}}
    if(n&&bd<280*SC){arcs.push({x1:b.x,y1:b.y,x2:n.x,y2:n.y,life:.28,max:.28});hurt(n,shotBase()*.8,n.x,n.y,false);}
    inChain=false;
  }
  if(navigator.vibrate)navigator.vibrate(b.boss?60:6);
  burst(b.x,b.y,b.boss?50:18,b.boss?'#c4b5fd':'#e8f3ff',b.boss?300:180);
  burst(b.x,b.y,6,'#ffe27a',220,true);
  floatText(b.x,b.y-b.r,rw,'#fde047','+');
  ring(b.x,b.y,b.r,'255,255,255',.35,3);
  spawnCoins(b.x,b.y,b.boss?16:3);
  happyT=.4;
  for(let i=0;i<(b.boss?10:4);i++){if(sbubs.length<44)sbubs.push({x:b.x+rnd(-b.r,b.r)*.7,y:b.y+rnd(-b.r,b.r)*.5,vx:rnd(-20,20)*SC,vy:-rnd(50,110)*SC,r:rnd(9,20)*SC*(b.boss?1.4:1),life:1.2,max:1.2,ph:rnd(0,6)});}
  if(P.ex>0)explode(b);
  R.xp+=b.boss?6:1;
  if(b.boss){
    shake=.5;R.bossAlive=false;R.cleared=0;R.depth++;R.bossKills++;
    tsc=.25;flash(.6,'255,240,200');confetti(b.x,b.y,50);
    pop('BOSS CLEAR!','#ffd23d',1.4);Snd.sfx('clear');
  }else{
    shake=Math.max(shake,.1);R.cleared++;
    if(R.cleared>=5){R.cleared=0;R.depth++;pop('구역 '+R.depth,'#7af0ff',.9);}
  }
  if(R.depth>S.best)S.best=R.depth;
  if(R.depth>S.m.dep)S.m.dep=R.depth;
  Snd.sfx(b.boss?'boss':'kill');
  if(R.xp>=R.need&&!R.paused)levelUp();
};
const levelUp=()=>{
  R.xp-=R.need;R.lvl++;R.need=Math.round(4+R.lvl*2.2);
  R.paused=true;
  flash(.7,'180,240,255');ring(W/2,H*.5,30,'122,240,255',.6,14,6);confetti(W/2,H*.5,36);
  Snd.sfx('level');
  const pool=PERKS.filter(p=>!(p.id==='m'&&multiN()>=8)&&!(p.id==='c'&&critC()>=.85));
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=pool[i];pool[i]=pool[j];pool[j]=t;}
  UI.perks(pool.slice(0,3));
};
const pickPerk=p=>{
  p.ap(P);R.paused=false;
  burst(W/2,H-130*SC,30,'#7af0ff',260,true);
  Snd.sfx('buy');
  if(R.xp>=R.need)levelUp();
};
const SAY=['여기 철거 구역입니다','안전모 쓰셨죠?','난 아직 멀쩡해!','벽 두께 30cm','철근 박혀있음','허가 받았어요?','공사 중 소음 주의','부수지 마세요!'];
const cityL=(()=>{
  const cache={};
  const mk=(w,h,seed,col,wc)=>{
    const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
    let x=0,sd=seed;const rd=()=>{sd=(sd*9301+49297)%233280;return sd/233280;};
    while(x<w){
      const bw=40+rd()*50,bh=h*(.35+rd()*.6);
      g.fillStyle=col;g.fillRect(x,h-bh,bw,bh);
      g.fillStyle=wc;
      for(let wy=h-bh+10;wy<h-8;wy+=16)for(let wx=x+6;wx<x+bw-8;wx+=14)if(rd()<.28)g.fillRect(wx,wy,6,8);
      x+=bw+2;
    }
    return c;
  };
  return (k,w,h,i)=>{
    const key=k+w+'_'+h;
    if(!cache[key])cache[key]=[mk(w,h,7,'rgba(22,34,82,.8)','rgba(255,214,110,.45)'),mk(w,h,19,'rgba(14,22,58,.9)','rgba(255,214,110,.7)')];
    return cache[key][i];
  };
})();
const drawCity=()=>{
  const h=Math.round(H*.34),w=Math.round(W+120),y=H*.58-h;
  for(let i=0;i<2;i++){
    const c=cityL('c',w,i?h:Math.round(h*.8),i),sp=(i?14:6),ox=-((time*sp)%w);
    const yy=i?H*.58-h:H*.58-h*.8-6;
    ctx.drawImage(c,ox,yy);ctx.drawImage(c,ox+w,yy);
  }
};
const drawVig=()=>{
  if(!wl||wl.w!==W||wl.h!==H){
    const c=document.createElement('canvas');c.width=Math.ceil(W);c.height=Math.ceil(H);const g=c.getContext('2d');
    const q=g.createRadialGradient(W/2,H*.5,Math.min(W,H)*.35,W/2,H*.5,Math.max(W,H)*.75);
    q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(4,8,28,.55)');
    g.fillStyle=q;g.fillRect(0,0,W,H);wl={w:W,h:H,c};
  }
  ctx.drawImage(wl.c,0,0,W,H);
};
const drawSay=()=>{
  ctx.font='700 '+(11*SC)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  for(const b of blobs){
    if(!b.say||b.y<110*SC)continue;
    const tw=ctx.measureText(b.say).width+14*SC,bx=Math.max(tw/2+4,Math.min(W-tw/2-4,b.x)),by=b.y-b.r-16*SC;
    ctx.fillStyle='#fff';ctx.beginPath();ctx.roundRect(bx-tw/2,by-10*SC,tw,20*SC,8*SC);ctx.fill();
    ctx.beginPath();ctx.moveTo(b.x-4*SC,by+9*SC);ctx.lineTo(b.x,by+15*SC);ctx.lineTo(b.x+4*SC,by+9*SC);ctx.fill();
    ctx.fillStyle='#1a2350';ctx.fillText(b.say,bx,by);
  }
};
const spawn=()=>{
  const boss=R.depth%10===0;
  if(boss){if(R.bossAlive)return;R.bossAlive=true;bannerT=2.2;bannerS='경고! '+BN[zoneOf(R.depth)];flash(.5,'255,60,60');Snd.sfx('boss');shake=.5;}
  else if(blobs.length>=Math.min(6,4+Math.floor(R.depth/30)))return;
  const hp=hpOf(R.depth),z=zoneOf(R.depth);
  let kind=0;
  if(!boss){const q=Math.random();if(R.depth>=9&&q<.12)kind=3;else if(R.depth>=6&&q<.24)kind=2;else if(R.depth>=3&&q<.42)kind=1;}
  const km=kind===1?.75:kind===2?1.2:1,hm=kind===1?.5:kind===2?2.4:kind===3?1.1:1,vm=kind===1?1.8:kind===2?.65:1;
  const r=(boss?64:rnd(24,32))*SC*km;
  const hp2=hp*hm;
  blobs.push({kind,x:rnd(r+8,W-r-8),y:96*SC+r*.5,r,hp:hp2,max:hp2,vy:(boss?30:rnd(46,66))*SC*vm,boss,ph:rnd(0,6.28),hit:0,sq:0,dead:false,z,say:(!boss&&Math.random()<.14)?SAY[(Math.random()*SAY.length)|0]:null});
};
const targets=n=>{
  tbuf.length=0;
  for(let i=0;i<blobs.length;i++){
    const b=blobs[i];
    if(b.dead||b.y<=-b.r*.5)continue;
    let j=tbuf.length;tbuf.push(b);
    while(j>0&&tbuf[j-1].y<b.y){tbuf[j]=tbuf[j-1];j--;}
    tbuf[j]=b;
  }
  if(tbuf.length>n)tbuf.length=n;
  return tbuf;
};
const robotY=()=>H-172*SC;
const fire=dt=>{
  if(!blobs.length)return;
  fireAcc+=dt*rate();
  let guard=0;const cc=critC();
  while(fireAcc>=1&&guard++<30){
    fireAcc-=1;
    const m=multiN(),ts=targets(m);
    if(!ts.length){fireAcc=0;break;}
    const t0=ts[0],ry=robotY()-40*SC;
    for(let k=0;k<m;k++){
      const u=bpool.pop()||{x:0,y:0,t:null,r:6,life:3,crit:false};
      u.x=W/2+(k-(m-1)/2)*12*SC;u.y=ry;u.t=ts[k%ts.length];u.r=7*SC;u.life=3;u.crit=Math.random()<cc;
      bubbles.push(u);
    }
    aim=Math.atan2(t0.y-ry,t0.x-W/2);recoil=1;muzzle=.06;
  }
  if(guard>=30)fireAcc=0;
};
const comboMult=()=>1+combo*(.02+S.lv.combo*.004+B.cb+P.cb);
const useSkill=i=>{
  if(mode!=='game'||R.paused||R.ended)return false;
  const k=SK[i];
  if(k.need&&S.best<k.need)return false;
  if((skCd[k.id]||0)>RT)return false;
  const ry=robotY();
  if(k.id==='bomb'){
    const d=dps()*3;
    for(let j=blobs.length-1;j>=0;j--){const b=blobs[j];hurt(b,d,b.x,b.y,false);}
    ring(W/2,ry,20*SC,'155,231,255',.5,16,5);shake=.3;flash(.25,'180,240,255');
  }else if(k.id==='ray'){
    rayEnd=RT+k.dur;ring(W/2,ry,20*SC,'160,255,200',.5,12,5);
  }else if(k.id==='rain'){
    const g=dps()*.3*goldMul()*20;
    S.soap+=g;R.soap+=g;
    pop('+'+fmt(g),'#fde047',1);
    for(let j=0;j<10;j++)spawnCoins(rnd(0,W),rnd(0,H*.3),1);
  }else if(k.id==='boost'){
    boostEnd=RT+k.dur;ring(W/2,ry,20*SC,'255,200,60',.6,16,5);pop('부스터!','#ffb020',.9);
  }else if(k.id==='mop'){
    const ts=targets(1);
    if(!ts.length)return false;
    const b=ts[0];
    hurt(b,dps()*20,b.x,b.y,true);ring(b.x,b.y,b.r,'255,120,200',.45,4,5);shake=.25;
  }
  skCd[k.id]=RT+k.cd;
  Snd.sfx('skill');
  return true;
};
const startRun=()=>{
  resetP();recalc();
  Object.assign(R,{on:true,t:0,dur:60,depth:S.startZ,startDepth:S.startZ,cleared:0,xp:0,need:4,lvl:1,soap:0,kills:0,maxCombo:0,paused:false,ended:false,bossAlive:false,gems:0,gbHit:0,bossKills:0});
  RT=0;rayEnd=0;boostEnd=0;skCd={};
  blobs.length=0;bubbles.length=0;coins.length=0;pops.length=0;texts.length=0;
  combo=0;comboT=0;spawnT=.2;gbT=7;gb=null;fireAcc=0;tsc=1;bannerT=0;
  R.rival=rivalOn;R.rt=rivalOn?Math.max(S.startZ+3,Math.round(S.best*.95+2)):0;
  if(navigator.wakeLock&&navigator.wakeLock.request)navigator.wakeLock.request('screen').then(l=>{R.wl=l;}).catch(()=>{});
  mode='game';Snd.setMode('game');
};
const endRun=()=>{
  R.ended=true;R.on=false;mode='result';Snd.setMode('main');
  S.runs++;
  if(R.depth>S.best)S.best=R.depth;
  if(R.wl){try{R.wl.release();}catch(e){}R.wl=null;}
  resetP();rayEnd=0;boostEnd=0;
  blobs.length=0;bubbles.length=0;
  confetti(W/2,H*.4,60);flash(.4,'255,255,255');Snd.sfx('clear');
  save();UI.result();
};
const fxUpdate=dt=>{
  for(let i=parts.length-1;i>=0;i--){
    const p=parts[i];p.life-=dt;
    if(p.life<=0){parts[i]=parts[parts.length-1];parts.pop();ppool.push(p);continue;}
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.grav*SC*dt;
  }
  for(let i=texts.length-1;i>=0;i--){const t=texts[i];t.life-=dt;t.y-=44*SC*dt;if(t.life<=0)texts.splice(i,1);}
  for(let i=arcs.length-1;i>=0;i--){arcs[i].life-=dt;if(arcs[i].life<=0)arcs.splice(i,1);}
  for(let i=rings.length-1;i>=0;i--){rings[i].life-=dt;if(rings[i].life<=0)rings.splice(i,1);}
  for(let i=pops.length-1;i>=0;i--){pops[i].life-=dt;if(pops[i].life<=0)pops.splice(i,1);}
  for(let i=coins.length-1;i>=0;i--){
    const c=coins[i];c.t+=dt;
    if(c.t>=c.dur){coins.splice(i,1);if(UI.pulse)UI.pulse();Snd.sfx('coin');}
  }
  for(let i=stars.length-1;i>=0;i--){stars[i].life-=dt;if(stars[i].life<=0)stars.splice(i,1);}
  for(let i=sbubs.length-1;i>=0;i--){const q=sbubs[i];q.life-=dt;q.x+=q.vx*dt+Math.sin(time*5+q.ph)*10*dt;q.y+=q.vy*dt;q.vy*=.985;if(q.life<=0)sbubs.splice(i,1);}
  if(happyT>0)happyT-=dt;
  if(shake>0)shake-=dt;
  if(flashA>0)flashA=Math.max(0,flashA-dt*1.6);
  if(recoil>0)recoil=Math.max(0,recoil-dt*8);
  if(muzzle>0)muzzle-=dt;
};
const gameUpdate=dt0=>{
  if(tsc<1)tsc=Math.min(1,tsc+dt0*1.4);
  if(R.paused||R.ended){fxUpdate(dt0);return;}
  const dt=dt0*tsc;
  RT+=dt;R.t+=dt;
  if(R.t>=R.dur+P.tm){fxUpdate(dt);endRun();return;}
  spawnT-=dt;
  if(spawnT<=0){spawnT=1.0;spawn();}
  if(comboT>0){comboT-=dt;if(comboT<=0)combo=0;}
  gbT-=dt;
  if(gbT<=0&&!gb){gb={x:-30*SC,y:rnd(H*.18,H*.5),vx:rnd(90,130)*SC,ph:0};gbT=rnd(14,22)/(1+P.gb*.5);}
  if(gb){gb.x+=gb.vx*dt;gb.ph+=dt*6;if(gb.x>W+40*SC)gb=null;}
  const fl=robotY()-70*SC;
  for(const b of blobs){
    b.y+=b.vy*dt;
    if(b.y>fl)b.y=96*SC+b.r*.5;
    if(b.hit>0)b.hit-=dt;
    if(b.sq>0)b.sq-=dt;
  }
  fire(dt);
  const sp=700*SC,base=shotBase()*comboMult();
  for(let i=bubbles.length-1;i>=0;i--){
    const u=bubbles[i];u.life-=dt;
    if(!u.t||u.t.dead){const ts=targets(1);u.t=ts.length?ts[0]:null;}
    if(!u.t||u.life<=0){bubbles[i]=bubbles[bubbles.length-1];bubbles.pop();bpool.push(u);continue;}
    const dx=u.t.x-u.x,dy=u.t.y-u.y,d=Math.hypot(dx,dy)||1;
    u.nx=dx/d;u.ny=dy/d;
    u.x+=dx/d*sp*dt;u.y+=dy/d*sp*dt;
    if(d<u.t.r+u.r){
      const t=u.t,cr=u.crit;
      bubbles[i]=bubbles[bubbles.length-1];bubbles.pop();bpool.push(u);
      hurt(t,base*(cr?3:1),u.x,u.y,cr);
      if(cr)Snd.sfx('crit');else Snd.sfx('pop');
    }
  }
  fxUpdate(dt0);
};
const ambInit=()=>{
  amb.length=0;
  for(let i=0;i<26;i++)amb.push({x:Math.random(),y:Math.random(),r:rnd(3,12),vy:rnd(.02,.08),ph:rnd(0,6)});
};
const ambUpdate=dt=>{for(const a of amb){a.y-=a.vy*dt;if(a.y<-.05){a.y=1.05;a.x=Math.random();}}};
const outText=(s,x,y,size,fill,stroke,lw)=>{
  ctx.font='900 '+Math.round(size)+'px "Noto Sans KR","Malgun Gothic",sans-serif';
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.lineJoin='round';ctx.lineWidth=lw||size*.18;ctx.strokeStyle=stroke||'#1a1030';ctx.strokeText(s,x,y);
  ctx.fillStyle=fill;ctx.fillText(s,x,y);
};
const drawAmb=()=>{
  ctx.globalAlpha=.5;
  for(const a of amb){
    const x=a.x*W+Math.sin(time*.8+a.ph)*12,y=a.y*H,r=a.r*SC;
    ctx.drawImage(Art.bubble(false),x-r,y-r,r*2,r*2);
  }
  ctx.globalAlpha=1;
};
const drawRobot=(x,y,s,t,shoot)=>{
  const bob=Math.sin(t*3)*3*s;
  ctx.fillStyle='rgba(0,0,0,.3)';
  ctx.beginPath();ctx.ellipse(x,y+78*s,52*s,12*s,0,0,6.283);ctx.fill();
  const g=ctx.createRadialGradient(x,y+78*s,0,x,y+78*s,70*s);
  g.addColorStop(0,'rgba(80,230,255,.35)');g.addColorStop(1,'rgba(80,230,255,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y+78*s,70*s,18*s,0,0,6.283);ctx.fill();
  const nz=Art.nozzle(),a=shoot?aim+1.5708:Math.sin(t*.9)*.35;
  ctx.save();
  ctx.translate(x,y-20*s+bob);ctx.rotate(a);
  const rc=shoot?recoil*8*s:0;
  ctx.drawImage(nz,-17*s,-62*s+rc,34*s,52*s);
  ctx.restore();
  ctx.drawImage(Art.robot(),x-90*s,y-90*s+bob,180*s,180*s);
  const eyY=y+2*s+bob,blinkR=((t*1.1)%4)>3.85,hap=shoot&&happyT>0;
  ctx.lineCap='round';
  for(const e of[-1,1]){
    const ex=x+e*20*s;
    if(hap){ctx.strokeStyle='#5ff6ff';ctx.lineWidth=6*s;ctx.beginPath();ctx.arc(ex,eyY+4*s,9*s,3.5,5.9);ctx.stroke();}
    else if(blinkR){ctx.strokeStyle='#5ff6ff';ctx.lineWidth=5*s;ctx.beginPath();ctx.moveTo(ex-9*s,eyY);ctx.lineTo(ex+9*s,eyY);ctx.stroke();}
    else{
      const q=ctx.createRadialGradient(ex,eyY,0,ex,eyY,16*s);q.addColorStop(0,'rgba(120,250,255,.9)');q.addColorStop(1,'rgba(120,250,255,0)');
      ctx.fillStyle=q;ctx.beginPath();ctx.arc(ex,eyY,16*s,0,6.283);ctx.fill();
      ctx.fillStyle='#6ff8ff';ctx.beginPath();ctx.ellipse(ex,eyY,8*s,(shoot&&R.bossAlive?12:10)*s,0,0,6.283);ctx.fill();
      ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex-2.5*s,eyY-3.5*s,3*s,0,6.283);ctx.fill();
    }
  }
  if(shoot&&muzzle>0){
    ctx.globalCompositeOperation='lighter';
    const mx=x+Math.sin(a)*58*s,my=y-20*s+bob-Math.cos(a)*58*s;
    const q=ctx.createRadialGradient(mx,my,0,mx,my,26*s);
    q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(1,'rgba(80,220,255,0)');
    ctx.fillStyle=q;ctx.beginPath();ctx.arc(mx,my,26*s,0,6.283);ctx.fill();
    ctx.globalCompositeOperation='source-over';
  }
};
const drawSpirits=(x,y,s,t,rad,list)=>{
  const L=list||S.eq;
  for(let i=0;i<L.length;i++){
    const a=t*1.1+i*6.2832/Math.max(3,L.length);
    const px=x+Math.cos(a)*rad*s,py=y+Math.sin(a)*rad*.22*s-8*s+Math.sin(t*2.4+i)*5*s;
    const z=.82+.18*Math.sin(a);
    const sz=56*s*z;
    ctx.globalAlpha=.9;
    ctx.drawImage(Art.spirit(L[i]),px-sz/2,py-sz/2*(1+.06*Math.sin(t*5+i)),sz,sz*(1+.06*Math.sin(t*5+i)));
    ctx.globalAlpha=1;
  }
};
const drawBlob=b=>{
  const sp=Art.blob(b.z,b.boss,b.hit>0);
  const SZ=sp.width,sc=b.r/(Art.BR*SZ)*1.05;
  const sq=1+.07*Math.sin(time*5+b.ph)+(b.sq>0?b.sq*1.3:0);
  const w=SZ*sc/Math.sqrt(sq),h=SZ*sc*sq;
  ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(b.x,b.y+b.r*1.25,b.r*.8,b.r*.18,0,0,6.283);ctx.fill();
  ctx.drawImage(sp,b.x-w/2,b.y-h*.54,w,h);
  if(b.kind){
    ctx.lineWidth=3*SC;
    if(b.kind===1){ctx.strokeStyle='rgba(255,255,255,.55)';ctx.beginPath();for(let k=-1;k<=1;k++){ctx.moveTo(b.x+k*b.r*.5,b.y-b.r*1.4);ctx.lineTo(b.x+k*b.r*.5,b.y-b.r*2.4-((time*400)%30));}ctx.stroke();}
    else if(b.kind===2){ctx.strokeStyle='rgba(200,215,240,.9)';ctx.lineWidth=5*SC;ctx.beginPath();ctx.arc(b.x,b.y,b.r*1.12,0,6.283);ctx.stroke();ctx.strokeStyle='rgba(120,140,190,.9)';ctx.lineWidth=2*SC;ctx.beginPath();ctx.arc(b.x,b.y,b.r*1.22,0,6.283);ctx.stroke();}
    else if(b.kind===3){ctx.strokeStyle='rgba(255,130,220,'+(.5+.3*Math.sin(time*8))+')';ctx.beginPath();ctx.arc(b.x,b.y,b.r*(1.12+.06*Math.sin(time*8)),0,6.283);ctx.stroke();}
  }
  const r=b.r,ex=r*.36,ey=b.y-r*.1*sq,er=r*(b.boss?.27:.28);
  const lx=W/2-b.x,ly=robotY()-b.y,ld=Math.hypot(lx,ly)||1;
  const px=lx/ld*er*.35,py=ly/ld*er*.35;
  const hurtF=b.hit>0,blink=((time*.9+b.ph)%3.4)>3.28;
  ctx.lineCap='round';
  for(const s2 of[-1,1]){
    const x=b.x+s2*ex;
    if(blink||hurtF){
      ctx.strokeStyle='#161022';ctx.lineWidth=r*.1;ctx.beginPath();
      if(hurtF){ctx.moveTo(x-s2*er*.7,ey-er*.6);ctx.lineTo(x+s2*er*.5,ey);ctx.lineTo(x-s2*er*.7,ey+er*.6);}
      else{ctx.moveTo(x-er*.7,ey);ctx.lineTo(x+er*.7,ey);}
      ctx.stroke();
    }else{
      ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,ey,er,0,6.283);ctx.fill();
      ctx.lineWidth=r*.06;ctx.strokeStyle='#161022';ctx.stroke();
      ctx.fillStyle='#161022';ctx.beginPath();ctx.arc(x+px,ey+py,er*.58,0,6.283);ctx.fill();
      ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x+px-er*.2,ey+py-er*.22,er*.2,0,6.283);ctx.fill();
    }
  }
  if(b.boss||b.z===3){
    ctx.strokeStyle='#161022';ctx.lineWidth=r*.12;ctx.beginPath();
    ctx.moveTo(b.x-ex-er*1.1,ey-er*1.5);ctx.lineTo(b.x-ex+er*.9,ey-er*.9);
    ctx.moveTo(b.x+ex+er*1.1,ey-er*1.5);ctx.lineTo(b.x+ex-er*.9,ey-er*.9);ctx.stroke();
  }
  const my=b.y+r*.4*sq;
  if(hurtF){ctx.fillStyle='#3a0f24';ctx.beginPath();ctx.ellipse(b.x,my+r*.05,r*.13,r*.2,0,0,6.283);ctx.fill();}
  else if(b.boss||b.z>=2){
    ctx.fillStyle='#3a0f24';ctx.beginPath();ctx.ellipse(b.x,my,r*.4,r*.22,0,0,3.1416);ctx.closePath();ctx.fill();
    ctx.fillStyle='#fff';
    for(let i=-2;i<=2;i++){const tx=b.x+i*r*.15;ctx.beginPath();ctx.moveTo(tx-r*.06,my);ctx.lineTo(tx+r*.06,my);ctx.lineTo(tx,my+r*.12);ctx.fill();}
  }else{
    ctx.strokeStyle='#161022';ctx.lineWidth=r*.07;ctx.beginPath();ctx.arc(b.x,my-r*.12,r*.2,.25,2.9);ctx.stroke();
  }
  const bw=b.r*1.9,bx=b.x-bw/2,by=b.y-b.r*1.6;
  ctx.fillStyle='#0e1535';ctx.fillRect(bx-2,by-2,bw+4,9*SC);
  ctx.fillStyle=b.boss?'#c0a0ff':'#5af08a';ctx.fillRect(bx,by,bw*Math.max(0,b.hp/b.max),5*SC);
  ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(bx,by,bw*Math.max(0,b.hp/b.max),2*SC);
};
const drawGame=()=>{
  ctx.setTransform(DPR,0,0,DPR,0,0);
  ctx.drawImage(Art.bg(zoneOf(R.depth),W,H,DPR),0,0,W,H);
  if(shake>0)ctx.translate(rnd(-5,5)*SC*Math.min(1,shake*3),rnd(-5,5)*SC*Math.min(1,shake*3));
  drawAmb();
  drawCity();
  if(boostEnd>RT){ctx.fillStyle='rgba(255,190,40,'+(.07+.04*Math.sin(time*9))+')';ctx.fillRect(0,0,W,H);}
  if(rayEnd>RT){ctx.fillStyle='rgba(60,255,170,.05)';ctx.fillRect(0,0,W,H);}
  for(const b of blobs)drawBlob(b);
  drawSay();
  if(gb){
    const r=22*SC,y=gb.y+Math.sin(gb.ph)*7*SC;
    const q=ctx.createRadialGradient(gb.x,y,0,gb.x,y,r*2.4);
    q.addColorStop(0,'rgba(255,230,120,.55)');q.addColorStop(1,'rgba(255,230,120,0)');
    ctx.fillStyle=q;ctx.beginPath();ctx.arc(gb.x,y,r*2.4,0,6.283);ctx.fill();
    ctx.fillStyle='#ffd34d';ctx.beginPath();ctx.arc(gb.x,y,r,0,6.283);ctx.fill();
    ctx.beginPath();ctx.ellipse(gb.x-r*.5,y-r*1.15,r*.26,r*.65,-.2,0,6.283);ctx.ellipse(gb.x+r*.5,y-r*1.15,r*.26,r*.65,.2,0,6.283);ctx.fill();
    ctx.strokeStyle='#fff7c2';ctx.lineWidth=3*SC;ctx.beginPath();ctx.arc(gb.x,y,r,0,6.283);ctx.stroke();
    ctx.fillStyle='#111';ctx.beginPath();ctx.arc(gb.x-r*.35,y-r*.1,r*.15,0,6.283);ctx.arc(gb.x+r*.35,y-r*.1,r*.15,0,6.283);ctx.fill();
  }
  ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  for(const u of bubbles){
    const nx=u.nx||0,ny=u.ny||-1,L=(u.crit?34:22)*SC;
    ctx.strokeStyle=u.crit?'rgba(255,200,80,.55)':'rgba(110,210,255,.45)';ctx.lineWidth=u.r*(u.crit?1.6:1.2);
    ctx.beginPath();ctx.moveTo(u.x-nx*L,u.y-ny*L);ctx.lineTo(u.x,u.y);ctx.stroke();
  }
  ctx.globalCompositeOperation='source-over';
  for(const u of bubbles){const s=u.r*(u.crit?3.2:2.4);ctx.drawImage(Art.bubble(u.crit),u.x-s/2,u.y-s/2,s,s);}
  for(const q of sbubs){const k=Math.min(1,q.life/q.max*1.5);ctx.globalAlpha=k*.85;const z=q.r*2.2;ctx.drawImage(Art.bubble(false),q.x-z/2,q.y-z/2,z,z);}
  ctx.globalAlpha=1;
  ctx.globalCompositeOperation='lighter';
  for(const q of stars){const k=q.life/q.max,z=q.r*(2.2-k*1.2);ctx.globalAlpha=k;ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.rot+(1-k)*1.2);ctx.drawImage(Art.star(),-z/2,-z/2,z,z);ctx.restore();}
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  for(const r of rings){
    const k=r.life/r.max;
    ctx.beginPath();ctx.arc(r.x,r.y,r.r*(1+(1-k)*r.grow),0,6.283);
    ctx.strokeStyle='rgba('+r.col+','+k+')';ctx.lineWidth=r.lw*k+1;ctx.stroke();
  }
  if(arcs.length){
    ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
    for(const a of arcs){
      const k=a.life/a.max;ctx.globalAlpha=k;ctx.strokeStyle='#c8f4ff';ctx.lineWidth=4*SC*k+1;
      ctx.beginPath();ctx.moveTo(a.x1,a.y1);
      const n=6;for(let i=1;i<n;i++){const t=i/n;ctx.lineTo(a.x1+(a.x2-a.x1)*t+rnd(-10,10)*SC,a.y1+(a.y2-a.y1)*t+rnd(-10,10)*SC);}
      ctx.lineTo(a.x2,a.y2);ctx.stroke();
    }
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  }
  for(const p of parts){
    ctx.globalAlpha=Math.max(0,p.life/p.max);
    if(p.g)ctx.globalCompositeOperation='lighter';
    ctx.fillStyle=p.col;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill();
    ctx.globalCompositeOperation='source-over';
  }
  ctx.globalAlpha=1;
  const rx=W/2,ry=robotY(),rs=.8*SC;
  drawRobot(rx,ry,rs,time,true);
  drawSpirits(rx,ry,SC,time,120);
  const cs=Art.coin();
  for(const c of coins){
    if(c.t<0)continue;
    const k=c.t/c.dur,e=k*k;
    const x=c.sx+(coinTX-c.sx)*e,y=c.sy+(coinTY-c.sy)*e-Math.sin(3.1416*k)*70*SC;
    const s=24*SC*(1-k*.4);
    ctx.drawImage(cs,x-s/2,y-s/2,s,s);
  }
  for(const t of texts){
    ctx.globalAlpha=Math.max(0,Math.min(1,t.life/.4));
    outText(t.s,t.x,t.y,(t.big?22:15)*SC,t.col,'#10142a',3);
  }
  ctx.globalAlpha=1;
  drawVig();
  if(R.bossAlive){ctx.fillStyle='rgba(255,30,30,'+(.06+.05*Math.sin(time*6))+')';ctx.fillRect(0,0,W,H);}
  if(combo>=2){
    const k=1+Math.min(.5,comboT>2.7?(comboT-2.7)*2:0);
    outText('연쇄 x'+combo,W/2,H*.2,26*SC*k,'#ffb020','#4a1a00');
  }
  for(const p of pops){
    const k=p.life/p.max,sc=k>.85?1+(k-.85)*8:1;
    ctx.globalAlpha=Math.min(1,k*2.5);
    outText(p.s,W/2,H*.34-(1-k)*30*SC,34*SC*sc,p.col,'#1a1030');
  }
  ctx.globalAlpha=1;
  if(bannerT>0){
    const k=Math.min(1,bannerT/2.2),w=Math.min(1,(1-k)*6);
    ctx.fillStyle='rgba(180,20,40,'+(.55*Math.min(1,bannerT))+')';
    ctx.fillRect(0,H*.4-34*SC*w,W,68*SC*w);
    ctx.globalAlpha=Math.min(1,bannerT);
    outText(bannerS,W/2,H*.4,32*SC,'#fff','#600');
    ctx.globalAlpha=1;
  }
  ctx.setTransform(DPR,0,0,DPR,0,0);
  if(flashA>0){ctx.fillStyle='rgba('+flashC+','+flashA+')';ctx.fillRect(0,0,W,H);}
};
const drawIdle=()=>{
  ctx.setTransform(DPR,0,0,DPR,0,0);
  const z=mode==='title'?4:zoneOf(S.startZ);
  ctx.drawImage(Art.bg(z,W,H,DPR),0,0,W,H);
  drawAmb();
  let cx=W/2,cy=H*.5,s=1.3*SC;
  if(mode==='main'||mode==='result'){
    cx=heroR.x+heroR.w/2;cy=heroR.y+heroR.h*.52;
    s=Math.max(.45,Math.min(heroR.w/260,heroR.h/230,1.4*SC));
  }else{cy=H*(W>H?.53:.4);s=Math.min(1.4,Math.min(W,H)/440);}
  const gl=ctx.createRadialGradient(cx,cy,0,cx,cy,170*s);
  gl.addColorStop(0,'rgba(120,230,255,.28)');gl.addColorStop(1,'rgba(120,230,255,0)');
  ctx.fillStyle=gl;ctx.beginPath();ctx.arc(cx,cy,170*s,0,6.283);ctx.fill();
  drawRobot(cx,cy,s*.9,time,false);
  drawSpirits(cx,cy,s*1.3,time,mode==='title'?130:95,mode==='title'?SPI.map(q=>q.id):null);
  for(const p of parts){
    ctx.globalAlpha=Math.max(0,p.life/p.max);
    ctx.fillStyle=p.col;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill();
  }
  ctx.globalAlpha=1;
  if(flashA>0){ctx.fillStyle='rgba('+flashC+','+flashA+')';ctx.fillRect(0,0,W,H);}
};
const updateCoinTarget=()=>{
  const e=document.getElementById('hsoap');
  if(e){const r=e.getBoundingClientRect();if(r.width>0){coinTX=r.left+r.width*.2;coinTY=r.top+r.height/2;}}
};
let last=performance.now(),uiT=0,saveT=0;
const loop=now=>{
  const rdt=Math.min(.05,(now-last)/1000);
  last=now;time+=rdt;
  ambUpdate(rdt);
  if(mode==='game'){
    gameUpdate(rdt);drawGame();
    coinN++;if(coinN%20===0)updateCoinTarget();
  }else{
    fxUpdate(rdt);
    if(mode==='title'&&Math.random()<rdt*3)burst(rnd(0,W),rnd(H*.2,H*.8),3,'#ffe27a',60,true);
    drawIdle();
  }
  uiT+=rdt;saveT+=rdt;
  if(uiT>=.1){uiT=0;UI.tick&&UI.tick();}
  if(saveT>=5){saveT=0;if(mode!=='title')save();}
  requestAnimationFrame(loop);
};
cv.addEventListener('pointerdown',e=>{
  if(mode!=='game'||R.paused||R.ended)return;
  const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  ring(x,y,10*SC,'255,255,255',.35,3,3);
  if(gb&&Math.hypot(gb.x-x,gb.y-y)<46*SC){
    const g=Math.max(10,dps()*.3*goldMul()*(25+P.gb*15));
    S.soap+=g;R.soap+=g;R.gbHit++;
    floatText(gb.x,gb.y,g,'#ffd34d','+');
    burst(gb.x,gb.y,26,'#ffd34d',240,true);spawnCoins(gb.x,gb.y,10);
    flash(.2,'255,226,120');gb=null;Snd.sfx('level');
    return;
  }
  let best=null,bd=1e9;
  for(const b of blobs){const d=Math.hypot(b.x-x,b.y-y);if(d<b.r+18*SC&&d<bd){bd=d;best=b;}}
  if(best){hurt(best,shotBase()*comboMult()*3,x,y,false);Snd.sfx('pop');}
  else Snd.sfx('tap');
});
window.addEventListener('keydown',e=>{
  if(mode!=='game')return;
  if(e.key>='1'&&e.key<='5'){useSkill(+e.key-1);}
  if((e.key==='p'||e.key==='Escape'||e.key==='P')&&!R.ended)UI.pause&&UI.pause();
});
window.addEventListener('resize',resize);
window.addEventListener('orientationchange',()=>setTimeout(resize,200));
