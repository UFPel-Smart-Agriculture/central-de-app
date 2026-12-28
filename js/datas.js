/**
 * © 2026 Central de Aplicativos — Marlon Soares Sigales e Ádamo de Sousa Araújo. Código aberto (licença MIT): pode copiar, alterar e distribuir, desde que mantenha a autoria e cite este repositório (ver LICENSE).
 *
 * Datas de cada aplicativo: quando o repositório foi criado e quando o app foi modificado pela última vez.
 *  1. dados/datas.json — gerado pela Action .github/workflows/datas.yml (todo dia e a cada mudança no catálogo), com a data
 *     do último commit do ramo principal de cada repositório;
 *     (o arquivo só muda quando alguma data muda);
 *  2. o que faltar ali (app novo ou arquivo ausente) é perguntado direto ao GitHub, sem login
 *     (api.github.com; data do último push) e guardado neste navegador por 12 horas.
 * Sem internet ou sem resposta do GitHub, a data simplesmente não aparece.
 */

'use strict';

const Datas = (() => {
    const CENTRAL = 'https://github.com/UFPel-Smart-Agriculture/central-de-app';
    const CHAVE = 'central-apps-datas', VALIDADE = 12 * 3600e3;

    /** "https://github.com/dono/repo" → "dono/repo" (minúsculas, sem .git). */
    const repoDe = (url) => { const m = String(url || '').match(/github\.com\/([^/]+)\/([^/#?]+)/i); return m ? `${m[1]}/${m[2].replace(/\.git$/i, '')}`.toLowerCase() : null; };
    const dataBR = (iso) => { const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };

    const lerCache = () => { try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { return {}; } };
    const gravarCache = (c) => { try { localStorage.setItem(CHAVE, JSON.stringify(c)); } catch (e) { /* sem armazenamento: tudo bem */ } };

    async function doArquivo() {
        try { const r = await fetch('dados/datas.json', { cache: 'no-cache' }); return r.ok ? await r.json() : null; } catch (e) { return null; }
    }
    async function doGitHub(repo, cache) {
        const c = cache[repo];
        if (c && Date.now() - c.em < VALIDADE) return c;
        try {
            const r = await fetch(`https://api.github.com/repos/${repo}`, { headers: { Accept: 'application/vnd.github+json' } });
            if (!r.ok) return c || null;
            const j = await r.json();
            cache[repo] = { criado: j.created_at, atualizado: j.pushed_at, em: Date.now() };
            return cache[repo];
        } catch (e) { return c || null; }
    }

    /** Devolve { "dono/repo": { criado, atualizado } } para os repositórios pedidos. */
    async function carregar(urls) {
        const repos = [...new Set(urls.map(repoDe).filter(Boolean))], out = {};
        const arq = await doArquivo();
        if (arq && arq.repos) Object.entries(arq.repos).forEach(([k, v]) => { out[k.toLowerCase()] = v; });
        const faltam = repos.filter((r) => !out[r]);
        if (faltam.length) {
            const cache = lerCache();
            await Promise.all(faltam.map(async (r) => { const d = await doGitHub(r, cache); if (d) out[r] = { criado: d.criado, atualizado: d.atualizado }; }));
            gravarCache(cache);
        }
        return out;
    }

    /** Texto curto das datas, para o rodapé de cada app. */
    function texto(d) {
        if (!d) return '';
        const c = dataBR(d.criado), a = dataBR(d.atualizado);
        return [c && `criado em ${c}`, a && `modificado em ${a}`].filter(Boolean).join(' · ');
    }

    return { CENTRAL, repoDe, dataBR, texto, carregar };
})();

if (typeof module !== 'undefined') module.exports = Datas;
