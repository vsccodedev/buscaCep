const btnPesquisarCEP = document.querySelector("#btnPesquisar");
const btnLimpar = document.querySelector("#btnLimpar");

// EVENTOS
btnPesquisarCEP.addEventListener("click", (event) => {
  event.preventDefault(); //cancela comportamento natural do botão
  const inputCep = document.getElementById("cep"); //pega o que foi digitado no input
  const valorCep = inputCep.value; //pega os valores

  if (valorCep === "") {
    alert("Preencha um CEP para continuar.");
    inputCep.focus();
    return;
  }

  const url = `https://viacep.com.br/ws/${valorCep}/json/`;

  fetch(url)
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      if (data.erro) {
        alert("O CEP DIGITADO ESTÁ INVÁLIDO.");
        limparCampos();
        return;
      }
      atribuirCampos(data);
    });
});

btnLimpar.addEventListener("click", (event) => {
  event.preventDefault();
  limparCampos();
});

// FUNÇÕES
function atribuirCampos(data) {
  const rua = document.getElementById("rua");
  const complemento = document.getElementById("complemento");
  const bairro = document.getElementById("bairro");
  const cidade = document.getElementById("cidade");
  const estado = document.getElementById("estado");

  rua.value = data.logradouro;
  complemento.value = data.complemento;
  bairro.value = data.bairro;
  cidade.value = data.localidade;
  estado.value = data.uf;
}

function limparCampos() {
  document.getElementById("cep").value = "";
  document.getElementById("rua").value = "";
  document.getElementById("complemento").value = "";
  document.getElementById("bairro").value = "";
  document.getElementById("cidade").value = "";
  document.getElementById("estado").value = "";
}
