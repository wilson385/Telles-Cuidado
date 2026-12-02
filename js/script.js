/* ==========================================================================
   TELLES CUIDADOS — COMPORTAMENTO DA PÁGINA
   --------------------------------------------------------------------------
   Este arquivo cuida apenas das interações do site:
   1. Sombra no cabeçalho quando a página é rolada.
   2. Abrir e fechar o menu no celular (clique, teclado e clique fora).
   3. Atualizar automaticamente o ano no rodapé.
   Não é necessário mexer aqui para trocar textos, fotos ou cores.
   ========================================================================== */

(() => {
  'use strict';

  // Elementos da página usados nas interações abaixo
  const header = document.getElementById('header');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav');

  /* ------------------------------------------------------------------------
     1. CABEÇALHO
     Adiciona a classe "is-scrolled" quando a página é rolada.
     É essa classe que faz a linha e a sombra aparecerem no topo.
     ------------------------------------------------------------------------ */
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. MENU NO CELULAR
     O botão (hambúrguer) só aparece em telas menores.
     O atributo aria-expanded informa aos leitores de tela se o menu
     está aberto ou fechado.
     ------------------------------------------------------------------------ */
  if (toggle && nav) {
    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

    // Abre ou fecha o menu e atualiza o rótulo do botão
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      nav.classList.toggle('is-open', open);
    };

    // Clique no botão hambúrguer
    toggle.addEventListener('click', () => setOpen(!isOpen()));

    // Fecha o menu ao clicar em qualquer link de navegação
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });

    // Fecha o menu ao clicar fora do cabeçalho
    document.addEventListener('click', (event) => {
      if (isOpen() && !event.target.closest('.site-header')) setOpen(false);
    });

    // Fecha o menu com a tecla Esc e devolve o foco ao botão
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Se a janela virar tela grande, garante que o menu móvel fique fechado
    const desktop = window.matchMedia('(min-width: 981px)');
    desktop.addEventListener('change', (event) => {
      if (event.matches) setOpen(false);
    });
  }

  /* ------------------------------------------------------------------------
     3. ANO DO RODAPÉ
     Evita ter que atualizar o ano manualmente todo dia 1º de janeiro.
     ------------------------------------------------------------------------ */
  const year = document.getElementById('ano');
  if (year) year.textContent = String(new Date().getFullYear());
})();
