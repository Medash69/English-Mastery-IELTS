import * as state from './state.js';
import {action,button,escape,link,pill,title,tile,toast} from './ui.js';

const password = (how) => '<label class="field">Mot de passe<input name="password" type="password" minlength="8" maxlength="128" autocomplete="'+how+'" required></label>';

export function profilePage(mode) {
  const data = state.session();
  if (data.profile) {
    return title('Mon compte','Mon profil','Les données d’apprentissage sont rattachées à ton profil dans SQLite.')+
      '<div class="split"><section class="panel flow"><div class="feature">'+tile('profile')+
      '<div><h2 data-i18n-ignore>'+escape(data.profile.name)+'</h2><p>Profil local</p></div></div>'+
      '<p>Ta progression, tes résultats et les réponses enregistrées restent disponibles à la prochaine connexion.</p>'+
      '<div class="row">'+button('Historique des tests','#tests','primary','exam')+button('Tous les événements','#history')+
      action('Me déconnecter','data-logout','secondary')+'</div><p id="profile-message" role="status"></p></section>'+
      '<aside class="callout tip"><h3>Sauvegardes</h3><p>Les anciennes tentatives restent consultables dans l’historique. Tu peux exporter une copie JSON de ton profil.</p>'+
      '<div class="mt">'+button('Export et import','#settings')+'</div></aside></div>';
  }
  const signingUp = mode==='register' || (!data.hasProfiles && mode!=='login');
  return title('Mon compte',signingUp?'Créer un profil':'Se connecter','Retrouve tes résultats et poursuis ton parcours avec le même nom de profil.')+
    '<div class="split"><section class="panel flow"><div class="row">'+button('Connexion','#profile/login',signingUp?'secondary':'primary')+
    button('Nouveau profil','#profile/register',signingUp?'primary':'secondary')+'</div>'+
    '<form id="profile-form" class="flow" data-mode="'+(signingUp?'register':'login')+'">'+
    '<label class="field">Nom du profil<input name="name" type="text" minlength="1" maxlength="40" autocomplete="username" required></label>'+
    password(signingUp?'new-password':'current-password')+
    (signingUp ? '<p class="meta">Choisis un mot de passe d’au moins 8 caractères.</p>' : '')+
    (signingUp && !data.hasProfiles && (data.legacyAvailable || state.all().length) ?
      '<label class="choice"><input type="checkbox" name="claimLegacy" checked><span>Rattacher à ce profil l’historique enregistré avant la création du compte.</span></label>' : '')+
    '<button type="submit" class="button primary">'+(signingUp?'Créer mon profil':'Se connecter')+'</button>'+
    '<p id="profile-message" role="status"></p></form></section>'+
    '<aside class="callout tip"><h3>Historique par personne</h3><p>Chaque nom permet de retrouver ses propres tests, exercices et brouillons après un redémarrage.</p>'+
    (!data.hasProfiles?'<div class="mt">'+button('Revenir au tableau de bord','#home')+'</div>':'')+'</aside></div>';
}
export function mountProfile(root,rerender,afterLogin) {
  const form = root.querySelector('#profile-form');
  const signout = root.querySelector('[data-logout]');
  const message = root.querySelector('#profile-message');
  if (form) form.addEventListener('submit',async event=>{
    event.preventDefault();
    const values = new FormData(form);
    const input = form.querySelector('[type=password]');
    const submit = form.querySelector('[type=submit]');
    submit.disabled = true;
    message.textContent = '';
    try {
      await state.authenticate(form.dataset.mode,{
        name:String(values.get('name')).trim(),
        password:String(values.get('password')),
        ...(form.dataset.mode==='register'?{claimLegacy:values.has('claimLegacy')}:{}),
      });
      input.value = '';
      toast('Profil connecté.');
      afterLogin();
    } catch (error) {
      message.textContent = error.message;
      submit.disabled = false;
    }
  });
  signout?.addEventListener('click',async()=>{
    signout.disabled = true;
    message.textContent = '';
    try {
      await state.authenticate('logout',{});
      toast('Déconnexion effectuée.');
      rerender();
    } catch (error) {
      message.textContent = error.message;
      signout.disabled = false;
    }
  });
}
