const tabCliente = document.getElementById('tabCliente');
const tabRestaurante = document.getElementById('tabRestaurante');
const labelNome = document.getElementById('labelNome');
const labelBox = document.getElementById('labelBox');
const btnCadastrar = document.getElementById('btnCadastrar');
const formCadastro = document.getElementById('cadastroForm');
const mensagem = document.getElementById('mensagemCadastro');

let perfil = 'CLIENTE';

tabCliente.addEventListener('click', () => {
  perfil = 'CLIENTE';
  tabCliente.classList.add('active');
  tabRestaurante.classList.remove('active');
  labelNome.textContent = 'Nome completo ou do Box';
  labelBox.textContent = 'Nº do Box';
  btnCadastrar.textContent = 'Criar Conta de Cliente';
});

tabRestaurante.addEventListener('click', () => {
  perfil = 'RESTAURANTE';
  tabRestaurante.classList.add('active');
  tabCliente.classList.remove('active');
  labelNome.textContent = 'Nome do Restaurante';
  labelBox.textContent = 'Nº da Loja / Quiosque';
  btnCadastrar.textContent = 'Cadastrar Restaurante';
});

formCadastro.addEventListener('submit', (e) => {
  e.preventDefault();

  const usuario = {
    perfil,
    nome: document.getElementById('nome').value.trim(),
    telefone: document.getElementById('telefone').value.trim(),
    email: document.getElementById('email').value.trim(),
    setor: document.getElementById('setor').value,
    rua: document.getElementById('rua').value.trim(),
    box: document.getElementById('box').value.trim(),
    senha: document.getElementById('senha').value
  };

  // Salva temporariamente no navegador até conectarmos com o Java + MySQL
  localStorage.setItem('foodinbox_usuario', JSON.stringify(usuario));

  mensagem.textContent = 'Conta criada com sucesso! Indo para o login...';
  mensagem.className = 'mensagem sucesso';

  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1200);
});