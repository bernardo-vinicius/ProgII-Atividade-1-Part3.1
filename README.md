# Trabalho-prog2-api

-API simples de gerenciamento de lista de tarefas, desenvolvida com Bun e TypeScript, utilizando persistência em arquivo JSON.

-Para testes das rotas da API, foi utilizado a extensão do Visual Studio Code "Thunder Client"

## Instalação de Dependências

-No terminal: bun install

## Como executar o servidor

-No terminal: bun server.ts

O servidor será iniciado em: http://localhost:3000

## Endpoints da API

### Listar todos os itens (GET)

http://localhost:3000/items

#### Resposta (JSON)

```json
[
  {
    "description": "Estudar POO",
    "done": false
  }
]
```

### Criar um novo item (POST)

http://localhost:3000/items

#### Body da requisição

```json
{
  "description": "Novo item"
}
```

#### Resposta

```json
{
  "message": "Item added successfully",
  "item": {
    "description": "Novo item",
    "done": false
  }
}
```

#### Validações

- `description` é obrigatório e deve ser uma string não vazia

### Atualizar um item (PUT)

http://localhost:3000/items?index=i

i -> index do item que será modificado

#### Body da requisição

```json
{
  "description": "Item atualizado"
}
```

#### Resposta

```json
{
  "message": "Item updated successfully",
  "item": {
    "description": "Item atualizado",
    "done": false
  }
}
```

#### Validações

- `i` deve ser um número válido
- `description` é obrigatório e deve ser uma string não vazia

### Remover um item (DELETE)

http://localhost:3000/items?index=i

i -> index do item que será deletado

#### Resposta

```json
{
  "message": "Item removed successfully"
}
```

#### Validações

- `i` deve ser um número válido

## Tratamento de erros

A API segue o padrão:

- **400 Bad Request** → erro de validação
- **404 Not Found** → rota inexistente
- **500 Internal Server Error** → erro interno do servidor
