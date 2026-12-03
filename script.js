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

const traducoes = {
    pt: {
        "skip": "Pular para o conteúdo",
        "nav.label": "Navegação principal",
        "nav.inicio": "Início", "nav.sobre": "Sobre", "nav.projetos": "Projetos", "nav.contato": "Contato",
        "tema.label": "Tema do site", "tema.system": "Padrão do sistema", "tema.dark": "Tema escuro", "tema.light": "Tema claro",
        "idioma.label": "Idioma do site",
        "spotify.aria": "Player do Spotify", "spotify.iframe": "Player incorporado do Spotify",
        "spotify.abrir": "🎧 Ouvir trilha sonora", "spotify.fechar": "Recolher player",
        "footer.texto": "© 2026 Rodolfo Cabral · Feito com HTML, CSS e JavaScript",
        "foto.alt": "Foto de Rodolfo Cabral",
        "desc.site": "Portfólio pessoal de Rodolfo Cabral, estudante de Ciência da Computação na CESAR School.",
        "titulo.inicio": "Portfólio Profissional | Rodolfo Cabral",
        "titulo.sobre": "Sobre | Rodolfo Cabral",
        "titulo.projetos": "Projetos | Rodolfo Cabral",
        "titulo.contato": "Contato | Rodolfo Cabral",

        "hero.cargo": "Estudante de Ciência da Computação",
        "hero.escola": "CESAR School · 1º período",
        "hero.intro": "Estou construindo minha base em programação e explorando áreas como desenvolvimento de software, cibersegurança e machine learning.",
        "hero.btnProjetos": "Ver projetos", "hero.btnContato": "Falar comigo",
        "home.explore": "Explore o portfólio",
        "home.c1.t": "Sobre mim", "home.c1.d": "Minha formação, conhecimentos e os assuntos que despertam minha curiosidade.", "home.c1.l": "Conhecer →",
        "home.c2.t": "Projetos", "home.c2.d": "Projetos acadêmicos individuais e em grupo, com minha participação em cada um.", "home.c2.l": "Ver projetos →",
        "home.c3.t": "Contato", "home.c3.d": "Encontre-me no LinkedIn e no GitHub para conversar ou acompanhar meu código.", "home.c3.l": "Entrar em contato →",
        "home.tec": "Tecnologias em foco",
        "home.destaque": "Projeto em destaque",
        "home.todos": "Ver todos os projetos",

        "pg.sobre.titulo": "Sobre Mim", "pg.sobre.sub": "Quem sou eu, o que estudo e o que me motiva.",
        "sobre.bio": "Apresentação",
        "sobre.p1": "Olá! Meu nome é Luiz Rodolfo Cabral e sou estudante de Ciência da Computação na CESAR School. Atualmente, estou cursando o primeiro período e desenvolvendo minha base em Python, JavaScript, HTML, CSS e Arduino. Tenho interesse em novas tecnologias e desenvolvimento de software, além de curiosidade por áreas como Cibersegurança e Machine Learning.",
        "sobre.p2": "Este portfólio reúne o que venho aprendendo nas aulas e nos projetos do curso, e será atualizado ao longo da minha jornada acadêmica e profissional.",
        "sobre.form": "Formação", "sobre.curso": "Ciência da Computação", "sobre.status": "Cursando o 1º período",
        "sobre.skills": "Conhecimentos e ferramentas", "sobre.lang": "Linguagens", "sobre.hw": "Hardware", "sobre.tools": "Ferramentas",
        "sobre.int": "Interesses",
        "int.1.t": "Desenvolvimento de software", "int.1.d": "Transformar ideias em programas e sites que funcionam de verdade.",
        "int.2.t": "Cibersegurança", "int.2.d": "Entender como sistemas são protegidos e como tentativas suspeitas podem ser detectadas.",
        "int.3.t": "Machine Learning", "int.3.d": "Descobrir como computadores aprendem a partir de dados.",
        "int.4.t": "Desenvolvimento de jogos", "int.4.d": "Aprender sobre game design, programação de jogos e como tornar a experiência ideal para os jogadores.",
        "sobre.next": "Próximos passos",
        "sobre.nextp": "Aprofundar meus conhecimentos em Python e JavaScript, explorar cibersegurança e machine learning, trabalhar em novos projetos individuais para aprimorar minhas habilidades e continuar publicando projetos aqui.",

        "pg.projetos.titulo": "Meus Projetos", "pg.projetos.sub": "Projetos acadêmicos desenvolvidos no primeiro período, em atividades individuais e em grupo.",
        "proj.lista": "Lista de projetos", "proj.btn": "Ver detalhes",
        "proj.alo.alt": "Imagem representativa do projeto Alô Recife",
        "proj.alo.d": "Experiência interativa de turismo que recomenda destinos no Recife de acordo com as preferências dos visitantes, facilitando a descoberta de passeios pela cidade.",
        "proj.echoes.alt": "Ilustração provisória do jogo Echoes of the Tower",
        "proj.echoes.d": "Jogo de aventura e plataforma desenvolvido com Bitsy. Com o hack Bitsy Gravity, a protagonista enfrenta desafios ao subir uma torre misteriosa.",
        "proj.sentinela.alt": "Imagem representativa do projeto SentinelaLog",
        "proj.sentinela.d": "Sistema em Python para uma escola fictícia, com gerenciamento de informações por diferentes perfis de usuários e registro de tentativas suspeitas de login.",
        "proj.mais.t": "Mais projetos em breve",
        "proj.mais.d": "Este espaço será atualizado conforme eu desenvolver novos projetos ao longo da graduação.",
        "modal.fechar": "Fechar janela", "modal.etiqueta": "Projeto acadêmico · 1º período",
        "modal.part": "Minha participação", "modal.tec": "Tecnologias e ferramentas", "modal.repo": "Ver repositório no GitHub",

        "pg.contato.titulo": "Contato", "pg.contato.sub": "Vamos conversar? Me encontre nas plataformas abaixo.",
        "contato.canais": "Canais de contato",
        "contato.p": "Quer conhecer mais sobre meus projetos ou entrar em contato? Me encontre nas plataformas abaixo!",
        "contato.li.d": "Para networking, oportunidades e acompanhar minha trajetória profissional.", "contato.li.b": "Abrir LinkedIn",
        "contato.gh.d": "Para ver o código dos meus projetos e acompanhar o que estou construindo.", "contato.gh.b": "Abrir GitHub"
    },
    en: {
        "skip": "Skip to content",
        "nav.label": "Main navigation",
        "nav.inicio": "Home", "nav.sobre": "About", "nav.projetos": "Projects", "nav.contato": "Contact",
        "tema.label": "Site theme", "tema.system": "System default", "tema.dark": "Dark theme", "tema.light": "Light theme",
        "idioma.label": "Site language",
        "spotify.aria": "Spotify player", "spotify.iframe": "Embedded Spotify player",
        "spotify.abrir": "🎧 Listen to the soundtrack", "spotify.fechar": "Collapse player",
        "footer.texto": "© 2026 Rodolfo Cabral · Built with HTML, CSS and JavaScript",
        "foto.alt": "Photo of Rodolfo Cabral",
        "desc.site": "Personal portfolio of Rodolfo Cabral, Computer Science student at CESAR School.",
        "titulo.inicio": "Professional Portfolio | Rodolfo Cabral",
        "titulo.sobre": "About | Rodolfo Cabral",
        "titulo.projetos": "Projects | Rodolfo Cabral",
        "titulo.contato": "Contact | Rodolfo Cabral",

        "hero.cargo": "Computer Science Student",
        "hero.escola": "CESAR School · 1st semester",
        "hero.intro": "I'm building my foundation in programming and exploring areas such as software development, cybersecurity and machine learning.",
        "hero.btnProjetos": "View projects", "hero.btnContato": "Get in touch",
        "home.explore": "Explore the portfolio",
        "home.c1.t": "About me", "home.c1.d": "My education, skills and the subjects that spark my curiosity.", "home.c1.l": "Learn more →",
        "home.c2.t": "Projects", "home.c2.d": "Individual and group academic projects, with my contribution to each one.", "home.c2.l": "View projects →",
        "home.c3.t": "Contact", "home.c3.d": "Find me on LinkedIn and GitHub to chat or follow my code.", "home.c3.l": "Get in touch →",
        "home.tec": "Technologies in focus",
        "home.destaque": "Featured project",
        "home.todos": "View all projects",

        "pg.sobre.titulo": "About Me", "pg.sobre.sub": "Who I am, what I study and what drives me.",
        "sobre.bio": "Introduction",
        "sobre.p1": "Hello! My name is Luiz Rodolfo Cabral and I'm a Computer Science student at CESAR School. I'm currently in my first semester, building my foundation in Python, JavaScript, HTML, CSS and Arduino. I'm interested in new technologies and software development, and curious about areas such as Cybersecurity and Machine Learning.",
        "sobre.p2": "This portfolio gathers what I've been learning in class and in my course projects, and it will be updated throughout my academic and professional journey.",
        "sobre.form": "Education", "sobre.curso": "Computer Science", "sobre.status": "Currently in the 1st semester",
        "sobre.skills": "Skills and tools", "sobre.lang": "Languages", "sobre.hw": "Hardware", "sobre.tools": "Tools",
        "sobre.int": "Interests",
        "int.1.t": "Software development", "int.1.d": "Turning ideas into programs and websites that actually work.",
        "int.2.t": "Cybersecurity", "int.2.d": "Understanding how systems are protected and how suspicious attempts can be detected.",
        "int.3.t": "Machine Learning", "int.3.d": "Discovering how computers learn from data.",
        "int.4.t": "Game development", "int.4.d": "Learning about game design, game programming and how to make the experience ideal for players.",
        "sobre.next": "Next steps",
        "sobre.nextp": "Deepen my knowledge of Python and JavaScript, explore cybersecurity and machine learning, work on new individual projects to sharpen my skills, and keep publishing projects here.",

        "pg.projetos.titulo": "My Projects", "pg.projetos.sub": "Academic projects developed during my first semester, in individual and group activities.",
        "proj.lista": "Project list", "proj.btn": "View details",
        "proj.alo.alt": "Representative image of the Alô Recife project",
        "proj.alo.d": "Interactive tourism experience that recommends destinations in Recife based on visitors' preferences, making it easier to discover places to visit in the city.",
        "proj.echoes.alt": "Placeholder illustration of the game Echoes of the Tower",
        "proj.echoes.d": "Adventure and platformer game built with Bitsy. With the Bitsy Gravity hack, the protagonist faces challenges while climbing a mysterious tower.",
        "proj.sentinela.alt": "Representative image of the SentinelaLog project",
        "proj.sentinela.d": "Python system for a fictional school, with information management for different user roles and logging of suspicious login attempts.",
        "proj.mais.t": "More projects coming soon",
        "proj.mais.d": "This space will be updated as I develop new projects throughout my degree.",
        "modal.fechar": "Close window", "modal.etiqueta": "Academic project · 1st semester",
        "modal.part": "My contribution", "modal.tec": "Technologies and tools", "modal.repo": "View repository on GitHub",

        "pg.contato.titulo": "Contact", "pg.contato.sub": "Let's talk! Find me on the platforms below.",
        "contato.canais": "Contact channels",
        "contato.p": "Want to know more about my projects or get in touch? Find me on the platforms below!",
        "contato.li.d": "For networking, opportunities and following my professional journey.", "contato.li.b": "Open LinkedIn",
        "contato.gh.d": "To see the code of my projects and follow what I'm building.", "contato.gh.b": "Open GitHub"
    }
};

