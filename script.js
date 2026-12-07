const $=i=>document.getElementById(i);
$('sh').onchange=()=>$('pw').type=$('sh').checked?'text':'password';
$('f').onsubmit=e=>{e.preventDefault();$('m').textContent='Signed in (demo only, nothing was sent).'};
