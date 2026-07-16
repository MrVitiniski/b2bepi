const WHATSAPP_NUMBER = "5548991998998";
const CART_KEY = "b2b_cart_v1";

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
}

const PRODUTOS = [
   {
    id: "p1",
    cat: "cabeca",
    nome: "Capacete Classe A e B H700 com Carneira de Ajuste Fácil e Jugular - 3M | CA - 29638",
    preco: 69.9,
    img: "img/produtos/capacete1_verde.jpg",
    cores: ["Branco", "Azul", "Verde", "Marrom", "Cinza"],
    descricao: "Capacete de segurança com excelente resistência para uso industrial."
  },
{
    id: "p2",
    cat: "cabeca",
    nome: "Capacete Classe A e B com Carneira - Camper | CA - 34414",
    preco: 24.9,
    img: "img/produtos/capacete1_camper.jpg",
    cores: ["Branco", "Azul", "Amarelo","Cinza"],
    descricao: "Capacete de segurança classe B com excelente resistência para uso industrial."
  },
  {
    id: "p3",
    cat: "cabeca",
    nome: "Jugular Para Capacete - Camper",
    preco: 4.5,
    img: "img/produtos/jugular_camper.jpg",
    descricao: "Jugular fabricada em tecido elástico de látex e poliéster com presilhas em plástico rígido."
  },
  {
    id: "p4",
    cat: "cabeca",
    nome: "Carneira Suspensão Plástica para Capacete - Camper",
    preco: 9.9,
    img: "img/produtos/carneira_camper.jpg",
    descricao: "Carneira de suspensão plástica para capacete, proporcionando conforto e ajuste adequado."
  },
  {
    id: "p5",
    cat: "cabeca",
    nome: "Carneira Suspensão Ajuste Fácil de 4 Pontas para Capacete H700 - 3M",
    preco: 49.9,
    img: "img/produtos/carneira_3m.jpg",
    descricao: "Suspensão simples, em tecido, com quatro pontos de fixação, distribuindo de forma mais eficiente as forças em caso de impacto, assim como o peso do capacete na cabeça, aumentando a sensação de conforto."
  },
//---------------OLHOS----------------//
  {
    id: "p6",
    cat: "olhos",
    nome: "Óculos Summer Incolor ",
    preco: 3.75,
    img: "img/produtos/oculos_summerinc.jpg",
    descricao: "Óculos de proteção incolor WPS0254 - Delta Plus | CA - 19176"
  },
{
    id: "p7",
    cat: "olhos",
    nome: "Óculos Summer Cinza",
    preco: 3.75,
    img: "img/produtos/oculos_summercinza.jpg",
    descricao: "Óculos de proteção cinza WPS0254 - Delta Plus | CA - 19176"
  },
  {
    id: "p8",
    cat: "olhos",
    nome: "Óculos Sky Incolor",
    preco: 4.5,
    img: "img/produtos/oculosskyinc.jpg",
    descricao: "Óculos Sky Incolor WPS0206 - Delta Plus | CA - 39878."
  },
  {
    id: "p9",
    cat: "olhos",
    nome: "Óculos Sky Cinza",
    preco: 4.5,
    img: "img/produtos/oculosskycinza.jpg",
    descricao: "Óculos Sky Cinza WPS0203 - Delta Plus | CA - 39878."
  },
//----------------------AUDITIVA----------------//
  {
    id: "p10",
    cat: "auditiva",
    nome: "Protetor Auricular 19 Decibéis (50 Pares)",
    preco: 235.9,
    img: "img/produtos/protetorplug1.jpg",
    descricao: "Protetor Auricular Pomp Plus 19 Decibéis - 3M | CA - 5745 ."
  },
  {
    id: "p11",
    cat: "auditiva",
    nome: "Protetor Auricular 16 Decibéis  (50 Pares)",
    preco: 170.40,
    img: "img/produtos/protetorplug2.jpg",
    descricao: "Protetor Auricular de Elastômero com Cordão 1290 16 Decibéis - 3M | CA - 9584."
  },
  {
    id: "p12",
    cat: "auditiva",
    nome: "Protetor Auricular Moldável (50 Pares)",
    preco: 177.55,
    img: "img/produtos/moldavel1.jpg",
    descricao: "Protetor Auricular Moldável 1110 com Cordão 16 Decibéis - 3M | CA - 5674."
  },
  {
    id: "p13",
    cat: "auditiva",
    nome: "Protetor Auricular (200 Pares)",
    preco: 257.9,
    img: "img/produtos/moldavel2.jpg",
    descricao: "Protetor Auricular Moldável 1100 16 Decibéis - 3M  | CA - 5674."
  },
  {
    id: "p14",
    cat: "auditiva",
    nome: "Abafador Conchar 3M",
    preco: 95.9,
    img: "img/produtos/abafador3m1.jpg",
    descricao: "Abafador Concha Pomp Muffler 20 Decibéis - 3M | CA - 14235."
  },
  {
    id: "p15",
    cat: "auditiva",
    nome: "Abafador Concha Delta Plus",
    preco: 45.9,
    img: "img/produtos/abafadordelta.jpg",
    descricao: "Abafador Concha SPA3 Blue SPA3BL 17 Decibéis - Delta Plus | CA - 34964."
  },
  {
    id: "p16",
    cat: "auditiva",
    nome: "Abafador Concha Acoplável 3M",
    preco: 124.9,
    img: "img/produtos/abafador3macoplavel.jpg",
    descricao: "Abafador Concha Acoplável 18 Decibéis - 3M | CA - 33835."
  },
  {
    id: "p17",
    cat: "auditiva",
    nome: "Abafador Concha Acoplável Camper",
    preco: 69.9,
    img: "img/produtos/abafadorcamperacoplavel.jpg",
    descricao: "Abafador Concha Acoplável Inter Pro 17 Decibéis - Camper | CA - 51179."
  },
  {
    id: "p18",
    cat: "auditiva",
    nome: "Kit Reposição Pomp Muffler - 3M",
    preco: 45.9,
    img: "img/produtos/kitalmofada3m.jpg",
    descricao: "Kit de reposição do protetor auditivo Pomp Muffler, Almofada externa e espuma interna."
  },

  //----------------------MAOS----------------//
  {
    id: "p19",
    cat: "maos",
    nome: "Luva de Poliamida (12 Pares) ",
    preco: 34.9,
    img: "img/produtos/luvapoliamidavolk.jpg",
    descricao: "Luva de Poliamida Tátil Smart - Volk (12 Pares) | CA - 46932."
  },
  {
    id: "p20",
    cat: "maos",
    nome: "Luva de Poliamida com Banho Nitrílico (12 Pares)",
    preco: 119.9,
    img: "img/produtos/luvapoliamidavolk2.jpg",
    descricao: "Luva de Poliamida com Banho Nitrílico Nitril Full - Volk   | CA - 25280."
  },
  {
    id: "p21",
    cat: "maos",
    nome: "Luva de Raspa Petroleira (10 Pares)",
    preco: 119.9,
    img: "img/produtos/luvaraspa.jpg",
    descricao: "Luva de Raspa Petroleira com Punho de 7 cm - Arclan (10 Pares) | CA - 31262."
  },
  {
    id: "p22",
    cat: "maos",
    nome: "Luva de Raspa (10 Pares)",
    preco: 179.9,
    img: "img/produtos/luvaraspa20cm.jpg",
    descricao: "Luva de Raspa com Punho de 20 cm - Arclan (10 Pares) | CA - 31262."
  },
  {
    id: "p23",
    cat: "maos",
    nome: "Luva de Raspa (10 Pares)",
    preco: 162.9,
    img: "img/produtos/luvaraspa15cm.jpg",
    descricao: "Luva de Raspa com Punho de 15 cm - Arclan (10 Pares) | CA - 31262."
  },
  {
    id: "p24",
    cat: "maos",
    nome: "Luva de Látex Multiuso Volk (12 Pares)",
    preco: 54.9,
    img: "img/produtos/luvalatex.jpg",
    descricao: "Luva de Látex Multiuso Amarela - Volk (12 Pares) | CA - 10695 / 45629."
  },

  //----------------------PES----------------//
  {
    id: "p25",
    cat: "pes",
    nome: "Botina com Bico de PVC ",
    preco: 69.9,
    img: "img/produtos/botina1.jpg",
    tamanhos: ["35","36","37","38","39","40","41","42"],
    descricao: "Botina Bidensidade com Bico de PVC - Cartom | CA - 15081."
  },
  {
    id: "p26",
    cat: "pes",
    nome: "Botina com Bico de Composite",
    preco: 79.9,
    img: "img/produtos/botinacomposite1.png",
    descricao: "Botina Bidensidade Couro Vaqueta com Bico de Composite - Cartom | CA - 38753."
  },
  {
    id: "p27",
    cat: "pes",
    nome: "Botina com Bico de Aço",
    preco: 79.9,
    img: "img/produtos/botinabicodeaco.jpg",
    descricao: "Botina Bidensidade com Bico de Aço - Cartom | CA - 15079."
  },
  {
    id: "p28",
    cat: "pes",
    nome: "Sapato Monodensidade",
    preco: 45.9,
    img: "img/produtos/sapato.jpg",
    descricao: "Sapato Monodensidade - Cartom | CA - 17143."
  },
  {
    id: "p29",
    cat: "pes",
    nome: "Bota de PVC Cano Médio",
    preco: 69.9,
    img: "img/produtos/botapvc.jpg",
    descricao: "Bota de PVC Cano Médio 28cm Preta com Solado Amarelo - Cartom | CA - 50829."
  },
  {
    id: "p30",
    cat: "pes",
    nome: "Bota de PVC Cano Extra Longo",
    preco: 79.9,
    img: "img/produtos/botapvc2.jpg",
    descricao: "Bota de PVC Cano Extra Longo com Polaina 40cm Preta com Solado Amarelo - Innpro | CA - 49855."
  },
  {
    id: "p31",
    cat: "pes",
    nome: "Bota de EVA Cano Longo",
    preco: 145.9,
    img: "img/produtos/botaeva.jpg",
    descricao: "Bota de EVA Cano Longo 28cm Térmica com Solado Antiderrapante Branca BB87 - Soft Works | CA - 42632."
  },
  {
    id: "p32",
    cat: "pes",
    nome: "Bota de PVC Cano Médio",
    preco: 59.9,
    img: "img/produtos/botapvcbranca.jpg",
    descricao: "Bota de PVC Cano Médio 28cm Branca - Innpro | CA - 36025."
  },

  //----------------------ALTURA----------------//
  {
    id: "p33",
    cat: "altura",
    nome: "Cinturão Paraquedista",
    preco: 189.9,
    img: "img/produtos/altura1.jpg",
    descricao: "Cinturão paraquedista para trabalho em altura com pontos de ancoragem."
  },
  //----------------------FERRAMENTAS----------------//
  {
    id: "p34",
    cat: "ferramentas",
    nome: "Disco de Corte",
    preco: 9.9,
    img: "img/produtos/disco1.jpg",
    descricao: "Disco de corte para metais com alto desempenho e ótimo acabamento."
  },
  {
    id: "p35",
    cat: "ferramentas",
    nome: "Disco de Corte",
    preco: 9.9,
    img: "img/produtos/disco1.jpg",
    descricao: "Disco de corte para metais com alto desempenho e ótimo acabamento."
  },
  {
    id: "p36",
    cat: "ferramentas",
    nome: "Disco de Corte",
    preco: 9.9,
    img: "img/produtos/disco1.jpg",
    descricao: "Disco de corte para metais com alto desempenho e ótimo acabamento."
  },
  {
    id: "p37",
    cat: "ferramentas",
    nome: "Disco de Corte",
    preco: 9.9,
    img: "img/produtos/disco1.jpg",
    descricao: "Disco de corte para metais com alto desempenho e ótimo acabamento."
  },
  {
    id: "p38",
    cat: "ferramentas",
    nome: "Jogo de Brocas",
    preco: 54.9,
    img: "img/produtos/broca1.jpg",
    descricao: "Jogo de brocas para madeira, metal e concreto."
  },
  {
    id: "p39",
    cat: "ferramentas",
    nome: "Trena 5m",
    preco: 24.9,
    img: "img/produtos/trena1.jpg",
    descricao: "Trena de 5 metros com trava e leitura precisa."
  },
  {
    id: "p40",
    cat: "ferramentas",
    nome: "Paquímetro Digital",
    preco: 119.9,
    img: "img/produtos/paquimetro1.jpg",
    descricao: "Paquímetro digital para medições técnicas de alta precisão."
  },
  //----------------------FACIAL----------------//
  {
    id: "p41",
    cat: "facial",
    nome: "Respirador PFF3 com válvula | CA - 40806 KIT 10 UN.",
    preco: 74.9,
    img: "img/produtos/mascara_m1300vbr.jpg",
    descricao: "Respirador PFF3 com Válvula Tipo Concha Confort M1300VBR - Delta Plus (10 Unidades) | CA - 40806"
  },
  {
    id: "p42",
    cat: "facial",
    nome: "Respirador PFF2 com Válvula - Camper",
    preco: 175.9,
    img: "img/produtos/mascara pff2_camper.jpg",
    descricao: "Respirador purificador de ar tipo peça semi-facial filtrante para partículas CA: 38.944.."
  },
  {
    id: "p43",
    cat: "facial",
    nome: "Respirador PFF2 com Válvula M1200VBR - Delta Plus (10 Unidades)",
    preco: 69.9,
    img: "img/produtos/mascara_m1200vbr.jpg",
    descricao: "Respirador PFF2 com válvula, tipo concha Confort Delta Plus. Embalagem com 10 unidades. CA 40767."
  },
  {
    id: "p44",
    cat: "facial",
    nome: "Respirador PFF2 com Válvula Pro Safety - Delta Plus (100 und)",
    preco: 177.9,
    img: "img/produtos/pff2cv.png",
    descricao: "Respirador PFF2 com válvula Pro Safety da Delta Plus, com excelente conforto e vedação."
  }
];

