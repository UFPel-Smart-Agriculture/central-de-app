// © 2026 Central de Aplicativos — Marlon Soares Sigales e Ádamo de Sousa Araújo. Código aberto (licença MIT): pode copiar, alterar e distribuir, desde que mantenha a autoria e cite este repositório (ver LICENSE).
// Gera dados/datas.json: para cada repositório do catálogo (campo codigo de js/apps.js, ativos ou não) e o da própria central,
// a data de criação do repositório e a do último commit do ramo principal. Roda na Action .github/workflows/datas.yml
// (Node 20, fetch nativo). Uso local: GITHUB_TOKEN=... node scripts/datas.js
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const raiz = path.join(__dirname, '..');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(raiz, 'js/apps.js'), 'utf8') + ';this.APPS=APPS;', ctx);
const Datas = require(path.join(raiz, 'js/datas.js'));
const repos = [...new Set(ctx.APPS.map((a) => Datas.repoDe(a.codigo)).concat(Datas.repoDe(Datas.CENTRAL)).filter(Boolean))];
const H = { Accept: 'application/vnd.github+json', 'User-Agent': 'central-de-app' };
if (process.env.GITHUB_TOKEN) H.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
const pegar = async (u) => { const r = await fetch(u, { headers: H }); if (!r.ok) throw new Error(`${r.status} ${u}`); return r.json(); };
(async () => {
  const arq = path.join(raiz, 'dados/datas.json');
  let antigo = {}; try { antigo = JSON.parse(fs.readFileSync(arq, 'utf8')).repos || {}; } catch (e) { /* primeiro */ }
  const out = {};
  for (const r of repos) {
    try {
      const j = await pegar(`https://api.github.com/repos/${r}`);
      let atualizado = j.pushed_at;
      try { const c = await pegar(`https://api.github.com/repos/${r}/commits?sha=${encodeURIComponent(j.default_branch)}&per_page=1`); if (c[0]) atualizado = c[0].commit.committer.date; } catch (e) { /* fica o push */ }
      out[r] = { criado: j.created_at, atualizado };
    } catch (e) { console.log('sem acesso:', r, e.message); if (antigo[r]) out[r] = antigo[r]; }
  }
  fs.mkdirSync(path.dirname(arq), { recursive: true });
  fs.writeFileSync(arq, JSON.stringify({ gerado: new Date().toISOString(), repos: out }, null, 1) + '\n');
  console.log(Object.keys(out).length, 'de', repos.length, 'repositórios');
})();
