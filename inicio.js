
// ELEMENTOS DA TELA INICIAL
const nomeJogador = document.getElementById("nomeJogador");
const btnComecar = document.getElementById("btnComecar");

// INICIAR O JOGO
btnComecar.addEventListener("click", function () {

    // PEGAR O NOME DIGITADO
    const nome = nomeJogador.value.trim();

    // VERIFICAR SE O NOME FOI PREENCHIDO
    if (nome === "") {
        alert("Digite seu nome antes de começar!");
        nomeJogador.focus();
        return;
    }

    // SALVAR O NOME DO JOGADOR
    sessionStorage.setItem("nomeJogador", nome);

    // REINICIAR O PROGRESSO
    sessionStorage.setItem("faseAtual", "1");
    sessionStorage.setItem("pontuacao", "0");

    // IR PARA O CENÁRIO DO JOGO
    window.location.href = "jogo.html";

});
