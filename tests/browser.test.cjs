const assert = require('node:assert/strict');
const {spawn} = require('node:child_process');
const {mkdtemp, rm, rmdir} = require('node:fs/promises');
const {tmpdir} = require('node:os');
const {join} = require('node:path');
const {once} = require('node:events');
const test = require('node:test');

const {chromium} = require(process.env.ENGLISH_PLAYWRIGHT || 'playwright');
const chrome = process.env.ENGLISH_CHROME || (process.platform === 'win32' ?
  'C:/Program Files/Google/Chrome/Application/chrome.exe' : undefined);
const address = 'http://127.0.0.1:18765';
const origin = new URL(address).origin;

test('Learning, 100-question diagnosis, bilingual UI, private profiles, SQLite restart and offline mobile', {timeout: 110000}, async () => {
  const temp = await mkdtemp(join(tmpdir(),'english-browser-'));
  const start = () => spawn(process.env.ENGLISH_PYTHON || 'python',
    ['-B','backend/server.py','--port','18765','--db',join(temp,'progress.sqlite3')], {stdio:['ignore','pipe','pipe']});
  let server = start();
  const ready = process => Promise.race([once(process.stdout,'data'),once(process,'exit').then(([code])=>{throw Error('Server exited: '+code);})]);
  const stop = async () => {
    if (server.exitCode!==null || server.signalCode!==null) return;
    server.kill();
    await once(server,'exit');
  };
  let browser;
  try {
    await ready(server);
    browser = await chromium.launch({headless:true,executablePath:chrome,args:['--disable-dev-shm-usage']});
    const desktop = await browser.newContext({viewport:{width:1440,height:950},acceptDownloads:true});
    const page = await desktop.newPage();
    const errors = [];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(address);
    await page.getByRole('heading',{name:/Ton anglais/}).waitFor();
    if (process.env.ENGLISH_QA_PATH) await page.screenshot({path:join(process.env.ENGLISH_QA_PATH,'desktop.png')});
    await page.getByRole('link',{name:'Explorer les cours'}).click();
    await page.locator('#catalog-query').fill('présent');
    await page.locator('#module-grid a[href="#module/present"]').first().click();
    await page.locator('a[href="#lesson/present-simple"]').first().click();
    await page.getByRole('heading',{name:'Les règles importantes à retenir'}).waitFor();
    assert.equal(await page.locator('.example').count(),5);
    await page.getByRole('link',{name:/Identifier/}).click();
    const {foundations} = await import('../frontend/content/foundations.js');
    const {withFullSeries} = await import('../frontend/content/extra-exercises.js');
    const exercises = withFullSeries(foundations.find(item=>item.id==='present-simple')).exercises[0];
    assert.equal(await page.locator('#series-form fieldset').count(),10);
    const fill = async fail=>{
      for (const [index,item] of exercises.entries()) {
        const value = index<2 && fail ? item[3].find(choice=>choice!==item[1]) : item[1];
        const question = page.locator('[data-question="'+index+'"]');
        const radio = question.getByRole('radio',{name:value,exact:true});
        await radio.check();
      }
      await page.getByRole('button',{name:'Corriger les réponses restantes'}).click();
    };
    await fill(true);
    await page.locator('#exercise-result').getByText('8 / 10',{exact:true}).waitFor();
    assert.equal(await page.locator('.feedback[data-ok=false]').count(),2);
    await page.getByRole('button',{name:'Refaire la série'}).click();
    await fill(false);
    await page.locator('#exercise-result').getByText('10 / 10',{exact:true}).waitFor();
    await page.waitForFunction(async()=>{
      const response = await fetch('/api/progress');
      return (await response.json()).events.filter(event=>event.kind==='attempt').length>=2;
    });
    await page.reload();
    await page.getByText(/Dernière note 10 \/ 10/).waitFor();
    const independent = await browser.newPage();
    await independent.goto(address+'/#history');
    await independent.getByRole('heading',{name:'Historique',exact:true}).waitFor();
    await independent.locator('#history-filter select[name=kind]').selectOption('attempt');
    assert.equal(await independent.locator('#history-log details').count(),2);
    await independent.close();
    await page.goto(address+'/#conjugation');
    await page.locator('#conj-verb').selectOption('swim');
    await page.locator('#conj-tense').selectOption('present-continuous');
    await page.getByText('She is swimming.',{exact:true}).waitFor();
    await page.goto(address+'/#word/refund');
    await page.locator('[data-track]').click();
    await page.goto(address+'/#flash');
    await page.getByRole('button',{name:'Retourner la carte'}).click();
    await page.getByRole('button',{name:'Bien compris'}).click();
    await page.getByText('Révision planifiée.').waitFor();
    await page.goto(address+'/#diagnostic');
    await page.getByText('100 questions',{exact:true}).waitFor();
    await page.getByRole('link',{name:'Commencer le diagnostic'}).click();
    assert.equal(await page.locator('#diagnostic-form fieldset').count(),12);
    for (let section=0;section<10;section++) {
      await page.waitForURL(address+'/#diagnostic/'+section);
      await page.getByText('Diagnostic · Section '+(section+1)+' / 10',{exact:true}).waitFor();
      const fields = await page.locator('#diagnostic-form fieldset').all();
      for (const field of fields) {
        const radio = field.getByRole('radio').first();
        if (await radio.count()) await radio.check();
        else await field.getByRole('textbox').fill('student card');
      }
      await page.locator('#diagnostic-form button[type=submit]').click();
    }
    await page.getByRole('heading',{name:'Tes résultats'}).waitFor();
    await page.getByText(/bonnes réponses sur 100/).waitFor();
    await page.goto(address+'/#ielts/writing/0');
    await page.locator('textarea').fill('Courses increased from 2021 to 2024.');
    await page.getByRole('button',{name:'Enregistrer et autoévaluer'}).click();
    await page.getByText(/objectif de 150 mots à atteindre/).waitFor();
    await page.goto(address+'/#mock/reading');
    await page.getByRole('button',{name:'Démarrer l’épreuve'}).click();
    await page.locator('#mock-form').waitFor();
    assert.equal(await page.locator('#mock-form fieldset').count(),40);
    assert.equal(await page.locator('.feedback').count(),0);
    await page.getByRole('button',{name:'Soumettre l’épreuve'}).click();
    await page.getByText('0 / 40 bonnes réponses',{exact:true}).waitFor();
    await page.goto(address+'/#mock');
    for (const [mode,score] of [['listening','6.5'],['reading','6.5'],['writing','5'],['speaking','7']]) {
      await page.locator('#band-form [name='+mode+']').fill(score);
    }
    await page.getByRole('button',{name:'Calculer',exact:true}).click();
    assert.equal(await page.locator('#band-result').textContent(),'6,5 / 9');
    await page.goto(address+'/#settings');
    await page.locator('[name=theme]').selectOption('dark');
    await page.locator('#settings-form button').click();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
    const download = page.waitForEvent('download');
    await page.getByRole('button',{name:'Télécharger le JSON'}).click();
    assert.equal((await download).suggestedFilename(),'english-mastery-progression.json');
    assert.deepEqual(errors,[]);
    const mobile = await browser.newContext({viewport:{width:390,height:844},isMobile:true,deviceScaleFactor:1,hasTouch:true});
    const phone = await mobile.newPage();
    await phone.goto(address);
    await phone.getByRole('heading',{name:/Ton anglais/}).waitFor();
    assert.ok(await phone.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    if (process.env.ENGLISH_QA_PATH) await phone.screenshot({path:join(process.env.ENGLISH_QA_PATH,'mobile.png')});
    await phone.locator('#menu-toggle').click();
    await phone.locator('#sidebar').getByRole('link',{name:'Grammaire',exact:true}).click();
    await phone.getByRole('heading',{name:'Grammaire',exact:true}).waitFor();
    await phone.evaluate(()=>navigator.serviceWorker.ready);
    await phone.waitForFunction(()=>navigator.serviceWorker.controller !== null);
    await mobile.setOffline(true);
    await phone.reload();
    await phone.getByRole('heading',{name:'Grammaire',exact:true}).waitFor();
    assert.equal(new URL(phone.url()).origin,origin);
    await mobile.close();
    await page.goto(address+'/#module/c1');
    await page.getByRole('heading',{name:'Parcours avancé C1'}).waitFor();
    assert.equal(await page.locator('main .list-row a[href^="#lesson/c1-"]').count(),12);
    await page.goto(address+'/#lesson/present-simple');
    await page.getByRole('button',{name:'Switch to English'}).click();
    assert.equal(await page.locator('html').getAttribute('lang'),'en');
    assert.equal(await page.locator('.example .text').count(),0);
    await page.locator('#sidebar').getByRole('link',{name:'Test history',exact:true}).waitFor();
    const {foundations:original} = await import('../frontend/content/foundations.js');
    const present = original.find(item=>item.id==='present-simple');
    assert.equal(await page.getByText(present.explanation,{exact:true}).count(),0);
    await page.getByRole('button',{name:'Switch to French'}).click();
    await page.getByText(present.explanation,{exact:true}).waitFor();
    await page.goto(address+'/#resources');
    await page.getByRole('heading',{name:'Ressources IELTS et C1'}).waitFor();
    const ids = await page.evaluate(async()=> (await (await fetch('/api/materials')).json()).ids);
    assert.ok(ids.includes('listening-15-paper'));
    const audioRange = await page.evaluate(async()=> {
      const response = await fetch('/api/materials/listening-15-1',{headers:{Range:'bytes=0-7'}});
      return [response.status,(await response.arrayBuffer()).byteLength];
    });
    assert.deepEqual(audioRange,[206,8]);
    await page.goto(address+'/#profile');
    await page.locator('[name=name]').fill('Profile A');
    await page.locator('[name=password]').fill('local-test-password');
    assert.ok(await page.locator('[name=claimLegacy]').isChecked());
    await page.getByRole('button',{name:'Créer mon profil'}).click();
    await page.getByRole('heading',{name:/Ton anglais/}).waitFor();
    await page.goto(address+'/#tests');
    await page.locator('#history-filter select[name=kind]').selectOption('diagnostic');
    assert.equal(await page.locator('#history-log details').count(),1);
    await page.locator('#history-log summary').click();
    assert.match(await page.getByRole('link',{name:'Voir ce diagnostic'}).getAttribute('href'),/^#diagnostic\/result\/[a-f0-9-]+$/);
    const other = await browser.newContext();
    const second = await other.newPage();
    await second.goto(address+'/#tests');
    await second.getByRole('heading',{name:'Se connecter'}).waitFor();
    assert.equal(await second.evaluate(async()=> (await fetch('/api/progress')).status),401);
    await second.getByRole('link',{name:'Nouveau profil'}).click();
    await second.locator('[name=name]').fill('Profile B');
    await second.locator('[name=password]').fill('other-test-password');
    await second.getByRole('button',{name:'Créer mon profil'}).click();
    await second.getByRole('heading',{name:/Ton anglais/}).waitFor();
    await second.goto(address+'/#tests');
    await second.getByText('Aucune activité pour ces filtres.').waitFor();
    await stop();
    server = start();
    await ready(server);
    const fresh = await browser.newPage();
    await fresh.goto(address+'/#profile/login');
    await fresh.locator('[name=name]').fill('Profile A');
    await fresh.locator('[name=password]').fill('local-test-password');
    await fresh.getByRole('button',{name:'Se connecter'}).click();
    await fresh.getByRole('heading',{name:/Ton anglais/}).waitFor();
    await fresh.goto(address+'/#tests');
    await fresh.locator('#history-filter select[name=kind]').selectOption('attempt');
    assert.equal(await fresh.locator('#history-log details').count(),2);
    assert.deepEqual(errors,[]);
  } finally {
    await browser?.close();
    await stop();
    await Promise.all(['progress.sqlite3','progress.sqlite3-shm','progress.sqlite3-wal'].map(file=>rm(join(temp,file),{force:true})));
    await rmdir(temp);
  }
});
