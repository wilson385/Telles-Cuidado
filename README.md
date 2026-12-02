# Telles Cuidados — site institucional

**Versão 1 · 02/12/2026**
**Status:** pronto para revisão da cliente. **Não publicado.**

Site de página única para a Telles Cuidados (Lucinda Telles, técnica em enfermagem), com foco em cuidado humanizado ao idoso no Rio de Janeiro e conversão pelo WhatsApp.

---

## Como visualizar

**Opção 1 — abrir direto:** dê duplo clique em `index.html`.

**Opção 2 — servidor local** (recomendado, simula melhor a publicação):

```powershell
cd "C:\Users\Will_Dev\Desktop\projetos_clientes\teles_cuidado_enfermagem"
python -m http.server 8000
```

Acesse `http://localhost:8000`.

---

## Estrutura

Cada tipo de arquivo fica em sua própria pasta:

```
teles_cuidado_enfermagem/
├── index.html                    # página completa (conteúdo + estrutura)
├── README.md                     # este arquivo
├── css/
│   └── estilo.css                # aparência: cores, fontes e layout
├── js/
│   └── script.js                 # menu do celular, sombra do topo e ano
├── imagens/
│   ├── lucinda-480.jpg           # foto responsiva (celular)
│   ├── lucinda-768.jpg           # foto responsiva (telas maiores)
│   └── compartilhamento.jpg      # imagem ao compartilhar o site (1200×630)
├── marca/
│   ├── logo.svg                  # logotipo vetorial
│   ├── logo.png                  # logotipo PNG (480×216, fundo transparente)
│   ├── favicon.svg               # ícone da aba do navegador
│   └── icone-ios.png             # ícone ao salvar na tela inicial (180×180)
└── documentos/
    ├── BRIEFING.md               # descoberta, decisões e pendências
    ├── COMO-EDITAR.md            # guia rápido de edição
    └── SEGURANCA.md              # análise de segurança e checklist
```

Tudo é estático: não há build, dependências, backend ou banco de dados. O
`index.html` precisa continuar na raiz da pasta para o site abrir direto.

---

## Conteúdo

### Confirmado e publicado na versão 1

- Marca **Telles Cuidados** e profissional **Lucinda Telles**
- **Técnica em Enfermagem**
- **Cuidado humanizado ao idoso**, no **Rio de Janeiro**
- **Atendimento na casa do idoso e em outros locais**, conforme a necessidade
- WhatsApp **(21) 97808-8989** e Instagram **@telles_cuidados**
- Diferenciais de atendimento (valores, não certificações)

### Pendente de validação antes de publicar

| Item | Situação |
|---|---|
| **Serviços** | As 6 categorias vieram da lista inicial do cliente e **não foram confirmadas pela profissional**. Revisar com a Lucinda antes de publicar. |
| **Regiões atendidas** | Site informa apenas "Rio de Janeiro". Bairros específicos não foram confirmados. |
| **Tempo de atuação** | Não citado — não há número confirmado. |
| **Logotipo** | Proposta criada em SVG. Aguarda aprovação da marca. |
| **Foto** | Enquadramento (`object-position`) precisa ser conferido no navegador. |
| **Depoimentos** | Omitidos: não há depoimentos autorizados. |
| **Domínio/hospedagem** | Não definidos. |
| **Textos** | Revisão final com a Lucinda (tom de voz e detalhes). |

> Regra seguida: nenhuma certificação, preço, horário, avaliação ou experiência foi inventada.

---

## Personalização

O guia detalhado, com o que editar em cada situação, está em
[`documentos/COMO-EDITAR.md`](documentos/COMO-EDITAR.md). Resumo:

- **Textos:** editar `index.html` (cada seção tem um comentário em português).
- **Cores e tipografia:** bloco `:root` no topo de `css/estilo.css`.
- **Foto:** substituir `imagens/lucinda-480.jpg` e `imagens/lucinda-768.jpg` mantendo os nomes, ou atualizar o `srcset` no HTML.
- **Enquadramento da foto:** ajustar `object-position` em `.hero__photo img` (ex.: `50% 22%`).
- **Logo:** `marca/logo.svg` é vetorial; pode ser exportado para PNG/PDF sem perda.
- **WhatsApp:** a mensagem pré-preenchida está nos links `wa.me`. Alterar o texto exige atualizar todos os links (5 no total).

---

## Verificações executadas

| Verificação | Ferramenta | Resultado |
|---|---|---|
| Validação de HTML | `html-validate` v8 | **0 erros** |
| HTTP dos assets | servidor local + requisições | **200** em todos os 9 endereços |
| Performance (mobile) | Lighthouse 12 / Chrome headless | **100** |
| Acessibilidade | Lighthouse 12 | **100** |
| Boas práticas | Lighthouse 12 | **100** |
| SEO | Lighthouse 12 | **100** |
| LCP / CLS / TBT | Lighthouse 12 | **1,2 s / 0 / 70 ms** |
| Overflow horizontal | Chrome/Puppeteer em 320, 375, 768 e 1024 px | **nenhum** |
| Menu mobile | Puppeteer (abrir, Esc, desktop) | **funciona; ARIA correto** |
| Console do navegador | Puppeteer | **sem erros** |
| Imagem carregada | Puppeteer (`naturalWidth > 0`) | **ok** |

Observação: os números do Lighthouse são de servidor local com throttling simulado. Em hospedagem real podem variar.

---

## Publicação

O site é estático e pode ir para qualquer hospedagem de arquivos:

1. **Netlify / Vercel / Cloudflare Pages:** arrastar a pasta ou conectar o repositório. Sem comando de build.
2. **GitHub Pages:** publicar o conteúdo da pasta na branch de Pages.
3. **Hospedagem tradicional:** enviar `index.html` e as pastas `css/`, `js/`, `imagens/` e `marca/` para a raiz pública.

Antes de publicar:

- [ ] Validar os serviços com a Lucinda.
- [ ] Revisar os textos e o enquadramento da foto.
- [ ] Registrar o domínio e ativar **HTTPS**.
- [ ] Trocar `og:image` e canonical para **URL absoluta** (ex.: `https://www.dominio.com.br/imagens/compartilhamento.jpg`).
- [ ] Revisar o JSON-LD com os dados finais.

> Deploy, compra de domínio e alterações de DNS só com autorização explícita.

---

## Privacidade e direitos

- O site **não** tem formulário, cookies, analytics ou coleta de dados.
- Os únicos links externos são WhatsApp e Instagram.
- A foto da profissional foi fornecida pelo cliente. Fotos de idosos ou terceiros exigem autorização de imagem antes de qualquer uso.
- Nenhum dado pessoal de clientes é publicado.

---

## Próximo passo

Validação do conteúdo (especialmente os serviços) e da logo. Depois, escolha da hospedagem e publicação.