const catNome = {
  cabeca: "Proteção para cabeça",
  facial: "Proteção facial",
  olhos: "Proteção para os olhos",
  auditiva: "Proteção auditiva",
  maos: "Proteção para as mãos",
  pes: "Proteção para os pés",
  vestimenta: "Coletes e jalecos",
  altura: "Trabalho em altura",
  ferramentas: "Ferramentas"
};

function brl(v) {
  return Number(v).toFixed(2).replace(".", ",");
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}
function setCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}
function addToCart(productId) {
  const cart = getCart();
  const found = cart.find(i => i.id === productId);
  if (found) found.qtd += 1;
  else cart.push({ id: productId, qtd: 1 });
  setCart(cart);
  updateCartUI();
}
function changeQty(productId, delta) {
  let cart = getCart();
  cart = cart
    .map(i => (i.id === productId ? { ...i, qtd: i.qtd + delta } : i))
    .filter(i => i.qtd > 0);
  setCart(cart);
  updateCartUI();
}
function clearCart() {
  setCart([]);
  updateCartUI();
}

function buildWhatsMessage() {
  const cart = getCart();
  if (!cart.length) return { ok: false, msg: "Seu carrinho está vazio." };

  const empresa = document.getElementById("empresaInput")?.value.trim() || "";
  const cnpj = document.getElementById("cnpjInput")?.value.trim() || "";
  const responsavel = document.getElementById("responsavelInput")?.value.trim() || "";

  if (!empresa) return { ok: false, msg: "Informe o nome da empresa." };
  if (!cnpj) return { ok: false, msg: "Informe o CNPJ da empresa." };
  if (!responsavel) return { ok: false, msg: "Informe o nome do responsável pela compra." };

  let total = 0;
  const lines = [
    "Olá! Quero finalizar este pedido:",
    "",
    `Empresa: ${empresa}`,
    `CNPJ: ${cnpj}`,
    `Responsável: ${responsavel}`,
    ""
  ];

  cart.forEach(item => {
    const p = PRODUTOS.find(x => x.id === item.id);
    if (!p) return;
    const subtotal = p.preco * item.qtd;
    total += subtotal;
    lines.push(`- ${p.nome} | Qtd: ${item.qtd} | Unit: R$ ${brl(p.preco)} | Subtotal: R$ ${brl(subtotal)}`);
  });

  lines.push("");
  lines.push(`Total: R$ ${brl(total)}`);
  lines.push("Cidade: Criciúma e região");

  return { ok: true, msg: lines.join("\n") };
}

