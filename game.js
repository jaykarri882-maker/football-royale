// ===== DATA: real player names and positions. The stats are our own rough ratings, not official. Edit to balance. =====
const DATA={
'Erling Haaland':{pos:'Striker',e:'⚡',cost:4,hp:180,dmg:36,spd:62,rng:24,rate:.8},
'Kylian Mbappé':{pos:'Striker',e:'💨',cost:4,hp:120,dmg:24,spd:110,rng:22,rate:.6},
'Cristiano Ronaldo':{pos:'Striker',e:'🐐',cost:4,hp:150,dmg:32,spd:60,rng:26,rate:.9},
'Lionel Messi':{pos:'Forward',e:'✨',cost:5,hp:140,dmg:26,spd:95,rng:24,rate:.6},
'Kevin De Bruyne':{pos:'Midfielder',e:'🎯',cost:3,hp:90,dmg:17,spd:42,rng:120,rate:1},
'Luka Modrić':{pos:'Midfielder',e:'🧠',cost:3,hp:95,dmg:15,spd:44,rng:100,rate:.9},
'Rodri':{pos:'Defensive mid',e:'🛡',cost:3,hp:280,dmg:15,spd:46,rng:24,rate:.9},
'Virgil van Dijk':{pos:'Centre-back',e:'👑',cost:5,hp:650,dmg:30,spd:28,rng:26,rate:1.1},
'Alisson Becker':{pos:'Goalkeeper',e:'🧤',cost:4,hp:420,dmg:14,spd:30,rng:24,rate:1},
'Vinícius Júnior':{pos:'Winger',e:'🔥',cost:3,hp:80,dmg:14,spd:105,rng:20,rate:.6},
'Mohamed Salah':{pos:'Winger',e:'👟',cost:3,hp:100,dmg:18,spd:92,rng:22,rate:.6},
'Achraf Hakimi':{pos:'Right back',e:'🏃',cost:2,hp:120,dmg:12,spd:85,rng:22,rate:.8},
'David Beckham':{pos:'Free-kick legend',e:'🎯',cost:4,hp:80,dmg:30,spd:36,rng:130,rate:1.8,sp:38},
'N’Golo Kanté':{pos:'Midfield engine',e:'🔋',cost:1,hp:60,dmg:9,spd:100,rng:20,rate:.6}
};
// Star abilities (read by the game loop): rg rage, sp0 sprint secs, cr crit every Nth hit, dg dodge, sd goal damage x, au attack-speed aura, res damage cut, sv blocks first hit
const ABIL={
'Erling Haaland':{ab:'Rage: hits 60% harder under half health',rg:1},
'Kylian Mbappé':{ab:'Sprint: double speed for 3 seconds',sp0:3},
'Cristiano Ronaldo':{ab:'Siuuu: every 4th hit does double',cr:4},
'Lionel Messi':{ab:'Dribble: dodges 30% of hits',dg:.3},
'Kevin De Bruyne':{ab:'Pinpoint: 50% more damage to goals',sd:1.5},
'Luka Modrić':{ab:'Playmaker: nearby allies attack faster',au:1},
'Rodri':{ab:'Anchor: takes 25% less damage',res:.25},
'Virgil van Dijk':{ab:'Rock: takes 35% less damage',res:.35},
'Alisson Becker':{ab:'Big save: blocks the first hit',sv:1},
'Vinícius Júnior':{ab:'Samba: dodges 20% of hits',dg:.2},
'Mohamed Salah':{ab:'Cut inside: 30% more damage to goals',sd:1.3},
'Achraf Hakimi':{ab:'Overlap: double speed for 2 seconds',sp0:2},
'David Beckham':{ab:'Bend it: splash damage from long range'},
'N’Golo Kanté':{ab:'Everywhere: dodges 25% of hits',dg:.25}
};
for(const n in ABIL)Object.assign(DATA[n],ABIL[n]);
// More players (abilities are included here)
Object.assign(DATA,{
'Neymar Júnior':{pos:'Forward',e:'🎩',cost:3,hp:100,dmg:20,spd:96,rng:22,rate:.6,ab:'Showboat: dodges 25% of hits',dg:.25},
'Harry Kane':{pos:'Striker',e:'🦁',cost:4,hp:140,dmg:30,spd:55,rng:26,rate:.9,ab:'Clinical: every 3rd hit does double',cr:3},
'Jude Bellingham':{pos:'Midfielder',e:'🌟',cost:3,hp:160,dmg:20,spd:62,rng:24,rate:.8,ab:'Engine room: nearby allies attack faster',au:1},
'Bukayo Saka':{pos:'Winger',e:'🏹',cost:2,hp:85,dmg:13,spd:98,rng:22,rate:.6,ab:'Overlap: double speed for 2 seconds',sp0:2},
'Phil Foden':{pos:'Midfielder',e:'🎨',cost:3,hp:90,dmg:18,spd:60,rng:100,rate:.9,ab:'Pinpoint: 30% more damage to goals',sd:1.3},
'Thibaut Courtois':{pos:'Goalkeeper',e:'🧱',cost:4,hp:450,dmg:12,spd:28,rng:24,rate:1,ab:'Big save: blocks the first hit',sv:1},
'Manuel Neuer':{pos:'Sweeper keeper',e:'🖐',cost:4,hp:380,dmg:14,spd:42,rng:24,rate:1,ab:'Sweeper: takes 20% less damage',res:.2},
'Sergio Ramos':{pos:'Centre-back',e:'⚔',cost:4,hp:520,dmg:28,spd:30,rng:26,rate:1,ab:'Last-ditch: every 4th hit does double',cr:4,res:.1},
'Trent Alexander-Arnold':{pos:'Right back',e:'🚀',cost:3,hp:100,dmg:16,spd:60,rng:120,rate:1,ab:'Pinpoint cross: 20% more damage to goals',sd:1.2},
'Thierry Henry':{pos:'Striker',e:'🔱',cost:4,hp:130,dmg:30,spd:100,rng:24,rate:.7,ab:'Sprint: double speed for 3 seconds',sp0:3},
'Ronaldinho':{pos:'Playmaker',e:'😁',cost:4,hp:110,dmg:24,spd:85,rng:24,rate:.7,ab:'Magic: dodges 30% of hits',dg:.3},
'Paolo Maldini':{pos:'Centre-back',e:'🏛',cost:4,hp:560,dmg:26,spd:32,rng:26,rate:1,ab:'Immovable: takes 30% less damage',res:.3},
'Lev Yashin':{pos:'Goalkeeper',e:'🕷',cost:4,hp:500,dmg:12,spd:30,rng:24,rate:1,ab:'Black Spider: blocks the first hit',sv:1,res:.15},
'Zinedine Zidane':{pos:'Playmaker',e:'🌀',cost:5,hp:200,dmg:30,spd:70,rng:26,rate:.7,ab:'Roulette: dodges 25% of hits',dg:.25},
'Pelé':{pos:'Forward',e:'🏆',cost:5,hp:170,dmg:34,spd:90,rng:24,rate:.6,ab:'Rage: hits 60% harder under half health',rg:1},
'Diego Maradona':{pos:'Playmaker',e:'🤚',cost:5,hp:160,dmg:28,spd:88,rng:24,rate:.6,ab:'Hand of God: dodges 35% of hits',dg:.35}
});
// Balance patch 1 (from 900 simulated 1v1 duels: strikers and playmakers were too fragile, defenders too strong)
const TUNE={
'Kylian Mbappé':{hp:170,dmg:26},'Cristiano Ronaldo':{hp:210},'Harry Kane':{hp:200},'Neymar Júnior':{hp:130},
'Mohamed Salah':{hp:130},'Vinícius Júnior':{hp:110},'Achraf Hakimi':{hp:140},'Jude Bellingham':{hp:170},
'Bukayo Saka':{hp:110},'Phil Foden':{hp:110},'Kevin De Bruyne':{hp:130,dmg:19},'Luka Modrić':{hp:130},
'David Beckham':{hp:130},'Trent Alexander-Arnold':{hp:130},'N’Golo Kanté':{hp:90,dmg:10},
'Virgil van Dijk':{hp:600,dmg:28,res:.3},'Paolo Maldini':{hp:520},'Sergio Ramos':{hp:480},'Rodri':{hp:260}};
for(const n in TUNE)Object.assign(DATA[n],TUNE[n]);
// ---------- rarity, chests, collection ----------
const RARITY={
Legendary:['Lionel Messi','Cristiano Ronaldo','Pelé','Diego Maradona','Zinedine Zidane'],
Epic:['Erling Haaland','Kylian Mbappé','Virgil van Dijk','Thierry Henry','Ronaldinho','David Beckham','Lev Yashin','Paolo Maldini'],
Rare:['Kevin De Bruyne','Luka Modrić','Alisson Becker','Vinícius Júnior','Mohamed Salah','Harry Kane','Jude Bellingham','Thibaut Courtois','Sergio Ramos','Neymar Júnior']};
const rarOf=n=>{for(const r in RARITY)if(RARITY[r].includes(n))return r;return 'Common'};
// odds are percentages of each rarity per card in the chest
const CHEST={
Wooden:{n:2,e:'📦',col:'#a0703a',odds:{Common:85,Rare:13,Epic:2,Legendary:0}},
Silver:{n:3,e:'🧰',col:'#9aa7b4',odds:{Common:65,Rare:27,Epic:7,Legendary:1}},
Golden:{n:4,e:'🏅',col:'#e8b923',odds:{Common:45,Rare:38,Epic:14,Legendary:3}},
Diamond:{n:4,e:'💎',col:'#4fc3f7',odds:{Common:20,Rare:40,Epic:30,Legendary:10}}};
const STARTER={'N’Golo Kanté':1,'Achraf Hakimi':1,'Rodri':1,'Bukayo Saka':1,'Phil Foden':1,'Trent Alexander-Arnold':1,'Manuel Neuer':1,'Mohamed Salah':1};
let SAVE=(()=>{try{const s=JSON.parse(localStorage.getItem('pitchclash_save'));if(s&&s.owned)return s}catch(e){}return{owned:{...STARTER},chests:['Wooden'],deck:null}})();
const persist=()=>{try{localStorage.setItem('pitchclash_save',JSON.stringify(SAVE))}catch(e){}};
const lvl=n=>{const c=SAVE.owned[n]||0;return c>=11?5:c>=7?4:c>=4?3:c>=2?2:1};
const pick=w=>{let r=Math.random()*Object.values(w).reduce((a,b)=>a+b,0);for(const k in w){r-=w[k];if(r<0)return k}return Object.keys(w)[0]};
const $=id=>document.getElementById(id);
const W=360,H=560,LANES=[90,270],AGGRO=85,MATCH=180;
const cv=$('cv');
const names=Object.keys(DATA);
let deckSel=new Set(SAVE.deck&&SAVE.deck.length===8?SAVE.deck:Object.keys(SAVE.owned).slice(0,8)),df=1,pname='Player',lastChest='Wooden';
let units,S,me,ai,t,over,shots,sel,last,run=false,fx=[],shared=null,DB=null,UID=null;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const shuffle=a=>[...a].sort(()=>Math.random()-.5);
const sc=(c,d)=>{const k=DATA[c];return d.hp>=400?k.dmg/k.rate:d.rng>60?k.spd:k.hp};

