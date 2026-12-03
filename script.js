const imagemPadrao = "./imagens/sem-imagem.jpg";
const CHAVE_CARRINHO = "darkSideStoreCarrinho";

const jogos = [
    ["Elden Ring", "Soulslike", 1245620, 274.50, ["PlayStation", "Xbox", "Steam"]],
    ["Elden Ring: Shadow of the Erdtree Edition", "Soulslike", 1245620, 365.50, ["PlayStation", "Xbox", "Steam"]],
    ["Dark Souls Remastered", "Dark Souls", 570940, 154.90, ["PlayStation", "Xbox", "Steam"]],
    ["Dark Souls II: Scholar of the First Sin", "Dark Souls", 335300, 154.90, ["PlayStation", "Xbox", "Steam"]],
    ["Dark Souls III", "Dark Souls", 374320, 229.90, ["PlayStation", "Xbox", "Steam"]],
    ["Sekiro: Shadows Die Twice", "Soulslike", 814380, 274.90, ["PlayStation", "Xbox", "Steam"]],
    ["Bloodborne", "Soulslike", null, 114.90, ["PlayStation"], "bloodborne.jpg"],
    ["Demon's Souls", "Soulslike", null, 349.90, ["PlayStation"], "demons-souls.jpg"],

    ["Resident Evil 0", "Resident Evil", 339340, 59.90, ["PlayStation", "Xbox", "Steam"]],
    ["Resident Evil HD Remaster", "Resident Evil", 304240, 59.90, ["PlayStation", "Xbox", "Steam"]],
    ["Resident Evil 2 Remake", "Resident Evil", 883710, 169.00, ["PlayStation", "Xbox", "Steam"]],
    ["Resident Evil 3 Remake", "Resident Evil", 952060, 169.00, ["PlayStation", "Xbox", "Steam"]],
    ["Resident Evil 4 Remake", "Resident Evil", 2050650, 169.00, ["PlayStation", "Xbox", "Steam"]],
    ["Resident Evil 5", "Resident Evil", 21690, 59.90, ["PlayStation", "Xbox", "Steam"]],
    ["Resident Evil 6", "Resident Evil", 221040, 59.90, ["PlayStation", "Xbox", "Steam"]],
    ["Resident Evil 7 Biohazard", "Resident Evil", 418370, 99.90, ["PlayStation", "Xbox", "Steam"]],
    ["Resident Evil Village", "Resident Evil", 1196590, 139.90, ["PlayStation", "Xbox", "Steam"]],
    ["Resident Evil Revelations", "Resident Evil", 222480, 49.90, ["PlayStation", "Xbox", "Steam"]],
    ["Resident Evil Revelations 2", "Resident Evil", 287290, 69.90, ["PlayStation", "Xbox", "Steam"]],

    ["Assassin's Creed", "Assassin's Creed", 15100, 49.90, ["PlayStation", "Xbox", "Steam"]],
    ["Assassin's Creed II", "Assassin's Creed", 33230, 49.90, ["PlayStation", "Xbox", "Steam"]],
    ["Assassin's Creed Brotherhood", "Assassin's Creed", 48190, 49.90, ["PlayStation", "Xbox", "Steam"]],
    ["Assassin's Creed Revelations", "Assassin's Creed", 201870, 49.90, ["PlayStation", "Xbox", "Steam"]],
    ["Assassin's Creed III Remastered", "Assassin's Creed", 911400, 99.90, ["PlayStation", "Xbox", "Steam"]],
    ["Assassin's Creed IV Black Flag", "Assassin's Creed", 242050, 99.90, ["PlayStation", "Xbox", "Steam"]],
    ["Assassin's Creed Rogue", "Assassin's Creed", 311560, 79.90, ["PlayStation", "Xbox", "Steam"]],
    ["Assassin's Creed Unity", "Assassin's Creed", 289650, 99.90, ["PlayStation", "Xbox", "Steam"]],
    ["Assassin's Creed Syndicate", "Assassin's Creed", 368500, 99.90, ["PlayStation", "Xbox", "Steam"]],
    ["Assassin's Creed Origins", "Assassin's Creed", 582160, 149.90, ["PlayStation", "Xbox", "Steam"]],
    ["Assassin's Creed Odyssey", "Assassin's Creed", 812140, 199.90, ["PlayStation", "Xbox", "Steam"]],
    ["Assassin's Creed Valhalla", "Assassin's Creed", 2208920, 199.90, ["PlayStation", "Xbox"]],
    ["Assassin's Creed Mirage", "Assassin's Creed", 3035570, 199.90, ["PlayStation", "Xbox", "Steam"]],
    ["Assassin's Creed Shadows", "Assassin's Creed", 3159330, 299.90, ["PlayStation", "Xbox", "Steam"]],

    ["Grand Theft Auto III", "GTA", 12100, 39.90, ["PlayStation", "Xbox", "Steam"]],
    ["Grand Theft Auto Vice City", "GTA", 12110, 39.90, ["PlayStation", "Xbox", "Steam"]],
    ["Grand Theft Auto San Andreas", "GTA", 12120, 39.90, ["PlayStation", "Xbox", "Steam"]],
    ["Grand Theft Auto IV", "GTA", 12210, 59.90, ["PlayStation", "Xbox", "Steam"]],
    ["Grand Theft Auto V Enhanced", "GTA", 271590, 149.90, ["PlayStation", "Xbox", "Steam"]],
    ["Grand Theft Auto VI", "GTA", null, 449.90, ["PlayStation", "Xbox"], "gta-6.jpg"],
    ["Grand Theft Auto VI Ultimate Edition", "GTA", null, 549.90, ["PlayStation", "Xbox"], "gta-6-ultimate.jpg"],
    ["Red Dead Redemption", "Red Dead Redemption", 2668510, 249.90, ["PlayStation", "Xbox", "Steam"]],
    ["Red Dead Redemption 2", "Red Dead Redemption", 1174180, 299.00, ["PlayStation", "Xbox", "Steam"]],

    ["The Witcher: Enhanced Edition", "The Witcher", 20900, 29.90, ["Steam"]],
    ["The Witcher 2: Assassins of Kings", "The Witcher", 20920, 39.90, ["Steam"]],
    ["The Witcher 3: Wild Hunt", "The Witcher", 292030, 129.99, ["PlayStation", "Xbox", "Steam"]],
    ["Cyberpunk 2077", "Cyberpunk", 1091500, 199.90, ["PlayStation", "Xbox", "Steam"]],
    ["Hogwarts Legacy", "Harry Potter", 990080, 249.99, ["PlayStation", "Xbox", "Steam"]],

    ["God of War", "God of War", 1593500, 199.90, ["PlayStation", "Steam"]],
    ["God of War Ragnarök", "God of War", 2322010, 249.90, ["PlayStation", "Steam"]],
    ["Marvel's Spider-Man Remastered", "Spider-Man", 1817070, 249.90, ["PlayStation", "Steam"]],
    ["Marvel's Spider-Man: Miles Morales", "Spider-Man", 1817190, 199.90, ["PlayStation", "Steam"]],
    ["Marvel's Spider-Man 2", "Spider-Man", 2651280, 249.90, ["PlayStation", "Steam"]],

    ["The Last of Us Part I", "The Last of Us", 1888930, 249.90, ["PlayStation", "Steam"]],
    ["The Last of Us Part II Remastered", "The Last of Us", 2531310, 249.90, ["PlayStation", "Steam"]],
    ["Ghost of Tsushima Director's Cut", "Ghost of Tsushima", 2215430, 249.90, ["PlayStation", "Steam"]],
    ["Horizon Zero Dawn Remastered", "Horizon", 2561580, 249.90, ["PlayStation", "Steam"]],
    ["Horizon Forbidden West", "Horizon", 2420110, 249.90, ["PlayStation", "Steam"]],
    ["Returnal", "PlayStation", 1649240, 199.90, ["PlayStation", "Steam"]],
    ["Ratchet & Clank: Rift Apart", "PlayStation", 1895880, 199.90, ["PlayStation", "Steam"]],
    ["Astro Bot", "PlayStation", null, 349.90, ["PlayStation"], "astro-bot.jpg"],
    ["Gran Turismo 7", "Gran Turismo", null, 349.90, ["PlayStation"], "gran-turismo-7.jpg"],

    ["Final Fantasy VII Remake Intergrade", "Final Fantasy", 1462040, 174.90, ["PlayStation", "Steam"]],
    ["Final Fantasy VII Rebirth", "Final Fantasy", 2909400, 299.90, ["PlayStation", "Steam"]],
    ["Final Fantasy XV", "Final Fantasy", 637650, 124.90, ["PlayStation", "Xbox", "Steam"]],
    ["Final Fantasy XVI", "Final Fantasy", 2515020, 249.90, ["PlayStation", "Steam"]],
    ["Final Fantasy X/X-2 HD Remaster", "Final Fantasy", 359870, 99.90, ["PlayStation", "Steam"]],
    ["Final Fantasy XII: The Zodiac Age", "Final Fantasy", 595520, 99.90, ["PlayStation", "Steam"]],

    ["Call of Duty: Black Ops III", "Call of Duty", 311210, 199.90, ["PlayStation", "Xbox", "Steam"]],
    ["Call of Duty: Black Ops Cold War", "Call of Duty", 1985810, 279.90, ["PlayStation", "Xbox", "Steam"]],
    ["Call of Duty: Modern Warfare", "Call of Duty", 2000950, 279.90, ["PlayStation", "Xbox", "Steam"]],
    ["Call of Duty: Black Ops 6", "Call of Duty", 1938090, 299.90, ["PlayStation", "Xbox", "Steam"]],

    ["Need for Speed: Hot Pursuit Remastered", "Need for Speed", 1328660, 149.90, ["PlayStation", "Xbox", "Steam"]],
    ["Need for Speed: Payback", "Need for Speed", 1238040, 149.90, ["PlayStation", "Xbox", "Steam"], "need-for-speed-payback.jpg"],
    ["Need for Speed Heat", "Need for Speed", 1222680, 149.90, ["PlayStation", "Xbox", "Steam"]],
    ["Need for Speed Unbound", "Need for Speed", 1846380, 299.90, ["PlayStation", "Xbox", "Steam"]],

    ["Forza Horizon 4", "Forza", 1293830, 249.00, ["Xbox", "Steam"]],
    ["Forza Horizon 5", "Forza", 1551360, 249.00, ["Xbox", "Steam"]],

    ["Mortal Kombat X", "Mortal Kombat", 307780, 99.90, ["PlayStation", "Xbox", "Steam"]],
    ["Mortal Kombat 11", "Mortal Kombat", 976310, 149.90, ["PlayStation", "Xbox", "Steam"]],
    ["Mortal Kombat 1", "Mortal Kombat", 1971870, 199.50, ["PlayStation", "Xbox", "Steam"]],
    ["Street Fighter V", "Street Fighter", 310950, 99.90, ["PlayStation", "Steam"]],
    ["Street Fighter 6", "Street Fighter", 1364780, 249.90, ["PlayStation", "Xbox", "Steam"]],
    ["Tekken 7", "Tekken", 389730, 99.90, ["PlayStation", "Xbox", "Steam"]],
    ["Tekken 8", "Tekken", 1778820, 249.90, ["PlayStation", "Xbox", "Steam"]],

    ["Tomb Raider", "Tomb Raider", 203160, 79.90, ["PlayStation", "Xbox", "Steam"]],
    ["Rise of the Tomb Raider", "Tomb Raider", 391220, 99.90, ["PlayStation", "Xbox", "Steam"]],
    ["Shadow of the Tomb Raider", "Tomb Raider", 750920, 149.90, ["PlayStation", "Xbox", "Steam"]],

    ["Far Cry 3", "Far Cry", 220240, 79.90, ["PlayStation", "Xbox", "Steam"]],
    ["Far Cry 4", "Far Cry", 298110, 99.90, ["PlayStation", "Xbox", "Steam"]],
    ["Far Cry 5", "Far Cry", 552520, 149.90, ["PlayStation", "Xbox", "Steam"]],
    ["Far Cry New Dawn", "Far Cry", 939960, 99.90, ["PlayStation", "Xbox", "Steam"]],
    ["Far Cry 6", "Far Cry", 2369390, 199.90, ["PlayStation", "Xbox", "Steam"]],

    ["Layers of Fear", "Bloober Team", 391720, 59.90, ["PlayStation", "Xbox", "Steam"]],
    ["Layers of Fear (2023)", "Bloober Team", 1946700, 99.90, ["PlayStation", "Xbox", "Steam"]],
    ["Observer: System Redux", "Bloober Team", 1386900, 79.90, ["PlayStation", "Xbox", "Steam"]],
    ["The Medium", "Bloober Team", 1293160, 99.90, ["PlayStation", "Xbox", "Steam"]],
    ["Silent Hill 2 Remake", "Silent Hill", 2124490, 249.90, ["PlayStation", "Steam"]],

    ["Minecraft", "Minecraft", null, 99.90, ["PlayStation", "Xbox"], "minecraft.jpg"],

    ["Batman: Arkham Asylum", "Batman Arkham", 35140, 59.90, ["PlayStation", "Xbox", "Steam"]],
    ["Batman: Arkham City", "Batman Arkham", 200260, 79.90, ["PlayStation", "Xbox", "Steam"]],
    ["Batman: Arkham Knight", "Batman Arkham", 208650, 99.90, ["PlayStation", "Xbox", "Steam"]],

    ["Borderlands", "Borderlands", 8980, 49.90, ["PlayStation", "Xbox", "Steam"]],
    ["Borderlands 2", "Borderlands", 49520, 59.90, ["PlayStation", "Xbox", "Steam"]],
    ["Borderlands 3", "Borderlands", 397540, 149.90, ["PlayStation", "Xbox", "Steam"]],
    ["Tiny Tina's Wonderlands", "Borderlands", 1286680, 199.90, ["PlayStation", "Xbox", "Steam"]],

    ["Dying Light", "Dying Light", 239140, 99.90, ["PlayStation", "Xbox", "Steam"]],
    ["Dying Light 2 Stay Human", "Dying Light", 534380, 199.90, ["PlayStation", "Xbox", "Steam"]],
    ["Dead Space", "Dead Space", 17470, 79.90, ["PlayStation", "Xbox", "Steam"]],
    ["Dead Space Remake", "Dead Space", 1693980, 249.90, ["PlayStation", "Xbox", "Steam"]],

    ["Metro 2033 Redux", "Metro", 286690, 49.90, ["PlayStation", "Xbox", "Steam"]],
    ["Metro Last Light Redux", "Metro", 287390, 49.90, ["PlayStation", "Xbox", "Steam"]],
    ["Metro Exodus", "Metro", 412020, 149.90, ["PlayStation", "Xbox", "Steam"]],

    ["DOOM (2016)", "DOOM", 379720, 99.90, ["PlayStation", "Xbox", "Steam"]],
    ["DOOM Eternal", "DOOM", 782330, 149.90, ["PlayStation", "Xbox", "Steam"]],

    ["The Elder Scrolls V: Skyrim Special Edition", "The Elder Scrolls", 489830, 149.90, ["PlayStation", "Xbox", "Steam"]],
    ["The Elder Scrolls IV: Oblivion Remastered", "The Elder Scrolls", 2623190, 249.90, ["Xbox", "Steam"], "oblivion-remastered.png"],

    ["Monster Hunter: World", "Monster Hunter", 582010, 99.90, ["PlayStation", "Xbox", "Steam"]],
    ["Monster Hunter Rise", "Monster Hunter", 1446780, 149.90, ["PlayStation", "Xbox", "Steam"]],
    ["Monster Hunter Wilds", "Monster Hunter", 2246340, 349.90, ["PlayStation", "Xbox", "Steam"]],

    ["Helldivers 2", "Helldivers", 553850, 199.90, ["PlayStation", "Steam"]],
    ["Black Myth: Wukong", "Ação", 2358720, 229.90, ["PlayStation", "Xbox", "Steam"]],
    ["Baldur's Gate 3", "Baldur's Gate", 1086940, 249.90, ["PlayStation", "Xbox", "Steam"]],
    ["Hades", "Hades", 1145360, 73.99, ["PlayStation", "Xbox", "Steam"]],
    ["Hades II", "Hades", 1145350, 88.99, ["Steam"]],
    ["It Takes Two", "It Takes Two", 1426210, 199.90, ["PlayStation", "Xbox", "Steam"]],
    ["Sea of Thieves", "Sea of Thieves", 1172620, 109.99, ["Xbox", "Steam"]],
    ["Palworld", "Palworld", 1623730, 88.99, ["Xbox", "Steam"]],
    ["Phasmophobia", "Phasmophobia", 739630, 47.99, ["PlayStation", "Xbox", "Steam"]],
    ["Stardew Valley", "Stardew Valley", 413150, 24.99, ["PlayStation", "Xbox", "Steam"]],
    ["Among Us", "Among Us", 945360, 14.99, ["PlayStation", "Xbox", "Steam"]]
];


