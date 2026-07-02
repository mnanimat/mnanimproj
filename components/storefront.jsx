"use client";

import { useEffect, useMemo, useState } from "react";

const products = [
  { id:"formula-r1", category:"formula", name:"Formula R1 Concept", price:18900, badge:"Engenharia conceitual", image:"/images/formula.svg", description:"Conceito visual de monoposto para apresentação, simulação e desenvolvimento de identidade.", features:["Design aerodinâmico", "Apresentação 3D", "Projeto sob consulta"] },
  { id:"kart-cross", category:"veiculos", name:"Kart Cross MN X1", price:12900, badge:"Off-road", image:"/images/kart.svg", description:"Conceito de veículo tubular para experiências recreativas, prototipagem e comunicação comercial.", features:["Chassi conceitual", "Visual robusto", "Personalização"] },
  { id:"moto-eletrica", category:"veiculos", name:"Moto Elétrica E-Flux", price:17400, badge:"Mobilidade elétrica", image:"/images/moto.svg", description:"Solução conceitual de mobilidade urbana com linguagem tecnológica e baixo impacto visual.", features:["Propulsão elétrica", "Painel digital", "Design urbano"] },
  { id:"jet-250", category:"aeronaves", name:"Jet 250 Experience", price:89000, badge:"Aviação", image:"/images/jet.svg", description:"Visualização premium de aeronave executiva para campanhas, apresentações e experiências digitais.", features:["Renderização premium", "Interior configurável", "Experiência web"] },
  { id:"cargo-amr", category:"robotica", name:"Cargo AMR", price:22500, badge:"Robótica autônoma", image:"/images/robot.svg", description:"Robô móvel conceitual para logística, demonstrações industriais e automação de ambientes.", features:["Navegação autônoma", "Carga modular", "Painel de operação"] },
  { id:"mn-launch", category:"aeroespacial", name:"MN Launch", price:49000, badge:"Aeroespacial", image:"/images/rocket.svg", description:"Plataforma visual para educação, comunicação técnica e apresentações do setor aeroespacial.", features:["Visualização de missão", "Conteúdo educativo", "Apresentação interativa"] },
  { id:"camiseta-tech", category:"vestuario", name:"Camiseta Tech Personalizada", price:89.9, badge:"Personalizável", image:"/images/shirt.svg", description:"Peça personalizada para equipes, empresas, eventos e marcas com visual profissional.", features:["Arte personalizada", "Vários tamanhos", "Produção sob demanda"] },
  { id:"polo-premium", category:"vestuario", name:"Polo Premium Equipe", price:139.9, badge:"Uniformes", image:"/images/polo.svg", description:"Camisa polo personalizada para atendimento, equipes técnicas e identidade corporativa.", features:["Bordado ou estampa", "Modelagem profissional", "Cores configuráveis"] },
];

const categoryLabels = {
  all:"Todos", formula:"Fórmula", veiculos:"Veículos", aeronaves:"Aeronaves", robotica:"Robótica", aeroespacial:"Aeroespacial", vestuario:"Vestuário"
};