// ---------- chests: earned after every match, rolled with weighted odds ----------
function awardChest(r){
  const w=r==='W'?(df===2?{Silver:30,Golden:45,Diamond:25}:{Silver:50,Golden:38,Diamond:12}):r==='D'?{Wooden:55,Silver:45}:{Wooden:80,Silver:20};
  streakBonus=false;const t=pick(w);SAVE.chests.push(t);
  SAVE.streak=r==='W'?(SAVE.streak||0)+1:0;
  if(r==='W'&&SAVE.streak%3===0){SAVE.chests.push('Diamond');streakBonus=true}
  persist();return t;
}
function openChest(i){
  const t=SAVE.chests.splice(i,1)[0],ch=CHEST[t],out=[];
  for(let k=0;k<ch.n;k++){
    const rr=pick(ch.odds),pool=names.filter(n=>rarOf(n)===rr),n=pool[Math.floor(Math.random()*pool.length)];
    const was=SAVE.owned[n]||0,before=lvl(n);SAVE.owned[n]=was+1;
    out.push({n,rr,isNew:!was,up:!!was&&lvl(n)>before});
  }
  persist();showReveal(out);beep(660,.15,'triangle');renderChests();buildPool();
}
function showReveal(out){
  const el=$('reveal');el.innerHTML='';
  out.forEach((o,i)=>setTimeout(()=>{const b=document.createElement('div');b.className='fcw pop';
    b.innerHTML=fcHTML(o.n,o.isNew?'NEW!':o.up?'LEVEL UP!':'+1 COPY');
    el.appendChild(b)},i*600));
}
function renderChests(){
  const el=$('chests');el.innerHTML='';$('chn').textContent='('+SAVE.chests.length+')';$('t-chests').textContent='Chests'+(SAVE.chests.length?' ('+SAVE.chests.length+')':'');
  if(!SAVE.chests.length){el.textContent='No chests yet. Win or lose, every match earns one.';return}
  SAVE.chests.forEach((t,i)=>{const b=document.createElement('button');b.className='c';b.style.borderColor=CHEST[t].col;
    b.innerHTML='<b>'+CHEST[t].e+'</b>'+t+'<small>'+CHEST[t].n+' cards, tap to open</small>';b.onclick=()=>openChest(i);el.appendChild(b)});
}
function renderOdds(){
  const el=$('odds');el.innerHTML='';
  const add=s=>{const p=document.createElement('p');p.textContent=s;el.appendChild(p)};
  for(const t in CHEST)add(t+' ('+CHEST[t].n+' cards): '+Object.entries(CHEST[t].odds).filter(e=>e[1]).map(e=>e[1]+'% '+e[0]).join(', '));
  add('After a win: 50% Silver, 38% Golden, 12% Diamond (on Hard: 30%, 45%, 25%). Draw: 55% Wooden, 45% Silver. Loss: 80% Wooden, 20% Silver.');
  add('Every extra copy levels a card up (2, 4, 7 and 11 copies): +8% health and damage per level.');
}
// ---------- menu: deck builder + leaderboard ----------
const SKIN=['#f1c9a0','#e0ac7c','#c68642','#8d5524','#5c3a1e'],HAIRC=['#1a1a1a','#3b2314','#6b4423','#c9a24b','#8a8a8a']; // simple skin and hair colours for the flat players
const POSAB={'Striker':'ST','Left winger':'LW','Right winger':'RW','Winger':'RW','Forward':'CF','Midfielder':'CM','Attacking mid':'CAM','Defensive mid':'CDM','Centre-back':'CB','Right back':'RB','Goalkeeper':'GK','Sweeper keeper':'GK','Free-kick legend':'CAM','Midfield engine':'CM','Playmaker':'CAM'};
const clampR=(v,a,b)=>Math.max(a,Math.min(b,Math.round(v)));
const fcCache={};
function fcStats(n){ // FC-style six stats, worked out from the game stats (our own made-up ratings)
  if(fcCache[n])return fcCache[n];
  const d=DATA[n],dps=d.dmg/d.rate,r=rarOf(n);
  const s={PAC:clampR(45+(d.spd-28)*.62,40,97),SHO:clampR(40+(dps-13)*1.45,40,96),PAS:clampR(40+(d.rng-20)*.48,40,94),
    DRI:clampR(42+(d.spd-28)*.4+(d.dg||0)*80+(d.sp0?6:0),40,95),DEF:clampR(34+(d.hp-45)*.1+(d.res||0)*60+(d.sv?8:0),35,96),PHY:clampR(42+d.hp*.07+d.dmg*.45,40,96)};
  const ovr=clampR((s.PAC+s.SHO+s.PAS+s.DRI+s.DEF+s.PHY)/6+{Common:6,Rare:10,Epic:14,Legendary:18}[r],50,97);
  return fcCache[n]={s,ovr};
}
const shortName=n=>n.endsWith('J\u00fanior')?n.split(' ')[0]:(n.split(' ').slice(1).join(' ')||n); // card and hand label
function fcHTML(n,tag){ // a simple card: rating, position, emoji, name, three stats and the ability
  const d=DATA[n],f=fcStats(n),nm=shortName(n);
  return '<div class="fc '+rarOf(n)+'"><div class="fc-top"><span class="fc-ovr">'+f.ovr+'</span><span class="fc-cost">Cost '+d.cost+'</span><span class="fc-pos">'+(POSAB[d.pos]||'CM')+'</span></div>'
   +'<div class="fc-face">'+d.e+'</div><div class="fc-name">'+nm+'</div>'
   +'<div class="fc-st">'+['PAC','SHO','DEF'].map(k=>'<span><b>'+f.s[k]+'</b>'+k+'</span>').join('')+'</div>'
   +'<div class="fc-ab">'+(d.ab||'')+'</div><div class="fc-tag">'+(tag||'')+'</div></div>';
}
function buildPool(){
  const p=$('pool');p.innerHTML='';
  const order=names.slice().sort((a,b)=>(SAVE.owned[b]?1:0)-(SAVE.owned[a]?1:0)||fcStats(b).ovr-fcStats(a).ovr); // owned first, best rated first
  order.forEach(n=>{const own=SAVE.owned[n]||0,b=document.createElement('button');
    b.className='fcw'+(own?'':' lock')+(deckSel.has(n)?' sel':'');
    b.innerHTML=fcHTML(n,own?'Level '+lvl(n)+' ('+own+')':'Locked');
    b.onclick=()=>{if(!own)return;if(deckSel.has(n))deckSel.delete(n);else if(deckSel.size<8)deckSel.add(n);buildPool()};
    p.appendChild(b)});
  $('cnt').textContent='('+deckSel.size+' of 8)';$('go').disabled=deckSel.size!==8;$('dk').textContent=deckSel.size===8?'Squad ready':'Pick '+(8-deckSel.size)+' more players';
}
function load(){try{return JSON.parse(localStorage.getItem('pitchclash')||'[]')}catch(e){return[]}}
function store(a){try{localStorage.setItem('pitchclash',JSON.stringify(a.slice(-100)))}catch(e){}}
function board(){
  const m={};load().forEach(x=>{const o=m[x.n]||(m[x.n]={n:x.n,p:0,w:0,c:0});o.p++;o.w+=x.r==='W'?1:0;o.c+=x.c});
  const cls=shared&&shared.length;$('lbt').textContent=cls?'Class leaderboard':'Leaderboard (this browser)';
  const rows=(cls?shared:Object.values(m).sort((x,y)=>y.w-x.w||y.c-x.c)).slice(0,10),el=$('lb');el.textContent='';
  if(!rows.length){el.textContent='No matches yet. Play one to get on the board.';return}
  const tb=document.createElement('table');tb.innerHTML='<tr><th>Name</th><th>Won</th><th>Played</th><th>Goals</th></tr>';
  rows.forEach(o=>{const tr=document.createElement('tr');[o.n,o.w,o.p,o.c].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.appendChild(td)});tb.appendChild(tr)});
  el.appendChild(tb);
}

