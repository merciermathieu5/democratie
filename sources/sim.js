const fs=require('fs'),vm=require('vm');const c={module:{},console,Math,Object};vm.createContext(c);vm.runInContext(['votes.js','moments.js','moteur.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\nthis.X={VOTES,MOMENTS,GM};',c);const E=c.module.exports,{VOTES,MOMENTS}=c.X;
function joue(niv,pol,g){const S=E.nouvelle(g*7919+1,niv),r=()=>E.hasard(S);let crise=0,vg={};const traj=[];
 for(const M of MOMENTS){let R;const bon=pol==='bon'||(pol==='moyen'&&r()<.6);
  if(M.type==='vote'){const V=VOTES[M.id],ks=Object.keys(V.camps);let camp=ks[Math.floor(r()*ks.length)],best;const A=V.camps[camp].args;let d;
   if(bon){let b=-1;for(const k of ks)for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j&&!V.camps[k].args[i].colere&&!V.camps[k].args[j].colere){const t=E.mains(S,M.id,k,[i,j]).tot;if(k===camp&&t>b){b=t;d=[i,j]}}}
   else{const i=Math.floor(r()*4);d=[i,(i+1+Math.floor(r()*3))%4]}
   R=E.finVote(S,M.id,camp,d);vg[M.id]=R.gagne}
  else if(M.type==='choix'){const o=M.options;let k=Math.floor(r()*o.length);if(bon){let b=-99;o.forEach((x,i)=>{const q=x.r(S),v=(q.e.d||0)+(q.e.p||0)+(q.e.t||0)*.5;if(v>b){b=v;k=i}})}R=o[k].r(S)}
  else if(M.type==='tribus')R=E.finTribus(bon?0:r()<.5);else if(M.type==='trier')R=E.finTri(S,bon?6:3,6);else if(M.type==='porte')R=E.finPorte(S,bon?6:3,6);
  else if(M.type==='bataille'){const a=1+Math.floor(r()*4),b=1+Math.floor(r()*4);R=E.finMarathon(bon?[4,2,4]:[a,10-a-b,b],[3,5,3])}
  else if(M.type==='tessons')R=E.finTessons(S,bon?0:Math.floor(r()*3));else if(M.type==='tirage')R=E.finTirage(bon||r()<.5?'sort':'vote',bon||r()<.5?'vote':'sort');
  else if(M.type==='budget'){const al=r()<.5,l=[];let t=S.t+(al?15:0);for(const p of E.melange(S,M.projets))if(p[3]<=t&&r()<.8){l.push(p[0]);t-=p[3]}R=E.finBudget(S,l,al)}
  else R=E.finTribunal(S,bon?[0,1]:[0,1,2,3,4].sort(()=>r()-.5).slice(0,3));
  E.applique(S,R);if(S.p<=0&&!crise)crise=M.id;traj.push([S.d,S.p,S.t]);}
 return{S,crise,vg,traj}}
for(const niv of[0,1,2])for(const pol of['hasard','moyen','bon']){const n=2000;let d=0,p=0,t=0,cr=0,w={},ti={};const T=MOMENTS.map(()=>[0,0,0]);for(let g=0;g<n;g++){const x=joue(niv,pol,g);d+=x.S.d;p+=x.S.p;t+=x.S.t;cr+=!!x.crise;for(const k in x.vg)w[k]=(w[k]||0)+x.vg[k];const q=E.portrait(x.S)[0];ti[q]=(ti[q]||0)+1;x.traj.forEach((a,i)=>a.forEach((v,j)=>T[i][j]+=v/n))}
 console.log(niv,pol,'d',(d/n).toFixed(0),'p',(p/n).toFixed(0),'t',(t/n).toFixed(0),'crise',(cr/n*100).toFixed(1)+'%',Object.entries(w).map(([k,v])=>k+':'+(v/n*100).toFixed(0)).join(' '),JSON.stringify(ti));if(niv===1)console.log('   ',T.map(a=>a.map(v=>v.toFixed(0)).join('/')).join(' '))}
// nombre de paires gagnantes par vote, état neutre
const S=E.nouvelle(1,1);for(const id in VOTES)for(const k in VOTES[id].camps){let l=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j){const m=E.mains(S,id,k,[i,j]);if(m.tot>=m.seuil)l.push(`${i}${j}:${m.tot}`)}console.log(id,k,E.mains(S,id,k,[]).tot,l.join(' '))}