const money = value => new Intl.NumberFormat("pt-BR", { style:"currency", currency:"BRL" }).format(value);
const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function Storefront() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [notice, setNotice] = useState("");
  const [custom, setCustom] = useState({ model:"Camiseta", size:"M", color:"Preto", text:"MN Animat" });

  useEffect(() => {
    try { setCart(JSON.parse(localStorage.getItem("mnanimat-cart") || "[]")); } catch { setCart([]); }
  }, []);
  useEffect(() => { localStorage.setItem("mnanimat-cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => {
    document.body.style.overflow = cartOpen || selected || menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [cartOpen, selected, menuOpen]);
  useEffect(() => {
    if (!notice) return;
    const id = setTimeout(() => setNotice(""), 2600);
    return () => clearTimeout(id);
  }, [notice]);

  const visible = useMemo(() => {
    const q = normalize(search.trim());
    return products.filter(p => (filter === "all" || p.category === filter) && (!q || normalize(`${p.name} ${p.description} ${p.features.join(" ")}`).includes(q)));
  }, [filter, search]);
  const count = cart.reduce((sum,item) => sum + item.quantity, 0);
  const total = cart.reduce((sum,item) => sum + item.price * item.quantity, 0);

  function add(product, customization) {
    const key = customization ? `${product.id}-${Date.now()}` : product.id;
    setCart(current => {
      if (!customization) {
        const exists = current.find(i => i.key === key);
        if (exists) return current.map(i => i.key === key ? {...i, quantity:i.quantity + 1} : i);
      }
      return [...current, {...product, key, quantity:1, customization}];
    });
    setNotice(`${product.name} adicionado ao carrinho.`);
  }
  function changeQty(key, delta) {
    setCart(current => current.map(i => i.key === key ? {...i, quantity:i.quantity + delta} : i).filter(i => i.quantity > 0));
  }
  function goCategory(category) {
    setFilter(category); setMenuOpen(false);
    document.getElementById("catalogo")?.scrollIntoView({behavior:"smooth"});
  }
  function whatsappCheckout() {
    if (!cart.length) { setNotice("O carrinho está vazio."); return; }
    const lines = cart.map(i => `• ${i.quantity}x ${i.name} — ${money(i.price * i.quantity)}${i.customization ? ` (${Object.values(i.customization).join(", ")})` : ""}`);
    const text = encodeURIComponent(`Olá! Quero solicitar este pedido na MN Animat:\n\n${lines.join("\n")}\n\nTotal estimado: ${money(total)}\n\nPode confirmar escopo, prazo, frete e valor final?`);
    window.open(`https://wa.me/5575982321124?text=${text}`, "_blank", "noopener,noreferrer");
  }

  return <div className="site-shell">
    <div className="announcement">Produtos autorais • engenharia conceitual • personalização premium <a href="https://mnanimat.xyz">mnanimat.xyz ↗</a></div>
    <header className="header">
      <a className="brand" href="#inicio" aria-label="MN Animat início"><span className="brand-mark">MN</span><span><strong>MN Animat</strong><small>creative technology</small></span></a>
      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        <a href="#inicio" onClick={()=>setMenuOpen(false)}>Início</a><a href="#universos" onClick={()=>setMenuOpen(false)}>Universos</a><a href="#catalogo" onClick={()=>setMenuOpen(false)}>Catálogo</a><a href="#studio" onClick={()=>setMenuOpen(false)}>Studio</a><a href="#contato" onClick={()=>setMenuOpen(false)}>Contato</a>
      </nav>
      <div className="header-actions"><button className="icon-btn menu-btn" onClick={()=>setMenuOpen(v=>!v)} aria-label="Abrir menu">☰</button><button className="cart-button" onClick={()=>setCartOpen(true)}>Carrinho <span>{count}</span></button></div>
    </header>

    <main>
      <section className="hero" id="inicio">
        <div className="hero-copy reveal"><span className="eyebrow">Marketplace criativo + engenharia</span><h1>Tecnologia que <em>move o futuro.</em></h1><p>Uma experiência premium para apresentar produtos, conceitos e soluções em mobilidade, robótica, aeroespacial e vestuário personalizado.</p><div className="hero-actions"><a className="button primary" href="#catalogo">Conhecer produtos →</a><a className="button ghost" href="#studio">Personalizar vestuário</a></div><div className="hero-metrics"><span><strong>100%</strong> responsivo</span><span><strong>8</strong> soluções iniciais</span><span><strong>24h</strong> para responder</span></div></div>
        <div className="hero-visual reveal"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><img src="/images/kart.svg" alt="Conceito de kart cross MN Animat"/><div className="floating-card top"><small>DESTAQUE</small><strong>Kart Cross MN X1</strong><span>Visual conceitual premium</span></div><div className="floating-card bottom"><small>EXPERIÊNCIA</small><strong>Design + tecnologia</strong></div></div>
      </section>

      <section className="brand-rail"><div>FÓRMULA • KART CROSS • MOBILIDADE ELÉTRICA • AVIÕES • ROBÓTICA AUTÔNOMA • AEROESPACIAL • VESTUÁRIO •</div></section>

      <section className="section" id="universos"><SectionTitle kicker="Explore possibilidades" title="Universos que conectam criatividade e tecnologia" text="Escolha uma área para filtrar o catálogo e encontrar a solução ideal."/><div className="universe-grid">{Object.entries(categoryLabels).filter(([k])=>k!=="all").map(([key,label],i)=><button key={key} className={`universe universe-${i+1}`} onClick={()=>goCategory(key)}><span>0{i+1}</span><h3>{label}</h3><p>{universeText[key]}</p><b>Explorar →</b></button>)}</div></section>

      <section className="section catalog" id="catalogo"><SectionTitle kicker="Catálogo MN" title="Produtos e projetos em destaque" text="Use a busca e os filtros. Os preços são estimativas iniciais e podem mudar conforme personalização, fabricação e entrega."/><div className="catalog-tools"><label className="search"><span>⌕</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar produto, robô, kart, camiseta..."/></label><span className="result-count">{visible.length} resultado(s)</span></div><div className="filters">{Object.entries(categoryLabels).map(([key,label])=><button key={key} className={filter===key?"active":""} onClick={()=>setFilter(key)}>{label}</button>)}</div><div className="product-grid">{visible.map(p=><article className="product-card" key={p.id}><div className="product-image"><span className="badge">{p.badge}</span><img src={p.image} alt={p.name}/></div><div className="product-content"><small>{categoryLabels[p.category]}</small><h3>{p.name}</h3><p>{p.description}</p><ul>{p.features.map(f=><li key={f}>✓ {f}</li>)}</ul><div className="price-row"><strong>{money(p.price)}</strong><span>a partir de</span></div><div className="card-actions"><button className="button primary small" onClick={()=>add(p)}>Adicionar</button><button className="button ghost small" onClick={()=>setSelected(p)}>Detalhes</button></div></div></article>)}</div>{!visible.length&&<div className="empty"><h3>Nenhum produto encontrado</h3><p>Tente outro termo ou escolha “Todos”.</p></div>}</section>

      <section className="section studio" id="studio"><div className="studio-preview"><div className="shirt-preview" style={{'--shirt-color': colorMap[custom.color] || '#111'}}><img src="/images/shirt.svg" alt="Prévia de camiseta personalizada"/><strong>{custom.text || "Sua arte"}</strong></div></div><div className="studio-copy"><span className="eyebrow">MN Custom Studio</span><h2>Personalize seu vestuário em poucos passos</h2><p>Configure uma prévia básica e envie o pedido para avaliação. A arte final, técnica de impressão e prazo são confirmados antes da produção.</p><div className="form-grid"><label>Modelo<select value={custom.model} onChange={e=>setCustom({...custom,model:e.target.value})}><option>Camiseta</option><option>Polo</option><option>Moletom</option><option>Uniforme</option></select></label><label>Tamanho<select value={custom.size} onChange={e=>setCustom({...custom,size:e.target.value})}><option>PP</option><option>P</option><option>M</option><option>G</option><option>GG</option><option>XGG</option></select></label><label>Cor<select value={custom.color} onChange={e=>setCustom({...custom,color:e.target.value})}>{Object.keys(colorMap).map(c=><option key={c}>{c}</option>)}</select></label><label>Texto<input maxLength="24" value={custom.text} onChange={e=>setCustom({...custom,text:e.target.value})}/></label></div><button className="button primary" onClick={()=>add(products.find(p=>p.id==='camiseta-tech'), custom)}>Adicionar personalização →</button></div></section>

      <section className="section advantages"><SectionTitle kicker="Base profissional" title="Uma experiência pronta para crescer" text="A versão corrigida prioriza estabilidade, desempenho e facilidade de manutenção."/><div className="advantage-grid">{advantages.map((a,i)=><article key={a.title}><span>{a.icon}</span><small>0{i+1}</small><h3>{a.title}</h3><p>{a.text}</p></article>)}</div></section>

      <section className="contact" id="contato"><div><span className="eyebrow">Vamos criar</span><h2>Tem uma ideia para produto, site ou experiência digital?</h2><p>Converse com a MN Animat para transformar o conceito em uma apresentação clara, bonita e comercial.</p></div><div className="contact-actions"><a className="button primary" href="https://wa.me/5575982321124" target="_blank" rel="noreferrer">Falar no WhatsApp →</a><a className="button ghost" href="mailto:mnanimat@gmail.com">mnanimat@gmail.com</a></div></section>
    </main>

    <footer><a className="brand" href="#inicio"><span className="brand-mark">MN</span><span><strong>MN Animat</strong><small>creative technology</small></span></a><p>Design, tecnologia, produtos e experiências digitais.</p><div><a href="https://github.com/mnanimat" target="_blank" rel="noreferrer">GitHub</a><a href="https://mnanimat.xyz" target="_blank" rel="noreferrer">Portfólio</a><a href="mailto:mnanimat@gmail.com">E-mail</a></div><small>© 2026 MN Animat. Todos os direitos reservados.</small></footer>

    {cartOpen && <div className="overlay" onMouseDown={()=>setCartOpen(false)}><aside className="drawer" onMouseDown={e=>e.stopPropagation()}><div className="modal-head"><div><small>SEU PEDIDO</small><h2>Carrinho</h2></div><button onClick={()=>setCartOpen(false)}>×</button></div><div className="cart-list">{cart.map(item=><div className="cart-item" key={item.key}><img src={item.image} alt=""/><div><strong>{item.name}</strong><small>{item.customization ? Object.values(item.customization).join(" • ") : item.badge}</small><span>{money(item.price * item.quantity)}</span><div className="qty"><button onClick={()=>changeQty(item.key,-1)}>−</button><b>{item.quantity}</b><button onClick={()=>changeQty(item.key,1)}>+</button></div></div></div>)}{!cart.length&&<div className="empty"><h3>Seu carrinho está vazio</h3><p>Explore o catálogo e adicione um produto.</p></div>}</div><div className="cart-total"><span>Total estimado</span><strong>{money(total)}</strong><button className="button primary" onClick={whatsappCheckout}>Solicitar pelo WhatsApp →</button></div></aside></div>}

    {selected && <div className="overlay center" onMouseDown={()=>setSelected(null)}><div className="product-modal" onMouseDown={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)}>×</button><div className="modal-image"><img src={selected.image} alt={selected.name}/></div><div className="modal-copy"><span className="eyebrow">{categoryLabels[selected.category]}</span><h2>{selected.name}</h2><p>{selected.description}</p><ul>{selected.features.map(f=><li key={f}>✓ {f}</li>)}</ul><strong className="modal-price">{money(selected.price)}</strong><p className="disclaimer">Valor inicial de referência. O orçamento final depende do escopo, especificações, materiais e logística.</p><button className="button primary" onClick={()=>{add(selected);setSelected(null)}}>Adicionar ao carrinho →</button></div></div></div>}
    {notice && <div className="toast">✓ {notice}</div>}
  </div>;
}

