# Como editar o site — Telles Cuidados

Guia rápido para alterar textos, foto, contatos e cores sem precisar entender
programação.

---

## 1. Antes de começar

- Abra os arquivos em um editor de texto simples (Bloco de Notas, Notepad++,
  VS Code). **Não** use Word, Google Docs ou PowerPoint: eles estragam o código.
- Faça uma **cópia de segurança** da pasta antes de mudanças grandes.
- Para ver o resultado, salve o arquivo e atualize a página no navegador
  (tecla `F5` ou `Ctrl + R`).
- Se algo quebrar, é só desfazer a última alteração (`Ctrl + Z`) e salvar de novo.

> Regra do projeto: não inventar certificações, preços, horários, avaliações,
> tempo de experiência ou endereços. Só entra no site o que a Lucinda confirmar.

---

## 2. Onde fica cada coisa

| O que quero mudar | Arquivo | Onde procurar dentro do arquivo |
|---|---|---|
| Textos, títulos e serviços | `index.html` | comentários em português com o nome da seção |
| Número e mensagem do WhatsApp | `index.html` | `wa.me/5521978088989` (aparece 5 vezes) |
| Instagram | `index.html` | `instagram.com/telles_cuidados` |
| Foto da Lucinda | `imagens/` | `lucinda-480.jpg` e `lucinda-768.jpg` |
| Recorte (enquadramento) da foto | `css/estilo.css` | `.hero__photo img` → `object-position` |
| Cores e fontes | `css/estilo.css` | bloco `:root` (topo do arquivo) |
| Logo e ícones | `marca/` | `logo.svg`, `logo.png`, `favicon.svg`, `icone-ios.png` |
| Imagem de compartilhamento | `imagens/` | `compartilhamento.jpg` |
| Menu do celular e ano do rodapé | `js/script.js` | comentários numerados 1, 2 e 3 |

---

## 3. Trocar um texto

1. Abra `index.html`.
2. Use `Ctrl + F` e procure uma palavra do trecho que quer mudar.
3. Altere **apenas o texto entre as tags** — não apague as tags (`<p>`, `<h2>`,
   `<strong>` etc.) nem os comentários.
4. Salve e atualize o navegador.

Exemplo:

```html
<!-- antes -->
<h2 id="sobre-title">Uma presença atenta e respeitosa no dia a dia.</h2>

<!-- depois -->
<h2 id="sobre-title">Cuidado próximo, com respeito ao seu tempo.</h2>
```

As seções estão identificadas por comentários como:

```
SEÇÃO 1 — HERO
SEÇÃO 2 — SOBRE
SEÇÃO 3 — SERVIÇOS
SEÇÃO 4 — DIFERENCIAIS
SEÇÃO 5 — COMO FUNCIONA
SEÇÃO 6 — PERGUNTAS FREQUENTES
SEÇÃO 7 — CONTATO
RODAPÉ
```

---

## 4. Trocar o WhatsApp

O número aparece no formato internacional **5521978088989** (55 = Brasil,
21 = DDD, 978088989 = número).

1. Abra `index.html`.
2. Use **localizar e substituir** (`Ctrl + H`).
3. Localizar: `5521978088989` → Substituir por: o novo número com 55 na frente.
4. Substitua **todas** as ocorrências.
5. Se o número visível mudar, atualize também o texto `(21) 97808-8989`
   (aparece no Contato e no Rodapé).

A mensagem automática é o trecho depois de `?text=`. Ela está codificada para
links (espaços viram `%20`, acentos viram códigos). Se quiser mudar a frase, o
mais seguro é gerar o link em <https://wa.me> e colar o endereço completo nos
5 links.

---

## 5. Trocar a foto

1. Prepare a nova foto no formato **JPG**, na vertical.
2. Gere duas versões, mantendo estes nomes e medidas aproximadas:
   - `imagens/lucinda-480.jpg` — 480 px de largura (celular)
   - `imagens/lucinda-768.jpg` — 768 px de largura (telas maiores)
3. Substitua os arquivos antigos pelos novos.
4. Atualize o navegador. Se a foto aparecer cortada de forma estranha, ajuste o
   recorte no `css/estilo.css`:

```css
.hero__photo img {
  object-position: 50% 22%; /* horizontal% vertical% — 22% mostra mais o rosto */
}
```

- Aumente o segundo número para mostrar mais a parte de baixo da foto.
- Diminua para mostrar mais a parte de cima.

> Fotos de idosos ou de outras pessoas só podem ser publicadas com autorização
> de imagem.

---

## 6. Trocar as cores

Abra `css/estilo.css` e edite o bloco `:root`, no começo do arquivo:

```css
:root {
  --sand-50: #FAF6EF;   /* fundo geral (creme) */
  --sand-100: #F2EADD;  /* fundo das seções alternadas */
  --sage-900: #1E3129;  /* verde escuro: títulos e faixas */
  --sage-800: #294237;  /* verde dos botões principais */
  --terracotta: #9C4E33;/* cor de destaque (palavra em itálico, detalhes) */
  ...
}
```

Troque apenas os códigos que começam com `#`. Use um seletor de cores
(<https://htmlcolorcodes.com/>) para copiar o código novo.

Atenção: o contraste entre texto e fundo precisa continuar legível. Se mudar o
verde ou o terracota, teste no celular e no computador.

---

## 7. Editar os serviços

Cada serviço é um bloco `<li class="card"> ... </li>` dentro da seção
`SEÇÃO 3 — SERVIÇOS` em `index.html`.

- **Para remover:** apague o bloco inteiro, do `<li class="card">` até o `</li>`.
- **Para adicionar:** copie um bloco existente, cole logo abaixo e mude o
  título (`<h3>`) e a descrição (`<p>`).
- O ícone é o `<use href="#i-...">`; para trocar, use outro nome de ícone
  disponível no topo do arquivo (ex.: `#i-home`, `#i-chat`, `#i-calendar`).

> **Pendência:** os 6 serviços atuais precisam ser confirmados pela Lucinda
> antes de o site ir ao ar.

---

## 8. Editar as perguntas frequentes

Na seção `SEÇÃO 6 — PERGUNTAS FREQUENTES`, cada dúvida é um `<details>`:

```html
<details>
  <summary>Pergunta que aparece fechada</summary>
  <p>Resposta que aparece ao clicar.</p>
</details>
```

Para remover, apague o bloco todo. Para adicionar, copie um e altere os textos.

---

## 9. Salvar e testar

Depois de qualquer alteração:

1. Salve todos os arquivos.
2. Abra `index.html` no navegador (duplo clique) ou use o servidor local:

   ```powershell
   cd "C:\Users\Will_Dev\Desktop\projetos_clientes\teles_cuidado_enfermagem"
   python -m http.server 8000
   ```

   Depois acesse `http://localhost:8000`.

3. Confira:
   - [ ] Os textos aparecem como esperado.
   - [ ] A foto está bem enquadrada no celular e no computador.
   - [ ] Os botões de WhatsApp abrem a conversa com a mensagem certa.
   - [ ] O menu do celular abre e fecha.
   - [ ] Nenhuma imagem aparece quebrada.

---

## 10. Antes de publicar

- [ ] Serviços validados com a Lucinda.
- [ ] Textos revisados.
- [ ] Foto e recorte aprovados.
- [ ] Logo aprovada.
- [ ] Número de WhatsApp testado.
- [ ] Domínio e hospedagem definidos.
- [ ] `og:image` trocado para URL absoluta (endereço completo do site).
- [ ] HTTPS ativo.

> Publicação, compra de domínio e alterações de DNS só com autorização
> explícita da responsável.
