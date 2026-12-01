const Snd=(()=>{
  let ac=null,master=null,lastT=0,musicTimer=0,step=0;
  const st={sfx:true,music:true,mode:'title'};
  const get=()=>{
    if(!ac){
      try{ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.6;master.connect(ac.destination);}catch(e){ac=null;}
    }
    if(ac&&ac.state==='suspended')ac.resume();
    return ac;
  };
  const tone=(f,d,type,vol,slide,delay)=>{
    const a=get();if(!a)return;
    const t=a.currentTime+(delay||0);
    const o=a.createOscillator(),g=a.createGain();
    o.type=type||'sine';o.frequency.setValueAtTime(f,t);
    if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t+d);
    g.gain.setValueAtTime(vol||.08,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02);
  };
  const lim=ms=>{const n=performance.now();if(n-lastT<ms)return false;lastT=n;return true;};
  const sfx=(name)=>{
    if(!st.sfx)return;
    if(name==='pop'){if(lim(45))tone(520+Math.random()*320,.09,'sine',.07,1.6);}
    else if(name==='crit'){if(lim(45)){tone(900,.1,'triangle',.08,1.5);tone(1350,.14,'sine',.06,1.2,.04);}}
    else if(name==='kill'){if(lim(30)){tone(300+Math.random()*120,.12,'square',.04,2.2);tone(900,.1,'sine',.05,1.4,.03);}}
    else if(name==='coin'){tone(1200+Math.random()*300,.07,'sine',.04,1.3);}
    else if(name==='tap'){tone(420,.05,'sine',.05,.7);}
    else if(name==='buy'){tone(520,.07,'triangle',.07);tone(780,.1,'triangle',.07,1,.06);}
    else if(name==='no'){tone(180,.12,'sawtooth',.05,.7);}
    else if(name==='skill'){tone(200,.3,'sawtooth',.07,3);tone(600,.25,'sine',.06,2,.05);}
    else if(name==='level'){[523,659,784,1047,1319].forEach((f,i)=>tone(f,.18,'triangle',.08,1,i*.07));}
    else if(name==='boss'){tone(110,.7,'sawtooth',.1,.6);tone(112,.7,'square',.06,.6,.02);tone(220,.5,'sawtooth',.05,.5,.35);}
    else if(name==='clear'){[392,523,659,784,1047,1319].forEach((f,i)=>tone(f,.25,'triangle',.08,1,i*.08));}
    else if(name==='chest'){tone(300,.15,'square',.06,2);tone(600,.2,'triangle',.08,1.5,.08);tone(1200,.3,'sine',.07,1.2,.16);}
    else if(name==='whoosh'){tone(300,.25,'sine',.05,3);}
    else if(name==='combo'){tone(660,.08,'triangle',.07);tone(990,.12,'triangle',.07,1,.07);}
  };
  const SC=[0,2,4,7,9,12,14,16];
  const tick=()=>{
    if(!st.music||!ac)return;
    const fast=st.mode==='game';
    const base=st.mode==='title'?196:st.mode==='main'?220:233;
    const deg=SC[Math.floor(Math.random()*SC.length)];
    if(step%2===0)tone(base*Math.pow(2,deg/12),.32,'triangle',.028,1);
    if(step%4===0)tone(base/2*Math.pow(2,[0,0,5,7][Math.floor(step/4)%4]/12),.5,'sine',.045,1);
    if(fast&&step%2===1)tone(90,.08,'square',.02,.5);
    step++;
  };
  const startMusic=()=>{
    if(musicTimer)return;
    get();
    musicTimer=setInterval(tick,300);
  };
  const setMode=m=>{st.mode=m;};
  return {sfx,st,startMusic,setMode,get};
})();
