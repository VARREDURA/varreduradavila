// Botão "Download direto para o celular" (v27, pedido de Bartolomeu 25/12/2026).
// Android/Chrome: usa beforeinstallprompt para instalar com um clique.
// iPhone/Safari: iOS não permite instalação automática por botão, então abre
// Se o app já estiver instalado (standalone), o botão não aparece.
(function () {
  'use strict';
  var cta = document.getElementById('installCta');
  var btn = document.getElementById('btnInstalar');
  if (!cta || !btn) return;

  var jaInstalado =
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;
  if (jaInstalado) { cta.hidden = true; return; }

  var promptGuardado = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    promptGuardado = e;
  });
  window.addEventListener('appinstalled', function () {
    promptGuardado = null;
    cta.hidden = true;
  });

  var ua = navigator.userAgent || '';
  var ehIOS = /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  function abrirInstrucoes() {
    var passos = ehIOS
      ? '<li>Abra esta página no <strong>Safari</strong>.</li>' +
        '<li>Toque em <strong>Compartilhar</strong> ⬆️, na barra do Safari.</li>' +
        '<li>Toque em <strong>Adicionar à Tela de Início</strong> e confirme em <strong>Adicionar</strong>.</li>'
      : '<li>Abra esta página no <strong>Chrome</strong>.</li>' +
        '<li>Toque no menu <strong>⋮</strong> do navegador.</li>' +
        '<li>Toque em <strong>Instalar aplicativo</strong> ou <strong>Adicionar à tela inicial</strong>.</li>';
    var overlay = document.createElement('div');
    overlay.className = 'install-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Como instalar na tela inicial');
    overlay.innerHTML =
      '<div class="install-box">' +
      '<div aria-hidden="true" style="font-size:42px;line-height:1">📲</div>' +
      '<h2>Colocar na tela inicial</h2>' +
      '<ol class="install-steps">' + passos + '</ol>' +
      '<p style="margin:0 0 16px;font-size:14px;opacity:.9">' +
      (ehIOS ? 'A Apple não libera instalar por botão: quem coloca o ícone é o Safari, em Compartilhar. ' : '') +
      'Pronto: o ícone da Varredura fica junto dos seus aplicativos, grátis e sem loja.</p>' +
      '<button type="button" class="install-fechar">Entendi</button>' +
      '</div>';
    document.body.appendChild(overlay);
    var fechar = overlay.querySelector('.install-fechar');
    function fecharTudo() {
      overlay.remove();
      document.removeEventListener('keydown', aoTeclar);
      btn.focus();
    }
    function aoTeclar(e) { if (e.key === 'Escape') fecharTudo(); }
    fechar.addEventListener('click', fecharTudo);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) fecharTudo(); });
    document.addEventListener('keydown', aoTeclar);
    fechar.focus();
  }

  btn.addEventListener('click', function () {
    if (promptGuardado) {
      var p = promptGuardado;
      promptGuardado = null;
      p.prompt();
      if (p.userChoice && p.userChoice.then) {
        p.userChoice.then(function (escolha) {
          if (escolha && escolha.outcome === 'accepted') cta.hidden = true;
        }).catch(function () {});
      }
    } else {
      abrirInstrucoes();
    }
  });
})();
