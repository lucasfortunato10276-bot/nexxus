// ==========================================
// 1. BANCO DE DADOS TECH
// ==========================================
const BANCO_TECH = [
    { 
        id: 1001, 
        nome: "iPhone 15 Pro Max 256GB", 
        preco: "8.499,00", 
        img: "https://m.media-amazon.com/images/I/81Os1SDWpcL._AC_SL1500_.jpg", 
        desc: "O chip A17 Pro é um divisor de águas, com desempenho gráfico sem precedentes. Titânio aeroespacial, câmera principal de 48MP." 
    },
    { 
        id: 1002, 
        nome: "MacBook Air M3 13 polegadas", 
        preco: "10.299,00", 
        img: "https://m.media-amazon.com/images/I/71ItMZkAt6L._AC_SL1500_.jpg", 
        desc: "O notebook mais amado do mundo agora com o chip M3. Design incrivelmente fino e leve com bateria de 18 horas." 
    }
];

// Gerador automático (preenche sem quebrar o layout)
for (let i = 1003; i <= 1040; i++) {
    BANCO_TECH.push({
        id: i,
        nome: `Gadget Tech Premium #${i}`,
        preco: "1.250,00",
        img: "https://via.placeholder.com/300/ffffff/000000?text=NEXXUS+TECH",
        desc: "Tecnologia de ponta selecionada pela Nexxus. Garantia de performance para o seu dia a dia profissional."
    });
}

// ==========================================
// 2. CONTROLES
// ==========================================
let exibidos = 0;
let filtrados = [...BANCO_TECH];
const grid = document.getElementById('tech-master-grid');

// ==========================================
// 3. FUNÇÕES DO MODAL (ESTRUTURA LIMPA)
// ==========================================

function abrirModal(id) {
    const p = BANCO_TECH.find(item => item.id === id);
    const corpo = document.getElementById('modal-corpo');
    const modalOverlay = document.getElementById('modal-produto');

    // Injeta o conteúdo nas duas colunas do Modal
    corpo.innerHTML = `
        <div class="modal-gallery">
            <img src="${p.img}" style="max-width:80%; max-height:80%; object-fit:contain;">
        </div>
        <div class="modal-details">
            <h2 style="margin-bottom:15px; font-size:28px;">${p.nome}</h2>
            
            <div style="margin-bottom:20px;">
                <h4 style="color:#00D1FF; text-transform:uppercase; font-size:12px;">Descrição</h4>
                <p style="color:#444; line-height:1.5;">${p.desc}</p>
            </div>

            <div style="margin-bottom:20px;">
                <h4 style="color:#00D1FF; text-transform:uppercase; font-size:12px;">Garantia</h4>
                <p style="color:#444; line-height:1.5;">• 12 meses oficial Nexxus<br>• Suporte Premium</p>
            </div>

            <div style="background:#f4f4f4; padding:20px; border-radius:10px; margin-top:auto;">
                <span style="font-size:32px; font-weight:900; display:block;">R$ ${p.preco}</span>
                <a href="checkout.html?id=${p.id}" style="text-decoration:none;">
                    <button style="width:100%; background:#00D1FF; color:#000; border:none; padding:15px; border-radius:8px; font-weight:bold; margin-top:10px; cursor:pointer;">
                        COMPRE JÁ
                    </button>
                </a>
            </div>
        </div>
    `;

    modalOverlay.style.display = 'flex';
    document.body.classList.add('no-scroll'); // Trava o fundo usando a classe do CSS
}

function fecharModal() {
    document.getElementById('modal-produto').style.display = 'none';
    document.body.classList.remove('no-scroll'); // Libera o fundo
}

// ==========================================
// 4. RENDERIZAÇÃO
// ==========================================

function renderizarTech() {
    const lista = filtrados.slice(exibidos, exibidos + 15); // Carrega de 15 em 15

    lista.forEach(p => {
        const item = document.createElement('div');
        item.className = 'product-box';
        item.onclick = () => abrirModal(p.id);
        item.innerHTML = `
            <div class="img-container">
                <img src="${p.img}">
            </div>
            <div class="product-info">
                <h4 style="font-size:14px; margin-bottom:10px;">${p.nome}</h4>
                <p class="product-price">R$ ${p.preco}</p>
            </div>
        `;
        grid.appendChild(item);
    });

    exibidos += 15;
    
    // Esconde o botão se acabar os produtos
    const btn = document.getElementById('btn-carregar-tech');
    if (btn) {
        btn.style.display = (exibidos >= filtrados.length) ? 'none' : 'inline-block';
    }
}

// Busca simples
const inputBusca = document.getElementById('input-busca-tech');
if (inputBusca) {
    inputBusca.addEventListener('input', (e) => {
        const termo = e.target.value.toLowerCase();
        filtrados = BANCO_TECH.filter(p => p.nome.toLowerCase().includes(termo));
        grid.innerHTML = '';
        exibidos = 0;
        renderizarTech();
    });
}

function carregarMaisTech() {
    renderizarTech();
}

// Inicia
document.addEventListener('DOMContentLoaded', renderizarTech);

// Fecha ao clicar fora
window.onclick = function(event) {
    const modal = document.getElementById('modal-produto');
    if (event.target === modal) fecharModal();
}