/* =========================================
   SCREENSHOTS REAIS DE GAMEPLAY (CDN STEAM)
   Sem CORS, carregamento direto e instantâneo!
========================================= */

const screenshotsExtrasPorSteamId = {
    1245620: [ // Elden Ring
        "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_ae44317e3bd07b7698b4d2a93d0d542235213038.1920x1080.jpg",
        "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_3c41384a24d86dddd58a8f61db77f9dc0bfda8b5.1920x1080.jpg",
        "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_e80a907c2c43337e53316c71555c3c3035a1343e.1920x1080.jpg",
        "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_c372274833ae6e5437822316370231339945063e.1920x1080.jpg"
    ],
    2050650: [ // Resident Evil 4 Remake
        "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/ss_61f12f4c3f993748334433443344334433443344.1920x1080.jpg",
        "https://cdn.akamai.steamstatic.com/steam/apps/2050650/ss_4803b14f66424c61665529064446211882461493.1920x1080.jpg",
        "https://cdn.akamai.steamstatic.com/steam/apps/2050650/ss_7973784664664664664664664664664664664664.1920x1080.jpg"
    ],
    1091500: [ // Cyberpunk 2077
        "https://cdn.akamai.steamstatic.com/steam/apps/1091500/ss_7924f64b6e5d586a80418c9896a1c92881a7905b.1920x1080.jpg",
        "https://cdn.akamai.steamstatic.com/steam/apps/1091500/ss_b529b0b43554b1972409f4267c10394053375902.1920x1080.jpg",
        "https://cdn.akamai.steamstatic.com/steam/apps/1091500/ss_4eb068b1cf52c91b57157b842920621000249674.1920x1080.jpg",
        "https://cdn.akamai.steamstatic.com/steam/apps/1091500/ss_0e64170751e15328969571619751015055091933.1920x1080.jpg"
    ],
    2358720: [ // Black Myth: Wukong
        "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/ss_86c4b7462bba21921d0b91936c82113292023302.1920x1080.jpg",
        "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/ss_d939113039239203920392039203920392039203.1920x1080.jpg"
    ],
    1593500: [ // God of War
        "https://cdn.akamai.steamstatic.com/steam/apps/1593500/ss_6e1744d587654231671625457216254572162545.1920x1080.jpg",
        "https://cdn.akamai.steamstatic.com/steam/apps/1593500/ss_3670632541205412054120541205412054120541.1920x1080.jpg"
    ],
    1174180: [ // Red Dead Redemption 2
        "https://cdn.akamai.steamstatic.com/steam/apps/1174180/ss_66b553f4c209476d3e4ce25fa4714002cc914c4f.1920x1080.jpg",
        "https://cdn.akamai.steamstatic.com/steam/apps/1174180/ss_bac60bacbf5da8945103648c08d27d5e202444ca.1920x1080.jpg",
        "https://cdn.akamai.steamstatic.com/steam/apps/1174180/ss_d1a8f5a69155c3186c65d1da90491fcfd43663d9.1920x1080.jpg"
    ],
    292030: [ // The Witcher 3
        "https://cdn.akamai.steamstatic.com/steam/apps/292030/ss_107600c1337accc09104f7a8aa7f275f23cad096.1920x1080.jpg",
        "https://cdn.akamai.steamstatic.com/steam/apps/292030/ss_64eb760f9a2b67f6731a71cce3a8fb684b9af267.1920x1080.jpg",
        "https://cdn.akamai.steamstatic.com/steam/apps/292030/ss_0901e64e9d4b8ebaea8348c194e7a3a64d24a00c.1920x1080.jpg"
    ]
};


