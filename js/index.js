const caminhoX = "../imgs/xis.png";
const caminhoO = "../imgs/bola.png";

let jogadorXNome = "";
let jogadorONome = "";
let jogador = "X";
let jogoAtivo = true;

const combinacoesVencedoras = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function carregarPag() {
    const itens = document.getElementsByClassName("item");

    // Zerar tabuleiro e adicionar event listeners
    for (let i = 0; i < itens.length; i++) {
        itens[i].querySelector("img").setAttribute("src", "../imgs/placeholder.png");
        itens[i].addEventListener("click", function () {
            mudarImg(this);
        });
    }

    jogadorXNome = prompt("Digite o nome do jogador X:");
    jogadorONome = prompt("Digite o nome do jogador O:");

    if (!jogadorXNome) jogadorXNome = "Jogador X";
    if (!jogadorONome) jogadorONome = "Jogador O";

    jogador = "X";
    jogoAtivo = true;

    document.getElementById("vencedor").textContent = ""; // Limpa mensagem anterior
    mudarTextos();
}

function mudarImg(itemClicado) {
    if (!jogoAtivo) return;

    const img = itemClicado.querySelector("img");

    if (img.getAttribute("src") !== "../imgs/placeholder.png") {
        return;
    }

    if (jogador === "X") {
        img.setAttribute("src", caminhoX);
    } else {
        img.setAttribute("src", caminhoO);
    }

    if (verificarVencedor()) {
        const nomeVencedor = jogador === "X" ? jogadorXNome : jogadorONome;
        document.getElementById("vencedor").textContent = `O vencedor é o jogador: ${nomeVencedor}`;
        jogoAtivo = false;
        return;
    }

    if (verificarEmpate()) {
        document.getElementById("vencedor").textContent = "Empate";
        jogoAtivo = false;
        return;
    }

    jogador = jogador === "X" ? "O" : "X";
    mudarTextos();
}

function mudarTextos() {
    const nomeAtual = jogador === "X" ? jogadorXNome : jogadorONome;
    document.getElementById("vezJogador").textContent = `Vez do jogador: ${nomeAtual}`;
}

function verificarVencedor() {
    const itens = document.getElementsByClassName("item");

    for (let combinacao of combinacoesVencedoras) {
        const [a, b, c] = combinacao;

        const imgA = itens[a].querySelector("img").getAttribute("src");
        const imgB = itens[b].querySelector("img").getAttribute("src");
        const imgC = itens[c].querySelector("img").getAttribute("src");

        if (
            imgA !== "../imgs/placeholder.png" &&
            imgA === imgB &&
            imgA === imgC
        ) {
            return true;
        }
    }
    return false;
}

function verificarEmpate() {
    const itens = document.getElementsByClassName("item");

    for (let i = 0; i < itens.length; i++) {
        const img = itens[i].querySelector("img").getAttribute("src");
        if (img === "../imgs/placeholder.png") {
            return false;
        }
    }
    return true;
}
