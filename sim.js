'use strict';
(function (root) {
  const catalog = [{name:'Şişe hattı',rate:24},{name:'Kutu hattı',rate:32},{name:'Fıçı hattı',rate:8}];
  const reasons = {feed:'Boş besleme',out:'Dolu alma'};
  function create() {
    return {minute:0,lines:catalog.map(x=>({...x,run:0,total:0,good:0,reason:null,since:null,lastStop:null})),events:[]};
  }
  function advance(state) {
    state.minute++;
    state.lines.forEach((line,i)=>{
      if (line.reason) return;
      line.run++;
      const qty = Math.max(1,line.rate - (state.minute+i)%3);
      const scrap = (state.minute+i)%13===0 ? 1 : 0;
      line.total+=qty; line.good+=qty-scrap;
    });
  }
  function setStop(state,index,reason) {
    const line=state.lines[index];
    if(!line || (reason!==null&&!Object.hasOwn(reasons,reason)) || line.reason===reason || (line.reason&&reason)) return false;
    const old=line.reason;
    if(old) line.lastStop={reason:old,duration:state.minute-line.since};
    line.reason=reason; line.since=reason ? state.minute : null;
    state.events.unshift({minute:state.minute,message:line.name+' · '+(reason ? reasons[reason]+' durdu' : 'Yeniden çalışıyor ('+line.lastStop.duration+' dk duruş)')});
    if(state.events.length>8) state.events.pop();
    return true;
  }
  function metrics(line,planned) {
    const availability=planned ? line.run/planned : 0;
    const performance=line.run ? line.total/(line.rate*line.run) : 0;
    const quality=line.total ? line.good/line.total : 0;
    return {availability,performance,quality,oee:availability*performance*quality};
  }
  const api={create,advance,setStop,metrics,reasons};
  if(typeof module!=='undefined'&&module.exports) module.exports=api;
  if(root) root.FactorySim=api;
})(typeof window==='undefined'?null:window);