// ---------- deck and hand cycling (like Clash: play a card, the next one comes in) ----------
const mkSide=d=>{d=shuffle(d);return{e:5,hand:d.slice(0,4),q:d.slice(4),t:2}};
function playCard(s,i){const n=s.hand[i];s.e-=DATA[n].cost;s.q.push(n);s.hand[i]=s.q.shift();return n}
const spawn=(s,n,x,y)=>{const m=s==='p'?1+.08*(lvl(n)-1):[.9,1,1.15][df],h=Math.round(DATA[n].hp*m),u={s,n,x,y,hp:h,max:h,m,cd:.3,dd:0};units.push(u);if(s==='p')roster.push(u)};

// AI builds a deck that matches the rarity of yours (one tier lower on Easy), so new players are not crushed by legends
const TIERS=['Common','Rare','Epic','Legendary'];
function aiDeck(){
  const used=new Set(),out=[];
  for(const n of deckSel){
    let ti=TIERS.indexOf(rarOf(n));if(df===0)ti=Math.max(0,ti-1);
    let p=names.filter(x=>TIERS.indexOf(rarOf(x))===ti&&!used.has(x));
    if(!p.length)p=names.filter(x=>!used.has(x));
    const c=p[Math.floor(Math.random()*p.length)];used.add(c);out.push(c);
  }
  return out;
}
function start(){
  pname=$('nm').value.trim()||'Player';df=+$('df').value;SAVE.deck=[...deckSel];persist();
  units=[];shots=[];fx=[];sel=null;t=MATCH;over=null;intro=3.2;cf=[];gs=null;paused=false;roster=[];lastMvp='';$('pz').textContent='Pause';
  me=mkSide(deckSel);ai=mkSide(aiDeck());S=[];
  for(const s of['p','e']){
    LANES.forEach(x=>S.push({s,k:'t',x,y:s==='p'?H-100:100,hp:380,max:380,cd:0}));
    S.push({s,k:'g',x:W/2,y:s==='p'?H-38:38,hp:750,max:750,cd:0});
  }
  STADIUM=STADIUMS.find(s=>s.id===SAVE.stadium)||STADIUMS[0];
  $('menu').hidden=true;$('game').hidden=false;run=true;
}

