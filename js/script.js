const dadosReceitas = [
    { nome: "Bolo de chocolate", tempo: 40, categoria: "Doce" },
    { nome: "Panqueca", tempo: 20, categoria: "Salgado" },
    { nome: "Brigadeiro", tempo: 15, categoria: "Doce" },
    { nome: "Lasanha", tempo: 60, categoria: "Salgado" },
    { nome: "Suco de laranja", tempo: 5, categoria: "Bebida" }
];

// Calcula o tempo estimado de preparo.
function calcularTempo(tempo, adicional = 0) {
    return tempo + adicional;
}

// Classifica a receita pelo tempo de preparo.
function classificarTempo(tempo) {
    if (tempo <= 15) {
        return "Rápida";
    } else if (tempo <= 30) {
        return "Média";
    } else {
        return "Demorada";
    }
}
const formulario = document.getElementById("formulario-receita");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    mensagem.textContent = "Receita enviada com sucesso!";
    formulario.reset();
});


const canvas = document.getElementById("graficoReceitas");
const ctx = canvas.getContext("2d");

const receitas = [
    { nome: "Bolo", tempo: 40, cor: "#925437" },
    { nome: "Panqueca", tempo: 20, cor: "#d6a04f" },
    { nome: "Brigadeiro", tempo: 15, cor: "#613322" }
];

ctx.font = "12px Arial";
ctx.textAlign = "center";

receitas.forEach(function (receita, i) {
    const x = 30 + i * 100;
    const altura = receita.tempo * 4;
    const y = 200 - altura;

    ctx.fillStyle = receita.cor;
    ctx.fillRect(x, y, 60, altura);

    ctx.fillStyle = "#000000";
    ctx.fillText(receita.tempo + " min", x + 30, y - 10);
    ctx.fillText(receita.nome, x + 30, 220);
});
// Cria uma nova lista com as classificacoes.
const receitasClassificadas = dadosReceitas.map(item => ({
    ...item,
    classificacao: classificarTempo(calcularTempo(item.tempo))
}));

// Filtra as receitas rapidas.
const receitasRapidas = receitasClassificadas.filter(
    item => item.classificacao === "Rápida"
);

// Calcula o tempo total e a media.
const totalTempo = dadosReceitas.reduce(
    (total, item) => total + item.tempo, 0
);

const tempoMedio = totalTempo / dadosReceitas.length;

console.table(receitasClassificadas);
console.log("Receitas rápidas:", receitasRapidas.length);
console.log("Tempo total:", totalTempo);
console.log("Tempo médio:", tempoMedio);
// Cria um elemento para cada receita.
function criarElementoReceita(item) {
    const elemento = document.createElement("article");

    elemento.textContent = `${item.nome} - ${item.tempo} minutos - ${item.classificacao}`;

    elemento.classList.add("analise-receita");

    if (item.classificacao === "Rápida") {
        elemento.classList.add("rapida");
    } else if (item.classificacao === "Média") {
        elemento.classList.add("media");
    } else {
        elemento.classList.add("demorada");
    }

    return elemento;
}

// Insere os resultados na pagina.
const areaResultado = document.querySelector("#resultado");

if (areaResultado !== null) {
    receitasClassificadas.forEach(item => {
        areaResultado.append(criarElementoReceita(item));
    });

    const resumo = document.createElement("p");

    resumo.textContent = `Total: ${dadosReceitas.length} receitas | Tempo médio: ${tempoMedio} minutos | Receitas rápidas: ${receitasRapidas.length}`;

    resumo.classList.add("resumo-receitas");
    areaResultado.append(resumo);
}