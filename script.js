// ============================================================
// script.js – Portfólio Pessoal
// Funcionalidades:
//   1. Alternância de tema claro / escuro
//   2. Menu hamburguer responsivo (mobile)
//   3. Destacar link ativo na navbar conforme a seção visível
//   4. Animação das barras de idioma ao entrar na tela
//   5. Validação do formulário de contato com modal de sucesso
// ============================================================

// ── Aguarda o DOM estar totalmente carregado ──────────────────
document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     1. TEMA CLARO / ESCURO
     O botão #btn-tema alterna a classe .tema-escuro no <body>.
     A preferência é salva no localStorage para persistir.
  ---------------------------------------------------------- */
  const btnTema = document.getElementById('btn-tema');
  const body    = document.body;

  // Recupera o tema salvo anteriormente (ou usa claro como padrão)
  const temaSalvo = localStorage.getItem('tema') || 'claro';
  if (temaSalvo === 'escuro') {
    body.classList.add('tema-escuro');
    btnTema.textContent = '☀️';
  }

  btnTema.addEventListener('click', () => {
    const escuro = body.classList.toggle('tema-escuro');
    // Atualiza ícone e salva preferência
    btnTema.textContent = escuro ? '☀️' : '🌙';
    localStorage.setItem('tema', escuro ? 'escuro' : 'claro');
  });


  /* ----------------------------------------------------------
     2. MENU HAMBURGUER (MOBILE)
     O botão #menu-toggle exibe/oculta o #nav-links.
     O aria-expanded informa leitores de tela sobre o estado.
  ---------------------------------------------------------- */
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks   = document.getElementById('nav-links');

  menuToggle.addEventListener('click', () => {
    const aberto = navLinks.classList.toggle('aberto');
    menuToggle.setAttribute('aria-expanded', aberto);
  });

  // Fecha o menu ao clicar em qualquer link (mobile)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('aberto');
      menuToggle.setAttribute('aria-expanded', false);
    });
  });


  /* ----------------------------------------------------------
     3. LINK ATIVO NA NAVBAR (Intersection Observer)
     Observa cada seção e adiciona .ativo ao link correspondente
     quando a seção ocupa mais de 50% da viewport.
  ---------------------------------------------------------- */
  const secoes = document.querySelectorAll('section[id]');
  const links  = document.querySelectorAll('.nav-link');

  const observador = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Remove .ativo de todos os links
          links.forEach(l => l.classList.remove('ativo'));
          // Adiciona .ativo ao link que aponta para a seção visível
          const linkAtivo = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
          if (linkAtivo) linkAtivo.classList.add('ativo');
        }
      });
    },
    { threshold: 0.5 } // 50% da seção visível
  );

  secoes.forEach(secao => observador.observe(secao));


  /* ----------------------------------------------------------
     4. ANIMAÇÃO DAS BARRAS DE IDIOMA
     As barras começam em width:0 (CSS) e são animadas para
     o valor declarado no atributo style="" ao entrar na tela.
  ---------------------------------------------------------- */
  const barras = document.querySelectorAll('.barra');

  const observadorBarra = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Aplica a largura definida no HTML via style=""
          const larguraAlvo = entry.target.style.width;
          entry.target.style.width = larguraAlvo;
          // Para de observar após animar (evita re-trigger)
          observadorBarra.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  // Zera as barras e inicia observação
  barras.forEach(barra => {
    const larguraOriginal = barra.style.width;
    barra.dataset.largura = larguraOriginal; // guarda o valor original
    barra.style.width = '0';                 // começa em zero
    observadorBarra.observe(barra);
  });

  // Corrige: quando o observer dispara, usa o dataset em vez do style já zerado
  const observadorBarraFinal = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.largura;
          observadorBarraFinal.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  barras.forEach(barra => observadorBarraFinal.observe(barra));


  /* ----------------------------------------------------------
     5. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
     Verifica: nome preenchido, e-mail válido, mensagem preenchida.
     Se válido: limpa campos e exibe o modal de sucesso.
     Se inválido: exibe mensagens de erro abaixo de cada campo.
  ---------------------------------------------------------- */
  const btnEnviar = document.getElementById('btn-enviar');
  const modal     = document.getElementById('modal-sucesso');
  const btnFechar = document.getElementById('btn-fechar-modal');

  // Expressão regular para validar formato de e-mail
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Função auxiliar: exibe ou limpa mensagem de erro de um campo
  function definirErro(campo, erroId, mensagem) {
    const erroEl = document.getElementById(erroId);
    if (mensagem) {
      campo.classList.add('invalido');
      erroEl.textContent = mensagem;
    } else {
      campo.classList.remove('invalido');
      erroEl.textContent = '';
    }
  }

  // Função principal de validação
  function validarFormulario() {
    const nome     = document.getElementById('nome');
    const email    = document.getElementById('email');
    const mensagem = document.getElementById('mensagem');
    let valido = true;

    // Valida nome
    if (nome.value.trim() === '') {
      definirErro(nome, 'erro-nome', 'Por favor, informe seu nome.');
      valido = false;
    } else {
      definirErro(nome, 'erro-nome', '');
    }

    // Valida e-mail (preenchido E formato correto)
    if (email.value.trim() === '') {
      definirErro(email, 'erro-email', 'Por favor, informe seu e-mail.');
      valido = false;
    } else if (!regexEmail.test(email.value.trim())) {
      definirErro(email, 'erro-email', 'Formato de e-mail inválido (ex: usuario@dominio.com).');
      valido = false;
    } else {
      definirErro(email, 'erro-email', '');
    }

    // Valida mensagem
    if (mensagem.value.trim() === '') {
      definirErro(mensagem, 'erro-mensagem', 'Por favor, escreva sua mensagem.');
      valido = false;
    } else {
      definirErro(mensagem, 'erro-mensagem', '');
    }

    return valido;
  }

  // Evento de clique no botão Enviar
  btnEnviar.addEventListener('click', () => {
    if (validarFormulario()) {
      // Formulário válido: limpa campos
      document.getElementById('nome').value     = '';
      document.getElementById('email').value    = '';
      document.getElementById('mensagem').value = '';

      // Exibe o modal de confirmação
      modal.classList.add('ativo');
      modal.setAttribute('aria-hidden', 'false');
    }
  });

  // Fecha o modal ao clicar em "Fechar"
  btnFechar.addEventListener('click', () => {
    modal.classList.remove('ativo');
    modal.setAttribute('aria-hidden', 'true');
  });

  // Fecha o modal ao clicar fora da caixa (no overlay escuro)
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('ativo');
      modal.setAttribute('aria-hidden', 'true');
    }
  });

  // Remove erro em tempo real conforme o usuário digita
  ['nome', 'email', 'mensagem'].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener('input', () => {
      el.classList.remove('invalido');
      document.getElementById(`erro-${id}`).textContent = '';
    });
  });

}); // fim DOMContentLoaded
