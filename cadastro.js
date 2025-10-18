//pegar os dados

const inputCep = document.querySelector('#cep');
console.log(inputCep);

//evento blur, mostar a mensagem //
//function() igual a () =>//
inputCep.addEventListener('keyup', () => {
    //alert('saiu do campo');//
    //pegar no servidor o que foi digitado//
    let cepDigitado = inputCep.value;
    //console.log(cepDigitado);
    if (cepDigitado.length == 9) {
        //fazer uma requisiçao a API (VIACEP)//
        //url para fazer a consulta//

        let url = 'https://viacep.com.br/ws/' + cepDigitado + '/json/';
        //promessa ser resiolvida, ou seja algo que vai acontecer//
        fetch(url)

            //métodos de tratamento, como vou tratar isso, mostrar o link do cep//
            .then(function (response) { //then: trata uma promessa, trata se deu certo//
                //console.log(response);//
                return response.json();
                //json: devolve uma resposta//


            })

            //segundo then,recebeu a resposta json e vai fazer a separação da resposta da api com os dados.// 
            .then(function (dados) {
                //console.log(dados);
                //só preenche o formulário, se n tiver erro
                if (!dados.erro) {
                    document.querySelector('#logradouro').value = dados.logradouro;
                    document.querySelector('#bairro').value = dados.bairro;
                    document.querySelector('#cidade').value = dados.localidade;
                    document.querySelector('#estado').value = dados.uf;
                    //pular direto pro numero
                    document.querySelector('#numero').focus();
                }
                else {
                    alert('cep não encontrado.');
                }


            })
            //mostrar algum erro na api//
            .catch(function (erro) {
                alert('OPS! não foi possível consultar seu cep.');
            })

    }

});
