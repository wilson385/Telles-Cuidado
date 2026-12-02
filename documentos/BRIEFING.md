# Briefing — Telles Cuidados

> **Etapa:** 4 (implementação da versão 1) — em revisão
> **Atualizado em:** 02/12/2026
> **Destino:** `C:\Users\Will_Dev\Desktop\projetos_clientes\teles_cuidado_enfermagem`

---

## 1. Ambiente

| Item | Situação |
|---|---|
| Pasta de destino | `teles_cuidado_enfermagem` |
| Estado inicial | Vazia |
| Stack existente | Nenhuma |
| Git | Não inicializado |
| Publicação | Não realizada (sem autorização) |

---

## 2. Fontes analisadas

### Instagram — @telles_cuidados

Acessível apenas como metadado público:

| Campo | Valor observado | Confiança |
|---|---|---|
| Nome | Lucinda Telles — "rio de janeiro" | Confirmado |
| Usuário | `@telles_cuidados` | Confirmado |
| Bio | "telles cuidados/cuidado humanizado ao idoso", "TEC.enfermagem", "proficionais preparados atendimento com respeito cuidado..." | Parcial (truncada) |
| Seguidores | 266 (na data) | Confirmado |
| Seguindo | 184 (na data) | Confirmado |

**Não acessível:** publicações, reels, destaques, fotos, logo, cores e legendas. O Instagram exige login e restringe acesso automatizado. Serviços, trajetória e identidade visual **não puderam ser confirmados pelo perfil**.

### Imagens

| Arquivo | Uso |
|---|---|
| `Downloads/lucinda.jfif` (768×1376) | Foto real da profissional fornecida pelo cliente. Convertida para JPEG em 480 e 768 px. |
| `Downloads/Gemini_Generated_Image_...jfif` | **Não utilizada**: o nome indica geração por IA. |

O agente não possui entrada de imagem neste ambiente: o enquadramento foi tratado por CSS e precisa de conferência visual humana.

---

## 3. Confirmado com o cliente

- Nome: **Lucinda** (grafia confirmada)
- Formação: **técnica em enfermagem** (usar "Técnica em Enfermagem", não "enfermeira")
- Atuação: **cuidado humanizado ao idoso**, no **Rio de Janeiro**
- Atendimento **na casa do idoso e em outros locais**
- WhatsApp: **(21) 97808-8989**
- Instagram: `@telles_cuidados`
- **Sem depoimentos autorizados** → seção omitida
- **Sem domínio/hospedagem** definidos
- Tempo de atuação: "bastante tempo", sem número → **não citado**

---

## 4. Pendente / não validado

| Item | Status |
|---|---|
| Serviços (6 categorias) | Cliente não soube confirmar. **Principal pendência antes de publicar.** |
| Bairros/regiões | Apenas "Rio de Janeiro" confirmado |
| Tempo de atuação | Sem número; não usado |
| Logo | Proposta criada; aguarda aprovação |
| Enquadramento da foto | Conferir no navegador |
| Textos finais | Revisão com a Lucinda |
| Domínio/hospedagem | A definir |

---

## 5. Decisões

- **One-page estático** em HTML + CSS + JS puro (sem framework, build ou backend).
- Conversão principal: **WhatsApp** com mensagem pré-preenchida.
- Identidade provisória construída sobre a marca: areia/creme, verde-sálvia e terracota; serifada humanista nos títulos.
- **Logo em SVG** (coração acolhido por um traço), validável e escalável.
- Sem formulário, cookies ou analytics → nenhuma coleta de dados pelo site.
- Sem preços, horários, certificações, depoimentos ou números não confirmados.

---

## 6. Entregue na versão 1

- `index.html` com as seções: Hero, Sobre, Serviços, Diferenciais, Como funciona, Dúvidas, Contato e Rodapé.
- `css/estilo.css` — design system responsivo e acessível (comentado em português).
- `js/script.js` — menu mobile com ARIA, sombra do cabeçalho, ano dinâmico (comentado em português).
- `marca/logo.svg`, `logo.png`, `favicon.svg`, `icone-ios.png`.
- `imagens/lucinda-480.jpg`, `lucinda-768.jpg` e `compartilhamento.jpg`.
- `README.md` (uso e publicação) e `documentos/COMO-EDITAR.md` (guia de edição).

---

## 7. Verificações executadas

| Verificação | Resultado |
|---|---|
| HTML (`html-validate` 8) | 0 erros |
| HTTP dos assets | 200 em todos |
| Lighthouse 12 (mobile) | 100 performance / 100 acessibilidade / 100 boas práticas / 100 SEO |
| LCP / CLS / TBT | 1,2 s / 0 / 70 ms |
| Overflow horizontal (320–1024 px) | Nenhum |
| Menu mobile + ARIA | OK |
| Console do navegador | Sem erros |

---

## 8. Riscos

| Risco | Mitigação |
|---|---|
| Serviços não confirmados | Validar com a Lucinda antes de publicar |
| Foto sem conferência visual do recorte | Revisar no navegador; ajustar `object-position` |
| Credencial mal descrita | Usar "Técnica em Enfermagem", nunca "enfermeira" |
| Imagem de IA como retrato real | Não utilizada |
| Fotos de idosos sem autorização | Não publicar sem consentimento |

---

## 9. Próximo passo

1. Revisar os serviços com a Lucinda.
2. Aprovar (ou ajustar) a logo e a direção visual.
3. Conferir o enquadramento da foto e os textos.
4. Definir domínio/hospedagem.
5. Publicar com HTTPS e atualizar `og:image`/canonical para URL absoluta.
