# Instituto-Horizonte-Tecnol-gico
O Instituto Horizonte Tecnológico (IHT) é um portal institucional fictício de uma escola técnica de TI, desenvolvido com HTML5, CSS3 e JavaScript puro para o trabalho final da disciplina Introdução a Aplicações Web (IAW) — IFPI.


> As fotografias de banner, cursos e infraestrutura são carregadas via URL do **Unsplash** (gratuitas e de alta qualidade). Para uso 100% offline, basta baixá-las e salvá-las na pasta `imagens/`, trocando os `src` nos HTMLs.

---

## Recursos Técnicos Implementados

### HTML5
- Estrutura semântica com `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<figcaption>`, `<footer>`.
- Entidades HTML (`&copy;`, `&reg;`, `&mdash;`, `&amp;`, `&uarr;`, `&rarr;`).
- Atributos de acessibilidade: `aria-label`, `aria-expanded`, `aria-controls`, `alt` descritivo em todas as imagens.
- Listas aninhadas, ordenadas invertidas (`reversed` + `start`) e com marcador personalizado (`list-style-image`).
- Tabelas com `rowspan`, `colspan`, `thead`, `tbody` e atributos `data-label` para responsividade.

### CSS3
- **Duas folhas de estilo completas:** `estilos.css` (tema principal) e `estilos-alternativos.css` (tema alternativo dark).
- **Design limpo:** sem `border-radius` em elementos estruturais (apenas o botão flutuante "voltar ao topo" é circular, por decisão de design).
- **Sem barrinhas coloridas** em títulos, cards, listas ou selos — visual editorial.
- **Tipografia hierárquica** com Google Fonts (`Plus Jakarta Sans` + `Inter`).
- **Paleta institucional:** azul profundo, azul, ciano, dourado e cinzas neutros.
- **Pseudoclasses de links:** `:link`, `:visited`, `:hover`, `:focus`, `:active`.
- **Tabelas responsivas em 3 níveis:**
  - Desktop: tabela normal.
  - **Tablet (601px – 900px):** tabela normal com scroll horizontal limpo (sem sombra, sem linha azul).
  - **Celular (≤ 600px):** todas as tabelas viram **cards empilhados** usando `data-label` + `::before`.
- **Logo responsivo:** 50px (desktop) → 40px (tablet) → 34px (celular).
- **Selo MEC responsivo e centralizado:** 300px (desktop) → 180px (tablet) → 120px (celular).
- **Menu hambúrguer** com drawer lateral, overlay e animação do ícone (☰ → ✕).
- **Botão flutuante "Voltar ao topo"** redondo, fixo no canto inferior direito, com seta ↑ e efeitos de hover/focus/active.
- **Grid CSS** na galeria de infraestrutura.
- **Media queries** em 3 breakpoints (900px, 600px, 420px).
- **Scroll suave** (`scroll-behavior: smooth`).
- **Scrollbar customizada** no wrapper de tabelas.

### JavaScript (`script.js`)
- **Menu hambúrguer acessível** com:
  - Abertura/fechamento por clique no botão.
  - Fechamento por clique no overlay, clique fora ou tecla `Esc`.
  - Fechamento automático ao clicar em qualquer link (no mobile).
  - Fechamento automático ao redimensionar para desktop.
  - Atualização dinâmica de `aria-expanded` e `aria-label`.
  - Travamento do scroll do `body` quando o menu está aberto.
  - Suporte a teclado (`Enter` e `Espaço` no botão).
- Código em **IIFE** (evita poluição do escopo global) e com verificação de `document.readyState`.
- Overlay criado dinamicamente via JS (não precisa existir no HTML).

---

## Responsividade

| Elemento | Desktop | Tablet (≤ 900px) | Celular (≤ 600px) |
|---|---|---|---|
| **Menu** | Horizontal | Hambúrguer (drawer lateral) | Hambúrguer (drawer lateral) |
| **Logo** | 50px de altura | 40px | 34px |
| **Selo MEC** | 300px centralizado | 180px centralizado | 120px centralizado |
| **Tabela comparativa** | Normal | Scroll horizontal limpo | Cards empilhados |
| **Ementário** | Normal | Scroll horizontal limpo | Cards empilhados |
| **Grade horária** | Normal | Scroll horizontal limpo | Cards empilhados |
| **Calendário** | Normal | Scroll horizontal limpo | Cards empilhados |
| **Galeria** | Grid auto-fit | Grid auto-fit | 1 coluna |
| **Botão topo** | 52×52px | 52×52px | 44×44px |

---

## Registro de Utilização de Inteligência Artificial

- **Ferramenta utilizada:** Gemini (Google AI) e ChatGPT (OpenAI) para apoio na estruturação semântica do HTML5, elaboração das folhas de estilo CSS3, implementação do menu hambúrguer acessível em JavaScript puro, redação de textos institucionais e organização do projeto.

