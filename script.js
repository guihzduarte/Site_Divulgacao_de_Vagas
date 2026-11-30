const form = document.getElementById('form-vaga');
const tabela = document.getElementById('tabela-vagas');

document.addEventListener('DOMContentLoaded', () => {
  const vagasSalvas = JSON.parse(localStorage.getItem('vagasEstagio')) || [];
  vagasSalvas.forEach(vaga => adicionarLinhaTabela(vaga));
});

form.addEventListener('submit', function(event) {
  event.preventDefault();

  const novaVaga = {
    cargo: document.getElementById('cargo').value.trim(),
    empresa: document.getElementById('empresa').value.trim(),
    bolsa: document.getElementById('bolsa').value.trim(),
    modalidade: document.getElementById('modalidade').value,
    contato: document.getElementById('contato').value.trim()
  };

  adicionarLinhaTabela(novaVaga);

  const vagasSalvas = JSON.parse(localStorage.getItem('vagasEstagio')) || [];
  vagasSalvas.push(novaVaga);
  localStorage.setItem('vagasEstagio', JSON.stringify(vagasSalvas));

  form.reset();
});

function adicionarLinhaTabela(vaga) {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td><strong>${vaga.cargo}</strong></td>
    <td>${vaga.empresa}</td>
    <td>${vaga.bolsa}</td>
    <td><span class="badge">${vaga.modalidade}</span></td>
    <td>${vaga.contato}</td>
  `;
  tabela.appendChild(tr);
}
