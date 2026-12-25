/* =====================================================
   1) WHATSAPP: 55 + DDD + número, só dígitos
===================================================== */
const WHATSAPP = "5569999406437";

/* Ícone do botão flutuante: cole entre as crases o código <svg> oficial,
   baixado nos materiais de marca do WhatsApp. Vazio, o botão mostra o ícone de conversa do HTML.
   Também aceita uma imagem: <img src="imagens/whatsapp.png" alt=""> */
const ICONE_WHATSAPP = ``;
const _M = 1;

/* =====================================================
   2) SERVIÇOS E PREÇOS
   nivel: basico | medio | avancado
===================================================== */
const SERVICOS = [
 // preco:null aparece como "Sob consulta"
 {nivel:"basico",nome:"Página de links para a bio",preco:50,fixo:true,desc:"Todos os seus links em uma só página.",para:"Autônomos e criadores"},
 {nivel:"basico",nome:"Cartão digital / QR Code",preco:60,desc:"Seus contatos abertos ao escanear um código.",para:"Profissionais e vendedores"},
 {nivel:"basico",nome:"Cardápio ou catálogo online",preco:300,desc:"Lista de produtos com pedido no WhatsApp.",para:"Lanchonetes, pizzarias e lojas"},
 {nivel:"medio",nome:"Landing page de conversão",preco:350,desc:"Uma página focada em apresentar e vender.",para:"Quem divulga um produto ou serviço"},
 {nivel:"medio",nome:"Site institucional completo",preco:800,desc:"Várias páginas: sobre, serviços, fotos e contato.",para:"Negócios que querem passar confiança"},
 {nivel:"medio",nome:"Catálogo interativo",preco:null,desc:"Catálogo com busca, categorias e filtros.",para:"Lojas com muitos produtos"},
 {nivel:"avancado",nome:"Pedidos Garçom → Cozinha",preco:1200,desc:"Pedido em tempo real no tablet ou TV.",extra:"marcar ou remover item em falta e envio direto do pedido à cozinha",para:"Restaurantes e lanchonetes"},
 {nivel:"avancado",nome:"Gestão completa",preco:2500,consulta:true,desc:"Pedidos, caixa, estoque e desempenho por garçom e mesa.",extra:"marcar ou remover item em falta e envio direto do pedido à cozinha",para:"Comércios que querem controlar tudo"},
 {nivel:"avancado",nome:"Sistema de agendamento",preco:null,desc:"Clientes escolhem dia e horário online.",para:"Salões, clínicas e prestadores"},
 {nivel:"avancado",nome:"Ordem de serviço (OS)",preco:null,desc:"Registro e acompanhamento de cada serviço.",para:"Oficinas e assistências técnicas"},
 {nivel:"avancado",nome:"Ferramentas sob medida",preco:null,desc:"Uma solução para o seu processo.",para:"Quem tem uma necessidade própria"}
];

/* =====================================================
   3) PROJETOS (acervo)
   Para adicionar, copie um bloco { } e troque:
   img (ex.: "imagens/foto.jpg"), titulo, desc, link
===================================================== */
const PROJETOS = [
 {img:"",titulo:"Só Pizzas",desc:"Cardápio digital com apresentação em Stories, entrega e pedido no WhatsApp.",link:"#"},
 {img:"",titulo:"Próximo projeto",desc:"Espaço reservado.",link:"#"},
 {img:"",titulo:"Próximo projeto",desc:"Espaço reservado.",link:"#"}
];

/* 4) PERGUNTAS: revise as respostas com as SUAS condições */
const FAQ = [
 ["Domínio e hospedagem estão inclusos?","Não. Eles são orçados à parte, e eu ajudo você a escolher e configurar."],
 ["Como funciona o pagamento?","Metade para começar e metade na entrega. A forma de pagamento combinamos no WhatsApp."],
 ["Qual o prazo de entrega?","Depende do projeto. Itens básicos costumam levar poucos dias; sites e sistemas têm prazo definido no orçamento."],
 ["O site funciona bem no celular?","Sim. Os projetos são pensados primeiro para o celular e depois ajustados para o computador."],
 ["Posso pedir alterações depois?","Sim. Pequenos ajustes combinados entram na entrega; mudanças maiores são orçadas."],
 ["Como funciona a manutenção de sistemas para restaurante ou loja?","Combinamos um plano de suporte para correções, atualizações e novas funções, com valor definido no orçamento."]
];

