import test from 'node:test';
import assert from 'node:assert/strict';

test('frontend keeps a migrated history and does not upload it into another profile', async () => {
  const old = {id:'former-assessment',at:'2026-12-01T10:00:00.000Z',kind:'diagnostic',
    data:{key:'diagnostic',correct:60,total:80}};
  const cache = new Map([['english-mastery.v1',JSON.stringify([old])]]);
  globalThis.localStorage = {
    getItem:key=>cache.get(key) ?? null,
    setItem:(key,value)=>cache.set(key,value),
    removeItem:key=>cache.delete(key),
  };
  globalThis.window = new EventTarget();
  globalThis.document = new EventTarget();

  const names = new Map();
  const records = new Map([['legacy',new Map()]]);
  let profile = null;
  let lastHeader;
  function identity() {
    return {profile,hasProfiles:names.size > 0,legacyAvailable:!names.size && records.get('legacy').size>0};
  }
  const response = (body,status=200)=>new Response(JSON.stringify(body),{status});
  globalThis.fetch = async (url,options={})=>{
    const payload = options.body ? JSON.parse(options.body) : {};
    switch (url) {
      case '/api/session':
        return response(identity());
      case '/api/register': {
        profile = {id:names.size+1,name:payload.name};
        const migrated = payload.claimLegacy ? records.get('legacy') : new Map();
        names.set(profile.name,profile);
        records.set(String(profile.id),migrated);
        return response(identity());
      }
      case '/api/login':
        profile = names.get(payload.name);
        return response(identity());
      case '/api/logout':
        profile = null;
        return response(identity());
      case '/api/progress': {
        const owner = String(profile?.id ?? 'legacy');
        lastHeader = options.headers?.['X-English-Profile'];
        assert.equal(lastHeader,owner);
        const scope = records.get(owner);
        for (const event of payload.events || []) scope.set(event.id,event);
        return response({version:1,events:[...scope.values()]});
      }
      default:
        throw Error('Unexpected API call '+url);
    }
  };
  const state = await import('../frontend/state.js');
  await state.refreshSession();
  await state.sync();
  assert.equal(lastHeader,'legacy');
  assert.ok(records.get('legacy').has(old.id));

  await state.authenticate('register',{name:'Profile A',password:'test-password',claimLegacy:true});
  assert.equal(lastHeader,'1');
  assert.deepEqual(state.list('diagnostic'),[old]);
  const {diagnosticGroups,diagnosticPage} = await import('../frontend/practice.js');
  assert.equal(diagnosticGroups(1).flatMap(group=>group.items).length,80);
  assert.equal(diagnosticGroups().flatMap(group=>group.items).length,100);
  assert.match(diagnosticPage('result',old.id),/60 bonnes réponses sur 80/);
  assert.match(diagnosticPage(undefined),/100 questions/);
  const fresh = state.record('attempt',{key:'a:0',total:10,correct:9});
  await state.authenticate('logout',{});
  assert.equal(state.canRecord(),false);
  assert.equal(state.record('attempt',{key:'inaccessible',total:10,correct:10}),null);
  assert.ok(!cache.has('english-mastery.v2.profile.1'));

  await state.authenticate('register',{name:'Profile B',password:'other-password',claimLegacy:false});
  assert.equal(lastHeader,'2');
  assert.deepEqual(state.all(),[]);
  state.record('attempt',{key:'b:0',total:10,correct:3});
  await state.authenticate('logout',{});
  await state.authenticate('login',{name:'Profile A',password:'test-password'});
  assert.equal(lastHeader,'1');
  assert.ok(state.all().some(event=>event.id===fresh.id));
  assert.ok(state.all().some(event=>event.id===old.id));
  assert.ok(!state.all().some(event=>event.data.key==='b:0'));
  assert.ok(!records.get('2').has(old.id));
});