// ---------- smarter AI: counters your threats, otherwise pushes your weakest tower ----------
function aiThink(){
  const aff=ai.hand.filter(n=>DATA[n].cost<=ai.e);if(!aff.length)return;
  const th=units.filter(u=>u.s==='p'&&u.y<H/2+60).sort((a,b)=>a.y-b.y)[0];
  let n,x,y;
  if(df===0)n=aff[Math.floor(Math.random()*aff.length)];
  if(th){
    if(!n)n=aff.slice().sort((a,b)=>sc(b,DATA[th.n])-sc(a,DATA[th.n]))[0];
    x=Math.max(30,Math.min(W-30,th.x));y=75;
  }else{
    if(ai.e<(df===0?4:7))return;
    if(!n)n=aff.slice().sort((a,b)=>DATA[b].cost-DATA[a].cost)[0];
    const pt=S.filter(o=>o.s==='p'&&o.k==='t'&&o.hp>0).sort((a,b)=>a.hp-b.hp)[0];
    x=pt?pt.x:LANES[Math.round(Math.random())];y=60;
  }
  playCard(ai,ai.hand.indexOf(n));spawn('e',n,x,y);if(rarOf(n)!=='Common')say('Opponent brings on '+n+' ('+rarOf(n)+')',rarOf(n)==='Legendary');
}

const valid=s=>S.filter(o=>o.s===s&&o.hp>0&&(o.k==='t'||S.some(q=>q.s===s&&q.k==='t'&&q.hp<=0)));
const goalsFor=s=>S.filter(o=>o.s!==s&&o.hp<=0).length; // goals scored by side s: each mini goal and the big goal counts as 1

function update(dt){
  const x2=t<60?2:1;if(x2===2&&!ai.dbl){ai.dbl=1;say('Final minute! Double energy!',true)}me.e=Math.min(10,me.e+dt*.8*x2);ai.e=Math.min(10,ai.e+dt*[.5,.7,.95][df]*x2);
  ai.t-=dt;if(ai.t<=0){aiThink();ai.t=[2.5,1.6,1][df]*(.8+Math.random()*.5)}
  for(const u of units){
    const d=DATA[u.n],foe=u.s==='p'?'e':'p';let tg=null,bd=AGGRO;
    for(const o of units)if(o.s!==u.s){const k=dist(u,o);if(k<bd){bd=k;tg=o}}
    if(!tg){bd=1e9;for(const o of valid(foe)){const k=dist(u,o);if(k<bd){bd=k;tg=o}}}
    if(!tg)continue;
    const k=dist(u,tg),reach=d.rng+(tg.k?26:12);u.age=(u.age||0)+dt;u.fl=Math.max(0,(u.fl||0)-dt);u.cd-=dt*(units.some(o=>o!==u&&o.s===u.s&&DATA[o.n].au&&dist(o,u)<75)?1.25:1);
    if(k<=reach){
      if(u.cd<=0){let dm=d.dmg*(u.m||1);if(d.rg&&u.hp<u.max/2){dm*=1.6;if(!u.rg1){u.rg1=1;if(Date.now()-lastSkill>6000){lastSkill=Date.now();say(u.n+' is fired up!')}}}if(d.sd&&tg.k)dm*=d.sd;u.h=(u.h||0)+1;if(d.cr&&u.h%d.cr===0){dm*=2;if(Date.now()-lastSkill>6000){lastSkill=Date.now();say('What a strike from '+u.n+'!')}}hurt(tg,dm,u);u.cd=d.rate;
        if(d.sp)for(const o of units)if(o.s!==u.s&&o!==tg&&dist(o,tg)<d.sp)hurt(o,d.dmg/2);
        if(d.rng>40||tg.k)shots.push({a:u,b:tg,l:.15})}
    }else{const m=d.sp0&&u.age<d.sp0?2:1;u.x+=(tg.x-u.x)/k*d.spd*dt*m;u.y+=(tg.y-u.y)/k*d.spd*dt*m}
  }
  for(const a of units)for(const b of units)if(a!==b){const k=dist(a,b);if(k<20&&k>0){const f=(20-k)/4;a.x+=(a.x-b.x)/k*f;a.y+=(a.y-b.y)/k*f}}
  for(const o of S){ // mini goals and the big goal clear the ball at nearby units
    if(o.hp<=0)continue;o.cd-=dt;if(o.cd>0)continue;
    let tg=null,bd=125;for(const u of units)if(u.s!==o.s){const k=dist(o,u);if(k<bd){bd=k;tg=u}}
    if(tg){hurt(tg,o.k==='g'?20:15);o.cd=.9;shots.push({a:o,b:tg,l:.12})}
  }
  units=units.filter(u=>u.hp>0);shots.forEach(s=>s.l-=dt);shots=shots.filter(s=>s.l>0);fx.forEach(f=>{f.l-=dt;f.y-=24*dt});fx=fx.filter(f=>f.l>0).slice(-50);t-=dt;
  if(t<90&&!ai.h1){ai.h1=1;say('Halfway through. It is '+goalsFor('p')+'-'+goalsFor('e')+'.',true)}
  if(t<30&&!ai.h2){ai.h2=1;say('Thirty seconds left! It is '+goalsFor('p')+'-'+goalsFor('e')+'.',true)}
  const pg=S.find(o=>o.s==='p'&&o.k==='g'),eg=S.find(o=>o.s==='e'&&o.k==='g');let r=null;
  if(eg.hp<=0)r='W';else if(pg.hp<=0)r='L';
  else if(t<=0){const a=goalsFor('p'),b=goalsFor('e'),hp=s=>S.filter(o=>o.s===s).reduce((x,o)=>x+Math.max(0,o.hp),0),ph=hp('p'),eh=hp('e');r=a>b?'W':a<b?'L':eh<ph?'W':eh>ph?'L':'D'}
  if(r&&!goalShot(r))finish(r);
}
function finish(r){ // result, chest and saved score
  const mv=roster.slice().sort((a,b)=>b.dd-a.dd)[0];lastMvp=mv&&mv.dd>0?mv.n+' ('+Math.round(mv.dd)+' damage)':'';
  over={W:'Victory!',L:'Defeat',D:'Draw'}[r];lastChest=awardChest(r);say('Full time! '+({W:'You win',L:'You lose',D:'It is a draw'})[r]+', '+goalsFor('p')+'-'+goalsFor('e')+'.',true);beep(r==='W'?660:r==='L'?150:400,.4,'triangle');
  const a=load();a.push({n:pname,r,c:goalsFor('p'),d:df,k:Math.round(MATCH-Math.max(0,t)),t:Date.now()});store(a);pushShared(r,goalsFor('p'));
}

