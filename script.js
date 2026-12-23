// ==========================================
// 1. ATUALIZAR O ANO AUTOMATICAMENTE
// ==========================================

/*
    HTML correspondente:

    <span id="ano"></span>

    getElementById procura um elemento pelo seu id.
*/

const ano = document.getElementById("ano");


// Obtém o ano atual e insere no rodapé
ano.textContent = new Date().getFullYear();


// ==========================================
// 2. ANIMAÇÃO DOS PROJETOS
// ==========================================

/*
    querySelectorAll seleciona todos os elementos
    que possuem a classe card.
*/

const cards = document.querySelectorAll(".card");


// Verifica se o usuário prefere reduzir animações
const reduzirMovimento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


// Executa somente se as animações estiverem permitidas
if (!reduzirMovimento.matches && "IntersectionObserver" in window) {

    /*
        IntersectionObserver identifica quando
        os projetos entram na área visível da tela.
    */

    const observador = new IntersectionObserver((entradas) => {

        // Percorre cada projeto observado
        entradas.forEach((entrada) => {

            // Verifica se o projeto está visível
            if (entrada.isIntersecting) {

                // Executa a animação de entrada
                entrada.target.animate(

                    [
                        // Estado inicial
                        {
                            opacity: 0,
                            transform: "translateY(30px)"
                        },

                        // Estado final
                        {
                            opacity: 1,
                            transform: "translateY(0)"
                        }
                    ],

                    {
                        duration: 600,
                        easing: "ease-out"
                    }

                );

                // Evita repetir a animação
                observador.unobserve(entrada.target);

            }

        });

    });


    // Inicia a observação de cada projeto
    cards.forEach((card) => {

        observador.observe(card);

    });

}


// ==========================================
// 3. CONEXÃO COM OS ELEMENTOS DO HTML
// ==========================================

// Representa a tag principal <html>
const pagina = document.documentElement;


// Busca o seletor de idiomas
const seletorIdioma = document.getElementById("idioma");


// Busca o botão de alteração de tema
const botaoTema = document.getElementById("botao-tema");


// Busca o ícone de sol ou lua
const iconeTema = document.getElementById("icone-tema");


// ==========================================
// 4. SISTEMA DE TRADUÇÃO
// ==========================================

/*
    Este objeto armazena todos os textos do site.

    Cada chave corresponde ao atributo
    data-traducao presente no HTML.

    Exemplo:

    HTML:
    <p data-traducao="saudacao"></p>

    JavaScript:
    saudacao: "Olá, eu sou"
*/

