# Segurança — análise do site

**Data:** 02/12/2026
**Escopo:** site estático Telles Cuidados (HTML + CSS + JS, sem backend)
**Situação:** análise de código e configuração local. **Não** é um pentest e
**não** houve teste em ambiente publicado, porque ainda não há domínio/hospedagem.

---

## 1. Resumo

O site tem uma superfície de ataque pequena: é composto apenas de arquivos
estáticos, sem login, banco de dados, formulário, upload, cookies ou scripts de
terceiros. As categorias clássicas de falha (injeção de SQL/comando, quebra de
autenticação, controle de acesso, sessão, upload malicioso) **não se aplicam**
porque não existe código de servidor nem entrada de dados do visitante.

O que foi verificado no código não apresentou falhas exploráveis. O que falta
depende do ambiente de publicação (HTTPS, cabeçalhos de segurança, DNS).

---

## 2. Superfície de ataque

| Componente | Existe? | Risco |
|---|---|---|
| Backend / API | Não | — |
| Banco de dados | Não | — |
| Login / área administrativa | Não | — |
| Formulário / upload | Não | — |
| Cookies / sessão | Não | — |
| Analytics / rastreadores | Não | — |
| Scripts de terceiros (CDN, fontes, widgets) | Não | — |
| JavaScript próprio | Sim (menu e ano) | Baixo |
| Links externos (WhatsApp, Instagram) | Sim | Baixo |
| Dados estruturados JSON-LD | Sim (estático) | Baixo |
| Imagens e foto | Sim | Baixo (metadados verificados) |
| Hospedagem / DNS | A definir | **Médio — depende do provedor** |

---

## 3. Verificações feitas e resultados

| Verificação | Como | Resultado |
|---|---|---|
| Injeção de HTML/JS (XSS) no próprio site | Revisão do `js/script.js` | **Sem risco**: não usa `innerHTML`, `document.write`, `eval`, `insertAdjacentHTML` nem lê parâmetros da URL |
| Entrada de dados do usuário | Revisão do HTML/JS | **Não existe** formulário, campo ou parâmetro processado |
| Links abrindo nova aba | Varredura de `target="_blank"` | **7 links, todos com `rel="noopener"`** — evita tabnabbing |
| Handlers inline (`onclick`, `javascript:`) | Varredura no HTML | **Nenhum** |
| Recursos externos carregados | Varredura de `<script>`, `<link>`, `@import` | **Nenhum**; CSS, JS, fontes e imagens são locais |
| Dependências de terceiros | Inspeção | **Nenhuma** biblioteca externa; não há risco de supply chain via CDN |
| Conteúdo misto (HTTP em página HTTPS) | Varredura de URLs | **Nenhum** recurso `http://` |
| Metadados das imagens (GPS, câmera, data) | Leitura das propriedades EXIF | **Limpo**: só tabelas de compressão e perfil de cor; sem GPS, modelo de celular ou data |
| Erros de console / requisições falhas | Puppeteer | **Nenhum** |
| Boas práticas do navegador | Lighthouse 12 | **100** (não substitui auditoria de segurança) |
| Validação do HTML | `html-validate` 8 | **0 erros** |

> O Lighthouse rodou em `localhost`, então ele **não** comprova HTTPS,
> certificado, cabeçalhos HTTP nem DNS — esses itens só podem ser testados
> depois da publicação.

---

## 4. Riscos residuais (fora do código)

### 4.1 Hospedagem e HTTPS — prioridade alta

Sem HTTPS, a conexão pode ser interceptada e o site pode ser alterado no
caminho. Ao publicar:

- Ativar **HTTPS** com certificado válido e renovação automática.
- Redirecionar `http://` para `https://`.
- Ativar **HSTS** depois de confirmar que o HTTPS funciona.
- Usar hospedagem conhecida (Netlify, Vercel, Cloudflare Pages, GitHub Pages)
  ou provedor com painel atualizado.

### 4.2 Cabeçalhos de segurança — prioridade alta

Como o site não tem backend, os cabeçalhos são a principal camada de proteção
que ainda falta. Exemplo para Netlify (arquivo `_headers` na raiz):

```
/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Frame-Options: DENY
  Content-Security-Policy: default-src 'self'; img-src 'self'; style-src 'self'; script-src 'self' 'sha256-<HASH_DO_JSON_LD>'; connect-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'none'; object-src 'none'
```

Observações:

- O `script-src` precisa liberar o bloco **JSON-LD** que está dentro do
  `index.html`. Gere o hash SHA-256 do conteúdo exato do bloco ou use nonce.
  Se o JSON-LD for editado, o hash muda.
- Em Vercel, o equivalente vai em `vercel.json`; em Apache, no `.htaccess`.
- Testar depois em <https://securityheaders.com> e <https://observatory.mozilla.org>.

### 4.3 Domínio e DNS — prioridade alta

- Registrar o domínio em conta com **verificação em dois fatores**.
- Ativar **proteção contra transferência** (registrar lock).
- Não compartilhar senha do registrador por WhatsApp/e-mail.
- Cuidado com **domain takeover**: não deixar subdomínios apontando para
  serviços abandonados.

### 4.4 Golpes com a marca — prioridade média

O número de WhatsApp e o Instagram são públicos (já estavam no perfil). Isso
permite tentativas de golpe em nome da marca, que **não** são causadas pelo
site:

- Pessoas podem criar perfis falsos ou clones do site.
- Recomendação: manter o link oficial no Instagram e orientar clientes a
  conferir o número.
- Se aparecer clone, registrar denúncia no provedor e no Google.

### 4.5 E-mail do domínio (se criarem) — prioridade média

Se o domínio for usado para e-mail, configurar **SPF, DKIM e DMARC** para
evitar falsificação de mensagens em nome da marca.

### 4.6 Privacidade / LGPD — prioridade média

- O site **não coleta dados**: sem cookies, formulário ou analytics.
- A conversa no WhatsApp acontece entre o visitante e a Lucinda, sob as
  políticas do WhatsApp.
- A foto da profissional foi fornecida pela cliente e usada com autorização.
- Fotos de idosos só podem ser publicadas com autorização de imagem.
- Se um dia forem adicionados formulário ou analytics, a análise de segurança
  e de privacidade precisa ser refeita.

---

## 5. O que não foi feito

Para ser transparente, esta análise **não** incluiu:

- Pentest ou teste de invasão formal.
- Varredura automatizada de vulnerabilidades (DAST) em ambiente publicado.
- Teste de TLS, cabeçalhos, DNS ou certificado (não há ambiente público).
- Análise de malware na máquina de desenvolvimento.
- Revisão jurídica/LGPD formal.
- Teste de resistência a negação de serviço (DDoS) — responsabilidade da
  hospedagem.

---

## 6. Checklist antes de publicar

- [ ] Domínio registrado com 2FA e registrar lock.
- [ ] Hospedagem escolhida e conta protegida com 2FA.
- [ ] HTTPS ativo e redirecionamento de HTTP.
- [ ] HSTS ativado após validar HTTPS.
- [ ] Cabeçalhos de segurança configurados e testados.
- [ ] `robots.txt` e `sitemap.xml` publicados.
- [ ] Backup dos arquivos e da foto.
- [ ] Links de WhatsApp e Instagram testados no celular.
- [ ] Nenhum dado sensível em arquivos públicos (verificado: sem metadados
      pessoais nas imagens).
- [ ] Revisão final dos textos com a Lucinda.
