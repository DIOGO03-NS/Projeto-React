# Movie Finder

Este é um aplicativo da web simples, construído com React, que permite aos usuários pesquisar filmes, visualizar detalhes e gerir uma lista de favoritos. O projeto utiliza a API do The Movie Database (TMDB) para obter os dados dos filmes.

## Funcionalidades

* **Pesquisa de Filmes**: Pesquise filmes por título.
* **Visualização de Detalhes**: Veja informações detalhadas sobre um filme, incluindo sinopse, poster e data de lançamento.
* **Gestão de Favoritos**: Adicione e remova filmes da sua lista de favoritos.
* **Persistência de Dados**: Os filmes favoritos são guardados no armazenamento local (localStorage) do navegador, para que não se percam ao recarregar a página.
* **Paginação**: Navegue facilmente pelos resultados da pesquisa com controlos de paginação.

## Tecnologias Utilizadas

* [React](https://reactjs.org/)
* [React Router](https://reactrouter.com/)
* [Axios](https://axios-http.com/)
* [The Movie Database (TMDB) API](https://www.themoviedb.org/documentation/api)

## Começar

Siga estas instruções para obter uma cópia do projeto em funcionamento na sua máquina local para fins de desenvolvimento e teste.

### Pré-requisitos

* Node.js (versão 14 ou superior)
* npm (normalmente vem com o Node.js)

### Instalação

1.  **Clone o repositório:**
    ```sh
    git clone [https://github.com/seu-usuario/seu-repositorio.git](https://github.com/seu-usuario/seu-repositorio.git)
    cd seu-repositorio
    ```

2.  **Instale as dependências:**
    ```sh
    npm install
    ```

3.  **Configure a sua chave de API:**
    * Crie uma conta no [The Movie Database (TMDB)](https://www.themoviedb.org/signup) e obtenha uma chave de API.
    * Crie um ficheiro chamado `.env` na raiz do projeto.
    * Adicione a sua chave de API ao ficheiro `.env` da seguinte forma:
        ```
        REACT_APP_TMDB_API_KEY=sua_chave_de_api_aqui
        ```

4.  **Inicie a aplicação:**
    ```sh
    npm start
    ```
    Isto irá executar a aplicação em modo de desenvolvimento. Abra [http://localhost:3000](http://localhost:3000) para a ver no seu navegador.

## Scripts Disponíveis

No diretório do projeto, pode executar:

* `npm start`: Executa a aplicação em modo de desenvolvimento.
* `npm test`: Inicia o executor de testes no modo interativo.
* `npm run build`: Constrói a aplicação para produção na pasta `build`.
* `npm run eject`: Remove a dependência de compilação única do seu projeto. **Nota: esta é uma operação de sentido único. Uma vez que ejeta, não pode voltar atrás!**

## Estrutura do Projeto
/
|-- public/
|   |-- index.html
|   |-- ... (outros ficheiros públicos)
|-- src/
|   |-- components/
|   |   |-- MovieCard.js
|   |   |-- Pagination.js
|   |-- hooks/
|   |   |-- useFavorites.js
|   |-- pages/
|   |   |-- DetailPage.js
|   |   |-- FavoritesPage.js
|   |   |-- SearchPage.js
|   |-- services/
|   |   |-- api.js
|   |-- App.css
|   |-- App.js
|   |-- index.js
|-- .env
|-- package.json
|-- README.md


* **`public/`**: Contém o ficheiro HTML principal e outros recursos estáticos.
* **`src/`**: Contém o código fonte da aplicação React.
    * **`components/`**: Componentes reutilizáveis da interface do utilizador.
    * **`hooks/`**: Hooks personalizados do React para lógica partilhada.
    * **`pages/`**: Componentes que representam as diferentes páginas da aplicação.
    * **`services/`**: Módulos para interagir com APIs externas.
* **`.env`**: Ficheiro de configuração para variáveis de ambiente (como a chave de API).
