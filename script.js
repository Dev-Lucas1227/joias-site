const produtos = [
  {id:1, nome:"Anel Ouro", preco:36, img:"img/joia1.jpeg"},
  {id:2, nome:"Colar Crucifixo", preco:43, img:"img/joia2.jpeg"},
  {id:3, nome:"Pulseira detalhes brancos", preco:37, img:"img/joia3.jpeg"},
  {id:4, nome:"Brinco de prata", preco:35, img:"img/joia4.jpeg"},
  {id:5, nome:"Anel Prata", preco:35, img:"img/joia5.jpeg"},
  {id:6, nome:"Colar De Cruz", preco:42, img:"img/joia6.jpeg"},
  {id:7, nome:"Pulseira prata", preco:38, img:"img/joia7.jpeg"},
  {id:8, nome:"Pulseira Dourada", preco:40, img:"img/joia8.jpeg"},
  {id:9, nome:"Pulseira Prata coração", preco:37, img:"img/joia9.jpeg"},
  {id:10, nome:"Prendedor de flor", preco:30, img:"img/joia10.jpeg"}
];

const lista = document.getElementById("lista-produtos");

produtos.forEach(p => {
  lista.innerHTML += `
    <div class="produto">
      <img src="${p.img}">
      <h4>${p.nome}</h4>
      <p>R$ ${p.preco}</p>
      <button onclick="addCarrinho(${p.id})">Adicionar</button>
    </div>
  `;
});

function addCarrinho(id){
  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  const produto = produtos.find(p => p.id === id);
  carrinho.push(produto);
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  alert("Produto adicionado ao carrinho!");
}

/* Carrossel */
let i = 1;
setInterval(()=>{
  i = i === 11 ? 1 : i+1;
  document.getElementById("carrossel-img").src = `img/joia${i}.jpeg`;
},3000);
