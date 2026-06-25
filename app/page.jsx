"use client";
import { useEffect, useRef, useState, useCallback } from "react";

const CW = 414, CH = 414, LCX = 207, LCY = 207, LR = 72;

const STAGES = Array.from({ length: 20 }, (_, i) => {
  const n = i + 1;
  return {
    knives: Math.min(5 + Math.floor(n / 2), 14),
    speed: 0.016 + n * 0.0022,
    pattern: n <= 4 ? "const" : n <= 10 ? (n % 2 === 0 ? "accel" : "const") : n <= 15 ? (n % 3 === 0 ? "reverse" : "accel") : "reverse",
    boss: n % 5 === 0,
    hasBomb: n >= 3,
  };
});

const KNIVES = [

  /* ────────────── ARZON TOIFA (0–150) ────────────── */
  {
    id:"basic", name:"ODDIY", price:0, tier:"arzon", tip:"Klassik pichoq", b1:"#b8ccd8",
    draw(ctx,t){
      const bg=ctx.createLinearGradient(-7,0,7,0);
      bg.addColorStop(0,"#5a7888");bg.addColorStop(.45,"#c0d8e8");bg.addColorStop(.5,"#eef6fa");bg.addColorStop(.55,"#c0d8e8");bg.addColorStop(1,"#5a7888");
      ctx.beginPath();ctx.moveTo(0,-2);ctx.lineTo(-5,32);ctx.lineTo(-7,44);ctx.lineTo(7,44);ctx.lineTo(5,32);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      ctx.beginPath();ctx.moveTo(1,3);ctx.lineTo(1,38);ctx.strokeStyle="rgba(255,255,255,.65)";ctx.lineWidth=.8;ctx.stroke();
      const gg=ctx.createLinearGradient(-11,0,11,0);gg.addColorStop(0,"#1a1a1a");gg.addColorStop(.5,"#666");gg.addColorStop(1,"#1a1a1a");
      ctx.fillStyle=gg;ctx.fillRect(-11,44,22,5.5);
      const hg=ctx.createLinearGradient(-8,0,8,0);hg.addColorStop(0,"#0e0600");hg.addColorStop(.4,"#4a2808");hg.addColorStop(1,"#0e0600");
      ctx.beginPath();ctx.roundRect(-8,49.5,16,22,2.5);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<4;i++){ctx.fillStyle="rgba(255,255,255,.07)";ctx.fillRect(-7,51.5+i*5,14,2);}
      ctx.beginPath();ctx.arc(0,72.5,5.5,0,Math.PI*2);ctx.fillStyle="#1a0800";ctx.fill();
    }
  },
  {
    id:"field", name:"DALA", price:120, tier:"arzon", tip:"Ov pichoq", b1:"#a8b890",
    draw(ctx,t){
      const bg=ctx.createLinearGradient(-7,0,7,0);
      bg.addColorStop(0,"#445533");bg.addColorStop(.4,"#88aa66");bg.addColorStop(.5,"#bbcc99");bg.addColorStop(.6,"#88aa66");bg.addColorStop(1,"#445533");
      ctx.beginPath();ctx.moveTo(0,-2);ctx.lineTo(-6,28);ctx.lineTo(-7,44);ctx.lineTo(7,44);ctx.quadraticCurveTo(9,36,5,26);ctx.lineTo(2,0);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      ctx.beginPath();ctx.moveTo(-1,4);ctx.lineTo(-2,36);ctx.strokeStyle="rgba(200,220,160,.55)";ctx.lineWidth=1.5;ctx.stroke();
      ctx.fillStyle="#334422";ctx.fillRect(-10,44,20,6);
      ctx.strokeStyle="#556633";ctx.lineWidth=1;ctx.strokeRect(-10,44,20,6);
      const hg=ctx.createLinearGradient(-8,0,8,0);hg.addColorStop(0,"#1a1a0a");hg.addColorStop(.4,"#3a3a1a");hg.addColorStop(1,"#1a1a0a");
      ctx.beginPath();ctx.roundRect(-8,50,16,22,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<7;i++){ctx.fillStyle=i%2===0?"rgba(100,110,60,.35)":"rgba(0,0,0,.25)";ctx.fillRect(-7,51.5+i*3,14,3);}
      ctx.beginPath();ctx.arc(0,73,5,0,Math.PI*2);ctx.fillStyle="#223311";ctx.fill();
    }
  },
  {
    id:"bone", name:"SUYAK", price:175, tier:"arzon", tip:"Qadimiy qurol", b1:"#e8dfc0",
    draw(ctx,t){
      const bg=ctx.createLinearGradient(-6,0,6,0);
      bg.addColorStop(0,"#8a7a55");bg.addColorStop(.4,"#d4c890");bg.addColorStop(.5,"#efe8c5");bg.addColorStop(.6,"#d4c890");bg.addColorStop(1,"#8a7a55");
      ctx.beginPath();ctx.moveTo(0,-3);ctx.lineTo(-5,30);ctx.lineTo(-6,44);ctx.lineTo(6,44);ctx.lineTo(5,30);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-3,8+i*10);ctx.lineTo(3,8+i*10);ctx.strokeStyle="rgba(100,80,30,.4)";ctx.lineWidth=1;ctx.stroke();}
      ctx.beginPath();ctx.moveTo(-9,44);ctx.lineTo(-9,52);ctx.quadraticCurveTo(-9,56,-5,56);ctx.lineTo(5,56);ctx.quadraticCurveTo(9,56,9,52);ctx.lineTo(9,44);ctx.closePath();
      ctx.fillStyle="#c8b880";ctx.fill();ctx.strokeStyle="#8a7a40";ctx.lineWidth=1.2;ctx.stroke();
      ctx.beginPath();ctx.arc(-9,52,4,0,Math.PI*2);ctx.fillStyle="#d4c080";ctx.fill();
      ctx.beginPath();ctx.arc(9,52,4,0,Math.PI*2);ctx.fillStyle="#d4c080";ctx.fill();
      const hg=ctx.createLinearGradient(-7,0,7,0);hg.addColorStop(0,"#5a4a20");hg.addColorStop(.5,"#c8a860");hg.addColorStop(1,"#5a4a20");
      ctx.beginPath();ctx.roundRect(-6,56,12,18,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<3;i++){ctx.fillStyle="rgba(0,0,0,.2)";ctx.fillRect(-5,58+i*5,10,2);}
      ctx.beginPath();ctx.arc(0,75,5,0,Math.PI*2);ctx.fillStyle="#c8a860";ctx.fill();
      ctx.beginPath();ctx.arc(-1,74,2,0,Math.PI*2);ctx.fillStyle="rgba(255,255,200,.5)";ctx.fill();
    }
  },
  {
    id:"rusty", name:"ZANGORI", price:205, tier:"arzon", tip:"Eskirgan temir", b1:"#cc7744",
    draw(ctx,t){
      const bg=ctx.createLinearGradient(-7,0,7,0);
      bg.addColorStop(0,"#5a2a10");bg.addColorStop(.3,"#aa5522");bg.addColorStop(.5,"#cc7744");bg.addColorStop(.7,"#aa5522");bg.addColorStop(1,"#5a2a10");
      ctx.beginPath();ctx.moveTo(-1,-1);ctx.lineTo(-7,32);ctx.lineTo(-8,44);ctx.lineTo(6,44);ctx.lineTo(4,28);ctx.lineTo(3,0);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      for(let i=0;i<5;i++){const rx=(Math.random()-.5)*6,ry=4+i*8;ctx.beginPath();ctx.arc(rx,ry,1+Math.random(),0,Math.PI*2);ctx.fillStyle="rgba(80,30,10,.4)";ctx.fill();}
      ctx.fillStyle="#3a2010";ctx.fillRect(-10,44,20,6);ctx.fillStyle="#5a3020";ctx.fillRect(-10,44,20,2);
      const hg=ctx.createLinearGradient(-8,0,8,0);hg.addColorStop(0,"#1a0800");hg.addColorStop(.4,"#5a2a10");hg.addColorStop(1,"#1a0800");
      ctx.beginPath();ctx.roundRect(-8,50,16,22,1.5);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<8;i++){ctx.fillStyle=`rgba(80,40,10,${.2+i*.03})`;ctx.fillRect(-7,51+i*2.5,14,2.5);}
      ctx.beginPath();ctx.arc(0,73,5,0,Math.PI*2);ctx.fillStyle="#3a1a08";ctx.fill();
    }
  },
  {
    id:"wood", name:"YONG'OCH", price:265, tier:"arzon", tip:"Yog'och dastali", b1:"#d4a878",
    draw(ctx,t){
      const bg=ctx.createLinearGradient(-6,0,6,0);
      bg.addColorStop(0,"#6a8898");bg.addColorStop(.4,"#b0c8d8");bg.addColorStop(.5,"#d8eaf4");bg.addColorStop(.6,"#b0c8d8");bg.addColorStop(1,"#6a8898");
      ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(-5,36);ctx.lineTo(-6,44);ctx.lineTo(6,44);ctx.lineTo(5,36);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      ctx.beginPath();ctx.moveTo(0,-2);ctx.lineTo(0,40);ctx.strokeStyle="rgba(255,255,255,.5)";ctx.lineWidth=.7;ctx.stroke();
      ctx.fillStyle="#555";ctx.fillRect(-9,44,18,5.5);ctx.fillStyle="#333";ctx.fillRect(-9,44,18,1.5);
      const hg=ctx.createLinearGradient(-8,0,8,0);hg.addColorStop(0,"#5a2e0a");hg.addColorStop(.35,"#c47830");hg.addColorStop(.65,"#d4904a");hg.addColorStop(1,"#5a2e0a");
      ctx.beginPath();ctx.roundRect(-8,49.5,16,23,3);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-7,52+i*4);ctx.quadraticCurveTo(0,50+i*4,7,52+i*4);ctx.strokeStyle="rgba(100,50,10,.3)";ctx.lineWidth=1;ctx.stroke();}
      ctx.beginPath();ctx.arc(0,73.5,5,0,Math.PI*2);const pg=ctx.createRadialGradient(-1,-1+73.5,1,0,73.5,5);pg.addColorStop(0,"#e8a060");pg.addColorStop(1,"#6a3810");ctx.fillStyle=pg;ctx.fill();
    }
  },
  {
    id:"stone", name:"TOSH", price:305, tier:"arzon", tip:"Tosh davri", b1:"#aaaaaa",
    draw(ctx,t){
      const bg=ctx.createLinearGradient(-9,0,9,0);
      bg.addColorStop(0,"#445544");bg.addColorStop(.3,"#888888");bg.addColorStop(.5,"#bbbbbb");bg.addColorStop(.7,"#888888");bg.addColorStop(1,"#445544");
      ctx.beginPath();ctx.moveTo(0,-2);ctx.lineTo(-8,20);ctx.lineTo(-6,32);ctx.lineTo(-7,44);ctx.lineTo(7,44);ctx.lineTo(6,32);ctx.lineTo(8,20);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      ctx.beginPath();ctx.moveTo(-6,8);ctx.lineTo(-8,20);ctx.strokeStyle="rgba(255,255,255,.3)";ctx.lineWidth=1.5;ctx.stroke();
      ctx.beginPath();ctx.moveTo(4,12);ctx.lineTo(6,24);ctx.strokeStyle="rgba(0,0,0,.2)";ctx.lineWidth=1;ctx.stroke();
      const wrapColors=["#5a4a38","#6a5a48","#4a3a28"];
      for(let i=0;i<9;i++){ctx.fillStyle=wrapColors[i%3];ctx.fillRect(-9,44+i*3,18,3);}
      ctx.strokeStyle="#2a2a2a";ctx.lineWidth=.5;ctx.strokeRect(-9,44,18,27);
      ctx.beginPath();ctx.arc(0,72,5,0,Math.PI*2);ctx.fillStyle="#555";ctx.fill();
    }
  },
  {
    id:"copper", name:"BRONZA", price:355, tier:"arzon", tip:"Qadimiy bronza", b1:"#d4884a",
    draw(ctx,t){
      const oxidize=Math.sin(t*.06)*.5+.5;
      const bg=ctx.createLinearGradient(-8,0,8,0);
      bg.addColorStop(0,"#7a4a18");bg.addColorStop(.3,"#c87830");bg.addColorStop(.5,"#e8a060");bg.addColorStop(.7,"#c87830");bg.addColorStop(1,"#7a4a18");
      ctx.beginPath();ctx.moveTo(0,-2);ctx.lineTo(-7,26);ctx.lineTo(-8,44);ctx.lineTo(8,44);ctx.lineTo(7,26);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      for(let i=0;i<4;i++){ctx.beginPath();ctx.arc((i%2===0?-3:3),6+i*9,1.2,0,Math.PI*2);ctx.fillStyle=`rgba(50,120,80,${.2+oxidize*.3})`;ctx.fill();}
      ctx.beginPath();ctx.moveTo(-3,5);ctx.lineTo(-3,38);ctx.strokeStyle="rgba(255,200,100,.4)";ctx.lineWidth=1.5;ctx.stroke();
      ctx.beginPath();ctx.moveTo(-12,46);ctx.lineTo(-10,44);ctx.lineTo(10,44);ctx.lineTo(12,46);ctx.lineTo(12,52);ctx.lineTo(10,54);ctx.lineTo(-10,54);ctx.lineTo(-12,52);ctx.closePath();
      const gg=ctx.createLinearGradient(-12,0,12,0);gg.addColorStop(0,"#5a3010");gg.addColorStop(.5,"#c87830");gg.addColorStop(1,"#5a3010");
      ctx.fillStyle=gg;ctx.fill();
      ctx.beginPath();ctx.arc(0,49,2.5,0,Math.PI*2);ctx.fillStyle=`rgba(50,160,100,${.4+oxidize*.4})`;ctx.fill();
      const hg=ctx.createLinearGradient(-7,0,7,0);hg.addColorStop(0,"#2a1800");hg.addColorStop(.4,"#7a4818");hg.addColorStop(1,"#2a1800");
      ctx.beginPath();ctx.roundRect(-7,54,14,20,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<5;i++){ctx.fillStyle="rgba(200,130,50,.18)";ctx.fillRect(-6,56+i*3.5,12,2);}
      ctx.beginPath();ctx.arc(0,75,5.5,0,Math.PI*2);ctx.fillStyle="#c87830";ctx.fill();
      ctx.beginPath();ctx.arc(-1.5,73.5,2,0,Math.PI*2);ctx.fillStyle="rgba(255,220,150,.5)";ctx.fill();
    }
  },
  {
    id:"iron", name:"TEMIR", price:395, tier:"arzon", tip:"Sof temir", b1:"#999aaa",
    draw(ctx,t){
      const bg=ctx.createLinearGradient(-7,0,7,0);
      bg.addColorStop(0,"#333344");bg.addColorStop(.35,"#888899");bg.addColorStop(.5,"#aabbcc");bg.addColorStop(.65,"#888899");bg.addColorStop(1,"#333344");
      ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(-5,34);ctx.lineTo(-7,44);ctx.lineTo(7,44);ctx.lineTo(5,34);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      ctx.beginPath();ctx.moveTo(.8,3);ctx.lineTo(.8,38);ctx.strokeStyle="rgba(255,255,255,.6)";ctx.lineWidth=.9;ctx.stroke();
      ctx.beginPath();ctx.moveTo(-3.5,6);ctx.lineTo(-3.5,34);ctx.strokeStyle="rgba(180,200,220,.25)";ctx.lineWidth=.5;ctx.stroke();
      const gg=ctx.createLinearGradient(-11,0,11,0);gg.addColorStop(0,"#222");gg.addColorStop(.5,"#777");gg.addColorStop(1,"#222");
      ctx.fillStyle=gg;ctx.fillRect(-11,44,22,6);ctx.fillStyle="rgba(0,0,0,.5)";ctx.fillRect(-11,44,22,1.5);
      const hg=ctx.createLinearGradient(-8,0,8,0);hg.addColorStop(0,"#111");hg.addColorStop(.4,"#445");hg.addColorStop(1,"#111");
      ctx.beginPath();ctx.roundRect(-8,50,16,22,1.5);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<6;i++){ctx.fillStyle=`rgba(140,150,180,${.08+i*.012})`;ctx.fillRect(-7,52+i*3.2,14,2.5);}
      ctx.beginPath();ctx.arc(0,73,5.5,0,Math.PI*2);const pg=ctx.createRadialGradient(-1.5,71.5,1,0,73,5.5);pg.addColorStop(0,"#aabbcc");pg.addColorStop(1,"#333344");ctx.fillStyle=pg;ctx.fill();
    }
  },
  {
    id:"slate", name:"SHIFER", price:445, tier:"arzon", tip:"Qora tosh", b1:"#778899",
    draw(ctx,t){
      const bg=ctx.createLinearGradient(-7,0,7,0);
      bg.addColorStop(0,"#1a2230");bg.addColorStop(.4,"#445566");bg.addColorStop(.5,"#667788");bg.addColorStop(.6,"#445566");bg.addColorStop(1,"#1a2230");
      ctx.beginPath();ctx.moveTo(0,-3);ctx.lineTo(-6,30);ctx.lineTo(-7,44);ctx.lineTo(7,44);ctx.lineTo(6,30);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-4+i*2,5+i*8);ctx.lineTo(-1+i*2,12+i*8);ctx.strokeStyle="rgba(180,200,220,.15)";ctx.lineWidth=1;ctx.stroke();}
      ctx.fillStyle="#223344";ctx.fillRect(-10,44,20,6);ctx.strokeStyle="#334455";ctx.lineWidth=1;ctx.strokeRect(-10,44,20,6);
      const hg=ctx.createLinearGradient(-8,0,8,0);hg.addColorStop(0,"#0a1018");hg.addColorStop(.4,"#223344");hg.addColorStop(1,"#0a1018");
      ctx.beginPath();ctx.roundRect(-8,50,16,22,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<9;i++){ctx.fillStyle=i%2===0?"rgba(80,100,120,.3)":"rgba(0,0,0,.3)";ctx.fillRect(-7,51+i*2.3,14,2.3);}
      ctx.beginPath();ctx.arc(0,73,5,0,Math.PI*2);ctx.fillStyle="#334455";ctx.fill();
      ctx.strokeStyle="#667788";ctx.lineWidth=1.2;ctx.stroke();
    }
  },
  {
    id:"flint", name:"CHAQMOQTOSH", price:495, tier:"arzon", tip:"Qadimiy chaqmoq", b1:"#cc9966",
    draw(ctx,t){
      const bg=ctx.createLinearGradient(-9,0,9,0);
      bg.addColorStop(0,"#6a4418");bg.addColorStop(.3,"#aa7744");bg.addColorStop(.5,"#cc9966");bg.addColorStop(.7,"#aa7744");bg.addColorStop(1,"#6a4418");
      ctx.beginPath();ctx.moveTo(0,-1);ctx.lineTo(-9,18);ctx.lineTo(-8,32);ctx.lineTo(-7,44);ctx.lineTo(7,44);ctx.lineTo(8,32);ctx.lineTo(9,18);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      ctx.beginPath();ctx.moveTo(-7,8);ctx.lineTo(-5,12);ctx.lineTo(-7,18);ctx.lineTo(-4,22);ctx.strokeStyle="rgba(255,200,150,.4)";ctx.lineWidth=1.2;ctx.stroke();
      ctx.beginPath();ctx.moveTo(6,10);ctx.lineTo(4,16);ctx.lineTo(7,20);ctx.strokeStyle="rgba(200,150,100,.3)";ctx.lineWidth=1;ctx.stroke();
      for(let i=0;i<7;i++){const y=44+i*4;const colors=["#7a5530","#6a4420","#8a6540"];ctx.fillStyle=colors[i%3];ctx.fillRect(-9,y,18,4);}
      ctx.strokeStyle="#4a2810";ctx.lineWidth=.5;ctx.strokeRect(-9,44,18,28);
      ctx.beginPath();ctx.arc(0,73,5.5,0,Math.PI*2);ctx.fillStyle="#7a5530";ctx.fill();
    }
  },

  /* ────────────── O'RTACHA TOIFA ────────────── */
  {
    id:"gold", name:"OLTIN", price:550, tier:"ortacha", tip:"Qirol pichoq", b1:"#ffd700",
    draw(ctx,t){
      const bg=ctx.createLinearGradient(-9,0,9,0);
      bg.addColorStop(0,"#8b6010");bg.addColorStop(.3,"#e8c020");bg.addColorStop(.5,"#fff8c0");bg.addColorStop(.7,"#e8c020");bg.addColorStop(1,"#8b6010");
      ctx.beginPath();ctx.moveTo(0,-2);ctx.lineTo(-8,28);ctx.lineTo(-9,44);ctx.lineTo(9,44);ctx.lineTo(8,28);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      ctx.beginPath();ctx.moveTo(0,4);ctx.lineTo(0,36);ctx.strokeStyle="rgba(255,255,255,.6)";ctx.lineWidth=2;ctx.stroke();
      ctx.beginPath();ctx.moveTo(-4,8);ctx.lineTo(-4,32);ctx.strokeStyle="rgba(200,160,0,.5)";ctx.lineWidth=1;ctx.stroke();
      ctx.beginPath();ctx.moveTo(4,8);ctx.lineTo(4,32);ctx.strokeStyle="rgba(200,160,0,.5)";ctx.lineWidth=1;ctx.stroke();
      const gg=ctx.createLinearGradient(-14,0,14,0);gg.addColorStop(0,"#5a3e00");gg.addColorStop(.4,"#d4a800");gg.addColorStop(.6,"#ffe060");gg.addColorStop(1,"#5a3e00");
      ctx.beginPath();ctx.moveTo(-14,46);ctx.lineTo(-10,44);ctx.lineTo(10,44);ctx.lineTo(14,46);ctx.lineTo(14,50);ctx.lineTo(10,52);ctx.lineTo(-10,52);ctx.lineTo(-14,50);ctx.closePath();
      ctx.fillStyle=gg;ctx.fill();
      ctx.beginPath();ctx.arc(0,48,3,0,Math.PI*2);ctx.fillStyle="#ff2244";ctx.fill();
      ctx.beginPath();ctx.arc(-1,47,1,0,Math.PI*2);ctx.fillStyle="rgba(255,255,255,.8)";ctx.fill();
      const hg=ctx.createLinearGradient(-9,0,9,0);hg.addColorStop(0,"#2a1800");hg.addColorStop(.4,"#8a5800");hg.addColorStop(1,"#2a1800");
      ctx.beginPath();ctx.roundRect(-9,52,18,20,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<3;i++){for(let j=0;j<2;j++){ctx.beginPath();ctx.arc(-4+j*8,56+i*6,1.5,0,Math.PI*2);ctx.fillStyle="rgba(255,200,0,.3)";ctx.fill();}}
      ctx.beginPath();ctx.arc(0,74,7,0,Math.PI*2);ctx.fillStyle="#c89000";ctx.fill();
      ctx.beginPath();ctx.arc(-2,72,2.5,0,Math.PI*2);ctx.fillStyle="rgba(255,255,200,.6)";ctx.fill();
    }
  },
  {
    id:"silver", name:"KUMUSH", price:605, tier:"ortacha", tip:"Rapira", b1:"#ddeeff",
    draw(ctx,t){
      const bg=ctx.createLinearGradient(-4,0,4,0);
      bg.addColorStop(0,"#8899aa");bg.addColorStop(.5,"#ffffff");bg.addColorStop(1,"#8899aa");
      ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(-3,30);ctx.lineTo(-4,44);ctx.lineTo(4,44);ctx.lineTo(3,30);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      ctx.beginPath();ctx.moveTo(-1,0);ctx.lineTo(-2,38);ctx.strokeStyle="rgba(255,255,255,.9)";ctx.lineWidth=.6;ctx.stroke();
      ctx.beginPath();ctx.moveTo(1,0);ctx.lineTo(2,38);ctx.strokeStyle="rgba(200,220,255,.5)";ctx.lineWidth=.6;ctx.stroke();
      ctx.beginPath();ctx.arc(0,46,12,0,Math.PI*2);ctx.strokeStyle="#aabbcc";ctx.lineWidth=2;ctx.stroke();
      ctx.fillStyle="rgba(180,200,220,.1)";ctx.fill();
      ctx.beginPath();ctx.moveTo(-13,44);ctx.quadraticCurveTo(-8,40,-3,44);ctx.strokeStyle="#ddeeff";ctx.lineWidth=2;ctx.stroke();
      ctx.beginPath();ctx.moveTo(13,44);ctx.quadraticCurveTo(8,40,3,44);ctx.strokeStyle="#ddeeff";ctx.lineWidth=2;ctx.stroke();
      const hg=ctx.createLinearGradient(-5,0,5,0);hg.addColorStop(0,"#223344");hg.addColorStop(.5,"#556677");hg.addColorStop(1,"#223344");
      ctx.beginPath();ctx.roundRect(-5,58,10,18,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(-5,60+i*3);ctx.lineTo(5,60+i*3);ctx.strokeStyle="rgba(180,200,220,.4)";ctx.lineWidth=.8;ctx.stroke();}
      ctx.beginPath();ctx.arc(0,77,4,0,Math.PI*2);const pg=ctx.createRadialGradient(-1,-1+77,1,0,77,4);pg.addColorStop(0,"#fff");pg.addColorStop(1,"#778899");ctx.fillStyle=pg;ctx.fill();
    }
  },
  {
    id:"red", name:"QIZIL", price:705, tier:"ortacha", tip:"Qon ichuvchi", b1:"#ff4444",
    draw(ctx,t){
      const bg=ctx.createLinearGradient(-8,0,8,0);
      bg.addColorStop(0,"#550000");bg.addColorStop(.35,"#cc1100");bg.addColorStop(.5,"#ff6655");bg.addColorStop(.65,"#cc1100");bg.addColorStop(1,"#550000");
      ctx.beginPath();ctx.moveTo(-2,-2);ctx.lineTo(-7,32);ctx.lineTo(-8,44);ctx.lineTo(7,44);ctx.quadraticCurveTo(9,36,6,28);ctx.lineTo(4,0);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      ctx.beginPath();ctx.moveTo(-1,6);ctx.lineTo(-2,36);ctx.strokeStyle="rgba(255,100,80,.6)";ctx.lineWidth=2;ctx.stroke();
      for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(4,6+i*5);ctx.lineTo(7,8+i*5);ctx.lineTo(4,10+i*5);ctx.strokeStyle="rgba(255,100,80,.5)";ctx.lineWidth=1;ctx.stroke();}
      const gg=ctx.createLinearGradient(-12,0,12,0);gg.addColorStop(0,"#220000");gg.addColorStop(.5,"#880000");gg.addColorStop(1,"#220000");
      ctx.beginPath();ctx.moveTo(-12,42);ctx.lineTo(-12,54);ctx.lineTo(12,54);ctx.lineTo(12,42);ctx.lineTo(8,44);ctx.lineTo(-8,44);ctx.closePath();
      ctx.fillStyle=gg;ctx.fill();
      const hg=ctx.createLinearGradient(-8,0,8,0);hg.addColorStop(0,"#110000");hg.addColorStop(.4,"#441111");hg.addColorStop(1,"#110000");
      ctx.beginPath();ctx.roundRect(-8,54,16,20,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<8;i++){ctx.fillStyle=i%2===0?"rgba(255,50,50,.1)":"rgba(0,0,0,.2)";ctx.fillRect(-7,55+i*2.3,14,2.3);}
      ctx.beginPath();ctx.arc(0,75,6,0,Math.PI*2);ctx.fillStyle="#330000";ctx.fill();
    }
  },
  {
    id:"purple", name:"BINAFSHA", price:795, tier:"ortacha", tip:"Sehrgar asosi", b1:"#cc44ff",
    draw(ctx,t){
      const pulse=Math.sin(t*.08)*.5+.5;
      const bg=ctx.createLinearGradient(-8,0,8,0);
      bg.addColorStop(0,"#330066");bg.addColorStop(.3,"#8822cc");bg.addColorStop(.5,"#cc88ff");bg.addColorStop(.7,"#8822cc");bg.addColorStop(1,"#330066");
      ctx.beginPath();ctx.moveTo(0,-2);ctx.bezierCurveTo(-6,10,-2,20,-5,32);ctx.lineTo(-6,44);ctx.lineTo(6,44);ctx.bezierCurveTo(2,30,6,20,4,10);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      ctx.beginPath();ctx.moveTo(0,-2);ctx.bezierCurveTo(-6,10,-2,20,-5,32);ctx.strokeStyle=`rgba(200,100,255,${.4+pulse*.4})`;ctx.lineWidth=2;ctx.stroke();
      for(let i=0;i<3;i++){ctx.save();ctx.translate(0,12+i*10);ctx.rotate(t*.05);ctx.beginPath();ctx.arc(0,0,2.5,0,Math.PI*2);ctx.strokeStyle=`rgba(200,150,255,${.3+pulse*.5})`;ctx.lineWidth=1;ctx.stroke();ctx.restore();}
      const gg=ctx.createLinearGradient(-14,0,14,0);gg.addColorStop(0,"#220044");gg.addColorStop(.5,"#8833cc");gg.addColorStop(1,"#220044");
      ctx.beginPath();ctx.moveTo(-14,46);ctx.quadraticCurveTo(-7,42,0,44);ctx.quadraticCurveTo(7,42,14,46);ctx.quadraticCurveTo(7,50,0,48);ctx.quadraticCurveTo(-7,50,-14,46);ctx.closePath();
      ctx.fillStyle=gg;ctx.fill();
      ctx.beginPath();ctx.moveTo(0,43);ctx.lineTo(-4,47);ctx.lineTo(0,51);ctx.lineTo(4,47);ctx.closePath();
      ctx.fillStyle=`rgba(200,100,255,${.6+pulse*.4})`;ctx.fill();
      const hg=ctx.createLinearGradient(-7,0,7,0);hg.addColorStop(0,"#110022");hg.addColorStop(.4,"#5511aa");hg.addColorStop(1,"#110022");
      ctx.beginPath();ctx.moveTo(-7,52);ctx.lineTo(-7,70);ctx.lineTo(7,70);ctx.lineTo(7,52);ctx.closePath();ctx.fillStyle=hg;ctx.fill();
      ctx.font="bold 8px sans-serif";ctx.textAlign="center";ctx.fillStyle=`rgba(200,150,255,${.4+pulse*.3})`;
      ["✦","✧","✦"].forEach((r,i)=>ctx.fillText(r,0,56+i*6));
      ctx.beginPath();ctx.arc(0,73,6,0,Math.PI*2);ctx.fillStyle="#6600cc";ctx.fill();
    }
  },
  {
    id:"green", name:"ZAHAR", price:855, tier:"ortacha", tip:"O'lik zahar", b1:"#44ff88",
    draw(ctx,t){
      const drip=Math.sin(t*.1)*.5+.5;
      const bg=ctx.createLinearGradient(-8,0,8,0);
      bg.addColorStop(0,"#002211");bg.addColorStop(.3,"#116633");bg.addColorStop(.5,"#44dd88");bg.addColorStop(.7,"#116633");bg.addColorStop(1,"#002211");
      ctx.beginPath();ctx.moveTo(0,-2);ctx.lineTo(-7,44);ctx.lineTo(7,44);
      let y=5;ctx.moveTo(6,y);
      for(let i=0;i<8;i++){ctx.lineTo(9,y+2.5);ctx.lineTo(6,y+5);y+=5;}
      ctx.lineTo(4,0);ctx.closePath();ctx.fillStyle=bg;ctx.fill();
      ctx.beginPath();ctx.moveTo(-5,4);ctx.lineTo(-6,40);ctx.strokeStyle=`rgba(80,255,120,${.2+drip*.4})`;ctx.lineWidth=3;ctx.stroke();
      for(let i=0;i<3;i++){const dy=((t*1.5+i*20)%40);ctx.beginPath();ctx.arc(-4+i*2,20+dy,1.5,0,Math.PI*2);ctx.fillStyle=`rgba(50,255,100,${.6*(1-dy/40)})`;ctx.fill();}
      const gg=ctx.createLinearGradient(-12,0,12,0);gg.addColorStop(0,"#001108");gg.addColorStop(.5,"#224422");gg.addColorStop(1,"#001108");
      ctx.beginPath();ctx.moveTo(-12,44);ctx.lineTo(-12,52);ctx.lineTo(12,52);ctx.lineTo(12,44);ctx.lineTo(8,46);ctx.lineTo(-8,46);ctx.closePath();
      ctx.fillStyle=gg;ctx.fill();
      const hg=ctx.createLinearGradient(-7,0,7,0);hg.addColorStop(0,"#001108");hg.addColorStop(.4,"#1a4422");hg.addColorStop(1,"#001108");
      ctx.beginPath();ctx.roundRect(-7,52,14,22,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<7;i++){ctx.strokeStyle=`rgba(50,180,80,${.15+i*.02})`;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-7,54+i*3);ctx.lineTo(7,54+i*3);ctx.stroke();}
      ctx.beginPath();ctx.arc(0,75,6,0,Math.PI*2);ctx.fillStyle="#002211";ctx.fill();
      ctx.font="9px sans-serif";ctx.textAlign="center";ctx.fillStyle=`rgba(80,255,100,${.6+drip*.4})`;ctx.fillText("☠",0,78);
    }
  },
  {
    id:"dark", name:"TUNGI", price:945, tier:"ortacha", tip:"Assassin shpagi", b1:"#445566",
    draw(ctx,t){
      const bg=ctx.createLinearGradient(-5,0,5,0);
      bg.addColorStop(0,"#0a0a14");bg.addColorStop(.4,"#2a3a4a");bg.addColorStop(.5,"#5a6a7a");bg.addColorStop(.6,"#2a3a4a");bg.addColorStop(1,"#0a0a14");
      ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(-4,36);ctx.lineTo(-5,44);ctx.lineTo(5,44);ctx.lineTo(4,36);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      ctx.beginPath();ctx.moveTo(0,-2);ctx.lineTo(0,40);ctx.strokeStyle="rgba(100,120,140,.5)";ctx.lineWidth=.5;ctx.stroke();
      ctx.save();ctx.globalAlpha=.15;ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(-4,36);ctx.lineTo(-5,44);ctx.lineTo(0,44);ctx.closePath();ctx.fillStyle="#000";ctx.fill();ctx.restore();
      ctx.fillStyle="#111820";ctx.fillRect(-10,44,20,5);ctx.strokeStyle="#334455";ctx.lineWidth=1;ctx.strokeRect(-10,44,20,5);
      const hg=ctx.createLinearGradient(-6,0,6,0);hg.addColorStop(0,"#050810");hg.addColorStop(.5,"#1a2530");hg.addColorStop(1,"#050810");
      ctx.beginPath();ctx.roundRect(-6,49,12,24,1);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<10;i++){const shade=i%2===0?"rgba(40,60,80,.6)":"rgba(0,0,0,.4)";ctx.fillStyle=shade;ctx.fillRect(-6,50+i*2.3,12,2.3);}
      ctx.beginPath();ctx.arc(0,73,5,0,Math.PI*2);ctx.fillStyle="#0a1018";ctx.fill();ctx.strokeStyle="#334455";ctx.lineWidth=1.5;ctx.stroke();
      ctx.beginPath();ctx.arc(0,73,2,0,Math.PI*2);ctx.fillStyle="#1a2530";ctx.fill();
    }
  },
  {
    id:"fire", name:"OLOV", price:1100, tier:"ortacha", tip:"Alanga pichoq", b1:"#ff8833",
    draw(ctx,t){
      const flame=Math.sin(t*.12)*.5+.5;
      const bg=ctx.createLinearGradient(-8,0,8,0);
      bg.addColorStop(0,"#660000");bg.addColorStop(.3,"#cc4400");bg.addColorStop(.5,"#ff8833");bg.addColorStop(.7,"#cc4400");bg.addColorStop(1,"#660000");
      ctx.beginPath();ctx.moveTo(0,-4);ctx.bezierCurveTo(5,5,7,18,6,30);ctx.lineTo(7,44);ctx.lineTo(-7,44);ctx.lineTo(-6,30);ctx.bezierCurveTo(-7,18,-5,5,0,-4);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      for(let i=0;i<5;i++){const fy=4+i*7,fw=3+flame*2;ctx.beginPath();ctx.ellipse(-1,fy,fw,3,0,0,Math.PI*2);ctx.fillStyle=`rgba(255,200,50,${.2+flame*.25})`;ctx.fill();}
      ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(-1,36);ctx.strokeStyle="rgba(255,200,100,.5)";ctx.lineWidth=1;ctx.stroke();
      const gg=ctx.createLinearGradient(-12,0,12,0);gg.addColorStop(0,"#3a0000");gg.addColorStop(.5,"#aa3300");gg.addColorStop(1,"#3a0000");
      ctx.beginPath();ctx.moveTo(-12,44);ctx.lineTo(-12,52);ctx.lineTo(12,52);ctx.lineTo(12,44);ctx.closePath();ctx.fillStyle=gg;ctx.fill();
      ctx.beginPath();ctx.arc(-12,48,4,0,Math.PI*2);ctx.fillStyle="#880000";ctx.fill();
      ctx.beginPath();ctx.arc(12,48,4,0,Math.PI*2);ctx.fillStyle="#880000";ctx.fill();
      const hg=ctx.createLinearGradient(-8,0,8,0);hg.addColorStop(0,"#1a0000");hg.addColorStop(.4,"#661100");hg.addColorStop(1,"#1a0000");
      ctx.beginPath();ctx.roundRect(-8,52,16,22,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<6;i++){ctx.fillStyle=`rgba(255,80,20,${.08+flame*.08})`;ctx.fillRect(-7,54+i*3.2,14,2.5);}
      ctx.beginPath();ctx.arc(0,75,6,0,Math.PI*2);const fg=ctx.createRadialGradient(0,73,1,0,75,6);fg.addColorStop(0,"#ffaa00");fg.addColorStop(1,"#880000");ctx.fillStyle=fg;ctx.fill();
    }
  },
  {
    id:"ice", name:"MUZ", price:1195, tier:"ortacha", tip:"Sovuq pichoq", b1:"#88ddff",
    draw(ctx,t){
      const frost=Math.sin(t*.07)*.5+.5;
      const bg=ctx.createLinearGradient(-7,0,7,0);
      bg.addColorStop(0,"#002244");bg.addColorStop(.3,"#4499cc");bg.addColorStop(.5,"#aaeeff");bg.addColorStop(.7,"#4499cc");bg.addColorStop(1,"#002244");
      ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(-4,15);ctx.lineTo(-6,32);ctx.lineTo(-6,44);ctx.lineTo(6,44);ctx.lineTo(6,32);ctx.lineTo(4,15);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(-4,15);ctx.strokeStyle=`rgba(200,240,255,${.5+frost*.3})`;ctx.lineWidth=1;ctx.stroke();
      ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(4,15);ctx.strokeStyle="rgba(100,180,220,.4)";ctx.lineWidth=1;ctx.stroke();
      for(let i=0;i<3;i++){ctx.beginPath();ctx.arc((i-1)*3,10+i*9,1.5,0,Math.PI*2);ctx.fillStyle=`rgba(200,240,255,${.3+frost*.4})`;ctx.fill();}
      const gg=ctx.createLinearGradient(-12,0,12,0);gg.addColorStop(0,"#001122");gg.addColorStop(.5,"#3377aa");gg.addColorStop(1,"#001122");
      ctx.beginPath();ctx.moveTo(-12,46);ctx.lineTo(-10,44);ctx.lineTo(10,44);ctx.lineTo(12,46);ctx.lineTo(10,52);ctx.lineTo(-10,52);ctx.closePath();
      ctx.fillStyle=gg;ctx.fill();
      ctx.beginPath();ctx.arc(0,48,2,0,Math.PI*2);ctx.fillStyle=`rgba(180,240,255,${.5+frost*.4})`;ctx.fill();
      const hg=ctx.createLinearGradient(-8,0,8,0);hg.addColorStop(0,"#001122");hg.addColorStop(.4,"#224466");hg.addColorStop(1,"#001122");
      ctx.beginPath();ctx.roundRect(-8,52,16,22,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<5;i++){ctx.fillStyle=`rgba(100,200,255,${.1+frost*.08})`;ctx.fillRect(-7,54+i*4,14,2.5);}
      ctx.beginPath();ctx.arc(0,75,6,0,Math.PI*2);const ig=ctx.createRadialGradient(-2,73,1,0,75,6);ig.addColorStop(0,"#ccffff");ig.addColorStop(1,"#002244");ctx.fillStyle=ig;ctx.fill();
      ctx.strokeStyle=`rgba(150,220,255,${.4+frost*.4})`;ctx.lineWidth=1.5;ctx.stroke();
    }
  },
  {
    id:"obsidian", name:"OBSIDIAN", price:1265, tier:"ortacha", tip:"Vulkan shishi", b1:"#9966ff",
    draw(ctx,t){
      const gleam=Math.sin(t*.09)*.5+.5;
      const bg=ctx.createLinearGradient(-8,0,8,0);
      bg.addColorStop(0,"#0a0010");bg.addColorStop(.3,"#330066");bg.addColorStop(.5,"#7722aa");bg.addColorStop(.7,"#330066");bg.addColorStop(1,"#0a0010");
      ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(-5,12);ctx.lineTo(-8,28);ctx.lineTo(-7,44);ctx.lineTo(7,44);ctx.lineTo(8,28);ctx.lineTo(5,12);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      ctx.save();ctx.globalAlpha=.2+gleam*.25;
      const sg=ctx.createLinearGradient(-8,0,8,44);sg.addColorStop(0,"rgba(200,150,255,0)");sg.addColorStop(.5,"rgba(255,255,255,.8)");sg.addColorStop(1,"rgba(200,150,255,0)");
      ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(-8,28);ctx.lineTo(-7,44);ctx.lineTo(7,44);ctx.lineTo(8,28);ctx.closePath();ctx.fillStyle=sg;ctx.fill();ctx.restore();
      ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(-5,12);ctx.strokeStyle=`rgba(200,150,255,${.5+gleam*.3})`;ctx.lineWidth=1;ctx.stroke();
      ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(5,12);ctx.strokeStyle="rgba(150,100,200,.4)";ctx.lineWidth=.8;ctx.stroke();
      const gg=ctx.createLinearGradient(-12,0,12,0);gg.addColorStop(0,"#050008");gg.addColorStop(.5,"#4a1166");gg.addColorStop(1,"#050008");
      ctx.beginPath();ctx.moveTo(-12,46);ctx.lineTo(-10,44);ctx.lineTo(10,44);ctx.lineTo(12,46);ctx.lineTo(10,52);ctx.lineTo(-10,52);ctx.closePath();ctx.fillStyle=gg;ctx.fill();
      ctx.beginPath();ctx.arc(0,48,3,0,Math.PI*2);ctx.fillStyle=`rgba(200,100,255,${.5+gleam*.4})`;ctx.fill();
      const hg=ctx.createLinearGradient(-8,0,8,0);hg.addColorStop(0,"#05000a");hg.addColorStop(.4,"#2a0044");hg.addColorStop(1,"#05000a");
      ctx.beginPath();ctx.roundRect(-8,52,16,22,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<5;i++){ctx.fillStyle=`rgba(150,80,255,${.08+gleam*.08})`;ctx.fillRect(-7,54+i*4,14,2.5);}
      ctx.beginPath();ctx.arc(0,75,6,0,Math.PI*2);const pg=ctx.createRadialGradient(-2,73,1,0,75,6);pg.addColorStop(0,"#cc88ff");pg.addColorStop(1,"#0a0010");ctx.fillStyle=pg;ctx.fill();
      ctx.strokeStyle=`rgba(180,100,255,${.4+gleam*.4})`;ctx.lineWidth=1.5;ctx.stroke();
    }
  },

  /* ────────────── QIMMAT TOIFA ────────────── */
  {
    id:"rainbow", name:"KAMALAK", price:1345, tier:"qimmat", tip:"Rang-barang", b1:"#ff88ff",
    draw(ctx,t){
      const phase=t*.04;
      const bg=ctx.createLinearGradient(-10,-2,10,44);
      bg.addColorStop(0,`hsl(${(phase*60)%360},100%,60%)`);bg.addColorStop(.2,`hsl(${(phase*60+72)%360},100%,65%)`);
      bg.addColorStop(.4,`hsl(${(phase*60+144)%360},100%,65%)`);bg.addColorStop(.6,`hsl(${(phase*60+216)%360},100%,65%)`);
      bg.addColorStop(.8,`hsl(${(phase*60+288)%360},100%,65%)`);bg.addColorStop(1,`hsl(${(phase*60+360)%360},100%,60%)`);
      ctx.beginPath();ctx.moveTo(0,-2);ctx.lineTo(-9,30);ctx.lineTo(-10,44);ctx.lineTo(10,44);ctx.lineTo(9,30);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      for(let i=0;i<5;i++){const sx=Math.sin(phase+i*1.2)*6,sy=8+i*7;ctx.beginPath();ctx.arc(sx,sy,1.5,0,Math.PI*2);ctx.fillStyle=`rgba(255,255,255,${.4+Math.sin(phase*2+i)*.3})`;ctx.fill();}
      const gColors=[0,60,120,180,240,300];
      gColors.forEach((h,i)=>{ctx.fillStyle=`hsl(${(h+phase*30)%360},100%,60%)`;ctx.fillRect(-12+i*4,44,4,7);});
      ctx.strokeStyle="rgba(255,255,255,.4)";ctx.lineWidth=1;ctx.strokeRect(-12,44,24,7);
      const hg=ctx.createLinearGradient(-8,0,8,0);
      hg.addColorStop(0,`hsl(${(phase*40)%360},80%,25%)`);hg.addColorStop(.5,`hsl(${(phase*40+180)%360},80%,35%)`);hg.addColorStop(1,`hsl(${(phase*40)%360},80%,25%)`);
      ctx.beginPath();ctx.roundRect(-8,51,16,22,3);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<4;i++){ctx.font="8px sans-serif";ctx.textAlign="center";ctx.fillStyle=`hsl(${(phase*60+i*90)%360},100%,70%)`;ctx.fillText("✦",0,55+i*5.5);}
      ctx.beginPath();ctx.arc(0,74,7,0,Math.PI*2);const pg=ctx.createRadialGradient(-2,-2+74,1,0,74,7);pg.addColorStop(0,`hsl(${(phase*60)%360},100%,80%)`);pg.addColorStop(1,`hsl(${(phase*60+180)%360},100%,40%)`);ctx.fillStyle=pg;ctx.fill();
    }
  },
  {
    id:"diamond", name:"BRILLIANT", price:1395, tier:"qimmat", tip:"Eng noyob tosh", b1:"#aaffff",
    draw(ctx,t){
      const pulse=Math.sin(t*.06)*.5+.5;
      const bg=ctx.createLinearGradient(-9,0,9,0);
      bg.addColorStop(0,"#004466");bg.addColorStop(.25,"#88eeff");bg.addColorStop(.5,"#ffffff");bg.addColorStop(.75,"#88eeff");bg.addColorStop(1,"#004466");
      ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(-5,15);ctx.lineTo(-8,30);ctx.lineTo(-7,44);ctx.lineTo(7,44);ctx.lineTo(8,30);ctx.lineTo(5,15);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(-5,15);ctx.strokeStyle="rgba(255,255,255,.7)";ctx.lineWidth=.8;ctx.stroke();
      ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(5,15);ctx.strokeStyle="rgba(100,200,255,.5)";ctx.lineWidth=.8;ctx.stroke();
      ctx.beginPath();ctx.moveTo(-5,15);ctx.lineTo(5,15);ctx.strokeStyle="rgba(255,255,255,.4)";ctx.lineWidth=.5;ctx.stroke();
      ctx.save();ctx.globalAlpha=.2+pulse*.3;const sg=ctx.createLinearGradient(-9,0,9,44);sg.addColorStop(0,"rgba(200,255,255,0)");sg.addColorStop(.5,"rgba(255,255,255,.8)");sg.addColorStop(1,"rgba(200,255,255,0)");
      ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(-8,30);ctx.lineTo(-7,44);ctx.lineTo(7,44);ctx.lineTo(8,30);ctx.closePath();ctx.fillStyle=sg;ctx.fill();ctx.restore();
      const gg=ctx.createLinearGradient(-14,0,14,0);gg.addColorStop(0,"#003344");gg.addColorStop(.3,"#88ccdd");gg.addColorStop(.5,"#ccffff");gg.addColorStop(.7,"#88ccdd");gg.addColorStop(1,"#003344");
      ctx.beginPath();ctx.moveTo(-14,46);ctx.lineTo(-10,44);ctx.lineTo(10,44);ctx.lineTo(14,46);ctx.lineTo(12,50);ctx.lineTo(10,52);ctx.lineTo(-10,52);ctx.lineTo(-12,50);ctx.closePath();ctx.fillStyle=gg;ctx.fill();
      [-8,0,8].forEach(x=>{ctx.beginPath();ctx.moveTo(x,45);ctx.lineTo(x-2,48);ctx.lineTo(x,51);ctx.lineTo(x+2,48);ctx.closePath();ctx.fillStyle=`rgba(160,240,255,${.7+pulse*.3})`;ctx.fill();});
      const hg=ctx.createLinearGradient(-8,0,8,0);hg.addColorStop(0,"#001a22");hg.addColorStop(.4,"#115577");hg.addColorStop(1,"#001a22");
      ctx.beginPath();ctx.roundRect(-8,52,16,22,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<5;i++){ctx.fillStyle=`rgba(160,240,255,${.06+pulse*.06})`;ctx.beginPath();ctx.roundRect(-7,54+i*4,14,3,1);ctx.fill();}
      ctx.beginPath();ctx.arc(0,75,7,0,Math.PI*2);const dp=ctx.createRadialGradient(-2,73,1,0,75,7);dp.addColorStop(0,"#ffffff");dp.addColorStop(.5,`rgba(100,220,255,${.8+pulse*.2})`);dp.addColorStop(1,"#002233");ctx.fillStyle=dp;ctx.fill();
      ctx.strokeStyle=`rgba(160,240,255,${.5+pulse*.5})`;ctx.lineWidth=1.5;ctx.stroke();
    }
  },
  {
    id:"lava", name:"LAVA", price:1445, tier:"qimmat", tip:"Vulkan qilichi", b1:"#ff6600",
    draw(ctx,t){
      const melt=Math.sin(t*.08)*.5+.5;
      const bg=ctx.createLinearGradient(-8,0,8,0);
      bg.addColorStop(0,"#330000");bg.addColorStop(.25,"#882200");bg.addColorStop(.5,"#ff5500");bg.addColorStop(.75,"#882200");bg.addColorStop(1,"#330000");
      ctx.beginPath();ctx.moveTo(0,-3);ctx.lineTo(-7,26);ctx.lineTo(-9,44);ctx.lineTo(9,44);ctx.lineTo(7,26);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      for(let i=0;i<6;i++){const lx=(Math.sin(t*.05+i)*4),ly=5+i*6;ctx.beginPath();ctx.ellipse(lx,ly,3,1.5,.3,0,Math.PI*2);ctx.fillStyle=`rgba(255,${150+melt*80},0,${.3+melt*.2})`;ctx.fill();}
      ctx.beginPath();ctx.moveTo(0,-3);ctx.lineTo(-1,36);ctx.strokeStyle=`rgba(255,180,0,${.4+melt*.3})`;ctx.lineWidth=2;ctx.stroke();
      const gg=ctx.createLinearGradient(-13,0,13,0);gg.addColorStop(0,"#220000");gg.addColorStop(.3,"#772200");gg.addColorStop(.7,"#aa3300");gg.addColorStop(1,"#220000");
      ctx.beginPath();ctx.moveTo(-13,44);ctx.lineTo(-13,54);ctx.lineTo(13,54);ctx.lineTo(13,44);ctx.closePath();ctx.fillStyle=gg;ctx.fill();
      const hg=ctx.createLinearGradient(-8,0,8,0);hg.addColorStop(0,"#110000");hg.addColorStop(.4,"#551100");hg.addColorStop(1,"#110000");
      ctx.beginPath();ctx.roundRect(-8,54,16,22,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<7;i++){ctx.fillStyle=`rgba(255,${80+melt*60},0,${.08+i*.015})`;ctx.fillRect(-7,55+i*3,14,2.5);}
      ctx.beginPath();ctx.arc(0,77,6.5,0,Math.PI*2);const lg=ctx.createRadialGradient(-2,75,1,0,77,6.5);lg.addColorStop(0,"#ffaa00");lg.addColorStop(.5,"#ff4400");lg.addColorStop(1,"#220000");ctx.fillStyle=lg;ctx.fill();
    }
  },
  {
    id:"storm", name:"BO'RON", price:1600, tier:"qimmat", tip:"Chaqmoq pichoq", b1:"#88aaff",
    draw(ctx,t){
      const bolt=Math.sin(t*.15)*.5+.5;
      const bg=ctx.createLinearGradient(-7,0,7,0);
      bg.addColorStop(0,"#001133");bg.addColorStop(.3,"#2244aa");bg.addColorStop(.5,"#6688ee");bg.addColorStop(.7,"#2244aa");bg.addColorStop(1,"#001133");
      ctx.beginPath();ctx.moveTo(2,-4);ctx.lineTo(-5,16);ctx.lineTo(2,16);ctx.lineTo(-6,44);ctx.lineTo(6,44);ctx.lineTo(4,28);ctx.lineTo(8,28);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      ctx.save();ctx.globalAlpha=.2+bolt*.5;
      ctx.beginPath();ctx.moveTo(2,-4);ctx.lineTo(-5,16);ctx.lineTo(2,16);ctx.lineTo(-6,44);ctx.strokeStyle="#aaccff";ctx.lineWidth=2;ctx.stroke();ctx.restore();
      for(let i=0;i<3;i++){ctx.beginPath();ctx.arc((i-1)*4,10+i*10,1,0,Math.PI*2);ctx.fillStyle=`rgba(180,220,255,${bolt*.6})`;ctx.fill();}
      const gg=ctx.createLinearGradient(-12,0,12,0);gg.addColorStop(0,"#000a22");gg.addColorStop(.5,"#1133aa");gg.addColorStop(1,"#000a22");
      ctx.fillStyle=gg;ctx.fillRect(-12,44,24,8);
      ctx.beginPath();ctx.arc(-12,48,4,Math.PI*1.5,Math.PI*.5,true);ctx.strokeStyle=`rgba(100,160,255,${.4+bolt*.3})`;ctx.lineWidth=2;ctx.stroke();
      ctx.beginPath();ctx.arc(12,48,4,Math.PI*.5,Math.PI*1.5,true);ctx.strokeStyle=`rgba(100,160,255,${.4+bolt*.3})`;ctx.lineWidth=2;ctx.stroke();
      const hg=ctx.createLinearGradient(-8,0,8,0);hg.addColorStop(0,"#000a1a");hg.addColorStop(.4,"#0a2244");hg.addColorStop(1,"#000a1a");
      ctx.beginPath();ctx.roundRect(-8,52,16,22,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<6;i++){ctx.fillStyle=`rgba(100,160,255,${.08+bolt*.06})`;ctx.fillRect(-7,54+i*3.2,14,2.5);}
      ctx.beginPath();ctx.arc(0,75,6,0,Math.PI*2);const sg=ctx.createRadialGradient(-2,73,1,0,75,6);sg.addColorStop(0,`rgba(180,220,255,${.8+bolt*.2})`);sg.addColorStop(1,"#001133");ctx.fillStyle=sg;ctx.fill();
    }
  },
  {
    id:"void", name:"BO'SHLIQ", price:1695, tier:"qimmat", tip:"Qorong'u bo'shliq", b1:"#6622aa",
    draw(ctx,t){
      const ripple=Math.sin(t*.07)*.5+.5;
      const bg=ctx.createLinearGradient(-8,0,8,0);
      bg.addColorStop(0,"#000005");bg.addColorStop(.3,"#110033");bg.addColorStop(.5,"#4400aa");bg.addColorStop(.7,"#110033");bg.addColorStop(1,"#000005");
      ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(-6,18);ctx.lineTo(-8,44);ctx.lineTo(8,44);ctx.lineTo(6,18);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      for(let i=0;i<4;i++){ctx.save();ctx.translate(0,8+i*9);ctx.rotate(t*.03+i*.8);ctx.beginPath();ctx.arc(0,0,3+i,0,Math.PI*2);ctx.strokeStyle=`rgba(150,50,255,${.15+ripple*.15})`;ctx.lineWidth=.8;ctx.stroke();ctx.restore();}
      ctx.save();ctx.globalAlpha=.12+ripple*.1;ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(-6,18);ctx.lineTo(-8,44);ctx.lineTo(0,44);ctx.closePath();ctx.fillStyle="#8844ff";ctx.fill();ctx.restore();
      const gg=ctx.createLinearGradient(-12,0,12,0);gg.addColorStop(0,"#000003");gg.addColorStop(.5,"#220055");gg.addColorStop(1,"#000003");
      ctx.beginPath();ctx.moveTo(-12,46);ctx.lineTo(-10,44);ctx.lineTo(10,44);ctx.lineTo(12,46);ctx.lineTo(10,52);ctx.lineTo(-10,52);ctx.closePath();ctx.fillStyle=gg;ctx.fill();
      for(let i=0;i<3;i++){const a=t*.08+i*Math.PI*2/3;ctx.beginPath();ctx.arc(Math.cos(a)*5,48+Math.sin(a)*2,1.5,0,Math.PI*2);ctx.fillStyle=`rgba(180,80,255,${.4+ripple*.3})`;ctx.fill();}
      const hg=ctx.createLinearGradient(-8,0,8,0);hg.addColorStop(0,"#000003");hg.addColorStop(.4,"#110033");hg.addColorStop(1,"#000003");
      ctx.beginPath();ctx.roundRect(-8,52,16,22,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<5;i++){ctx.fillStyle=`rgba(120,40,220,${.08+ripple*.06})`;ctx.fillRect(-7,54+i*4,14,2.5);}
      ctx.beginPath();ctx.arc(0,75,6,0,Math.PI*2);const pg=ctx.createRadialGradient(0,75,0,0,75,6);pg.addColorStop(0,`rgba(150,50,255,${.6+ripple*.3})`);pg.addColorStop(.6,"#220055");pg.addColorStop(1,"#000003");ctx.fillStyle=pg;ctx.fill();
      ctx.strokeStyle=`rgba(150,50,255,${.3+ripple*.3})`;ctx.lineWidth=1.5;ctx.stroke();
    }
  },
  {
    id:"solar", name:"QUYOSH", price:1785, tier:"qimmat", tip:"Quyosh nuri", b1:"#ffdd44",
    draw(ctx,t){
      const glow=Math.sin(t*.06)*.5+.5;
      const bg=ctx.createLinearGradient(-8,0,8,0);
      bg.addColorStop(0,"#553300");bg.addColorStop(.3,"#cc8800");bg.addColorStop(.5,"#ffdd44");bg.addColorStop(.7,"#cc8800");bg.addColorStop(1,"#553300");
      ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(-7,28);ctx.lineTo(-8,44);ctx.lineTo(8,44);ctx.lineTo(7,28);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      ctx.save();ctx.globalAlpha=.15+glow*.2;
      ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(-7,28);ctx.lineTo(-8,44);ctx.lineTo(8,44);ctx.lineTo(7,28);ctx.closePath();
      ctx.fillStyle="#ffff88";ctx.fill();ctx.restore();
      for(let i=0;i<4;i++){ctx.save();ctx.translate(0,8+i*9);ctx.rotate(t*.04);ctx.beginPath();ctx.moveTo(-4,0);ctx.lineTo(4,0);ctx.moveTo(0,-4);ctx.lineTo(0,4);ctx.strokeStyle=`rgba(255,220,80,${.2+glow*.2})`;ctx.lineWidth=1;ctx.stroke();ctx.restore();}
      const gg=ctx.createLinearGradient(-14,0,14,0);gg.addColorStop(0,"#442200");gg.addColorStop(.5,"#cc7700");gg.addColorStop(1,"#442200");
      ctx.beginPath();ctx.moveTo(-14,46);ctx.lineTo(-10,44);ctx.lineTo(10,44);ctx.lineTo(14,46);ctx.lineTo(14,52);ctx.lineTo(-14,52);ctx.closePath();ctx.fillStyle=gg;ctx.fill();
      ctx.beginPath();ctx.arc(0,48,3,0,Math.PI*2);ctx.fillStyle=`rgba(255,230,100,${.6+glow*.3})`;ctx.fill();
      const hg=ctx.createLinearGradient(-8,0,8,0);hg.addColorStop(0,"#221100");hg.addColorStop(.4,"#885500");hg.addColorStop(1,"#221100");
      ctx.beginPath();ctx.roundRect(-8,52,16,22,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<5;i++){ctx.fillStyle=`rgba(255,200,50,${.1+glow*.08})`;ctx.fillRect(-7,54+i*4,14,2.5);}
      ctx.beginPath();ctx.arc(0,75,7,0,Math.PI*2);const sg=ctx.createRadialGradient(-2,73,1,0,75,7);sg.addColorStop(0,"#ffee88");sg.addColorStop(.5,`rgba(255,170,0,${.8+glow*.2})`);sg.addColorStop(1,"#331100");ctx.fillStyle=sg;ctx.fill();
      ctx.strokeStyle=`rgba(255,220,80,${.4+glow*.4})`;ctx.lineWidth=1.5;ctx.stroke();
    }
  },
  {
    id:"cosmic", name:"KOSMIK", price:1895, tier:"qimmat", tip:"Galaktika pichoq", b1:"#aa88ff",
    draw(ctx,t){
      const spin=t*.03;
      const bg=ctx.createLinearGradient(-8,0,8,0);
      bg.addColorStop(0,"#050010");bg.addColorStop(.25,`hsl(${(spin*30)%360},60%,25%)`);bg.addColorStop(.5,`hsl(${(spin*30+120)%360},80%,55%)`);
      bg.addColorStop(.75,`hsl(${(spin*30+240)%360},60%,25%)`);bg.addColorStop(1,"#050010");
      ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(-7,24);ctx.lineTo(-8,44);ctx.lineTo(8,44);ctx.lineTo(7,24);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      for(let i=0;i<8;i++){const a=spin+i*Math.PI/4,r=3+i*3.5,sx=Math.cos(a)*r*.5,sy=8+i*4.5;ctx.beginPath();ctx.arc(sx,sy,1,0,Math.PI*2);ctx.fillStyle=`hsl(${(spin*60+i*45)%360},100%,70%)`;ctx.fill();}
      const gg=ctx.createLinearGradient(-14,0,14,0);gg.addColorStop(0,"#030008");gg.addColorStop(.3,`hsl(${(spin*20)%360},50%,18%)`);gg.addColorStop(.7,`hsl(${(spin*20+180)%360},50%,18%)`);gg.addColorStop(1,"#030008");
      ctx.beginPath();ctx.moveTo(-14,46);ctx.lineTo(-10,44);ctx.lineTo(10,44);ctx.lineTo(14,46);ctx.lineTo(12,52);ctx.lineTo(-12,52);ctx.closePath();ctx.fillStyle=gg;ctx.fill();
      for(let i=0;i<3;i++){const a=spin*2+i*Math.PI*2/3;ctx.beginPath();ctx.arc(Math.cos(a)*4,48+Math.sin(a)*2,1.8,0,Math.PI*2);ctx.fillStyle=`hsl(${(spin*60+i*120)%360},100%,65%)`;ctx.fill();}
      const hg=ctx.createLinearGradient(-8,0,8,0);hg.addColorStop(0,"#030008");hg.addColorStop(.4,"#0a0025");hg.addColorStop(1,"#030008");
      ctx.beginPath();ctx.roundRect(-8,52,16,22,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<5;i++){ctx.fillStyle=`hsl(${(spin*40+i*30)%360},70%,25%)`;ctx.fillRect(-7,54+i*4,14,2.5);}
      ctx.beginPath();ctx.arc(0,75,7,0,Math.PI*2);const pg=ctx.createRadialGradient(-2,73,1,0,75,7);pg.addColorStop(0,`hsl(${(spin*60)%360},100%,80%)`);pg.addColorStop(.6,`hsl(${(spin*60+180)%360},80%,40%)`);pg.addColorStop(1,"#030008");ctx.fillStyle=pg;ctx.fill();
      ctx.strokeStyle=`hsl(${(spin*60+90)%360},80%,55%)`;ctx.lineWidth=1.5;ctx.stroke();
    }
  },
  {
    id:"angel", name:"FARISHTA", price:2000, tier:"qimmat", tip:"Osmon qilich", b1:"#eeeeff",
    draw(ctx,t){
      const holy=Math.sin(t*.06)*.5+.5;
      const bg=ctx.createLinearGradient(-7,0,7,0);
      bg.addColorStop(0,"#8888aa");bg.addColorStop(.3,"#ddddff");bg.addColorStop(.5,"#ffffff");bg.addColorStop(.7,"#ddddff");bg.addColorStop(1,"#8888aa");
      ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(-4,16);ctx.lineTo(-6,44);ctx.lineTo(6,44);ctx.lineTo(4,16);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      ctx.save();ctx.globalAlpha=.15+holy*.2;ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(-4,16);ctx.lineTo(-6,44);ctx.lineTo(6,44);ctx.lineTo(4,16);ctx.closePath();ctx.fillStyle="#aaffff";ctx.fill();ctx.restore();
      ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(-1,38);ctx.strokeStyle=`rgba(200,200,255,${.5+holy*.3})`;ctx.lineWidth=1;ctx.stroke();
      for(let i=0;i<4;i++){ctx.beginPath();ctx.arc((i%2===0?-2:2),4+i*10,1.5,0,Math.PI*2);ctx.fillStyle=`rgba(220,220,255,${.4+holy*.3})`;ctx.fill();}
      const gg=ctx.createLinearGradient(-14,0,14,0);gg.addColorStop(0,"#5566aa");gg.addColorStop(.4,"#ccddef");gg.addColorStop(.6,"#ffffff");gg.addColorStop(1,"#5566aa");
      ctx.beginPath();ctx.moveTo(-14,46);ctx.quadraticCurveTo(-7,42,0,44);ctx.quadraticCurveTo(7,42,14,46);ctx.quadraticCurveTo(7,50,0,52);ctx.quadraticCurveTo(-7,50,-14,46);ctx.closePath();ctx.fillStyle=gg;ctx.fill();
      ctx.beginPath();ctx.arc(0,46,3,0,Math.PI*2);ctx.fillStyle=`rgba(220,220,255,${.6+holy*.3})`;ctx.fill();
      const hg=ctx.createLinearGradient(-8,0,8,0);hg.addColorStop(0,"#334455");hg.addColorStop(.4,"#8899cc");hg.addColorStop(1,"#334455");
      ctx.beginPath();ctx.roundRect(-8,52,16,22,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<5;i++){ctx.fillStyle=`rgba(200,210,255,${.1+holy*.07})`;ctx.fillRect(-7,54+i*4,14,2.5);}
      ctx.beginPath();ctx.arc(0,75,7,0,Math.PI*2);const pg=ctx.createRadialGradient(-2,73,1,0,75,7);pg.addColorStop(0,"#ffffff");pg.addColorStop(.5,`rgba(180,190,255,${.8+holy*.2})`);pg.addColorStop(1,"#334455");ctx.fillStyle=pg;ctx.fill();
      ctx.strokeStyle=`rgba(200,210,255,${.5+holy*.4})`;ctx.lineWidth=1.5;ctx.stroke();
    }
  },
  {
    id:"demon", name:"SHAYTON", price:2300, tier:"qimmat", tip:"Jahannam qilich", b1:"#ff2233",
    draw(ctx,t){
      const evil=Math.sin(t*.08)*.5+.5;
      const bg=ctx.createLinearGradient(-9,0,9,0);
      bg.addColorStop(0,"#1a0000");bg.addColorStop(.25,"#660000");bg.addColorStop(.5,"#cc1100");bg.addColorStop(.75,"#660000");bg.addColorStop(1,"#1a0000");
      ctx.beginPath();ctx.moveTo(0,-7);ctx.lineTo(-3,8);ctx.lineTo(-8,20);ctx.lineTo(-9,44);ctx.lineTo(9,44);ctx.lineTo(8,20);ctx.lineTo(3,8);ctx.closePath();
      ctx.fillStyle=bg;ctx.fill();
      ctx.save();ctx.globalAlpha=.1+evil*.15;const dg=ctx.createLinearGradient(-9,0,9,44);dg.addColorStop(0,"rgba(255,50,0,0)");dg.addColorStop(.5,"rgba(255,100,0,.8)");dg.addColorStop(1,"rgba(255,50,0,0)");
      ctx.beginPath();ctx.moveTo(0,-7);ctx.lineTo(-9,44);ctx.lineTo(9,44);ctx.closePath();ctx.fillStyle=dg;ctx.fill();ctx.restore();
      for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-5+i*2,6+i*8);ctx.lineTo(-6+i*2,10+i*8);ctx.lineTo(-4+i*2,8+i*8);ctx.strokeStyle=`rgba(255,80,0,${.3+evil*.2})`;ctx.lineWidth=1.2;ctx.stroke();}
      ctx.beginPath();ctx.moveTo(-1,4);ctx.lineTo(-1,38);ctx.strokeStyle=`rgba(255,60,0,${.4+evil*.3})`;ctx.lineWidth=2;ctx.stroke();
      const gg=ctx.createLinearGradient(-14,0,14,0);gg.addColorStop(0,"#110000");gg.addColorStop(.3,"#770000");gg.addColorStop(.7,"#aa1100");gg.addColorStop(1,"#110000");
      ctx.beginPath();ctx.moveTo(-14,46);ctx.lineTo(-10,44);ctx.lineTo(10,44);ctx.lineTo(14,46);ctx.arc(14,50,4,Math.PI*1.5,Math.PI*.5);ctx.lineTo(10,54);ctx.lineTo(-10,54);ctx.arc(-14,50,4,Math.PI*.5,Math.PI*1.5);ctx.closePath();
      ctx.fillStyle=gg;ctx.fill();
      ctx.beginPath();ctx.arc(0,49,3.5,0,Math.PI*2);ctx.fillStyle=`rgba(255,0,0,${.5+evil*.4})`;ctx.fill();
      const hg=ctx.createLinearGradient(-9,0,9,0);hg.addColorStop(0,"#0a0000");hg.addColorStop(.4,"#441100");hg.addColorStop(1,"#0a0000");
      ctx.beginPath();ctx.roundRect(-9,54,18,22,2);ctx.fillStyle=hg;ctx.fill();
      for(let i=0;i<6;i++){ctx.fillStyle=`rgba(255,30,0,${.08+evil*.08})`;ctx.fillRect(-8,55.5+i*3.2,16,2.5);}
      ctx.beginPath();ctx.arc(0,77,7,0,Math.PI*2);const dv=ctx.createRadialGradient(-2,75,1,0,77,7);dv.addColorStop(0,`rgba(255,100,0,${.8+evil*.2})`);dv.addColorStop(.5,"#880000");dv.addColorStop(1,"#0a0000");ctx.fillStyle=dv;ctx.fill();
      ctx.strokeStyle=`rgba(255,50,0,${.4+evil*.4})`;ctx.lineWidth=2;ctx.stroke();
    }
  },
];