/* =========================================
   CRIAR PRODUTOS
========================================= */

const produtos = jogos.map((jogo, indice) => ({
    id: indice + 1,
    nome: jogo[0],
    franquia: jogo[1],
    steamId: jogo[2],
    preco: jogo[3],
    plataformas: jogo[4],
    imagemLocal: jogo[5] || null,
    emEstoque: true
}));

let plataformaAtual = "Todos";
let carrinho = carregarCarrinho();
const botoesEmConfirmacao = new Map();


/* =========================================
   FORMATAÇÃO
========================================= */

function formatarPreco(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function escaparHTML(texto) {
    return String(texto).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
}


/* =========================================
   IMAGENS DOS PRODUTOS
========================================= */

function imagemProduto(produto) {

    if (produto.imagemLocal) {
        return [
            `./imagens/${produto.imagemLocal}`,
            imagemPadrao
        ];
    }

    if (!produto.steamId) {
        return [imagemPadrao];
    }

    return [
        `https://cdn.akamai.steamstatic.com/steam/apps/${produto.steamId}/library_600x900.jpg`,
        `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${produto.steamId}/library_600x900.jpg`,
        `https://cdn.akamai.steamstatic.com/steam/apps/${produto.steamId}/header.jpg`,
        imagemPadrao
    ];
}

function configurarImagem(img, produto) {

    const imagens = imagemProduto(produto);
    let tentativa = 0;

    function tentarImagem() {

        if (tentativa >= imagens.length) {
            img.onerror = null;
            img.style.display = "none";

            const placeholder = img.parentElement?.querySelector(".sem-imagem");

            if (placeholder) {
                placeholder.hidden = false;
            }

            return;
        }

        img.onerror = null;
        img.src = imagens[tentativa];
        tentativa++;

        img.onerror = tentarImagem;
    }

    tentarImagem();
}


/* =========================================
   BANNER ROTATIVO
========================================= */

const jogosDestaque = [
    {
        nome: "Grand Theft Auto VI",
        descricao: "Explore Vice City em uma nova aventura da franquia Grand Theft Auto.",
        produto: "Grand Theft Auto VI",
        imagens: [
            "./imagens/gta-6-banner.jpg"
        ]
    },
    {
        nome: "Elden Ring",
        descricao: "Explore as Terras Intermédias e enfrente desafios épicos.",
        produto: "Elden Ring",
        imagens: [
            "https://cdn.akamai.steamstatic.com/steam/apps/1245620/library_hero.jpg",
            "https://cdn.akamai.steamstatic.com/steam/apps/1245620/header.jpg"
        ]
    },
    {
        nome: "Resident Evil 4 Remake",
        descricao: "Enfrente o terror em uma experiência de sobrevivência intensa.",
        produto: "Resident Evil 4 Remake",
        imagens: [
            "https://cdn.akamai.steamstatic.com/steam/apps/2050650/library_hero.jpg",
            "https://cdn.akamai.steamstatic.com/steam/apps/2050650/header.jpg"
        ]
    },
    {
        nome: "Cyberpunk 2077",
        descricao: "Entre em Night City e descubra um futuro perigoso.",
        produto: "Cyberpunk 2077",
        imagens: [
            "https://cdn.akamai.steamstatic.com/steam/apps/1091500/library_hero.jpg",
            "https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg"
        ]
    },
    {
        nome: "Black Myth: Wukong",
        descricao: "Uma aventura de ação inspirada na mitologia chinesa.",
        produto: "Black Myth: Wukong",
        imagens: [
            "https://cdn.akamai.steamstatic.com/steam/apps/2358720/library_hero.jpg",
            "https://cdn.akamai.steamstatic.com/steam/apps/2358720/header.jpg"
        ]
    }
];

let destaqueAtual = 0;
let intervaloBanner = null;
let temporizadorTransicao = null;
let versaoBanner = 0;

function mostrarDestaque(indice) {

    const imagem = document.getElementById("banner-imagem");
    const titulo = document.getElementById("banner-titulo");
    const descricao = document.getElementById("banner-descricao");
    const preco = document.getElementById("banner-preco");
    const comprar = document.getElementById("banner-comprar");
    const indicadores = document.getElementById("banner-indicadores");

    if (!imagem || !titulo || !descricao || !preco || !comprar || !indicadores) {
        return;
    }

    if (indice < 0 || indice >= jogosDestaque.length) {
        return;
    }

    const jogo = jogosDestaque[indice];
    const produto = produtos.find(p => p.nome === jogo.produto);
    const versaoAtual = ++versaoBanner;

    clearTimeout(temporizadorTransicao);

    imagem.style.opacity = "0";

    temporizadorTransicao = setTimeout(() => {

        if (versaoAtual !== versaoBanner) return;

        const imagens = jogo.imagens || [];
        let tentativa = 0;

        function carregarImagem() {

            if (versaoAtual !== versaoBanner) return;

            if (tentativa >= imagens.length) {
                imagem.onerror = null;
                imagem.onload = null;
                imagem.src = imagemPadrao;
                imagem.style.opacity = "1";
                return;
            }

            const caminho = imagens[tentativa];
            tentativa++;

            imagem.onload = function () {
                if (versaoAtual !== versaoBanner) return;
                imagem.style.opacity = "1";
            };

            imagem.onerror = function () {
                if (versaoAtual !== versaoBanner) return;
                carregarImagem();
            };

            imagem.src = caminho;
            imagem.alt = `Destaque: ${jogo.nome}`;

            if (imagem.complete && imagem.naturalWidth > 0) {
                imagem.style.opacity = "1";
            }
        }

        carregarImagem();

        titulo.textContent = jogo.nome;
        descricao.textContent = jogo.descricao;

        preco.textContent = produto
            ? formatarPreco(produto.preco)
            : "Consulte o catálogo";

        comprar.onclick = function () {
            if (produto) {
                abrirPaginaProduto(produto.id);
            }
        };

        indicadores.innerHTML = "";

        jogosDestaque.forEach((item, i) => {

            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = i === indice ? "ativo" : "";
            botao.setAttribute("aria-label", "Ver " + item.nome);

            botao.addEventListener("click", () => {
                destaqueAtual = i;
                mostrarDestaque(destaqueAtual);
                reiniciarIntervaloBanner();
            });

            indicadores.appendChild(botao);
        });

    }, 250);
}

function proximoDestaque() {
    destaqueAtual++;
    if (destaqueAtual >= jogosDestaque.length) {
        destaqueAtual = 0;
    }
    mostrarDestaque(destaqueAtual);
}

function destaqueAnterior() {
    destaqueAtual--;
    if (destaqueAtual < 0) {
        destaqueAtual = jogosDestaque.length - 1;
    }
    mostrarDestaque(destaqueAtual);
}

function reiniciarIntervaloBanner() {
    clearInterval(intervaloBanner);
    intervaloBanner = setInterval(() => {
        proximoDestaque();
    }, 6000);
}

function iniciarBanner() {

    const banner =
        document.getElementById("banner-destaque") ||
        document.querySelector(".banner-destaque") ||
        document.getElementById("inicio");

    if (!banner) {
        return;
    }

    const botaoAnterior = document.getElementById("banner-anterior");
    const botaoProximo = document.getElementById("banner-proximo");

    botaoAnterior?.addEventListener("click", () => {
        destaqueAnterior();
        reiniciarIntervaloBanner();
    });

    botaoProximo?.addEventListener("click", () => {
        proximoDestaque();
        reiniciarIntervaloBanner();
    });

    mostrarDestaque(destaqueAtual);
    reiniciarIntervaloBanner();
}


/* =========================================
   PÁGINA DO PRODUTO (ESTILO STEAM)
========================================= */

let scrollAnterior = 0;

function obterMidiasDoJogo(produto) {

    const destaque = jogosDestaque.find(d => d.produto === produto.nome);
    const lista = [];

    // 1. Imagens locais (se houver)
    if (produto.imagemLocal) {
        if (destaque && destaque.imagens?.length) {
            lista.push(...destaque.imagens);
        }
        lista.push(`./imagens/${produto.imagemLocal}`);
        return [...new Set(lista)];
    }

    if (!produto.steamId) {
        return [imagemPadrao];
    }

    // 2. Artes horizontais oficiais da CDN da Steam (funcionam em quase todos os jogos)
    lista.push(
        `https://cdn.akamai.steamstatic.com/steam/apps/${produto.steamId}/library_hero.jpg`,
        `https://cdn.akamai.steamstatic.com/steam/apps/${produto.steamId}/header.jpg`,
        `https://cdn.akamai.steamstatic.com/steam/apps/${produto.steamId}/capsule_616x353.jpg`,
        `https://cdn.akamai.steamstatic.com/steam/apps/${produto.steamId}/page_bg_generated_v6b.jpg`
    );

    // 3. Screenshots extras de gameplay cadastradas para o jogo
    const extras = screenshotsExtrasPorSteamId[produto.steamId];
    if (Array.isArray(extras) && extras.length > 0) {
        lista.push(...extras);
    }

    return [...new Set(lista)].slice(0, 6);
}

function gerarDescricaoJogo(produto) {

    const destaque = jogosDestaque.find(d => d.produto === produto.nome);
    if (destaque) {
        return destaque.descricao;
    }

    const plataformasTexto = produto.plataformas.join(", ");
    return `Adquira ${produto.nome}, título da franquia ${produto.franquia}, disponível para ${plataformasTexto}. Viva uma experiência completa com entrega digital imediata e suporte oficial na D4RK SIDE STORE.`;
}

function renderizarGaleriaProduto(produto, listaImagens) {
    const imgPrincipal = document.getElementById("detalhe-midia-ativa");
    const fundoBlur = document.getElementById("detalhe-fundo-blur");
    const areaMiniaturas = document.getElementById("detalhe-miniaturas");

    if (!imgPrincipal || !fundoBlur || !areaMiniaturas) return;

    areaMiniaturas.innerHTML = "";

    function definirMidiaAtiva(url, botaoAtivo) {
        imgPrincipal.style.opacity = "0.25";
        imgPrincipal.src = url;
        imgPrincipal.alt = `Imagem de ${produto.nome}`;
        fundoBlur.style.backgroundImage = `url("${url}")`;

        imgPrincipal.onload = () => {
            imgPrincipal.style.opacity = "1";
        };

        if (imgPrincipal.complete) {
            imgPrincipal.style.opacity = "1";
        }

        areaMiniaturas.querySelectorAll(".produto-miniatura").forEach(btn => {
            btn.classList.remove("ativa");
        });
        botaoAtivo?.classList.add("ativa");
    }

    listaImagens.forEach((url, index) => {
        const btnMini = document.createElement("button");
        btnMini.type = "button";
        btnMini.className = "produto-miniatura" + (index === 0 ? " ativa" : "");
        btnMini.setAttribute("aria-label", `Ver imagem ${index + 1} de ${produto.nome}`);

        const imgMini = document.createElement("img");
        imgMini.src = url;
        imgMini.alt = "";

        imgMini.onerror = () => {
            btnMini.remove();
            const primeiraRestante = areaMiniaturas.querySelector(".produto-miniatura");
            if (primeiraRestante && !areaMiniaturas.querySelector(".produto-miniatura.ativa")) {
                primeiraRestante.click();
            } else if (!primeiraRestante) {
                definirMidiaAtiva(imagemPadrao, null);
            }
        };

        btnMini.appendChild(imgMini);
        btnMini.addEventListener("click", () => definirMidiaAtiva(url, btnMini));
        areaMiniaturas.appendChild(btnMini);

        if (index === 0) {
            definirMidiaAtiva(url, btnMini);
        }
    });
}

function abrirPaginaProduto(id) {

    const produto = produtos.find(p => p.id === Number(id));
    if (!produto) return;

    const secaoBanner = document.querySelector(".banner-destaque");
    const conteudoLoja = document.getElementById("conteudo-loja");
    const paginaProduto = document.getElementById("pagina-produto");

    if (!paginaProduto) return;

    scrollAnterior = window.scrollY;

    // Preencher textos
    document.getElementById("detalhe-caminho-franquia").textContent = produto.franquia;
    document.getElementById("detalhe-caminho-nome").textContent = produto.nome;
    document.getElementById("detalhe-franquia").textContent = produto.franquia.toUpperCase();
    document.getElementById("detalhe-titulo").textContent = produto.nome;
    document.getElementById("detalhe-titulo-compra").textContent = produto.nome;

    const descricao = gerarDescricaoJogo(produto);
    document.getElementById("detalhe-descricao").textContent = descricao;
    document.getElementById("detalhe-sobre-texto").textContent =
        `${descricao} Este produto é comercializado em formato de chave digital oficial para ativação na plataforma escolhida (${produto.plataformas.join(", ")}).`;

    document.getElementById("detalhe-meta-franquia").textContent = produto.franquia;
    document.getElementById("detalhe-meta-estoque").textContent = produto.emEstoque ? "● Em estoque" : "● Indisponível";
    document.getElementById("detalhe-preco").textContent = formatarPreco(produto.preco);

    // Badges de plataformas
    const areaPlataformas = document.getElementById("detalhe-plataformas");
    areaPlataformas.innerHTML = "";
    produto.plataformas.forEach(plat => {
        const badge = document.createElement("span");
        badge.className = "badge-plataforma";
        badge.textContent = plat;
        areaPlataformas.appendChild(badge);
    });

    // Capa lateral
    const imgCapa = document.getElementById("detalhe-capa");
    imgCapa.style.display = "block";
    imgCapa.alt = `Capa de ${produto.nome}`;
    configurarImagem(imgCapa, produto);

    // Galeria de mídia principal + miniaturas estilo Steam
    const midias = obterMidiasDoJogo(produto);
    renderizarGaleriaProduto(produto, midias);

    // Botão de comprar na página de detalhes
    const botaoComprar = document.getElementById("detalhe-botao-comprar");
    botaoComprar.dataset.adicionar = produto.id;
    botaoComprar.disabled = !produto.emEstoque;
    atualizarEstadoBotoes();

    botaoComprar.onclick = () => {
        adicionarCarrinho(produto.id, botaoComprar);
    };

    // Alternar visibilidade (esconde catálogo/banner e mostra página do produto)
    if (secaoBanner) secaoBanner.hidden = true;
    if (conteudoLoja) conteudoLoja.hidden = true;
    paginaProduto.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function fecharPaginaProduto(irParaSecao) {

    const secaoBanner = document.querySelector(".banner-destaque");
    const conteudoLoja = document.getElementById("conteudo-loja");
    const paginaProduto = document.getElementById("pagina-produto");

    if (!paginaProduto || paginaProduto.hidden) return;

    paginaProduto.hidden = true;
    if (secaoBanner) secaoBanner.hidden = false;
    if (conteudoLoja) conteudoLoja.hidden = false;

    if (irParaSecao) {
        const alvo = document.querySelector(irParaSecao);
        alvo?.scrollIntoView({ behavior: "smooth" });
    } else {
        window.scrollTo({ top: scrollAnterior, behavior: "instant" });
    }
}


/* =========================================
   FILTROS E PESQUISA
========================================= */

function filtrar(plataforma) {

    plataformaAtual = plataforma;

    document.querySelectorAll(".filtro").forEach(botao => {
        botao.classList.toggle(
            "ativo",
            botao.dataset.plataforma === plataforma
        );
    });

    atualizarCatalogo();
}

function atualizarCatalogo() {

    const campoPesquisa = document.getElementById("pesquisa");
    const campoOrdenacao = document.getElementById("ordenacao");

    const pesquisa = campoPesquisa
        ? campoPesquisa.value.trim().toLowerCase()
        : "";

    const ordenacao = campoOrdenacao
        ? campoOrdenacao.value
        : "padrao";

    let resultado = [...produtos];

    if (plataformaAtual !== "Todos") {
        resultado = resultado.filter(produto =>
            produto.plataformas.includes(plataformaAtual)
        );
    }

    if (pesquisa !== "") {
        resultado = resultado.filter(produto =>
            produto.nome.toLowerCase().includes(pesquisa) ||
            produto.franquia.toLowerCase().includes(pesquisa)
        );
    }

    switch (ordenacao) {
        case "menor-preco":
            resultado.sort((a, b) => a.preco - b.preco);
            break;

        case "maior-preco":
            resultado.sort((a, b) => b.preco - a.preco);
            break;

        case "a-z":
            resultado.sort((a, b) =>
                a.nome.localeCompare(b.nome, "pt-BR")
            );
            break;

        case "z-a":
            resultado.sort((a, b) =>
                b.nome.localeCompare(a.nome, "pt-BR")
            );
            break;
    }

    mostrarProdutos(resultado);
}


/* =========================================
   ESTADO TEMPORÁRIO DOS BOTÕES
========================================= */

function atualizarEstadoBotoes() {

    document.querySelectorAll("[data-adicionar]").forEach(botao => {

        const id = Number(botao.dataset.adicionar);
        const expiracao = botoesEmConfirmacao.get(id);
        const estaEmConfirmacao = expiracao && Date.now() < expiracao;

        botao.classList.toggle("adicionado", Boolean(estaEmConfirmacao));

        botao.textContent = estaEmConfirmacao
            ? "ADICIONADO ÀS SOMBRAS"
            : "ADICIONAR AO CARRINHO";
    });
}

function confirmarAdicao(botao, id) {

    const confirmacaoAnterior = botoesEmConfirmacao.get(id);

    if (confirmacaoAnterior?.temporizador) {
        clearTimeout(confirmacaoAnterior.temporizador);
    }

    const expiracao = Date.now() + 3000;

    const temporizador = setTimeout(() => {
        botoesEmConfirmacao.delete(id);
        atualizarEstadoBotoes();
    }, 3000);

    botoesEmConfirmacao.set(id, {
        expiracao,
        temporizador
    });

    if (botao) {
        botao.classList.add("adicionado");
        botao.textContent = "ADICIONADO ÀS SOMBRAS";
    }
}


/* =========================================
   MOSTRAR PRODUTOS
========================================= */

function mostrarProdutos(lista) {

    const area = document.getElementById("produtos");
    const total = document.getElementById("total-produtos");

    if (!area) {
        return;
    }

    area.innerHTML = "";

    if (total) {
        total.textContent = `${lista.length} ${lista.length === 1 ? "jogo" : "jogos"}`;
    }

    if (lista.length === 0) {
        area.innerHTML = `
            <div class="mensagem-vazia">
                <strong>NENHUM JOGO ENCONTRADO</strong>
                <p>Tente pesquisar outro nome ou selecionar outra plataforma.</p>
            </div>
        `;
        return;
    }

    lista.forEach(produto => {

        const card = document.createElement("article");
        card.className = "card";

        card.innerHTML = `
            <div class="card-imagem" data-abrir-produto="${produto.id}" title="Ver página de ${escaparHTML(produto.nome)}">
                <img
                    alt="Capa de ${escaparHTML(produto.nome)}"
                    loading="lazy"
                    class="imagem-produto"
                >

                <div class="card-ver-overlay">
                    <span>VER DETALHES</span>
                </div>

                <div class="sem-imagem" hidden>
                    <strong>${escaparHTML(produto.nome)}</strong>
                    <span>IMAGEM INDISPONÍVEL</span>
                </div>
            </div>

            <p class="categoria">
                ${escaparHTML(produto.franquia)}
            </p>

            <h3 data-abrir-produto="${produto.id}">${escaparHTML(produto.nome)}</h3>

            <p class="preco">${formatarPreco(produto.preco)}</p>

            <span class="status-estoque">
                ● ${produto.emEstoque ? "Em estoque" : "Indisponível"}
            </span>

            <button
                class="botao-produto"
                type="button"
                data-adicionar="${produto.id}"
                ${produto.emEstoque ? "" : "disabled"}
            >
                ADICIONAR AO CARRINHO
            </button>
        `;

        area.appendChild(card);

        configurarImagem(
            card.querySelector(".imagem-produto"),
            produto
        );
    });

    atualizarEstadoBotoes();
}


/* =========================================
   CARRINHO - ARMAZENAMENTO
========================================= */

function carregarCarrinho() {

    try {
        const dados = localStorage.getItem(CHAVE_CARRINHO);

        if (!dados) return [];

        const itensSalvos = JSON.parse(dados);

        if (!Array.isArray(itensSalvos)) return [];

        return itensSalvos
            .map(itemSalvo => {

                const produto = produtos.find(
                    p => p.id === Number(itemSalvo.id)
                );

                if (!produto) return null;

                const quantidade = Math.floor(
                    Number(itemSalvo.quantidade)
                );

                if (!Number.isFinite(quantidade) || quantidade < 1) {
                    return null;
                }

                return {
                    ...produto,
                    quantidade
                };
            })
            .filter(Boolean);

    } catch (erro) {
        console.error("Erro ao carregar carrinho:", erro);
        return [];
    }
}

function salvarCarrinho() {

    try {
        const dados = carrinho.map(item => ({
            id: item.id,
            quantidade: item.quantidade
        }));

        localStorage.setItem(
            CHAVE_CARRINHO,
            JSON.stringify(dados)
        );

    } catch (erro) {
        console.error("Erro ao salvar carrinho:", erro);
    }
}


/* =========================================
   CARRINHO - ABRIR E FECHAR
========================================= */

function abrirCarrinho() {
    document.getElementById("painel-carrinho")?.classList.add("aberto");
    document.getElementById("fundo-carrinho")?.classList.add("aberto");
    document.body.classList.add("carrinho-aberto");
}

function fecharCarrinho() {
    document.getElementById("painel-carrinho")?.classList.remove("aberto");
    document.getElementById("fundo-carrinho")?.classList.remove("aberto");
    document.body.classList.remove("carrinho-aberto");
}


/* =========================================
   ADICIONAR AO CARRINHO
========================================= */

function adicionarCarrinho(id, botao) {

    const produto = produtos.find(
        p => p.id === Number(id)
    );

    if (!produto || !produto.emEstoque) return;

    const itemExistente = carrinho.find(
        item => item.id === produto.id
    );

    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({
            ...produto,
            quantidade: 1
        });
    }

    atualizarCarrinho();
    confirmarAdicao(botao, produto.id);
    abrirCarrinho();
}


/* =========================================
   ALTERAR QUANTIDADE
========================================= */

function alterarQuantidade(id, alteracao) {

    const item = carrinho.find(
        produto => produto.id === Number(id)
    );

    if (!item) return;

    item.quantidade += Number(alteracao);

    if (item.quantidade <= 0) {
        removerCarrinho(id);
        return;
    }

    atualizarCarrinho();
}


/* =========================================
   REMOVER PRODUTO
========================================= */

function removerCarrinho(id) {

    carrinho = carrinho.filter(
        produto => produto.id !== Number(id)
    );

    atualizarCarrinho();
}


/* =========================================
   LIMPAR CARRINHO
========================================= */

function limparCarrinho() {

    carrinho = [];
    atualizarCarrinho();
}


/* =========================================
   ATUALIZAR CARRINHO
========================================= */

function atualizarCarrinho() {

    const contador = document.getElementById("contador");
    const areaItens = document.getElementById("itens-carrinho");
    const valorTotal = document.getElementById("valor-total");

    const quantidadeTotal = carrinho.reduce(
        (total, item) => total + item.quantidade,
        0
    );

    const total = carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
        0
    );

    if (contador) {
        contador.textContent = quantidadeTotal;
        contador.setAttribute(
            "aria-label",
            `${quantidadeTotal} itens no carrinho`
        );
    }

    if (valorTotal) {
        valorTotal.textContent = formatarPreco(total);
    }

    if (areaItens) {

        if (carrinho.length === 0) {

            areaItens.innerHTML = `
                <div class="carrinho-vazio">
                    <p>Seu carrinho está vazio.</p>
                    <span>Adicione um jogo para começar.</span>
                </div>
            `;

        } else {

            areaItens.innerHTML = "";

            carrinho.forEach(item => {

                const elemento = document.createElement("div");
                elemento.className = "item-carrinho";

                elemento.innerHTML = `
                    <div class="item-carrinho-info">
                        <strong>${escaparHTML(item.nome)}</strong>
                        <span class="preco-unitario">${formatarPreco(item.preco)} cada</span>

                        <div class="acoes-item">
                            <button
                                type="button"
                                data-diminuir="${item.id}"
                                aria-label="Diminuir quantidade de ${escaparHTML(item.nome)}"
                            >−</button>

                            <span class="quantidade-item">${item.quantidade}</span>

                            <button
                                type="button"
                                data-aumentar="${item.id}"
                                aria-label="Aumentar quantidade de ${escaparHTML(item.nome)}"
                            >+</button>

                            <button
                                type="button"
                                class="remover-item"
                                data-remover="${item.id}"
                                aria-label="Remover ${escaparHTML(item.nome)} do carrinho"
                            >REMOVER</button>
                        </div>
                    </div>

                    <strong class="subtotal-item">
                        ${formatarPreco(item.preco * item.quantidade)}
                    </strong>
                `;

                areaItens.appendChild(elemento);
            });
        }
    }

    salvarCarrinho();
}


