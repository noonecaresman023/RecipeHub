(() => {
  const grid=document.getElementById('resultsGrid');if(!grid)return;
  const params=new URLSearchParams(location.search);const query=(params.get('keywords')||'').toLowerCase().trim();const diet=params.get('diet')||'Any';const time=params.get('time')||'Any';
  const cards=[...grid.querySelectorAll('.recipe-card')];
  const words={'lemon-garlic-pasta':'pasta lemon garlic dinner vegetarian vegan quick','tomato-soup':'tomato soup dinner vegetarian vegan','mango-bowl':'mango chicken bowl lunch high protein meat rice'};
  const maxTime=time.includes('15')?15:time.includes('30')?30:time.includes('60')?60:Infinity;
  let visible=0;cards.forEach(card=>{const key=card.dataset.recipe;const text=words[key];const isVegan=key!=='mango-bowl';const isHighProtein=key==='mango-bowl';const dietOk= diet==='Any'||diet==='No Preference'||(diet==='Vegetarian'&&isVegan)||(diet==='Vegan'&&isVegan)||(diet==='High Protein'&&isHighProtein);const ok=(!query||text.includes(query))&&dietOk&&Number(card.dataset.time)<maxTime;card.hidden=!ok;if(ok)visible++});
  document.getElementById('resultCount').textContent=`${visible} matching recipe${visible===1?'':'s'} found`;
  document.getElementById('noResults').hidden=visible!==0;
  document.getElementById('filterSummary').textContent=[query?`Keywords: ${query}`:null,diet!=='Any'?diet:null,time!=='Any'?time:null].filter(Boolean).join(' · ')||'Browse featured recipes';
  document.getElementById('sortBy').addEventListener('change',e=>{const sort=e.target.value;cards.sort((a,b)=>sort==='quickest'?Number(a.dataset.time)-Number(b.dataset.time):sort==='name'?a.dataset.title.localeCompare(b.dataset.title):0).forEach(card=>grid.appendChild(card))});
})();
