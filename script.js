// ==========================================================================
// BANCO DE DADOS MANUAL DA HOME (AMPLIADO)
// Aqui você organiza os produtos de todas as seções da página inicial.
// ==========================================================================

const PRODUTOS_HOME = {
    "Tecnologia": [
        { id: 101, nome: "MacBook Pro M3", preco: "18.500,00", img: "https://m.media-amazon.com/images/I/61fS9-u1S0L._AC_SL1500_.jpg", desc: "O auge da computação móvel." },
        { id: 102, nome: "iPhone 15 Pro", preco: "7.200,00", img: "https://m.media-amazon.com/images/I/81Os1ndA5DL._AC_SL1500_.jpg", desc: "Câmera de 48MP e corpo em Titanium." },
        // [ADICIONE MAIS TECNOLOGIA AQUI]
    ],
    
    "Games": [
        { id: 201, nome: "PlayStation 5 Slim", preco: "3.700,00", img: "https://m.media-amazon.com/images/I/5105T7zfASL._AC_SL1500_.jpg", desc: "4K estável e SSD ultra rápido." },
        { id: 202, nome: "Nintendo Switch OLED", preco: "2.100,00", img: "https://m.media-amazon.com/images/I/61vYf8O9clL._AC_SL1500_.jpg", desc: "Cores vibrantes e tela de 7 polegadas." },
        // [ADICIONE MAIS GAMES AQUI]
    ],

    "Moda": [
        { id: 301, nome: "Tênis Nike Air Max", preco: "899,00", img: "https://m.media-amazon.com/images/I/51+I690x7DL._AC_UX575_.jpg", desc: "Estilo e conforto para o dia a dia." },
        { id: 302, nome: "Jaqueta Corta-Vento Nexxus", preco: "250,00", img: "https://m.media-amazon.com/images/I/71fS9-u1S0L._AC_SL1500_.jpg", desc: "Proteção com estilo minimalista." },
        // [ADICIONE MAIS MODA AQUI]
    ],

    "Casa & Smart Home": [
        { id: 401, nome: "Echo Dot 5ª Geração", preco: "450,00", img: "https://m.media-amazon.com/images/I/71C7NIn-7bL._AC_SL1500_.jpg", desc: "Sua casa conectada com Alexa." },
        { id: 402, nome: "Lâmpada Inteligente RGB", preco: "89,00", img: "https://m.media-amazon.com/images/I/61yS9-u1S0L._AC_SL1500_.jpg", desc: "16 milhões de cores controladas pelo celular." },
        // [ADICIONE MAIS CASA AQUI]
    ],

    "Esportes": [
        { id: 501, nome: "Kit de Halteres 10kg", preco: "299,00", img: "https://m.media-amazon.com/images/I/71yS9-u1S0L._AC_SL1500_.jpg", desc: "Ideal para treinos em casa." },
        { id: 502, nome: "Tapete de Yoga Premium", preco: "120,00", img: "https://m.media-amazon.com/images/I/81fS9-u1S0L._AC_SL1500_.jpg", desc: "Material antiderrapante e ecológico." },
        // [ADICIONE MAIS ESPORTES AQUI]
    ],

    "Ferramentas": [
        { id: 601, nome: "Parafusadeira DeWalt 20V", preco: "950,00", img: "https://m.media-amazon.com/images/I/71Yvunq6S7L._AC_SL1500_.jpg", desc: "Potência profissional para seus projetos." },
        { id: 602, nome: "Maleta de Ferramentas 150pçs", preco: "450,00", img: "https://m.media-amazon.com/images/I/81M6UuY0ZpL._AC_SL1500_.jpg", desc: "Completa para qualquer manutenção." },
        // [ADICIONE MAIS FERRAMENTAS AQUI]
    ]
};

// ==========================================================================
// LÓGICA DE RENDERIZAÇÃO (REPETE O PADRÃO PARA TODAS AS CATEGORIAS)
// ==========================================================================

function renderizarHome() {
    const master = document.getElementById('master-container');
    if (!master) return;

    master.innerHTML = ''; 

    // O "for...in" garante que se você adicionar uma categoria nova lá em cima,
    // ela apareça automaticamente no site sem você precisar criar código novo.
    for (let categoria in PRODUTOS_HOME) {
        
        const secao = document.createElement('section');
        secao.className = 'section-container';

        secao.innerHTML = `
            <h2 class="section-title">${categoria}</h2>
            <div class="scroll-wrapper" id="grid-${categoria.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}">
                </div>
        `;

        master.appendChild(secao);

        const idGrid = `grid-${categoria.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`;
        const gridAtual = document.getElementById(idGrid);
        const listaProdutos = PRODUTOS_HOME[categoria];

        gridAtual.innerHTML = listaProdutos.map(p => `
            <div class="product-box" onclick="abrirModalHome(${p.id}, '${categoria}')">
                <div class="img-container">
                    <img src="${p.img}" alt="${p.nome}">
                </div>
                <div class="product-info">
                    <p class="brand-name">NEXXUS SELECTION</p>
                    <h4>${p.nome}</h4>
                    <p class="product-price">R$ ${p.preco}</p>
                </div>
            </div>
        `).join('');
    }
}

// Lógica de Modal e Inicialização (Igual ao anterior)
function abrirModalHome(id, categoria) {
    const p = PRODUTOS_HOME[categoria].find(item => item.id === id);
    const modalCorpo = document.getElementById('modal-corpo');
    const modalOverlay = document.getElementById('modal-produto');

    modalCorpo.innerHTML = `
        <img src="${p.img}" style="width:150px; margin-bottom:15px; border-radius:10px;">
        <h2 style="color:#000;">${p.nome}</h2>
        <p style="color:#666; margin:10px 0; font-size:14px;">${p.desc}</p>
        <h3 style="color:#7000FF; font-size:28px; font-weight:800;">R$ ${p.preco}</h3>
        <button style="width:100%; padding:15px; background:#7000FF; color:#fff; border:none; border-radius:8px; font-weight:bold; margin-top:15px; cursor:pointer;">COMPRAR</button>
    `;
    modalOverlay.style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modal-produto').style.display = 'none';
}

document.addEventListener('DOMContentLoaded', renderizarHome);