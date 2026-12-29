import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8');
const html=read('index.html');
const src=html.split('<script id="engine">')[1].split('</script>')[0];
const {run,parse,csv,example}=vm.runInNewContext(src+';({run,parse,csv,example})');
const result=run(example);
test('example matches fixture and expected decisions',()=>{
  assert.equal(example,read('example.csv').trim());
  assert.deepEqual(Array.from(result,r=>r.status),["superseded", "OK", "short window", "unknown delivery", "expired"]);
});
test('domain-specific calculations and edge cases',()=>{
  assert.equal(result[1].usableSeconds,160);
  assert.equal(result[2].usableSeconds,5);
  assert.throws(()=>run(example.replace('60,80','60,59')));
});
test('invalid data fails clearly',()=>{
  assert.throws(()=>run('wrong,header'));
  assert.throws(()=>run(example+'\nmissing'));
  assert.throws(()=>run(example+'\n"broken'));
});
test('tabs and CRLF reproduce results',()=>{
  assert.equal(JSON.stringify(run(example.replaceAll(',','\t').replaceAll('\n','\r\n'))),JSON.stringify(result));
});
test('quoted delimiters and export quoting',()=>{
  const [head,row]=example.split('\n');
  const data=head+'\n"x,y",'+row.split(',').slice(1).join(',');
  assert.equal(Object.values(parse(data)[0])[0],'x,y');
  assert.ok(csv([{a:'=1+1',b:'a"b'}]).includes("'=1+1"));
  assert.ok(csv([{a:'a"b'}]).includes('a""b'));
});
test('page starts with results and clears stale data after an edit',()=>{
  const nodes=new Map();
  function node(){
    return {style:{},append(){},replaceChildren(){},insertRow:node,click(){this.onclick()}};
  }
  const document={createElement:node,getElementById(id){
    if(!nodes.has(id))nodes.set(id,node());
    return nodes.get(id);
  }};
  const ui=html.split('<script>')[1].split('</script>')[0];
  vm.runInNewContext(src+'\n'+ui,{document});
  assert.match(nodes.get('status').textContent,/results/);
  nodes.get('raw').oninput();
  assert.equal(nodes.get('csv').disabled,true);
  nodes.get('run').click();
  assert.equal(nodes.get('json').disabled,false);
});
