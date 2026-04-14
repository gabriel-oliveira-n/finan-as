let totalGasto = 0;

function adicionarDespesa() {
    let descricao = document.getElementById("descricao").value;
    let valor = Number(document.getElementById("valor").value);

    if (descricao == "" || valor <= 0) {
        alert("Preencha os campos corretamente!");
        return;
    }

    let lista = document.getElementById("listaDespesas");
    let item = document.createElement("li");

    item.innerText = descricao + " - R$ " + valor.toFixed(2);

    lista.appendChild(item);

    totalGasto = totalGasto + valor;

    document.getElementById("total").textContent = totalGasto.toFixed(2);

    document.getElementById("descricao").value = "";
    document.getElementById("valor").value = "";
}

function limparLista() {
    document.getElementById("listaDespesas").innerHTML = "";
    totalGasto = 0;
    document.getElementById("total").textContent = "0.00";
}