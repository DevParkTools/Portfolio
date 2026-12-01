const $=id=>document.getElementById(id);
const mk=(tag,cls,txt,par)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;if(par)par.appendChild(e);return e;};
const setT=(e,v)=>{if(e._v!==v){e._v=v;e.textContent=v;}};
const setC=(e,v)=>{if(e._c!==v){e._c=v;e.className=v;}};
const setD=(e,v)=>{if(e._d!==v){e._d=v;e.disabled=v;}};
const img=(src,cls,par)=>{const e=document.createElement('img');e.src=src;e.className=cls||'';e.draggable=false;if(par)par.appendChild(e);return e;};
const scrs={title:$('s-title'),mode:$('s-mode'),main:$('s-main'),game:$('s-game'),result:$('s-result')};
const wipe=$('wipe');
const go=(name,cb)=>{
  wipe.className='in';
  Snd.sfx('whoosh');
  setTimeout(()=>{
    for(const k in scrs)scrs[k].classList.toggle('on',k===name);
    mode=name;Snd.setMode(name);
    updHero();
    if(cb)cb();
    wipe.className='out';
    setTimeout(()=>{wipe.className='';updHero();},420);
  },330);
};
const modalEl=$('modal'),mTitle=$('mtitle'),mBody=$('mbody'),mClose=$('mclose');
const openModal=(title,fn,lock)=>{
  mTitle.textContent=title;
  while(mBody.firstChild)mBody.removeChild(mBody.firstChild);
  fn(mBody);
  mClose.style.display=lock?'none':'block';
  modalEl.classList.add('on');
};
const closeModal=()=>{modalEl.classList.remove('on');if(mode==='game'&&R.on&&!R.ended&&!perkEl.classList.contains('on'))R.paused=false;};
mClose.addEventListener('click',closeModal);
const gemIco=par=>{const e=mk('i','gemico',undefined,par);return e;};
const p0=$('p0'),p1=$('p1'),p2=$('p2'),p3=$('p3');
const modeBtns=[];
const modes=mk('div','modes',undefined,p0);
[[1,'x1'],[10,'x10'],[500,'MAX']].forEach(a=>{
  const b=mk('button','',a[1],modes);
  b.addEventListener('click',()=>{S.buy=a[0];Snd.sfx('tap');refreshMain();});
  modeBtns.push([a[0],b]);
});
const rows=[];const SH=['망치','속도','해머','급소','수당','연타'];
DEFS.forEach((d,i)=>{
  const row=mk('div','row',undefined,p0);
  img(Ico.url(d.k),'ic',row);
  const t=mk('div','t',undefined,row);
  const nm=mk('b','',undefined,t),ds=mk('span','',undefined,t);
  const bt=mk('button','buy',undefined,row);
  bt.addEventListener('click',()=>{
    const n=buyUp(i);
    if(n){Snd.sfx('buy');row.classList.remove('flash');void row.offsetWidth;row.classList.add('flash');}else Snd.sfx('no');
    refreshMain();
  });
  rows.push({nm,ds,bt});
});
let sel=-1;
const tinfo=mk('div','box',undefined,p1);
tinfo.style.whiteSpace='pre-line';
const grid=mk('div','',undefined,p1);
grid.id='grid';
const nodes=[];
for(let i=0;i<TN;i++){
  const b=mk('button','nd',undefined,grid);
  img(Ico.url(['pow','rate','multi','crit','gold','combo','bolt2','star'][i%8]),'ndi',b);
  b.addEventListener('click',()=>{
    if(sel===i){if(treeBuy(i)){Snd.sfx('level');save();}else Snd.sfx('no');}else{sel=i;Snd.sfx('tap');}
    refreshMain();
  });
  nodes.push(b);
}
const sbox=mk('div','box',undefined,p2);
const sbtn1=mk('button','big',undefined,p2),sbtn10=mk('button','big',undefined,p2);
const showSummon=n=>{
  const got=summon(n);
  if(!got){Snd.sfx('no');return;}
  Snd.sfx('chest');save();
  openModal('소환 결과',b=>{
    for(const s of SPI){
      if(!got[s.id])continue;
      const l=mk('div','ml',undefined,b);
      const left=mk('span','sl',undefined,l);
      img(Art.spiritURL(s.id),'spi',left);
      mk('span','',s.name,left);
      mk('b','','x'+got[s.id],l);
    }
  });
  refreshMain();
};
sbtn1.addEventListener('click',()=>showSummon(1));
sbtn10.addEventListener('click',()=>showSummon(10));
const spRows=[];
SPI.forEach(s=>{
  const row=mk('div','row sprow',undefined,p2);
  const ic=img(Art.spiritURL(s.id),'ic r'+s.r,row);
  const t=mk('div','t',undefined,row);
  const nm=mk('b','',undefined,t),ds=mk('span','',undefined,t);
  const bt=mk('button','buy',undefined,row);
  bt.addEventListener('click',()=>{
    const i=S.eq.indexOf(s.id);
    if(i>=0)S.eq.splice(i,1);
    else if(S.eq.length<3&&S.sp[s.id]>0)S.eq.push(s.id);
    Snd.sfx('tap');recalc();refreshMain();
  });
  spRows.push({s,nm,ds,bt,ic});
});
const pinfo=mk('div','box',undefined,p3),ptr=mk('div','box',undefined,p3);
ptr.style.whiteSpace='pre-line';
const pbtn=mk('button','big',undefined,p3);
let armPrestige=false;
const pickTrait=id=>{S.traits[id]=(S.traits[id]||0)+1;S.pick=false;recalc();closeModal();refreshMain();save();Snd.sfx('level');};
const traitModal=()=>{
  openModal('재건축 특성 선택',b=>{
    const pool=TR.slice();
    for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=pool[i];pool[i]=pool[j];pool[j]=t;}
    pool.slice(0,3).forEach(t=>{
      const bt=mk('button','mb',t.name+' - '+t.desc+' (보유 '+(S.traits[t.id]||0)+')',b);
      bt.addEventListener('click',()=>pickTrait(t.id));
    });
  },true);
};
const prestige=()=>{
  const g=sparkleGain();
  if(g<1)return;
  S.sparkle+=g;S.gem+=g;S.resets++;S.soap=100;S.best=1;S.startZ=1;S.pick=true;
  S.lv={pow:0,rate:0,multi:0,crit:0,gold:0,combo:0};
  Snd.sfx('clear');confetti(W/2,H*.3,60);flash(.5,'255,255,255');
  save();refreshMain();traitModal();
};
pbtn.addEventListener('click',()=>{
  if(sparkleGain()<1){Snd.sfx('no');return;}
  if(!armPrestige){armPrestige=true;setTimeout(()=>{armPrestige=false;refreshMain();},3000);refreshMain();return;}
  armPrestige=false;prestige();
});
const eventModal=()=>{
  dayCheck();
  openModal('오늘의 이벤트',b=>{
    for(const m of MS){
      const v=Math.min(m.goal,m.val(S)),done=v>=m.goal,got=S.m.got.indexOf(m.k)>=0;
      const l=mk('div','ml',undefined,b);
      mk('span','',m.name+' ('+v+'/'+m.goal+')',l);
      const bt=mk('button','',got?'수령 완료':'반짝 '+m.gem+' 받기',l);
      bt.disabled=!done||got;
      bt.addEventListener('click',()=>{S.gem+=m.gem;S.m.got.push(m.k);Snd.sfx('chest');save();eventModal();refreshMain();});
    }
  });
};
const menuModal=()=>{
  openModal('설정',b=>{
    mk('div','box','자동으로 망치질하는 로봇을 키우는 방치형입니다. 본부에서 업그레이드하고 [철거 시작]으로 60초 동안 블록를 치우세요. 작업 중 화면 탭=직접 부수기, 금빛 블록 탭=보너스. PC: 숫자 1~5 스킬, P 일시정지.',b);
    const sb=mk('button','mb',Snd.st.sfx?'효과음 켜짐':'효과음 꺼짐',b);
    sb.addEventListener('click',()=>{Snd.st.sfx=!Snd.st.sfx;S.sound=Snd.st.sfx;sb.textContent=Snd.st.sfx?'효과음 켜짐':'효과음 꺼짐';});
    const mb=mk('button','mb',Snd.st.music?'배경음 켜짐':'배경음 꺼짐',b);
    mb.addEventListener('click',()=>{Snd.st.music=!Snd.st.music;S.music=Snd.st.music;mb.textContent=Snd.st.music?'배경음 켜짐':'배경음 꺼짐';});
    const wb=mk('button','mb warn','저장 데이터 초기화',b);
    let arm=false;
    wb.addEventListener('click',()=>{
      if(!arm){arm=true;wb.textContent='한 번 더 누르면 초기화';setTimeout(()=>{arm=false;wb.textContent='저장 데이터 초기화';},3000);return;}
      try{localStorage.removeItem(SAVE_KEY);}catch(e){}
      S=S0();recalc();dayCheck();closeModal();go('title',refreshTitle);
    });
  });
};
const tabN=['철거','연구','인부','재건축'],tabI=['sponge','bulb','paw','bucket'];
const pages=[p0,p1,p2,p3],tabBtns=[];
let tab=0;
tabN.forEach((n,i)=>{
  const b=mk('button','',undefined,$('tabs'));
  img(Ico.url(tabI[i]),'ti',b);mk('span','',n,b);
  b.addEventListener('click',()=>{tab=i;Snd.sfx('tap');refreshMain();});
  tabBtns.push(b);
});
const zoneList=()=>{const a=[1];for(let z=5;z<=S.best;z+=5)a.push(z);return a;};
$('zprev').addEventListener('click',()=>{const a=zoneList(),i=Math.max(0,a.indexOf(S.startZ)-1);S.startZ=a[i];Snd.sfx('tap');refreshMain();});
$('znext').addEventListener('click',()=>{const a=zoneList(),i=Math.min(a.length-1,a.indexOf(S.startZ)+1);S.startZ=a[i];Snd.sfx('tap');refreshMain();});
$('mailb').addEventListener('click',()=>{
  if(S.mail<=0){Snd.sfx('no');return;}
  S.soap+=S.mail;
  openModal('보급함',b=>{mk('div','box','자재 '+fmt(S.mail)+'을 받았어요.',b);});
  S.mail=0;Snd.sfx('chest');save();refreshMain();
});
$('evb').addEventListener('click',eventModal);
$('menub').addEventListener('click',menuModal);
$('b-set').addEventListener('click',menuModal);
const slotEls=[];
SK.forEach((k,i)=>{
  const b=mk('button','slot',undefined,$('gslots'));
  img(Ico.url(k.id),'si',b);
  const key=mk('span','key',String(i+1),b);
  const cd=mk('div','cd',undefined,b),tm=mk('div','tm',undefined,b),lk=mk('div','lk',undefined,b);
  b.addEventListener('pointerdown',e=>{e.stopPropagation();useSkill(i);});
  slotEls.push({b,cd,tm,lk,k});
});
const perkEl=$('perk');
UI.perks=list=>{
  while(perkEl.firstChild)perkEl.removeChild(perkEl.firstChild);
  mk('div','ptitle','레벨 업! 강화를 고르세요',perkEl);
  const wrap=mk('div','pcards',undefined,perkEl);
  list.forEach((p,i)=>{
    const c=mk('button','pcard',undefined,wrap);
    c.style.animationDelay=(i*.08)+'s';
    img(Art.icon(p.ic),'pic',c);
    mk('b','',p.name,c);mk('span','',p.desc,c);
    mk('em','',String(i+1),c);
    c.addEventListener('click',()=>{perkEl.classList.remove('on');pickPerk(p);});
    c._p=p;
  });
  perkEl.classList.add('on');
};
window.addEventListener('keydown',e=>{
  if(!perkEl.classList.contains('on'))return;
  const i=+e.key-1;
  const cs=perkEl.querySelectorAll('.pcard');
  if(i>=0&&i<cs.length){perkEl.classList.remove('on');pickPerk(cs[i]._p);}
});
UI.pause=()=>{
  if(R.paused||R.ended)return;
  R.paused=true;
  openModal('일시정지',b=>{
    const c=mk('button','mb','계속하기',b);
    c.addEventListener('click',closeModal);
    const q=mk('button','mb warn','그만두고 결과 보기',b);
    q.addEventListener('click',()=>{modalEl.classList.remove('on');R.paused=false;endRun();});
  },true);
};
$('gpause').addEventListener('click',UI.pause);
UI.pulse=()=>{
  const e=$('hsoap');
  e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop');
};
const hs=$('hsoapv'),hadd=$('hadd'),hdep=$('hdep'),hlvl=$('hlvl'),htm=$('htm'),htf=$('htf'),hxf=$('hxf'),hdps=$('hdps');
let hudW='';
const refreshHud=()=>{
  setT(hs,fmt(S.soap));setT(hadd,'+'+fmt(R.soap));
  const left=Math.max(0,R.dur+P.tm-R.t);
  setT(htm,Math.ceil(left)+'초');
  const tw=Math.round(left/(R.dur+P.tm)*100)+'%';
  if(htf._w!==tw){htf._w=tw;htf.style.width=tw;}
  setC(htf,'tf'+(left<10?' low':''));
  const boss=R.depth%10===0;
  setT(hdep,'구역 '+R.depth+(boss?' 보스':' '+R.cleared+'/5'));
  setT(hlvl,'Lv.'+R.lvl);
  const hr=$('hrival');
  if(R.rival){const f=Math.min(1,R.t/R.dur),rd=Math.round(R.startDepth+(R.rt-R.startDepth)*Math.pow(f,.85));setT(hr,'김소장 '+rd+'F  vs  나 '+R.depth+'F');setC(hr,'hrival on');}else setC(hr,'hrival');
  const xw=Math.min(100,Math.round(R.xp/R.need*100))+'%';
  if(hxf._w!==xw){hxf._w=xw;hxf.style.width=xw;}
  setT(hdps,'초당 '+fmt(dps()));
  slotEls.forEach(e=>{
    const locked=e.k.need&&S.best<e.k.need;
    const rem=(skCd[e.k.id]||0)-RT;
    let act=false;
    if(e.k.id==='ray')act=rayEnd>RT;
    if(e.k.id==='boost')act=boostEnd>RT;
    setC(e.b,'slot'+(act?' act':(!locked&&rem<=0?' rdy':'')));
    const hh=locked?'100%':rem>0?Math.min(100,rem/e.k.cd*100)+'%':'0%';
    if(e.cd._h!==hh){e.cd._h=hh;e.cd.style.height=hh;}
    setT(e.tm,locked?'':rem>0?String(Math.ceil(rem)):'');
    setT(e.lk,locked?'구역 '+e.k.need:'');
  });
};
const refreshMain=()=>{
  setT($('mgem'),fmt(S.gem));setT($('msoap'),fmt(S.soap));setT($('mdps'),fmt(dps()));
  const mn=$('mailn');setT(mn,S.mail>0?'!':'');mn.style.display=S.mail>0?'block':'none';
  const cn=claimable(),en=$('evn');setT(en,cn>0?String(cn):'');en.style.display=cn>0?'block':'none';
  setT($('zval'),'구역 '+S.startZ);
  setT($('zbest'),'최고 구역 '+S.best);
  setT($('gobtn').querySelector('small'),rivalOn?'라이벌 대결':'제한시간 60초');
  setC($('hint'),S.runs===0?'hint on':'hint');
  tabBtns.forEach((b,i)=>setC(b,i===tab?'on':''));
  pages.forEach((p,i)=>setC(p,'pg'+(i===tab?' on':'')));
  if(tab===0){
    modeBtns.forEach(a=>setC(a[1],S.buy===a[0]?'on':''));
    DEFS.forEach((d,i)=>{
      const l=S.lv[d.k],r=rows[i],maxed=d.max!==undefined&&l>=d.max;
      setT(r.nm,SH[i]+' Lv'+l);setT(r.ds,d.desc(l));
      if(maxed){setT(r.bt,'MAX');setD(r.bt,true);setC(r.bt,'buy max');}
      else{const c=costOf(i,l);setD(r.bt,false);setT(r.bt,fmt(c));setC(r.bt,'buy'+(S.soap>=c?' can':''));}
    });
  }else if(tab===1){
    const tc=treeCost();
    let msg='성장 트리 - 반짝 '+fmt(S.gem)+'개 보유. 재건축를 해도 유지돼요. 칸을 한 번 눌러 확인, 한 번 더 눌러 해금.';
    if(sel>=0){
      const st=treeOwn(sel)?'해금됨':treeAvail(sel)?'해금 가능 (반짝 '+tc+')':'인접한 칸을 먼저 해금하세요';
      msg+='\n선택: '+TD[TT[sel%8]]+' / '+st;
    }
    setT(tinfo,msg);
    for(let i=0;i<TN;i++)setC(nodes[i],'nd'+(treeOwn(i)?' own':treeAvail(i)?' avail':'')+(i===sel?' sel':''));
  }else if(tab===2){
    const sc=sumCost();
    setT(sbox,'정령 편성 '+S.eq.length+'/3. 같은 정령을 또 뽑으면 카드가 쌓여 효과가 커져요. 소환은 자재로 합니다.');
    setT(sbtn1,'소환 x1  ('+fmt(sc)+')');
    setT(sbtn10,'소환 x10  (약 '+fmt(sc*(Math.pow(1.12,10)-1)/.12)+')');
    setD(sbtn1,S.soap<sc);setD(sbtn10,S.soap<sc);
    spRows.forEach(r=>{
      const n=S.sp[r.s.id]||0,on=S.eq.indexOf(r.s.id)>=0;
      setT(r.nm,r.s.name+(n?'  x'+n:''));
      setT(r.ds,n?r.s.fx(n):'아직 만나지 못했어요');
      setT(r.bt,on?'해제':'편성');
      setD(r.bt,!n||(!on&&S.eq.length>=3));
      r.ic.style.filter=n?'none':'grayscale(1) brightness(.4)';
    });
  }else{
    const g=sparkleGain();
    setT(pinfo,'재건축(환생): 최고 구역 15부터 가능. 지금 하면 반짝 +'+g+' (누적 '+S.sparkle+', 최고 구역 '+S.best+'). 누적 반짝 1개당 위력 +25%, 재건축 때마다 특성 1개를 고릅니다.');
    let tt='획득한 특성:',any=false;
    for(const t of TR){if(S.traits[t.id]){tt+='\n'+t.name+' x'+S.traits[t.id]+' ('+t.desc+')';any=true;}}
    if(!any)tt+=' 없음';
    setT(ptr,tt);setD(pbtn,g<1);
    setT(pbtn,armPrestige?'한 번 더 누르면 재건축 실행':'재건축 하기');
  }
};
UI.tick=()=>{
  if(mode==='main')refreshMain();
  else if(mode==='game')refreshHud();
};
const chestsEl=$('chests'),rstats=$('rstats'),rtitle=$('rtitle'),rback=$('rback'),ropen=$('ropen');
let chestList=[],prevBest=1;
const rollChest=i=>{
  const r=Math.random();
  if(i===0&&S.firstCard){S.firstCard=false;const p=pickSpirit();addCard(p.id);return {t:'sp',id:p.id};}
  if(r<.42){const v=Math.max(80,dps()*.3*goldMul()*100);S.soap+=v;return {t:'soap',v};}
  if(r<.8){const v=1+Math.floor(R.depth/25)+(Math.random()<.2?1:0);S.gem+=v;S.m.dep=Math.max(S.m.dep,R.depth);return {t:'gem',v};}
  const p=pickSpirit();addCard(p.id);return {t:'sp',id:p.id};
};
const openChest=(i)=>{
  const c=chestList[i];
  if(c.opened)return;
  c.opened=true;
  const rw=rollChest(i);
  Snd.sfx('chest');
  c.el.classList.add('open');
  while(c.el.firstChild)c.el.removeChild(c.el.firstChild);
  if(rw.t==='soap'){img(Art.icon('gold'),'cic',c.el);mk('b','','자재 '+fmt(rw.v),c.el);}
  else if(rw.t==='gem'){gemIco(c.el).classList.add('lg');mk('b','','반짝 +'+rw.v,c.el);}
  else{img(Art.spiritURL(rw.id),'cic',c.el);const s=SPI.filter(x=>x.id===rw.id)[0];mk('b','',s.name+' 카드',c.el);}
  flash(.25,'255,240,200');
  const r=c.el.getBoundingClientRect();
  confetti(r.left+r.width/2,r.top+r.height/2,24);
  save();
  if(chestList.every(x=>x.opened)){rback.disabled=false;ropen.disabled=true;}
};
UI.result=()=>{
  while(chestsEl.firstChild)chestsEl.removeChild(chestsEl.firstChild);
  chestList=[];
  const newRec=R.depth>prevBest;
  rtitle.textContent=newRec?'신기록! 구역 '+R.depth:'철거 완료!';
  if(R.rival){const win=R.depth>=R.rt;rtitle.textContent=win?'라이벌 승리!':'라이벌에게 패배';if(win){S.gem+=2;S.rw++;rtitle.textContent+=' 반짝+2';}}
  while(rstats.firstChild)rstats.removeChild(rstats.firstChild);
  [['부순 블록',R.kills],['최대 연쇄','x'+R.maxCombo],['도달 구역',R.depth],['획득 자재',fmt(R.soap)],['금빛 블록',R.gbHit]].forEach(a=>{
    const l=mk('div','rs',undefined,rstats);mk('span','',a[0],l);const bv=mk('b','',String(a[1]),l);
    const raw=typeof a[1]==='number'?a[1]:null;
    if(raw!==null&&raw>0&&a[0]!=='획득 자재'){let st=0;const iv=setInterval(()=>{st++;bv.textContent=String(Math.round(raw*Math.min(1,st/18)));if(st>=18)clearInterval(iv);},40);}
  });
  if(R.maxCombo>S.maxCombo)S.maxCombo=R.maxCombo;
  const n=3+(R.bossKills>0?1:0);
  for(let i=0;i<n;i++){
    const b=mk('button','chest',undefined,chestsEl);
    b.style.animationDelay=(i*.12)+'s';
    img(Art.icon('event'),'cic',b);mk('b','','탭해서 열기',b);
    b.addEventListener('click',()=>openChest(i));
    chestList.push({el:b,opened:false});
  }
  rback.disabled=true;ropen.disabled=false;
  go('result');
};
ropen.addEventListener('click',()=>{chestList.forEach((c,i)=>{if(!c.opened)setTimeout(()=>openChest(i),i*180);});});
rback.addEventListener('click',()=>{
  S.startZ=Math.min(S.best,Math.max(1,S.startZ));
  go('main',()=>{refreshMain();if(S.runs>=1&&!S.seenTip){S.seenTip=true;}});
});
const offline=()=>{
  const el=Math.min((Date.now()-S.t)/1000,28800);
  if(!(el>=60))return;
  const gain=dps()*.3*goldMul()*el*Math.min(.95,.5+B.o)*.35;
  if(!(gain>0))return;
  S.mail+=gain;
  const h=Math.floor(el/3600),m=Math.floor(el%3600/60);
  setTimeout(()=>openModal('보급함 도착',b=>{mk('div','box','자리를 비운 '+(h?h+'시간 ':'')+m+'분 동안 로봇이 철거했어요. 보급함에서 자재 '+fmt(gain)+'을 받을 수 있어요.',b);}),900);
};
const beginRun=()=>{
  Snd.startMusic();
  prevBest=S.best;
  go('game',()=>{
    startRun();
    updateCoinTarget();
    refreshHud();
  });
};
$('gobtn').addEventListener('click',beginRun);
const refreshTitle=()=>{
  const sv=hasSave();
  $('b-start').textContent=sv?'이어하기':'시작하기';
  $('b-new').style.display=sv?'block':'none';
};
const streakCheck=()=>{
  const k=dayKey();
  if(S.lastDay===k)return;
  const y=new Date();y.setDate(y.getDate()-1);
  const yk=y.getFullYear()+'-'+y.getMonth()+'-'+y.getDate();
  S.streak=S.lastDay===yk?S.streak+1:1;S.lastDay=k;
  const g=Math.min(5,S.streak);S.gem+=g;S.soap+=200*S.streak;save();refreshMain();
  openModal('작업 일지 '+S.streak+'일 연속!',b=>{
    const row=mk('div','stamps',undefined,b);
    for(let i=1;i<=7;i++)mk('div','stamp'+(i<=((S.streak-1)%7)+1?' on':''),String(i),row);
    mk('div','box','오늘의 보상: 반짝 +'+g+', 자재 +'+fmt(200*S.streak),b);
  });
  Snd.sfx('chest');
};
const recModal=()=>{
  openModal('내 기록',b=>{
    [['최고 구역',S.best],['총 처치',fmt(S.kills)],['작업 횟수',S.runs],['최대 연쇄','x'+S.maxCombo],['라이벌 승리',S.rw],['작업 연속',S.streak+'일'],['재건축',S.resets]].forEach(a=>{
      const l=mk('div','ml',undefined,b);mk('span','',a[0],l);mk('b','',String(a[1]),l);
    });
  });
};
const toMain=cont=>{
  Snd.startMusic();
  if(cont){const l=loadS();if(l){S=l;}}
  else{S=S0();try{localStorage.removeItem(SAVE_KEY);}catch(e){}}
  Snd.st.sfx=S.sound!==false;Snd.st.music=S.music!==false;
  recalc();dayCheck();
  if(cont)offline();
  setTimeout(streakCheck,cont?1500:0);
  save();
  go('main',()=>{
    refreshMain();
    if(S.pick)traitModal();
  });
};
const setMode=r=>{rivalOn=r;setT($('modet'),r?'라이벌':'솔로');};
$('b-start').addEventListener('click',()=>{Snd.sfx('buy');go('mode');});
$('m-back').addEventListener('click',()=>{Snd.sfx('tap');go('title',refreshTitle);});
$('m-solo').addEventListener('click',()=>{setMode(false);Snd.sfx('buy');toMain(hasSave());});
$('m-rival').addEventListener('click',()=>{setMode(true);Snd.sfx('buy');toMain(hasSave());});
$('recb').addEventListener('click',recModal);
$('modeb').addEventListener('click',()=>{setMode(!rivalOn);Snd.sfx('tap');refreshMain();});
let armNew=false;
$('b-new').addEventListener('click',()=>{
  const b=$('b-new');
  if(!armNew){armNew=true;b.textContent='한 번 더 누르면 새로 시작';setTimeout(()=>{armNew=false;b.textContent='새로 시작';},3000);return;}
  armNew=false;b.textContent='새로 시작';toMain(false);
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode!=='title')save();});
window.addEventListener('beforeunload',()=>{if(mode!=='title')save();});
$('b-start').addEventListener('pointerdown',()=>Snd.startMusic(),{once:true});
resize();ambInit();refreshTitle();recalc();
requestAnimationFrame(loop);
window.__dust={S:()=>S,R,go,toMain,beginRun,startRun,endRun,update:gameUpdate,useSkill,pickPerk,PERKS,openChest,dps,buyUp,summon,treeBuy,prestige,sparkleGain,blobs,perkEl};

