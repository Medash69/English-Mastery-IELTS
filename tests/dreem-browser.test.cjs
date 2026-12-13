const test = require('node:test');
const assert = require('node:assert/strict');
const {spawn} = require('node:child_process');
const {once} = require('node:events');
const {mkdtemp,rm} = require('node:fs/promises');
const {tmpdir} = require('node:os');
const {join} = require('node:path');
const {chromium} = require(process.env.ENGLISH_PLAYWRIGHT || 'playwright');

test('Dreem papers, map exercises, placement, language and saved reports', {timeout:100000}, async()=>{
  const dir=await mkdtemp(join(tmpdir(),'dreem-browser-'));
  const origin='http://127.0.0.1:18768';
  const server=spawn('python',['-B','backend/server.py','--port','18768','--db',join(dir,'test.sqlite3')]);
  let browser;
  try{
    await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('Test server failed to start');})]);
    browser=await chromium.launch({headless:true,executablePath:process.env.ENGLISH_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe'});
    const page=await browser.newPage();
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    const go=async route=>{await page.goto(origin+'/#'+route);};
    await go('grammar');
    await page.locator('#module-grid .module-card').first().waitFor();
    assert.equal(await page.locator('#module-grid .module-card').count(),17);
    await go('conjugation');
    await page.locator('#verb-entry').fill('to swim');
    await page.locator('#conj-tense').selectOption('present-continuous');
    await page.getByText('She is swimming.',{exact:true}).waitFor();
    await page.locator('#conj-verb').selectOption('write');
    await page.getByText('She is writing.',{exact:true}).waitFor();
    await go('exercise/map-descriptions/0');
    await page.locator('.map-pair').waitFor();
    assert.equal(await page.locator('#series-form fieldset').count(),10);
    await go('mock');
    await page.locator('a[href="#paper/bd2/listening"]').click();
    await page.locator('[data-paper-start]').click();
    await page.locator('#paper-form').waitFor();
    assert.equal(await page.locator('audio').count(),4);
    const {papers}=await import('../frontend/content/dreem.js');
    const answers=papers.bd2.listening.map(v=>v[0]);
    answers[14]='wrong';
    await page.locator('#paper-form').evaluate((form,answers)=>{
      answers.forEach((v,i)=>{form.elements['q'+(i+1)].value=v;});
      form.dispatchEvent(new Event('submit',{cancelable:true}));
    },answers);
    await page.getByRole('heading',{name:'9,8 / 10',exact:true}).waitFor();
    await page.getByRole('heading',{name:/Repérage sur un plan/}).waitFor();
    await go('paper/bd1/writing');
    await page.locator('[data-paper-start]').click();
    await page.locator('[name=t1]').fill('The maps show two stages in the development of the town.');
    await page.locator('[name=t2]').fill('Investment in local libraries can expand access to education.');
    await go('mock');
    await go('paper/bd1/writing');
    await page.getByRole('link',{name:'Reprendre',exact:true}).click();
    assert.match(await page.locator('[name=t1]').inputValue(),/two stages/);
    await page.getByRole('button',{name:'Remettre ma copie'}).click();
    for (const field of await page.locator('#production-rating select').all())await field.selectOption('1');
    await page.locator('#production-rating button').click();
    await page.getByRole('heading',{name:'Autoévaluation · 5 / 10'}).waitFor();
    await go('paper/bd4/writing');
    await page.locator('[data-paper-start]').click();
    await page.getByRole('table',{name:'Attendance as a percentage of residents'}).waitFor();
    await go('paper/bd1/speaking');
    await page.locator('[data-paper-start]').click();
    await page.locator('[name=t3]').fill('A school can teach students to compare sources of advice.');
    assert.equal(await page.locator('[data-rec]').count(),3);
    await page.getByRole('button',{name:'Remettre ma copie'}).click();
    for(const field of await page.locator('#production-rating select').all())await field.selectOption('2');
    await page.locator('#production-rating button').click();
    await page.getByRole('heading',{name:'Autoévaluation · 10 / 10'}).waitFor();
    await go('diagnostic');
    await page.getByRole('link',{name:'Diagnostic IELTS Academic'}).click();
    await page.getByRole('link',{name:'Commencer le diagnostic IELTS'}).click();
    for(let i=0;i<6;i++){
      await page.waitForURL(origin+'/#ielts-diagnostic/'+i);
      await page.locator('#placement').evaluate(form=>{
        for(const field of form.elements){
          if(field.type==='radio'){if(!form.elements[field.name].value)field.checked=true;}
          else if(field.tagName==='SELECT')field.value='1';
          else if(field.tagName==='TEXTAREA' || field.type==='text')field.value='test response';
        }
        form.requestSubmit();
      });
    }
    await page.getByRole('heading',{name:'Ton diagnostic IELTS'}).waitFor();
    const result=page.url();
    await page.waitForFunction(async()=>(await (await fetch('/api/progress')).json()).events.some(e=>e.kind==='ielts-diagnostic'));
    await go('tests');
    await page.locator('#history-filter select[name=kind]').selectOption('ielts-diagnostic');
    await page.locator('#history-log summary').click();
    await page.locator('#history-log').getByRole('link',{name:'Diagnostic IELTS Academic'}).click();
    assert.equal(page.url(),result);
    await page.locator('#language-toggle').click();
    await page.getByRole('heading',{name:'Your IELTS diagnostic'}).waitFor();
    await go('lesson/map-descriptions');
    await page.getByRole('heading',{name:'Describing two maps in IELTS Writing Task 1'}).waitFor();
    const assets=await (await page.request.get(origin+'/api/materials')).json();
    assert.equal(assets.ids.filter(id=>/^bd[1-4]-audio/.test(id)).length,10);
    for(const id of assets.ids.filter(id=>id.startsWith('bd'))){
      const r=await page.request.get(origin+'/api/materials/'+id,{headers:{Range:'bytes=0-3'}});
      assert.equal(r.status(),206,id);
      assert.equal((await r.body()).length,4,id);
    }
    assert.deepEqual(errors,[]);
  }finally{
    try{await browser?.close();}finally{
      if(server.exitCode===null && server.signalCode===null){const ended=once(server,'exit');server.kill();await ended;}
      await rm(dir,{recursive:true,force:true});
    }
  }
});
