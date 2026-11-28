const nomeExibido = document.getElementById("nomeExibido");
const contadorFase = document.getElementById("contadorFase");
const personagem = document.getElementById("personagem");
const casas = document.querySelectorAll(".casa");
const mensagem = document.getElementById("mensagem");

const areaPergunta = document.getElementById("areaPergunta");
const numeroPergunta = document.getElementById("numeroPergunta");
const perguntaTexto = document.getElementById("perguntaTexto");
const alternativas = document.getElementById("alternativas");
const feedback = document.getElementById("feedback");

const nome = sessionStorage.getItem("nomeJogador") || "Jogador";

let faseAtual = 1;
let pontuacao = 0;
let respondendo = false;

nomeExibido.textContent = "👤 " + nome;

const perguntas = [
    {
        pergunta: "Você recebeu seu dinheiro. O que é melhor fazer primeiro?",
        opcoes: [
            "Gastar tudo em doces",
            "Planejar como usar o dinheiro",
            "Comprar tudo que aparecer",
            "Emprestar todo o dinheiro"
        ],
        correta: 1
    },
    {
        pergunta: "Você quer comprar um celular novo. O que deve fazer?",
        opcoes: [
            "Comprar sem pesquisar",
            "Pedir dinheiro emprestado",
            "Pesquisar preços e economizar",
            "Gastar todo o dinheiro"
        ],
        correta: 2
    },
    {
        pergunta: "O que significa economizar dinheiro?",
        opcoes: [
            "Guardar uma parte do dinheiro",
            "Gastar tudo rapidamente",
            "Comprar coisas sem necessidade",
            "Nunca usar dinheiro"
        ],
        correta: 0
    },
    {
        pergunta: "Você encontrou uma promoção. O que deve fazer?",
        opcoes: [
            "Comprar imediatamente",
            "Levar vários produtos",
            "Usar todo o seu dinheiro",
            "Verificar se realmente precisa"
        ],
        correta: 3
    },
    {
        pergunta: "Qual é a melhor atitude ao receber uma mesada?",
        opcoes: [
            "Gastar no mesmo dia",
            "Separar uma parte para guardar",
            "Comprar apenas doces",
            "Não pensar antes de gastar"
        ],
        correta: 1
    },
    {
        pergunta: "O que é uma necessidade?",
        opcoes: [
            "Um brinquedo novo",
            "Um acessório da moda",
            "Algo importante para viver",
            "Um jogo novo"
        ],
        correta: 2
    },
    {
        pergunta: "Você quer muito comprar algo caro. O que fazer?",
        opcoes: [
            "Juntar dinheiro aos poucos",
            "Gastar o dinheiro reservado",
            "Comprar sem pensar",
            "Desistir de planejar"
        ],
        correta: 0
    },
    {
        pergunta: "Qual atitude demonstra responsabilidade financeira?",
        opcoes: [
            "Gastar mais do que recebe",
            "Ignorar os preços",
            "Comprar por impulso",
            "Planejar os gastos e economizar"
        ],
        correta: 3
    }
];

// POSICIONAR PERSONAGEM
function posicionarPersonagem() {
    const casaAtual = casas[faseAtual - 1];

    if (!casaAtual) return;

    const tabuleiro = document.getElementById("tabuleiro");

    const centroCasa =
        casaAtual.offsetLeft + casaAtual.offsetWidth / 2;

    personagem.style.left =
        (centroCasa - personagem.offsetWidth / 2) + "px";
}

// ATUALIZAR TABULEIRO
function atualizarTabuleiro() {
    casas.forEach((casa, indice) => {
        casa.classList.remove("atual", "concluida");

        if (indice + 1 < faseAtual) {
            casa.classList.add("concluida");
        }

        if (indice + 1 === faseAtual) {
            casa.classList.add("atual");
        }
    });

    posicionarPersonagem();
    contadorFase.textContent = "Casa " + faseAtual + " de 8";
}

// ABRIR PERGUNTA
function mostrarPergunta() {
    if (faseAtual > 8) {
        finalizarJogo();
        return;
    }

    respondendo = true;

    const pergunta = perguntas[faseAtual - 1];

    numeroPergunta.textContent = "🏡 Casa " + faseAtual + " de 8";
    perguntaTexto.textContent = pergunta.pergunta;

    feedback.textContent = "";
    alternativas.innerHTML = "";

    pergunta.opcoes.forEach((opcao, indice) => {
        const botao = document.createElement("button");

        botao.textContent = opcao;

        botao.addEventListener("click", () => {
            verificarResposta(indice);
        });

        alternativas.appendChild(botao);
    });

    areaPergunta.classList.add("aberta");
}

// RESPONDER
function verificarResposta(indiceEscolhido) {
    if (!respondendo) return;

    respondendo = false;

    const pergunta = perguntas[faseAtual - 1];

    const botoes = alternativas.querySelectorAll("button");

    botoes.forEach(botao => botao.disabled = true);

    if (indiceEscolhido === pergunta.correta) {
        pontuacao++;

        feedback.textContent = "🎉 Muito bem! Você acertou!";
        feedback.style.color = "#269b45";

        mensagem.textContent = "Parabéns! Você avançou uma casa!";

        if (faseAtual < 8) {
            setTimeout(() => {
                areaPergunta.classList.remove("aberta");

                faseAtual++;

                atualizarTabuleiro();
                personagem.classList.add("pulando");

                setTimeout(() => {
                    personagem.classList.remove("pulando");
                    mostrarPergunta();
                }, 850);

            }, 1000);
        } else {
            setTimeout(() => {
                areaPergunta.classList.remove("aberta");
                faseAtual = 9;
                atualizarTabuleiro();
                finalizarJogo();
            }, 1000);
        }

    } else {
        feedback.textContent = "Ops! Tente novamente!";
        feedback.style.color = "#d94b3d";

        mensagem.textContent = "Você voltou uma casa! Continue tentando!";

        setTimeout(() => {
            areaPergunta.classList.remove("aberta");

            if (faseAtual > 1) {
                faseAtual--;
            }

            atualizarTabuleiro();
            personagem.classList.add("pulando");

            setTimeout(() => {
                personagem.classList.remove("pulando");
                mostrarPergunta();
            }, 850);

        }, 1000);
    }
}

// FINALIZAR
function finalizarJogo() {
    respondendo = false;

    contadorFase.textContent = "🏆 Finalizado";

    areaPergunta.innerHTML = `
        <div class="cartao-pergunta tela-final">
            <h2>🏆 PARABÉNS, ${nome}!</h2>
            <p>Você chegou ao final da aventura financeira!</p>
            <p>🌟 Sua pontuação: ${pontuacao}</p>
            <p>Continue fazendo boas escolhas com seu dinheiro!</p>

            <button id="jogarNovamente">
                🔄 Jogar novamente
            </button>
        </div>
    `;

    areaPergunta.classList.add("aberta");

    document.getElementById("jogarNovamente")
        .addEventListener("click", () => {
            sessionStorage.setItem("faseAtual", "1");
            sessionStorage.setItem("pontuacao", "0");
            window.location.href = "inicio.html";
        });
}

// INICIAR
window.addEventListener("load", () => {
    atualizarTabuleiro();

    setTimeout(() => {
        mostrarPergunta();
    }, 700);
});

window.addEventListener("resize", posicionarPersonagem);
