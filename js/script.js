const receitasInterativas = [
    { id: 1, nome: "Bolo de chocolate", favorita: false },
    { id: 2, nome: "Panqueca", favorita: false },
    { id: 3, nome: "Brigadeiro", favorita: false },
    { id: 4, nome: "Lasanha", favorita: false },
    { id: 5, nome: "Suco de laranja", favorita: false }
];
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
let somenteFavoritas = false;
let proximoId = 6;

const listaInterativa = document.querySelector("#lista-interativa");
const campoBusca = document.querySelector("#busca-receitas");
const botaoFiltro = document.querySelector("#filtro-favoritas");
const formNovaReceita = document.querySelector("#form-nova-receita");
const campoNovaReceita = document.querySelector("#nova-receita");
const resumoInterativo = document.querySelector("#resumo-interativo");

// Cria cada item da lista.
function criarItemReceita(receita) {
    const item = document.createElement("li");
    const nome = document.createElement("span");
    const botao = document.createElement("button");

    nome.textContent = receita.nome;

    botao.type = "button";
    botao.dataset.id = String(receita.id);
    botao.classList.add("botao");
    botao.textContent = receita.favorita ? "★" : "☆";
botao.classList.add("estrela-favorita");
botao.setAttribute("aria-label", `Favoritar ${receita.nome}`);
    botao.setAttribute("aria-pressed", String(receita.favorita));

    item.classList.add("item-interativo");

    if (receita.favorita) {
        item.classList.add("favorita");
    }

    item.append(nome, botao);

    return item;
}

// Calcula o resumo sem alterar os dados.
function calcularResumo(itens, quantidadeExibida) {
    const favoritas = itens.filter(item => item.favorita).length;

    return `Total: ${itens.length} | Favoritas: ${favoritas} | Exibidas: ${quantidadeExibida}`;
}

// Atualiza o resumo na pagina.
function atualizarResumo(quantidadeExibida) {
    resumoInterativo.textContent = calcularResumo(
        receitasInterativas, quantidadeExibida
    );
}

// Redesenha a lista a partir dos dados.
function desenhar() {
    const busca = campoBusca.value.trim().toLowerCase();

    const filtradas = receitasInterativas.filter(receita =>
        receita.nome.toLowerCase().includes(busca) &&
        (!somenteFavoritas || receita.favorita)
    );

    listaInterativa.replaceChildren();

    filtradas.forEach(receita => {
        listaInterativa.append(criarItemReceita(receita));
    });

    atualizarResumo(filtradas.length);
}

// Delegacao de eventos da lista.
function tratarCliqueReceita(evento) {
    const botao = evento.target.closest("button[data-id]");

    if (!botao || !listaInterativa.contains(botao)) {
        return;
    }

    const id = Number(botao.dataset.id);
    const receita = receitasInterativas.find(item => item.id === id);

    if (receita) {
        receita.favorita = !receita.favorita;
        desenhar();

        const novoBotao = listaInterativa.querySelector(
            `button[data-id="${id}"]`
        );

        if (novoBotao) {
            novoBotao.focus();
        } else {
            botaoFiltro.focus();
        }
    }
}

// Alterna o filtro de favoritas.
function alternarFiltro() {
    somenteFavoritas = !somenteFavoritas;

    botaoFiltro.setAttribute(
        "aria-pressed", String(somenteFavoritas)
    );

    botaoFiltro.textContent = somenteFavoritas
        ? "Mostrar todas"
        : "Mostrar apenas favoritas";

    desenhar();
}

// Adiciona uma nova receita.
function adicionarReceita(evento) {
    evento.preventDefault();

    const nome = campoNovaReceita.value.trim();

    if (nome === "") {
        return;
    }

    receitasInterativas.push({
        id: proximoId++,
        nome: nome,
        favorita: false
    });

    formNovaReceita.reset();
    campoBusca.value = "";

    if (somenteFavoritas) {
        alternarFiltro();
    } else {
        desenhar();
    }

    campoNovaReceita.focus();
}

// Registra os eventos uma unica vez.
function iniciarEventosReceitas() {
    listaInterativa.addEventListener("click", tratarCliqueReceita);
    botaoFiltro.addEventListener("click", alternarFiltro);
    campoBusca.addEventListener("input", desenhar);
    formNovaReceita.addEventListener("submit", adicionarReceita);

    desenhar();
}

iniciarEventosReceitas();