### Situações em que a IA auxiliou no desenvolvimento
1. **Planejamento e estruturação das 5 páginas HTML:** organização das seções, links de navegação horizontal, vertical e combinada entre páginas.
2. **Estilização CSS e tema alternativo:** criação de duas identidades visuais distintas (`estilos.css` e `estilos-alternativos.css`).
3. **Menu hambúrguer acessível em JavaScript:** implementação do drawer lateral com overlay, fechamento por `Esc`, clique fora, clique em link, redimensionamento e suporte a teclado.
4. **Tabelas responsivas em 3 níveis:** estratégia de cards no celular com `data-label` + `::before` e scroll horizontal limpo no tablet.
5. **Refinamento visual:** remoção de barrinhas coloridas decorativas, ajuste de tipografia, logo em 50px, selo MEC adaptativo e botão flutuante "voltar ao topo".
6. **Geração de recursos visuais locais:** produção das imagens do projeto em três formatos (`.png`, `.jpg`, `.svg`), incluindo logotipo vetorial, favicon, ilustrações dos cursos e banners.

### Situações em que o aluno revisou ou adaptou sugestões da IA
- **Ajuste nas propriedades de layout e links:** revisão do CSS para garantir que os caminhos relativos das imagens e âncoras cruzadas estivessem corretos antes da publicação.
- **Refinamento do menu hambúrguer:** testes em diferentes navegadores para garantir que o drawer abrisse corretamente, com fallback via `visibility` e `pointer-events` para evitar que o menu aparecesse fechado.
- **Ajuste fino do selo MEC:** definição dos tamanhos ideais (300px / 180px / 120px) para manter legibilidade sem quebrar o layout em telas pequenas.
- **Botão "voltar ao topo":** decisão de manter sempre visível (sem JS de scroll) para simplificar, com opção documentada de ativar o aparecimento sob demanda.
- **Validação da responsividade:** testes manuais nas ferramentas de desenvolvedor do Chrome (device toolbar) simulando iPhone, iPad e desktop.

---

## Acessibilidade

- Todos os links têm `:focus` visível (outline tracejado amarelo).
- Imagens com `alt` descritivo.
- Menu hambúrguer com `aria-expanded`, `aria-controls` e `aria-label` atualizados dinamicamente.
- Botão "voltar ao topo" com `aria-label`.
- Contraste de cores verificado (texto escuro sobre fundo claro, texto claro sobre fundo escuro).
- Navegação por teclado suportada (Tab, Enter, Espaço, Esc).
- Estrutura semântica que permite leitores de tela entenderem a hierarquia.

---

## Referências dos Textos e Imagens

- **Conteúdos institucionais e ementas:** elaborados originalmente para o projeto fictício *Instituto Horizonte Tecnológico (IHT)*, com base na estrutura dos cursos técnicos do Catálogo Nacional de Cursos Técnicos.
- **Referências técnicas:** MDN Web Docs (HTML5, CSS3 e JavaScript) e Portal do Instituto Federal do Piauí (IFPI).
- **Fotografias reais:** [Unsplash](https://unsplash.com/) — licença gratuita para uso educacional e comercial.
- **Imagens e ícones locais:** produzidos na pasta `imagens/` nos formatos PNG, JPG e SVG exclusivamente para este projeto acadêmico.
- **Fontes tipográficas:** [Google Fonts](https://fonts.google.com/) — `Plus Jakarta Sans` e `Inter`.

---

## Como Executar o Projeto

1. Clone o repositório ou baixe os arquivos.
2. Mantenha a estrutura de pastas (`imagens/` na raiz, junto dos HTMLs).
3. Abra o `index.html` em qualquer navegador moderno (Chrome, Firefox, Edge, Safari).
4. Não é necessário servidor local — o site funciona abrindo o HTML diretamente.
5. Para testar a responsividade: `F12` → **Toggle device toolbar** (Ctrl+Shift+M) e escolha um dispositivo.

---

## Publicação no GitHub Pages

1. Faça o push do projeto para um repositório público no GitHub.
2. Vá em **Settings → Pages**.
3. Em **Source**, selecione a branch `main` (ou `master`) e a pasta `/ (root)`.
4. Aguarde alguns minutos e acesse: `https://afanaziodev.github.io/Instituto-Horizonte-Tecnol-gico/cursos.html`.

---

## Licença

Projeto acadêmico desenvolvido para a disciplina **Introdução a Aplicações Web (IAW)** do **IFPI** — sem fins comerciais. As fotografias do Unsplash seguem a [Unsplash License](https://unsplash.com/license).

---

**Desenvolvido por AfanazioDev · 2026**
