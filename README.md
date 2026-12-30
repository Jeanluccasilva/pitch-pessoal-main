# Meu site pessoal

Esse é o repositório do meu site pessoal. Fiz ele para me apresentar, contar um pouco sobre mim e mostrar os projetos que venho fazendo.

Site publicado: https://jeanluccasilva.github.io/pitch-pessoal-main/

## O que tem no site

- **Início:** apresentação rápida, com meu nome, foto e links para o GitHub, LinkedIn e e-mail.
- **Sobre mim:** um pouco da minha trajetória, formação, experiências e habilidades. Minha idade é calculada automaticamente pelo JavaScript.
- **Projetos:** os projetos que já fiz, com o que usei em cada um.

Também tem um botão para alternar entre o modo claro e o escuro. A escolha fica salva no navegador, então o site abre do mesmo jeito na próxima visita.

## Como foi feito

Fiz o site com HTML, CSS e JavaScript puro, sem framework. O JavaScript fica nas próprias páginas e cuida da troca de tema e do cálculo da idade.

## Estrutura

```text
.
├── index.html
├── sobremim.html
├── projetos.html
├── css/
│   ├── style.css
│   ├── sobremim.css
│   └── projetos.css
├── imagens/
└── arquivos/
```

Cada página tem seu próprio arquivo de estilo dentro da pasta `css/`. As imagens ficam em `imagens/` e os arquivos do site em `arquivos/`.

## Tecnologias e recursos externos

- HTML, CSS e JavaScript
- [Font Awesome 6.5.2 via cdnjs](https://cdnjs.com/libraries/font-awesome), para os ícones
- [Inter, do Google Fonts](https://fonts.google.com/specimen/Inter), como fonte do site
- Imagens locais e alguns ícones em SVG inline

## Como abrir

É só acessar o site publicado no link acima. Se quiser rodar local, baixe o repositório e abra o `index.html` no navegador. Não precisa instalar nada, só de internet para carregar a fonte e os ícones externos.
