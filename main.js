const form = document.getElementById('form-add-contact');
let linhas = '';

form.addEventListener('submit', function (e) {
    e.preventDefault();

    adicionaLinhas();
    atualizaTabela();
})

function adicionaLinhas() {
    const inputNomeContato = document.getElementById('nomeAdicionar');
    const inputTelefoneContato = document.getElementById('telefoneAdicionar');


    let linha = '<tr>';
    linha += `<td>${inputNomeContato.value}</td>`;
    linha += `<td>${inputTelefoneContato.value}</td>`;
    linha += `<td class="add-contact"><button onclick="navigator.clipboard.writeText('${inputNomeContato.value} ${inputTelefoneContato.value}')" title="Copiar ao clipboard"></button></td>`;
    linha += '</tr>';

    linhas += linha;

    inputNomeContato.value = '';
    inputTelefoneContato.value = '';
}

function atualizaTabela() {
    const corpoTabela = document.querySelector('tbody');
    corpoTabela.innerHTML = linhas;
}

function copyClipboard() {

}