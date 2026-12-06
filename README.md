# APIFilmes

API REST para gerenciamento de um catálogo de filmes, desenvolvida com **Java 25** e **Spring Boot 4**.

## Funcionalidades

- CRUD completo de filmes
- Filtros por título, gênero, diretor, intervalo de anos e duração máxima
- Validação de entrada com Jakarta Validation
- Tratamento global de exceções
- Documentação interativa com Swagger/OpenAPI
- Persistência em MySQL com Spring Data JPA

## Stack

| Camada | Tecnologia |
| --- | --- |
| Linguagem | Java 25 |
| Framework | Spring Boot 4.1.3 |
| Persistência | Spring Data JPA + MySQL |
| Documentação | Springdoc OpenAPI / Swagger UI |
| Build | Maven Wrapper |
| Testes | Spring Boot Test |

## Endpoints

| Método | Rota | Descrição |
| --- | --- | --- |
| `POST` | `/api/filmes` | Cadastra um filme |
| `GET` | `/api/filmes` | Lista todos os filmes |
| `GET` | `/api/filmes/titulo?titulo=` | Busca por título |
| `GET` | `/api/filmes/genero?genero=` | Busca por gênero |
| `GET` | `/api/filmes/ano?inicio=&fim=` | Busca por intervalo de anos |
| `GET` | `/api/filmes/diretor?diretor=` | Busca por diretor |
| `GET` | `/api/filmes/duracao?duracao=` | Busca por duração máxima |
| `PUT` | `/api/filmes/{id}` | Atualiza um filme |
| `DELETE` | `/api/filmes/{id}` | Remove um filme |

## Como rodar

### Pré-requisitos

- Java 25
- MySQL 8+

### Banco de dados

```sql
CREATE DATABASE apifilmes;
```

### Variáveis de ambiente

A aplicação lê as credenciais do banco pelas variáveis `DB_URL`, `DB_USER` e `DB_PASSWORD`.

**Linux/macOS:**

```bash
export DB_URL="jdbc:mysql://localhost:3306/apifilmes?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
export DB_USER="root"
export DB_PASSWORD="sua_senha"
```

**Windows PowerShell:**

```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/apifilmes?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
$env:DB_USER="root"
$env:DB_PASSWORD="sua_senha"
```

### Executar

```bash
./mvnw spring-boot:run
```

No Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

- API: `http://localhost:8080/api/filmes`
- Swagger UI: `http://localhost:8080/docs`

## Exemplo de requisição

```json
{
  "titulo": "Interestelar",
  "anoLancamento": 2014,
  "genero": "Ficção científica",
  "diretor": "Christopher Nolan",
  "idioma": "Inglês",
  "duracaoMinutos": 169,
  "classificacaoIndicativa": "12",
  "nota": 9.0
}
```

## Estrutura

```text
src/main/java/com/guinossi/apifilmes/
├── controller/   # endpoints REST
├── dto/          # entrada e saída da API
├── entity/       # modelo JPA
├── exception/    # tratamento global de erros
├── repository/   # acesso ao banco
└── service/      # regras de negócio
```

A coleção de testes manuais está em `bruno-APIFilmes/`.

## Licença

Projeto de estudo. Sinta-se à vontade para usar como referência.