const traducoes = {

    // ==========================================
    // 4.1 PORTUGUÊS
    // ==========================================

    "pt-BR": {

        titulo: "Beatriz Acrizio | TI & Cyber",

        // Menu
        inicio: "Início",
        sobre: "Sobre",
        projetos: "Projetos",
        contato: "Contato",

        // Apresentação
        // Apresentação pessoal
       saudacao: "Olá, eu sou Bia, estudante de Segurança da Informação.",
       profissao: "Analista de Cibersegurança em formação",
       botao: "Ver meus projetos",

        // Sobre mim
        tituloSobre: "Sobre mim",

        bio: `Sou estudante de Segurança da Informação, interessada em cibersegurança, redes de computadores, infraestrutura e análise de dados.

Venho desenvolvendo meus conhecimentos por meio da graduação, estudos independentes e laboratórios práticos. Durante minha formação, tenho explorado conceitos de redes, sistemas operacionais, programação, bancos de dados, criptografia e auditoria forense computacional.

Gosto de compreender o funcionamento dos sistemas, analisar problemas e investigar diferentes possibilidades de solução. Meu objetivo é continuar desenvolvendo minhas habilidades técnicas e construir experiência profissional nas áreas de Segurança da Informação, Tecnologia e Dados.

Também tenho experiência profissional na área comercial e administrativa, onde desenvolvi uma visão prática sobre processos, sistemas, organização e necessidades do negócio. Hoje, busco unir essa experiência aos conhecimentos que venho construindo em tecnologia.`,


        //habilidades
        habilidades: "Habilidades",
        trajetoria: "Trajetória",
tituloHabilidades: "Habilidades",
cat1: "Segurança",
lista1: "Criptografia (teoria)\nCertificação digital (teoria)\nAuditoria forense computacional (teoria)\nGovernança (teoria)",
cat2: "Redes",
lista2: "Análise de tráfego\nProtocolos como DNS e TCP\nPortas de rede",
cat3: "Programação e sistemas",
lista3: "HTML, CSS e JavaScript\nPython e Java (básico)\nLógica de programação\nBanco de dados\nSistemas operacionais",
cat4: "Ferramentas",
lista4: "Wireshark\nNmap\nCisco Packet Tracer\nDBeaver\nGitHub\nVisual Studio Code",
tituloTrajetoria: "Minha trajetória",
etapa1: "Início na graduação",
texto1: "Após o ensino médio, comecei Segurança da Informação na Anhanguera, na modalidade EAD.",
etapa2: "Ensino presencial",
texto2: "No terceiro semestre, passei a estudar presencialmente na Uninove.",
etapa3: "Momento atual",
texto3: "Estou no quarto semestre, aprofundando teoria e prática em segurança, redes e programação.",

        // Projetos
        tituloProjetos: "Meus projetos",

        projeto1: "Projeto 01.  Análise de Tráfego de Rede — Wireshark",
        projeto2: "Criptografia e Certificação Digital",
        projeto3: "Projeto 03",

        descricao1: "Laboratório prático de captura e análise de tráfego de rede utilizando o Wireshark. Exploração de protocolos como DNS e TCP e observação da comunicação entre dispositivos.Descrição do primeiro projeto.",
        descricao2: "Estudos acadêmicos sobre algoritmos criptográficos e seus fundamentos, incluindo DES, 3DES, IDEA, RC2 e RC4, explorando conceitos de proteção da informação e segurança digital.",
        descricao3: "Descrição do terceiro projeto.",

        verProjeto: "Ver projeto →",

        // Contato
        tituloContato: "Entre em contato",
        textoContato: "Estou aberta a oportunidades de estágio e experiências profissionais nas áreas de Tecnologia da Informação, Segurança da Informação e Dados. Entre em contato comigo pelos canais abaixo.",

        email: "Enviar e-mail",

        // Acessibilidade
        idioma: "Selecionar idioma",
        claro: "Ativar tema claro",
        escuro: "Ativar tema escuro"

    },


    // ==========================================
    // 4.2 INGLÊS
    // ==========================================

    "en": {

        titulo:  "Beatriz Acrizio | TI & Cyber",

        // Menu
        inicio: "Home",
        sobre: "About",
        projetos: "Projects",
        contato: "Contact",

        // Apresentação
        saudacao: "Hi, I'm Bia, an Information Security student.",
        profissao: "Aspiring Cybersecurity Analyst",
        botao: "View my projects",

        // Sobre mim
        tituloSobre: "About me",

        bio: `I'm an Information Security student, interested in cybersecurity, computer networks, infrastructure, and data analysis.

I've been developing my knowledge through my degree, independent studies, and hands-on labs. During my studies, I've explored concepts in networking, operating systems, programming, databases, cryptography, and computer forensic auditing.

I enjoy understanding how systems work, analyzing problems, and investigating different possible solutions. My goal is to continue developing my technical skills and gaining professional experience in Information Security, Technology, and Data.

I also have professional experience in sales and administration, where I developed a practical understanding of processes, systems, organization, and business needs. Today, I aim to combine this experience with the knowledge I've been building in technology.`,


// Projetos
        tituloProjetos: "My projects",

        projeto1: "Project 01. Network Traffic Analysis — Wireshark",
        projeto2: "Project 02. Cryptography and Digital Certificates",
        projeto3: "Project 03",

        descricao1: "Academic activities involving digital evidence analysis, integrity verification using hashes, artifact investigation, and forensic procedure documentation.",
        descricao2: "Academic studies on cryptographic algorithms and their fundamentals, including DES, 3DES, IDEA, RC2, and RC4, exploring information protection and digital security concepts.",
        descricao3: "Description of the third project.",

        verProjeto: "View project →",

        // Contato
        tituloContato: "Get in touch",
        textoContato: "I am open to internship opportunities and professional experiences in Information Technology, Information Security, and Data. Feel free to contact me through the channels below.",
        email: "Send email",

        // Acessibilidade
        idioma: "Select language",
        claro: "Activate light mode",
        escuro: "Activate dark mode"

    },


    // ==========================================
    // 4.3 ESPANHOL
    // ==========================================

    "es": {

        titulo:  "Beatriz Acrizio | TI & Cyber",

        // Menu
        inicio: "Inicio",
        sobre: "Sobre mí",
        projetos: "Proyectos",
        contato: "Contacto",

        // Apresentação
        saudacao: "Hola, soy Bia, estudiante de Seguridad de la Información.",

        profissao: "Analista de Ciberseguridad en formación",
        botao: "Ver mis proyectos",

        // Sobre mim
        tituloSobre: "Sobre mí",

      bio: `Soy estudiante de Seguridad de la Información, con interés en ciberseguridad, redes informáticas, infraestructura y análisis de datos.

He desarrollado mis conocimientos a través de mi carrera, el estudio independiente y laboratorios prácticos. Durante mi formación, he explorado conceptos de redes, sistemas operativos, programación, bases de datos, criptografía y auditoría forense informática.

Me gusta entender cómo funcionan los sistemas, analizar problemas e investigar distintas posibilidades de solución. Mi objetivo es seguir desarrollando mis habilidades técnicas y adquirir experiencia profesional en Seguridad de la Información, Tecnología y Datos.

También tengo experiencia profesional en el área comercial y administrativa, donde desarrollé una visión práctica sobre los procesos, los sistemas, la organización y las necesidades del negocio. Hoy busco combinar esa experiencia con los conocimientos que estoy adquiriendo en tecnología.`,


        // Projetos
        tituloProjetos: "Mis proyectos",

        projeto1: "Proyecto 01. Análisis de Tráfico de Red — Wireshark",
        projeto2: "Proyecto 02. Criptografía y Certificación Digital",
        projeto3: "Proyecto 03",

        descricao1: "Laboratorio práctico de captura y análisis de tráfico de red utilizando Wireshark. Exploración de protocolos como DNS y TCP y observación de la comunicación entre dispositivos.",
        descricao: "Estudios académicos sobre algoritmos criptográficos y sus fundamentos, incluidos DES, 3DES, IDEA, RC2 y RC4, explorando conceptos de protección de la información y seguridad digital.",
        descricao3: "Descripción del tercer proyecto.",

        verProjeto: "Ver proyecto →",

        // Contato
        tituloContato: "Ponte en contacto",
        textoContato: "Estoy abierta a oportunidades de prácticas y experiencias profesionales en las áreas de Tecnología de la Información, Seguridad de la Información y Datos. Puedes contactarme a través de los siguientes canales.",


        email: "Enviar correo",

        // Acessibilidade
        idioma: "Seleccionar idioma",
        claro: "Activar tema claro",
        escuro: "Activar tema oscuro"

    }

};


