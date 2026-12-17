(() => {
  const getSaved=()=>{try{return JSON.parse(localStorage.getItem('recipehubSaved')||'[]')}catch{return []}};
  const refresh=()=>document.querySelectorAll('[data-save]').forEach(b=>{const saved=getSaved().includes(b.dataset.save);b.textContent=saved?'✓ Saved Recipe':'♡ Save Recipe';b.setAttribute('aria-pressed',String(saved))});
  document.addEventListener('click',e=>{const button=e.target.closest('[data-save]');if(!button)return;const key=button.dataset.save;let saved=getSaved();saved=saved.includes(key)?saved.filter(x=>x!==key):[...saved,key];localStorage.setItem('recipehubSaved',JSON.stringify(saved));refresh();window.showToast?.(saved.includes(key)?'Recipe saved to this browser.':'Recipe removed from saved.');});
  window.refreshRecipeButtons=refresh;refresh();
})();
