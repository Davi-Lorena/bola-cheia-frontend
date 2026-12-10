# ⚽ Bola Cheia (Front-end)

Aplicação web para **cadastro e gerenciamento de jogadores de futebol**. Cada usuário cria uma conta, faz login e cadastra jogadores com **time, divisão e número de gols**, podendo listar, buscar, editar e excluir. Para facilitar o cadastro, o sistema busca dados reais de jogadores (time, posição e foto) em uma **API externa de futebol** (TheSportsDB).

Projeto final da disciplina de Desenvolvimento Web.

> Este repositório é o **front-end**. O back-end está em [Projeto-Web---Backend](https://github.com/Davi-Lorena/Projeto-Web---Backend).

## Funcionalidades

- Cadastro de usuário e login com validação (campos vazios, e-mail válido, senha e confirmação)
- Rotas privadas: sem login, o usuário é levado para a tela de login
- **Dashboard** com total de jogadores, times e gols, ranking dos 5 artilheiros e gols por divisão
- **CRUD de jogadores**: cadastrar, listar, ver detalhes, editar e excluir (com confirmação)
- Busca e filtros por nome, time e divisão
- **Busca na API externa** no cadastro: digita o nome, escolhe o jogador e o formulário é preenchido com time, posição, foto e divisão
- Se a API externa estiver fora do ar, o sistema avisa e o cadastro continua funcionando manualmente
- Layout responsivo, com barra de abas no celular

## Tecnologias

| Tecnologia | Uso |
| --- | --- |
| [Next.js 16](https://nextjs.org) + React 19 | Framework do front-end |
| TypeScript | Tipagem |
| Tailwind CSS 4 | Estilos (seguindo o guia de estilo do projeto) |
| Zod | Validação dos formulários |
| Sonner | Notificações (toasts) |

## Como rodar

Pré-requisitos: Node.js 20 ou mais e o [back-end](https://github.com/Davi-Lorena/Projeto-Web---Backend) rodando na porta 3001.

```bash
git clone https://github.com/Davi-Lorena/projeto-web-frontend.git
cd projeto-web-frontend
npm install
```

Crie um arquivo `.env.local` na raiz com o endereço do back-end:

```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

Depois:

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Estrutura de pastas

```
src/
├── app/          # páginas (rotas do Next.js) e schemas Zod
├── components/   # componentes reutilizáveis (Header, JogadorForm, BuscaJogadorExterno...)
├── hooks/        # hooks próprios (useUsuarioLogado)
├── services/     # chamadas ao back-end (auth, jogadores, externo)
├── tipos/        # tipos TypeScript
└── utils/        # funções de apoio (estatísticas do dashboard, tradução da API externa)
```

## Screenshots

| Login | Dashboard |
| --- | --- |
| ![Login](docs/screenshots/login.png) | ![Dashboard](docs/screenshots/dashboard.png) |

| Jogadores | Cadastro com busca na API externa |
| --- | --- |
| ![Lista de jogadores](docs/screenshots/jogadores.png) | ![Cadastro](docs/screenshots/cadastro.png) |

## Integrantes

| Nome | GitHub | Responsabilidades |
| --- | --- | --- |
| Davi Lorena | [@Davi-Lorena](https://github.com/Davi-Lorena) | Autenticação (login, cadastro, JWT e rotas privadas) |
| Diego Nadur | [@diegonadurcrv-ux](https://github.com/diegonadurcrv-ux) | CRUD de jogadores (listagem, formulário, detalhe, edição e exclusão) |
| Théo Fellipe | [@TheoFellipe](https://github.com/TheoFellipe) | API externa, estilos globais, Header, Dashboard e busca no formulário |
