
document.querySelectorAll('.option').forEach(o=>{
 o.addEventListener('click', ()=>{
   let nxt=document.getElementById('nextBtn');
   if(nxt){ setTimeout(()=>nxt.click(),300); }
 });
});
