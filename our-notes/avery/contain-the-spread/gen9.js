// Harder boards: 9x9, one or two rooms, interior rock. Same rules as boards 1-3.
const E = require("./engine.js");
function rng(seed){ return ()=>{ seed=(seed*1664525+1013904223)>>>0; return seed/2**32; }; }
function greedy(b){ let s=E.newState(b); while(!E.isSealed(b,s)){ let best=null,bv=1e9; for(let i=0;i<b.size;i++) if(E.canWall(b,s,i)){ const t=E.play(b,s,i); const v=E.glowCount(t)*10+E.frontier(b,t).length; if(v<bv){bv=v;best=t;} } s=best; } return E.score(b,s); }
function metrics(text){
  const b=E.parseBoard(text), s0=E.newState(b);
  const t0=Date.now(); const par=E.solve(b,s0); const ms=Date.now()-t0; const stat=E.solve(b,s0,{minDist:2});
  let line=s0; for(const m of par.line) line=E.play(b,line,m);
  let keep=0, traps=0; const f=E.frontier(b,s0);
  for(let i=0;i<b.size;i++) if(E.canWall(b,s0,i)){ const r=E.solve(b,E.play(b,s0,i)).best; if(r===par.best) keep++; if(f.includes(i)&&r>=par.best+4) traps++; }
  return {par:par.best, walls:par.line.length, saves:!E.lanternLost(b,line), fence:stat.best, greedy:greedy(b), keep, front:f.length, traps, ms};
}
const N=9;
function make(r){
  const g=[...Array(N)].map(()=>Array(N).fill("."));
  const y0=1+Math.floor(r()*2), x0=1+Math.floor(r()*2), y1=Math.min(N-2,y0+5+Math.floor(r()*2)), x1=Math.min(N-2,x0+5+Math.floor(r()*2));
  for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++) if(y===y0||y===y1||x===x0||x===x1) g[y][x]="#";
  // a partial inner wall splitting the room
  if(r()<0.8){ const vx=x0+2+Math.floor(r()*(x1-x0-3)); for(let y=y0+1;y<y1;y++) if(r()<0.75) g[y][vx]="#"; }
  const edge=[]; for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++) if(g[y][x]==="#"&&(y===y0||y===y1||x===x0||x===x1)&&!((y===y0||y===y1)&&(x===x0||x===x1))) edge.push([y,x]);
  const gaps=3+Math.floor(r()*2); for(let k=0;k<gaps;k++){ const [y,x]=edge[Math.floor(r()*edge.length)]; g[y][x]="."; }
  const inner=[]; for(let y=y0+1;y<y1;y++) for(let x=x0+1;x<x1;x++) if(g[y][x]===".") inner.push([y,x]);
  for(let k=0,n=Math.floor(r()*4);k<n;k++){ const [y,x]=inner[Math.floor(r()*inner.length)]; g[y][x]="#"; }
  const free=inner.filter(([y,x])=>g[y][x]==="."); if(free.length<12) return null;
  const a=free.splice(Math.floor(r()*free.length),1)[0], c=free[Math.floor(r()*free.length)];
  g[a[0]][a[1]]="G"; g[c[0]][c[1]]="*";
  return g.map(row=>row.join(" ")).join("\n");
}
const r=rng(Number(process.argv[2]||1)); let found=0;
for(let n=0;n<600&&found<4;n++){
  const t=make(r); if(!t) continue;
  const b=E.parseBoard(t); const q=Date.now(); const p=E.solve(b,E.newState(b)); if(Date.now()-q>4000||p.best>=30) continue;
  const m=metrics(t);
  if(m.saves && m.par>=9 && m.par<=16 && m.fence-m.par>=5 && m.greedy-m.par>=4 && m.keep<=2 && m.traps>=2 && m.ms<3000){ found++; console.log(t); console.log(JSON.stringify(m)); console.log(); }
}
