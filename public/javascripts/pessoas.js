function abrirModal(titulo, valorDosCampos) {
  document.getElementById('tituloModalPessoa').innerText = titulo;
  ['nome', 'sobrenome', 'apelido'].forEach((campo) => {
    document.getElementById(campo).value = valorDosCampos;
  });
  $('#modalPessoa').modal('toggle');
}

function abrirCadastro() {
  abrirModal('Cadastrar nova Pessoa', '');
}

function abrirEdicao(id) {
  // TODO: preencher com os dados da pessoa; "Editar" é um valor provisório
  abrirModal(`Editar #${id}`, 'Editar');
}
