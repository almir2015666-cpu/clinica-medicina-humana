/* ============================================================
   Black Friday — Plano Essencial (prorrogada até 11/12/2026)

   O que este arquivo põe no site, e SÓ até a data FIM:
   - o aviso de abertura com o cartaz (no lugar do vídeo antigo),
     com contagem regressiva e os botões de WhatsApp e e-mail;
   - a faixa no topo de todas as páginas (toma o lugar da faixa
     da campanha do mês enquanto a oferta vale);
   - o primeiro slide da home;
   - a etiqueta flutuante que reabre o aviso.
   Passou da data FIM, tudo some sozinho e o site volta ao normal.

   >>> Para mudar data, textos ou contatos, mexa só no bloco BF. <<<
   Testes: ?bf=1 reabre o aviso; ?bfhoje=2026-12-12 simula o dia.
   Precisa carregar ANTES do main.js (o carrossel conta os slides
   quando o main.js roda) e DEPOIS do campanhas.js.
   ============================================================ */
(function () {
  'use strict';

  var BF = {
    fim: '2026-12-11T23:59:59-03:00',
    ateTexto: '11 de dezembro',
    cartaz: 'assets/black-friday/plano-essencial.jpg',
    cartazP: 'assets/black-friday/plano-essencial-p.jpg',
    whats: 'https://wa.me/5571993010103?text=' + encodeURIComponent(
      'Olá! Vi a oferta de Black Friday no site e quero saber mais sobre o Plano Essencial.'),
    // O botão "E-mail" abre um formulário curto. Ele vai para a caixa do
    // comercial pela mesma Edge Function do contatos.html (form "contatos"),
    // então não há nada novo para publicar no Supabase.
    envio: 'https://ojhulerxocgaxbiutrnm.supabase.co/functions/v1/rapid-function',
    chave: 'sb_publishable_ymBZmTMvyknOU-BGQedvsw_71XAPfoS',
    assunto: 'Black Friday - Plano Essencial',
    // páginas de tarefa (quem chega veio preencher algo): sem o aviso de abertura
    semAviso: /(pesquisa-satisfacao|ouvidoria|resultados|privacidade)\.html/
  };

  var busca = window.location.search;
  var simulado = /[?&]bfhoje=(\d{4}-\d{2}-\d{2})/.exec(busca);
  var FIM = new Date(BF.fim).getTime();
  function agora() {
    return simulado ? new Date(simulado[1] + 'T12:00:00-03:00').getTime() : Date.now();
  }
  if (agora() > FIM) return;

  var forcar = /[?&]bf=1/.test(busca);
  var CHAVE = 'cmh-black-friday-2026';
  var semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
                     document.body.classList.contains('a11y-noanim');

  var IC_WHATS = '<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.2 1.6 6L4 27l6.2-1.6c1.7.9 3.7 1.4 5.8 1.4 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 21.8c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.7 1 1-3.6-.2-.4c-1-1.6-1.5-3.4-1.5-5.2 0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 9.8-10 9.8zm5.5-7.3c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.6.1-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.5-.4z"/></svg>';
  var IC_MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>';
  var IC_RAIO = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M13.500 2 4 13.500h6.500L9.500 22 20 9.500h-6.800z"/></svg>';

  /* ---------- contagem regressiva (uma só, para todos os lugares) ---------- */
  function dois(n) { return (n < 10 ? '0' : '') + n; }
  function resto() {
    var s = Math.max(0, Math.floor((FIM - agora()) / 1000));
    return { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60, total: s };
  }
  function curto(r) {
    if (r.d > 0) return r.d + 'd ' + dois(r.h) + 'h ' + dois(r.m) + 'm';
    return dois(r.h) + 'h ' + dois(r.m) + 'm ' + dois(r.s) + 's';
  }
  function pintar() {
    var r = resto();
    var i, els = document.querySelectorAll('[data-bf-curto]');
    for (i = 0; i < els.length; i++) els[i].textContent = curto(r);
    ['d', 'h', 'm', 's'].forEach(function (k) {
      var alvo = document.querySelectorAll('[data-bf-' + k + ']');
      var v = k === 'd' ? String(r.d) : dois(r[k]);
      for (var j = 0; j < alvo.length; j++) {
        if (alvo[j].textContent !== v) {
          alvo[j].textContent = v;
          if (!semMovimento) {
            alvo[j].classList.remove('bf-troca');
            void alvo[j].offsetWidth;
            alvo[j].classList.add('bf-troca');
          }
        }
      }
    });
    if (r.total <= 0) window.location.reload();
  }
  setInterval(pintar, 1000);

  /* ---------- faixa no topo (todas as páginas) ---------- */
  var header = document.getElementById('header');
  if (header) {
    var faixa = header.querySelector('.faixa-campanha');
    if (!faixa) {
      faixa = document.createElement('div');
      faixa.className = 'faixa-campanha';
      header.insertBefore(faixa, header.firstChild);
      document.body.classList.add('tem-campanha');
    }
    faixa.classList.add('faixa-campanha--bf');
    faixa.setAttribute('role', 'region');
    faixa.setAttribute('aria-label', 'Black Friday prorrogada até ' + BF.ateTexto);
    faixa.innerHTML =
      '<button type="button" class="container faixa-campanha__in bf-faixa" data-bf-abrir>' +
        '<span class="bf-faixa__selo">' + IC_RAIO + 'Black Friday</span>' +
        '<span class="bf-faixa__txt"><b>Prorrogada</b> até <span class="bf-faixa__data">' + BF.ateTexto +
          '</span><span class="bf-faixa__data-c">11/12</span>' +
          '<span class="bf-faixa__longo"> · Plano Essencial para a sua empresa</span></span>' +
        '<span class="bf-faixa__tempo"><span class="bf-faixa__termina">termina em </span><b data-bf-curto></b></span>' +
        '<span class="bf-faixa__ver">Ver oferta</span>' +
      '</button>';
  }

  /* ---------- primeiro slide da home ---------- */
  var track = document.getElementById('heroTrack');
  if (track) {
    var ativo = track.querySelector('.slide.is-active');
    if (ativo) ativo.classList.remove('is-active');
    var s = document.createElement('article');
    s.className = 'slide slide--bf is-active';
    s.innerHTML =
      '<div class="slide__bg"></div>' +
      '<div class="bf-slide__luz" aria-hidden="true"></div>' +
      '<button type="button" class="slide__decor bf-slide__cartaz" data-bf-abrir aria-label="Ver a oferta de Black Friday">' +
        '<img src="' + BF.cartazP + '" alt="" width="540" height="548" />' +
        '<span class="bf-carimbo bf-carimbo--slide">Prorrogado<small>até 11/12</small></span>' +
      '</button>' +
      '<div class="container slide__inner">' +
        '<h1 class="slide__title"><span class="bf-neon">Black Friday</span><br />Plano Essencial</h1>' +
        '<p class="slide__text"><strong class="bf-slide__prazo">' + IC_RAIO + 'Prorrogada até ' + BF.ateTexto + '.</strong> ' +
          'Gestão mensal de serviços ocupacionais para a sua empresa: PGR, PCMSO, eSocial, palestras e ' +
          'convocação para exames.<span class="bf-slide__preco"> Primeiro pagamento de R$ 4.250,00.</span></p>' +
        '<div class="bf-slide__tempo" aria-hidden="true">' + relogio() + '</div>' +
        '<div class="slide__cta">' +
          '<a href="#" class="btn-hero" data-bf-abrir><span>Ver a oferta</span></a>' +
          '<a href="#" class="btn-hero__circle" data-bf-abrir aria-label="Ver a oferta de Black Friday"><span>→</span></a>' +
        '</div>' +
      '</div>';
    track.insertBefore(s, track.firstChild);
  }

  function relogio() {
    return '<div class="bf-relogio">' +
      '<div><b data-bf-d>0</b><span>dias</span></div>' +
      '<div><b data-bf-h>00</b><span>horas</span></div>' +
      '<div><b data-bf-m>00</b><span>min</span></div>' +
      '<div><b data-bf-s>00</b><span>seg</span></div>' +
    '</div>';
  }

  /* ---------- etiqueta flutuante ---------- */
  var tag = document.createElement('button');
  tag.type = 'button';
  tag.className = 'bf-tag';
  tag.setAttribute('data-bf-abrir', '');
  tag.setAttribute('aria-label', 'Black Friday prorrogada até ' + BF.ateTexto + ': ver a oferta');
  tag.innerHTML = IC_RAIO + '<span><b>Black Friday</b><small>até 11/12</small></span>';
  document.body.appendChild(tag);

  /* ---------- o aviso (cartaz + contagem + contatos) ---------- */
  var wrap = null, aberto = false;

  function montar() {
    wrap = document.createElement('div');
    wrap.className = 'bf';
    wrap.id = 'avisoBlackFriday';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-label', 'Black Friday: Plano Essencial, prorrogada até ' + BF.ateTexto);
    var faiscas = '';
    for (var i = 0; i < 22; i++) {
      faiscas += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;' +
        'animation-delay:-' + (Math.random() * 9).toFixed(2) + 's;' +
        'animation-duration:' + (6 + Math.random() * 7).toFixed(2) + 's;' +
        '--t:' + (2 + Math.random() * 4).toFixed(1) + 'px"></i>';
    }
    wrap.innerHTML =
      '<div class="bf__fundo"></div>' +
      '<div class="bf__faiscas" aria-hidden="true">' + faiscas + '</div>' +
      '<div class="bf__caixa">' +
        '<button class="bf__x" type="button" aria-label="Fechar" data-bf-fechar>&times;</button>' +
        '<div class="bf__cartaz">' +
          '<img src="' + BF.cartaz + '" width="1080" height="1096" ' +
            'alt="Black Friday da Clínica Medicina Humana. Plano Essencial, gestão mensal de serviços ocupacionais: ' +
            'convocação para exames ocupacionais, planejamento de 2 palestras anuais com técnico de segurança do trabalho, ' +
            'renovação do PGR, renovação do PCMSO com relatório analítico e gestão do eSocial para até 50 colaboradores. ' +
            'Primeiro pagamento de R$ 4.250,00; meses seguintes conforme o número de colaboradores, sem as renovações do PGR e do PCMSO." />' +
          '<span class="bf__brilho" aria-hidden="true"></span>' +
          '<span class="bf-carimbo">Prorrogado<small>até 11/12</small></span>' +
        '</div>' +
        '<div class="bf__pe">' +
          '<p class="bf__prazo">' + IC_RAIO + '<span>Oferta <b>prorrogada</b> até <b>' + BF.ateTexto + '</b></span></p>' +
          relogio() +
          '<div class="bf__acoes">' +
            '<a class="bf__btn bf__btn--whats" href="' + BF.whats + '" target="_blank" rel="noopener">' + IC_WHATS + '<span class="bf-l">Chamar no WhatsApp</span><span class="bf-c">WhatsApp</span></a>' +
            '<button type="button" class="bf__btn bf__btn--mail" data-bf-email>' + IC_MAIL + '<span class="bf-l">Pedir por e-mail</span><span class="bf-c">E-mail</span></button>' +
          '</div>' +
          '<form class="bf__email" hidden novalidate>' +
            '<p class="bf__email-tit">Deixe seus dados e o <b>comercial entra em contato</b></p>' +
            '<div class="bf__campos">' +
              '<label><span>Empresa</span><input name="empresa" type="text" maxlength="80" autocomplete="organization" required /></label>' +
              '<label><span>Seu nome</span><input name="contato" type="text" maxlength="60" autocomplete="name" required /></label>' +
              '<label><span>E-mail</span><input name="email" type="email" maxlength="120" autocomplete="email" inputmode="email" required /></label>' +
              '<label><span>Telefone</span><input name="telefone" type="tel" maxlength="16" autocomplete="tel" inputmode="tel" placeholder="(71) 90000-0000" required /></label>' +
              '<input class="bf__hp" name="site" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" />' +
            '</div>' +
            '<p class="bf__aviso" role="status" aria-live="polite"></p>' +
            '<button type="submit" class="bf__btn bf__btn--enviar">' + IC_MAIL + '<span>Enviar</span></button>' +
            '<p class="bf__lgpd">Ao enviar, você concorda com a <a href="privacidade.html" target="_blank" rel="noopener">Política de Privacidade</a>.</p>' +
            '<button type="button" class="bf__depois" data-bf-email-voltar>‹ Voltar</button>' +
          '</form>' +
          '<div class="bf__ok" hidden>' +
            '<p class="bf__ok-tit">Recebemos o seu pedido ✓</p>' +
            '<p class="bf__ok-txt">O comercial da clínica vai entrar em contato pelo e-mail ou telefone que você deixou.</p>' +
            '<button type="button" class="bf__btn bf__btn--mail" data-bf-fechar><span>Fechar</span></button>' +
          '</div>' +
          '<button class="bf__depois" type="button" data-bf-fechar>Agora não</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);

    wrap.querySelector('.bf__fundo').addEventListener('click', fechar);
    var fs = wrap.querySelectorAll('[data-bf-fechar]');
    for (var j = 0; j < fs.length; j++) fs[j].addEventListener('click', fechar);

    // e-mail: os dois botões dão lugar ao formulário; o cartaz encolhe para
    // o formulário caber mesmo com o teclado do celular aberto
    var pe = wrap.querySelector('.bf__pe');
    var form = wrap.querySelector('.bf__email');
    var pronto = wrap.querySelector('.bf__ok');
    var aviso = wrap.querySelector('.bf__aviso');
    var enviar = wrap.querySelector('.bf__btn--enviar');
    function modo(qual) {              // '' | 'form' | 'ok'
      form.hidden = qual !== 'form';
      pronto.hidden = qual !== 'ok';
      pe.classList.toggle('is-email', !!qual);
      wrap.classList.toggle('is-form', !!qual);
      wrap.scrollTop = 0;
    }
    wrap.__modo = modo;
    function dizer(texto, erro) {
      aviso.textContent = texto || '';
      aviso.classList.toggle('is-erro', !!erro);
    }
    wrap.querySelector('[data-bf-email]').addEventListener('click', function () {
      dizer('');
      modo('form');
      try { form.elements.empresa.focus({ preventScroll: true }); } catch (e) {}
    });
    wrap.querySelector('[data-bf-email-voltar]').addEventListener('click', function () { modo(''); });

    // telefone: (71) 99999-9999 enquanto digita
    form.elements.telefone.addEventListener('input', function () {
      var d = this.value.replace(/\D/g, '').slice(0, 11), s = d;
      if (d.length > 2) s = '(' + d.slice(0, 2) + ') ' + d.slice(2);
      if (d.length > 6) s = '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length - 4) + '-' + d.slice(-4);
      this.value = s;
    });

    var enviando = false;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (enviando) return;
      var v = function (n) { return (form.elements[n].value || '').trim(); };
      if (v('site')) { modo('ok'); return; }          // campo-armadilha: robô
      var d = { empresa: v('empresa'), contato: v('contato'), email: v('email'), telefone: v('telefone') };
      var falta = !d.empresa ? 'empresa' : !d.contato ? 'contato' : !d.email ? 'email' : !d.telefone ? 'telefone' : '';
      if (falta) { dizer('Preencha os quatro campos.', true); form.elements[falta].focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) { dizer('Confira o e-mail.', true); form.elements.email.focus(); return; }
      if (d.telefone.replace(/\D/g, '').length < 10) { dizer('Confira o telefone, com o DDD.', true); form.elements.telefone.focus(); return; }

      enviando = true;
      enviar.disabled = true;
      enviar.classList.add('is-enviando');
      dizer('Enviando...');
      fetch(BF.envio, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'apikey': BF.chave, 'Authorization': 'Bearer ' + BF.chave },
        body: JSON.stringify({
          form: 'contatos',
          assunto: BF.assunto,
          nome: d.contato + ' (' + d.empresa + ')',
          cnpj: 'não informado',
          email: d.email,
          telefone: d.telefone,
          mensagem: 'Pedido de contato pela oferta de Black Friday (Plano Essencial), feito no aviso do site.\n\n' +
            'Empresa: ' + d.empresa + '\nContato: ' + d.contato + '\nE-mail: ' + d.email + '\nTelefone: ' + d.telefone
        })
      })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (!res.ok || !res.j.ok) throw new Error('falhou');
          form.reset();
          dizer('');
          modo('ok');
        })
        .catch(function () {
          dizer('Não conseguimos enviar agora. Tente de novo ou chame no WhatsApp.', true);
        })
        .then(function () {
          enviando = false;
          enviar.disabled = false;
          enviar.classList.remove('is-enviando');
        });
    });

    // o cartaz inclina de leve seguindo o mouse (só onde há mouse)
    var cartaz = wrap.querySelector('.bf__cartaz');
    if (!semMovimento && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      cartaz.addEventListener('mousemove', function (e) {
        var r = cartaz.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        cartaz.style.setProperty('--rx', (-y * 5).toFixed(2) + 'deg');
        cartaz.style.setProperty('--ry', (x * 6).toFixed(2) + 'deg');
        cartaz.style.setProperty('--mx', ((x + .5) * 100).toFixed(1) + '%');
        cartaz.style.setProperty('--my', ((y + .5) * 100).toFixed(1) + '%');
      });
      cartaz.addEventListener('mouseleave', function () {
        cartaz.style.setProperty('--rx', '0deg');
        cartaz.style.setProperty('--ry', '0deg');
      });
    }
  }

  function onTecla(e) { if (e.key === 'Escape') fechar(); }

  function abrir() {
    if (aberto) return;
    if (!wrap) montar();
    aberto = true;
    if (wrap.__modo) wrap.__modo('');
    pintar();
    wrap.classList.remove('is-saindo');
    document.body.classList.add('bf-aberto');
    wrap.classList.add('is-on');
    if (window.__cmhHero) { try { window.__cmhHero.stop(); } catch (e) {} }
    // sem requestAnimationFrame: aba aberta em segundo plano não o dispara,
    // e o aviso ficaria invisível cobrindo a tela. O reflow resolve.
    void wrap.offsetWidth;
    wrap.classList.add('is-vis');
    document.addEventListener('keydown', onTecla);
    var x = wrap.querySelector('.bf__x');
    if (x) { try { x.focus({ preventScroll: true }); } catch (e) {} }
  }

  function fechar() {
    if (!aberto) return;
    aberto = false;
    try { sessionStorage.setItem(CHAVE, 'visto'); } catch (e) {}
    wrap.classList.remove('is-vis');
    wrap.classList.add('is-saindo');
    document.removeEventListener('keydown', onTecla);
    if (window.__cmhHero) { try { window.__cmhHero.play(); } catch (e) {} }
    setTimeout(function () {
      if (aberto) return;
      wrap.classList.remove('is-on', 'is-saindo');
      document.body.classList.remove('bf-aberto');
    }, 360);
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-bf-abrir]') : null;
    if (!el) return;
    e.preventDefault();
    abrir();
  });

  pintar();

  /* ---------- abre sozinho, uma vez por sessão ---------- */
  var jaViu = false;
  try { jaViu = sessionStorage.getItem(CHAVE) === 'visto'; } catch (e) {}
  if (forcar || (!jaViu && !BF.semAviso.test(window.location.pathname))) {
    setTimeout(abrir, semMovimento ? 0 : 500);
  }
})();