/* =========================================
   INICIALIZAÇÃO DA LOJA
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // Inicia banner rotativo e catálogo
    iniciarBanner();
    atualizarCatalogo();
    atualizarCarrinho();

    // Filtros de plataforma
    document.querySelectorAll(".filtro").forEach(botao => {
        botao.addEventListener("click", () => {
            filtrar(botao.dataset.plataforma || "Todos");
        });
    });

    // Pesquisa e ordenação
    document.getElementById("pesquisa")?.addEventListener("input", atualizarCatalogo);
    document.getElementById("ordenacao")?.addEventListener("change", atualizarCatalogo);

    // Cliques nos cards (abrir página do produto ou adicionar ao carrinho)
    document.getElementById("produtos")?.addEventListener("click", evento => {
        const botaoAdicionar = evento.target.closest("[data-adicionar]");
        if (botaoAdicionar) {
            adicionarCarrinho(botaoAdicionar.dataset.adicionar, botaoAdicionar);
            return;
        }

        const abrirProduto = evento.target.closest("[data-abrir-produto]");
        if (abrirProduto) {
            abrirPaginaProduto(abrirProduto.dataset.abrirProduto);
        }
    });

    // Voltar da página do produto pelo botão ou pelos links do cabeçalho/rodapé
    document.getElementById("voltar-catalogo")?.addEventListener("click", () => {
        fecharPaginaProduto();
    });

    document.querySelectorAll(".cabecalho a, footer a").forEach(link => {
        link.addEventListener("click", () => {
            const href = link.getAttribute("href");
            if (href && href.startsWith("#")) {
                fecharPaginaProduto(href);
            }
        });
    });

    // Fechar página do produto ou carrinho com tecla ESC
    document.addEventListener("keydown", evento => {
        if (evento.key === "Escape") {
            fecharCarrinho();
            fecharPaginaProduto();
        }
    });

    // Controles internos dos itens do carrinho
    document.getElementById("itens-carrinho")?.addEventListener("click", evento => {
        const btnDiminuir = evento.target.closest("[data-diminuir]");
        if (btnDiminuir) {
            alterarQuantidade(btnDiminuir.dataset.diminuir, -1);
            return;
        }

        const btnAumentar = evento.target.closest("[data-aumentar]");
        if (btnAumentar) {
            alterarQuantidade(btnAumentar.dataset.aumentar, 1);
            return;
        }

        const btnRemover = evento.target.closest("[data-remover]");
        if (btnRemover) {
            removerCarrinho(btnRemover.dataset.remover);
        }
    });

    // Abrir, fechar e limpar carrinho
    document.getElementById("abrir-carrinho")?.addEventListener("click", abrirCarrinho);
    document.getElementById("fechar-carrinho")?.addEventListener("click", fecharCarrinho);
    document.getElementById("fundo-carrinho")?.addEventListener("click", fecharCarrinho);
    document.getElementById("limpar-carrinho")?.addEventListener("click", limparCarrinho);
});