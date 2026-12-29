// Plays the game with simple simulated players to check difficulty.
// Usage: node test/balance.js [map index]   (needs Playwright with Chromium)
const {chromium}=require('playwright'),path=require('path');
(async()=>{
 const browser=await chromium.launch(),page=await browser.newPage();
 page.on('pageerror',e=>{console.log('PAGE ERROR',e.message);process.exitCode=1});
 await page.goto('file://'+path.join(__dirname,'..','index.html'));await page.waitForTimeout(400);
 const only=process.argv[2];
 for(const map of only===undefined?[0,1,2]:[+only]){
  const out=await page.evaluate(map=>{const P=picnic,out=[];
   const cover=(x,y,r)=>{let n=0;P.LENS.forEach((L,p)=>{for(let d=1;d<L;d+=.25){const[a,b]=P.at(d,0,p);if(Math.hypot(a-x,b-y)<=r)n++}});return n};
   const spot=k=>{let best,s=-1;for(let x=0;x<16;x++)for(let y=0;y<10;y++)if(P.free(x,y)){const c=cover(x,y,P.TOWERS[k].range);if(c>s){s=c;best=[x,y]}}return best};
   // o: buying order. up: also upgrades. pw: uses the powers.
   const bots={careless:{o:['pick','pick','honey','cork','pepper'],up:0},onlyPicks:{o:['pick'],up:1},onlyCork:{o:['cork'],up:1},onlyLens:{o:['lens'],up:1},onlyChili:{o:['chili'],up:1},onlyPepper:{o:['pepper'],up:1},
    mixed:{o:['pick','pick','pepper','honey','cork','chili','lens','cork','pepper'],up:1},mixedPowers:{o:['pick','pick','pepper','honey','cork','chili','lens','cork','pepper'],up:1,pw:1}};
   for(const diff of Object.keys(P.DIFFS))for(const[n,b]of Object.entries(bots)){
    P.reset(map,diff);let i=0;const lives=[];
    while(!P.G.over){
     for(let g=0;g<80;g++){const G=P.G;let c=1e9,ut,uf;
      if(b.up&&G.towers.length>=3)for(const t of G.towers)for(const f of['dl','rl'])if(t[f]<4&&t.k!=='honey'){const q=P.upCost(t,t[f]);if(q<c){c=q;ut=t;uf=f}}
      const k=b.o[i%b.o.length],T=P.TOWERS[k];
      if(ut&&c<=T.cost*.8){if(!P.upgrade(ut,uf))break}else{if(G.gold<T.cost)break;const at=spot(k);if(!at)break;P.place(k,...at);i++}}
     P.startWave();let s=0;
     while(P.G.active&&s++<60*400){P.step(1/60);
      if(b.pw&&s%30===0&&P.G.bugs.length){const far=P.G.bugs.reduce((m,x)=>x.d/P.LENS[x.p]>m.d/P.LENS[m.p]?x:m);if(far.d/P.LENS[far.p]>.6){const[x,y]=P.at(far.d,0,far.p);P.swat(Math.round(x),Math.round(y));P.freeze()}}}
     lives.push(P.G.lives)}
    out.push(`${P.MAPS[map].id} ${diff} ${n}: ${P.G.over} on wave ${P.G.wave} [${lives}]`)}
   return out},map);
  console.log(out.join('\n'))}
 await browser.close()})();