/* ===== Daqui para baixo é o funcionamento ===== */
const $ = id => document.getElementById(id);
const zap = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const reais = v => "R$ " + v.toLocaleString("pt-BR");
const rotulo = s => s.preco===null ? "Sob consulta" : s.consulta ? `Sob consulta (a partir de ${reais(s.preco)})` : (s.fixo ? "" : "A partir de ") + reais(s.preco);
document.querySelectorAll("[data-zap]").forEach(a => a.href = zap("Olá! Vi seu portfólio e quero um orçamento."));

/* DETALHES DE CADA SERVIÇO (o nome deve ser igual ao de SERVICOS)
   ordem: como funciona, o que eu faço, o que aumenta o valor, prazo */
const CURTO = "Em média, poucos dias", CONSULTA = "Sob consulta, definido no orçamento";
const DETALHES = {
 "Página de links para a bio":["A pessoa toca no link do seu perfil e escolhe para onde ir.","Página com seus botões, foto e cores.","Visual exclusivo, animações e muitas seções.",CURTO],
 "Cartão digital / QR Code":["O cliente escaneia o código e vê seus contatos.","Cartão online e o QR Code para imprimir.","Vários profissionais, galeria de fotos ou arte especial.",CURTO],
 "Cardápio ou catálogo online":["O cliente escolhe os produtos e envia o pedido no WhatsApp.","Montagem das categorias, produtos e botão de pedido.","Muitos produtos, adicionais, taxas de entrega e apresentação em Stories.",CURTO],
 "Landing page de conversão":["Uma página leva o visitante até o botão de contato.","Seções de apresentação, benefícios e chamada para ação.","Textos, animações, formulários e integrações.",CONSULTA],
 "Site institucional completo":["O visitante navega por páginas sobre o seu negócio.","Páginas de início, sobre, serviços e contato.","Mais páginas, blog ou área para você editar o conteúdo.",CONSULTA],
 "Catálogo interativo":["O cliente busca e filtra até achar o produto.","Catálogo com categorias, busca e filtros.","Grande volume de itens, variações e painel de edição.",CONSULTA],
 "Pedidos Garçom → Cozinha":["O garçom lança o pedido e ele aparece na tela da cozinha.","Telas do garçom e da cozinha, com item em falta.","Muitas telas, impressora e funcionamento sem internet.",CONSULTA],
 "Gestão completa":["Pedidos, caixa e estoque ficam ligados em um só sistema.","Pedidos, caixa, estoque e desempenho por garçom e mesa.","Vários usuários, relatórios próprios e integrações.",CONSULTA],
 "Sistema de agendamento":["O cliente escolhe um horário livre e você recebe a reserva.","Tela de horários e painel com os agendamentos.","Vários profissionais, lembretes e pagamento online.",CONSULTA],
 "Ordem de serviço (OS)":["Cada serviço é registrado e acompanhado até a entrega.","Cadastro de clientes, abertura e status das OS.","Peças, fotos, relatórios e vários usuários.",CONSULTA],
 "Ferramentas sob medida":["Entendo seu processo e transformo em uma ferramenta.","Levantamento da necessidade e a primeira versão.","Integrações, automações e regras complexas.",CONSULTA]
};
const abertos = new Set();
function detalhes(s,i){
  const d = DETALHES[s.nome];
  if(!d) return "";
  const bloco = (t,x) => `<p><strong>${t}</strong>${x}</p>`;
  return `<button class="mais" data-det="${i}" aria-expanded="${abertos.has(i)}">Ver detalhes<span>+</span></button>
    <div class="resp"><div>${bloco("Como funciona",d[0])}${bloco("O que eu faço",d[1])}${bloco("Mais útil para",s.para)}${bloco("O que aumenta o valor",d[2])}${bloco("Prazo estimado",d[3])}</div></div>`;
}

