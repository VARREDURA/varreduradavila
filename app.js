'use strict';
const $=id=>document.getElementById(id);
function contar(v,acc){acc.total++;if(Array.isArray(v)){acc.listas++;v.forEach(x=>contar(x,acc));}
else if(v&&typeof v==='object'){acc.objetos++;Object.values(v).forEach(x=>contar(x,acc));}
else if(typeof v==='number')acc.numeros++;else if(typeof v==='string')acc.textos++;return acc;}
$('analisar').addEventListener('click',()=>{
  const bruto=$('json').value.trim();const out=$('resultado');
  if(!bruto){out.textContent='Cole o JSON da vila primeiro.';return;}
  let dados;try{dados=JSON.parse(bruto);}catch(e){out.textContent='JSON inválido: confira se copiou o texto inteiro, do { inicial ao } final.';return;}
  const acc=contar(dados,{total:0,objetos:0,listas:0,numeros:0,textos:0});
  const chaves=(dados&&typeof dados==='object'&&!Array.isArray(dados))?Object.keys(dados):[];
  out.textContent='✅ JSON válido, analisado só neste aparelho.\n'
    +'Seções no topo: '+(chaves.length?chaves.join(', '):'(lista)')+'\n'
    +'Registros lidos: '+acc.total+' · objetos: '+acc.objetos+' · listas: '+acc.listas+'\n'
    +'Valores numéricos: '+acc.numeros+' · textos: '+acc.textos;
});
$('limpar').addEventListener('click',()=>{$('json').value='';$('resultado').textContent='Aguardando o JSON da vila…';});
$('copiarPix').addEventListener('click',async()=>{
  const chave='contatobrechovirtual10@gmail.com';
  try{await navigator.clipboard.writeText(chave);$('pixOk').textContent='✅ Chave Pix copiada. Confira o 10 no final.';}
  catch(e){$('pixOk').textContent='Não consegui copiar automaticamente — copie manualmente: '+chave;}
});
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(()=>{});}