/* ── AUDIO ── */
let AC=null;
function getAC(){if(typeof window==="undefined")return null;if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C();}return AC;}
function noise(dur,vol=.5){try{const ac=getAC();if(!ac)return;const buf=ac.createBuffer(1,ac.sampleRate*dur,ac.sampleRate);const d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(ac.sampleRate*dur*.35));const src=ac.createBufferSource();src.buffer=buf;const gn=ac.createGain();src.connect(gn);gn.connect(ac.destination);gn.gain.setValueAtTime(vol,ac.currentTime);gn.gain.exponentialRampToValueAtTime(.001,ac.currentTime+dur);src.start();}catch(_){}}
function tone(freq,dur,vol=.15,type="sine"){try{const ac=getAC();if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.connect(g);g.connect(ac.destination);o.type=type;o.frequency.setValueAtTime(freq,ac.currentTime);o.frequency.exponentialRampToValueAtTime(freq*.3,ac.currentTime+dur);g.gain.setValueAtTime(vol,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+dur);o.start();o.stop(ac.currentTime+dur);}catch(_){}}
const playWhoosh=()=>tone(600,.18,.12,"sawtooth");
const playThunk=()=>{noise(.08,.4);tone(180,.1,.3);};
const playCrash=()=>noise(.4,.7);
const playBomb=()=>noise(.5,1.0);
const playCombo=()=>[0,.1,.2].forEach((t,i)=>setTimeout(()=>tone(440*(1+i*.25),.15,.15),t*1000));
const playSplit=()=>{noise(.35,1.0);tone(100,.3,.5,"sawtooth");};
const playBuy=()=>[0,.08,.16].forEach((t,i)=>setTimeout(()=>tone(440*(1.5**i),.1,.2),t*1000));
const playCoin=()=>{tone(880,.08,.2);setTimeout(()=>tone(1100,.08,.18),80);};

