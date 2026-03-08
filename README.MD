


# 📦 Sistema de Controle de Estoque

- ![Java](https://img.shields.io/badge/Java-17-blue)
- ![Spring Boot](https://img.shields.io/badge/SpringBoot-API-green)
- ![MySQL](https://img.shields.io/badge/MySQL-Database-orange)
- ![Maven](https://img.shields.io/badge/Maven-Build-red)

---

Este projeto foi desenvolvido no contexto de atividades acadêmicas, com o objetivo de aplicar na prática conceitos de desenvolvimento de **APIs REST** utilizando o framework **Spring Boot**.

O objetivo do projeto é aplicar o desenvolvimento de APIs REST utilizando o framework **Spring Boot**, realizando integração com banco de dados MySQL e um frontend simples desenvolvido em HTML, CSS e JavaScript.

O sistema foi construído com foco na aplicação de conceitos como arquitetura em camadas, persistência de dados com JPA/Hibernate e comunicação entre frontend e backend através de requisições HTTP, utilizando o **Spring Boot** como principal framework de desenvolvimento.

---

# 🚀 Tecnologias Utilizadas

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Maven
- MySQL
- Hibernate

### Frontend
- HTML
- CSS
- JavaScript
- Fetch API

### Ferramentas
- VS Code
- Postman
- MySQL Workbench
- GitHub

---

# 🏗 Estrutura do Projeto

O projeto segue uma arquitetura em camadas comum em aplicações backend:


Controller → Service → Repository → Database


- **Controller**: expõe os endpoints da API  
- **Service**: contém a lógica de negócio  
- **Repository**: responsável pela comunicação com o banco de dados  

---

# 📦 Funcionalidades

O sistema permite:

- Cadastro de categorias
- Cadastro de produtos
- Listagem de produtos
- Atualização de produtos
- Exclusão de produtos

O frontend também apresenta um pequeno **dashboard com estatísticas do estoque**.

---

# 🔗 Endpoints da API

### Produtos

- POST /produtos  → Criar produto
- GET /produtos → Listar produtos
- GET /produtos/{id} → Buscar produto
- PUT /produtos/{id} → Atualizar produto
- DELETE /produtos/{id} → Excluir produto

### Categorias

- POST /categorias  → Criar categoria
- GET /categorias → Listar categorias

---

## ▶️ Como rodar o projeto localmente

### 🔹 Clonar o repositório:

- git clone https://github.com/matheuspessoa14/estoque-api.git

### 🔹 Criar banco de dados no MySQL:

- CREATE DATABASE estoque_db;

### 🔹 Configurar application.properties:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/estoque_db
spring.datasource.username=root
spring.datasource.password=sua_senha

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

### 🔹 Executar a aplicação:

- mvnw spring-boot:run


- A API será iniciada em: http://localhost:8080

### 🔹 Abrir o frontend:

- Abrir o arquivo: frontend/index.html

---

# 👨‍💻 Autor

**Matheus Pessoa Telles**

- Estudante de Análise e Desenvolvimento de Sistemas – 4º Período  
- Curso Programador Back-End | SENAI

🔗 GitHub: https://github.com/matheuspessoa14  
🔗 LinkedIn: www.linkedin.com/in/matheuspessoa1816