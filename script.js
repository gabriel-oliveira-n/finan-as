let totalGasto = 0;

function adicionarDespesa() {
    let descricao = document.getElementById("descricao").value;
    let valor = Number(document.getElementById("valor").value);
    let categoria = document.getElementById("categoria").value;

    if (descricao == "" || valor <= 0 || categoria == "") {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    let lista = document.getElementById("listaDespesas");
    let item = document.createElement("li");

    item.innerHTML = descricao + " - " + categoria + " - R$ " + valor.toFixed(2) +
    ' <button onclick="removerItem(this, ' + valor + ')">Excluir</button>';

    if (valor > 100) {
        item.classList.add("alerta");
    }

    lista.appendChild(item);

    totalGasto = totalGasto + valor;
    document.getElementById("total").textContent = totalGasto.toFixed(2);

    document.getElementById("descricao").value = "";
    document.getElementById("valor").value = "";
    document.getElementById("categoria").value = "";
}

function removerItem(botao, valor) {
    let item = botao.parentElement;
    item.remove();

    totalGasto = totalGasto - valor;
    document.getElementById("total").textContent = totalGasto.toFixed(2);
}

function limparLista() {
    document.getElementById("listaDespesas").innerHTML = "";
    totalGasto = 0;
    document.getElementById("total").textContent = "0.00";
}