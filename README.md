# PrimeFlix

PrimeFlix é uma aplicação web desenvolvida com React e Vite que consome a API do [The Movie Database (TMDB)](https://www.themoviedb.org/) para apresentar filmes que estão em cartaz.

## Funcionalidades

- Consulta dos filmes em cartaz no TMDB;
- Exibição dos dez primeiros filmes retornados pela API;
- Apresentação do título e pôster de cada filme;
- Indicador de carregamento durante a consulta;
- Navegação para uma rota de detalhes de cada filme;
- Página de erro para rotas inexistentes.

> A página com os detalhes completos do filme ainda está em desenvolvimento.

## Tecnologias

- React;
- Vite;
- React Router DOM;
- Axios;
- CSS;
- API do TMDB.

## Pré-requisitos

Antes de começar, instale o [Node.js](https://nodejs.org/) e crie uma conta no [TMDB](https://www.themoviedb.org/) para obter um **API Read Access Token**.

## Configuração

Clone o repositório e instale as dependências:

```bash
git clone URL_DO_REPOSITORIO
cd PrimeFlix
npm install
```

Na raiz do projeto, crie um arquivo chamado `.env.local`:

```env
VITE_TMDB_ACCESS_TOKEN=seu_token_de_leitura_do_TMDB
```

O arquivo `.env.local` não deve ser enviado ao GitHub. Ele já é ignorado pela regra `*.local` do `.gitignore`.

## Executando o projeto

```bash
npm run dev
```

Acesse o endereço exibido pelo Vite no terminal, normalmente `http://localhost:5173`.

## Comandos disponíveis

```bash
npm run dev      # inicia o ambiente de desenvolvimento
npm run build    # gera a versão de produção
npm run preview  # visualiza localmente a versão de produção
npm run lint     # verifica problemas no código
```

## Estrutura principal

```text
src/
├── components/   # componentes reutilizáveis
├── pages/        # páginas da aplicação
├── services/     # configuração da API
├── App.jsx
├── main.jsx
└── routes.jsx
```

## API

A listagem utiliza o endpoint `/movie/now_playing` da API do TMDB, com idioma configurado para português do Brasil. A autenticação é enviada pelo header `Authorization` usando o token definido no `.env.local`.

## Status

Projeto em desenvolvimento.