// ==========================================
// 5. FUNÇÃO PARA ALTERAR O IDIOMA
// ==========================================

function trocarIdioma(idioma) {

    // Verifica se o idioma existe no objeto de traduções
    if (!Object.hasOwn(traducoes, idioma)) {
        return;
    }


    // Altera o atributo lang da tag HTML
    pagina.lang = idioma;


    // Atualiza o idioma exibido no seletor
    seletorIdioma.value = idioma;


    // Busca todos os elementos que devem ser traduzidos
    const elementos = document.querySelectorAll(
        "[data-traducao]"
    );


    // Percorre cada elemento encontrado
    elementos.forEach((elemento) => {

        // Identifica a chave do atributo data-traducao
        const chave = elemento.dataset.traducao;


        // Procura o texto correspondente
        const texto = traducoes[idioma][chave];


        // Atualiza o conteúdo se a tradução existir
        if (texto !== undefined) {

            elemento.textContent = texto;

        }

    });


    // Traduz a descrição do seletor de idiomas
    seletorIdioma.setAttribute(
        "aria-label",
        traducoes[idioma].idioma
    );


    // Atualiza a descrição do botão de tema
    atualizarDescricaoTema();

}


// ==========================================
// 6. DETECTAR A MUDANÇA DE IDIOMA
// ==========================================