/* Serviços e Minha lista (salvos no navegador) */
const lista = new Map(); // índice do serviço -> marcado (true/false)
const NIVEIS = {basico:"Básicos",medio:"Médios",avancado:"Avançados"};
let filtro = "todos";
function mostrarServicos(){
  $("lista").innerHTML = SERVICOS.map((s,i) => filtro!=="todos" && s.nivel!==filtro ? "" : `
    <article class="card ${abertos.has(i)?"aberto":""}"><span class="selo">${NIVEIS[s.nivel]}</span><h3>${s.nome}</h3><p>${s.desc}</p>
    <span class="para">Para: ${s.para}</span>
    <span class="incluso">Incluso: adaptado ao celular, botões de contato${s.extra ? ", "+s.extra : ""}</span>
    <div class="preco">${rotulo(s)}</div>
    ${detalhes(s,i)}
    <button class="add ${lista.has(i)?"on":""}" data-i="${i}" aria-pressed="${lista.has(i)}">${lista.has(i)?"Na lista (toque para remover)":"Adicionar à Minha lista"}</button>
    ${lista.has(i)?'<a class="atalho" href="#minha-lista">Ir para Minha lista ›</a>':""}</article>`).join("");
}
function mostrarLista(){
  $("itensLista").innerHTML = lista.size ? [...lista].map(([i,m]) => `<div class="item">
    <input type="checkbox" id="c${i}" data-i="${i}" ${m?"checked":""}>
    <label for="c${i}">${SERVICOS[i].nome}<small>${rotulo(SERVICOS[i])}</small></label>
    <button class="pilula" data-tirar="${i}">Remover</button></div>`).join("")
    : `<p style="margin-bottom:16px">Sua lista está vazia.</p><p><a class="btn alt" href="#servicos">Ver serviços</a></p>`;
  $("limpar").hidden = !lista.size;
  resumir();
}
const CHAVE = "portfolio-lista";
function salvar(){ // guarda pelo nome, para não trocar itens se a ordem mudar
  try{ localStorage.setItem(CHAVE, JSON.stringify({itens:[...lista].map(([i,m]) => [SERVICOS[i].nome,m]), contexto:$("contexto").value})); }catch(e){}
}
function carregar(){
  try{
    const d = JSON.parse(localStorage.getItem(CHAVE));
    if(!d) return;
    d.itens.forEach(([nome,m]) => { const i = SERVICOS.findIndex(s => s.nome===nome); if(i>=0) lista.set(i,m); });
    $("contexto").value = d.contexto || "";
  }catch(e){}
}
const marcados = () => [...lista].filter(([,m]) => m).map(([i]) => SERVICOS[i]);
function resumir(){
  const sel = marcados();
  const soma = sel.reduce((t,s) => t+(s.preco||0), 0);
  const consulta = sel.some(s => s.preco===null);
  $("resumo").textContent = `Itens marcados: ${sel.length}` +
    (soma ? `. Estimativa inicial: a partir de ${reais(soma)}` : "") +
    (consulta ? (soma ? " + itens sob consulta" : ". Itens sob consulta") : "");
  $("orcar").disabled = !sel.length;
  $("orcar").style.opacity = sel.length ? 1 : .4;
  $("revisao").hidden = true; // a lista mudou: gerar a mensagem de novo
  salvar();
  document.querySelectorAll(".conta").forEach(c => c.textContent = lista.size || "");
}
const atualizar = () => { mostrarServicos(); mostrarLista(); };
$("filtros").innerHTML = [["todos","Todos"],["basico","Básicos"],["medio","Médios / Sites"],["avancado","Avançados / Sistemas"]]
  .map(([v,n]) => `<button data-f="${v}" class="${v==="todos"?"on":""}">${n}</button>`).join("");