const chaveIdioma = "preferencia-idioma";
const idiomasValidos = ["pt", "en"];
const seletorIdioma = document.getElementById("lang-select");
let idiomaAtual = "pt";

function t(chave) {
    const dicionario = traducoes[idiomaAtual] || traducoes.pt;
    return dicionario[chave] !== undefined ? dicionario[chave] : traducoes.pt[chave];
}

function aplicarIdioma(idioma) {
    idiomaAtual = idiomasValidos.includes(idioma) ? idioma : "pt";
    elementoRaiz.lang = idiomaAtual === "en" ? "en" : "pt-BR";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
        el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
        el.alt = t(el.dataset.i18nAlt);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
        el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
        el.title = t(el.dataset.i18nTitle);
    });
    document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
        el.content = t(el.dataset.i18nContent);
    });

    if (seletorIdioma) {
        seletorIdioma.value = idiomaAtual;
    }

    atualizarTextoSpotify();
}

let idiomaSalvo = "pt";

try {
    idiomaSalvo = localStorage.getItem(chaveIdioma) || "pt";
} catch (erro) {
    idiomaSalvo = "pt";
}

if (seletorIdioma) {
    seletorIdioma.addEventListener("change", function () {
        aplicarIdioma(seletorIdioma.value);

        try {
            localStorage.setItem(chaveIdioma, idiomaAtual);
        } catch (erro) {
            console.warn("Não foi possível salvar a preferência de idioma.");
        }
    });
}