/*
    O evento change é executado quando o usuário
    seleciona outra opção no seletor.
*/

seletorIdioma.addEventListener("change", function () {

    // Obtém o idioma escolhido
    const idiomaEscolhido = seletorIdioma.value;


    // Executa a tradução
    trocarIdioma(idiomaEscolhido);


    // Salva a preferência no navegador
    localStorage.setItem("idioma", idiomaEscolhido);

});


// ==========================================
// 7. SISTEMA DE ALTERAÇÃO DE TEMA
// ==========================================

function aplicarTema(tema) {

    /*
        Adiciona o atributo data-tema ao HTML.

        Exemplos:

        <html lang="pt-BR" data-tema="claro">

        <html lang="pt-BR" data-tema="escuro">

        O CSS identifica esse atributo e
        utiliza as cores correspondentes.
    */

    pagina.setAttribute("data-tema", tema);


    // Verifica qual tema foi selecionado
    if (tema === "claro") {

        // Mostra o sol no tema claro
        iconeTema.textContent = "☀️";

    } else {

        // Mostra a lua no tema escuro
        iconeTema.textContent = "🌙";

    }


    // Atualiza a descrição do botão
    atualizarDescricaoTema();

}


// ==========================================
// 8. DESCRIÇÃO DO BOTÃO DE TEMA
// ==========================================

function atualizarDescricaoTema() {

    // Descobre o idioma atual
    const idioma = pagina.lang;


    // Descobre o tema atual
    const temaAtual = pagina.getAttribute("data-tema");


    // Define a ação disponível no próximo clique
    let descricao;


    if (temaAtual === "claro") {

        descricao = traducoes[idioma].escuro;

    } else {

        descricao = traducoes[idioma].claro;

    }


    // Atualiza a descrição para leitores de tela
    botaoTema.setAttribute("aria-label", descricao);


    // Mostra uma dica ao passar o mouse
    botaoTema.title = descricao;

}


// ==========================================
// 9. DETECTAR O CLIQUE NO BOTÃO DE TEMA
// ==========================================

botaoTema.addEventListener("click", function () {

    // Obtém o tema utilizado atualmente
    const temaAtual = pagina.getAttribute("data-tema");


    // Variável que receberá o próximo tema
    let novoTema;


    // Se estiver escuro, altera para claro
    if (temaAtual === "escuro") {

        novoTema = "claro";

    } else {

        // Se estiver claro, altera para escuro
        novoTema = "escuro";

    }


    // Aplica o novo tema
    aplicarTema(novoTema);


    // Salva a preferência do usuário
    localStorage.setItem("tema", novoTema);

});


// ==========================================
// 10. RECUPERAR PREFERÊNCIAS DO USUÁRIO
// ==========================================

/*
    localStorage permite armazenar informações
    no navegador mesmo depois de fechar a página.
*/


// ==========================================
// 10.1 RECUPERAR IDIOMA
// ==========================================

// Procura o último idioma selecionado
const idiomaSalvo = localStorage.getItem("idioma");


// Verifica se o idioma salvo é válido
if (Object.hasOwn(traducoes, idiomaSalvo)) {

    trocarIdioma(idiomaSalvo);

} else {

    // Utiliza português no primeiro acesso
    trocarIdioma("pt-BR");

}


// ==========================================
// 10.2 RECUPERAR TEMA
// ==========================================

// Procura o último tema selecionado
const temaSalvo = localStorage.getItem("tema");


// Identifica o tema utilizado no sistema operacional
const sistemaEscuro = window.matchMedia(
    "(prefers-color-scheme: dark)"
).matches;


// Verifica se existe um tema salvo
if (temaSalvo === "claro" || temaSalvo === "escuro") {

    // Recupera a preferência do visitante
    aplicarTema(temaSalvo);

} else if (sistemaEscuro) {

    // Utiliza o tema escuro do sistema
    aplicarTema("escuro");

} else {

    // Utiliza o tema claro do sistema
    aplicarTema("claro");

}