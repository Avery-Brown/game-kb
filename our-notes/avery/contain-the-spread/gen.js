// Generates candidate boards and prints the checks from the design card.
const E = require("./engine.js");
function rng(seed){ return ()=>{ seed=(seed*1664525+1013904223)>>>0; return seed/2**32; }; }
function greedy(b){ // wall the cell that most cuts next step's growth; ties -> nearest frontier cell
  let s=E.newState(b);
  while(!E.isSealed(b,s)){
    let best=null,bv=1e9;
    for(let i=0;i<b.size;i++) if(E.canWall(b,s,i)){ const t=E.play(b,s,i); const v=E.glowCount(t)*10+E.frontier(b,t).length; if(v<bv){bv=v;best=t;} }
    s=best;
  } return E.score(b,s);
}
function metrics(text){
  const b=E.parseBoard(text), s0=E.newState(b);
  const par=E.solve(b,s0), stat=E.solve(b,s0,{minDist:2});
  const t=E.newState(b); let line=s0; for(const m of par.line) line=E.play(b,line,m);
  const saves=!E.lanternLost(b,line);
  // first moves: how many keep par, how many are traps (best after it >= fence score)
  let keep=0, traps=0, front=0;
  const f=E.frontier(b,s0);
  for(let i=0;i<b.size;i++) if(E.canWall(b,s0,i)){ const r=E.solve(b,E.play(b,s0,i)).best; if(r===par.best) keep++; if(f.includes(i)){front++; if(r>=par.best+4) traps++;} }
  return {par:par.best, walls:par.line.length, saves, fence:stat.best, greedy:greedy(b), keep, front, traps, line:par.line.map(i=>"r"+(i/b.w|0)+"c"+(i%b.w))};
}
function make(r){
  const g=[...Array(7)].map(()=>Array(7).fill("."));
  const y0=1+Math.floor(r()*2), x0=Math.floor(r()*2), y1=y0+3+Math.floor(r()*2), x1=Math.min(6,x0+4+Math.floor(r()*2));
  if(y1>6) return null;
  for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++) if(y===y0||y===y1||x===x0||x===x1) g[y][x]="#";
  const wallCells=[]; for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++) if(g[y][x]==="#" && !((y===y0||y===y1)&&(x===x0||x===x1))) wallCells.push([y,x]);
  const gaps=2+Math.floor(r()*2); for(let k=0;k<gaps;k++){ const [y,x]=wallCells[Math.floor(r()*wallCells.length)]; g[y][x]="."; }
  const inner=[]; for(let y=y0+1;y<y1;y++) for(let x=x0+1;x<x1;x++) inner.push([y,x]);
  const rocks=Math.floor(r()*3); for(let k=0;k<rocks;k++){ const [y,x]=inner[Math.floor(r()*inner.length)]; g[y][x]="#"; }
  const free=inner.filter(([y,x])=>g[y][x]==="."); if(free.length<5) return null;
  const a=free.splice(Math.floor(r()*free.length),1)[0], c=free[Math.floor(r()*free.length)];
  g[a[0]][a[1]]="G"; g[c[0]][c[1]]="*";
  return g.map(row=>row.join(" ")).join("\n");
}
const want=process.argv[2]||"tue", out=[];
const r=rng(Number(process.argv[3]||7));
for(let n=0;n<4000 && out.length<6;n++){
  const t=make(r); if(!t) continue; const m=metrics(t);
  if(m.par>=40) continue;
  const okFence = m.fence - m.par > 2;                       // enclose.horse guard
  const tue = okFence && m.saves && m.par>=4 && m.par<=7 && m.walls>=3;
  const wed = okFence && m.saves && m.par>=5 && m.par<=9 && m.greedy>m.par && m.traps>=1 && m.keep<=3;
  if((want==="tue"&&tue)||(want==="wed"&&wed)) out.push([t,m]);
}
for(const [t,m] of out){ console.log(t); console.log(JSON.stringify(m)); console.log(); }
console.log("day1", JSON.stringify(metrics(`. . . . . . .
. # # . # # .
. # . . * # .
. # . . . . .
. # G . . # .
. # # # # # .
. . . . . . .`)));
