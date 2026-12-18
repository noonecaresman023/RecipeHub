(() => {
  document.querySelectorAll('[data-toggle-password]').forEach(btn=>btn.addEventListener('click',()=>{const input=document.getElementById(btn.dataset.togglePassword);input.type=input.type==='password'?'text':'password';btn.textContent=input.type==='password'?'Show':'Hide'}));
  const next=new URLSearchParams(location.search).get('next');const dest=next&&/^(home|profile|saved-recipes|my-recipes|meal-planner|recipe-details|recipe-search-matches)\.html(?:\?.*)?$/.test(next)?next:'home.html';
  document.getElementById('signinForm')?.addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;const msg=document.getElementById('signinMessage');const email=form.elements.email.value.trim().toLowerCase();const pwd=form.elements.password.value;
    if(email!==RecipeHub.demo.email||pwd!==RecipeHub.demo.password){msg.textContent='For this prototype, use the demo email and password shown below.';return}
    RecipeHub.login({name:RecipeHub.demo.name,email});RecipeHub.seedDemo();location.href=dest;
  });
  document.getElementById('signupForm')?.addEventListener('submit',e=>{e.preventDefault();const f=e.currentTarget;const msg=document.getElementById('signupMessage');if(f.elements.password.value!==f.elements.confirm.value){msg.textContent='Passwords do not match.';return}RecipeHub.login({name:f.elements.displayName.value.trim(),email:f.elements.email.value.trim()});location.href='home.html'});
})();

document.getElementById('fillDemo')?.addEventListener('click',()=>{document.getElementById('signinEmail').value='demo@recipehub.com';document.getElementById('signinPassword').value='RecipeHub123!'});
