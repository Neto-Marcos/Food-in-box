const form = document.getElementById('loginForm');
const mensagem = document.getElementById('mensagem');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const identificador = document.getElementById('identificador').value.trim();
  const senha = document.getElementById('senha').value;

  if (senha.length < 6) {
    mensagem.textContent = 'A senha precisa ter pelo menos 6 caracteres.';
    mensagem.className = 'mensagem erro';
    return;
  }

  mensagem.textContent = `Bem-vindo(a), ${identificador}!`;
  mensagem.className = 'mensagem sucesso';

  setTimeout(() => {
    window.location.href = 'catalogo.html';
  }, 800);
});