function adiff(a,b){return Math.abs(((a-b+Math.PI*3)%(Math.PI*2))-Math.PI);}
function rndAngle(used,minGap=.7){let a,t=0;do{a=Math.random()*Math.PI*2;t++;}while(used.some(u=>adiff(u,a)<minGap)&&t<80);return a;}
function mkItems(n){
  const cfg=STAGES[Math.min(n-1,19)];const used=[],items=[];
  const ac=Math.min(Math.floor(n/2),6);
  for(let i=0;i<ac;i++){const a=rndAngle(used);used.push(a);items.push({angle:a,type:"apple"});}
  if(cfg.hasBomb){const bc=Math.min(Math.floor(n/4),3);for(let i=0;i<bc;i++){const a=rndAngle(used,.85);used.push(a);items.push({angle:a,type:"bomb"});}}
  return items;
}
function mkStage(n,sc=0){
  const cfg=STAGES[Math.min(n-1,19)];
  return{n,sc,appleScore:0,maxK:cfg.knives,left:cfg.knives,base:cfg.speed,pat:cfg.pattern,boss:cfg.boss,ang:0,spd:cfg.speed,at:0,rt:0,stuck:[],items:mkItems(n),knife:null,alive:true,bossScale:1,bossT:0,logZoom:0,combo:0,lastHitTime:0};
}