document.querySelectorAll('.gemico,.soapico').forEach(e=>{const g=e.classList.contains('gemico');e.style.cssText='background:url("'+Ico.url(g?'gem':'soap')+'") center/contain no-repeat;clip-path:none;border-radius:0';});

const shareCard=()=>{
  const c=document.createElement('canvas');c.width=720;c.height=720;const g=c.getContext('2d');
  const bg=g.createLinearGradient(0,0,720,720);bg.addColorStop(0,'#ff9a4d');bg.addColorStop(.6,'#ff4d6d');bg.addColorStop(1,'#7a3cff');
  g.fillStyle=bg;g.fillRect(0,0,720,720);
  g.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<14;i++){g.beginPath();g.arc((i*97)%720,(i*181)%720,18+(i%4)*10,0,6.283);g.fill();}
  g.textAlign='center';g.fillStyle='#fff';g.font='700 34px sans-serif';g.fillText('철거 주식회사 · 오늘의 철거 인증',360,70);
  const q=g.createRadialGradient(320,250,10,360,300,150);q.addColorStop(0,'#d9fbff');q.addColorStop(.5,'#7fe8ff');q.addColorStop(1,'#2a9bc4');
  g.fillStyle=q;g.strokeStyle='#1b6a8a';g.lineWidth=8;g.beginPath();g.arc(360,300,150,0,6.283);g.fill();g.stroke();
  g.fillStyle='#fff';[[310,290],[410,290]].forEach(e=>{g.beginPath();g.arc(e[0],e[1],30,0,6.283);g.fill();});
  g.fillStyle='#1a2350';[[316,294],[416,294]].forEach(e=>{g.beginPath();g.arc(e[0],e[1],15,0,6.283);g.fill();});
  g.strokeStyle='#1a2350';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(320,350);g.quadraticCurveTo(360,390,400,350);g.stroke();
  g.fillStyle='#fff';g.font='700 92px sans-serif';g.fillText('구역 '+R.depth,360,520);
  g.font='700 38px sans-serif';g.fillText('블록 '+R.kills+'개 · 최대 연쇄 x'+R.maxCombo,360,580);
  g.font='700 34px sans-serif';g.fillStyle='#ffe27a';g.fillText('나는 60초 만에 이만큼 부쉈다. 너는?',360,660);
  return c;
};
$('rshare').addEventListener('click',()=>{
  Snd.sfx('tap');
  shareCard().toBlob(b=>{
    if(!b)return;
    const f=new File([b],'dustinc.png',{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'철거 주식회사'}).catch(()=>{});return;}
    const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='dustinc.png';document.body.appendChild(a);a.click();document.body.removeChild(a);
  });
});
