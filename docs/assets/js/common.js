(() => {
  const DEMO={email:'demo@recipehub.com',password:'RecipeHub123!',name:'Demo User'};
  window.RecipeHub={
    demo:DEMO,
    getUser(){try{return JSON.parse(localStorage.getItem('recipehubSession')||'null')}catch{return null}},
    login(user){localStorage.setItem('recipehubSession',JSON.stringify(user))},
    logout(){localStorage.removeItem('recipehubSession');location.href='sign-in.html'},
    requireUser(){if(!this.getUser()){location.href='sign-in.html?next='+encodeURIComponent(location.pathname.split('/').pop()+location.search);return false}return true},
    get(key,fallback){try{const raw=localStorage.getItem('recipehub_'+key);return raw?JSON.parse(raw):fallback}catch{return fallback}},
    set(key,val){localStorage.setItem('recipehub_'+key,JSON.stringify(val))}
  };
  const toggle=document.getElementById('profileToggle'),menu=document.getElementById('profileMenu');
  if(toggle&&menu){const close=()=>{menu.hidden=true;toggle.setAttribute('aria-expanded','false')};toggle.addEventListener('click',e=>{e.stopPropagation();menu.hidden=!menu.hidden;toggle.setAttribute('aria-expanded',String(!menu.hidden))});document.addEventListener('click',e=>{if(!menu.contains(e.target)&&e.target!==toggle)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});}
  const user=window.RecipeHub.getUser();document.querySelectorAll('.account-only').forEach(el=>el.hidden=!user);document.querySelectorAll('.guest-only').forEach(el=>el.hidden=!!user);
  if(user){document.getElementById('navAccount').textContent=user.name;document.getElementById('menuGreeting').textContent=user.name;document.getElementById('menuSubtitle').textContent=user.email;}
  document.getElementById('signOut')?.addEventListener('click',()=>window.RecipeHub.logout());
  const toast=document.createElement('div');toast.className='toast';toast.hidden=true;toast.setAttribute('role','status');document.body.appendChild(toast);
  let timeout;window.showToast=message=>{toast.textContent=message;toast.hidden=false;clearTimeout(timeout);timeout=setTimeout(()=>toast.hidden=true,3000)};
  // Sample saved items for first demo sign-in; never override a user's saved list.
  window.RecipeHub.seedDemo=()=>{if(localStorage.getItem('recipehub_Saved')===null){window.RecipeHub.set('Saved',['lemon-garlic-pasta','mango-bowl'])}};
})();
