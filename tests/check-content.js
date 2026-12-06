// Automated content check: node tests/check-content.js
// Verifies kk/ru/en have identical structure, no empty strings, and reports leftover [placeholders].
const fs=require('fs'),vm=require('vm');
const ctx={};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(__dirname+'/../content.js','utf8')+';this.C=CONTENT;',ctx);
const C=ctx.C,L=['kk','ru','en'];let errors=0,placeholders=0;
const keys=(o,p='')=>Array.isArray(o)?[p+'[len='+o.length+']',...o.flatMap((v,i)=>keys(v,p+'['+i+']'))]
 :(o&&typeof o==='object')?Object.keys(o).flatMap(k=>keys(o[k],p+'.'+k)):[p];
const ref=keys(C.ru);
for(const l of L){
  const k=keys(C[l]);
  if(JSON.stringify(k)!==JSON.stringify(ref)){console.log('FAIL structure differs:',l);errors++}
  const walk=(o,p)=>{if(typeof o==='string'){
    if(p.endsWith('.link'))return;
    if(!o.trim()){console.log('FAIL empty',l,p);errors++}
    if(/\[[^\]]+\]/.test(o))placeholders++;}
   else if(o&&typeof o==='object')Object.entries(o).forEach(([k,v])=>walk(v,p+'.'+k))};
  walk(C[l],l);
}
console.log(errors?`FAILED: ${errors} problem(s)`:'PASS: kk/ru/en structures match, no empty strings');
console.log(placeholders?`WARNING: ${placeholders} text(s) still contain [placeholders] — replace before launch`:'PASS: no placeholders left');
process.exit(errors?1:0);
