'use strict';
const assert = require('node:assert/strict');
const a = require('./survey.js');
const expected=[[3,5,7,8],[6,7,7,7]];
for(let w=0;w<2;w++) {
  let previous=0;
  for(let k=1;k<=4;k++) {
    const {stations,count,occupied,missed,added}=a.inspect(w,k);
    assert.equal(stations.length,12);
    assert.equal(new Set(stations.map(s=>s.id)).size,12);
    assert.equal(count,expected[w][k-1]);
    assert.equal(occupied,[9,7][w]);
    assert.equal(missed,occupied-count);
    assert.equal(count-previous,added);
    for(const s of stations) {
      assert.match(s.history,/^[01]+$/);
      assert.equal(s.history.length,k);
      assert(!s.found || s.present);
      if(k>1) assert.equal(s.history.slice(0,-1),a.inspect(w,k-1).stations.find(t=>t.id===s.id).history);
    }
    previous=count;
  }
}
for(let v=1;v<=4;v++) for(const reveal of [true,false]) {
  const rows=a.csv(v,reveal).trim().split('\r\n').map(s=>s.split(','));
  assert.equal(rows.length,25);
  assert.equal(rows[0].includes('synthetic_occupied'),reveal);
  assert(rows.every(r=>r.length===3+v+Number(reveal)));
  for(let w=0;w<2;w++){
    const stations=rows.slice(1+w*12,13+w*12);
    assert.equal(stations.filter(r=>r.slice(2,2+v).includes('1')).length,expected[w][v-1]);
    assert.equal(stations.reduce((n,r)=>n+Number(r[2+v]),0),expected[w][v-1]);
    if(reveal) assert.equal(stations.filter(r=>r.at(-1)==='1').length,[9,7][w]);
  }
}
// Exhaust every possible detection history under each model, rather than reusing its formula.
for(let i=0;i<=100;i++) for(let k=1;k<=4;k++) for(const linked of [true,false]){
  const p=i/100;
  let ever=0;
  for(let mask=1;mask<2**k;mask++) {
    let mass=1;
    for(let j=0;j<k;j++) mass*=mask&(1<<j)?p:1-p;
    ever+=linked ? (mask===2**k-1?p:0) : mass;
  }
  assert(Math.abs(ever-a.recovery(p,k,linked))<1e-12);
}
assert.equal(a.inspect(0,4).stations[4].history,'0000');
assert(a.inspect(0,4).stations[4].present);
assert(!a.inspect(0,4).stations[2].present);
for(const k of [0,2.5,5]) assert.throws(()=>a.inspect(0,k));
for(const p of [-1,NaN,1.1]) assert.throws(()=>a.recovery(p,2,false));
console.log('24 stations · 8 survey snapshots · 8 CSV variants · 808 probability comparisons passed');