const projetos = {
    "alo-recife": {
        titulo: "Alô Recife",
        repositorio: "https://github.com/rafaellcosta-s/Projeto_1-Alo_recife",
        tecnologias: ["HTML", "CSS", "JavaScript", "Python", "C++"],
        pt: {
            descricao: "Projeto acadêmico de turismo desenvolvido para apresentar destinos do Recife de maneira interativa. O visitante responde a um questionário e recebe recomendações compatíveis com suas preferências, com informações dos locais e rotas acessíveis por QR Code.",
            contribuicao: "Criei a interface interativa do totem, desenvolvendo a lógica do questionário e a exibição das recomendações. Também implementei a funcionalidade de geração de QR Code para cada destino recomendado. Por fim, adicionei a funcionalidade para alternar entre diferentes idiomas a partir da preferência do usuário."
        },
        en: {
            descricao: "Academic tourism project built to present destinations in Recife interactively. Visitors answer a questionnaire and get recommendations that match their preferences, with place information and routes accessible via QR Code.",
            contribuicao: "I created the interactive kiosk interface, building the questionnaire logic and the display of recommendations. I also implemented QR Code generation for each recommended destination. Finally, I added the feature to switch between different languages based on the user's preference."
        }
    },
    "echoes-of-the-tower": {
        titulo: "Echoes of the Tower",
        repositorio: "https://github.com/Steven794/Projeto-Jogo",
        tecnologias: ["Bitsy", "JavaScript"],
        pt: {
            descricao: "Jogo de aventura desenvolvido com Bitsy para uma atividade acadêmica de Introdução à Computação. Com a aplicação do hack Bitsy Gravity, o projeto incorpora desafios de plataforma e mecânicas de gravidade ao longo de uma torre misteriosa.",
            contribuicao: "Colaborei com modificações e experimentos no código do jogo, implantação do hack Bitsy Gravity e Bitsy Backdrops, além de iniciar o desenvolvimento de um hack próprio para teletransportar o personagem."
        },
        en: {
            descricao: "Adventure game built with Bitsy for an Introduction to Computing assignment. Using the Bitsy Gravity hack, the project features platforming challenges and gravity mechanics throughout a mysterious tower.",
            contribuicao: "I contributed code changes and experiments, applied the Bitsy Gravity and Bitsy Backdrops hacks, and started developing a custom hack to teleport the character."
        }
    },
    "sentinelalog": {
        titulo: "SentinelaLog",
        repositorio: "https://github.com/Steven794/Projeto_Python",
        tecnologias: ["Python"],
        pt: {
            descricao: "Sistema desenvolvido em Python para uma escola fictícia. Reúne funcionalidades de gerenciamento e consulta de informações para diferentes perfis de usuários, além do registro de tentativas suspeitas de login.",
            contribuicao: "Contribuí com melhorias na exibição das notas, na organização das informações apresentadas no terminal e na interação por meio de mensagens e entradas."
        },
        en: {
            descricao: "System built in Python for a fictional school. It combines information management and lookup features for different user roles, along with logging of suspicious login attempts.",
            contribuicao: "I contributed improvements to how grades are displayed, to the organization of information shown in the terminal, and to the interaction through messages and inputs."
        }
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

            const textos = projeto[idiomaAtual] || projeto.pt;

            modalTitulo.textContent = projeto.titulo;
            modalDescricao.textContent = textos.descricao;
            modalContribuicao.textContent = textos.contribuicao;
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

function atualizarTextoSpotify() {
    if (!spotifyWidget || !spotifyToggle) {
        return;
    }

    const recolhido = spotifyWidget.classList.contains("is-collapsed");
    spotifyToggle.textContent = recolhido ? t("spotify.abrir") : t("spotify.fechar");
}

if (spotifyWidget && spotifyToggle) {
    spotifyToggle.addEventListener("click", function () {
        const recolhido = spotifyWidget.classList.toggle("is-collapsed");
        spotifyToggle.setAttribute("aria-expanded", String(!recolhido));
        atualizarTextoSpotify();
    });
}

aplicarIdioma(idiomaSalvo);
