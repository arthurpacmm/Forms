
function pegarDadosFormulario(event) {

    // Impedir o comportamento padrão do HTML
    event.preventDefault();

    // Pega o formulário
    const formulario = event.target;

    // Transforma o formulário em um objeto
    const dados = Object.fromEntries(new FormData(formulario));

    // Pega todos os gêneros selecionados
    dados.generos = new FormData(formulario).getAll("generos");

    // Mostra o objeto no console
    console.log(dados);

    // Mostra algumas informações individuais
    console.log(dados.nome);
    console.log(dados.email);
    console.log(dados.livroFavorito);
    console.log(dados.generos);

    document.getElementById("resultado").innerText =
        "Cadastro enviado com sucesso!";

}

const formulario = document.getElementById("meuFormulario");

formulario.addEventListener("submit", pegarDadosFormulario);


function alterarValor(id, novoValor) {

    const elemento = document.getElementById(id);

    if (elemento) {

        elemento.value = registrar(novoValor);

    } else {

        console.log("Elemento não encontrado!");

    }
}

function registrar(novoValor) {

    console.log("Valor inserido");

    return novoValor;

}