/* ── REALISTIC LOG SPLIT PHYSICS ── */
function mkSplitPieces(logAng){
  const sectorNoise=[(Math.random()-.5)*.4,(Math.random()-.5)*.4,(Math.random()-.5)*.4];
  return[0,1,2].map(i=>{
    const baseStart=logAng+(i/3)*Math.PI*2;
    const baseEnd=logAng+((i+1)/3)*Math.PI*2;
    const sa=baseStart+sectorNoise[i];
    const ea=baseEnd+sectorNoise[(i+1)%3];
    const midAng=(sa+ea)/2;
    const sectorWidth=Math.abs(ea-sa);
    const mass=0.6+sectorWidth/(Math.PI*2/3)*0.8;
    const dirJitter=(Math.random()-.5)*.7;
    const speed=(2.5+Math.random()*3)/mass;
    const vx=Math.cos(midAng+dirJitter)*speed+(Math.random()-.5)*1.2;
    const vy=Math.sin(midAng+dirJitter)*speed-(1.2+Math.random()*2)/mass;
    const vrot=((Math.random()-.5)*.18)/mass;
    const startX=LCX+Math.cos(midAng)*LR*0.3;
    const startY=LCY+Math.sin(midAng)*LR*0.3;
    return{startAng:sa,endAng:ea,x:startX,y:startY,vx,vy,vrot,rot:0,mass,alpha:1,life:55+Math.floor(Math.random()*20),maxLife:70};
  });
}

