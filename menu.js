document.addEventListener('DOMContentLoaded', () => {

  const btnIdoso = document.getElementById('btn-idoso');
  const btnResponsavel = document.getElementById('btn-responsavel');

  // Ao clicar em "Sou Idoso" → abre login com tipo Idoso
  btnIdoso.addEventListener('click', () => {
    window.location.href = "login.html?tipo=Idoso";
  });

  // Ao clicar em "Sou Responsável" → abre login com tipo Responsável
  btnResponsavel.addEventListener('click', () => {
    window.location.href = "login.html?tipo=Responsavel";
  });

  // Efeito ao tocar na tela (melhor experiência em celular/tablet)
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(btn => {
    btn.addEventListener('touchstart', () => {
      btn.style.transform = 'scale(0.96)';
    });
    btn.addEventListener('touchend', () => {
      btn.style.transform = 'scale(1)';
    });
  });
});