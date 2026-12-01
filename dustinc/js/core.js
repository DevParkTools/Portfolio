const SAVE_KEY='dustinc_v3';
const UNITS=['','K','M','B','T','aa','ab','ac','ad','ae','af','ag','ah','ai','aj','ak'];
const fmt=n=>{
  if(!isFinite(n))return '∞';
  if(n<1000)return n<10?n.toFixed(1).replace(/\.0$/,''):String(Math.floor(n));
  const e=Math.floor(Math.log10(n)/3);
  if(e>=UNITS.length)return n.toExponential(2).replace('e+','e');
  const v=n/Math.pow(1000,e);
  return v.toFixed(v<10?2:v<100?1:0)+UNITS[e];
};
const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate();};
const S0=()=>({soap:150,gem:0,best:1,startZ:1,sparkle:0,resets:0,kills:0,summons:0,runs:0,mail:0,pick:false,firstCard:true,streak:0,lastDay:'',rw:0,maxCombo:0,
  lv:{pow:0,rate:0,multi:0,crit:0,gold:0,combo:0},tree:[],sp:{},eq:[],traits:{},
  m:{day:'',kill:0,sum:0,dep:1,got:[]},t:Date.now(),buy:1,sound:true,music:true});
const SPI=[
  {id:'bub',name:'망치 요정',r:1,w:30,fx:n=>'위력 +'+(n*15)+'%'},
  {id:'owl',name:'안전모 부엉이',r:1,w:25,fx:n=>'타격 속도 +'+(n*.15).toFixed(2)},
  {id:'whale',name:'굴착 고래',r:2,w:20,fx:n=>'자재 +'+(n*12)+'%'},
  {id:'fox',name:'렌치 여우',r:2,w:13,fx:n=>'급소 확률 +'+n+'%'},
  {id:'dragon',name:'크레인 용',r:3,w:8,fx:n=>'연쇄 효율 +'+(n*.4).toFixed(1)+'%'},
  {id:'ele',name:'불도저 코끼리',r:4,w:4,fx:n=>'보급 효율 +'+(n*3)+'%'}
];
const SPW=SPI.reduce((a,s)=>a+s.w,0);
const TR=[
  {id:'fx',name:'해머 폭주',desc:'위력 x1.3'},
  {id:'gd',name:'황금 헬멧',desc:'자재 x1.3'},
  {id:'sp',name:'연타 장인',desc:'타격 속도 +0.5'},
  {id:'lu',name:'행운 벽돌',desc:'재건축 반짝 +1'}
];
const TT=['pow','gold','rate','crit','pow','gold','combo','pow'];
const TD={pow:'위력 x1.3',gold:'자재 x1.25',rate:'타격 속도 +0.3',crit:'급소 확률 +2%',combo:'연쇄 효율 +1%'};
const TCOLS=5,TN=20;
const SK=[
  {id:'bomb',name:'다이너마이트',cd:12},
  {id:'ray',name:'레이저 절단',cd:25,dur:6},
  {id:'rain',name:'철근 비',cd:30},
  {id:'boost',name:'부스터',cd:40,dur:8},
  {id:'mop',name:'철거 크레인',cd:20,need:15}
];
const MS=[
  {k:'kill',name:'블록 200개 철거',goal:200,gem:1,val:s=>s.m.kill},
  {k:'sum',name:'정령 5회 소환',goal:5,gem:1,val:s=>s.m.sum},
  {k:'dep',name:'구역 20 도달',goal:20,gem:2,val:s=>s.m.dep}
];
const DEFS=[
  {k:'pow',name:'망치 강도',base:10,g:1.15,desc:l=>'망치 위력 '+fmt(dmgOf(l))},
  {k:'rate',name:'타격 속도',base:25,g:1.2,max:80,desc:l=>'초당 '+rateOf(l).toFixed(1)+'발'},
  {k:'multi',name:'해머 개수',base:150,g:4,max:5,desc:l=>'한 번에 '+multiOf(l)+'발'},
  {k:'crit',name:'급소 타격',base:80,g:1.25,max:50,desc:l=>'급소(3배) 확률 '+Math.round((.05+l*.01)*100)+'%'},
  {k:'gold',name:'철거 수당',base:50,g:1.3,desc:l=>'자재 획득 x'+goldOf(l).toFixed(1)},
  {k:'combo',name:'연타 코치',base:300,g:1.35,max:30,desc:l=>'연쇄당 위력 +'+((.02+l*.004)*100).toFixed(1)+'%'}
];
const PERKS=[
  {id:'d',ic:'pow',name:'망치 강화',desc:'위력 x1.35',ap:p=>{p.d*=1.35;}},
  {id:'r',ic:'rate',name:'고속 타격',desc:'타격 속도 +0.8',ap:p=>{p.r+=.8;}},
  {id:'m',ic:'multi',name:'쌍발 노즐',desc:'한 번에 +1발',ap:p=>{p.m+=1;}},
  {id:'c',ic:'crit',name:'급소 훈련',desc:'급소 확률 +10%',ap:p=>{p.c+=.1;}},
  {id:'g',ic:'gold',name:'자재 자석',desc:'자재 x1.4',ap:p=>{p.g*=1.4;}},
  {id:'cb',ic:'combo',name:'연쇄 증폭',desc:'연쇄당 위력 +1.5%',ap:p=>{p.cb+=.015;}},
  {id:'ex',ic:'bomb',name:'폭발 해머',desc:'처치 시 주변에 폭발',ap:p=>{p.ex+=1;}},
  {id:'gb',ic:'event',name:'금빛 블록 사냥',desc:'금빛 블록 더 자주, 더 크게',ap:p=>{p.gb+=1;}},
  {id:'tm',ic:'rate',name:'연장 근무',desc:'제한 시간 +8초',ap:p=>{p.tm+=8;}}
];
const B={d:1,g:1,r:0,c:0,cb:0,o:0};
const P={d:1,r:0,m:0,c:0,g:1,cb:0,ex:0,gb:0,tm:0};
const resetP=()=>{P.d=1;P.r=0;P.m=0;P.c=0;P.g=1;P.cb=0;P.ex=0;P.gb=0;P.tm=0;};
const loadS=()=>{
  try{
    const j=localStorage.getItem(SAVE_KEY);
    if(j){
      const o=JSON.parse(j),m=Object.assign(S0(),o);
      m.lv=Object.assign(S0().lv,o.lv||{});
      m.m=Object.assign(S0().m,o.m||{});
      m.sp=Object.assign({},o.sp||{});
      m.traits=Object.assign({},o.traits||{});
      m.tree=Array.isArray(o.tree)?o.tree.filter(i=>i>=0&&i<TN):[];
      m.eq=Array.isArray(o.eq)?o.eq.filter(id=>m.sp[id]>0).slice(0,3):[];
      ['soap','gem','sparkle','best','startZ','t','mail','kills','summons','runs'].forEach(k=>{if(!isFinite(m[k])||m[k]<0)m[k]=S0()[k];});
      if(m.startZ<1||m.startZ>m.best)m.startZ=1;
      return m;
    }
  }catch(e){}
  return null;
};
let S=S0();
const hasSave=()=>{try{return !!localStorage.getItem(SAVE_KEY);}catch(e){return false;}};
const save=()=>{S.t=Date.now();try{localStorage.setItem(SAVE_KEY,JSON.stringify(S));}catch(e){}};
const recalc=()=>{
  let d=1,g=1,r=0,c=0,cb=0,o=0;
  for(const i of S.tree){
    const t=TT[i%8];
    if(t==='pow')d*=1.3;else if(t==='gold')g*=1.25;else if(t==='rate')r+=.3;else if(t==='crit')c+=.02;else cb+=.01;
  }
  d*=Math.pow(1.3,S.traits.fx||0);g*=Math.pow(1.3,S.traits.gd||0);r+=.5*(S.traits.sp||0);
  for(const id of S.eq){
    const n=S.sp[id]||0;
    if(id==='bub')d*=1+.15*n;else if(id==='owl')r+=.15*n;else if(id==='whale')g*=1+.12*n;
    else if(id==='fox')c+=.01*n;else if(id==='dragon')cb+=.004*n;else if(id==='ele')o+=.03*n;
  }
  B.d=d;B.g=g;B.r=r;B.c=c;B.cb=cb;B.o=o;
};
const dmgOf=l=>(1+l)*Math.pow(1.05,l);
const rateOf=l=>Math.min(10,2+l*.1);
const multiOf=l=>1+l;
const goldOf=l=>1+l*.1;
const pMult=()=>1+S.sparkle*.25;
const hpOf=d=>6*Math.pow(1.22,d-1)*(d%10===0?6:1);
const goldMul=()=>goldOf(S.lv.gold)*B.g*P.g;
const rewardOf=hp=>hp*.3*goldMul();
const critC=()=>Math.min(.85,.05+S.lv.crit*.01+B.c+P.c);
const multiN=()=>Math.min(8,multiOf(S.lv.multi)+P.m);
let rayEnd=0,boostEnd=0,RT=0;
const rate=()=>(rateOf(S.lv.rate)+B.r+P.r)*(rayEnd>RT?2:1);
const shotBase=()=>dmgOf(S.lv.pow)*pMult()*B.d*P.d*(boostEnd>RT?2:1);
const dps=()=>shotBase()*(1+critC()*2)*rate()*multiN();
const sparkleGain=()=>{const g=Math.max(0,Math.floor(S.best/5)-2);return g>0?g+(S.traits.lu||0):0;};
const costOf=(i,l)=>DEFS[i].base*Math.pow(DEFS[i].g,l);
const sumCost=()=>200*Math.pow(1.12,S.summons);
const treeCost=()=>1+Math.floor(S.tree.length*.8);
const treeOwn=i=>S.tree.indexOf(i)>=0;
const treeAvail=i=>{
  if(treeOwn(i))return false;
  if(!S.tree.length)return i===2;
  const r=Math.floor(i/TCOLS),c=i%TCOLS;
  if(r>0&&treeOwn(i-TCOLS))return true;
  if(r<TN/TCOLS-1&&treeOwn(i+TCOLS))return true;
  if(c>0&&treeOwn(i-1))return true;
  if(c<TCOLS-1&&treeOwn(i+1))return true;
  return false;
};
const buyUp=i=>{
  const d=DEFS[i];let n=0;
  while(n<S.buy&&(d.max===undefined||S.lv[d.k]<d.max)){
    const c=costOf(i,S.lv[d.k]);
    if(S.soap<c)break;
    S.soap-=c;S.lv[d.k]++;n++;
  }
  return n;
};
const treeBuy=i=>{
  if(!treeAvail(i)||S.gem<treeCost())return false;
  S.gem-=treeCost();S.tree.push(i);recalc();return true;
};
const pickSpirit=()=>{
  let x=Math.random()*SPW,pick=SPI[0];
  for(const s of SPI){x-=s.w;if(x<0){pick=s;break;}}
  return pick;
};
const addCard=id=>{
  S.sp[id]=(S.sp[id]||0)+1;
  if(S.eq.length<3&&S.eq.indexOf(id)<0)S.eq.push(id);
  recalc();
};
const summon=n=>{
  const got={};let c=0;
  for(let k=0;k<n;k++){
    const cost=sumCost();
    if(S.soap<cost)break;
    S.soap-=cost;
    const p=pickSpirit();
    addCard(p.id);
    S.summons++;S.m.sum++;c++;
    got[p.id]=(got[p.id]||0)+1;
  }
  return c?got:0;
};
const dayCheck=()=>{const k=dayKey();if(S.m.day!==k)S.m={day:k,kill:0,sum:0,dep:S.best,got:[]};};
const claimable=()=>{let n=0;for(const m of MS)if(m.val(S)>=m.goal&&S.m.got.indexOf(m.k)<0)n++;return n;};
