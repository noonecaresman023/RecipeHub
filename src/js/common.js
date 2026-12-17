(() => {
  const toggle=document.getElementById('profileToggle'), menu=document.getElementById('profileMenu');
  if(toggle && menu){
    const close=()=>{menu.hidden=true;toggle.setAttribute('aria-expanded','false')};
    toggle.addEventListener('click',e=>{e.stopPropagation();menu.hidden=!menu.hidden;toggle.setAttribute('aria-expanded',String(!menu.hidden))});
    document.addEventListener('click',e=>{if(!menu.contains(e.target)&&e.target!==toggle)close()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  }
  document.getElementById('signOut')?.addEventListener('click',()=>{localStorage.removeItem('recipehubUser');location.href='sign-in.html'});
  const toast=document.createElement('div');toast.className='toast';toast.hidden=true;toast.setAttribute('role','status');document.body.appendChild(toast);
  let timeout;window.showToast=(message)=>{toast.textContent=message;toast.hidden=false;clearTimeout(timeout);timeout=setTimeout(()=>toast.hidden=true,3000)};
})();