function updateCartUI() {
  const cart = getCart();
  const countEl = document.getElementById("cartCount");
  const itemsEl = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");

  const totalQtd = cart.reduce((s, i) => s + i.qtd, 0);
  if (countEl) countEl.textContent = totalQtd;

  if (!itemsEl || !totalEl) return;

  if (!cart.length) {
    itemsEl.innerHTML = "<p class='muted'>Seu carrinho está vazio.</p>";
    totalEl.textContent = "0,00";
    return;
  }

  let total = 0;
  itemsEl.innerHTML = cart.map(item => {
    const p = PRODUTOS.find(x => x.id === item.id);
    if (!p) return "";
    const subtotal = p.preco * item.qtd;
    total += subtotal;
    return `
      <article class="cart-item">
        <h4>${p.nome}</h4>
        <p>R$ ${brl(p.preco)} cada</p>
        <div class="cart-actions">
          <button class="qty-btn" data-action="dec" data-id="${p.id}" type="button">-</button>
          <strong>${item.qtd}</strong>
          <button class="qty-btn" data-action="inc" data-id="${p.id}" type="button">+</button>
          <span style="margin-left:auto;">R$ ${brl(subtotal)}</span>
        </div>
      </article>
    `;
  }).join("");

  totalEl.textContent = brl(total);

  itemsEl.querySelectorAll(".qty-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      changeQty(id, action === "inc" ? 1 : -1);
    });
  });
}

