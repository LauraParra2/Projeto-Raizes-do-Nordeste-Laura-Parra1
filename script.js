// Cardápio com várias opções
const cardapio = [
  { nome: "🥙 Tapioca Recheada", preco: 12 },
  { nome: "🌽 Cuscuz Nordestino", preco: 10 },
  { nome: "🍰 Bolo de Macaxeira", preco: 8 },
  { nome: "☕ Café Nordestino", preco: 6 },
  { nome: "🍲 Baião de Dois", preco: 18 },
  { nome: "🥩 Carne de Sol com Macaxeira", preco: 25 },
  { nome: "🍤 Camarão ao Alho", preco: 28 },
  { nome: "🥗 Salada Nordestina", preco: 14 }
];

let carrinho = [];
let pontos = 0;

// LGPD
function aceitarLGPD() {
  document.getElementById("lgpd-banner").style.display = "none";
}
function gerenciarPreferencias() {
  alert("Configuração de preferências simulada.");
}

// Login
function abrirLogin() {
  document.getElementById("login").classList.remove("hidden");
}
function login() {
  const email = document.getElementById("email").value;
  alert("Bem-vindo(a) " + (email || "cliente") + "!");
  document.getElementById("login").classList.add("hidden");
  mostrarCardapio();
}
function cadastro() {
  alert("Cadastro simulado!");
}

// Mostrar cardápio
function mostrarCardapio() {
  const lista = document.getElementById("lista-cardapio");
  lista.innerHTML = "";
  cardapio.forEach((item, i) => {
    lista.innerHTML += `
      <div class="card">
        <h3>${item.nome}</h3>
        <p>R$ ${item.preco}</p>
        <button onclick="adicionarCarrinho(${i})">Adicionar</button>
      </div>
    `;
  });
  document.getElementById("cardapio").classList.remove("hidden");
}
function adicionarCarrinho(i) {
  carrinho.push(cardapio[i]);
  alert(cardapio[i].nome + " adicionado!");
}

// Carrinho
function verCarrinho() {
  const lista = document.getElementById("lista-carrinho");
  lista.innerHTML = "";
  let total = 0;
  carrinho.forEach(item => {
    lista.innerHTML += `<p>${item.nome} - R$ ${item.preco}</p>`;
    total += item.preco;
  });
  document.getElementById("total").innerText = "Total: R$ " + total;
  document.getElementById("carrinho").classList.remove("hidden");
}

// Pagamento
function finalizarPedido() {
  document.getElementById("pagamento").classList.remove("hidden");
}
function pagar(metodo) {
  alert("Pagamento via " + metodo + " realizado!");
  pontos += 10;
  document.getElementById("pontos").innerText = "Você tem " + pontos + " pontos";
  document.getElementById("fidelizacao").classList.remove("hidden");
  atualizarStatus();
}

// Fidelização
function resgatarPremio() {
  if (pontos >= 20) {
    alert("Prêmio resgatado!");
    pontos -= 20;
    document.getElementById("pontos").innerText = "Você tem " + pontos + " pontos";
  } else {
    alert("Pontos insuficientes!");
  }
}

// Status
function atualizarStatus() {
  document.getElementById("status").classList.remove("hidden");
  document.getElementById("statusPedido").innerText = "Preparando...";
  setTimeout(() => {
    document.getElementById("statusPedido").innerText = "Em andamento...";
  }, 2000);
  setTimeout(() => {
    document.getElementById("statusPedido").innerText = "Pronto para retirada!";
  }, 4000);
}
