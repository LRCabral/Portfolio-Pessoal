const seletorTema = document.getElementById("theme-select");
const elementoRaiz = document.documentElement;
const chaveTema = "preferencia-tema";
const temasValidos = ["system", "dark", "light"];

function aplicarTema(tema) {
    const temaSelecionado = temasValidos.includes(tema) ? tema : "system";
    elementoRaiz.dataset.theme = temaSelecionado;

    if (seletorTema) {
        seletorTema.value = temaSelecionado;
    }
}

let temaSalvo = "system";

try {
    temaSalvo = localStorage.getItem(chaveTema) || "system";
} catch (erro) {
    temaSalvo = "system";
}

aplicarTema(temaSalvo);

if (seletorTema) {
    seletorTema.addEventListener("change", function () {
        aplicarTema(seletorTema.value);

        try {
            localStorage.setItem(chaveTema, seletorTema.value);
        } catch (erro) {
            console.warn("Não foi possível salvar a preferência de tema.");
        }
    });
}

const projetos = {
    "alo-recife": {
        titulo: "Alô Recife",
        descricao: "Projeto acadêmico de turismo desenvolvido para apresentar destinos do Recife de maneira interativa. O visitante responde a um questionário e recebe recomendações compatíveis com suas preferências, com informações dos locais e rotas acessíveis por QR Code.",
        contribuicao: "Criei a interface interativa do totem, desenvolvendo a lógica do questionário e a exibição das recomendações. Também implementei a funcionalidade de geração de QR Code para cada destino recomendado. Por fim, adicionei a funcionalidade para alternar entre diferentes idiomas a partir da preferência do usuário.",
        tecnologias: ["HTML", "CSS", "JavaScript", "Python", "C++"],
        repositorio: "https://github.com/rafaellcosta-s/Projeto_1-Alo_recife"
    },
    "echoes-of-the-tower": {
        titulo: "Echoes of the Tower",
        descricao: "Jogo de aventura desenvolvido com Bitsy para uma atividade acadêmica de Introdução à Computação. Com a aplicação do hack Bitsy Gravity, o projeto incorpora desafios de plataforma e mecânicas de gravidade ao longo de uma torre misteriosa.",
        contribuicao: "Colaborei com modificações e experimentos no código do jogo, implantação do hack Bitsy Gravity e Bitsy Backdrops, além de iniciar o desenvolvimento de um hack próprio para teletransportar o personagem.",
        tecnologias: ["Bitsy", "JavaScript"],
        repositorio: "https://github.com/Steven794/Projeto-Jogo"
    },
    "sentinelalog": {
        titulo: "SentinelaLog",
        descricao: "Sistema desenvolvido em Python para uma escola fictícia. Reúne funcionalidades de gerenciamento e consulta de informações para diferentes perfis de usuários, além do registro de tentativas suspeitas de login.",
        contribuicao: "Contribuí com melhorias na exibição das notas, na organização das informações apresentadas no terminal e na interação por meio de mensagens e entradas.",
        tecnologias: ["Python"],
        repositorio: "https://github.com/Steven794/Projeto_Python"
    }
};

const modal = document.getElementById("modal-projeto");
const modalTitulo = document.getElementById("modal-titulo");
const modalDescricao = document.getElementById("modal-descricao");
const modalContribuicao = document.getElementById("modal-contribuicao-texto");
const modalTecnologias = document.getElementById("modal-tecnologias");
const modalRepositorio = document.getElementById("modal-repositorio");
const botaoFechar = document.getElementById("fechar-modal");
const botoesDetalhes = document.querySelectorAll(".projeto-detalhes-btn");

if (modal && modalTitulo && modalDescricao && modalContribuicao && modalTecnologias && modalRepositorio) {
    botoesDetalhes.forEach(function (botao) {
        botao.addEventListener("click", function () {
            const projeto = projetos[botao.dataset.projeto];

            if (!projeto) {
                return;
            }

            modalTitulo.textContent = projeto.titulo;
            modalDescricao.textContent = projeto.descricao;
            modalContribuicao.textContent = projeto.contribuicao;
            modalRepositorio.href = projeto.repositorio;
            modalTecnologias.replaceChildren();

            projeto.tecnologias.forEach(function (tecnologia) {
                const item = document.createElement("li");
                item.textContent = tecnologia;
                modalTecnologias.appendChild(item);
            });

            modal.showModal();
        });
    });

    if (botaoFechar) {
        botaoFechar.addEventListener("click", function () {
            modal.close();
        });
    }

    modal.addEventListener("click", function (evento) {
        if (evento.target === modal) {
            modal.close();
        }
    });
}

const spotifyWidget = document.getElementById("spotify-widget");
const spotifyToggle = document.getElementById("spotify-toggle");

if (spotifyWidget && spotifyToggle) {
    spotifyToggle.addEventListener("click", function () {
        const recolhido = spotifyWidget.classList.toggle("is-collapsed");
        spotifyToggle.setAttribute("aria-expanded", String(!recolhido));
        spotifyToggle.textContent = recolhido ? "🎧 Ouvir trilha sonora" : "Recolher player";
    });
}

const barraProgresso = document.getElementById("barra-progresso");

if (barraProgresso) {
    let atualizacaoPendente = false;

    function atualizarProgresso() {
        const alturaRolavel = document.documentElement.scrollHeight - window.innerHeight;
        const distanciaRolada = window.scrollY;
        const progresso = alturaRolavel > 0
            ? Math.min(100, Math.max(0, (distanciaRolada / alturaRolavel) * 100))
            : 0;

        barraProgresso.style.transform = `scaleX(${progresso / 100})`;
        atualizacaoPendente = false;
    }

    function solicitarAtualizacao() {
        if (!atualizacaoPendente) {
            window.requestAnimationFrame(atualizarProgresso);
            atualizacaoPendente = true;
        }
    }

    window.addEventListener("scroll", solicitarAtualizacao, { passive: true });
    window.addEventListener("resize", solicitarAtualizacao);
    atualizarProgresso();
}
