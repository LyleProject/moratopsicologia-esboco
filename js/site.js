/* Morato Psicologia — comportamento da página (sem dependências) */
(function () {
  'use strict';

  var raiz = document.documentElement;
  var poucoMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Topo: fundo ao rolar e menu no celular ---------- */
  var topo = document.querySelector('.topo');
  var marcarRolagem = function () { topo.classList.toggle('rolou', window.scrollY > 24); };
  window.addEventListener('scroll', marcarRolagem, { passive: true });
  marcarRolagem();

  var botaoMenu = document.querySelector('.menu-botao');
  var menu = document.getElementById('menu');
  var fecharMenu = function () {
    raiz.classList.remove('menu-aberto');
    botaoMenu.setAttribute('aria-expanded', 'false');
    botaoMenu.querySelector('.menu-botao-texto').textContent = 'Menu';
  };
  botaoMenu.addEventListener('click', function () {
    var abrir = !raiz.classList.contains('menu-aberto');
    if (!abrir) return fecharMenu();
    raiz.classList.add('menu-aberto');
    botaoMenu.setAttribute('aria-expanded', 'true');
    botaoMenu.querySelector('.menu-botao-texto').textContent = 'Fechar';
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) fecharMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecharMenu(); });
  window.matchMedia('(min-width: 1040px)').addEventListener('change', fecharMenu);

  /* ---------- Animações suaves ao rolar ---------- */
  var itens = document.querySelectorAll('[data-revelar]');
  if ('IntersectionObserver' in window && !poucoMovimento.matches) {
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        /* revela o que entrou na tela e também o que já ficou para trás (ex.: ao chegar por um link interno) */
        if (!entrada.isIntersecting && entrada.boundingClientRect.top >= 0) return;
        entrada.target.classList.add('visivel');
        observador.unobserve(entrada.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    itens.forEach(function (el) { observador.observe(el); });
  } else {
    itens.forEach(function (el) { el.classList.add('visivel'); });
  }

  /* ---------- Galeria: foto ampliada ---------- */
  var ampliada = document.querySelector('.ampliada');
  if (ampliada && typeof ampliada.showModal === 'function') {
    var fonteWebp = ampliada.querySelector('source');
    var imagem = ampliada.querySelector('img');
    var legenda = ampliada.querySelector('figcaption');
    document.querySelectorAll('.foto').forEach(function (botao) {
      botao.addEventListener('click', function () {
        var base = 'img/' + botao.dataset.foto + '-' + botao.dataset.largura;
        fonteWebp.srcset = base + '.webp';
        imagem.src = base + '.jpg';
        imagem.alt = botao.querySelector('img').alt;
        legenda.textContent = botao.dataset.legenda || '';
        ampliada.showModal();
      });
    });
    ampliada.addEventListener('click', function (e) {
      if (e.target === ampliada || e.target.closest('.ampliada-fechar')) ampliada.close();
    });
  }

  /* ---------- Ano no rodapé ---------- */
  var ano = document.querySelector('[data-ano]');
  if (ano) ano.textContent = String(new Date().getFullYear());

  /* ---------- Confete dourado (Ano Novo) ---------- */
  var confete = (function () {
    var tela = document.querySelector('.confete');
    if (!tela) return { ligar: function () {}, desligar: function () {} };
    var ctx = tela.getContext('2d');
    var pecas = [], quadro = 0, ligado = false, visivel = true, antes = 0, largura = 0, altura = 0, dpr = 1;
    var tons = [
      ['#8E6A1C', '#D9B55A', '#FFF3C4'],
      ['#9A7526', '#E6C873', '#FFF8DC'],
      ['#7C5C18', '#C9A04A', '#F8E7AE'],
      ['#A98A4E', '#EAD9A6', '#FFFFFF']
    ];

    function medir() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      largura = tela.clientWidth; altura = tela.clientHeight;
      tela.width = Math.round(largura * dpr); tela.height = Math.round(altura * dpr);
    }
    function nova(noTopo) {
      var grande = Math.random() < 0.18;
      return {
        x: Math.random() * largura,
        y: noTopo ? -20 - Math.random() * 60 : Math.random() * altura * 0.9,
        l: (grande ? 9 : 5) + Math.random() * 5,
        a: (grande ? 5 : 3) + Math.random() * 4,
        redondo: Math.random() < 0.3,
        queda: 16 + Math.random() * 30,
        deriva: (Math.random() - 0.5) * 14,
        fase: Math.random() * 6.28, vai: 0.6 + Math.random() * 0.9,
        giro: Math.random() * 6.28, vgiro: (Math.random() - 0.5) * 1.6,
        vira: Math.random() * 6.28, vvira: 1.4 + Math.random() * 2.6,
        tom: tons[(Math.random() * tons.length) | 0],
        longe: Math.random() < 0.3
      };
    }
    function semear() {
      var quantidade = Math.round(Math.min(46, Math.max(16, largura / 30)));
      pecas = [];
      for (var i = 0; i < quantidade; i++) pecas.push(nova(false));
    }
    function desenhar(agora) {
      quadro = requestAnimationFrame(desenhar);
      var dt = Math.min(0.05, (agora - antes) / 1000 || 0.016); antes = agora;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, largura, altura);
      for (var i = 0; i < pecas.length; i++) {
        var p = pecas[i];
        p.fase += p.vai * dt; p.giro += p.vgiro * dt; p.vira += p.vvira * dt;
        p.y += p.queda * dt; p.x += (p.deriva + Math.sin(p.fase) * 22) * dt;
        if (p.y > altura + 24) { pecas[i] = nova(true); continue; }
        var face = Math.cos(p.vira);            /* -1 a 1: a folha girando no ar */
        var brilho = Math.pow(Math.abs(face), 6); /* lampejo quando fica de frente para a luz */
        var desbota = Math.min(1, Math.max(0, (altura - p.y) / (altura * 0.35)));
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.giro); ctx.scale(1, Math.max(0.12, Math.abs(face)));
        ctx.globalAlpha = (p.longe ? 0.45 : 0.95) * desbota;
        var g = ctx.createLinearGradient(-p.l / 2, -p.a / 2, p.l / 2, p.a / 2);
        g.addColorStop(0, face > 0 ? p.tom[1] : p.tom[0]);
        g.addColorStop(0.5, brilho > 0.55 ? p.tom[2] : p.tom[1]);
        g.addColorStop(1, p.tom[0]);
        ctx.fillStyle = g;
        if (p.longe) ctx.filter = 'blur(1.2px)';
        ctx.beginPath();
        if (p.redondo) ctx.arc(0, 0, p.l / 2, 0, 6.2832); else ctx.rect(-p.l / 2, -p.a / 2, p.l, p.a);
        ctx.fill();
        ctx.restore();
      }
    }
    function atualizar() {
      var deveRodar = ligado && visivel && !document.hidden && !poucoMovimento.matches;
      if (deveRodar && !quadro) { medir(); if (!pecas.length) semear(); antes = performance.now(); quadro = requestAnimationFrame(desenhar); }
      if (!deveRodar && quadro) { cancelAnimationFrame(quadro); quadro = 0; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, tela.width, tela.height); }
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visivel = e[0].isIntersecting; atualizar(); }).observe(document.querySelector('.hero'));
    }
    document.addEventListener('visibilitychange', atualizar);
    window.addEventListener('resize', function () { if (quadro) { medir(); semear(); } });
    poucoMovimento.addEventListener('change', atualizar);
    return {
      ligar: function () { ligado = true; pecas = []; atualizar(); },
      desligar: function () { ligado = false; atualizar(); }
    };
  })();

  /* ---------- Versões de época e seletor "Prévia" ---------- */
  var previa = document.querySelector('[data-previa]');
  var botaoPrevia = previa.querySelector('.previa-botao');
  var opcoes = previa.querySelector('.previa-opcoes');
  var botoesTema = opcoes.querySelectorAll('[data-tema-opcao]');

  function aplicarTema(tema) {
    raiz.setAttribute('data-tema', tema);
    botoesTema.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.temaOpcao === tema)); });
    if (tema === 'ano-novo') confete.ligar(); else confete.desligar();
  }
  botaoPrevia.addEventListener('click', function () {
    var abrir = opcoes.hidden;
    opcoes.hidden = !abrir;
    botaoPrevia.setAttribute('aria-expanded', String(abrir));
  });
  botoesTema.forEach(function (b) {
    b.addEventListener('click', function () {
      var tema = b.dataset.temaOpcao;
      aplicarTema(tema);
      try {
        var url = new URL(location.href);
        url.searchParams.set('tema', tema);
        history.replaceState(null, '', url);
      } catch (e) {}
    });
  });
  aplicarTema(raiz.getAttribute('data-tema') || 'normal');

  window.siteProntoMorato = true;
})();