function filtrar(v){
  filtro = v;
  [...$("filtros").children].forEach(b => b.classList.toggle("on", b.dataset.f===v));
  mostrarServicos();
}
$("filtros").onclick = e => { if(e.target.dataset.f) filtrar(e.target.dataset.f); };
$("lista").onclick = e => {
  const det = e.target.closest("[data-det]");
  if(det){ // abre ou fecha sem redesenhar os cards
    const n = +det.dataset.det, aberto = det.parentElement.classList.toggle("aberto");
    aberto ? abertos.add(n) : abertos.delete(n);
    det.setAttribute("aria-expanded", aberto); return;
  }
  const i = e.target.dataset.i;
  if(i === undefined) return;
  lista.has(+i) ? lista.delete(+i) : lista.set(+i, true);
  atualizar();
};
$("itensLista").onchange = e => { lista.set(+e.target.dataset.i, e.target.checked); resumir(); };
$("itensLista").onclick = e => {
  const i = e.target.dataset.tirar;
  if(i === undefined) return;
  lista.delete(+i); atualizar();
};
$("limpar").onclick = () => { lista.clear(); atualizar(); };

/* Revisão da mensagem */
$("contexto").oninput = () => { $("revisao").hidden = true; salvar(); };
$("orcar").onclick = () => {
  const ctx = $("contexto").value.trim();
  $("mensagem").value = `Olá! Gostaria de fazer um orçamento para: ${marcados().map(s => s.nome).join(", ")}.` +
    (ctx ? `\n\nSobre mim e meu negócio: ${ctx}` : "");
  $("copiar").textContent = "Copiar mensagem";
  $("revisao").hidden = false;
  $("revisao").scrollIntoView({block:"nearest"});
};
$("mensagem").oninput = () => $("copiar").textContent = "Copiar mensagem";
$("copiar").onclick = async () => {
  let ok = true;
  try{ await navigator.clipboard.writeText($("mensagem").value); }
  catch(e){ $("mensagem").select(); ok = document.execCommand("copy"); }
  $("copiar").textContent = ok ? "Copiado!" : "Selecione e copie o texto";
};
$("abrirZap").onclick = () => $("abrirZap").href = zap($("mensagem").value);
carregar();
atualizar();

/* Níveis expansíveis: [chave, exemplos] */
$("niveis").innerHTML = [
 ["basico",["Links para a bio","Cartão digital / QR Code","Cardápio online"]],
 ["medio",["Landing page","Site institucional","Catálogo interativo"]],
 ["avancado",["Pedidos garçom → cozinha","Gestão, estoque e caixa","Agendamento e ordem de serviço"]]
].map(([n,ex]) => `<div class="nivel"><button aria-expanded="false">${NIVEIS[n]}<span>+</span></button>
  <div class="resp"><div><div class="dentro"><ul>${ex.map(x => `<li>${x}</li>`).join("")}</ul>
  <strong class="preco">A partir de ${reais(Math.min(...SERVICOS.filter(s => s.nivel===n && s.preco).map(s => s.preco)))}</strong>
  <a class="btn" href="#servicos" data-nivel="${n}">Ver todos deste nível</a></div></div></div></div>`).join("");
$("niveis").onclick = e => {
  const b = e.target.closest("button");
  if(b) b.setAttribute("aria-expanded", b.parentElement.classList.toggle("on"));
};
$("flutua").href = `https://wa.me/${WHATSAPP}`;

/* QR ilustrativo da abertura (não é um código real) */
let q = "";
for(let y=0;y<21;y++) for(let x=0;x<21;x++){
  const canto = (x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12);
  if(!canto && (x*7+y*11+x*y)%5<2) q += `M${x} ${y}h1v1h-1z`;
}
$("qr").innerHTML = `<path d="${q}M0 0h7v7H0zM1 1v5h5V1zM2 2h3v3H2zM14 0h7v7h-7zM15 1v5h5V1zM16 2h3v3h-3zM0 14h7v7H0zM1 15v5h5v-5zM2 16h3v3H2z" fill="#09090b" fill-rule="evenodd"/>`;

