# Projeto Integrador — Site de Receitas

## Sobre o projeto

O Site de Receitas foi desenvolvido para pessoas que buscam receitas simples e práticas para preparar em casa.
A página apresenta informações sobre receitas, tempos de preparo, conteúdo multimídia e ferramentas interativas.
O objetivo é oferecer uma experiência organizada, acessível e responsiva, aplicando os conhecimentos adquiridos na disciplina de Desenvolvimento Front-end para Web.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript puro
- SVG e Canvas
- Git e GitHub

## Visualização do projeto

### Versão desktop

![Versão desktop](assets/images/desktop.webp)

### Versão mobile

![Versão mobile](assets/images/mobile.png)

## Estrutura de pastas

- `index.html` — Estrutura e conteúdo da página.
- `css/` — Arquivos de estilização.
- `js/script.js` — Funções, DOM e eventos.
- `js/logica.js` — Lógica e consulta de receitas.
- `assets/images/` — Imagens e capturas de tela.
- `assets/videos/` — Vídeos utilizados no projeto.
- `README.md` — Documentação do projeto.
- `.gitignore` — Configuração dos arquivos ignorados pelo Git.

## Como executar

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto.
3. Abra o arquivo `index.html` no navegador.
4. Também é possível utilizar a extensão Live Server do VS Code.

Não é necessário instalar bibliotecas ou frameworks.

## Funcionalidades

- Visualização de receitas e tempos de preparo.
- Formulário para envio de receitas.
- Vídeo demonstrativo de preparo.
- Gráfico de comparação dos tempos.
- Pesquisa de receitas.
- Sistema de favoritos.
- Filtro de receitas favoritas.
- Adição de novas receitas.
- Consulta de receitas por tempo disponível.
- Resumo atualizado dinamicamente.

## Mapa dos requisitos

| Requisito | Arquivo e localização |
|---|---|
| Repositório e organização | GitHub e estrutura de pastas |
| Commits, branches e Pull Requests | Histórico do GitHub |
| Estrutura HTML5 | index.html — início do documento |
| Títulos, listas e tabelas | index.html — receitas disponíveis |
| Imagem e link externo | index.html — seção de receitas |
| HTML semântico | index.html — header, nav, main, section e footer |
| Formulário e acessibilidade | index.html — formulário de receitas |
| Conteúdo multimídia | index.html — seção de vídeo |
| SVG | index.html — símbolo do cabeçalho |
| Canvas | index.html e js/script.js — gráfico de receitas |
| Estilização e box model | css/style.css |
| Variáveis CSS | css/style.css — :root |
| Classes e seletores | css/style.css — cards, botões e cabeçalho |
| Estados dos links | css/style.css — link, visited, hover e active |
| Estilização de tabelas e listas | css/style.css — table, th, td e ul |
| Flexbox | css/style.css — menu de navegação |
| Grid | css/style.css — grade-receitas |
| Dropdown e navbar sticky | index.html e css/style.css |
| Responsividade | css/style.css — layout e regras responsivas |
| Array de objetos | js/logica.js e js/script.js |
| Planejamento e pseudocódigo | js/logica.js — comentário inicial |
| Estruturas condicionais | js/logica.js — consultarTempo() |
| Estruturas de repetição | js/logica.js — for e while |
| Funções e escopo | js/script.js — calcularTempo() e classificarTempo() |
| Map, filter e reduce | js/script.js — análise das receitas |
| Manipulação do DOM | js/script.js — criarElementoReceita() |
| Delegação de eventos | js/script.js — tratarCliqueReceita() |
| Pesquisa dinâmica | js/script.js — desenhar() |
| Sistema de favoritos | js/script.js — tratarCliqueReceita() e alternarFiltro() |
| Adição de receitas | js/script.js — adicionarReceita() |
| Atualização da interface | js/script.js — desenhar() e replaceChildren() |
| Resumo dinâmico | js/script.js — calcularResumo() e atualizarResumo() |
| Acessibilidade dos botões | index.html e js/script.js — aria-pressed e aria-live |
| Inserção segura de conteúdo | js/script.js — createElement() e textContent() |
| Inicialização dos eventos | js/script.js — iniciarEventosReceitas() |

## Autor

Nome: Níkolas Araújo Aquino

RGM: 04971468-6

Curso: Análise e Desenvolvimento de Sistemas

Instituição: UNIPÊ