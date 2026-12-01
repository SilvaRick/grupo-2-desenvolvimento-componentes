

const botao = document.getElementById("buscarCEP");

botao.addEventListener("click", async function() {

    // recebe o Cep digitado
    const cep = document.getElementById("cep").value.replace(/\D/g, "");

    // verifia a quantidade de numeros "8"
    if (cep.length !== 8) {
        alert("Digite um CEP válido com 8 números!");
        return;
    }

    try {

        // consulta a API ViaCEP
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        const dados = await resposta.json();

        // verifica a existencia do CEP
        if (dados.erro) {
            alert("CEP não encontrado!");
            return;
        }

        // preenche os campos automaticamente
        document.getElementById("endereco").value = dados.logradouro;
        document.getElementById("bairro").value = dados.bairro;
        document.getElementById("cidade").value = dados.localidade;
        document.getElementById("estado").value = dados.uf;

    } catch (erro) {

        alert("Erro ao consultar o CEP. Verifique sua conexão.");

        console.error(erro);

    }

});
