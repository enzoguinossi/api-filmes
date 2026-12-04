// ENDPOINT DA API
const API = "/api/filmes";


// LISTA DE FILMES CARREGADA DA API
let filmes = [];

let filmeSelecionadoId = null;


// CAMPOS DO FORMULÁRIO
const campoId = document.getElementById("id");
const campoTitulo = document.getElementById("titulo");
const campoAno = document.getElementById("ano");
const campoGenero = document.getElementById("genero");
const campoDiretor = document.getElementById("diretor");
const campoIdioma = document.getElementById("idioma");
const campoDuracao = document.getElementById("duracao");
const campoClassificacao = document.getElementById("classificacao");
const campoNota = document.getElementById("nota");

const formulario = document.getElementById("formFilme");
const tabela = document.getElementById("listaFilmes");
const mensagem = document.getElementById("mensagem");

const btnSalvar = document.getElementById("btnSalvar");
const btnAlterar = document.getElementById("btnAlterar");
const btnExcluir = document.getElementById("btnExcluir");


// MENSAGENS NA TELA
function mostrarMensagem(texto, tipo) {

    mensagem.textContent = texto;

    mensagem.className = "mensagem " + tipo;

}

function limparMensagem() {

    mensagem.textContent = "";

    mensagem.className = "mensagem";

}


// DADOS DO FORMULÁRIO (NOMES DO DTO DE REQUISIÇÃO)
function capturarDados() {

    return {

        titulo: campoTitulo.value.trim(),

        anoLancamento: Number(campoAno.value),

        genero: campoGenero.value.trim(),

        diretor: campoDiretor.value.trim(),

        idioma: campoIdioma.value.trim(),

        duracaoMinutos: Number(campoDuracao.value),

        classificacaoIndicativa: campoClassificacao.value,

        nota: Number(campoNota.value)

    };

}


// REQUISIÇÃO PARA A API
async function requisitar(url, opcoes) {

    const resposta = await fetch(url, opcoes);

    // DELETE responde 204, sem corpo
    if (resposta.status === 204) {
        return null;
    }

    const corpo = await resposta.json().catch(() => null);

    if (!resposta.ok) {
        throw new Error(mensagemDeErro(corpo, resposta.status));
    }

    return corpo;

}

function mensagemDeErro(corpo, status) {

    // Erros de validação do GlobalExceptionHandler
    if (corpo && corpo.errors) {
        return Object.values(corpo.errors).join(" ");
    }

    if (corpo && corpo.erros) {
        return Object.values(corpo.erros).join(" ");
    }

    if (corpo && corpo.detail) {
        return corpo.detail;
    }

    return "Erro " + status + " ao acessar a API.";

}


// FORMATAR DATA
function formatarData(valor) {

    if (!valor) {
        return "-";
    }

    return new Date(valor).toLocaleString("pt-BR");

}


// CARREGAR FILMES DO BANCO
async function carregarFilmes() {

    try {

        filmes = await requisitar(API);

        limparMensagem();

    } catch (erro) {

        filmes = [];

        mostrarMensagem("Não foi possível carregar os filmes. " + erro.message, "erro");

    }

    atualizarTabela();

}


// SALVAR FILME
async function salvar() {

    if (!formulario.reportValidity()) {
        return;
    }

    try {

        await requisitar(API, {

            method: "POST",

            headers: { "Content-Type": "application/json" },

            body: JSON.stringify(capturarDados())

        });

        limparFormulario();

        await carregarFilmes();

        mostrarMensagem("Filme cadastrado com sucesso!", "sucesso");

    } catch (erro) {

        mostrarMensagem(erro.message, "erro");

    }

}


// ALTERAR FILME
async function alterar() {

    if (filmeSelecionadoId === null) {

        mostrarMensagem("Selecione um filme na tabela.", "erro");

        return;

    }

    if (!formulario.reportValidity()) {
        return;
    }

    try {

        await requisitar(API + "/" + filmeSelecionadoId, {

            method: "PUT",

            headers: { "Content-Type": "application/json" },

            body: JSON.stringify(capturarDados())

        });

        limparFormulario();

        await carregarFilmes();

        mostrarMensagem("Filme alterado com sucesso!", "sucesso");

    } catch (erro) {

        mostrarMensagem(erro.message, "erro");

    }

}


// EXCLUIR FILME
async function excluir() {

    if (filmeSelecionadoId === null) {

        mostrarMensagem("Selecione um filme na tabela.", "erro");

        return;

    }

    if (!confirm("Deseja realmente excluir este filme?")) {
        return;
    }

    try {

        await requisitar(API + "/" + filmeSelecionadoId, { method: "DELETE" });

        limparFormulario();

        await carregarFilmes();

        mostrarMensagem("Filme excluído com sucesso!", "sucesso");

    } catch (erro) {

        mostrarMensagem(erro.message, "erro");

    }

}


