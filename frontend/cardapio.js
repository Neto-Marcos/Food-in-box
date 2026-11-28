// 1. Lista que guarda os itens adicionados ao carrinho
const carrinho = [];

// 2. Elementos da barra do carrinho na tela
const qtdItensEl = document.getElementById('qtdItens');
const valorTotalEl = document.getElementById('valorTotal');
const btnFinalizar = document.getElementById('btnFinalizar');
const botoesAdd = document.querySelectorAll('.btn-add');

// 3. Função que recalcula e atualiza a barra do carrinho
function atualizarCarrinho() {
  const quantidade = carrinho.length;

  let total = 0;
  carrinho.forEach((item) => {
    total += item.preco;
  });

  qtdItensEl.textContent = quantidade === 1 ? '1 item' : `${quantidade} itens`;
  valorTotalEl.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

// 4. Evento de clique em cada botão "+ Adicionar"
botoesAdd.forEach((botao) => {
  botao.addEventListener('click', () => {
    const cardPrato = botao.closest('.prato');
    const nome = cardPrato.dataset.nome;
    const preco = Number(cardPrato.dataset.preco);

    carrinho.push({ nome, preco });
    atualizarCarrinho();

    // Feedback rápido no botão
    botao.textContent = '✓ Adicionado';
    setTimeout(() => {
      botao.textContent = '+ Adicionar';
    }, 600);
  });
});

// 5. Evento de clique no botão "Finalizar Pedido"
btnFinalizar.addEventListener('click', () => {
  if (carrinho.length === 0) {
    alert('Seu carrinho está vazio! Adicione pelo menos 1 item.');
    return;
  }

  // Salva o carrinho no navegador para usar na próxima tela (Endereço/Pagamento)
  localStorage.setItem('carrinho', JSON.stringify(carrinho));

  const resumo = carrinho.map((item) => `• ${item.nome} (R$ ${item.preco.toFixed(2).replace('.', ',')})`).join('\n');
  alert(`Pedido montado!\n\n${resumo}\n\nTotal: ${valorTotalEl.textContent}`);
});
