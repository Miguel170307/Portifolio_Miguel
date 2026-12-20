(()=>{
const q=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),nav=q('#cabecalho'),dlg=q('#project');

nav.querySelector('#btnTema').insertAdjacentHTML('beforebegin','<button id="lang"></button>');
const icon='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#161322"/><path d="M10 49V15L32 37L54 15V49" stroke="white" stroke-linejoin="round" stroke-linecap="round" fill="none" stroke-width="8"/><path d="M25 49h14" stroke="#b78aff" stroke-width="7"/></svg>');
const fav=document.createElement('link');fav.rel='icon';fav.href=icon;document.head.append(fav);
q('.cabecalho__titulo').innerHTML='<img width="36" alt="" src="'+icon+'">Miguel Teixeira';
q('#sobre').insertAdjacentHTML('afterend','<section id="path" class="secao"><h2 class="secao__titulo"></h2><ol></ol></section>');
const grid=q('#projetos .grade');
grid.insertAdjacentHTML('afterbegin','<article class="card card--destaque"><div id="zmap" class="card__preview"><svg viewBox="0 0 440 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="street" width="80" height="52" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)"><rect width="76" height="48" rx="5" fill="#b4ded3" stroke="white" stroke-width="4"/></pattern></defs><rect width="440" height="200" fill="url(#street)"/><path d="M-10 25Q180 43 184 158T460 120" fill="none" stroke="#79c2e3" stroke-width="17"/><g fill="#087c71" stroke="white" stroke-width="4"><circle cx="93" cy="52" r="10"/><circle cx="350" cy="145" r="10"/><circle cx="295" cy="32" r="8"/></g></svg><strong><b>✚</b> Zoonoses Digital</strong></div><div class="card__info"><h4>Zoonoses Digital</h4><p></p></div><div class="card__rodape"><span></span><a class="btn btn--cheio btn--pequeno" href="https://zoonoses-digital.web.app/"></a></div></article>');
const cards=all('#projetos article'),links=cards.map(c=>c.querySelector('.card__rodape a').href);
let en=false;
const t=(a,b)=>en?b:a;
function data(){return [
['Firebase Hosting · JavaScript · HTML · CSS',t('Gestão de solicitações para equipes de zoonoses.','Request management for zoonosis control teams.'),t('Ajudar a chefia a identificar urgências e distribuir o trabalho de campo.','Help supervisors spot urgent requests and assign field work.'),t('O protótipo reúne fila de atendimento, prioridades, agenda, fichas e mapa de calor. O WhatsApp é simulado.','The prototype includes a queue, priorities, scheduling, service records and a heatmap. WhatsApp is simulated.')],
['HTML · CSS · JavaScript',t('Loja de artigos esportivos · TCC da ETEC','Sportswear store · ETEC graduation project'),t('Organizar o catálogo para facilitar a comparação de uniformes.','Organize the catalog so visitors can compare jerseys.'),t('Vitrine de produtos, navegação pelo catálogo e modo preto e branco.','Product showcase, catalog browsing and a monochrome mode.')],
['JavaScript · Supabase · Vercel',t('Um espaço para guardar memórias a dois.','A shared space for memories.'),t('Sincronizar o humor do casal e manter os recados em uma área reservada.','Sync mood updates and keep personal messages in a private area.'),t('Contador de tempo juntos, carrossel de fotos, músicas e registro de humor. Acesso restrito.','Relationship timer, photo carousel, music and mood updates. Restricted access.')],
['HTML · CSS · JavaScript · Vercel',t('Site de um professor de tênis de mesa.','A website for a table tennis coach.'),t('Apresentar a trajetória esportiva e facilitar o agendamento pelo celular.','Showcase athletic achievements and simplify mobile booking.'),t('Galeria de vídeos, títulos esportivos e links para WhatsApp e Instagram.','Video gallery, sporting achievements and links to WhatsApp and Instagram.')]
]}


