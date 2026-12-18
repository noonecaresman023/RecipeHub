(() => {
 const getSaved=()=>RecipeHub.get('Saved',[]);
 const refresh=()=>document.querySelectorAll('[data-save]').forEach(b=>{const saved=getSaved().includes(b.dataset.save);b.textContent=saved?'✓ Saved Recipe':'♡ Save Recipe';b.setAttribute('aria-pressed',String(saved))});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-save]');if(!b)return;if(!RecipeHub.getUser()){location.href='sign-in.html?next='+encodeURIComponent(location.pathname.split('/').pop()+location.search);return}const key=b.dataset.save;let saved=getSaved();saved=saved.includes(key)?saved.filter(x=>x!==key):[...saved,key];RecipeHub.set('Saved',saved);refresh();window.showToast?.(saved.includes(key)?'Added to Saved Recipes.':'Removed from Saved Recipes.');});
 window.refreshRecipeButtons=refresh;refresh();
})();