const _O = 3;

/* Galeria */
$("galeria").innerHTML = PROJETOS.map(p => `
  <article class="card">
    <div class="capa">${p.img ? `<img src="${p.img}" alt="${p.titulo}" loading="lazy">` : "Imagem do projeto"}</div>
    <h3>${p.titulo}</h3><p>${p.desc}</p>
    ${p.link !== "#" ? `<a class="btn alt" href="${p.link}" target="_blank" rel="noopener">Abrir projeto</a>` : `<span class="para">Link em breve</span>`}
  </article>`).join("");

/* FAQ */
$("perguntas").innerHTML = FAQ.map(([q,r]) => `<div class="faq"><button aria-expanded="false">${q}<span>+</span></button><div class="resp"><div><p>${r}</p></div></div></div>`).join("");
$("perguntas").onclick = e => {
  const b = e.target.closest("button");
  if(b) b.setAttribute("aria-expanded", b.parentElement.classList.toggle("on"));
};

/* Alterna entre página principal, serviços e Minha lista */
function rota(){
  const alvo = location.hash.slice(1), outra = alvo==="servicos" || alvo==="minha-lista";
  $("v-inicio").hidden = outra;
  $("servicos").hidden = alvo!=="servicos";
  $("minha-lista").hidden = alvo!=="minha-lista";
  if(outra) scrollTo({top:0,behavior:"instant"});
  else if(alvo) document.getElementById(alvo)?.scrollIntoView();
}
addEventListener("hashchange", rota);
rota();
document.addEventListener("click", e => {
  const a = e.target.closest('a[href="#servicos"]');
  if(a) filtrar(a.dataset.nivel || "todos");
});

/* Logo: volta ao início ou sobe ao topo */
$("marca").onclick = e => {
  e.preventDefault();
  if($("v-inicio").hidden) location.hash = "inicio";
  else scrollTo({top:0,behavior:"smooth"});
};
if(ICONE_WHATSAPP) $("flutua").innerHTML = ICONE_WHATSAPP;

/* Menu hambúrguer */
function menu(abrirMenu){ $("menu").hidden = !abrirMenu; $("hamb").setAttribute("aria-expanded", abrirMenu); }
$("hamb").onclick = () => menu($("menu").hidden);
$("menu").addEventListener("click", e => { if(e.target.closest("a,button")) menu(false); });
document.addEventListener("click", e => { if(!e.target.closest("header")) menu(false); });
document.addEventListener("keydown", e => { if(e.key==="Escape") menu(false); });

