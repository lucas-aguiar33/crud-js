# CRUD de Clientes

Projeto de CRUD (Criar, Ler, Atualizar, Excluir) feito com **HTML, CSS e JavaScript**.

Este projeto serve como exemplo de gerenciamento de clientes usando apenas o front-end, com foco no aprendizado de manipulação do DOM, validação de dados e persistência de dados no navegador com o uso do LocalStorage, eliminando a necessidade de um backend.


## Funcionalidades

-  Listar clientes cadastrados
-  Adicionar novo cliente
-  Editar cliente existente
-  Excluir cliente com confirmação
-  Armazenamento no **LocalStorage**
-  Mensagens de sucesso e erro
-  Modal acessível e responsivo


## Explicação e Lógica do CRUD

### Create
Os dados do formulário são capturados e passam por validações para garantir que estejam no formato esperado. Caso sejam válidos, são armazenados no LocalStorage em um array de objetos.

### Read
Ao carregar a aplicação, os dados persistidos no LocalStorage são capturados e renderizados dinamicamente na tela. Caso não existam clientes cadastrados, é exibida uma mensagem informativa ao usuário.

### Update
Ao selecionar um cliente para edição, seus dados são carregados no formulário. Após a validação dos novos dados, o LocalStorage é sobrescrito com as informações atualizadas.

### Delete
Ao solicitar a exclusão de um cliente, é exibido um modal de confirmação informando que a ação não poderá ser desfeita. Após a confirmação, o cliente é removido e o LocalStorage é atualizado.


## Estrutura do Projeto

crud/
│
├─ index.html
├─ pages/
│ ├─ create.html
│ └─ update.html
├─ assets/
│ ├─ css/style.css
│ └─ js/scripts.js
└─ README.md


## Como usar

1. Clone o repositório:

```bash
git clone <URL-DO-SEU-REPO> 
```

2. Abra index.html no navegador.

3. Utilize a aplicação para cadastrar, editar ou excluir clientes.


## Tecnologias

- HTML5

- CSS3

- JavaScript (ES6)
