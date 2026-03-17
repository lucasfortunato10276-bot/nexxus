// ==========================================
// 1. BANCO DE DADOS DE GAMES
// ==========================================
const BANCO_GAMES = [
    { 
        id: 2001, 
        nome: "PlayStation 5 Slim 1TB", 
        preco: "3.799,00", 
        img: "https://m.media-amazon.com/images/I/5105T7zfASL._AC_SL1500_.jpg", 
        desc: "O novo PlayStation 5 Slim oferece tecnologia de ponta em um design compacto. Com SSD de 1TB, carregamento ultra-rápido e suporte para Ray Tracing, é a escolha definitiva para gamers exigentes." 
    },
    { 
        id: 2002, 
        nome: "Xbox Series X Black", 
        preco: "4.299,00", 
        img: "https://m.media-amazon.com/images/I/51yS9-u1S0L._AC_SL1500_.jpg", 
        desc: "O console mais poderoso da Microsoft. Com 12 teraflops de processamento gráfico e arquitetura Velocity, o Series X entrega 4K nativo e até 120 FPS." 
    }
];

// Gerador automático para completar o catálogo até 100 itens
for (let i = 2003; i <= 2100; i++) {
    BANCO_GAMES.push({
        id: i,
        nome: `Equipamento Gamer #${i}`,
        preco: "250,00",
        img: "https://via.placeholder.com/300/151515/7000FF?text=NEXXUS+GAMES",
        desc: "Produto premium da linha Nexxus Games. Alta performance garantida para setups profissionais e durabilidade extrema."
    });
}

// ==========================================
// 2. VARIÁVEIS DE CONTROLE
// ==========================================
let exibidos = 0;
let filtrados = [...BANCO_GAMES];
const grid = document.getElementById('games-master-grid');

// ==========================================
// 3. FUNÇÕES DO MODAL (ESTRUTURA + TRAVA DE SCROLL)
// ==========================================

function abrirModal(id) {
    const p = BANCO_GAMES.find(item => item.id === id);
    const corpo = document.getElementById('modal-corpo');
    const modalOverlay = document.getElementById('modal-produto');

    // Injeta a estrutura completa com o botão "COMPRE JÁ" linkado
    corpo.innerHTML = `
        <div class="modal-gallery">
            <h3>Galeria de Fotos</h3>
            <div class="main-img-container">
                <img src="${p.img}" class="main-img-modal">
            </div>
        </div>

        <div class="modal-details">
            <h2>${p.nome}</h2>

            <div class="info-section">
                <h4>Descrição Detalhada</h4>
                <p>${p.desc}</p>
            </div>

            <div class="info-section">
                <h4>Especificações Técnicas</h4>
                <p>• Produto Original Nexxus Store<br>
                   • Garantia Oficial de 1 ano Nexxus Care<br>
                   • Envio Premium segurado para todo o país</p>
            </div>

            <div class="checkout-area">
                <h4>Melhor preço à vista</h4>
                <span class="modal-price">R$ ${p.preco}</span>
                
                <a href="checkout.html?id=${p.id}" class="btn-comprar-link" style="text-decoration: none;">
                    <button class="btn-comprar-modal">
                        COMPRE JÁ
                    </button>
                </a>
            </div>
        </div>
    `;

    // 1. Exibe o modal
    modalOverlay.style.display = 'flex';

    // 2. Trava o scroll do fundo (Bloqueia o movimento da página atrás)
    const scrollY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    document.body.classList.add('no-scroll');
}

function fecharModal() {
    const modalOverlay = document.getElementById('modal-produto');
    
    // 1. Libera o scroll e retorna o usuário para a posição anterior
    const scrollY = document.body.style.top;
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    document.body.classList.remove('no-scroll');
    window.scrollTo(0, parseInt(scrollY || '0') * -1);

    // 2. Esconde o modal
    modalOverlay.style.display = 'none';
}

// ==========================================
// 4. LÓGICA DO GRID E PESQUISA
// ==========================================

function renderizarGames() {
    const lista = filtrados.slice(exibidos, exibidos + 20);

    lista.forEach(p => {
        const item = document.createElement('div');
        item.className = 'product-box';
        item.onclick = () => abrirModal(p.id);
        item.innerHTML = `
            <div class="img-container"><img src="${p.img}"></div>
            <div class="product-info">
                <p class="brand-name">NEXXUS GAMES</p>
                <h4>${p.nome}</h4>
                <p class="product-price">R$ ${p.preco}</p>
            </div>
        `;
        grid.appendChild(item);
    });

    exibidos += 20;
    
    const btn = document.getElementById('btn-carregar-games');
    if (btn) {
        btn.style.display = (exibidos >= filtrados.length) ? 'none' : 'inline-block';
    }
}

// Pesquisa em tempo real
const inputBusca = document.getElementById('input-busca-games');
if (inputBusca) {
    inputBusca.addEventListener('input', (e) => {
        const termo = e.target.value.toLowerCase();
        filtrados = BANCO_GAMES.filter(p => p.nome.toLowerCase().includes(termo));
        grid.innerHTML = '';
        exibidos = 0;
        renderizarGames();
    });
}

function carregarMaisGames() {
    renderizarGames();
}

// Inicialização
document.addEventListener('DOMContentLoaded', renderizarGames);

// Fecha se o usuário clicar no fundo escuro
window.onclick = function(event) {
    const modal = document.getElementById('modal-produto');
    if (event.target === modal) {
        fecharModal();
    }
}