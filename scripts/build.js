const fs = require('fs');
const path = require('path');
const pug = require('pug');
const root = path.resolve(__dirname, '..');
const pages = ['index','sign-up','sign-in','home','search-recipes','recipe-search-matches','recipe-details','profile','saved-recipes','my-recipes','meal-planner'];
function copy(source, destination) {
  fs.mkdirSync(destination, {recursive:true});
  for(const entry of fs.readdirSync(source,{withFileTypes:true})) {
    const a=path.join(source,entry.name),b=path.join(destination,entry.name);
    if(entry.isDirectory()) copy(a,b); else fs.copyFileSync(a,b);
  }
}
function build() {
  const out=path.join(root,'docs'); fs.mkdirSync(out,{recursive:true});
  for(const slug of pages) {
    const input=path.join(root,'src','pug','pages',slug+'.pug');
    fs.writeFileSync(path.join(out,slug+'.html'),pug.renderFile(input,{pretty:true}));
  }
  copy(path.join(root,'src','css'),path.join(out,'assets','css'));
  copy(path.join(root,'src','js'),path.join(out,'assets','js'));
  fs.writeFileSync(path.join(out,'.nojekyll'),'');
  console.log(`Built ${pages.length} desktop pages in docs/`);
}
build();
if(process.argv.includes('--watch')){
  let timer;
  fs.watch(path.join(root,'src'),{recursive:true},()=>{
    clearTimeout(timer); timer=setTimeout(()=>{try{build()}catch(err){console.error(err)}},150);
  });
  console.log('Watching src/…');
}