// SELECIONAR FILME NA TABELA
function selecionarFilme(id) {

    const filme = filmes.find(item => item.id === id);

    if (!filme) {
        return;
    }

    filmeSelecionadoId = id;

    campoId.value = filme.id;

    campoTitulo.value = filme.titulo;

    campoAno.value = filme.anoLancamento;

    campoGenero.value = filme.genero;

    campoDiretor.value = filme.diretor;

    campoIdioma.value = filme.idioma;

    campoDuracao.value = minutosDe(filme.duracaoHoras);

    // CLASSIFICAÇÃO VINDA DA API PODE NÃO ESTAR NO SELECT
    if (!Array.from(campoClassificacao.options).some(opcao => opcao.value === filme.classificacaoIndicativa)) {

        campoClassificacao.add(new Option(filme.classificacaoIndicativa, filme.classificacaoIndicativa));

    }

    campoClassificacao.value = filme.classificacaoIndicativa;

    campoNota.value = filme.nota;

    btnAlterar.disabled = false;

    btnExcluir.disabled = false;

    atualizarTabela();

}


// A API NÃO DEVOLVE OS MINUTOS, SOMENTE "2h e 55min"
function minutosDe(duracaoHoras) {

    const horas = /(\d+)h/.exec(duracaoHoras);

    const minutos = /(\d+)min/.exec(duracaoHoras);

    return (horas ? Number(horas[1]) * 60 : 0) + (minutos ? Number(minutos[1]) : 0);

}


// ATUALIZAR TABELA
function atualizarTabela() {

    tabela.innerHTML = "";

    // FILTRAR PELO CAMPO ESCOLHIDO NO SELECT
    const campoFiltro = document.getElementById("filtroCampo").value;

    const textoFiltro = document.getElementById("filtroTexto").value.trim().toLowerCase();

    const filmesFiltrados = textoFiltro
        ? filmes.filter(filme => String(filme[campoFiltro]).toLowerCase().includes(textoFiltro))
        : filmes;


    // VERIFICAR SE EXISTEM FILMES
    if (filmesFiltrados.length === 0) {

        const linha = document.createElement("tr");

        const celula = document.createElement("td");

        celula.colSpan = 12;

        celula.className = "tabela-vazia";

        celula.textContent = "Nenhum filme cadastrado ou encontrado.";

        linha.appendChild(celula);

        tabela.appendChild(linha);

        return;

    }


    // MOSTRAR FILMES
    filmesFiltrados.forEach(filme => {

        const linha = document.createElement("tr");

        if (filme.id === filmeSelecionadoId) {

            linha.classList.add("selecionado");

        }

        // DURAÇÃO, AVALIAÇÃO E DATAS VÊM PRONTAS DA API
        const valores = [

            filme.id,

            filme.titulo,

            filme.anoLancamento,

            filme.genero,

            filme.diretor,

            filme.idioma,

            filme.duracaoHoras,

            filme.classificacaoIndicativa,

            Number(filme.nota).toFixed(1),

            filme.avaliacao,

            formatarData(filme.criadoEm),

            formatarData(filme.atualizadoEm)

        ];


        valores.forEach(valor => {

            const celula = document.createElement("td");

            celula.textContent = valor;

            linha.appendChild(celula);

        });


        // CLICAR NA LINHA PARA SELECIONAR
        linha.addEventListener("click", function () {

            selecionarFilme(filme.id);

        });

        tabela.appendChild(linha);

    });

}


// LIMPAR FORMULÁRIO
function limparFormulario() {

    formulario.reset();

    campoId.value = "";

    filmeSelecionadoId = null;

    btnAlterar.disabled = true;

    btnExcluir.disabled = true;

    atualizarTabela();

}


// EVENTOS
btnSalvar.addEventListener("click", salvar);

btnAlterar.addEventListener("click", alterar);

btnExcluir.addEventListener("click", excluir);

document.getElementById("btnLimpar").addEventListener("click", function () {

    limparFormulario();

    limparMensagem();

});


// PESQUISAR FILMES
document.getElementById("filtroTexto").addEventListener("input", atualizarTabela);

document.getElementById("filtroCampo").addEventListener("change", atualizarTabela);


// LIMPAR FILTROS
document.getElementById("btnLimparFiltros").addEventListener("click", function () {

    document.getElementById("filtroTexto").value = "";

    atualizarTabela();

});


// CARREGAR TABELA AO ABRIR A PÁGINA
carregarFilmes();
