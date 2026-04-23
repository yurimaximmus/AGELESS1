document.addEventListener('DOMContentLoaded', () => {

  const urlParams = new URLSearchParams(window.location.search);
  const tipo = urlParams.get('tipo') || 'Idoso';
  document.getElementById('subtitulo-tipo').textContent = tipo;

  const btnEntrar = document.getElementById('btn-entrar');

  btnEntrar.addEventListener('click', async () => {
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value.trim();

    if (!email || !senha) {
      alert("Por favor, preencha o email e a senha!");
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha })
      });

      const data = await response.json();

      if (data.success) {
        alert(data.message);

        // Redireciona conforme o tipo
        if (tipo.toLowerCase() === "idoso") {
          window.location.href = "tela-idoso.html?nome=" + encodeURIComponent(data.nome);
        } else {
          window.location.href = "tela-responsavel.html?nome=" + encodeURIComponent(data.nome);
        }
      } else {
        alert(data.message || "Email ou senha incorretos!");
      }
    } catch (error) {
      console.error(error);
      alert("Erro ao conectar com o servidor. Verifique se o backend está rodando.");
    }
  });

  // Botão Cadastrar
  document.getElementById('btn-cadastrar').addEventListener('click', () => {
    window.location.href = "cadastro.html";
  });

  // Botão Voltar
  document.getElementById('btn-voltar').addEventListener('click', () => {
    window.location.href = "menup.html";
  });
});