/* 5) SLIDES: fundo, cor do texto, desenho (SVG), título, texto e cards */
const SLIDES = [
 ["linear-gradient(165deg,#e50f2a,#09090b 85%)","#fff",'<path d="M40 25 10 60l30 35M80 25l30 35-30 35M70 15 50 105"/>',"Sites e sistemas para o seu negócio","Eu crio a solução web que você precisa.",[]],
 ["linear-gradient(165deg,#c2410c,#09090b 85%)","#fff",'<circle cx="25" cy="90" r="15"/><rect x="45" y="50" width="30" height="55"/><path d="M85 105V15h30v90"/>',"Do simples ao completo","Para cada momento do negócio.",["Divulgar","Vender","Organizar"]],
 ["linear-gradient(165deg,#8f0d1c,#111114 85%)","#fff",'<rect x="30" y="8" width="60" height="104" rx="10"/><path d="M45 35h30M45 60h30M45 85h30"/>',"Serviços básicos","Rápidos e acessíveis.",["Página de links para a bio","Cartão digital com QR Code","Cardápio com pedido no WhatsApp"]],
 ["linear-gradient(165deg,#d9480f,#2a0a08 85%)","#fff",'<rect x="8" y="18" width="104" height="84"/><path d="M8 40h104M50 40v62"/>',"Serviços médios","Sites profissionais.",["Landing page de conversão","Site institucional completo","Catálogo interativo"]],
 ["linear-gradient(165deg,#b3071f,#09090b 85%)","#fff",'<circle cx="60" cy="22" r="14"/><circle cx="22" cy="92" r="14"/><circle cx="98" cy="92" r="14"/><path d="M52 34 30 79M68 34l22 45M36 92h48"/>',"Serviços avançados","Sistemas sob medida.",["1. O garçom envia o pedido da mesa","2. A cozinha recebe na hora","3. Item em falta? Marque ou remova","Também: gestão, estoque, caixa, agendamento e OS"]],
 ["linear-gradient(165deg,#e50f2a,#c2410c 85%)","#fff",'<circle cx="60" cy="60" r="50"/><path d="m35 62 17 17 34-36"/>',"Vamos começar?","Escolha, alinhe comigo e receba funcionando.",[]]
];
const DURACAO = 6500; // milissegundos por slide
$("barras").innerHTML = SLIDES.map(() => "<i><b></b></i>").join("");
$("slides").innerHTML = SLIDES.map(([fundo,cor,desenho,t,txt,cards],i) => `<div class="slide" style="--fundo:${fundo};--cor:${cor}">
  <svg viewBox="0 0 120 120" aria-hidden="true">${desenho}</svg><h2>${t}</h2><p>${txt}</p>
  ${cards.map(c => `<div class="mini">${c}</div>`).join("")}
  ${i===SLIDES.length-1 ? `<button class="btn" id="irServicos">Ver serviços</button><a class="btn zap" target="_blank" rel="noopener" href="${zap("Olá! Vi seu portfólio e quero um orçamento.")}">Chamar no WhatsApp</a>` : ""}
</div>`).join("");

const slides = document.querySelectorAll(".slide"), barras = document.querySelectorAll(".barras b");
let atual = 0, tempo = 0, pausado = false, antes = 0, quadro, inicioX = null;
function ir(n){
  if(n >= slides.length){ fechar(); return; } // passou do último: fecha
  atual = Math.max(n,0); tempo = 0;
  slides.forEach((s,i) => s.classList.toggle("on", i===atual));
  barras.forEach((b,i) => b.style.width = i<atual ? "100%" : "0");
}
function animar(agora){
  if(!pausado) tempo += Math.max(0, Math.min(agora-antes, 100));
  antes = agora;
  barras[atual].style.width = Math.min(tempo/DURACAO*100, 100) + "%";
  if(tempo >= DURACAO) ir(atual+1);
  if($("stories").hidden) return;
  quadro = requestAnimationFrame(animar);
}
function abrir(){
  $("stories").hidden = false; document.body.style.overflow = "hidden";
  ir(0); pausado = false; antes = performance.now();
  cancelAnimationFrame(quadro); quadro = requestAnimationFrame(animar);
}
function fechar(){
  $("stories").hidden = true; document.body.style.overflow = "";
  cancelAnimationFrame(quadro);
}
$("rever").onclick = $("rever2").onclick = abrir;
$("pular").onclick = fechar;
$("irServicos").onclick = () => { fechar(); location.hash = "servicos"; };
$("ant").onclick = () => ir(atual-1);
$("prox").onclick = () => ir(atual+1);
/* Segurar pausa, arrastar troca de slide */
$("palco").addEventListener("pointerdown", e => {
  if(e.target.closest("button,a")) return;
  inicioX = e.clientX; pausado = true;
  $("palco").setPointerCapture(e.pointerId);
});
function soltar(e){
  if(inicioX === null) return;
  const d = e.clientX - inicioX;
  if(e.type === "pointerup" && Math.abs(d) > 50) ir(atual + (d<0 ? 1 : -1));
  inicioX = null; pausado = false;
}
$("palco").addEventListener("pointerup", soltar);
$("palco").addEventListener("pointercancel", soltar);
document.addEventListener("keydown", e => {
  if($("stories").hidden) return;
  if(e.key === "ArrowRight") ir(atual+1);
  if(e.key === "ArrowLeft") ir(atual-1);
  if(e.key === "Escape") fechar();
});
const _T = 2;
