const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),ts=require('typescript'),vm=require('node:vm');
const output=ts.transpileModule(fs.readFileSync('src/preview.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;
const context={exports:{}};vm.runInNewContext(output,context);
test('project payload cannot break out of bootstrap script; project scripts run in a sandbox without native bridge',()=>{
 const html=context.exports.previewDocument([{path:'index.html',content:'</script><script>alert(1)</script>',encoding:'utf8'}]);
 assert.equal((html.match(/<\/script>/g)||[]).length,1);
 assert.match(html,/setAttribute\('sandbox','allow-scripts'\)/);
 assert.match(html,/e.source!==frame.contentWindow/);
 const script=html.split('<script>')[1].split('</script>')[0];assert.doesNotThrow(()=>new vm.Script(script));
});