// Modal produto
const produtoModal = document.getElementById("produtoModal");
const modalClose = document.getElementById("modalClose");
const modalImg = document.getElementById("modalImg");
const modalNome = document.getElementById("modalNome");
const modalDesc = document.getElementById("modalDesc");
const modalPreco = document.getElementById("modalPreco");

function openProdutoModal(produto) {
  if (!produtoModal || !modalImg || !modalNome || !modalDesc || !modalPreco) return;
  modalImg.src = produto.img;
  modalImg.alt = produto.nome;
  modalNome.textContent = produto.nome;
  modalDesc.textContent = produto.descricao || "Sem descrição cadastrada.";
  modalPreco.textContent = `R$ ${brl(produto.preco)}`;
  produtoModal.classList.add("open");
  produtoModal.setAttribute("aria-hidden", "false");
}
function closeProdutoModal() {
  if (!produtoModal) return;
  produtoModal.classList.remove("open");
  produtoModal.setAttribute("aria-hidden", "true");
}
modalClose?.addEventListener("click", closeProdutoModal);
produtoModal?.addEventListener("click", (e) => {
  if (e.target === produtoModal) closeProdutoModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeProdutoModal();
});

// Página de produtos
const grid = document.getElementById("gridProdutos");
if (grid) {
  const params = new URLSearchParams(window.location.search);
  let cat = (params.get("cat") || params.get("q") || "").trim();
  cat = cat.replace(/^#?epi-/, "").replace(/^#?ferr-/, "").replace(/^#/, "");

  const buscaUrl = (params.get("busca") || "").toLowerCase().trim();
  const titulo = document.getElementById("tituloCatalogo");
  const subtitulo = document.getElementById("subtituloCatalogo");

  let lista = [...PRODUTOS];

  if (cat) {
    if (["disco-corte", "brocas", "desengripantes", "trenas", "paquimetro"].includes(cat)) {
      const termo = cat.split("-")[0];
      lista = lista.filter(p => p.nome.toLowerCase().includes(termo) || p.cat === "ferramentas");
      titulo.textContent = "Ferramentas";
    } else {
      lista = lista.filter(p => p.cat === cat);
      titulo.textContent = catNome[cat] || "Catálogo";
    }
  } else {
    titulo.textContent = "Catálogo completo";
  }

  if (buscaUrl) {
    lista = lista.filter(p => p.nome.toLowerCase().includes(buscaUrl));
  }

  subtitulo.textContent = `Exibindo ${lista.length} item(ns).`;

  render(lista);
  updateCartUI();

  const buscaForm = document.getElementById("buscaForm");
  const buscaInput = document.getElementById("buscaInput");

  if (buscaInput && buscaUrl) buscaInput.value = buscaUrl;

  if (buscaForm && buscaInput) {
    buscaForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const termo = buscaInput.value.trim().toLowerCase();
      render(lista.filter(p => p.nome.toLowerCase().includes(termo)));
    });
  }

  function render(items) {
    if (!items.length) {
      grid.innerHTML = "<p>Nenhum produto encontrado.</p>";
      return;
    }

    grid.innerHTML = items.map(p => `
      <article class="product product-card-click" data-id="${p.id}">
        <img src="${p.img}" alt="${p.nome}" loading="lazy" />
        <h3>${p.nome}</h3>
        <p class="muted">${p.descricao || "Sem descrição cadastrada."}</p>
        <p class="price">R$ ${brl(p.preco)}</p>
        <button class="btn primary add-btn" data-id="${p.id}" type="button">
          <i class="fa-solid fa-cart-plus"></i> Adicionar ao carrinho
        </button>
      </article>
    `).join("");

    grid.querySelectorAll(".add-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        addToCart(btn.dataset.id);
      });
    });

    grid.querySelectorAll(".product-card-click").forEach(card => {
      card.addEventListener("click", () => {
        const id = card.dataset.id;
        const produto = PRODUTOS.find(p => p.id === id);
        if (!produto) return;
        openProdutoModal(produto);
      });
    });
  }

  // Drawer controls
  const openCartBtn = document.getElementById("openCartBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");

  const openCart = () => {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.add("open");
    cartBackdrop.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
  };
  const closeCart = () => {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.remove("open");
    cartBackdrop.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
  };

  openCartBtn?.addEventListener("click", openCart);
  closeCartBtn?.addEventListener("click", closeCart);
  cartBackdrop?.addEventListener("click", closeCart);
  clearCartBtn?.addEventListener("click", clearCart);

 checkoutBtn?.addEventListener("click", () => {
  const result = buildWhatsMessage();

  if (!result.ok) {
    alert(result.msg);
    return;
  }

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(result.msg)}`;
  window.open(url, "_blank");
});
}

// ===== Banner rotativo (index) =====
(function initHeroSlider() {
  const slides = document.querySelectorAll(".hero-slider .slide");
  if (!slides.length) return;

  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  const dotsWrap = document.getElementById("slideDots");

  let current = 0;
  let timer = null;
  const DELAY = 5000; // 5 segundos

  // cria bolinhas
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Ir para banner ${i + 1}`);
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => {
      current = i;
      render();
      restart();
    });
    dotsWrap?.appendChild(dot);
  });

  function render() {
    slides.forEach((s, i) => s.classList.toggle("active", i === current));
    const dots = dotsWrap?.querySelectorAll("button") || [];
    dots.forEach((d, i) => d.classList.toggle("active", i === current));
  }

  function next() {
    current = (current + 1) % slides.length;
    render();
  }

  function prev() {
    current = (current - 1 + slides.length) % slides.length;
    render();
  }

  function start() {
    timer = setInterval(next, DELAY);
  }

  function stop() {
    if (timer) clearInterval(timer);
  }

  function restart() {
    stop();
    start();
  }

  nextBtn?.addEventListener("click", () => { next(); restart(); });
  prevBtn?.addEventListener("click", () => { prev(); restart(); });

  // pausa no hover
  const slider = document.querySelector(".hero-slider");
  slider?.addEventListener("mouseenter", stop);
  slider?.addEventListener("mouseleave", start);

  render();
  start();
})();

// Menu lateral mobile
const sideMenu = document.getElementById("sideMenu");
const menuBackdrop = document.getElementById("menuBackdrop");
const sideClose = document.getElementById("sideClose");
const menuBtn = document.getElementById("menuToggle");

function openSideMenu() {
  sideMenu?.classList.add("open");
  menuBackdrop?.classList.add("open");
  sideMenu?.setAttribute("aria-hidden", "false");
  menuBtn?.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}
function closeSideMenu() {
  sideMenu?.classList.remove("open");
  menuBackdrop?.classList.remove("open");
  sideMenu?.setAttribute("aria-hidden", "true");
  menuBtn?.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

menuBtn?.addEventListener("click", openSideMenu);
sideClose?.addEventListener("click", closeSideMenu);
menuBackdrop?.addEventListener("click", closeSideMenu);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeSideMenu();
});

