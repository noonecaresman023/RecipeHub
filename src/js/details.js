(() => {
  const dishes={
    'lemon-garlic-pasta':{title:'Lemon Garlic Pasta',meta:'Vegetarian · 25 min · Easy',ingredients:['200g pasta','2 cloves garlic','1 lemon','2 tbsp olive oil','Parmesan to taste'],steps:['Boil pasta in salted water until al dente.','Sauté chopped garlic in olive oil.','Stir in lemon juice and a little pasta water.','Toss pasta with sauce and finish with parmesan.']},
    'tomato-soup':{title:'Creamy Tomato Soup',meta:'Vegetarian · 30 min · Easy',ingredients:['4 ripe tomatoes','1 onion','2 cloves garlic','1 cup vegetable broth','Cream or coconut milk'],steps:['Chop the tomatoes and onion.','Cook onion and garlic until fragrant.','Add tomatoes and broth, then simmer.','Blend until smooth and stir in cream.']},
    'mango-bowl':{title:'Mango Chicken Bowl',meta:'High Protein · 35 min · Easy',ingredients:['1 chicken breast','1 cup cooked rice','1 ripe mango','1 lime','Fresh herbs'],steps:['Cook rice according to package instructions.','Season and sear chicken until cooked through.','Dice mango and mix with lime juice.','Serve chicken and mango over rice.']}
  };
  const key=new URLSearchParams(location.search).get('recipe');const id=dishes[key]?key:'lemon-garlic-pasta';const r=dishes[id];
  document.getElementById('recipeTitle').textContent=r.title;document.getElementById('recipeMeta').textContent=r.meta;document.getElementById('ingredients').replaceChildren(...r.ingredients.map(t=>{let li=document.createElement('li');li.textContent=t;return li}));document.getElementById('instructions').replaceChildren(...r.steps.map(t=>{let li=document.createElement('li');li.textContent=t;return li}));
  document.getElementById('detailsSave').dataset.save=id;window.refreshRecipeButtons?.();
  const dialog=document.getElementById('mealDialog');document.getElementById('mealRecipeLabel').textContent=r.title;
  const status=document.getElementById('mealStatus');
  function refresh(){let items=RecipeHub.get('Meals',{});const list=Object.entries(items).map(([day,title])=>day+': '+title);status.textContent=list.length?list.join(' · '):'Nothing planned yet.'}
  document.getElementById('addMeal').addEventListener('click',()=>{if(!RecipeHub.getUser()){location.href='sign-in.html?next='+encodeURIComponent(location.pathname.split('/').pop()+location.search);return}dialog.showModal()});document.getElementById('cancelMeal').addEventListener('click',()=>dialog.close());
  document.getElementById('mealForm').addEventListener('submit',e=>{e.preventDefault();let items=RecipeHub.get('Meals',{});items[document.getElementById('mealDay').value]=r.title;RecipeHub.set('Meals',items);dialog.close();refresh();window.showToast?.('Added to meal plan!')});refresh();
})();