/* ── CANVAS DRAW ── */
function drawLogPiece(ctx,p){
  if(p.life<=0||p.alpha<=0)return;
  ctx.save();
  ctx.globalAlpha=Math.max(0,p.alpha);
  ctx.translate(p.x,p.y);ctx.rotate(p.rot);
  ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,LR,p.startAng-p.rot,p.endAng-p.rot);ctx.closePath();
  const rg=ctx.createRadialGradient(-LR*.25,-LR*.25,LR*.08,0,0,LR);
  rg.addColorStop(0,"#a05020");rg.addColorStop(.45,"#6b3510");rg.addColorStop(1,"#2e1406");
  ctx.fillStyle=rg;
  ctx.shadowColor="rgba(0,0,0,.55)";ctx.shadowBlur=12;ctx.shadowOffsetX=3;ctx.shadowOffsetY=5;
  ctx.fill();ctx.shadowBlur=0;ctx.shadowOffsetX=0;ctx.shadowOffsetY=0;
  [14,28,42,56,LR-4].forEach((r,idx)=>{
    if(r>=LR)return;
    ctx.beginPath();ctx.arc(0,0,r,p.startAng-p.rot,p.endAng-p.rot);
    ctx.strokeStyle=`rgba(0,0,0,${.08+idx*.016})`;ctx.lineWidth=1.1;ctx.stroke();
  });
  ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,LR,p.startAng-p.rot,p.endAng-p.rot);ctx.closePath();
  ctx.strokeStyle="rgba(140,70,20,.85)";ctx.lineWidth=2.2;ctx.stroke();
  [p.startAng-p.rot,p.endAng-p.rot].forEach(a=>{
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*LR,Math.sin(a)*LR);
    ctx.strokeStyle="rgba(200,140,80,.45)";ctx.lineWidth=1.8;ctx.stroke();
  });
  ctx.restore();
}

