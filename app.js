
document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('[data-demo-form]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();alert('Preview only: connect Firebase to enable this feature.');}));
 const form=document.getElementById('chatForm');
 if(form){form.addEventListener('submit',e=>{e.preventDefault();const input=document.getElementById('chatInput'),chat=document.getElementById('chat'),v=input.value.trim();if(!v)return;const u=document.createElement('div');u.className='bubble user';u.textContent=v;chat.appendChild(u);const r=document.createElement('div');r.className='bubble bot';r.textContent='Thanks for your question. This is the Cratevo Assistant preview. Connect the secure OpenAI API backend to enable live AI using marketplace data.';chat.appendChild(r);input.value='';chat.scrollTop=chat.scrollHeight;});}
});
