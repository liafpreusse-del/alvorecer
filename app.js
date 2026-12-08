const main = document.querySelector('main');
const imagens = [
 ['agua','Pés e um balde azul na água do mar.','A água conduz ao barro.'],
 ['amanhecer','Mulher diante de um céu em tons de rosa e violeta.','A luz conduz ao despertar.'],
 ['frio','Mulher deitada na cama, junto a uma janela.','O repouso conduz ao despertar.'],
 ['cabelos','Mulher e criança próximas uma da outra.','O encontro conduz aos cabelos.'],
 ['despertar','Mulher sentada, com as mãos sobre o rosto.','O corpo conduz à água.'],
 ['encontro','Mulher abraça uma criança.','O encontro conduz ao silêncio.'],
 ['abraco','Mulher abraça uma criança na praia.','O abraço conduz à passagem do tempo.'],
 ['mar','Mar visto através da vegetação da praia.','O mar conduz à água.']
];
// Cada par liga uma palavra já presente no fragmento ao índice de outro fragmento.
const ligacoes = [
 [['banheira',2],['cola',6],['Damasco',1]],
 [['Aurora',4],['argila',0],['café',3]],
 [['frio',4],['água',0],['suor',3]],
 [['cortar',6],['iogurte',5],['leite',7]],
 [['suor',2],['barro',1],['banheira',0]],
 [['Amanhã',7],['lasanha',3],['mão',6]],
 [['água',0],['cabelos',3],['cola',1],['silêncio',2]],
 [['leite',5],['amanhã',1]]
];
const destinosImagem=[1,4,4,6,0,6,7,0];
function escapar(s){return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function paragrafo(texto, indice, ativo=true){
 let s=escapar(texto).replace(/\*([^*]+)\*/g,'<em>$1</em>');
 if(ativo) for(const [palavra,destino] of ligacoes[indice]){
  const re=new RegExp(`(?<![\\p{L}])(${palavra})(?![\\p{L}])`,'iu');
  s=s.replace(re, `<a class="word" href="#fragmento-${destino+1}">$1</a>`);
 }
 return `<p>${s}</p>`;
}
function render(moverFoco=true){
 const hash=location.hash.slice(1)||'inicio';
 if(hash==='inicio'){
  main.innerHTML=`<section class="hero"><div class="hero-copy"><p class="eyebrow">Uma experiência de Lia Preusse</p><h1>alvorecer</h1><p class="author">Lia Preusse</p><p class="quote">“A água quente me abraça. Sou toda água, toda líquida.”</p><div class="actions"><a href="#filme">Assistir <span>↗</span></a><a href="#fragmento-1">Mergulhar <span>→</span></a></div><p class="hero-note small">Um curta-metragem e um conto.<br>Duas maneiras de entrar.<br><span class="orientation">Não há uma ordem obrigatória. Escolha por onde começar e permita-se descobrir as conexões.</span><br><a class="script-link" href="https://drive.google.com/file/d/1z8zVNa4y0EQa7Df9tAFWrT3EjE-G32Ek/view?usp=sharing" target="_blank" rel="noopener noreferrer" aria-label="Roteiro cinematográfico (abre em outra aba)">Roteiro cinematográfico ↗</a></p></div><div class="hero-image" role="img" aria-label="Mar visto através da vegetação da praia."></div></section>`;
 } else if(/^fragmento-[1-8]$/.test(hash)){
  const i=Number(hash.split('-')[1])-1, [img,alt,legenda]=imagens[i];
  sessionStorage.setItem('alvorecer-retorno',hash);
  main.innerHTML=`<article class="reading"><div class="reading-head"><a class="back" href="#inicio">← início</a><p class="hint">Toque ou selecione as palavras sublinhadas<br>para atravessar outras memórias.</p></div><div class="fragment-layout"><div><div class="prose">${FRAGMENTOS[i].map(p=>paragrafo(p,i)).join('')}</div><div class="fragment-end actions"><a href="#leitura">Leitura contínua <span>→</span></a><a href="#filme">Assistir ao curta <span>↗</span></a>${i===7?'<a href="#inicio">Voltar ao início <span>→</span></a><a href="#fragmento-1">Explorar outras memórias <span>→</span></a>':''}</div></div><figure class="photo"><a href="#fragmento-${destinosImagem[i]+1}" aria-label="${legenda}"><img src="assets/${img}.jpg" alt="${alt}"></a><figcaption class="small">${legenda}<br><a class="photo-link" href="#fragmento-${destinosImagem[i]+1}">Seguir pela imagem →</a></figcaption></figure></div></article>`;
 } else if(hash==='leitura'){
  main.innerHTML=`<article class="reading continuous"><div class="reading-head"><a class="back" href="#inicio">← início</a><p class="hint">O conto na ordem do rascunho.</p></div><div class="prose">${FRAGMENTOS.map((fragmento,i)=>fragmento.map(p=>paragrafo(p,i,false)).join('')).join('')}<div class="fragment-end actions"><a href="#fragmento-1">Explorar memórias <span>→</span></a><a href="#filme">Assistir ao curta <span>↗</span></a><a href="#inicio">Início <span>→</span></a></div></div></article>`;
 } else if(hash==='filme'){
  const retorno=sessionStorage.getItem('alvorecer-retorno')||'fragmento-1';
  main.innerHTML=`<article class="film"><p class="eyebrow">Uma outra forma de atravessar</p><h1>O curta</h1><p>Alvorecer, de Lia Preusse.</p><div class="video"><iframe src="https://www.youtube-nocookie.com/embed/qrCeiNYD2bA" title="Curta-metragem Alvorecer, de Lia Preusse" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div><p>Se o vídeo não estiver disponível aqui, <a href="https://youtu.be/qrCeiNYD2bA" target="_blank" rel="noopener noreferrer">assista no YouTube (abre em outra aba)</a>.</p><div class="film-links actions"><a href="#${retorno}">Voltar à experiência literária <span>→</span></a><a href="#inicio">Início <span>→</span></a></div></article>`;
 } else if(hash==='creditos'){
  main.innerHTML=`<article class="credits"><p class="eyebrow">Uma obra de Lia Preusse</p><h1>Alvorecer</h1><p>Autoria literária e cinematográfica: Lia Preusse.<br>Fotografias: Lia Preusse, respeitando os créditos específicos dos materiais do curta.</p><a class="back" href="#inicio">← voltar ao início</a></article>`;
 } else { location.hash='inicio'; return; }
 document.title=(hash==='inicio'?'alvorecer':hash==='filme'?'O curta':hash==='creditos'?'Créditos':'Leitura')+' — Lia Preusse';
 window.scrollTo(0,0); if(moverFoco) main.focus({preventScroll:true});
}
document.querySelector('#nav-leitura').addEventListener('click', e => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) { e.preventDefault(); location.hash = 'leitura'; } });
document.querySelector('.skip').addEventListener('click', e => { e.preventDefault(); main.focus(); });
window.addEventListener('hashchange',()=>render()); render(false);