// ================= 2D renderer: flat top-down sprites drawn on one canvas =================
const VW=420,VH=620,OX=30,OY=30; // canvas = the pitch plus a margin for the stands
const ctx=cv.getContext('2d');
let intro=0,gs=null,cf=[],paused=false,roster=[],lastMvp='',cmtT=null,STADIUM=null,bg=null,shake=0;
const rnd=(a,b)=>a+Math.random()*(b-a);
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
const VOICE={on:true};let lastSkill=0,cmtLog=[];
function say(s,loud){ // commentary: a small ticker on the pitch, and spoken out loud for the big moments
  if(cmtLog[cmtLog.length-1]===s)return;
  cmtLog.push(s);if(cmtLog.length>3)cmtLog.shift();
  const el=$('cmt');el.innerHTML='';cmtLog.forEach(m=>{const d=document.createElement('div');d.textContent=m;el.appendChild(d)});el.hidden=false;
  clearTimeout(cmtT);cmtT=setTimeout(()=>{cmtLog=[];el.hidden=true},4500);
  if(loud&&VOICE.on&&window.speechSynthesis){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s);u.lang='en-GB';u.rate=1.06;u.pitch=.9;speechSynthesis.speak(u)}catch(e){}}
}
$('vc').onclick=()=>{VOICE.on=!VOICE.on;$('vc').textContent='Voice: '+(VOICE.on?'on':'off');if(!VOICE.on&&window.speechSynthesis)speechSynthesis.cancel()};
const SHARE_URL=''; // paste the link where you host the game here; if empty the current page address is shared
$('share').onclick=async()=>{
  const url=SHARE_URL||location.href,wins=load().filter(x=>x.r==='W').length,txt=wins?'I have '+wins+' wins in Football Royale. Can you beat me?':'Try Football Royale: build a squad and score the goals!';
  if(!SHARE_URL&&location.protocol==='file:'){$('shmsg').textContent='This copy is a file on your computer. Put it online first (see the README), then share its link.';return}
  try{if(navigator.share){await navigator.share({title:'Football Royale',text:txt,url});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(url);$('shmsg').textContent='Link copied. Send it to a friend!'}catch(e){$('shmsg').textContent='Copy this link: '+url}
};
$('pz').onclick=()=>{paused=!paused;$('pz').textContent=paused?'Resume':'Pause'};

// ---------- the goal cutscene: players clear out, one player shoots, the keeper dives, the ball hits the net ----------
function goalShot(r){
  if(gs)return false;
  const gl=S.find(o=>o.s===(r==='W'?'e':'p')&&o.k==='g');if(!gl||gl.hp>0||r==='D')return false;
  let u=gl.killer;if(!u||u.s===gl.s)u=units.filter(x=>x.s!==gl.s).sort((a,b)=>dist(a,gl)-dist(b,gl))[0];
  if(!u)return false;
  if(!units.includes(u)){u.hp=Math.max(u.hp,1);units.push(u)}
  const side=Math.random()<.5?1:-1,dir=gl.s==='e'?1:-1;
  gs={r,o:gl,u,t:-1.6,side,scored:false,ty:Math.random()<.5?1.5:.6,sx:Math.max(40,Math.min(320,gl.x-side*45)),sy:gl.y+dir*95};return true;
}
function stepGoal(dt){
  if(gs.t<0)for(const v of units){ // everyone jogs to the wings, the shooter takes his run-up spot
    let tx,ty,sp;
    if(v===gs.u){tx=gs.sx;ty=gs.sy;sp=120}
    else{tx=gs.o.x+(v.x<gs.o.x?-1:1)*150;ty=gs.o.y+(gs.o.s==='e'?1:-1)*(130+hash(v.n)%5*14);sp=150}
    const dx=tx-v.x,dy=ty-v.y,k=Math.hypot(dx,dy);if(k>3){v.x+=dx/k*sp*dt;v.y+=dy/k*sp*dt}
  }
  gs.t+=dt*((gs.t>-.2&&gs.t<1.5)?.65:1); // slow motion on the kick
  if(gs.t>3.0){const r=gs.r;gs=null;finish(r)}
}
function tick(dt){ // one step of the game: pause, intro, goal cutscene or live play
  if(paused)return;
  if(intro>0){intro-=dt;if(intro<=0)say('And we are underway at '+STADIUM.name+'!',true);return}
  if(gs){stepGoal(dt);return}
  if(over)return;
  update(dt);
}

// ---------- stadium backdrop, drawn once per stadium ----------
function buildBG(st){
  const c=document.createElement('canvas');c.width=VW*2;c.height=VH*2;const g=c.getContext('2d');g.scale(2,2);
  let seed=hash(st.id);const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  g.fillStyle=st.crowd[0];g.fillRect(0,0,VW,VH);
  for(let i=0;i<3200;i++){const x=r()*VW,y=r()*VH;if(x>OX-6&&x<OX+W+6&&y>OY-6&&y<OY+H+6)continue;
    g.fillStyle=st.crowd[1+((r()*(st.crowd.length-1))|0)];g.beginPath();g.arc(x,y,1.7,0,7);g.fill()}
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=10;g.strokeRect(OX-12,OY-12,W+24,H+24);
  g.fillStyle=st.ad[0];g.fillRect(OX-9,OY-9,W+18,H+18); // advertising boards
  g.fillStyle=st.ad[1];g.font='bold 6px sans-serif';g.textBaseline='middle';
  for(let x=OX;x<OX+W-40;x+=100){g.fillText(st.name.toUpperCase().slice(0,16),x,OY-6);g.fillText(st.city.split(',')[0].toUpperCase().slice(0,10),x+50,OY+H+6)}
  for(let i=0;i<8;i++){g.fillStyle=i%2?'#2f8f3d':'#37a047';g.fillRect(OX-3,OY-3+i*(H+6)/8,W+6,(H+6)/8+.5)} // mowing stripes
  g.save();g.translate(OX,OY);g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1.5;
  g.strokeRect(6,6,W-12,H-12);g.beginPath();g.moveTo(6,H/2);g.lineTo(W-6,H/2);g.stroke();
  g.beginPath();g.arc(W/2,H/2,40,0,7);g.stroke();g.beginPath();g.arc(W/2,H/2,2,0,7);g.fill();
  g.strokeRect(W/2-75,6,150,46);g.strokeRect(W/2-75,H-52,150,46);g.strokeRect(W/2-32,6,64,18);g.strokeRect(W/2-32,H-24,64,18);
  g.restore();
  if(st.x==='arch'){g.strokeStyle='#f4f4f4';g.lineWidth=3;g.beginPath();g.moveTo(10,OY-6);g.quadraticCurveTo(VW/2,-34,VW-10,OY-6);g.stroke()}
  if(st.x==='ring'){g.strokeStyle='#ffffff';g.lineWidth=3;g.strokeRect(5,5,VW-10,VH-10)}
  if(st.roof){g.fillStyle='rgba(255,255,255,.14)';g.fillRect(0,0,10,VH);g.fillRect(VW-10,0,10,VH)}
  return c;
}

// ---------- drawing helpers ----------
const bar=(x,y,w,f,c)=>{ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(x,y,w,4);ctx.fillStyle=c;ctx.fillRect(x,y,w*Math.max(0,f),4)};
function figure(o){ // a flat top-down player: shirt, head, hair, swinging arms and boots
  const sw=Math.sin(performance.now()/1000*12+o.ph)*o.mv;
  ctx.save();ctx.translate(o.x,o.y);
  ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(1,2,10*o.k,6.5*o.k,0,0,7);ctx.fill();
  ctx.rotate(o.ang);ctx.scale(o.k,o.k);
  ctx.fillStyle='#111';
  ctx.beginPath();ctx.ellipse(-3.5,4+sw*4,2.4,4,0,0,7);ctx.fill();
  ctx.beginPath();ctx.ellipse(3.5,4-sw*4-(o.kick||0)*9,2.4,4,0,0,7);ctx.fill();
  const up=(o.arms||0)*6;
  ctx.fillStyle=o.skin;ctx.beginPath();ctx.arc(-8,-sw*3-up,2.3,0,7);ctx.fill();ctx.beginPath();ctx.arc(8,sw*3-up,2.3,0,7);ctx.fill();
  ctx.fillStyle=o.kit;ctx.beginPath();ctx.ellipse(0,0,8,5.5,0,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(-1.2,-5,2.4,10);
  ctx.fillStyle=o.hair;ctx.beginPath();ctx.arc(0,.6,4.9,0,7);ctx.fill();
  ctx.fillStyle=o.skin;ctx.beginPath();ctx.arc(0,-.9,4.3,0,7);ctx.fill();
  if(o.glove){ctx.fillStyle='#39e639';[-8,8].forEach(x=>{ctx.beginPath();ctx.arc(x,-3-up,3,0,7);ctx.fill()})}
  if(o.fl>0){ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.ellipse(0,0,9,6.5,0,0,7);ctx.fill()}
  ctx.restore();
}
function drawBall(x,y,h,spin){
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x+1,y+2,3.5,2,0,0,7);ctx.fill();
  ctx.fillStyle='#fff';ctx.strokeStyle='#222';ctx.lineWidth=.7;ctx.beginPath();ctx.arc(x,y-h,3.8,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle='#222';for(let k=0;k<3;k++){const a=spin+k*2.1;ctx.beginPath();ctx.arc(x+Math.cos(a)*1.9,y-h+Math.sin(a)*1.9,.9,0,7);ctx.fill()}
}
function drawStruct(o){ // every structure is a goal: a big one and two mini goals, seen from above
  const mine=o.s==='p',col=mine?'#1f6fd1':'#d13b3b',big=o.k==='g',w=big?90:54,h=big?28:18,scored=o.hp<=0;
  const rip=gs&&gs.o===o&&gs.scored?Math.max(0,1-(gs.t-1.1)/.7):0,f=mine?-h/2:h/2;
  ctx.fillStyle=col;ctx.fillRect(o.x-w/2-4,o.y-h/2-4,w+8,h+8);
  ctx.fillStyle=scored?'rgba(255,255,255,.3)':'rgba(255,255,255,.14)';ctx.fillRect(o.x-w/2,o.y-h/2,w,h);
  ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=.8;
  for(let x=-w/2;x<=w/2;x+=6){ctx.beginPath();ctx.moveTo(o.x+x,o.y-h/2);ctx.lineTo(o.x+x+Math.sin(x+gs_t()*14)*rip*3,o.y+h/2);ctx.stroke()}
  for(let y=-h/2;y<=h/2;y+=6){ctx.beginPath();ctx.moveTo(o.x-w/2,o.y+y);ctx.lineTo(o.x+w/2,o.y+y+Math.sin(y+gs_t()*14)*rip*3);ctx.stroke()}
  ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.strokeRect(o.x-w/2,o.y-h/2,w,h);
  ctx.fillStyle='#fff';[-w/2,w/2].forEach(x=>{ctx.beginPath();ctx.arc(o.x+x,o.y+f,3,0,7);ctx.fill()});
  if(scored){const sd=o.sdir||(o.sdir=Math.random()<.5?-1:1);drawBall(o.x+sd*w*.22,o.y-f*.45,1,1)} // the ball is in the back of the net
  else bar(o.x-w/2,o.y+(mine?h/2+8:-h/2-12),w,o.hp/o.max,'#ffd34d');
}
const gs_t=()=>gs?gs.t:0;
function look(n){const h=hash(n);return{skin:SKIN[h%5],hair:HAIRC[(h>>>3)%5],k:1.45*(.9+Math.min(.45,DATA[n].hp/1300))}}
function pose(u){ // movement-driven animation state kept on each player
  const d=u.an||(u.an={x:u.x,y:u.y,ang:u.s==='p'?0:Math.PI,mv:0,ph:Math.random()*6});
  const dx=u.x-d.x,dy=u.y-d.y,moved=Math.hypot(dx,dy)>.15;d.x=u.x;d.y=u.y;d.mv+=((moved?1:0)-d.mv)*.25;
  if(moved){let da=Math.atan2(dx,-dy)-d.ang;da=Math.atan2(Math.sin(da),Math.cos(da));d.ang+=da*.2}
  return d;
}
function draw(){
  const st=STADIUM||STADIUMS[0],now=performance.now()/1000;
  if(!bg||bg.id!==st.id)bg={id:st.id,c:buildBG(st)};
  ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,VW,VH);ctx.drawImage(bg.c,0,0,VW,VH);
  shake*=.9;ctx.save();ctx.translate(OX+rnd(-shake,shake)*3,OY+rnd(-shake,shake)*3);
  if(sel!==null&&!over&&!gs){ctx.fillStyle='rgba(60,140,255,.16)';ctx.fillRect(6,H/2+4,W-12,H/2-10);ctx.setLineDash([5,4]);ctx.strokeStyle='rgba(120,180,255,.7)';ctx.strokeRect(6,H/2+4,W-12,H/2-10);ctx.setLineDash([])}
  for(const o of S)drawStruct(o);
  for(const o of S){ // every goal has a keeper standing in it
    const mine=o.s==='p',big=o.k==='g',w=big?90:54,h=big?28:18,kp=o.kp||(o.kp={kx:0,ph:Math.random()*6});
    const foe=units.filter(u=>u.s!==o.s).sort((a,b)=>Math.abs(a.y-o.y)-Math.abs(b.y-o.y))[0],near=foe&&Math.abs(foe.y-o.y)<220&&o.hp>0,lim=w/2-9;
    kp.kx+=((near?Math.max(-lim,Math.min(lim,(foe.x-o.x)*.5)):0)-kp.kx)*.1;
    let dir=near&&foe.x<o.x?-1:1,dv=o.dive>0?Math.sin((1-o.dive/.45)*Math.PI):0;
    if(o.dive>0)o.dive-=1/60;
    if(gs&&gs.o===o){dir=gs.side;dv=Math.min(1,Math.max(0,(gs.t-.6)/.4))}else if(o.hp<=0){dir=o.sdir||1;dv=1} // a beaten keeper lies on the ground
    const kx=o.x+kp.kx+dir*dv*w*.28,ky=o.y+(mine?-(h/2-6):(h/2-6));
    ctx.save();ctx.translate(kx,ky);ctx.rotate(dir*dv*1.25);ctx.translate(-kx,-ky);
    figure({x:kx,y:ky,ang:mine?0:Math.PI,mv:0,ph:kp.ph,kit:mine?'#f2c200':'#ff7a00',skin:'#e0ac7c',hair:'#222222',k:big?1.3:1,glove:true,arms:.4+dv,fl:0});ctx.restore();
  }
  for(const u of units.slice().sort((a,b)=>a.y-b.y)){
    const d=pose(u),lk=look(u.n),D=DATA[u.n],mine=u.s==='p';
    const kp=(D.rate-u.cd)/.25;let kick=u.cd>0&&kp>=0&&kp<1?Math.sin(kp*Math.PI):0,arms=0,bounce=0,ang=d.ang;
    if(gs&&u===gs.u){ // the shooter faces the goal, kicks, then celebrates
      const a=Math.atan2(gs.o.x-u.x,-(gs.o.y-u.y));if(gs.t>=-.3){let da=a-d.ang;da=Math.atan2(Math.sin(da),Math.cos(da));d.ang+=da*.25;ang=d.ang}
      const k2=(gs.t-.3)/.3;kick=k2>=0&&k2<1?Math.sin(k2*Math.PI)*1.7:0;if(gs.t>1.1){arms=1;bounce=Math.abs(Math.sin(now*7))*5}
    }
    if(over&&over!=='Draw'&&(over==='Victory!')===mine){arms=1;bounce=Math.abs(Math.sin(now*6+d.ph))*5} // winners jump for joy
    figure({x:u.x,y:u.y-bounce,ang,mv:d.mv,ph:d.ph,kit:mine?'#1f6fd1':'#d13b3b',skin:lk.skin,hair:lk.hair,k:lk.k,kick,arms,fl:u.fl});
  }
  for(const u of units){ // badges and health bars on top of the players
    const D=DATA[u.n];ctx.font='14px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(D.e,u.x,u.y-27);bar(u.x-14,u.y-20,28,u.hp/u.max,'#6be37a')}
  if(gs){ // gold ring under the shooter, then the ball
    const u=gs.u;if(gs.t<1.1){ctx.strokeStyle='#ffd34d';ctx.lineWidth=2;ctx.beginPath();ctx.arc(u.x,u.y,19+Math.sin(now*8)*1.5,0,7);ctx.stroke()}
    const gx=gs.o.x,gy=gs.o.y,bx=u.x+(gx-u.x)*.12,by=u.y+(gy-u.y)*.12,tx=gx+gs.side*31,bk=gs.o.s==='e'?-9:9;
    if(gs.t<.6)drawBall(bx,by,2,0);
    else if(gs.t<1.1){const p=(gs.t-.6)/.5;drawBall(bx+(tx-bx)*p,by+(gy-by)*p,Math.sin(p*Math.PI)*14*(gs.ty>1?1.4:.5)+2,p*14)}
    else{const q=Math.min(1,(gs.t-1.1)/.3);drawBall(tx+gs.side*3*q,gy+bk*q,gs.ty*3*(1-q)+1,12+q*3)}
    if(gs.t>=1.1&&!gs.scored){gs.scored=true;gs.o.sdir=gs.side;shake=1.8;pop({x:gx,y:gy},'GOAL!','#ffd34d');say(u.n+(gs.o.s==='e'?' scores the winner!':' scores for the opponent!')+(gs.ty>1?' Top corner!':' Low into the corner!'),true)}
  }
  for(const s of shots){const p=Math.max(0,Math.min(1,1-s.l/.15));drawBall(s.a.x+(s.b.x-s.a.x)*p,s.a.y+(s.b.y-s.a.y)*p,Math.sin(p*Math.PI)*10+2,p*20)}
  ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.lineJoin='round';
  for(const f of fx){ctx.globalAlpha=Math.min(1,f.l*2);ctx.lineWidth=3;ctx.strokeStyle='#000';ctx.fillStyle=f.col;ctx.strokeText(String(f.txt),f.x,f.y);ctx.fillText(String(f.txt),f.x,f.y)}
  ctx.globalAlpha=1;ctx.restore();
  if(over==='Victory!'){ // confetti
    if(!cf.length)for(let i=0;i<170;i++)cf.push({x:rnd(0,VW),y:rnd(-VH,0),vy:rnd(1,2.2),c:'hsl('+((Math.random()*360)|0)+',90%,60%)',s:rnd(4,8),r:rnd(0,6)});
    for(const p of cf){p.y+=p.vy;p.x+=Math.sin(p.y/18+p.r)*.5;p.r+=.1;if(p.y>VH){p.y=-10;p.x=rnd(0,VW)}ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);ctx.restore()}
  }
}

// ---------- stadiums: stylised versions of famous grounds (colours and signature features, not exact replicas) ----------
const STADIUMS=[
{id:'wembley',name:'Wembley Stadium',city:'London, England',nick:'Home of the famous arch',sky:['#3a6fb5','#cfe3ff'],crowd:['#1d2330','#ffffff','#e23b3b','#2a5bff','#dddddd'],roof:'#e9eef5',x:'arch',ad:['#0e2d6b','#ffffff']},
{id:'campnou',name:'Camp Nou',city:'Barcelona, Spain',nick:'The huge home of Barcelona',sky:['#2f6fd0','#ffd9a0'],crowd:['#0a1a3a','#1f4fd1','#a50044','#edbb00'],ad:['#0a2a6a','#edbb00']},
{id:'maracana',name:'Maracan\u00e3',city:'Rio de Janeiro, Brazil',nick:'Hosted the 1950 and 2014 World Cup finals',sky:['#1f8fe0','#bfe6ff'],crowd:['#10240f','#f6d800','#1fa24a','#ffffff','#1456c8'],x:'ring',ad:['#0b6b2a','#f6d800']}
];
function renderStadia(){
  const el=$('stad');el.innerHTML='';
  STADIUMS.forEach((s,i)=>{const b=document.createElement('button');b.className='stc'+((SAVE.stadium||STADIUMS[0].id)===s.id?' sel':'');
    b.innerHTML='<div class="stp" style="background:linear-gradient(180deg,'+s.sky[0]+','+s.sky[1]+' 50%,#2e8a3a 50%)"><span>'+s.crowd.slice(1).map(c=>'<i style="background:'+c+'"></i>').join('')+'</span></div><b>'+s.name+'</b><small>'+s.city+'</small><small>'+s.nick+'</small>';
    b.onclick=()=>{SAVE.stadium=s.id;persist();renderStadia()};el.appendChild(b)});
  const cur=STADIUMS.find(s=>s.id===(SAVE.stadium||STADIUMS[0].id))||STADIUMS[0];
  $('sn').textContent=cur.name;$('sc').textContent=cur.city+' - '+cur.nick;$('sv').textContent=cur.name+', '+cur.city;
}
const handEl=$('hand'),hb=[0,1,2,3].map(i=>{const b=document.createElement('button');b.className='c';
  b.onclick=()=>{sel=i};handEl.appendChild(b);return b});
function ui(){
  $('ef').style.width=me.e*10+'%';$('et').textContent='Energy '+Math.floor(me.e)+' of 10'+(t<60?' (double energy!)':'');
  const m=Math.max(0,Math.ceil(t));$('tm').textContent=Math.floor(m/60)+':'+String(m%60).padStart(2,'0');
  $('cr').textContent='Goals '+goalsFor('p')+' - '+goalsFor('e');
  hb.forEach((b,i)=>{const n=me.hand[i];
    if(b.dataset.k!==n){b.dataset.k=n;b.className='c '+rarOf(n);b.innerHTML='<b>'+DATA[n].e+'</b>'+shortName(n)+'<small>'+DATA[n].cost+' energy, OVR '+fcStats(n).ovr+'</small>'}
    b.classList.toggle('no',DATA[n].cost>me.e);b.classList.toggle('sel',sel===i)});
  $('nx').textContent='Next card: '+me.q[0]+' (keys 1 to 4 pick a card, click skips the intro and the goal cutscene)';
  const bn=$('bn');let bt='';
  if(paused)bt='PAUSED';
  else if(intro>0)bt=intro>2.3?'Welcome to '+STADIUM.name:intro>1.7?'3':intro>1.1?'2':intro>.5?'1':'KICK OFF!';
  else if(gs)bt=gs.t>1.05?'GOAL!!!':'';
  bn.hidden=!bt;if(bt&&bn.textContent!==bt){bn.textContent=bt;if(bt.length<3)beep(440,.12);if(bt==='KICK OFF!')beep(880,.3,'triangle');if(bt==='GOAL!!!'){beep(660,.25,'triangle');setTimeout(()=>beep(990,.5,'triangle'),160)}}
  const ov=$('ov'),ok=over?over+lastChest+SAVE.streak:'';
  ov.hidden=!ok;if(ok&&ov.dataset.k!==ok){ov.dataset.k=ok;ov.innerHTML='<div style="font-size:28px">'+over+'</div><div style="font-size:13px;font-weight:normal">'+(lastMvp?'MVP: '+lastMvp+'<br>':'')+'You earned a '+lastChest+' chest! Tap Menu and chests to open it.'+(streakBonus?'<br>Win streak '+SAVE.streak+': bonus Diamond chest!':'')+'</div>'}
}
cv.addEventListener('pointerdown',e=>{
  if(intro>0){intro=0;return}
  if(gs){gs.t=3.1;return}
  if(over||sel===null)return;
  const r=cv.getBoundingClientRect();let x=(e.clientX-r.left)/r.width*VW-OX,y=(e.clientY-r.top)/r.height*VH-OY;
  x=Math.max(16,Math.min(W-16,x));y=Math.min(H-20,y);
  const n=me.hand[sel];if(y<H/2+8||me.e<DATA[n].cost)return;
  playCard(me,sel);spawn('p',n,x,y);sel=null;beep(520,.07);say(n+' is on the pitch!',rarOf(n)==='Legendary');
});
$('go').onclick=start;$('rs').onclick=start;
$('bk').onclick=()=>{run=false;$('game').hidden=true;$('menu').hidden=false;board();renderChests();buildPool();renderStadia();$('reveal').innerHTML='';showTab(SAVE.chests.length?'chests':'play');window.scrollTo(0,0)};
$('clr').onclick=()=>{store([]);board()};
// ---------- sound (tiny WebAudio beeps), free chest timer, reset ----------
let AC=null,muted=false,streakBonus=false,rsArm=0;
function beep(f,d,ty){if(muted)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=ty||'square';o.frequency.value=f;g.gain.value=.05;o.connect(g);g.connect(AC.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.stop(AC.currentTime+d)}catch(e){}}
$('mt').onclick=()=>{muted=!muted;$('mt').textContent='Sound: '+(muted?'off':'on')};
const FREE_MS=180000;
function tickFree(){const b=$('free'),left=FREE_MS-(Date.now()-(SAVE.free||0));b.hidden=false;b.disabled=left>0;b.textContent=left>0?'Free chest in '+Math.ceil(left/1000)+'s':'Claim your free Wooden chest!'}
$('free').onclick=()=>{if(Date.now()-(SAVE.free||0)<FREE_MS)return;SAVE.free=Date.now();SAVE.chests.push('Wooden');persist();renderChests();tickFree();beep(520,.1)};
setInterval(tickFree,1000);
$('wipe').onclick=()=>{
  if(!rsArm){rsArm=1;$('wipe').textContent='Tap again to erase all chests and cards';setTimeout(()=>{rsArm=0;$('wipe').textContent='Reset progress'},4000);return}
  SAVE={owned:{...STARTER},chests:['Wooden'],deck:null,streak:0,stadium:SAVE.stadium};persist();deckSel=new Set(Object.keys(STARTER));
  rsArm=0;$('wipe').textContent='Reset progress';renderChests();buildPool();
};
const pop=(o,txt,col)=>fx.push({x:o.x+Math.random()*14-7,y:o.y-16,txt,col,l:.7});
const choose=a=>a[Math.floor(Math.random()*a.length)];
function hurt(tg,dm,src){ // every hit goes through here: abilities, floating numbers, flash and commentary
  if(!tg.k){const d=DATA[tg.n];
    if(d.sv&&!tg.svd){tg.svd=1;pop(tg,'SAVE!','#6be3ff');say('What a save from '+tg.n+'!');return}
    if(d.dg&&Math.random()<d.dg){pop(tg,'dodge','#ffffff');if(Date.now()-lastSkill>6000){lastSkill=Date.now();say('Lovely skill from '+tg.n+'!')}return}
    dm*=1-(d.res||0)}
  tg.hp-=dm;tg.fl=.12;if(src){src.dd=(src.dd||0)+dm;if(tg.k)tg.killer=src}
  pop(tg,Math.round(dm),tg.k?'#ffd34d':'#ffffff');
  if(tg.k){beep(150,.06);tg.dive=.45; // the keeper dives at every shot
    if(tg.k==='g'&&tg.hp>0&&tg.hp<tg.max*.25&&!tg.warned){tg.warned=1;say(tg.s==='p'?'Danger! Your goal is under siege!':'The opponent goal is about to fall!',true)}
    if(tg.hp<=0&&!tg.dead){tg.dead=1;beep(90,.4,'sawtooth');shake=1.2;
      if(tg.k==='t'){const who=src?src.n:'Someone',sc2=' '+goalsFor('p')+'-'+goalsFor('e')+'.';pop(tg,'GOAL!','#ffd34d');
        say(tg.s==='e'?choose(['GOAL! '+who+' scores for you!','What a finish from '+who+'!','It is in! '+who+' hits the back of the net!'])+sc2:choose(['They score! '+who+' finds the net.','Goal for the opponent. '+who+' scores.'])+sc2,true)}}}
}
// ---------- shared class leaderboard (only lights up when the db is available) ----------
async function pushShared(r,c){
  if(!DB||!UID)return;
  try{const ref=DB.doc('scores/'+UID),s=await ref.get(),o=s.exists?s.data():{w:0,p:0,c:0};
    await ref.set({n:pname,w:(o.w||0)+(r==='W'?1:0),p:(o.p||0)+1,c:(o.c||0)+c})}catch(e){}
}
(async()=>{try{
  if(typeof claude==='undefined')return;
  const db=await claude.use('db'),user=await claude.use('user');if(!db||!user)return;
  DB=db;UID=await user.id();
  DB.collection('scores').orderBy('w','desc').limit(10).onSnapshot(s=>{shared=s.docs.map(d=>d.data());board()},()=>{});
}catch(e){}})();
const TABS=['play','squad','chests','stad','table'];
function showTab(k){TABS.forEach(t=>{$('p-'+t).hidden=t!==k;$('t-'+t).classList.toggle('on',t===k)})}
TABS.forEach(t=>{$('t-'+t).onclick=()=>showTab(t)});
function loop(now){
  const dt=Math.min(.05,(now-(last||now))/1000);last=now;
  if(run){tick(dt);draw();ui()}
  requestAnimationFrame(loop);
}
buildPool();board();renderChests();renderOdds();tickFree();renderStadia();showTab('play');$('reveal').onclick=()=>{$('reveal').innerHTML=''};
addEventListener('keydown',e=>{if(e.key==='p'||e.key==='P')$('pz').onclick();if(!run||over)return;const i='1234'.indexOf(e.key);if(i>=0)sel=i});
requestAnimationFrame(loop);
