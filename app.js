const screens=[...document.querySelectorAll('.screen')];
const navs=[...document.querySelectorAll('.nav')];
function showScreen(id){
  screens.forEach(s=>s.classList.toggle('active',s.id===id));
  navs.forEach(n=>n.classList.toggle('active',n.dataset.screen===id));
  window.scrollTo({top:0,behavior:'smooth'});
}
document.addEventListener('click',e=>{
  const screen=e.target.closest('[data-screen]');
  if(screen) showScreen(screen.dataset.screen);
  const action=e.target.closest('[data-action]')?.dataset.action;
  if(action) handleAction(action);
});
function handleAction(action){
 const modal=document.getElementById('modal'), content=document.getElementById('modalContent');
 const forms={
 contribution:['Ajouter une cotisation','Enregistrez un paiement et sa référence.',['Membre','Montant (FCFA)','Mode de paiement']],
 member:['Nouveau membre','Ajoutez un membre à votre tontine.',['Nom complet','Téléphone','E-mail']],
 distribution:['Valider une distribution','Confirmez le paiement du bénéficiaire.',['Bénéficiaire','Montant (FCFA)','Mode de paiement']],
 tontine:['Créer une tontine','Configurez les règles de votre nouvelle tontine.',['Nom de la tontine','Cotisation (FCFA)','Fréquence']],
 cash:['Nouvelle opération caisse','Enregistrez une entrée ou une sortie.',['Motif','Montant (FCFA)','Type d’opération']],
 loan:['Nouvelle demande de prêt','Créez ou enregistrez une demande de prêt.',['Membre','Montant (FCFA)','Durée (mois)']]
 };
 if(action==='notifications'){showScreen('notifications');return}
 if(action==='logout'){alert('Prototype : déconnexion simulée.');return}
 const f=forms[action]; if(!f)return;
 content.innerHTML=`<h2>${f[0]}</h2><p>${f[1]}</p>${f[2].map((x,i)=>`<div class="form-row"><label>${x}</label><input placeholder="${x}"></div>`).join('')}<button class="submit" data-action="close">Enregistrer</button>`;
 modal.classList.add('show');
}
document.querySelectorAll('[data-action="close"]').forEach(()=>{});
document.getElementById('modal').addEventListener('click',e=>{
 if(e.target.id==='modal'||e.target.closest('[data-action="close"]')) e.currentTarget.classList.remove('show');
});
document.getElementById('tontineSearch').addEventListener('input',e=>{
 const q=e.target.value.toLowerCase();
 document.querySelectorAll('#tontineList .tontine-card').forEach(c=>c.style.display=c.innerText.toLowerCase().includes(q)?'flex':'none');
});
