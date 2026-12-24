/* ==========================================================
   Ponto GIM | código usado em TODAS as páginas
   - número e links do WhatsApp
   - menu no celular
   - ano do rodapé
   - fotos opcionais (se o arquivo não existir, some sozinho)
   Carregue este arquivo antes dos outros scripts.
   ========================================================== */

/* MODO DEMONSTRAÇÃO
   true  = mostra ilustrações de exemplo (img/demo) onde ainda não há foto real, valores de exemplo
           no catálogo.
   false = o site mostra só o que for real: fotos que estiverem em img/ e preços de verdade.
   ANTES DE DIVULGAR O SITE AO PÚBLICO, troque para false. */
const MODO_DEMO = true;

// Número da loja (código do país + DDD + número, só dígitos)
const WHATSAPP = '5521997437808';

function linkWhatsApp(mensagem) {
  return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(mensagem);
}

// Todo elemento com data-wa="mensagem" abre o WhatsApp com essa mensagem.
// Pode ser chamada de novo para elementos criados depois (ex.: cartões do catálogo).
function ligarWhatsApp(escopo) {
  (escopo || document).querySelectorAll('[data-wa]').forEach((el) => {
    el.href = linkWhatsApp(el.dataset.wa);
    el.target = '_blank';
    el.rel = 'noopener';
  });
}

// Imagem opcional: <img data-opcional>. Se carregar, o pai ganha a classe
// "has-img". Se o arquivo não existir, a imagem é removida.
function ligarImagensOpcionais(escopo) {
  (escopo || document).querySelectorAll('img[data-opcional]').forEach((img) => {
    if (img.dataset.ligada) return;
    img.dataset.ligada = '1';

    const ok = () => img.parentElement.classList.add('has-img');
    // Sem a foto real: no modo demonstração usa a ilustração de exemplo (data-demo); senão, remove.
    const falhou = () => {
      if (MODO_DEMO && img.dataset.demo && !img.dataset.usandoDemo) {
        img.dataset.usandoDemo = '1';
        img.parentElement.classList.add('is-demo');
        img.src = img.dataset.demo;
      } else {
        img.remove();
      }
    };
    img.addEventListener('load', ok);
    img.addEventListener('error', falhou);
    if (img.complete) img.naturalWidth > 0 ? ok() : falhou();
  });
}

ligarWhatsApp();
ligarImagensOpcionais();

const avisoCampanha = document.querySelector('.campaign');
const fecharAvisoCampanha = avisoCampanha?.querySelector('.campaign-close');
if (avisoCampanha && fecharAvisoCampanha) {
  fecharAvisoCampanha.addEventListener('click', () => {
    avisoCampanha.hidden = true;
  });
}

// Menu no celular
const botaoMenu = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
const botoesAtalhoMenu = document.querySelectorAll('[data-dock-menu]');
const botoesFecharMenu = document.querySelectorAll('[data-close-menu]');

if (botaoMenu && menu) {
  let posicaoScrollMenu = 0;
  const sincronizarEstadoMenu = (aberto) => {
    if (aberto) {
      posicaoScrollMenu = window.scrollY;
      document.body.style.top = `-${posicaoScrollMenu}px`;
    } else {
      document.body.style.top = '';
    }
    document.documentElement.classList.toggle('menu-aberto', aberto);
    document.body.classList.toggle('menu-aberto', aberto);
    if (!aberto) window.scrollTo(0, posicaoScrollMenu);
  };

  const alternarMenu = () => {
    const aberto = menu.classList.toggle('is-open');
    sincronizarEstadoMenu(aberto);
    botaoMenu.setAttribute('aria-expanded', String(aberto));
    botoesAtalhoMenu.forEach((botao) => {
      botao.setAttribute('aria-expanded', String(aberto));
      botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    });
  };
  const fecharMenu = () => {
    menu.classList.remove('is-open');
    sincronizarEstadoMenu(false);
    botaoMenu.setAttribute('aria-expanded', 'false');
    botoesAtalhoMenu.forEach((botao) => {
      botao.setAttribute('aria-expanded', 'false');
      botao.setAttribute('aria-label', 'Abrir menu');
    });
  };
  botaoMenu.addEventListener('click', alternarMenu);
  botoesAtalhoMenu.forEach((botao) => botao.addEventListener('click', alternarMenu));
  botoesFecharMenu.forEach((botao) => botao.addEventListener('click', fecharMenu));

  // Fecha o menu ao escolher um link
  menu.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      fecharMenu();
    });
  });

  document.addEventListener('keydown', (evento) => {
    if (evento.key !== 'Escape' || !menu.classList.contains('is-open')) return;
    fecharMenu();
  });
}

// Ano no rodapé
const anoRodape = document.getElementById('year');
if (anoRodape) anoRodape.textContent = new Date().getFullYear();
