const Art=(()=>{
  const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
  const sh=(h,k)=>{
    const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;
    const f=k<0?0:255,t=Math.abs(k);
    r=Math.round((f-r)*t+r);g=Math.round((f-g)*t+g);b=Math.round((f-b)*t+b);
    return 'rgb('+r+','+g+','+b+')';
  };
  const rad=(g,x,y,r,c0,c1,x1,y1)=>{
    const q=g.createRadialGradient(x,y,0,x1===undefined?x:x1,y1===undefined?y:y1,r);
    q.addColorStop(0,c0);q.addColorStop(1,c1);return q;
  };
  const rr=(g,x,y,w,h,r)=>{
    g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();
  };
  const circ=(g,x,y,r,f,s,lw)=>{
    g.beginPath();g.arc(x,y,r,0,6.2832);
    if(f){g.fillStyle=f;g.fill();}
    if(s){g.strokeStyle=s;g.lineWidth=lw||2;g.stroke();}
  };
  const eye=(g,x,y,r,dx,dy)=>{
    circ(g,x,y,r,'#fff','#222',r*.12);
    circ(g,x+(dx||0)*r,y+(dy||.2)*r,r*.55,'#151515');
    circ(g,x+(dx||0)*r-r*.18,y+(dy||.2)*r-r*.2,r*.18,'#fff');
  };
  const PAL=['#9a8878','#6fae5a','#6a8fb8','#9a5fc0'];
  const BGP=[['#1d4e7a','#0b1c33'],['#1c5a4f','#0a2420'],['#3a4a78','#141a33'],['#59337a','#1a0f2e'],['#2a1d5e','#0a0f2a']];
  const cache={};
  const blob=(z,boss,flash)=>{
    const key='b'+z+(boss?'B':'n')+(flash?'F':'');
    if(cache[key])return cache[key];
    const S=boss?256:160,c=mkc(S,S),g=c.getContext('2d');
    const base=PAL[z],cx=S/2,cy=S*.54,R=S*.36;
    g.lineJoin='round';
    if(z===0){for(let i=0;i<12;i++){const a=-3.14+i/11*3.14;circ(g,cx+Math.cos(a)*R*.95,cy+Math.sin(a)*R*.95,R*.2,sh(base,-.1));}}
    if(z===3){g.fillStyle='#4b2a66';g.strokeStyle='#2a1440';g.lineWidth=S*.02;
      for(const s of[-1,1]){g.beginPath();g.moveTo(cx+s*R*.35,cy-R*.8);g.lineTo(cx+s*R*.75,cy-R*1.5);g.lineTo(cx+s*R*.85,cy-R*.6);g.closePath();g.fill();g.stroke();}}
    g.beginPath();
    for(let i=0;i<=28;i++){
      const a=i/28*6.2832,r=R*(1+.05*Math.sin(a*5)+.04*Math.cos(a*3));
      const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.96;
      if(i)g.lineTo(x,y);else g.moveTo(x,y);
    }
    g.closePath();
    g.fillStyle=rad(g,cx-R*.3,cy-R*.4,R*1.6,sh(base,.45),sh(base,-.35),cx-R*.1,cy);
    g.fill();g.strokeStyle=sh(base,-.65);g.lineWidth=S*.03;g.stroke();
    if(z===1){for(let i=0;i<5;i++){const a=i*1.3+.4;circ(g,cx+Math.cos(a)*R*.55,cy+Math.sin(a)*R*.5+R*.2,R*.1,sh(base,-.3),sh(base,.5),2);}}
    if(z===2){for(let i=-1;i<=1;i++){g.fillStyle=sh(base,-.1);g.beginPath();g.ellipse(cx+i*R*.5,cy+R*.95,R*.1,R*.2+Math.abs(i)*0,0,0,6.2832);g.fill();}}
    g.fillStyle='rgba(255,255,255,.55)';
    g.beginPath();g.ellipse(cx-R*.42,cy-R*.55,R*.22,R*.12,-.6,0,6.2832);g.fill();
    const er=R*.24;
    eye(g,cx-R*.36,cy-R*.1,er,.1,.25);eye(g,cx+R*.36,cy-R*.1,er,-.1,.25);
    g.strokeStyle='#151515';g.lineWidth=S*.025;g.lineCap='round';
    if(boss||z===3){g.beginPath();g.moveTo(cx-R*.7,cy-R*.5);g.lineTo(cx-R*.12,cy-R*.3);g.moveTo(cx+R*.7,cy-R*.5);g.lineTo(cx+R*.12,cy-R*.3);g.stroke();}
    if(boss||z===3||z===2){
      g.fillStyle='#2a0f1a';g.beginPath();g.ellipse(cx,cy+R*.5,R*.45,R*.22,0,0,6.2832);g.fill();
      g.fillStyle='#fff';for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(cx+i*R*.17-R*.07,cy+R*.32);g.lineTo(cx+i*R*.17+R*.07,cy+R*.32);g.lineTo(cx+i*R*.17,cy+R*.5);g.fill();}
    }else if(z===1){g.fillStyle='#2a0f1a';g.beginPath();g.ellipse(cx,cy+R*.48,R*.2,R*.15,0,0,6.2832);g.fill();g.fillStyle='#ff7a8a';g.beginPath();g.ellipse(cx,cy+R*.55,R*.12,R*.07,0,0,6.2832);g.fill();}
    else{g.beginPath();g.arc(cx,cy+R*.28,R*.28,.15,3,false);g.stroke();}
    if(boss){
      g.fillStyle='#ffd23d';g.strokeStyle='#8a5a00';g.lineWidth=S*.02;
      g.beginPath();g.moveTo(cx-R*.6,cy-R*.85);g.lineTo(cx-R*.55,cy-R*1.35);g.lineTo(cx-R*.2,cy-R*1.0);g.lineTo(cx,cy-R*1.5);g.lineTo(cx+R*.2,cy-R*1.0);g.lineTo(cx+R*.55,cy-R*1.35);g.lineTo(cx+R*.6,cy-R*.85);g.closePath();g.fill();g.stroke();
      circ(g,cx,cy-R*1.1,R*.08,'#ff4f7a');
    }
    if(flash){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,255,255,.88)';g.fillRect(0,0,S,S);}
    cache[key]=c;return c;
  };
  const robot=()=>{
    if(cache.robot)return cache.robot;
    const S=180,c=mkc(S,S),g=c.getContext('2d');
    g.lineJoin='round';
    for(const x of[58,122]){circ(g,x,150,19,'#2a3140','#0d1118',3);circ(g,x,150,8,'#5b6a85');}
    circ(g,90,30,9,rad(g,90,30,12,'#fff7a0','#ff9a1f'),'#8a5a00',2);
    g.strokeStyle='#0a4f63';g.lineWidth=5;g.beginPath();g.moveTo(90,39);g.lineTo(90,56);g.stroke();
    rr(g,30,52,120,92,28);
    g.fillStyle=rad(g,70,70,150,'#7af0ff','#15849c',90,110);g.fill();g.strokeStyle='#0a4f63';g.lineWidth=5;g.stroke();
    rr(g,44,64,92,52,18);g.fillStyle='#0d1c2e';g.fill();g.strokeStyle='#073447';g.lineWidth=3;g.stroke();
    for(const x of[70,110]){
      g.fillStyle='rgba(60,240,255,.35)';g.beginPath();g.arc(x,90,17,0,6.2832);g.fill();
      g.strokeStyle='#4ff4ff';g.lineWidth=6;g.lineCap='round';g.beginPath();g.arc(x,92,10,3.5,5.9);g.stroke();
    }
    circ(g,52,106,6,'rgba(255,120,170,.8)');circ(g,128,106,6,'rgba(255,120,170,.8)');
    rr(g,62,124,56,14,7);g.fillStyle='#e9fbff';g.fill();
    g.fillStyle='#3ec5da';for(let i=0;i<3;i++)g.fillRect(72+i*14,128,8,6);
    g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(62,62,26,8,-.3,0,6.2832);g.fill();
    for(const x of[24,156])circ(g,x,100,11,rad(g,x-3,96,14,'#9af5ff','#15849c'),'#0a4f63',3);
    cache.robot=c;return c;
  };
  const nozzle=()=>{
    if(cache.noz)return cache.noz;
    const c=mkc(56,86),g=c.getContext('2d');
    rr(g,14,10,28,66,10);
    const q=g.createLinearGradient(14,0,42,0);q.addColorStop(0,'#cfd8e8');q.addColorStop(.5,'#8d9bb8');q.addColorStop(1,'#4a566e');
    g.fillStyle=q;g.fill();g.strokeStyle='#1e2638';g.lineWidth=3;g.stroke();
    rr(g,10,4,36,18,8);g.fillStyle=rad(g,28,10,24,'#9ff8ff','#1aa3bd');g.fill();g.strokeStyle='#0a4f63';g.stroke();
    circ(g,28,13,5,'#fff');
    cache.noz=c;return c;
  };
  const spiritFns={
    bub:g=>{
      circ(g,64,70,38,rad(g,52,56,64,'rgba(255,255,255,.95)','rgba(120,200,255,.75)',64,70),'#5aa8e0',3);
      g.fillStyle='rgba(255,255,255,.9)';
      for(const s of[-1,1]){g.beginPath();g.ellipse(64+s*44,52,16,26,s*.5,0,6.2832);g.fill();g.strokeStyle='#8cc8f0';g.lineWidth=2;g.stroke();}
      eye(g,52,66,8,.1);eye(g,76,66,8,-.1);
      g.strokeStyle='#2a5a8a';g.lineWidth=3;g.lineCap='round';g.beginPath();g.arc(64,80,8,.2,2.9);g.stroke();
      circ(g,64,22,5,'#ffe27a','#c89a1a',2);
    },
    owl:g=>{
      circ(g,64,72,40,rad(g,50,56,70,'#c79a6a','#6e4a2a',64,76),'#3a2414',3);
      g.fillStyle='#6e4a2a';for(const s of[-1,1]){g.beginPath();g.moveTo(64+s*20,40);g.lineTo(64+s*34,18);g.lineTo(64+s*38,48);g.fill();}
      circ(g,64,86,22,'#f4e3c4');
      eye(g,48,64,15,.1,.1);eye(g,80,64,15,-.1,.1);
      g.fillStyle='#ffb020';g.beginPath();g.moveTo(58,78);g.lineTo(70,78);g.lineTo(64,92);g.fill();
      g.strokeStyle='#8a5a2a';g.lineWidth=3;for(let i=0;i<3;i++){g.beginPath();g.arc(64,96+i*7,8,.3,2.8);g.stroke();}
    },
    whale:g=>{
      g.fillStyle=rad(g,50,60,80,'#8fd0ff','#2f78c4',64,76);
      g.beginPath();g.ellipse(60,76,46,34,0,0,6.2832);g.fill();g.strokeStyle='#1d4f8a';g.lineWidth=3;g.stroke();
      g.beginPath();g.moveTo(98,70);g.lineTo(122,44);g.lineTo(120,84);g.closePath();g.fill();g.stroke();
      g.fillStyle='#e6f6ff';g.beginPath();g.ellipse(58,92,32,14,0,0,3.1416);g.fill();
      eye(g,40,68,9,.2);
      g.strokeStyle='#bfe6ff';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(52,40);g.lineTo(52,22);g.moveTo(52,22);g.lineTo(42,14);g.moveTo(52,22);g.lineTo(62,14);g.stroke();
      circ(g,30,82,4,'rgba(255,120,170,.8)');
    },
    fox:g=>{
      g.fillStyle='#ff8a2a';g.strokeStyle='#7a3a08';g.lineWidth=3;
      g.beginPath();g.moveTo(24,50);g.lineTo(30,14);g.lineTo(54,38);g.closePath();g.fill();g.stroke();
      g.beginPath();g.moveTo(104,50);g.lineTo(98,14);g.lineTo(74,38);g.closePath();g.fill();g.stroke();
      circ(g,64,70,38,rad(g,52,54,70,'#ffb060','#d8601a',64,76),'#7a3a08',3);
      g.fillStyle='#fff3e0';g.beginPath();g.moveTo(26,76);g.lineTo(64,102);g.lineTo(102,76);g.lineTo(64,64);g.closePath();g.fill();
      eye(g,48,66,8,.1);eye(g,80,66,8,-.1);
      circ(g,64,86,5,'#2a1208');
      g.strokeStyle='#8a5a2a';g.lineWidth=6;g.beginPath();g.moveTo(104,104);g.lineTo(116,70);g.stroke();
      g.fillStyle='#4aa3ff';g.beginPath();g.ellipse(116,66,12,8,.5,0,6.2832);g.fill();
    },
    dragon:g=>{
      g.fillStyle='#d8402a';g.strokeStyle='#5a1408';g.lineWidth=3;
      for(const s of[-1,1]){g.beginPath();g.moveTo(64+s*30,60);g.lineTo(64+s*60,24);g.lineTo(64+s*56,70);g.closePath();g.fill();g.stroke();}
      circ(g,64,74,36,rad(g,52,58,70,'#ff8a6a','#b82a18',64,80),'#5a1408',3);
      g.fillStyle='#ffd23d';for(const s of[-1,1]){g.beginPath();g.moveTo(64+s*14,40);g.lineTo(64+s*22,18);g.lineTo(64+s*28,44);g.fill();}
      eye(g,50,68,8,.1);eye(g,78,68,8,-.1);
      circ(g,56,88,3,'#2a0808');circ(g,72,88,3,'#2a0808');
      g.strokeStyle='#ffd23d';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(100,112);g.lineTo(118,84);g.stroke();
      g.fillStyle='#b8793a';g.beginPath();g.moveTo(112,92);g.lineTo(128,72);g.lineTo(122,98);g.fill();
    },
    ele:g=>{
      circ(g,36,68,24,'#9aa6bd','#4a566e',3);circ(g,92,68,24,'#9aa6bd','#4a566e',3);
      circ(g,64,72,38,rad(g,52,56,70,'#d0d8ea','#6a7894',64,76),'#3a465e',3);
      eye(g,50,64,8,.1);eye(g,78,64,8,-.1);
      g.strokeStyle='#8a97b3';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(64,76);g.quadraticCurveTo(64,106,84,104);g.stroke();
      rr(g,78,98,26,14,5);g.fillStyle='#e0503d';g.fill();g.strokeStyle='#5a1a10';g.lineWidth=3;g.stroke();
      circ(g,36,82,4,'rgba(255,120,170,.7)');circ(g,92,82,4,'rgba(255,120,170,.7)');
    }
  };
  const spirit=id=>{
    const k='s'+id;
    if(cache[k])return cache[k];
    const c=mkc(128,128),g=c.getContext('2d');g.lineJoin='round';
    spiritFns[id](g);
    cache[k]=c;return c;
  };
  const bubble=crit=>{
    const k='bub'+crit;
    if(cache[k])return cache[k];
    const c=mkc(64,64),g=c.getContext('2d');
    const col=crit?['255,226,120','255,170,40']:['190,240,255','60,170,255'];
    g.fillStyle=rad(g,32,32,30,'rgba('+col[0]+',.15)','rgba('+col[1]+',.85)');
    g.beginPath();g.arc(32,32,29,0,6.2832);g.fill();
    g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=3;g.stroke();
    g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.ellipse(22,20,9,5,-.6,0,6.2832);g.fill();
    cache[k]=c;return c;
  };
  const coin=()=>{
    if(cache.coin)return cache.coin;
    const c=mkc(48,48),g=c.getContext('2d');
    circ(g,24,24,21,rad(g,18,16,34,'#fff2a0','#e69a10',24,26),'#8a5a00',3);
    circ(g,24,24,13,null,'#b87408',2.5);
    g.fillStyle='#b87408';g.font='bold 18px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('B',24,25);
    cache.coin=c;return c;
  };
  const GL={
    pow:g=>{g.beginPath();g.moveTo(36,12);g.bezierCurveTo(52,32,56,40,56,46);g.arc(36,46,20,0,3.1416);g.bezierCurveTo(16,40,20,32,36,12);g.fill();},
    rate:g=>{g.beginPath();g.moveTo(40,10);g.lineTo(20,40);g.lineTo(34,40);g.lineTo(30,62);g.lineTo(54,30);g.lineTo(40,30);g.closePath();g.fill();},
    multi:g=>{for(const x of[20,36,52]){g.beginPath();g.arc(x,40,7,0,6.2832);g.fill();g.fillRect(x-4,16,8,18);}},
    crit:g=>{g.beginPath();g.moveTo(36,8);g.quadraticCurveTo(38,34,64,36);g.quadraticCurveTo(38,38,36,64);g.quadraticCurveTo(34,38,8,36);g.quadraticCurveTo(34,34,36,8);g.fill();},
    gold:g=>{g.beginPath();g.arc(36,36,22,0,6.2832);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(36,36,13,0,6.2832);g.fill();g.fillRect(33,24,6,24);g.globalCompositeOperation='source-over';},
    combo:g=>{g.lineWidth=8;g.lineCap='round';g.strokeStyle='#fff';for(const [x,y] of[[28,28],[44,44]]){rr(g,x-14,y-9,28,18,9);g.stroke();}},
    bomb:g=>{g.beginPath();g.arc(34,42,20,0,6.2832);g.fill();g.lineWidth=5;g.strokeStyle='#fff';g.beginPath();g.moveTo(44,26);g.quadraticCurveTo(52,14,58,16);g.stroke();g.fillStyle='#ffe27a';g.beginPath();g.arc(58,16,6,0,6.2832);g.fill();},
    ray:g=>{g.save();g.translate(36,36);g.rotate(-.7);g.fillRect(-6,-28,12,56);g.beginPath();g.arc(0,-28,12,0,6.2832);g.fill();g.beginPath();g.arc(0,28,9,0,6.2832);g.fill();g.restore();},
    rain:g=>{for(const [x,y] of[[22,26],[44,20],[34,46]]){g.beginPath();g.moveTo(x,y-10);g.quadraticCurveTo(x+10,y+4,x,y+10);g.quadraticCurveTo(x-10,y+4,x,y-10);g.fill();}},
    boost:g=>{g.lineWidth=8;g.lineCap='round';g.lineJoin='round';g.strokeStyle='#fff';for(const y of[44,26]){g.beginPath();g.moveTo(18,y+8);g.lineTo(36,y-10);g.lineTo(54,y+8);g.stroke();}},
    mop:g=>{g.lineWidth=7;g.lineCap='round';g.strokeStyle='#fff';g.beginPath();g.moveTo(46,10);g.lineTo(28,44);g.stroke();g.beginPath();g.moveTo(14,48);g.lineTo(44,48);g.lineTo(50,62);g.lineTo(10,62);g.closePath();g.fill();},
    mail:g=>{rr(g,10,18,52,38,6);g.fill();g.strokeStyle='#3a4f8a';g.lineWidth=4;g.beginPath();g.moveTo(12,22);g.lineTo(36,42);g.lineTo(60,22);g.stroke();},
    event:g=>{g.fillRect(14,28,44,30);g.fillRect(10,20,52,12);g.fillStyle='#ff4f7a';g.fillRect(32,20,8,38);},
    tree:g=>{g.lineWidth=5;g.strokeStyle='#fff';g.beginPath();g.moveTo(36,18);g.lineTo(18,54);g.moveTo(36,18);g.lineTo(54,54);g.moveTo(18,54);g.lineTo(54,54);g.stroke();for(const [x,y] of[[36,16],[18,54],[54,54]]){g.beginPath();g.arc(x,y,9,0,6.2832);g.fill();}},
    paw:g=>{g.beginPath();g.ellipse(36,46,16,13,0,0,6.2832);g.fill();for(const [x,y] of[[16,32],[28,20],[44,20],[56,32]]){g.beginPath();g.arc(x,y,7,0,6.2832);g.fill();}},
    cycle:g=>{g.lineWidth=8;g.lineCap='round';g.strokeStyle='#fff';g.beginPath();g.arc(36,36,20,.4,5.2);g.stroke();g.beginPath();g.moveTo(54,14);g.lineTo(58,36);g.lineTo(38,30);g.closePath();g.fill();},
    clean:g=>{g.beginPath();g.arc(28,40,14,0,6.2832);g.fill();g.beginPath();g.arc(48,32,10,0,6.2832);g.fill();g.beginPath();g.arc(42,52,8,0,6.2832);g.fill();}
  };
  const IC={pow:'#ff8a3d',rate:'#3da9ff',multi:'#a56bff',crit:'#e0a800',gold:'#e08a10',combo:'#ff4f7a',bomb:'#e0503d',ray:'#20c58a',rain:'#3aa8ff',boost:'#ff9a10',mop:'#ff5fb8',mail:'#5aa0ff',event:'#ff6b6b',tree:'#5a7bd6',paw:'#9a6bff',cycle:'#20b8c8',clean:'#3aa8ff'};
  const icon=name=>{
    const k='i'+name;
    if(cache[k])return cache[k];
    const c=mkc(72,72),g=c.getContext('2d');
    rr(g,3,3,66,66,16);
    const q=g.createLinearGradient(0,0,0,72);q.addColorStop(0,sh(IC[name],.35));q.addColorStop(1,sh(IC[name],-.25));
    g.fillStyle=q;g.fill();g.strokeStyle=sh(IC[name],-.6);g.lineWidth=3;g.stroke();
    g.save();g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=4;g.shadowOffsetY=2;g.fillStyle='#fff';
    GL[name](g);g.restore();
    g.fillStyle='rgba(255,255,255,.22)';rr(g,7,6,58,22,12);g.fill();
    cache[k]=c.toDataURL();return cache[k];
  };
  const spiritURL=id=>{const k='su'+id;if(!cache[k])cache[k]=spirit(id).toDataURL();return cache[k];};
  const bg=(z,W,H,dpr)=>{
    const k='bg'+z+'_'+W+'_'+H+'_'+dpr;
    if(cache[k])return cache[k];
    for(const x in cache)if(x.indexOf('bg')===0)delete cache[x];
    const c=mkc(Math.floor(W*dpr),Math.floor(H*dpr)),g=c.getContext('2d');
    g.scale(dpr,dpr);
    const p=BGP[z],q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,p[0]);q.addColorStop(1,p[1]);
    g.fillStyle=q;g.fillRect(0,0,W,H);
    g.strokeStyle='rgba(255,255,255,.05)';g.lineWidth=2;
    for(let x=0;x<W;x+=90){g.beginPath();g.moveTo(x,0);g.lineTo(x,H*.78);g.stroke();}
    for(let y=60;y<H*.78;y+=120){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}
    g.fillStyle='rgba(255,255,255,.04)';
    for(let i=0;i<4;i++){const x=W*(.1+i*.27);g.beginPath();g.moveTo(x,0);g.lineTo(x+W*.12,0);g.lineTo(x+W*.32,H*.8);g.lineTo(x+W*.12,H*.8);g.closePath();g.fill();}
    const fy=H*.78;
    const f=g.createLinearGradient(0,fy,0,H);f.addColorStop(0,'rgba(0,0,0,.35)');f.addColorStop(1,'rgba(0,0,0,.6)');
    g.fillStyle=f;g.fillRect(0,fy,W,H-fy);
    g.strokeStyle='rgba(255,255,255,.08)';
    for(let i=-10;i<=10;i++){g.beginPath();g.moveTo(W/2+i*W*.04,fy);g.lineTo(W/2+i*W*.25,H);g.stroke();}
    for(let i=1;i<6;i++){const y=fy+(H-fy)*Math.pow(i/6,1.6);g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}
    g.fillStyle='rgba(255,176,32,.7)';g.fillRect(0,fy-2,W,4);
    const v=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.75);
    v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');
    g.fillStyle=v;g.fillRect(0,0,W,H);
    cache[k]=c;return c;
  };
  return {blob,robot,nozzle,spirit,spiritURL,bubble,coin,icon,bg,mkc};
})();
