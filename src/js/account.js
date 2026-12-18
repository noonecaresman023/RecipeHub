(() => {
 if(!RecipeHub.requireUser())return;
 const user=RecipeHub.getUser(), $=id=>document.getElementById(id);
 const stock={
  'lemon-garlic-pasta':{title:'Lemon Garlic Pasta',category:'Vegetarian',minutes:25,subtitle:'Fresh lemon, garlic and pasta.'},
  'tomato-soup':{title:'Creamy Tomato Soup',category:'Vegetarian',minutes:30,subtitle:'A cozy weeknight favorite.'},
  'mango-bowl':{title:'Mango Chicken Bowl',category:'High Protein',minutes:35,subtitle:'Chicken, rice and fresh mango.'}
 };
 const own=()=>RecipeHub.get('OwnRecipes',[]);
 const saved=()=>RecipeHub.get('Saved',[]);
 const meals=()=>RecipeHub.get('Meals',{});
 function text(el,str){if(el)el.textContent=str}
 if($('profileForm')){
   const profile=RecipeHub.get('Profile',{}), prefs=RecipeHub.get('Preferences',{});
   text($('profileName'),profile.name||user.name);text($('profileEmail'),user.email);text($('profileBio'),profile.bio||'I enjoy finding easy, delicious meals to make at home.');
   $('displayName').value=profile.name||user.name;$('displayEmail').value=user.email;$('displayBio').value=profile.bio||'I enjoy finding easy, delicious meals to make at home.';
   text($('savedCount'),saved().length);text($('ownCount'),own().length);text($('planCount'),Object.keys(meals()).length);
   $('editProfileBtn').addEventListener('click',()=>{for(const k of ['displayName','displayBio'])$(k).disabled=false;$('saveProfileBtn').hidden=false;$('displayName').focus()});
   $('profileForm').addEventListener('submit',e=>{e.preventDefault();const name=$('displayName').value.trim();if(!name)return;RecipeHub.set('Profile',{name,bio:$('displayBio').value.trim()});RecipeHub.login({...user,name});location.reload()});
   for(const [id,key] of [['dietPreference','diet'],['cookPreference','time'],['cuisinePreference','cuisine']])$(id).value=prefs[key]||'Any';
   $('preferencesForm').addEventListener('submit',e=>{e.preventDefault();RecipeHub.set('Preferences',{diet:$('dietPreference').value,time:$('cookPreference').value,cuisine:$('cuisinePreference').value});showToast('Cooking preferences saved.')});
   $('profileLogout').addEventListener('click',()=>RecipeHub.logout());
 }
 if($('savedGrid')){
   const grid=$('savedGrid');
   function render(){const q=$('savedSearch').value.toLowerCase().trim(), sort=$('savedSort').value;const ids=saved();let list=ids.filter(id=>stock[id]&&stock[id].title.toLowerCase().includes(q));
    if(sort==='name')list.sort((a,b)=>stock[a].title.localeCompare(stock[b].title));if(sort==='time')list.sort((a,b)=>stock[a].minutes-stock[b].minutes);
    grid.replaceChildren();text($('savedSummary'),`${list.length} saved recipe${list.length===1?'':'s'} shown`);$('savedEmpty').hidden=list.length>0;
    list.forEach(id=>{const r=stock[id], card=document.createElement('article');card.className='recipe-card saved-card';
      const photo=document.createElement('div');photo.className='image-placeholder recipe-image';photo.textContent='[image] '+r.title;
      const remove=document.createElement('button');remove.className='remove-save';remove.textContent='♥ Remove';remove.type='button';remove.addEventListener('click',()=>{RecipeHub.set('Saved',saved().filter(x=>x!==id));render();showToast('Recipe removed from saved.')});
      const body=document.createElement('div');body.className='recipe-body';const tag=document.createElement('span');tag.className='recipe-tag';tag.textContent=r.category;
      const title=document.createElement('h3');title.textContent=r.title;const desc=document.createElement('p');desc.className='muted';desc.textContent=r.minutes+' min · '+r.subtitle;
      const link=document.createElement('a');link.className='btn btn-coral';link.href='recipe-details.html?recipe='+encodeURIComponent(id);link.textContent='View Recipe →';
      body.append(tag,title,desc,link);card.append(photo,remove,body);grid.append(card);
    });
   }
   $('savedSearch').addEventListener('input',render);$('savedSort').addEventListener('change',render);render();
 }
 if($('myRecipeForm')){
   const form=$('myRecipeForm');
   function render(){const list=$('ownList');list.replaceChildren();const recipes=own();if(!recipes.length){const p=document.createElement('p');p.className='muted';p.textContent='You have not shared any recipes yet. Create your first recipe using the form.';list.append(p)}
    recipes.forEach(recipe=>{const a=document.createElement('article');a.className='own-item';const title=document.createElement('h3');title.textContent=recipe.title;const meta=document.createElement('p');meta.textContent=`${recipe.category} · ${recipe.minutes} minutes`;const buttons=document.createElement('div');buttons.className='button-row';
      const edit=document.createElement('button');edit.type='button';edit.className='btn btn-mint';edit.textContent='Edit';edit.addEventListener('click',()=>{for(const k of ['title','category','minutes','ingredients','instructions'])form.elements[k].value=recipe[k];$('ownRecipeId').value=recipe.id;window.scrollTo({top:0,behavior:'smooth'})});
      const del=document.createElement('button');del.type='button';del.className='btn btn-outline';del.textContent='Delete';del.addEventListener('click',()=>{if(!confirm('Delete this sample recipe?'))return;RecipeHub.set('OwnRecipes',own().filter(r=>r.id!==recipe.id));render()});buttons.append(edit,del);a.append(title,meta,buttons);list.append(a);
    });
   }
   form.addEventListener('submit',e=>{e.preventDefault();const recipe={id:$('ownRecipeId').value||'custom-'+Date.now(),title:form.elements.title.value.trim(),category:form.elements.category.value,minutes:Number(form.elements.minutes.value),ingredients:form.elements.ingredients.value, instructions:form.elements.instructions.value};const list=own().filter(r=>r.id!==recipe.id);list.unshift(recipe);RecipeHub.set('OwnRecipes',list);form.reset();$('ownRecipeId').value='';render();showToast('Recipe saved in My Recipes.')});
   $('clearOwn').addEventListener('click',()=>{form.reset();$('ownRecipeId').value=''});render();
 }
 if($('plannerForm')){
   const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],grid=$('plannerGrid');const choices=[...Object.entries(stock).map(([id,r])=>({id,title:r.title})),...own().map(r=>({id:r.id,title:r.title}))];
   for(const day of days){const box=document.createElement('div');box.className='day-row';const label=document.createElement('label');label.htmlFor='day'+day;label.textContent=day;const select=document.createElement('select');select.id='day'+day;select.name=day;const blank=document.createElement('option');blank.value='';blank.textContent='No recipe selected';select.append(blank);choices.forEach(c=>{const option=document.createElement('option');option.value=c.title;option.textContent=c.title;select.append(option)});select.value=meals()[day]||'';box.append(label,select);grid.append(box)}
   $('plannerForm').addEventListener('submit',e=>{e.preventDefault();const plan={};for(const d of days){const value=$('day'+d).value;if(value)plan[d]=value}RecipeHub.set('Meals',plan);showToast('Meal plan saved.')});
   $('clearPlanner').addEventListener('click',()=>{for(const d of days)$('day'+d).value='';RecipeHub.set('Meals',{});showToast('Meal plan cleared.')});
 }
})();
