/* cmelo-brq.github.io — JavaScript puro, sem framework.
 * 1. Botões "Copiar" dos comandos de instalação.
 * 2. Lista de repositórios direto da API pública do GitHub (com lista reserva se a API falhar).
 */
(function () {
  'use strict';

  var USER = 'cmelo-brq';

  // Usada se a API do GitHub não responder (limite de requisições, rede).
  var RESERVA = [
    { name: 'brq-software-xray', description: 'Skill do Claude que faz o raio-X de qualquer software.', language: 'Python', pushed_at: '2026-12-14' },
    { name: 'brq-knowledge-builder', description: '', language: 'Python', pushed_at: '2026-12-14' },
    { name: 'cmelo-brq.github.io', description: '', language: 'HTML', pushed_at: '2026-12-14' }
  ];

  // Descrição para repositórios que ainda não têm uma no GitHub.
  var DESCRICAO = {
    'brq-knowledge-builder': 'Skill do Claude que transforma uma pasta de documentos numa base de conhecimento versionada.',
    'cmelo-brq.github.io': 'Este site: o catálogo das ferramentas.'
  };

  // Linguagem para repositórios em que o GitHub ainda não detectou uma.
  var LINGUAGEM = { 'cmelo-brq.github.io': 'HTML' };

  var ano = document.querySelector('[data-year]');
  if (ano) ano.textContent = String(new Date().getFullYear());

  // 1. Copiar comandos
  var OK = ['bg-verde', 'border-verde', 'text-black'];
  document.querySelectorAll('.copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var pre = btn.closest('article').querySelector('pre');
      if (!pre) return;
      var feito = function () {
        btn.textContent = 'Copiado';
        btn.classList.add.apply(btn.classList, OK);
        setTimeout(function () {
          btn.textContent = 'Copiar';
          btn.classList.remove.apply(btn.classList, OK);
        }, 1800);
      };
      var selecionar = function () {
        var r = document.createRange();
        r.selectNodeContents(pre);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(r);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(pre.innerText.trim()).then(feito, selecionar);
      } else {
        selecionar();
      }
    });
  });

  // 2. Repositórios
  var lista = document.getElementById('repo-list');
  var modelo = document.getElementById('repo-row');
  var contador = document.getElementById('repo-count');
  if (!lista || !modelo) return;

  function data(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return '';
    var dd = String(d.getUTCDate()).padStart(2, '0');
    var mm = String(d.getUTCMonth() + 1).padStart(2, '0');
    return 'Atualizado em ' + dd + '/' + mm + '/' + d.getUTCFullYear();
  }

  function desenhar(repos) {
    var frag = document.createDocumentFragment();
    repos.forEach(function (r) {
      var linha = modelo.content.cloneNode(true);
      linha.querySelector('a').href = r.html_url || 'https://github.com/' + USER + '/' + r.name;
      linha.querySelector('[data-name]').textContent = r.name;
      linha.querySelector('[data-desc]').textContent = r.description || DESCRICAO[r.name] || 'Sem descrição.';
      linha.querySelector('[data-lang]').textContent = r.language || LINGUAGEM[r.name] || '—';
      linha.querySelector('[data-date]').textContent = data(r.pushed_at || r.updated_at);
      frag.appendChild(linha);
    });
    lista.replaceChildren(frag);
    if (contador) contador.textContent = repos.length + (repos.length === 1 ? ' repositório público' : ' repositórios públicos');
  }

  desenhar(RESERVA);

  if (!window.fetch) return;
  fetch('https://api.github.com/users/' + USER + '/repos?per_page=100&sort=pushed', {
    headers: { Accept: 'application/vnd.github+json' }
  })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (repos) {
      if (!Array.isArray(repos)) return;
      repos = repos.filter(function (r) { return !r.fork && !r.archived && !r.private; });
      if (!repos.length) return;
      repos.sort(function (a, b) { return new Date(b.pushed_at) - new Date(a.pushed_at); });
      desenhar(repos);
    })
    .catch(function () { /* fica a lista reserva */ });
})();