function render(){
document.documentElement.lang=en?'en':'pt-BR';document.title=t('Portfólio','Portfolio')+' | Miguel Teixeira';
q('#lang').textContent=t('EN','PT');q('#lang').title=t('Switch to English','Mudar para português');
q('#closeP').ariaLabel=t('Fechar','Close');q('#btnMenu').ariaLabel=t('Menu','Menu');q('#btnTema').ariaLabel=t('Alternar tema','Toggle theme');q('#menu').ariaLabel=t('Navegação','Navigation');q('.foto__img').alt='Miguel Teixeira';
all('#menu a').forEach((a,i)=>a.textContent=t(['Início','Sobre mim','Trajetória','Projetos','Habilidades','Contato'],['Home','About me','Journey','Projects','Skills','Contact'])[i]);
all('main .secao__titulo').forEach((a,i)=>a.textContent=t(['Sobre mim','Minha trajetória','Projetos','Habilidades'],['About me','My journey','Projects','Skills'])[i]);
q('.hero__linha').textContent=t('Olá, eu sou o',"Hi, I'm");
q('.hero__cargo').innerHTML=t('Estudo Desenvolvimento de Software Multiplataforma<br>com foco em análise e banco de dados.','I study Multiplatform Software Development<br>with a focus on analysis and databases.');
q('.hero__botoes a').textContent=t('Baixar currículo','Résumé (PT)');q('.hero__botoes a:last-child').textContent=t('Entrar em contato','Get in touch');
q('.sobre__texto').textContent=t('Gosto de entender como as pessoas trabalham e criar sites e sistemas que facilitem a rotina delas. No Zoonoses Digital, por exemplo, transformei o fluxo de atendimento de uma equipe de campo em um protótipo com fila, agenda e mapa.','I like learning how people work and building websites and tools that make daily tasks easier. For Zoonoses Digital, I turned a field team’s service workflow into a prototype with a queue, calendar and map.');
q('#contato h2').textContent=t('Vamos conversar?','Let’s talk');
q('#path ol').innerHTML=t([['2025 · Técnico','ETEC','No curso de Desenvolvimento de Sistemas, desenvolvi a loja MR-SPORTS como trabalho de conclusão.'],['Desde dez. 2025','Santin','Como auxiliar de almoxarifado, uso o SAP para registrar entradas, saídas e requisições de materiais.'],['Graduação em curso','Fatec','Estudo Desenvolvimento de Software Multiplataforma e aprofundo meus conhecimentos em análise e bancos de dados.']],[['2025 · Technical course','ETEC','I built the MR-SPORTS store as my graduation project in Systems Development.'],['Since Dec 2025','Santin','As a warehouse assistant, I use SAP to record receipts, issues and material requests.'],['Undergraduate studies','Fatec','I study Multiplatform Software Development, focusing on analysis and databases.']]).map(([a,b,c])=>'<li><small>'+a+'</small><h3>'+b+'</h3><p>'+c+'</p></li>').join('');
cards.forEach((c,i)=>{
const [tech,desc,challenge,features]=data()[i],title=c.querySelector('h4').textContent,state=i?t('Concluído','Completed'):t('Em desenvolvimento','In development'),button=c.querySelector('.card__rodape a');
c.querySelector('p').textContent=desc;c.querySelector('.card__rodape span').textContent=state;
button.textContent=t('Detalhes →','Details →');button.setAttribute('aria-label',button.textContent+' '+title);button.setAttribute('aria-haspopup','dialog');
const cover=c.querySelector('a.card__preview');if(cover){cover.removeAttribute('href');cover.removeAttribute('aria-label')}
c.onclick=e=>{e.preventDefault();q('#infoP').innerHTML='<span class="state '+(i?'':'dev')+'">'+state+'</span><h2 id="pTitle">'+title+'</h2><p>'+desc+'</p><h3>'+t('Tecnologias','Technologies')+'</h3><p>'+tech+'</p><h3>'+t('Desafio','Challenge')+'</h3><p>'+challenge+'</p><h3>'+t('Funcionalidades','Features')+'</h3><p>'+features+'</p><a class="btn btn--cheio" target="_blank" rel="noopener noreferrer" href="'+links[i]+'">'+t('Abrir projeto ↗','Open project ↗')+'</a>';dlg.showModal();dlg.scrollTop=0}
})}
q('#closeP').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}};
q('#lang').onclick=()=>{en=!en;render()};render()
})();
