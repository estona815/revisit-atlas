'use strict';
const scene=i=>{
 const sky=i?'#f6d4a0':'#c5dfd5', middle=i?'#d38860':'#649889',deep=i?'#713d32':'#214e49',water=i?'#83b1ac':'#8dbab2';
 const row=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
 const reeds=(x,scale)=>`<g transform="translate(${x} 122) scale(${scale})" fill="${deep}">${row(11,j=>`<path d="M${j*5} 0 q${j%2?5:-3} -21 ${(j*11)%19-10} ${-27-j*17%39} q0 13 ${9-j%5} 66Z"/>`)}${row(4,j=>`<path d="M${j*13} 2l-5 ${-42-j*27%38}" fill="none" stroke="${deep}" stroke-width="1.6"/><rect x="${j*13-8}" y="${-54-j*27%38}" width="5" height="16" rx="2"/>`)}</g>`;
 return `<svg class="scene" viewBox="0 0 552 120" preserveAspectRatio="none" aria-hidden="true">
 <rect width="552" height="120" fill="${sky}"/>
 <circle cx="${i?418:355}" cy="50" r="34" fill="${i?'#fff0bd':'#f9ecbe'}"/>
 <path fill="${middle}" opacity=".48" d="M0 83L90 68L127 73L176 64L192 67L239 45L270 49L315 32L352 54L386 41L414 46L497 20L552 48V95H0Z"/>
 <path fill="${middle}" d="M0 80L93 76L144 79L204 64L235 69L298 56L322 61L383 54L447 71L517 43L552 38V88H0Z"/>
 ${row(44,j=>{const x=210+j*8,h=8+Math.abs(19-j)*.46+(j*17%12);return `<path d="M${x} 80l5 -${h}l5 ${h}Z" fill="${middle}"/>`})}
 <path d="M0 76Q120 86 215 79T430 77L552 75V120H0Z" fill="${water}"/>
 <path d="M0 76Q62 72 114 78T250 82Q211 88 0 85ZM363 80Q415 78 458 63Q508 57 552 52V83Z" fill="${deep}"/>
 ${row(33,j=>`<path d="M${j*113%520} ${85+j*23%34}h${5+j*31%36}" stroke="${j%2?deep:'#f7f5ec'}" stroke-opacity=".52"/>`)}
 ${row(9,j=>`<path d="M${(i?407:344)+j*19%12} ${81+j*4}h${22-j*2}" stroke="#ffecb9" stroke-width="2"/>`)}
 <path d="M0 103Q68 103 138 120H0ZM382 120Q441 99 552 95V120Z" fill="${deep}"/>
 ${i?reeds(11,.33)+reeds(522,.56):reeds(12,.46)+reeds(465,.84)+reeds(510,1.15)}
 <g fill="#172f2e">${[[255,28,1],[303,18,.68],[280,41,.57]].map(([x,y,r])=>`<path transform="translate(${i?x+51:x} ${y}) scale(${r})" d="M-18 -8Q-5 -6 0 0Q4 -7 17 -7Q7 -4 0 5Q-7 -3 -18 -8"/>`).join('')}</g>
 <g transform="translate(${i?450:399} 0)" stroke-linecap="round">
 <path d="M0 76l2 12 6 12m-1-23 -3 12 -2 11" stroke="#183738" stroke-width="2" fill="none"/>
 <path d="M-10 70C-8 78 5 84 24 74L35 74Q15 58 0 67Q11 56 -3 44Q-13 37 -7 34L-3 35Q-1 28 -9 28C-24 28 -20 40 -10 47Q1 54 -8 63Z" fill="#fffbed"/>
 <path d="M-14 31L-36 36L-13 35Z" fill="#b95525"/><circle cx="-10" cy="32" r="1.3" fill="#162e33"/><path d="M-3 70Q8 62 25 74Q9 79 -3 70" fill="#d1dccc"/>
 </g></svg>`
};
const el=id=>document.getElementById(id);
const symbol=state=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+(state==='hit'?'<path fill="currentColor" d="M1 5Q9 4 12 12Q16 5 23 5Q16 10 12 20Q9 11 1 5"/>':state==='missed'?'<path d="M12 3L21 12L12 21L3 12Z" fill="none" stroke="currentColor" stroke-width="2.5"/>':'<circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2"/>')+'</svg>';
el('seen').innerHTML=symbol('hit');el('silent').innerHTML=symbol('empty');el('miss').innerHTML=symbol('missed');
let visit=1, reveal=false, selected='R05', pick=null, locked=false;
el('boards').innerHTML=atlas.names.map((name,i)=>`<section class="card" aria-labelledby="name${i}">
<div class="land">${scene(i)}<h2 id="name${i}"><span class="micro">Marsh 0${i+1}</span>${name}</h2></div>
<div class="inside"><div class="reading"><div><span class="number" id="n${i}"></span><span class="fine">of 12 sites with detections</span></div><b id="add${i}"></b></div>
<div class="grid" id="grid${i}"></div></div></section>`).join('');
function render() {
  const results=atlas.names.map((_,i)=>atlas.inspect(i,visit));
  const last=document.activeElement?.dataset?.site;
  if(visit>1||reveal) locked=true;
  document.querySelectorAll('[data-pick]').forEach(b=>{
    b.disabled=locked;
    b.setAttribute('aria-pressed',String(Number(b.dataset.pick)===pick));
  });
  el('response').textContent=pick===null?'':reveal?[
    'Your pick matches the key. The first visit alone could not prove it.',
    'The first count favoured Open Inlet. The key reverses the ranking.',
    'A defensible call. An undetected site could be occupied or empty.'
  ][pick]:locked?'First impression saved for this round.':'Now repeat the survey.';
  el('boards').setAttribute('data-visits',String(visit));
  document.querySelectorAll('.step').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.v===visit)));
  el('reveal').setAttribute('aria-pressed',String(reveal));
  el('reveal').textContent=reveal?'Hide occupancy':'Reveal occupancy';
  el('next').textContent=visit===4?'Replay from visit 1 ↺':'Visit both again →';
  el('zero').textContent=reveal?'Unoccupied':'No detection'; el('key').hidden=!reveal;
  results.forEach((r,i)=>{
    el('n'+i).textContent=r.count;
    el('add'+i).textContent=reveal?r.occupied+' occupied · '+r.missed+' missed':visit===1?'First visit':'+'+r.added+' new this visit';
    el('grid'+i).innerHTML=r.stations.map(s=>{
      const state=s.found?'hit':reveal&&s.present?'missed':'empty';
      const desc=s.found?'detected':reveal?(s.present?'present but missed':'unoccupied'):'no detection';
      if(s.id===selected){
        el('station').textContent=atlas.names[i]+' / '+s.id;
        el('record').innerHTML=Array.from({length:4},(_,j)=>`<span class="${j>=visit?'yet':s.history[j]==='1'?'one':''}">${s.history[j]||'·'}</span>`).join('');
        el('status').textContent=s.found?'First detected on visit '+(s.history.indexOf('1')+1):reveal?(s.present?'Present in the key, missed so far.':'Absent in the synthetic key.'):'Still unknown. Silence has two explanations.';
      }
      return `<button type="button" data-site="${s.id}" class="site ${state}" aria-label="${atlas.names[i]} ${s.id}, ${desc}, visits ${s.history.split('').join(' ')}" aria-pressed="${s.id===selected}">${symbol(state)}<span>${s.id}</span></button>`;
    }).join('');
  });
  if(last)document.querySelector('[data-site="'+last+'"]')?.focus({preventScroll:true});
  el('lead').textContent=reveal?'Reed Basin has more occupied sites, 9 to 7.':[
    'Open Inlet leads, 6 sites to 3.','The gap narrows to two sites.','Seven sites each. Are they really tied?','Reed Basin takes the lead, 8 to 7.'][visit-1];
  el('lesson').textContent=reveal?'Compare R03 and R05. Both stay silent across all four visits, yet only R05 is occupied. The answer key exists because this survey is synthetic.':[
    'A quiet station may be empty, or you may have missed its bird. Try a second visit without changing the sites.',
    'Two more stations at Reed Basin have a detection. Open Inlet gains one. Each station counts only once.',
    'A tie in detections can hide a difference in occupancy. Survey once more, then reveal the hidden sites.',
    'The ranking flipped without a change in occupancy. Reveal the key to see which silent station still hides a bird.'][visit-1];
  calc();
}
function calc(){
  const p=+el('p').value/100;
  const a=atlas.recovery(p,visit,false), b=atlas.recovery(p,visit,true);
  el('pv').textContent=Math.round(p*100)+'%';
  el('ptitle').textContent='Detected at least once · '+visit+(visit===1?' visit':' visits');
  for(const [bar,label,x] of [['barA','free',a],['barB','linked',b]]){
    el(bar).style.width=(x*100)+'%';el(label).textContent=(x*100).toFixed(1)+'%';
  }
  el('gap').textContent=visit===1?'Both models give the same chance on one visit. Try four visits.':
    'The independent model gives a '+((a-b)*100).toFixed(1)+' percentage point advantage over perfectly linked visits.';
}
document.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{pick=Number(b.dataset.pick);render()});
el('p').addEventListener('input',calc);
document.querySelectorAll('.step').forEach(btn=>btn.onclick=()=>{visit=+btn.dataset.v;render()});
el('boards').onclick=e=>{const t=e.target.closest('[data-site]');if(t){selected=t.dataset.site;render()}};
el('next').onclick=()=>{if(visit===4){visit=1;reveal=false;pick=null;locked=false;selected='R05'}else visit++;render()};
el('reveal').onclick=()=>{reveal=!reveal;render()};
el('reset').onclick=()=>{visit=1;reveal=false;pick=null;locked=false;selected='R05';el('p').value='35';render()};
el('open').onclick=()=>{el('methods').open=true};
el('save').onclick=()=>{
 const url=URL.createObjectURL(new Blob([atlas.csv(visit,reveal)],{type:'text/csv;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='synthetic-visits-'+visit+(reveal?'-with-key':'')+'.csv';
 a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
render();