function drawLog(ctx,ang,bossScale,bump,bumpDir,shake,cracks,bossT,boss){
  const sc=(bossScale||1)*(1+bump*.07*bumpDir);
  ctx.save();ctx.translate(LCX+shake.x,LCY+shake.y);ctx.rotate(ang);ctx.scale(sc,sc);
  ctx.shadowColor="rgba(0,0,0,.5)";ctx.shadowBlur=12;ctx.shadowOffsetX=4;ctx.shadowOffsetY=4;
  ctx.beginPath();ctx.arc(0,0,LR,0,Math.PI*2);
  const rg=ctx.createRadialGradient(-22,-22,8,0,0,LR);rg.addColorStop(0,"#a05020");rg.addColorStop(.45,"#6b3510");rg.addColorStop(1,"#2e1406");
  ctx.fillStyle=rg;ctx.fill();ctx.shadowBlur=0;ctx.shadowOffsetX=0;ctx.shadowOffsetY=0;
  [14,26,40,54,65].forEach((r,i)=>{ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.strokeStyle=`rgba(0,0,0,${.1+i*.022})`;ctx.lineWidth=1.3;ctx.stroke();});
  ctx.beginPath();ctx.arc(-18,-18,LR*.58,Math.PI*1.0,Math.PI*1.65);ctx.strokeStyle="rgba(255,190,90,.1)";ctx.lineWidth=16;ctx.stroke();
  ctx.beginPath();ctx.arc(0,0,LR,0,Math.PI*2);ctx.strokeStyle="rgba(140,70,20,.75)";ctx.lineWidth=3;ctx.stroke();
  cracks.forEach(c=>{ctx.save();ctx.rotate(c.ang);ctx.beginPath();ctx.moveTo(LR*.28,0);ctx.lineTo(LR*.6+Math.sin(c.ang*7)*4,Math.cos(c.ang*5)*5);ctx.lineTo(LR*.82+Math.cos(c.ang*3)*3,Math.sin(c.ang*4)*7);ctx.lineTo(LR*.93,Math.sin(c.ang*6)*4);ctx.strokeStyle=`rgba(0,0,0,${c.alpha})`;ctx.lineWidth=1.4;ctx.stroke();ctx.restore();});
  if(boss){ctx.beginPath();ctx.arc(0,0,LR+2,0,Math.PI*2);ctx.strokeStyle=`rgba(233,69,96,${.2+.12*Math.sin(bossT*2.2)})`;ctx.lineWidth=5;ctx.stroke();}
  ctx.restore();
}

let _frameT=0;
function drawKnifeAt(ctx,tx,ty,ang,trail,vamp,kId,shake){
  const kDef=KNIVES.find(k=>k.id===kId)||KNIVES[0];
  ctx.save();
  const voff=vamp?Math.sin(_frameT*.12)*vamp:0;
  ctx.translate(tx+shake.x,ty+shake.y);ctx.rotate(ang+voff);
  if(trail){
    for(let i=1;i<=7;i++){
      ctx.globalAlpha=.06-i*.007;
      ctx.beginPath();ctx.moveTo(0,i*12);ctx.lineTo(-4,22+i*12);ctx.lineTo(0,44+i*12);ctx.lineTo(4,22+i*12);
      ctx.closePath();ctx.fillStyle=kDef.b1;ctx.fill();
    }
    ctx.globalAlpha=1;
  }
  ctx.shadowColor="rgba(0,0,0,.4)";ctx.shadowBlur=8;ctx.shadowOffsetX=2;ctx.shadowOffsetY=2;
  kDef.draw(ctx,_frameT);
  ctx.restore();
}

function drawApple(ctx,ax,ay,shake){
  ctx.save();ctx.translate(ax+shake.x,ay+shake.y);
  ctx.shadowColor="rgba(0,0,0,.4)";ctx.shadowBlur=6;
  const ag=ctx.createRadialGradient(-4,-4,2,1,1,13);ag.addColorStop(0,"#ff5533");ag.addColorStop(.5,"#cc1800");ag.addColorStop(1,"#6a0e00");
  ctx.beginPath();ctx.arc(0,0,13,0,Math.PI*2);ctx.fillStyle=ag;ctx.fill();ctx.shadowBlur=0;
  ctx.beginPath();ctx.arc(-4.5,-5.5,5.5,0,Math.PI*2);ctx.fillStyle="rgba(255,255,255,.24)";ctx.fill();
  ctx.beginPath();ctx.moveTo(1,-12);ctx.quadraticCurveTo(8,-19,6,-24);ctx.strokeStyle="#2e1400";ctx.lineWidth=2.5;ctx.lineCap="round";ctx.stroke();
  ctx.save();ctx.translate(7,-19);ctx.rotate(-.45);ctx.scale(1,.52);ctx.beginPath();ctx.arc(0,0,6,0,Math.PI*2);ctx.fillStyle="#176010";ctx.fill();ctx.restore();
  ctx.restore();
}

function drawBomb(ctx,bx,by,shake){
  ctx.save();ctx.translate(bx+shake.x,by+shake.y);
  ctx.shadowColor="rgba(0,0,0,.5)";ctx.shadowBlur=8;
  ctx.beginPath();ctx.arc(0,0,14,0,Math.PI*2);
  const bg=ctx.createRadialGradient(-4,-4,2,2,2,14);bg.addColorStop(0,"#666");bg.addColorStop(.6,"#222");bg.addColorStop(1,"#0a0a0a");
  ctx.fillStyle=bg;ctx.fill();ctx.shadowBlur=0;
  ctx.beginPath();ctx.arc(-4,-6,4.5,0,Math.PI*2);ctx.fillStyle="rgba(255,255,255,.13)";ctx.fill();
  ctx.beginPath();ctx.moveTo(2,-13);ctx.quadraticCurveTo(9,-20,7,-26);ctx.strokeStyle="#9a7010";ctx.lineWidth=2.2;ctx.lineCap="round";ctx.stroke();
  const bt=Date.now()*.009,sx=7+Math.sin(bt)*2,sy=-26+Math.cos(bt*1.3)*2;
  const fg=ctx.createRadialGradient(sx,sy,0,sx,sy,5);fg.addColorStop(0,"#fff");fg.addColorStop(.3,"#ffd700");fg.addColorStop(.7,"#ff8800");fg.addColorStop(1,"rgba(255,80,0,0)");
  ctx.beginPath();ctx.arc(sx,sy,5,0,Math.PI*2);ctx.fillStyle=fg;ctx.fill();
  ctx.font="bold 11px sans-serif";ctx.textAlign="center";ctx.fillStyle="rgba(255,255,255,.55)";ctx.fillText("💀",0,5);
  ctx.restore();
}

function KnifeSVG({kDef,size=1,animated=false}){
  const cvRef=useRef(null);
  const rafRef=useRef(null);
  const tRef=useRef(0);
  const W=Math.round(32*size),H=Math.round(90*size);
  useEffect(()=>{
    const cv=cvRef.current;if(!cv)return;
    const ctx=cv.getContext("2d");
    function render(){
      ctx.clearRect(0,0,W,H);
      ctx.save();ctx.translate(W/2,4*size);ctx.scale(size,size);
      ctx.shadowColor="rgba(0,0,0,.5)";ctx.shadowBlur=6;
      kDef.draw(ctx,tRef.current);
      ctx.restore();
      if(animated){tRef.current++;rafRef.current=requestAnimationFrame(render);}
    }
    render();
    return()=>{if(rafRef.current)cancelAnimationFrame(rafRef.current);};
  },[kDef,animated,size,W,H]);
  return <canvas ref={cvRef} width={W} height={H} style={{display:"block"}}/>;
}

