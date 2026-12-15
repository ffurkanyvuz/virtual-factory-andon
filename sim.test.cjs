const assert=require('node:assert/strict');
const {test}=require('node:test');
const s=require('./sim.js');
test('initial state has three independent lines and finite metrics',()=>{
  const x=s.create(); assert.equal(x.lines.length,3); assert.equal(s.metrics(x.lines[0],0).oee,0);
});
test('feeding stop freezes the affected line and reduces availability',()=>{
  const x=s.create(); s.advance(x); const total=x.lines[0].total;
  assert.ok(s.setStop(x,0,'feed')); assert.equal(s.setStop(x,0,'out'),false);
  s.advance(x); s.advance(x); assert.equal(x.lines[0].total,total); assert.equal(x.lines[1].run,3);
  assert.equal(s.metrics(x.lines[0],3).availability,1/3);
  assert.ok(s.setStop(x,0,null)); assert.equal(x.lines[0].lastStop.duration,2);
  s.advance(x); assert.ok(x.lines[0].total>total); assert.equal(x.events.length,2);
});
test('OEE equals the three factor product and stays within range',()=>{
  const x=s.create(); for(let i=0;i<30;i++)s.advance(x);
  for(const line of x.lines) { const m=s.metrics(line,x.minute); assert.equal(m.oee,m.availability*m.performance*m.quality); assert.ok(m.oee>0&&m.oee<=1); assert.ok(line.good<=line.total); }
});

