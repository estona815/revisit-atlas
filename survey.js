/* Two authored worlds and fixed survey histories. No stochastic sampling. */
'use strict';
const atlas = (() => {
  const names = ['Reed Basin', 'Open Inlet'];
  // Per station: first character is the occupancy key, next four are visit outcomes.
  const records = [
    ['11000','10010','00000','10100','10000','11001',
     '10001','00000','10011','10101','11010','00000'],
    ['11101','00000','11111','10111','11011','00000',
     '00000','11110','00000','11011','00000','11111']
  ];
  function inspect(w,v) {
    if (![0,1].includes(w) || !Number.isInteger(v) || v < 1 || v > 4) throw new RangeError('Invalid survey');
    const stations = records[w].map((r,i) => {
      const history = r.slice(1,v+1);
      return { id:(w?'O':'R')+String(i+1).padStart(2,'0'), present:r[0]==='1', history,
        found:history.includes('1'), first:history.indexOf('1')===v-1 };
    });
    const count = stations.filter(s=>s.found).length;
    const occupied = stations.filter(s=>s.present).length;
    return {stations,count,occupied,missed:occupied-count,added:stations.filter(s=>s.first).length};
  }
  function recovery(p,k,linked) {
    if (!Number.isFinite(p)||p<0||p>1||!Number.isInteger(k)||k<1) throw new RangeError('Invalid model input');
    return linked ? p : 1-(1-p)**k;
  }
  function csv(v,reveal) {
    const header=['marsh','station',...Array.from({length:v},(_,i)=>'visit_'+(i+1)),'ever_detected'];
    if(reveal) header.push('synthetic_occupied');
    return [header,...names.flatMap((name,w)=>inspect(w,v).stations.map(s=>
      [name,s.id,...s.history,+s.found,...(reveal?[+s.present]:[])]))].map(row=>row.join(',')).join('\r\n')+'\r\n';
  }
  return {names, inspect, recovery, csv};
})();
if(typeof module!=='undefined') module.exports=atlas;