function SectionTitle({kicker,title,text}) { return <div className="section-title"><span className="eyebrow">{kicker}</span><h2>{title}</h2><p>{text}</p></div>; }

const universeText = { formula:"Performance, aerodinâmica e apresentação.", veiculos:"Mobilidade, off-road e conceitos elétricos.", aeronaves:"Aviação executiva e experiências visuais.", robotica:"Automação residencial, industrial e logística.", aeroespacial:"Educação, comunicação e exploração.", vestuario:"Uniformes e peças personalizadas." };
const colorMap = { Preto:"#111111", Branco:"#e9e9e9", Laranja:"#ff5a00", Azul:"#1e5eff", Verde:"#1b8b52", Vinho:"#6f1736" };
const advantages = [
  {icon:"◈",title:"Instalação estável",text:"Registro público do npm, Node fixado e instalação sem o lockfile contaminado."},
  {icon:"⚡",title:"Desempenho",text:"Sem bibliotecas de animação ou ícones desnecessários; menos pacotes e menos risco."},
  {icon:"⌁",title:"Responsivo",text:"Interface adaptada para celular, tablet e desktop com navegação acessível."},
  {icon:"▣",title:"Pronto para evoluir",text:"Estrutura limpa para integrar pagamentos, banco de dados e painel administrativo."}
];
