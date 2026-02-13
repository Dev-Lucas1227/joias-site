const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

const itens = document.getElementById("itens");
const totalEl = document.getElementById("total");

let total = 0;

if (carrinho.length === 0) {
  itens.innerHTML = "<p>Seu carrinho está vazio.</p>";
} else {
  carrinho.forEach((p, index) => {
    total += p.preco;

    itens.innerHTML += `
      <div style="margin-bottom:10px">
        <strong>${p.nome}</strong> - R$ ${p.preco}
        <button onclick="removerItem(${index})">Remover</button>
      </div>
    `;
  });
}

totalEl.innerText = "Total: R$ " + total;

function removerItem(index) {
  carrinho.splice(index, 1);
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  location.reload();
}

const btnFinalizar = document.getElementById("finalizar");
const pagamentoDiv = document.getElementById("pagamento");
const btnConfirmar = document.getElementById("confirmar");

btnFinalizar.addEventListener("click", () => {
  pagamentoDiv.style.display = "block";
});

btnConfirmar.addEventListener("click", () => {
  const opcao = document.querySelector('input[name="pagamento"]:checked');

  if (!opcao) {
    alert("Selecione uma forma de pagamento.");
    return;
  }

  alert("Compra finalizada com sucesso!\nPagamento: " + opcao.value);

  localStorage.removeItem("carrinho");
  location.reload();
});
