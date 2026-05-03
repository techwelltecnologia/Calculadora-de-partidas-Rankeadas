// Função para calcular o saldo e o nível do jogador
function calcularRank(vitorias, derrotas) {
    let saldoVitorias = vitorias - derrotas;
    let nivel = "";

    // Estrutura switch para definir o nível
    switch (true) {
        case (vitorias < 10):
            nivel = "Ferro";
            break;

        case (vitorias >= 11 && vitorias <= 20):
            nivel = "Bronze";
            break;

        case (vitorias >= 21 && vitorias <= 50):
            nivel = "Prata";
            break;

        case (vitorias >= 51 && vitorias <= 80):
            nivel = "Ouro";
            break;

        case (vitorias >= 81 && vitorias <= 90):
            nivel = "Diamante";
            break;

        case (vitorias >= 91 && vitorias <= 100):
            nivel = "Lendário";
            break;

        case (vitorias >= 101):
            nivel = "Imortal";
            break;

        default:
            nivel = "Sem classificação";
    }

    return saldoVitorias + " está no nível de " + nivel;
}

// Exemplo com laço de repetição
for (let i = 1; i <= 1; i++) {
    let vitorias = 100;
    let derrotas = 20;

    let resultado = calcularRank(vitorias, derrotas);

    console.log("O Herói tem de saldo de " + resultado);
}