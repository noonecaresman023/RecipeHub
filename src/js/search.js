(() => {
  const form=document.getElementById('searchForm');if(!form)return;
  const params=new URLSearchParams(location.search);const cat=params.get('category');
  if(cat){document.getElementById('keywords').value=cat==='Quick'?'':cat;}
})();