export default function KnifeHit(){
  const canvasRef=useRef(null);
  const gRef=useRef(null);
  const rafRef=useRef(null);
  const comboTimerRef=useRef(null);
  const loopRef=useRef(null);
  const selectedKnifeRef=useRef("basic");
  const frameT=useRef(0);
  const totalCoinsRef=useRef(0);
  // ── YANGI: appleScore uchun doimiy ref ──
  const totalAppleRef=useRef(0);

  const R=useRef({
    bump:0,bumpDir:1,shake:{x:0,y:0,life:0},
    flashes:[],particles:[],splatters:[],
    vibrate:[],cracks:[],confetti:[],floats:[],
    splitPieces:[],splitting:false,
  }).current;

  const [phase,setPhase]=useState("menu");
  const [screen,setScreen]=useState("home");
  const [shopTier,setShopTier]=useState("arzon");
  const [ui,setUi]=useState({score:0,appleScore:0,stage:1,left:5,maxK:5,progress:0});
  const [bestScore,setBestScore]=useState(0);
  const [totalCoins,setTotalCoins]=useState(0);
  // ── YANGI: totalAppleScore state ──
  const [totalAppleScore,setTotalAppleScore]=useState(0);
  const [selectedKnife,setSelectedKnife]=useState("basic");
  const [ownedKnives,setOwnedKnives]=useState(["basic"]);
  const [overlayData,setOverlayData]=useState(null);
  const [comboText,setComboText]=useState("");
  const [showCombo,setShowCombo]=useState(false);

  const phaseRef=useRef("menu");
  const setPhaseSync=p=>{phaseRef.current=p;setPhase(p);};

  useEffect(()=>{
    if(typeof window==="undefined")return;
    setBestScore(parseInt(localStorage.getItem("kh_best")||"0"));
    const coins=parseInt(localStorage.getItem("kh_coins")||"0");
    setTotalCoins(coins);totalCoinsRef.current=coins;
    // ── YANGI: appleScore ni localStorage dan yuklash ──
    const apple=parseInt(localStorage.getItem("kh_apple")||"0");
    setTotalAppleScore(apple);totalAppleRef.current=apple;
    const owned=JSON.parse(localStorage.getItem("kh_owned")||'["basic"]');
    setOwnedKnives(owned);
    const sel=localStorage.getItem("kh_sel")||"basic";
    setSelectedKnife(sel);selectedKnifeRef.current=sel;
  },[]);

  const addCoins=useCallback(amount=>{
    const next=totalCoinsRef.current+amount;
    totalCoinsRef.current=next;setTotalCoins(next);
    if(typeof window!=="undefined")localStorage.setItem("kh_coins",next.toString());
  },[]);

  // ── YANGI: appleScore ni doimiy saqlash funksiyasi ──
  const addAppleScore=useCallback(amount=>{
    const next=totalAppleRef.current+amount;
    totalAppleRef.current=next;setTotalAppleScore(next);
    if(typeof window!=="undefined")localStorage.setItem("kh_apple",next.toString());
  },[]);

  const syncUi=useCallback(G=>{
    setUi({score:G.sc,appleScore:G.appleScore||0,stage:G.n,left:G.left,maxK:G.maxK,progress:Math.round(((G.maxK-G.left)/G.maxK)*100)});
  },[]);

  const saveBest=useCallback(score=>{
    if(typeof window==="undefined")return;
    const b=parseInt(localStorage.getItem("kh_best")||"0");
    if(score>b){localStorage.setItem("kh_best",score.toString());setBestScore(score);}
  },[]);

  const buyOrSelect=useCallback(knife=>{
    if(ownedKnives.includes(knife.id)){
      setSelectedKnife(knife.id);selectedKnifeRef.current=knife.id;
      if(typeof window!=="undefined")localStorage.setItem("kh_sel",knife.id);
      playBuy();return;
    }
    if(totalCoinsRef.current<knife.price)return;
    addCoins(-knife.price);
    const owned=[...ownedKnives,knife.id];setOwnedKnives(owned);
    if(typeof window!=="undefined")localStorage.setItem("kh_owned",JSON.stringify(owned));
    setSelectedKnife(knife.id);selectedKnifeRef.current=knife.id;
    if(typeof window!=="undefined")localStorage.setItem("kh_sel",knife.id);
    playBuy();
  },[ownedKnives,addCoins]);

  /* ── reactions ── */
  const triggerHit=useCallback((ix,iy)=>{
    R.bump=1;R.shake={x:0,y:0,life:12};
    R.flashes.push({x:ix,y:iy,r:0,life:18,maxLife:18});
    for(let i=0;i<16;i++){const a=Math.random()*Math.PI*2,s=1.5+Math.random()*4;R.particles.push({x:ix,y:iy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:22+Math.random()*16,maxLife:38,r:1+Math.random()*2.5,color:`hsl(${18+Math.random()*22},58%,28%)`});}
    const G=gRef.current;
    if(G)G.stuck.forEach((_,i)=>R.vibrate.push({idx:i,amp:.05,life:14}));
    if(G&&G.stuck.length>1)R.cracks.push({ang:Math.random()*Math.PI*2,alpha:0,maxAlpha:.6,growing:true});
  },[]);
  const triggerDead=useCallback(()=>{
    R.shake={x:0,y:0,life:26};
    for(let i=0;i<28;i++){const a=Math.random()*Math.PI*2,s=2.5+Math.random()*6;R.particles.push({x:LCX,y:LCY,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:38+Math.random()*22,maxLife:60,r:2+Math.random()*3.5,color:`hsl(${Math.random()*25},85%,50%)`});}
  },[]);
  const triggerSplat=useCallback((ax,ay)=>{
    for(let i=0;i<20;i++){const a=Math.random()*Math.PI*2,s=1+Math.random()*3.5;R.splatters.push({x:ax,y:ay,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1.2,life:28+Math.random()*18,maxLife:46,r:.8+Math.random()*2.5,color:`hsl(${Math.random()*14},92%,36%)`});}
    R.flashes.push({x:ax,y:ay,r:0,life:14,maxLife:14});
  },[]);
  const triggerConfetti=useCallback(()=>{
    for(let i=0;i<100;i++){R.confetti.push({x:Math.random()*CW,y:-15-Math.random()*50,vx:(Math.random()-.5)*4,vy:2+Math.random()*4,life:100+Math.random()*80,maxLife:180,r:3+Math.random()*5,color:`hsl(${Math.random()*360},85%,60%)`,rot:Math.random()*Math.PI*2,rv:(Math.random()-.5)*.22});}
  },[]);
  const triggerBomb=useCallback((bx,by)=>{
    R.shake={x:0,y:0,life:30};R.flashes.push({x:bx,y:by,r:0,life:24,maxLife:24});
    for(let i=0;i<40;i++){const a=Math.random()*Math.PI*2,s=2.5+Math.random()*8;R.particles.push({x:bx,y:by,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:40+Math.random()*25,maxLife:65,r:2+Math.random()*5,color:`hsl(${25+Math.random()*45},92%,55%)`});}
  },[]);
  const triggerSplit=useCallback(logAng=>{
    R.splitPieces=mkSplitPieces(logAng);R.splitting=true;playSplit();
    R.shake={x:0,y:0,life:22};
    for(let i=0;i<40;i++){const a=Math.random()*Math.PI*2,s=2+Math.random()*6;R.particles.push({x:LCX,y:LCY,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1,life:40+Math.random()*20,maxLife:60,r:1.5+Math.random()*4,color:`hsl(${14+Math.random()*18},52%,28%)`});}
  },[]);

  const updateR=useCallback(()=>{
    if(R.bump>.001){R.bump*=.78;R.bumpDir*=-1;}else R.bump=0;
    if(R.shake.life>0){R.shake.life--;const m=R.shake.life*.75;R.shake.x=(Math.random()-.5)*m;R.shake.y=(Math.random()-.5)*m;}else{R.shake.x=0;R.shake.y=0;}
    for(let i=R.flashes.length-1;i>=0;i--){R.flashes[i].life--;R.flashes[i].r=34*(1-R.flashes[i].life/R.flashes[i].maxLife);if(R.flashes[i].life<=0)R.flashes.splice(i,1);}
    for(let i=R.particles.length-1;i>=0;i--){const p=R.particles[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.22;p.vx*=.94;p.life--;if(p.life<=0)R.particles.splice(i,1);}
    for(let i=R.splatters.length-1;i>=0;i--){const p=R.splatters[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.14;p.vx*=.91;p.life--;if(p.life<=0)R.splatters.splice(i,1);}
    for(let i=R.vibrate.length-1;i>=0;i--){R.vibrate[i].life--;R.vibrate[i].amp*=.76;if(R.vibrate[i].life<=0)R.vibrate.splice(i,1);}
    for(let i=R.cracks.length-1;i>=0;i--){const c=R.cracks[i];if(c.growing){c.alpha+=.04;if(c.alpha>=c.maxAlpha)c.growing=false;}else c.alpha-=.003;if(c.alpha<=0)R.cracks.splice(i,1);}
    for(let i=R.confetti.length-1;i>=0;i--){const c=R.confetti[i];c.x+=c.vx;c.y+=c.vy;c.rot+=c.rv;c.life--;if(c.life<=0)R.confetti.splice(i,1);}
    if(R.splitting){
      let done=true;
      R.splitPieces.forEach(p=>{
        if(p.life>0){done=false;p.x+=p.vx;p.y+=p.vy;p.vy+=.32/p.mass;p.vx*=.985;p.rot+=p.vrot;p.vrot*=.98;p.alpha=Math.min(1,p.life/p.maxLife*1.6);p.life--;}
      });
      if(done)R.splitting=false;
    }
  },[]);

  const drawR=useCallback(ctx=>{
    R.flashes.forEach(f=>{const a=f.life/f.maxLife;ctx.save();ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);const gr=ctx.createRadialGradient(f.x,f.y,0,f.x,f.y,f.r);gr.addColorStop(0,`rgba(255,245,160,${a*.95})`);gr.addColorStop(.4,`rgba(255,150,30,${a*.6})`);gr.addColorStop(1,"rgba(255,50,0,0)");ctx.fillStyle=gr;ctx.fill();ctx.restore();});
    R.particles.forEach(p=>{ctx.save();ctx.globalAlpha=p.life/p.maxLife;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();ctx.restore();});
    R.splatters.forEach(p=>{ctx.save();ctx.globalAlpha=(p.life/p.maxLife)*.85;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();ctx.restore();});
    R.confetti.forEach(c=>{ctx.save();ctx.globalAlpha=Math.min(1,c.life/25);ctx.translate(c.x,c.y);ctx.rotate(c.rot);ctx.fillStyle=c.color;ctx.fillRect(-c.r,-c.r/2,c.r*2,c.r);ctx.restore();});
  },[]);

  const handleCombo=useCallback(G=>{
    const now=Date.now();if(now-G.lastHitTime<1400)G.combo++;else G.combo=1;G.lastHitTime=now;
    if(G.combo>=2){setComboText(`x${G.combo} COMBO!`);setShowCombo(true);clearTimeout(comboTimerRef.current);comboTimerRef.current=setTimeout(()=>setShowCombo(false),900);playCombo();}
    return G.combo;
  },[]);

  const loop=useCallback(()=>{
    if(phaseRef.current!=="play")return;
    const canvas=canvasRef.current;if(!canvas)return;
    const ctx=canvas.getContext("2d");
    const G=gRef.current;
    frameT.current++;_frameT=frameT.current;

    if(!G||!G.alive){
      if(R.splitting||R.particles.length||R.confetti.length){
        ctx.clearRect(0,0,CW,CH);updateR();
        if(R.splitting)R.splitPieces.forEach(p=>drawLogPiece(ctx,p));
        drawR(ctx);rafRef.current=requestAnimationFrame(loopRef.current);
      }
      return;
    }

    ctx.clearRect(0,0,CW,CH);
    if(G.pat==="const")G.spd=G.base;
    else if(G.pat==="accel"){G.at+=.015;G.spd=G.base*(.28+1.5*Math.abs(Math.sin(G.at)));}
    else{G.rt++;const t=G.rt%160,b=G.base;if(t<60)G.spd=b;else if(t<75)G.spd=b*(1-(t-60)/15);else if(t<130)G.spd=-b;else G.spd=-b*(1-(t-130)/30);}
    G.ang+=G.spd;
    if(G.boss){G.bossT+=.025;G.bossScale=1+.2*Math.sin(G.bossT);}
    if(G.logZoom<1)G.logZoom=Math.min(1,G.logZoom+.045);
    updateR();
    const bs=G.boss?G.bossScale:1,zLR=LR*bs;
    const kId=selectedKnifeRef.current;

    if(G.knife){
      G.knife.y+=G.knife.vy;
      const dy=G.knife.y-LCY;
      if(Math.abs(dy)<=zLR+10){
        const rel=Math.atan2(dy,0)-G.ang;
        const impX=LCX+Math.cos(G.ang+rel)*zLR,impY=LCY+Math.sin(G.ang+rel)*zLR;
        if(G.stuck.some(sk=>adiff(sk.angle,rel)<.19)){
          G.alive=false;triggerDead();playCrash();saveBest(G.sc);
          setOverlayData({title:"GAME\nOVER",sub:"COLLISION!",score:G.sc,appleScore:totalAppleRef.current,coins:totalCoinsRef.current,type:"dead"});
          rafRef.current=requestAnimationFrame(loopRef.current);return;
        }
        let hitBomb=false;
        G.items=G.items.filter(it=>{
          if(adiff(it.angle,rel)<.46){
            if(it.type==="apple"){
              G.sc+=10;
              G.appleScore=(G.appleScore||0)+10;
              // ── YANGI: har olma urganida darhol localStorage ga saqlash ──
              addAppleScore(10);
              addCoins(5);playCoin();
              R.floats.push({x:LCX,y:G.knife.y-18,txt:"🍎 +10  🪙+5",life:55});
              const wa=G.ang+it.angle;triggerSplat(LCX+Math.cos(wa)*(zLR-2),LCY+Math.sin(wa)*(zLR-2));
            }else{hitBomb=true;triggerBomb(impX,impY);playBomb();}
            return false;
          }return true;
        });
        if(hitBomb){
          G.alive=false;saveBest(G.sc);
          setOverlayData({title:"BOOM!",sub:"BOMB HIT!",score:G.sc,appleScore:totalAppleRef.current,coins:totalCoinsRef.current,type:"dead"});
          rafRef.current=requestAnimationFrame(loopRef.current);return;
        }
        triggerHit(impX,impY);playThunk();
        const combo=handleCombo(G);
        G.sc+=(combo>=2?combo:1);
        G.stuck.push({angle:rel,kId});
        G.knife=null;syncUi(G);
        if(G.left===0){
          G.alive=false;saveBest(G.sc);
          triggerSplit(G.ang);triggerConfetti();
          if(G.n>=20){
            setTimeout(()=>setOverlayData({title:"LEGEND!",sub:"ALL 20 STAGES!",score:G.sc,appleScore:totalAppleRef.current,coins:totalCoinsRef.current,type:"win"}),1400);
          }else{
            setTimeout(()=>{
              R.cracks=[];R.splitPieces=[];R.splitting=false;
              const G2=mkStage(G.n+1,G.sc);
              // ── YANGI: bosqich o'tganda appleScore saqlanadi ──
              G2.appleScore=G.appleScore||0;
              G2.logZoom=0;
              gRef.current=G2;syncUi(G2);setPhaseSync("play");
              rafRef.current=requestAnimationFrame(loopRef.current);
            },1400);
          }
          rafRef.current=requestAnimationFrame(loopRef.current);return;
        }
      }
      if(G.knife&&G.knife.y<-100)G.knife=null;
    }

    ctx.save();ctx.translate(LCX,LCY);ctx.scale(G.logZoom,G.logZoom);ctx.translate(-LCX,-LCY);
    drawLog(ctx,G.ang,bs,R.bump,R.bumpDir,R.shake,R.cracks,G.bossT,G.boss);ctx.restore();
    G.items.forEach(it=>{
      const w=G.ang+it.angle,r=zLR-3;
      if(it.type==="apple")drawApple(ctx,LCX+Math.cos(w)*r,LCY+Math.sin(w)*r,R.shake);
      else drawBomb(ctx,LCX+Math.cos(w)*r,LCY+Math.sin(w)*r,R.shake);
    });
    G.stuck.forEach((sk,i)=>{
      const w=G.ang+sk.angle,vib=R.vibrate.find(v=>v.idx===i);
      drawKnifeAt(ctx,LCX+Math.cos(w)*zLR,LCY+Math.sin(w)*zLR,w-Math.PI/2,false,vib?vib.amp:0,sk.kId||kId,R.shake);
    });
    drawR(ctx);
    if(G.knife)drawKnifeAt(ctx,LCX,G.knife.y,0,true,0,kId,R.shake);
    if(!G.knife&&G.left>0)drawKnifeAt(ctx,LCX,CH-45,0,false,0,kId,{x:0,y:0});
    for(let i=R.floats.length-1;i>=0;i--){
      const f=R.floats[i];
      ctx.save();ctx.globalAlpha=f.life/55;ctx.font="bold 13px 'Bebas Neue',cursive";ctx.fillStyle="#ffd700";ctx.textAlign="center";
      ctx.fillText(f.txt,f.x,f.y);ctx.restore();f.y-=1.7;f.life--;if(f.life<=0)R.floats.splice(i,1);
    }
    rafRef.current=requestAnimationFrame(loopRef.current);
  },[updateR,drawR,triggerHit,triggerDead,triggerSplat,triggerBomb,triggerConfetti,triggerSplit,handleCombo,syncUi,saveBest,addCoins,addAppleScore]);

  useEffect(()=>{loopRef.current=loop;},[loop]);

  const startGame=useCallback(()=>{
    cancelAnimationFrame(rafRef.current);
    Object.assign(R,{bump:0,bumpDir:1,shake:{x:0,y:0,life:0},flashes:[],particles:[],splatters:[],vibrate:[],cracks:[],confetti:[],floats:[],splitPieces:[],splitting:false});
    frameT.current=0;
    const G=mkStage(1,0);
    // ── YANGI: yangi o'yinda appleScore 0 dan boshlaydi, lekin
    //    totalAppleRef (localStorage) saqlanib qoladi ──
    G.appleScore=0;
    gRef.current=G;
    syncUi(G);setOverlayData(null);setPhaseSync("play");setScreen("game");
    rafRef.current=requestAnimationFrame(loop);
  },[loop,syncUi]);

  const throwKnife=useCallback(()=>{
    const G=gRef.current;if(!G||!G.alive||G.knife||G.left<=0||R.splitting)return;
    if(AC?.state==="suspended")AC.resume();
    G.knife={y:CH-45,vy:-19};G.left--;playWhoosh();syncUi(G);
  },[syncUi]);

  useEffect(()=>{
    const h=e=>{if((e.code==="Space"||e.code==="ArrowUp")&&phaseRef.current==="play"){e.preventDefault();throwKnife();}};
    window.addEventListener("keydown",h);return()=>window.removeEventListener("keydown",h);
  },[throwKnife]);

  const stageColor=n=>n<=5?"#4caf50":n<=10?"#ffb300":n<=15?"#e94560":"#e8c840";
  const selKnifeDef=KNIVES.find(k=>k.id===selectedKnife)||KNIVES[0];
  const slots=Array.from({length:ui.maxK},(_,i)=>({used:i<ui.maxK-ui.left,cur:i===ui.maxK-ui.left&&phase==="play"}));
  const tierColors={arzon:"#4caf50",ortacha:"#ffb300",qimmat:"#e8c840"};
  const tierNames={arzon:"ARZON (0–150)",ortacha:"O'RTACHA (200–450)",qimmat:"QIMMAT (550–900)"};

  /* ══ HOME ══ */
  if(screen==="home"){return(
    <div style={{minHeight:"100vh",background:"#080810",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');`}</style>
      <div style={{width:414,minHeight:"100vh",background:"linear-gradient(160deg,#0c0a1c,#0a1230,#0c0a1c)",display:"flex",flexDirection:"column",alignItems:"center",position:"relative",overflow:"hidden",fontFamily:"'Bebas Neue',cursive"}}>
        <div style={{position:"absolute",top:-100,left:-100,width:350,height:350,borderRadius:"50%",background:"radial-gradient(circle,rgba(233,69,96,.1),transparent 70%)",pointerEvents:"none"}}/>
        <div style={{position:"absolute",bottom:0,right:-80,width:300,height:300,borderRadius:"50%",background:"radial-gradient(circle,rgba(100,80,255,.08),transparent 70%)",pointerEvents:"none"}}/>
        <div style={{width:"100%",display:"flex",justifyContent:"space-between",padding:"20px 20px 0"}}>
          <div style={{display:"flex",alignItems:"center",gap:7,background:"rgba(255,215,0,.07)",border:"1px solid rgba(255,215,0,.15)",borderRadius:20,padding:"5px 14px"}}>
            <span>🪙</span><span style={{fontSize:18,color:"#ffd700"}}>{totalCoins}</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:7,background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.08)",borderRadius:20,padding:"5px 14px"}}>
            <span style={{fontSize:10,letterSpacing:2,color:"rgba(255,255,255,.4)"}}>BEST</span>
            <span style={{fontSize:18,color:"rgba(255,255,255,.7)"}}>{bestScore}</span>
          </div>
        </div>
        {/* ── YANGI: Home da jami olma achkosi ko'rsatiladi ── */}
        <div style={{marginTop:8,display:"flex",alignItems:"center",gap:6,background:"rgba(255,80,40,.06)",border:"1px solid rgba(255,80,40,.15)",borderRadius:16,padding:"4px 14px"}}>
          <span>🍎</span>
          <span style={{fontSize:10,letterSpacing:2,color:"rgba(255,120,80,.5)"}}>JAMI OLMA</span>
          <span style={{fontSize:18,color:"#ff8866"}}>{totalAppleScore}</span>
        </div>
        <div style={{marginTop:16,textAlign:"center",lineHeight:1}}>
          <div style={{fontSize:10,letterSpacing:8,color:"rgba(233,69,96,.6)",marginBottom:4}}>ARCADE</div>
          <div style={{fontSize:88,background:"linear-gradient(180deg,#fff,rgba(255,255,255,.5))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",letterSpacing:4}}>KNIFE</div>
          <div style={{fontSize:88,background:"linear-gradient(180deg,#e94560,#ff5533)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",letterSpacing:4,marginTop:-8}}>HIT</div>
        </div>
        <div style={{marginTop:16,display:"flex",flexDirection:"column",alignItems:"center",gap:8}}>
          <div style={{fontSize:9,letterSpacing:4,color:"rgba(255,255,255,.25)"}}>TANLANGAN</div>
          <div style={{background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.08)",borderRadius:18,padding:"14px 32px",display:"flex",flexDirection:"column",alignItems:"center",gap:8}}>
            <KnifeSVG kDef={selKnifeDef} size={1.15} animated={true}/>
            <div style={{fontSize:13,letterSpacing:4,color:"#fff"}}>{selKnifeDef.name}</div>
            <div style={{fontSize:9,letterSpacing:2,color:"rgba(255,255,255,.3)"}}>{selKnifeDef.tip}</div>
          </div>
        </div>
        <div style={{display:"flex",gap:20,marginTop:14}}>
          {[["BOSQICH","20","#e94560"],["PICHOQ","39","#ffb300"],["BOSS","4","#e8c840"]].map(([l,v,c])=>(
            <div key={l} style={{textAlign:"center"}}><div style={{fontSize:9,letterSpacing:2,color:"rgba(255,255,255,.2)"}}>{l}</div><div style={{fontSize:24,color:c}}>{v}</div></div>
          ))}
        </div>
        <div style={{marginTop:20,width:"100%",padding:"0 22px",display:"flex",flexDirection:"column",gap:10}}>
          <button onClick={startGame} style={{width:"100%",padding:"17px 0",fontSize:21,letterSpacing:6,background:"linear-gradient(135deg,#e94560,#ff5533)",border:"none",color:"#fff",cursor:"pointer",borderRadius:14,fontFamily:"'Bebas Neue',cursive",boxShadow:"0 6px 28px rgba(233,69,96,.35)"}}
            onMouseDown={e=>e.currentTarget.style.transform="scale(.97)"} onMouseUp={e=>e.currentTarget.style.transform="scale(1)"}>🎮 O'YIN BOSHLASH</button>
          <button onClick={()=>setScreen("shop")} style={{width:"100%",padding:"14px 0",fontSize:19,letterSpacing:5,background:"rgba(255,215,0,.06)",border:"1.5px solid rgba(255,215,0,.25)",color:"#ffd700",cursor:"pointer",borderRadius:14,fontFamily:"'Bebas Neue',cursive"}}
            onMouseDown={e=>e.currentTarget.style.transform="scale(.97)"} onMouseUp={e=>e.currentTarget.style.transform="scale(1)"}>🛒 PICHOQ DO'KONI</button>
        </div>
        <div style={{marginTop:"auto",paddingBottom:18,fontSize:9,letterSpacing:3,color:"rgba(255,255,255,.12)"}}>TAP · SPACE · ↑</div>
      </div>
    </div>
  );}

  /* ══ SHOP ══ */
  if(screen==="shop"){
    const shownKnives=KNIVES.filter(k=>k.tier===shopTier);
    return(
    <div style={{minHeight:"100vh",background:"#080810",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');`}</style>
      <div style={{width:414,minHeight:"100vh",background:"linear-gradient(160deg,#0c0a1c,#0a1230,#0c0a1c)",display:"flex",flexDirection:"column",fontFamily:"'Bebas Neue',cursive",color:"#fff"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px 14px 10px",position:"sticky",top:0,background:"rgba(8,8,16,.97)",backdropFilter:"blur(12px)",zIndex:10,borderBottom:"1px solid rgba(255,255,255,.06)"}}>
          <button onClick={()=>setScreen("home")} style={{background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.1)",color:"rgba(255,255,255,.7)",padding:"6px 12px",cursor:"pointer",borderRadius:10,fontSize:13,fontFamily:"'Bebas Neue',cursive",letterSpacing:2}}>← ORQAGA</button>
          <div style={{fontSize:22,letterSpacing:4}}>PICHOQ DO'KONI</div>
          <div style={{display:"flex",alignItems:"center",gap:5,background:"rgba(255,215,0,.08)",border:"1px solid rgba(255,215,0,.2)",borderRadius:16,padding:"5px 12px"}}>
            <span>🪙</span><span style={{fontSize:18,color:"#ffd700"}}>{totalCoins}</span>
          </div>
        </div>
        <div style={{display:"flex",gap:6,padding:"10px 12px 6px"}}>
          {["arzon","ortacha","qimmat"].map(tier=>(
            <button key={tier} onClick={()=>setShopTier(tier)}
              style={{flex:1,padding:"10px 4px",fontSize:12,letterSpacing:2,
                background:shopTier===tier?`rgba(${tier==="arzon"?"76,175,80":tier==="ortacha"?"255,179,0":"232,200,64"},.15)`:"rgba(255,255,255,.04)",
                border:`1.5px solid ${shopTier===tier?tierColors[tier]:"rgba(255,255,255,.08)"}`,
                color:shopTier===tier?tierColors[tier]:"rgba(255,255,255,.4)",
                cursor:"pointer",borderRadius:10,fontFamily:"'Bebas Neue',cursive",
                boxShadow:shopTier===tier?`0 0 12px ${tierColors[tier]}33`:"none",
                transition:"all .2s"}}>
              {tier==="arzon"?"ARZON":tier==="ortacha"?"O'RTACHA":"QIMMAT"}
            </button>
          ))}
        </div>
        <div style={{fontSize:9,letterSpacing:3,color:tierColors[shopTier],textAlign:"center",paddingBottom:4,opacity:.7}}>
          {tierNames[shopTier]}
        </div>
        <div style={{fontSize:8,letterSpacing:2,color:"rgba(255,255,255,.18)",textAlign:"center",paddingBottom:8}}>🍎 OLMALARNI URIB TANGA YIG'ING</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,padding:"2px 10px 24px",overflowY:"auto"}}>
          {shownKnives.map(knife=>{
            const owned=ownedKnives.includes(knife.id);
            const sel=selectedKnife===knife.id;
            const canAfford=totalCoins>=knife.price;
            const tc=tierColors[knife.tier]||"#fff";
            return(
              <div key={knife.id} onClick={()=>buyOrSelect(knife)}
                style={{background:sel?`rgba(${knife.tier==="arzon"?"76,175,80":knife.tier==="ortacha"?"255,179,0":"232,200,64"},.07)`:owned?"rgba(255,255,255,.04)":"rgba(255,255,255,.02)",
                  border:`1.5px solid ${sel?tc:owned?"rgba(255,255,255,.15)":canAfford?"rgba(255,255,255,.08)":"rgba(255,255,255,.03)"}`,
                  borderRadius:14,padding:"12px 6px 10px",cursor:owned||canAfford?"pointer":"default",
                  display:"flex",flexDirection:"column",alignItems:"center",gap:7,
                  boxShadow:sel?`0 0 16px ${tc}25`:"none",
                  opacity:!owned&&!canAfford?.38:1,transition:"all .2s"}}>
                <div style={{position:"relative",display:"flex",alignItems:"center",justifyContent:"center",minHeight:92}}>
                  <KnifeSVG kDef={knife} size={0.95} animated={sel}/>
                  {sel&&<div style={{position:"absolute",inset:0,borderRadius:"50%",background:`radial-gradient(circle,${tc}22,transparent 65%)`}}/>}
                </div>
                <div style={{fontSize:12,letterSpacing:3,color:sel?tc:"#fff",textAlign:"center"}}>{knife.name}</div>
                <div style={{fontSize:8,color:"rgba(255,255,255,.28)",letterSpacing:1,textAlign:"center"}}>{knife.tip}</div>
                {sel?(<div style={{fontSize:10,color:tc,background:`${tc}18`,padding:"2px 10px",borderRadius:14,border:`1px solid ${tc}44`,letterSpacing:2}}>✓ TANLANGAN</div>)
                :owned?(<div style={{fontSize:10,color:"#4caf50",background:"rgba(76,175,80,.1)",padding:"2px 10px",borderRadius:14,border:"1px solid rgba(76,175,80,.3)",letterSpacing:2}}>TANLASH</div>)
                :(<div style={{display:"flex",alignItems:"center",gap:4,background:canAfford?`${tc}10`:"rgba(0,0,0,.2)",padding:"2px 10px",borderRadius:14,border:`1px solid ${canAfford?tc+"33":"rgba(255,255,255,.06)"}`}}>
                  <span>🪙</span><span style={{fontSize:14,color:canAfford?tc:"rgba(255,255,255,.22)"}}>{knife.price}</span>
                </div>)}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );}

  /* ══ GAME ══ */
  const sc=stageColor(ui.stage);
  return(
    <div style={{minHeight:"100vh",background:"#080810",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');#kh-tb:active{transform:scale(.88)!important;}`}</style>
      <div style={{width:414,background:"linear-gradient(180deg,#0c0a1c,#0a1230 40%,#080e1c)",minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",overflow:"hidden",fontFamily:"'Bebas Neue',cursive"}}>
        <div style={{width:"100%",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 14px 0"}}>
          <button onClick={()=>{cancelAnimationFrame(rafRef.current);setScreen("home");setPhaseSync("menu");setOverlayData(null);}}
            style={{background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.08)",color:"rgba(255,255,255,.45)",padding:"4px 10px",cursor:"pointer",borderRadius:8,fontSize:11,fontFamily:"'Bebas Neue',cursive",letterSpacing:2}}>← MENU</button>
          <div style={{textAlign:"center"}}>
            <div style={{fontSize:9,letterSpacing:3,color:"rgba(255,255,255,.22)"}}>SCORE</div>
            <div style={{fontSize:36,color:"#fff",lineHeight:1}}>{ui.score}</div>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:3,alignItems:"flex-end"}}>
            {/* ── YANGI: o'yin ichida ham totalAppleScore ko'rinadi ── */}
            <div style={{display:"flex",alignItems:"center",gap:4,background:"rgba(255,80,40,.08)",border:"1px solid rgba(255,80,40,.18)",borderRadius:12,padding:"2px 8px"}}>
              <span style={{fontSize:12}}>🍎</span><span style={{fontSize:13,color:"#ff8866"}}>{totalAppleScore}</span>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:4,background:"rgba(255,215,0,.07)",border:"1px solid rgba(255,215,0,.15)",borderRadius:12,padding:"2px 8px"}}>
              <span style={{fontSize:11}}>🪙</span><span style={{fontSize:12,color:"#ffd700"}}>{totalCoins}</span>
            </div>
          </div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:7,margin:"3px 0 2px"}}>
          <span style={{fontSize:10,letterSpacing:2,color:"rgba(255,255,255,.25)"}}>STAGE</span>
          <span style={{fontSize:21,color:sc,textShadow:`0 0 8px ${sc}55`}}>{ui.stage}/20</span>
          {STAGES[Math.min(ui.stage-1,19)].boss&&<span style={{fontSize:9,color:"#e94560",background:"rgba(233,69,96,.12)",border:"1px solid rgba(233,69,96,.25)",padding:"1px 7px",borderRadius:8,letterSpacing:2}}>BOSS</span>}
        </div>
        <div style={{display:"flex",gap:2.5,padding:"0 10px",flexWrap:"wrap",justifyContent:"center"}}>
          {Array.from({length:20},(_,i)=>i+1).map(n=>(
            <div key={n} style={{width:10,height:10,borderRadius:"50%",background:n<ui.stage?stageColor(n):n===ui.stage?stageColor(n):"rgba(255,255,255,.06)",opacity:n<ui.stage?.55:n===ui.stage?1:.4,boxShadow:n===ui.stage?`0 0 4px ${stageColor(n)}`:"none",transition:"all .3s"}}/>
          ))}
        </div>
        <div style={{height:26,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <span style={{fontSize:showCombo?24:0,color:"#ffd700",opacity:showCombo?1:0,transition:"font-size .14s,opacity .28s",textShadow:"0 0 14px rgba(255,215,0,.5)"}}>{comboText}</span>
        </div>
        <div style={{width:"100%",padding:"0 14px 3px"}}>
          <div style={{width:"100%",height:2,background:"rgba(255,255,255,.05)",borderRadius:2,overflow:"hidden"}}>
            <div style={{height:"100%",background:`linear-gradient(90deg,${sc},${sc}77)`,borderRadius:2,width:ui.progress+"%",transition:"width .28s"}}/>
          </div>
        </div>
        <div style={{position:"relative",width:414,height:414}}>
          <canvas ref={canvasRef} width={CW} height={CH} style={{display:"block",cursor:"crosshair"}} onClick={throwKnife}/>
          {overlayData&&(
            <div style={{position:"absolute",inset:0,zIndex:99,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"rgba(4,4,12,.96)",backdropFilter:"blur(14px)"}}>
              <div style={{fontSize:9,letterSpacing:6,color:"rgba(255,255,255,.3)",marginBottom:4}}>{overlayData.sub}</div>
              <div style={{fontSize:overlayData.title.length>8?66:82,lineHeight:.88,textAlign:"center",color:overlayData.type==="win"?"#e8c840":"#e94560",marginBottom:12,whiteSpace:"pre-line"}}>{overlayData.title}</div>
              <div style={{display:"flex",gap:10,marginBottom:20}}>
                <div style={{textAlign:"center",background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.08)",borderRadius:12,padding:"8px 16px"}}>
                  <div style={{fontSize:8,letterSpacing:3,color:"rgba(255,255,255,.3)"}}>JAMI BALL</div>
                  <div style={{fontSize:28,color:"#fff"}}>{overlayData.score}</div>
                </div>
                <div style={{textAlign:"center",background:"rgba(255,80,40,.06)",border:"1px solid rgba(255,80,40,.15)",borderRadius:12,padding:"8px 14px"}}>
                  <div style={{fontSize:8,letterSpacing:3,color:"rgba(255,100,60,.5)"}}>JAMI OLMA</div>
                  <div style={{fontSize:28,color:"#ff8866"}}>{overlayData.appleScore}</div>
                </div>
                <div style={{textAlign:"center",background:"rgba(255,215,0,.06)",border:"1px solid rgba(255,215,0,.15)",borderRadius:12,padding:"8px 14px"}}>
                  <div style={{fontSize:8,letterSpacing:3,color:"rgba(255,215,0,.4)"}}>TANGA</div>
                  <div style={{fontSize:28,color:"#ffd700"}}>{overlayData.coins}</div>
                </div>
              </div>
              <div style={{display:"flex",gap:8}}>
                <button onClick={startGame} style={{fontSize:15,letterSpacing:4,padding:"11px 22px",background:"linear-gradient(135deg,#e94560,#ff5533)",border:"none",color:"#fff",cursor:"pointer",borderRadius:10,fontFamily:"'Bebas Neue',cursive",boxShadow:"0 4px 18px rgba(233,69,96,.3)"}}>🔄 QAYTA</button>
                <button onClick={()=>setScreen("shop")} style={{fontSize:15,letterSpacing:4,padding:"11px 16px",background:"rgba(255,215,0,.07)",border:"1.5px solid rgba(255,215,0,.25)",color:"#ffd700",cursor:"pointer",borderRadius:10,fontFamily:"'Bebas Neue',cursive"}}>🛒</button>
                <button onClick={()=>{cancelAnimationFrame(rafRef.current);setScreen("home");setPhaseSync("menu");setOverlayData(null);}} style={{fontSize:15,letterSpacing:4,padding:"11px 16px",background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.08)",color:"rgba(255,255,255,.5)",cursor:"pointer",borderRadius:10,fontFamily:"'Bebas Neue',cursive"}}>🏠</button>
              </div>
            </div>
          )}
        </div>
        <div style={{display:"flex",gap:3.5,padding:"4px 0 2px",flexWrap:"wrap",justifyContent:"center"}}>
          {slots.map((s,i)=>(
            <div key={i} style={{width:18,height:18,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",
              border:`1px solid ${s.cur?selKnifeDef.b1:s.used?"rgba(255,255,255,.03)":"rgba(255,255,255,.09)"}`,
              opacity:s.used?.1:1,fontSize:8,background:s.cur?`${selKnifeDef.b1}15`:"transparent",
              boxShadow:s.cur?`0 0 5px ${selKnifeDef.b1}77`:"none",transition:"all .22s"}}>
              {s.used?"·":"🔪"}
            </div>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:16,padding:"2px 0 12px"}}>
          <button onClick={()=>setScreen("shop")} style={{width:42,height:42,borderRadius:"50%",background:"rgba(255,215,0,.05)",border:"1px solid rgba(255,215,0,.15)",cursor:"pointer",outline:"none",fontSize:17,display:"flex",alignItems:"center",justifyContent:"center"}}>🛒</button>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
            <button id="kh-tb" onClick={throwKnife}
              style={{width:70,height:70,borderRadius:"50%",background:`radial-gradient(circle,${selKnifeDef.b1}15,transparent)`,border:`1.5px solid ${selKnifeDef.b1}44`,cursor:"pointer",outline:"none",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .12s",boxShadow:`0 0 18px ${selKnifeDef.b1}18`}}>
              <KnifeSVG kDef={selKnifeDef} size={0.58}/>
            </button>
            <span style={{fontSize:8,letterSpacing:4,color:"rgba(255,255,255,.1)"}}>TAP · SPACE</span>
          </div>
          <div style={{width:42}}/>
        </div>
      </div>
    </div>
  );
}