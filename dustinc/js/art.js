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
  const BGP=[['#f6dcae','#c98d52'],['#bfeeee','#7fc4cc'],['#ffe28a','#e8a83a'],['#5a3e6b','#1d1230'],['#2a1d6e','#ff9ac0']];
  const cache={};
  const rand=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
  const polish=(c,ow,light)=>{
    const w=c.width,h=c.height,o=mkc(w,h),g=o.getContext('2d');
    const s=mkc(w,h),sg=s.getContext('2d');
    sg.drawImage(c,0,0);sg.globalCompositeOperation='source-in';sg.fillStyle='#0e1535';sg.fillRect(0,0,w,h);
    for(let i=0;i<16;i++){const a=i/16*6.2832;g.drawImage(s,Math.cos(a)*ow,Math.sin(a)*ow);}
    const b=mkc(w,h),bg=b.getContext('2d');
    bg.drawImage(c,0,0);bg.globalCompositeOperation='source-atop';
    const q=bg.createLinearGradient(0,0,0,h);
    q.addColorStop(0,'rgba(255,255,255,'+(light||.3)+')');q.addColorStop(.42,'rgba(255,255,255,0)');q.addColorStop(.68,'rgba(10,20,70,0)');q.addColorStop(1,'rgba(10,20,70,.4)');
    bg.fillStyle=q;bg.fillRect(0,0,w,h);
    g.drawImage(b,0,0);
    return o;
  };
  const gelPath=(g,cx,cy,rx,ry,wob,ph)=>{
    g.beginPath();
    for(let i=0;i<=40;i++){
      const a=i/40*6.2832,k=1+wob*Math.sin(a*5+ph)+wob*.7*Math.cos(a*3+ph*2);
      const x=cx+Math.cos(a)*rx*k,y=cy+Math.sin(a)*ry*k;
      if(i)g.lineTo(x,y);else g.moveTo(x,y);
    }
    g.closePath();
  };
  const gelFill=(g,cx,cy,rx,ry,base,wob,ph,alpha)=>{
    gelPath(g,cx,cy,rx,ry,wob,ph);
    const q=g.createRadialGradient(cx-rx*.35,cy-ry*.5,rx*.08,cx,cy,rx*1.35);
    q.addColorStop(0,sh(base,.55));q.addColorStop(.45,base);q.addColorStop(1,sh(base,-.5));
    g.globalAlpha=alpha||1;g.fillStyle=q;g.fill();g.globalAlpha=1;
    g.save();g.clip();
    const a=g.createLinearGradient(0,cy,0,cy+ry*1.1);a.addColorStop(0,'rgba(0,0,40,0)');a.addColorStop(1,'rgba(0,0,40,.4)');
    g.fillStyle=a;g.fillRect(cx-rx*1.6,cy,rx*3.2,ry*1.3);
    g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=rx*.07;g.beginPath();g.arc(cx,cy,rx*.88,3.3,5.0);g.stroke();
    g.restore();
    g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.ellipse(cx-rx*.42,cy-ry*.55,rx*.2,ry*.1,-.6,0,6.2832);g.fill();
    g.beginPath();g.arc(cx-rx*.2,cy-ry*.72,rx*.05,0,6.2832);g.fill();
  };
  const blobBody=(z,boss,flash)=>{
    const key='b'+z+(boss?'B':'n')+(flash?'F':'');
    if(cache[key])return cache[key];
    if(flash){
      const src=blobBody(z,boss,false),c=mkc(src.width,src.height),g=c.getContext('2d');
      g.drawImage(src,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,255,255,.85)';g.fillRect(0,0,c.width,c.height);
      cache[key]=c;return c;
    }
    const S=boss?288:192,c=mkc(S,S),g=c.getContext('2d');
    const cx=S/2,cy=S*.54,R=S*.31;
    g.lineJoin='round';
    if(z===0){
      const base='#b8a592';
      for(let i=0;i<22;i++){const a=i/22*6.2832;circ(g,cx+Math.cos(a)*R*.86,cy+Math.sin(a)*R*.8,R*(.26+.06*rand(i)),sh(base,i%2?-.12:.08));}
      for(let i=0;i<14;i++){const a=i/14*6.2832+.2;circ(g,cx+Math.cos(a)*R*.7,cy+Math.sin(a)*R*.66,R*.3,sh(base,.18));}
      gelFill(g,cx,cy,R*.82,R*.78,base,.0,0);
      g.strokeStyle=sh(base,-.35);g.lineWidth=2;g.lineCap='round';
      for(let i=0;i<9;i++){const a=rand(i+5)*6.2832,r1=R*(.9+.1*rand(i)),x=cx+Math.cos(a)*r1,y=cy+Math.sin(a)*r1*.9;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*R*.25,y+Math.sin(a)*R*.25);g.stroke();}
    }else if(z===1){
      const base='#58b04a';
      for(let i=-2;i<=2;i++){const x=cx+i*R*.42;g.fillStyle=sh(base,-.1);g.beginPath();g.ellipse(x,cy+R*.95,R*.12,R*(.22+.06*rand(i+9)),0,0,6.2832);g.fill();}
      for(let i=0;i<4;i++){const a=-2.6+i*.55,x=cx+Math.cos(a)*R*.95,y=cy+Math.sin(a)*R*.95;g.strokeStyle=sh(base,-.3);g.lineWidth=R*.07;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*R*.3,y+Math.sin(a)*R*.3);g.stroke();circ(g,x+Math.cos(a)*R*.34,y+Math.sin(a)*R*.34,R*.1,'#d8ff7a',sh(base,-.4),2);}
      gelFill(g,cx,cy,R,R*.92,base,.04,1);
      for(let i=0;i<6;i++){const a=i*1.1+.5,x=cx+Math.cos(a)*R*.6,y=cy+Math.sin(a)*R*.55+R*.1;circ(g,x,y,R*(.07+.05*rand(i+3)),sh(base,-.35),sh(base,.4),2);}
    }else if(z===2){
      const base='#58b0f0';
      gelFill(g,cx,cy,R*1.02,R*.9,base,.05,2,.88);
      for(let i=0;i<7;i++){const a=rand(i+1)*6.2832,r=R*.55*rand(i+8),x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.8+R*.15;circ(g,x,y,R*(.06+.07*rand(i+4)),'rgba(255,255,255,.35)','rgba(255,255,255,.8)',2);}
      g.fillStyle='rgba(255,255,255,.55)';for(let i=-1;i<=1;i++){g.beginPath();g.ellipse(cx+i*R*.55,cy+R*.92,R*.09,R*.2,0,0,6.2832);g.fill();}
    }else{
      const base='#9a5fc8';
      for(const s2 of[-1,1]){
        const q=g.createLinearGradient(cx+s2*R*.4,cy-R*1.5,cx+s2*R*.4,cy-R*.6);q.addColorStop(0,'#fff0c0');q.addColorStop(1,'#a07040');
        g.fillStyle=q;g.strokeStyle='#2a1440';g.lineWidth=S*.015;
        g.beginPath();g.moveTo(cx+s2*R*.3,cy-R*.75);g.quadraticCurveTo(cx+s2*R*.9,cy-R*1.0,cx+s2*R*.8,cy-R*1.6);g.quadraticCurveTo(cx+s2*R*.5,cy-R*1.1,cx+s2*R*.6,cy-R*.6);g.closePath();g.fill();g.stroke();
      }
      for(let i=0;i<5;i++){const a=-2.5+i*.5;g.fillStyle='#6a3a90';g.beginPath();g.moveTo(cx+Math.cos(a-.12)*R*.95,cy+Math.sin(a-.12)*R*.95);g.lineTo(cx+Math.cos(a)*R*1.3,cy+Math.sin(a)*R*1.3);g.lineTo(cx+Math.cos(a+.12)*R*.95,cy+Math.sin(a+.12)*R*.95);g.fill();}
      gelFill(g,cx,cy,R,R*.94,base,.03,3);
      g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,140,40,.55)';g.lineWidth=R*.05;g.lineCap='round';
      g.beginPath();g.moveTo(cx-R*.5,cy+R*.5);g.lineTo(cx-R*.3,cy+R*.2);g.lineTo(cx-R*.45,cy);g.moveTo(cx+R*.55,cy+R*.45);g.lineTo(cx+R*.35,cy+R*.15);g.stroke();g.restore();
    }
    if(boss){
      g.fillStyle='#ffd23d';g.strokeStyle='#8a5a00';g.lineWidth=S*.012;
      g.beginPath();g.moveTo(cx-R*.6,cy-R*.8);g.lineTo(cx-R*.55,cy-R*1.3);g.lineTo(cx-R*.2,cy-R*.98);g.lineTo(cx,cy-R*1.45);g.lineTo(cx+R*.2,cy-R*.98);g.lineTo(cx+R*.55,cy-R*1.3);g.lineTo(cx+R*.6,cy-R*.8);g.closePath();g.fill();g.stroke();
      circ(g,cx,cy-R*1.05,R*.08,'#ff4f7a','#7a0a30',2);circ(g,cx-R*.35,cy-R*.95,R*.05,'#4fc3ff');circ(g,cx+R*.35,cy-R*.95,R*.05,'#4fe0a0');
    }
    const o=polish(c,boss?5:4,.2);
    cache[key]=o;return o;
  };
  const blob=blobBody;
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
    circ(g,52,106,6,'rgba(255,120,170,.8)');circ(g,128,106,6,'rgba(255,120,170,.8)');
    rr(g,62,124,56,14,7);g.fillStyle='#e9fbff';g.fill();
    g.fillStyle='#3ec5da';for(let i=0;i<3;i++)g.fillRect(72+i*14,128,8,6);
    g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(62,62,26,8,-.3,0,6.2832);g.fill();
    for(const x of[24,156])circ(g,x,100,11,rad(g,x-3,96,14,'#9af5ff','#15849c'),'#0a4f63',3);
    cache.robot=polish(c,4,.32);return cache.robot;
  };
  const nozzle=()=>{
    if(cache.noz)return cache.noz;
    const c=mkc(56,86),g=c.getContext('2d');
    rr(g,14,10,28,66,10);
    const q=g.createLinearGradient(14,0,42,0);q.addColorStop(0,'#cfd8e8');q.addColorStop(.5,'#8d9bb8');q.addColorStop(1,'#4a566e');
    g.fillStyle=q;g.fill();g.strokeStyle='#1e2638';g.lineWidth=3;g.stroke();
    rr(g,10,4,36,18,8);g.fillStyle=rad(g,28,10,24,'#9ff8ff','#1aa3bd');g.fill();g.strokeStyle='#0a4f63';g.stroke();
    circ(g,28,13,5,'#fff');
    cache.noz=polish(c,3,.3);return cache.noz;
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
    cache[k]=polish(c,3,.24);return cache[k];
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
  const lg=(g,x0,y0,x1,y1,st)=>{const q=g.createLinearGradient(x0,y0,x1,y1);st.forEach((a,i)=>q.addColorStop(a[0],a[1]));return q;};
  const floor=(g,W,H,fy,c0,c1,line,checker)=>{
    g.fillStyle=lg(g,0,fy,0,H,[[0,c0],[1,c1]]);g.fillRect(0,fy,W,H-fy);
    if(checker){
      const n=9,nc=16;
      for(let i=0;i<n;i++){
        const y0=fy+(H-fy)*Math.pow(i/n,1.7),y1=fy+(H-fy)*Math.pow((i+1)/n,1.7);
        const k0=.5+i/n*3,k1=.5+(i+1)/n*3,cw=W/nc;
        for(let j=-nc;j<nc*2;j++){
          if((i+j)%2===0)continue;
          g.fillStyle=checker;g.beginPath();
          g.moveTo(W/2+(j-nc/2)*cw*k0,y0);g.lineTo(W/2+(j+1-nc/2)*cw*k0,y0);g.lineTo(W/2+(j+1-nc/2)*cw*k1,y1);g.lineTo(W/2+(j-nc/2)*cw*k1,y1);g.closePath();g.fill();
        }
      }
    }
    g.strokeStyle=line;g.lineWidth=2;
    for(let i=-12;i<=12;i++){g.beginPath();g.moveTo(W/2+i*W*.045,fy);g.lineTo(W/2+i*W*.3,H);g.stroke();}
    for(let i=1;i<7;i++){const y=fy+(H-fy)*Math.pow(i/7,1.7);g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}
    g.fillStyle=lg(g,0,fy,0,fy+(H-fy)*.35,[[0,'rgba(255,255,255,.22)'],[1,'rgba(255,255,255,0)']]);g.fillRect(0,fy,W,(H-fy)*.35);
  };
  const ray=(g,x0,x1,y0,xb0,xb1,y1,col)=>{
    g.save();g.globalCompositeOperation='lighter';
    g.fillStyle=lg(g,0,y0,0,y1,[[0,col],[1,'rgba(255,255,255,0)']]);
    g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y0);g.lineTo(xb1,y1);g.lineTo(xb0,y1);g.closePath();g.fill();g.restore();
  };
  const frameWin=(g,x,y,w,h)=>{
    g.fillStyle='#fff';rr(g,x-8,y-8,w+16,h+16,10);g.fill();
    g.fillStyle=lg(g,0,y,0,y+h,[[0,'#8fd8ff'],[1,'#e8f9ff']]);g.fillRect(x,y,w,h);
    g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.ellipse(x+w*.3,y+h*.3,w*.16,h*.07,0,0,6.2832);g.ellipse(x+w*.45,y+h*.26,w*.12,h*.06,0,0,6.2832);g.fill();
    g.fillStyle='#fff';g.fillRect(x+w/2-4,y,8,h);g.fillRect(x,y+h/2-4,w,8);
    g.strokeStyle='#b8a890';g.lineWidth=3;g.strokeRect(x-8,y-8,w+16,h+16);
  };
  const bg=(z,W,H,dpr)=>{
    const k='bg'+z+'_'+W+'_'+H+'_'+dpr;
    if(cache[k])return cache[k];
    for(const x in cache)if(x.indexOf('bg')===0)delete cache[x];
    const c=mkc(Math.floor(W*dpr),Math.floor(H*dpr)),g=c.getContext('2d');
    g.scale(dpr,dpr);
    const fy=H*.78,p=BGP[z];
    if(z===0){
      g.fillStyle=lg(g,0,0,0,fy,[[0,p[0]],[1,'#e2b078']]);g.fillRect(0,0,W,fy);
      g.fillStyle='rgba(180,110,60,.1)';for(let x=0;x<W;x+=64)g.fillRect(x,0,32,fy);
      frameWin(g,W*.1,H*.09,W*.22,H*.26);
      g.fillStyle='#9a6a44';g.fillRect(0,fy-H*.2,W,H*.2);
      g.strokeStyle='#b8845a';g.lineWidth=3;for(let x=20;x<W;x+=110)strokeR(g,x,fy-H*.18,90,H*.16);
      g.fillStyle='#6a4228';g.fillRect(W*.66,H*.1,W*.28,fy-H*.1);
      for(let r=0;r<4;r++){
        const y=H*.1+r*(fy-H*.1)/4;g.fillStyle='#4a2c18';g.fillRect(W*.66,y+(fy-H*.1)/4-8,W*.28,8);
        let x=W*.67;for(let i=0;x<W*.93;i++){const bw=10+rand(i+r*20)*14,bh=(fy-H*.1)/4*(.5+rand(i+r*7)*.35);g.fillStyle=['#e0503d','#3da9ff','#ffd23d','#3dd08a','#b56bff'][Math.floor(rand(i+r*3)*5)];g.fillRect(x,y+(fy-H*.1)/4-8-bh,bw,bh);x+=bw+2;}
      }
      for(const [x,y,w,h] of[[.42,.12,.1,.14],[.52,.17,.07,.1]]){g.fillStyle='#fff';g.fillRect(W*x-5,H*y-5,W*w+10,H*h+10);g.fillStyle=lg(g,0,H*y,0,H*(y+h),[[0,'#ffb86b'],[1,'#e8607a']]);g.fillRect(W*x,H*y,W*w,H*h);}
      floor(g,W,H,fy,'#d29a5c','#8a5a2e','rgba(60,30,10,.35)');
      g.fillStyle='rgba(190,60,50,.55)';g.beginPath();g.ellipse(W/2,H*.9,W*.42,H*.06,0,0,6.2832);g.fill();
      ray(g,W*.1,W*.32,H*.09,W*.25,W*.65,H*.95,'rgba(255,246,200,.3)');
    }else if(z===1){
      g.fillStyle=lg(g,0,0,0,fy,[[0,'#d6f6f4'],[1,'#8fd4d8']]);g.fillRect(0,0,W,fy);
      g.strokeStyle='rgba(60,150,160,.5)';g.lineWidth=2;
      for(let x=0;x<W;x+=52){g.beginPath();g.moveTo(x,0);g.lineTo(x,fy);g.stroke();}
      for(let y=0;y<fy;y+=52){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}
      g.fillStyle='#2a9aa8';g.fillRect(0,fy-H*.28,W,52*.8);
      g.fillStyle='#fff';rr(g,W*.35,H*.08,W*.3,H*.26,18);g.fill();g.fillStyle=lg(g,0,H*.1,0,H*.32,[[0,'#cfefff'],[1,'#7fb8d8']]);rr(g,W*.35+8,H*.08+8,W*.3-16,H*.26-16,12);g.fill();
      g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(W*.4,H*.1);g.lineTo(W*.46,H*.1);g.lineTo(W*.4,H*.3);g.closePath();g.fill();
      g.fillStyle='#fff';rr(g,W*.04,fy-H*.2,W*.34,H*.2,40);g.fill();g.fillStyle='#d8eef2';rr(g,W*.06,fy-H*.17,W*.3,H*.12,30);g.fill();
      g.fillStyle='#bfc8d4';g.fillRect(W*.2,fy-H*.3,8,H*.1);g.fillRect(W*.17,fy-H*.31,W*.06,6);
      g.fillStyle='#fff';rr(g,W*.76,fy-H*.22,W*.12,H*.22,12);g.fill();rr(g,W*.74,fy-H*.26,W*.16,H*.06,14);g.fill();
      floor(g,W,H,fy,'#b8e4ec','#6fa8b8','rgba(40,110,130,.4)','rgba(255,255,255,.35)');
      ray(g,W*.6,W*.8,0,W*.5,W*.9,H*.95,'rgba(220,255,255,.18)');
    }else if(z===2){
      g.fillStyle=lg(g,0,0,0,fy,[[0,'#ffe58a'],[1,'#f0b040']]);g.fillRect(0,0,W,fy);
      g.fillStyle='#b8682e';g.fillRect(0,H*.04,W,H*.2);
      for(let x=10;x<W;x+=W/6){g.fillStyle='#d88a48';rr(g,x,H*.06,W/6-14,H*.16,8);g.fill();g.strokeStyle='#8a4a1e';g.lineWidth=3;g.stroke();g.fillStyle='#ffd88a';g.beginPath();g.arc(x+W/6-34,H*.15,5,0,6.2832);g.fill();}
      g.fillStyle='#fff';g.fillRect(0,H*.26,W,fy-H*.26-H*.1);
      g.strokeStyle='rgba(120,120,120,.35)';g.lineWidth=2;
      for(let x=0;x<W;x+=48){g.beginPath();g.moveTo(x,H*.26);g.lineTo(x,fy);g.stroke();}
      for(let y=H*.26;y<fy;y+=48){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}
      g.fillStyle='#5a4a40';g.fillRect(0,fy-H*.1,W,H*.03);g.fillStyle='#8a4a1e';g.fillRect(0,fy-H*.07,W,H*.07);
      frameWin(g,W*.4,H*.3,W*.2,H*.16);
      floor(g,W,H,fy,'#f4f4f4','#a8a8a8','rgba(0,0,0,.2)','rgba(40,40,60,.55)');
      ray(g,W*.4,W*.6,H*.3,W*.3,W*.7,H*.95,'rgba(255,240,180,.2)');
    }else if(z===3){
      g.fillStyle=lg(g,0,0,0,fy,[[0,'#6a4a80'],[1,'#3a2450']]);g.fillRect(0,0,W,fy);
      for(let y=0,r=0;y<fy;y+=36,r++){for(let x=-(r%2)*40;x<W;x+=80){g.fillStyle='rgba(255,255,255,'+(.03+.05*rand(x+y))+')';g.fillRect(x+2,y+2,76,32);}g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}
      for(const [y,c1] of[[H*.14,'#8a96b0'],[H*.2,'#6a7690']]){g.fillStyle=lg(g,0,y-9,0,y+9,[[0,'#d8e0f0'],[.4,c1],[1,'#2a3250']]);g.fillRect(0,y-9,W,18);for(let x=W*.12;x<W;x+=W*.28){g.fillStyle='#3a4466';g.fillRect(x,y-12,12,24);}}
      g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(W*.18,H*.16);g.moveTo(0,H*.06);g.lineTo(W*.1,H*.14);g.moveTo(W,0);g.lineTo(W*.82,H*.16);g.stroke();
      g.strokeStyle='#222';g.lineWidth=3;g.beginPath();g.moveTo(W*.5,0);g.lineTo(W*.5,H*.1);g.stroke();
      const lm=g.createRadialGradient(W/2,H*.12,0,W/2,H*.12,H*.3);lm.addColorStop(0,'rgba(255,200,100,.75)');lm.addColorStop(1,'rgba(255,200,100,0)');
      g.save();g.globalCompositeOperation='lighter';g.fillStyle=lm;g.fillRect(0,0,W,H*.6);g.restore();
      g.fillStyle='#ffe08a';g.beginPath();g.arc(W/2,H*.11,10,0,6.2832);g.fill();
      floor(g,W,H,fy,'#4a3a60','#1a1228','rgba(255,255,255,.12)');
      ray(g,W*.46,W*.54,H*.11,W*.2,W*.8,H*.95,'rgba(255,200,100,.22)');
    }else{
      g.fillStyle=lg(g,0,0,0,H,[[0,'#2a1d6e'],[.5,'#c0509a'],[.8,'#ffa57a'],[1,'#ffd08a']]);g.fillRect(0,0,W,H);
      for(let i=0;i<60;i++){g.fillStyle='rgba(255,255,255,'+(.3+.6*rand(i+50))+')';g.beginPath();g.arc(rand(i)*W,rand(i+99)*H*.4,rand(i+7)*1.8+.4,0,6.2832);g.fill();}
      const sx=W*.72,sy=H*.5,sr=Math.min(W,H)*.22;
      const sg=g.createRadialGradient(sx,sy,sr*.3,sx,sy,sr*2.2);sg.addColorStop(0,'rgba(255,230,160,.85)');sg.addColorStop(1,'rgba(255,160,120,0)');
      g.fillStyle=sg;g.fillRect(0,0,W,H);
      g.fillStyle=lg(g,0,sy-sr,0,sy+sr,[[0,'#fff6c8'],[1,'#ff9a6a']]);g.beginPath();g.arc(sx,sy,sr,0,6.2832);g.fill();
      for(let l=0;l<3;l++){
        const col=['#5a3a8a','#3a2570','#1d1250'][l],base=H*(.62+l*.07);
        g.fillStyle=col;let x=-20;
        for(let i=0;x<W+40;i++){const bw=30+rand(i+l*40)*54,bh=H*(.1+rand(i+l*13)*.2)*(1+l*.15);g.fillRect(x,base-bh,bw,H);
          if(l===2){for(let wy=base-bh+10;wy<base;wy+=16)for(let wx=x+6;wx<x+bw-8;wx+=12){if(rand(wx*wy)>.55){g.fillStyle='rgba(255,224,130,.85)';g.fillRect(wx,wy,5,7);}}g.fillStyle=col;}
          x+=bw+2;}
      }
      g.fillStyle=lg(g,0,H*.84,0,H,[[0,'#241a50'],[1,'#0e0a28']]);g.fillRect(0,H*.84,W,H*.16);
      g.fillStyle='rgba(255,176,32,.7)';g.fillRect(0,H*.84,W,3);
    }
    const dk=g.createLinearGradient(0,0,0,H);dk.addColorStop(0,'rgba(10,15,50,.12)');dk.addColorStop(1,'rgba(10,15,50,.3)');
    g.fillStyle=dk;g.fillRect(0,0,W,H);
    const v=g.createRadialGradient(W/2,H*.5,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.8);
    v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,5,40,.5)');
    g.fillStyle=v;g.fillRect(0,0,W,H);
    cache[k]=c;return c;
  };
  const strokeR=(g,x,y,w,h)=>{g.strokeRect(x,y,w,h);};
  const star=()=>{
    if(cache.star)return cache.star;
    const c=mkc(64,64),g=c.getContext('2d');
    g.fillStyle=rad(g,32,32,30,'rgba(255,255,255,1)','rgba(255,220,120,0)');g.beginPath();g.arc(32,32,30,0,6.2832);g.fill();
    g.fillStyle='#fff';g.beginPath();g.moveTo(32,2);g.quadraticCurveTo(35,29,62,32);g.quadraticCurveTo(35,35,32,62);g.quadraticCurveTo(29,35,2,32);g.quadraticCurveTo(29,29,32,2);g.fill();
    cache.star=c;return c;
  };
  const glow=()=>{
    if(cache.glow)return cache.glow;
    const c=mkc(64,64),g=c.getContext('2d');
    g.fillStyle=rad(g,32,32,32,'rgba(255,255,255,1)','rgba(255,255,255,0)');g.fillRect(0,0,64,64);
    cache.glow=c;return c;
  };
    return {blob,robot,nozzle,spirit,spiritURL,bubble,coin,icon,bg,mkc,star,glow,BR:.31};
})();
