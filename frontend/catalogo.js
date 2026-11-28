// 1. Pegando os elementos da tela
const campoBusca = document.getElementById('busca');
const botoesCategoria = document.querySelectorAll('.cat-btn');
const cards = document.querySelectorAll('.card');

let categoriaSelecionada = 'Todos';

// 2. Função que filtra os restaurantes por categoria e busca
function filtrarRestaurantes() {
  const textoBusca = campoBusca.value.toLowerCase().trim();

  cards.forEach((card) => {
    const categoriaCard = card.dataset.categoria;
    const textoCard = card.textContent.toLowerCase();

    const bateCategoria =
      categoriaSelecionada === 'Todos' || categoriaCard === categoriaSelecionada;
    const bateBusca = textoCard.includes(textoBusca);

    card.style.display = bateCategoria && bateBusca ? 'block' : 'none';
  });
}

// 3. Clique nos botões de categoria
botoesCategoria.forEach((botao) => {
  botao.addEventListener('click', () => {
    botoesCategoria.forEach((b) => b.classList.remove('ativo'));
    botao.classList.add('ativo');

    categoriaSelecionada = botao.dataset.categoria;
    filtrarRestaurantes();
  });
});

// 4. Digitação na barra de busca
campoBusca.addEventListener('input', filtrarRestaurantes);

// 5. Clique em um card de restaurante → abre o cardápio
cards.forEach((card) => {
  card.addEventListener('click', () => {
    window.location.href = 'cardapio.html';
  });
});
