(() => {
  document.querySelectorAll('[data-toggle-password]').forEach(btn=>btn.addEventListener('click',()=>{
    const input=document.getElementById(btn.dataset.togglePassword);input.type=input.type==='password'?'text':'password';btn.textContent=input.type==='password'?'Show':'Hide';
  }));
  document.getElementById('signupForm')?.addEventListener('submit',e=>{
    e.preventDefault();const form=e.currentTarget;const message=document.getElementById('signupMessage');
    if(form.password.value!==form.confirm.value){message.textContent='Passwords do not match.';return}
    localStorage.setItem('recipehubUser',form.displayName.value.trim());location.href='home.html';
  });
  document.getElementById('signinForm')?.addEventListener('submit',e=>{
    e.preventDefault();localStorage.setItem('recipehubUser',e.currentTarget.email.value.split('@')[0]);location.href='home.html';
  });
})();
