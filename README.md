# 🍽️ Sistema de Gestão de Restaurante# 🍽️ Sistema de Gestão de Restaurante# 🍽️ Sistema de Gestão de Restaurante# Trabalho Final - Restaurante (Spring Boot + RabbitMQ + Angular)



Sistema completo de gerenciamento de pedidos para restaurantes com arquitetura de microsserviços, desenvolvido com Spring Boot, RabbitMQ e Angular.



## 👥 IntegrantesSistema completo de gerenciamento de pedidos para restaurantes com arquitetura de microsserviços, desenvolvido com Spring Boot, RabbitMQ e Angular.



- Lucas Miguel Vieira



## 📋 Índice## 👥 IntegrantesSistema completo de gerenciamento de pedidos para restaurantes com arquitetura de microsserviços, desenvolvido com Spring Boot, RabbitMQ e Angular.Projeto fullstack que implementa um sistema de pedidos com dois microserviços back-end (order-service e kitchen-service), mensageria via RabbitMQ, banco MySQL e frontend em Angular.



- [Descrição](#-descrição)

- [Arquitetura](#️-arquitetura)

- [Tecnologias](#-tecnologias)

- [Funcionalidades](#-funcionalidades)

- [Como Executar](#-como-executar)

- [Estrutura do Projeto](#-estrutura-do-projeto)

- [APIs](#-apis)## 📋 Índice## 📋 Índice## Estrutura

- [Fluxo de Mensageria](#-fluxo-de-mensageria)

- [Troubleshooting](#-troubleshooting)



## 📝 Descrição- [Descrição](#-descrição)- `order-service/` - Spring Boot (porta 8080)



Sistema fullstack que permite gerenciar pedidos de restaurante através de uma interface web moderna. O sistema é dividido em dois microsserviços back-end que se comunicam via mensageria assíncrona (RabbitMQ), com frontend em Angular responsivo.- [Arquitetura](#️-arquitetura)



**Principais Funcionalidades:**- [Tecnologias](#-tecnologias)- [Descrição](#-descrição)- `kitchen-service/` - Spring Boot (porta 8081)

- Cardápio digital com gerenciamento de produtos

- Sistema de autenticação e registro de usuários- [Funcionalidades](#-funcionalidades)

- Criação e acompanhamento de pedidos em tempo real

- Dashboard de cozinha com atualização automática- [Como Executar](#-como-executar)- [Arquitetura](#️-arquitetura)- `frontend/restaurante/` - Angular app (servido via nginx em container)

- Sistema de notificações visuais

- [Estrutura do Projeto](#-estrutura-do-projeto)

## 🏗️ Arquitetura

- [APIs](#-apis)- [Tecnologias](#-tecnologias)- `docker-compose.yml` - orquestração para rodar tudo via Docker Compose

```

┌─────────────────┐- [Fluxo de Mensageria](#-fluxo-de-mensageria)

│  Frontend       │

│  Angular        │◄────┐- [Troubleshooting](#-troubleshooting)- [Funcionalidades](#-funcionalidades)

│  (Port 4200)    │     │

└────────┬────────┘     │

         │              │

    HTTP │              │ Real-time## 📝 Descrição- [Estrutura do Projeto](#-estrutura-do-projeto)## O que foi ajustado

         │              │ Updates

         ▼              │

┌─────────────────┐     │

│  Order Service  │     │Sistema fullstack que permite gerenciar pedidos de restaurante através de uma interface web moderna. O sistema é dividido em dois microsserviços back-end que se comunicam via mensageria assíncrona (RabbitMQ), com frontend em Angular responsivo.- [APIs](#-apis)- `KitchenService` passa a armazenar somente uma lista de `productId` em `itemsJson` (reduz tamanho e padroniza referência aos produtos).

│  Spring Boot    │     │

│  (Port 8080)    │     │

└────────┬────────┘     │

         │              │**Principais Funcionalidades:**- [Fluxo de Mensageria](#-fluxo-de-mensageria)- Ícones do frontend migrados para Font Awesome (CDN já incluído no `index.html`).

         │ Publish      │

         ▼              │- Cardápio digital com gerenciamento de produtos

┌─────────────────┐     │

│    RabbitMQ     │     │- Sistema de autenticação e registro de usuários- Adicionado `Dockerfile` para o frontend (build + nginx) e um `docker-compose.yml` para levantar MySQL, RabbitMQ, e os 2 serviços.

│   (Port 5672)   │     │

│   Management    │     │- Criação e acompanhamento de pedidos em tempo real

│   (Port 15672)  │     │

└────────┬────────┘     │- Dashboard de cozinha com atualização automática

         │              │

         │ Subscribe    │- Sistema de notificações visuais**Principais Funcionalidades:**Pré-requisitos: Docker e Docker Compose instalados.

         ▼              │

┌─────────────────┐     │

│ Kitchen Service │─────┘

│  Spring Boot    │## 🏗️ Arquitetura- Cardápio digital com gerenciamento de produtos

│  (Port 8081)    │

└────────┬────────┘

         │

         ▼```- Sistema de autenticação e registro de usuários1. Na raiz do projeto, construa e suba todos os serviços:

┌─────────────────┐

│     MySQL       │┌─────────────────┐

│  (Port 3307)    │

└─────────────────┘│  Frontend       │- Criação e acompanhamento de pedidos em tempo real

```

│  Angular        │◄────┐

## 🚀 Tecnologias

│  (Port 4200)    │     │docker compose up --build

### Backend

- **Java 17**└────────┬────────┘     │

- **Spring Boot 3.x**

  - Spring Data JPA         │              │## 🏗️ Arquitetura```

  - Spring AMQP (RabbitMQ)

  - Spring Security    HTTP │              │ Real-time

  - Spring Validation

- **MySQL 8.0**         │              │ Updates

- **RabbitMQ 3.13**

- **Lombok**         ▼              │

- **Maven**

┌─────────────────┐     │```2. Serviços expostos:

### Frontend

- **Angular 18+** (Standalone Components)│  Order Service  │     │

- **TypeScript**

- **RxJS** (Programação reativa)│  Spring Boot    │     │┌─────────────────┐- Frontend: http://localhost:4200

- **TailwindCSS** (Estilização)

- **HttpClient** (Requisições HTTP)│  (Port 8080)    │     │



### DevOps└────────┬────────┘     ││  Frontend       │- Order service: http://localhost:8080

- **Docker & Docker Compose**

         │              │

## ✨ Funcionalidades

         │ Publish      ││  Angular        │◄────┐- Kitchen service: http://localhost:8081

### Para Clientes

- ✅ Registro e login de usuários         ▼              │

- ✅ Visualização do cardápio com produtos disponíveis

- ✅ Criação de pedidos com múltiplos itens┌─────────────────┐     ││  (Port 4200)    │     │- RabbitMQ Management: http://localhost:15672 (guest/guest)

- ✅ Adição de observações por item e pedido geral

- ✅ Cálculo automático do valor total│    RabbitMQ     │     │

- ✅ Interface responsiva e moderna

│   (Port 5672)   │     │└────────┬────────┘     │- MySQL (no host): 3307 -> container 3306

### Para Cozinha

- ✅ Dashboard em tempo real com pedidos pendentes e em preparo│   Management    │     │

- ✅ Atualização automática quando novos pedidos chegam

- ✅ Visualização detalhada dos itens de cada pedido│   (Port 15672)  │     │         │              │

- ✅ Botões de ação rápida (Iniciar/Marcar como Pronto)

- ✅ Cards coloridos por status (Amarelo: Aguardando, Azul: Em Preparo)└────────┬────────┘     │

- ✅ Contadores de pedidos por status

- ✅ Modal com detalhes completos do pedido         │              │    HTTP │              │ Real-time## Como rodar localmente (sem docker)



### Sistema         │ Subscribe    │

- ✅ Autenticação JWT

- ✅ Comunicação assíncrona entre microsserviços via RabbitMQ         ▼              │         │              │ Updates- Frontend: entre em `frontend/restaurante`, rode `npm install` e `npm start` (usa Angular dev server). Use `cmd` no Windows se houver política de execução do PowerShell.

- ✅ Persistência em banco de dados relacional

- ✅ Sistema de notificações visuais (toasts)┌─────────────────┐     │

- ✅ Tratamento de erros e validações

│ Kitchen Service │─────┘         ▼              │- Backends: usar `./mvnw spring-boot:run` nas pastas `order-service` e `kitchen-service` (ou empacotar com `mvn package` e executar os jars). Configure RabbitMQ e MySQL localmente ou adapte `application.properties`.

## 🐳 Como Executar

│  Spring Boot    │

### Pré-requisitos

- Docker e Docker Compose instalados│  (Port 8081)    │┌─────────────────┐     │

- Node.js 18+ e npm (para rodar frontend localmente)

- Portas disponíveis: 3307, 4200, 5672, 8080, 8081, 15672└────────┬────────┘



### Execução Recomendada         ││  Order Service  │     │## Mensageria (fluxo)



#### 1. Backend (Docker Compose)         ▼



Na raiz do projeto, suba todos os serviços backend:┌─────────────────┐│  Spring Boot    │     │- Ao criar um pedido, o `order-service` envia o evento `PedidoCriadoEvent` para o exchange. O `kitchen-service` consome esse evento e persiste um registro na tabela `kitchen_orders`. Quando a cozinha marca o pedido como `PRONTO`, o `kitchen-service` publica `PedidoFinalizadoEvent`.



```bash│     MySQL       │

cd TrabalhoFinal

docker-compose up --build│  (Port 3307)    ││  (Port 8080)    │     │

```

└─────────────────┘

Isso irá iniciar:

- MySQL (porta 3307)```└────────┬────────┘     │## Script para remover comentários (opcional)

- RabbitMQ (portas 5672 e 15672)

- Order Service (porta 8080)

- Kitchen Service (porta 8081)

## 🚀 Tecnologias         │              │- O script `scripts/remove_comments.py` percorre os diretórios `order-service/src` e `kitchen-service/src` e remove comentários `//` e `/* */`.

#### 2. Frontend (Angular Dev Server)



Em outro terminal, navegue até a pasta do frontend e inicie o servidor de desenvolvimento:

### Backend         │ Publish      │- Executar com Python 3:

```bash

cd frontend/restaurante- **Java 17**

npm install

ng serve- **Spring Boot 3.x**         ▼              │

```

  - Spring Data JPA

Ou se `ng` não estiver disponível globalmente:

  - Spring AMQP (RabbitMQ)┌─────────────────┐     │```powershell

```bash

npm start  - Spring Security

```

  - Spring Validation│    RabbitMQ    

**No Windows, se houver problemas com ExecutionPolicy no PowerShell, use `cmd`.**

- **MySQL 8.0**

#### 3. Acesse as aplicações

- **RabbitMQ 3.13**│   (Port 5672)   │     │```

- **Frontend:** http://localhost:4200

- **Order Service:** http://localhost:8080- **Lombok**

- **Kitchen Service:** http://localhost:8081

- **RabbitMQ Management:** http://localhost:15672 (guest/guest)- **Maven**│   Management    │     │



#### 4. Para parar os serviços



Backend:### Frontend│   (Port 15672)  │     │OBS: Faça commit/backup antes de rodar o script pois ele altera arquivos fonte.

```bash

docker-compose down- **Angular 18+** (Standalone Components)

```

- **TypeScript**└────────┬────────┘     │

Frontend:

```- **RxJS** (Programação reativa)

Ctrl + C no terminal do ng serve

```- **TailwindCSS** (Estilização) 



## 📁 Estrutura do Projeto



```### Para Clientes│ Kitchen Service │─────┘

TrabalhoFinal/

├── order-service/              # Microsserviço de pedidos- ✅ Registro e login de usuários│  Spring Boot    │

│   ├── src/

│   │   └── main/- ✅ Visualização do cardápio com produtos disponíveis│  (Port 8081)    │

│   │       ├── java/com/restaurant/easy/

│   │       │   ├── config/           # Configurações (RabbitMQ, CORS, Security)- ✅ Criação de pedidos com múltiplos itens└────────┬────────┘

│   │       │   ├── controller/       # Controllers REST

│   │       │   ├── dto/              # Data Transfer Objects- ✅ Adição de observações por item e pedido geral         │

│   │       │   ├── model/            # Entidades JPA

│   │       │   ├── repository/       # Repositórios- ✅ Cálculo automático do valor total         ▼

│   │       │   └── service/          # Lógica de negócio

│   │       └── resources/- ✅ Interface responsiva e moderna┌─────────────────┐

│   │           └── application.properties

│   ├── Dockerfile│     MySQL       │

│   └── pom.xml

│### Para Cozinha│   (Port 3306)   │

├── kitchen-service/            # Microsserviço da cozinha

│   ├── src/- ✅ Dashboard em tempo real com pedidos pendentes e em preparo└─────────────────┘

│   │   └── main/

│   │       ├── java/com/restaurant/kitchen/- ✅ Atualização automática quando novos pedidos chegam```

│   │       │   ├── config/           # Configurações RabbitMQ

│   │       │   ├── consumer/         # Consumers de mensagens- ✅ Visualização detalhada dos itens de cada pedido

│   │       │   ├── controller/       # Controllers REST

│   │       │   ├── dto/              # DTOs e Events- ✅ Botões de ação rápida (Iniciar/Marcar como Pronto)## 🚀 Tecnologias

│   │       │   ├── model/            # Entidades JPA

│   │       │   ├── repository/       # Repositórios- ✅ Cards coloridos por status (Amarelo: Aguardando, Azul: Em Preparo)

│   │       │   └── service/          # Lógica de negócio

│   │       └── resources/- ✅ Contadores de pedidos por status### Backend

│   │           └── application.properties

│   ├── Dockerfile- ✅ Modal com detalhes completos do pedido- **Java 17**

│   └── pom.xml

│- **Spring Boot 3.x**

├── frontend/restaurante/       # Aplicação Angular

│   ├── src/### Sistema  - Spring Data JPA

│   │   └── app/

│   │       ├── components/           # Componentes standalone- ✅ Autenticação JWT  - Spring AMQP (RabbitMQ)

│   │       │   ├── login.component.ts

│   │       │   ├── order-create.component.ts- ✅ Comunicação assíncrona entre microsserviços via RabbitMQ  - Spring Security

│   │       │   └── kitchen-dashboard.component.ts

│   │       ├── services/             # Serviços Angular- ✅ Persistência em banco de dados relacional  - Spring Validation

│   │       │   ├── auth.service.ts

│   │       │   ├── order.service.ts- ✅ Sistema de notificações visuais (toasts)- **MySQL 8.0**

│   │       │   ├── kitchen.service.ts

│   │       │   └── notification.service.ts- ✅ Tratamento de erros e validações- **RabbitMQ 3.13**

│   │       └── guards/               # Route guards

│   │           └── auth.guard.ts- **Lombok**

│   ├── package.json

│   └── angular.json## 🐳 Como Executar- **Maven**

│

└── docker-compose.yml          # Orquestração dos serviços backend

```

### Pré-requisitos### Frontend

## 🔌 APIs

- Docker e Docker Compose instalados- **Angular 18+** (Standalone Components)

### Order Service (Port 8080)

- Portas disponíveis: 3307, 4200, 5672, 8080, 8081, 15672- **TypeScript**

#### Autenticação

```http- **RxJS** (Programação reativa)

POST /api/auth/register

POST /api/auth/login### Opção 1: Docker Compose (Recomendado)- **TailwindCSS** (Estilização)

GET  /api/

```- **HttpClient** (Requisições HTTP)



#### Produtos (Cardápio)1. **Clone o repositório e navegue até a pasta:**

```http

GET    /api/products              # Listar todos os produtos```bash### DevOps

GET    /api/products/{id}         # Buscar produto por ID

POST   /api/products              # Criar novo produto (Admin)cd TrabalhoFinal- **Docker & Docker Compose**

PUT    /api/products/{id}         # Atualizar produto (Admin)

DELETE /api/products/{id}         # Deletar produto (Admin)```- **Nginx** (Servir frontend em produção)

```



#### Pedidos

```http2. **Inicie todos os serviços:**## ✨ Funcionalidades

GET    /api/orders                # Listar todos os pedidos

GET    /api/orders/{id}           # Buscar pedido por ID```bash

POST   /api/orders                # Criar novo pedido

PUT    /api/orders/{id}/status    # Atualizar status do pedidodocker-compose up --build### Para Clientes

DELETE /api/orders/{id}           # Deletar pedido

``````- ✅ Registro e login de usuários



**Exemplo de criação de pedido:**- ✅ Visualização do cardápio com produtos disponíveis

```json

{3. **Acesse as aplicações:**- ✅ Criação de pedidos com múltiplos itens

  "customerName": "João Silva",

  "customerTable": "Mesa 5",- Frontend: http://localhost:4200- ✅ Adição de observações por item e pedido geral

  "observations": "Sem cebola",

  "items": [- Order Service: http://localhost:8080- ✅ Cálculo automático do valor total

    {

      "productId": 1,- Kitchen Service: http://localhost:8081- ✅ Interface responsiva e moderna

      "quantity": 2,

      "observations": "Bem passado"- RabbitMQ Management: http://localhost:15672 (guest/guest)

    },

    {### Para Cozinha

      "productId": 3,

      "quantity": 14. **Para parar os serviços:**- ✅ Dashboard em tempo real com pedidos pendentes e em preparo

    }

  ]```bash- ✅ Atualização automática quando novos pedidos chegam (SPA-level push)

}

```docker-compose down- ✅ Visualização detalhada dos itens de cada pedido



### Kitchen Service (Port 8081)```- ✅ Botões de ação rápida (Iniciar/Marcar como Pronto)



#### Pedidos da Cozinha- ✅ Cards coloridos por status (Amarelo: Aguardando, Azul: Em Preparo)

```http

GET /api/kitchen/orders                    # Listar pedidos (pendentes e em preparo)### Opção 2: Execução Local (Desenvolvimento)- ✅ Contadores de pedidos por status

PUT /api/kitchen/orders/{id}/status        # Atualizar status do pedido na cozinha

```- ✅ Modal com detalhes completos do pedido



**Parâmetros de status:**#### Backend

- `PENDENTE` - Pedido criado, aguardando preparo

- `EM_PREPARO` - Pedido em preparação### Sistema

- `PRONTO` - Pedido finalizado

- `ENTREGUE` - Pedido entregue ao cliente1. **Certifique-se de ter RabbitMQ e MySQL rodando:**- ✅ Autenticação JWT



## 📨 Fluxo de Mensageria```bash- ✅ Comunicação assíncrona entre microsserviços via RabbitMQ



### RabbitMQ Configurationdocker-compose up db rabbitmq- ✅ Persistência em banco de dados relacional

- **Exchange:** `restaurant.exchange` (Topic)

- **Routing Keys:**```- ✅ Sistema de notificações visuais (toasts)

  - `pedido.criado` → Queue: `pedido.criado.queue`

  - `pedido.finalizado` → Queue: `pedido.finalizado.queue`- ✅ Tratamento de erros e validações



### Fluxo Completo2. **Execute o Order Service:**



1. **Cliente cria pedido no frontend**```bash## 🐳 Como Executar

   - Frontend envia `POST /api/orders` para Order Service

cd order-service

2. **Order Service processa o pedido**

   - Valida dados e calcula valores./mvnw spring-boot:run### Pré-requisitos

   - Persiste no banco MySQL (status: PENDENTE)

   - Publica evento `PedidoCriadoEvent` no RabbitMQ```- Docker e Docker Compose instalados



3. **Kitchen Service consome o evento**- Portas disponíveis: 3306, 4200, 5672, 8080, 8081, 15672

   - Recebe `PedidoCriadoEvent` da queue

   - Cria registro na tabela `kitchen_orders`3. **Execute o Kitchen Service:**

   - Armazena informações completas do pedido

```bash### Opção 1: Docker Compose (Recomendado)

4. **Frontend da cozinha atualiza automaticamente**

   - Kitchen dashboard recarrega lista periodicamentecd kitchen-service

   - Novos pedidos aparecem automaticamente

./mvnw spring-boot:run1. **Clone o repositório e navegue até a pasta:**

5. **Cozinheiro gerencia o pedido**

   - Clica em "Iniciar" → status muda para `EM_PREPARO```````bash

   - Clica em "Pronto" → status muda para `PRONTO`

   - Kitchen Service publica `PedidoFinalizadoEvent`cd TrabalhoFinal



6. **Order Service atualiza status final**#### Frontend```

   - Consome `PedidoFinalizadoEvent`

   - Atualiza status no banco de dados



## 🎨 Funcionalidades do Frontend```bash2. **Inicie todos os serviços:**



### Sistema de Autenticaçãocd frontend/restaurante```bash

- Formulários de login e registro

- Armazenamento de token JWT no localStoragenpm installdocker-compose up --build

- Guards para proteção de rotas

- Tratamento de erros de autenticaçãonpm start```



### Tela de Cardápio (Order Create)```

- Grid responsivo de produtos

- Contador de quantidade por produto3. **Acesse as aplicações:**

- Observações gerais e por item

- Resumo do pedido com valor totalOu use `cmd` se houver problemas com ExecutionPolicy no PowerShell:- Frontend: http://localhost:4200

- Validações de formulário

```cmd- Order Service: http://localhost:8080

### Dashboard da Cozinha

- Cards coloridos por status do pedidocd frontend\restaurante- Kitchen Service: http://localhost:8081

- Contadores em tempo real (Aguardando / Em Preparo)

- Lista inline de produtos por pedidonpm install- RabbitMQ Management: http://localhost:15672 (guest/guest)

- Botões de ação direta nos cards

- Modal com detalhes completosnpm start

- Atualização automática via polling

```4. **Para parar os serviços:**

### Sistema de Notificações

- Toasts de sucesso (verde)```bash

- Toasts de erro (vermelho)

- Auto-dismiss após 3 segundos## 📁 Estrutura do Projetodocker-compose down

- Animações suaves

```

## 🔧 Configurações Importantes

```

### application.properties (Order Service)

```propertiesTrabalhoFinal/### Opção 2: Execução Local (Desenvolvimento)

spring.datasource.url=jdbc:mysql://localhost:3307/restaurant?createDatabaseIfNotExist=true

spring.rabbitmq.host=localhost├── order-service/              # Microsserviço de pedidos

server.port=8080

```│   ├── src/#### Backend



### application.properties (Kitchen Service)│   │   └── main/

```properties

spring.datasource.url=jdbc:mysql://localhost:3307/kitchen?createDatabaseIfNotExist=true│   │       ├── java/com/restaurant/easy/1. **Certifique-se de ter RabbitMQ e MySQL rodando:**

spring.rabbitmq.host=localhost

server.port=8081│   │       │   ├── config/           # Configurações (RabbitMQ, CORS, Security)```bash

```

│   │       │   ├── controller/       # Controllers RESTdocker-compose up db rabbitmq

### Environment Variables (Frontend)

O frontend aponta para:│   │       │   ├── dto/              # Data Transfer Objects```

- Order Service: `http://localhost:8080`

- Kitchen Service: `http://localhost:8081`│   │       │   ├── model/            # Entidades JPA



## 🐛 Troubleshooting│   │       │   ├── repository/       # Repositórios2. **Execute o Order Service:**



### Problema: Frontend não conecta ao backend│   │       │   └── service/          # Lógica de negócio```bash

**Solução:** Verifique se os serviços backend estão rodando com `docker-compose ps` e acessíveis nas portas 8080 e 8081.

│   │       └── resources/cd order-service

### Problema: Pedidos não aparecem na cozinha

**Solução:** │   │           └── application.properties./mvnw spring-boot:run

1. Verifique RabbitMQ Management (http://localhost:15672)

2. Confirme que as queues foram criadas│   ├── Dockerfile```

3. Veja logs dos serviços: `docker-compose logs kitchen-service`

│   └── pom.xml

### Problema: Erro de CORS no navegador

**Solução:** Verifique a configuração do `CorsConfig` no Order Service - deve permitir `http://localhost:4200`.│3. **Execute o Kitchen Service:**



### Problema: npm não executa no PowerShell├── kitchen-service/            # Microsserviço da cozinha```bash

**Solução:** Use `cmd` ao invés do PowerShell ou configure o ExecutionPolicy:

```powershell│   ├── src/cd kitchen-service

Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned

```│   │   └── main/./mvnw spring-boot:run



### Problema: Erro de conexão com MySQL│   │       ├── java/com/restaurant/kitchen/```

**Solução:** Aguarde o healthcheck do MySQL completar. O Docker Compose está configurado para esperar o MySQL estar pronto antes de iniciar os serviços.

│   │       │   ├── config/           # Configurações RabbitMQ

### Problema: Porta já em uso

**Solução:** Verifique se alguma porta (3307, 5672, 8080, 8081, 4200) já está sendo usada e pare o processo:│   │       │   ├── consumer/         # Consumers de mensagens#### Frontend

```bash

# Windows PowerShell│   │       │   ├── controller/       # Controllers REST

netstat -ano | findstr :8080

```│   │       │   ├── dto/              # DTOs e Events```bash



## 📈 Melhorias Futuras│   │       │   ├── model/            # Entidades JPAcd frontend/restaurante



- [ ] Implementar WebSocket para push real-time multi-cliente│   │       │   ├── repository/       # Repositóriosnpm install

- [ ] Adicionar histórico completo de pedidos

- [ ] Sistema de relatórios e dashboards administrativos│   │       │   └── service/          # Lógica de negócionpm start

- [ ] Testes unitários e de integração

- [ ] CI/CD pipeline│   │       └── resources/```

- [ ] Monitoramento com Prometheus e Grafana

│   │           └── application.properties

## 📄 Licença

│   ├── DockerfileOu use `cmd` se houver problemas com ExecutionPolicy no PowerShell:

Projeto desenvolvido para fins educacionais.

│   └── pom.xml```cmd

---

│cd frontend\restaurante

**Desenvolvido com ❤️ utilizando Spring Boot, RabbitMQ e Angular**

├── frontend/restaurante/       # Aplicação Angularnpm install

│   ├── src/npm start

│   │   └── app/```

│   │       ├── components/           # Componentes standalone

│   │       │   ├── login.component.ts## 📁 Estrutura do Projeto

│   │       │   ├── order-create.component.ts

│   │       │   └── kitchen-dashboard.component.ts```

│   │       ├── services/             # Serviços AngularTrabalhoFinal/

│   │       │   ├── auth.service.ts├── order-service/              # Microsserviço de pedidos

│   │       │   ├── order.service.ts│   ├── src/

│   │       │   ├── kitchen.service.ts│   │   └── main/

│   │       │   └── notification.service.ts│   │       ├── java/com/restaurant/easy/

│   │       └── guards/               # Route guards│   │       │   ├── config/           # Configurações (RabbitMQ, CORS, Security)

│   │           └── auth.guard.ts│   │       │   ├── controller/       # Controllers REST

│   ├── package.json│   │       │   ├── dto/              # Data Transfer Objects

│   └── angular.json│   │       │   ├── model/            # Entidades JPA

││   │       │   ├── repository/       # Repositórios

└── docker-compose.yml          # Orquestração de todos os serviços│   │       │   └── service/          # Lógica de negócio

```│   │       └── resources/

│   │           └── application.properties

## 🔌 APIs│   ├── Dockerfile

│   └── pom.xml

### Order Service (Port 8080)│

├── kitchen-service/            # Microsserviço da cozinha

#### Autenticação│   ├── src/

```http│   │   └── main/

POST /api/auth/register│   │       ├── java/com/restaurant/kitchen/

POST /api/auth/login│   │       │   ├── config/           # Configurações RabbitMQ

GET  /api/│   │       │   ├── consumer/         # Consumers de mensagens

```│   │       │   ├── controller/       # Controllers REST

│   │       │   ├── dto/              # DTOs e Events

#### Produtos (Cardápio)│   │       │   ├── model/            # Entidades JPA

```http│   │       │   ├── repository/       # Repositórios

GET    /api/products              # Listar todos os produtos│   │       │   └── service/          # Lógica de negócio

GET    /api/products/{id}         # Buscar produto por ID│   │       └── resources/

POST   /api/products              # Criar novo produto (Admin)│   │           └── application.properties

PUT    /api/products/{id}         # Atualizar produto (Admin)│   ├── Dockerfile

DELETE /api/products/{id}         # Deletar produto (Admin)│   └── pom.xml

```│

├── frontend/restaurante/       # Aplicação Angular

#### Pedidos│   ├── src/

```http│   │   └── app/

GET    /api/orders                # Listar todos os pedidos│   │       ├── components/           # Componentes standalone

GET    /api/orders/{id}           # Buscar pedido por ID│   │       │   ├── login.component.ts

POST   /api/orders                # Criar novo pedido│   │       │   ├── order-create.component.ts

PUT    /api/orders/{id}/status    # Atualizar status do pedido│   │       │   └── kitchen-dashboard.component.ts

DELETE /api/orders/{id}           # Deletar pedido│   │       ├── services/             # Serviços Angular

```│   │       │   ├── auth.service.ts

│   │       │   ├── order.service.ts

**Exemplo de criação de pedido:**│   │       │   ├── kitchen.service.ts

```json│   │       │   └── notification.service.ts

{│   │       └── guards/               # Route guards

  "customerName": "João Silva",│   │           └── auth.guard.ts

  "customerTable": "Mesa 5",│   ├── Dockerfile

  "observations": "Sem cebola",│   ├── package.json

  "items": [│   └── angular.json

    {│

      "productId": 1,└── docker-compose.yml          # Orquestração de todos os serviços

      "quantity": 2,```

      "observations": "Bem passado"

    },## 🔌 APIs

    {

      "productId": 3,### Order Service (Port 8080)

      "quantity": 1

    }#### Autenticação

  ]```http

}POST /api/auth/register

```POST /api/auth/login

GET  /api/

### Kitchen Service (Port 8081)```



#### Pedidos da Cozinha#### Produtos (Cardápio)

```http```http

GET /api/kitchen/orders                    # Listar pedidos (pendentes e em preparo)GET    /api/products              # Listar todos os produtos

PUT /api/kitchen/orders/{id}/status        # Atualizar status do pedido na cozinhaGET    /api/products/{id}         # Buscar produto por ID

```POST   /api/products              # Criar novo produto (Admin)

PUT    /api/products/{id}         # Atualizar produto (Admin)

**Parâmetros de status:**DELETE /api/products/{id}         # Deletar produto (Admin)

- `PENDENTE` - Pedido criado, aguardando preparo```

- `EM_PREPARO` - Pedido em preparação

- `PRONTO` - Pedido finalizado#### Pedidos

- `ENTREGUE` - Pedido entregue ao cliente```http

GET    /api/orders                # Listar todos os pedidos

## 📨 Fluxo de MensageriaGET    /api/orders/{id}           # Buscar pedido por ID

POST   /api/orders                # Criar novo pedido

### RabbitMQ ConfigurationPUT    /api/orders/{id}/status    # Atualizar status do pedido

- **Exchange:** `restaurant.exchange` (Topic)DELETE /api/orders/{id}           # Deletar pedido

- **Routing Keys:**```

  - `pedido.criado` → Queue: `pedido.criado.queue`

  - `pedido.finalizado` → Queue: `pedido.finalizado.queue`**Exemplo de criação de pedido:**

```json

### Fluxo Completo{

  "customerName": "João Silva",

1. **Cliente cria pedido no frontend**  "customerTable": "Mesa 5",

   - Frontend envia `POST /api/orders` para Order Service  "observations": "Sem cebola",

  "items": [

2. **Order Service processa o pedido**    {

   - Valida dados e calcula valores      "productId": 1,

   - Persiste no banco MySQL (status: PENDENTE)      "quantity": 2,

   - Publica evento `PedidoCriadoEvent` no RabbitMQ      "observations": "Bem passado"

    },

3. **Kitchen Service consome o evento**    {

   - Recebe `PedidoCriadoEvent` da queue      "productId": 3,

   - Cria registro na tabela `kitchen_orders`      "quantity": 1

   - Armazena informações completas do pedido    }

  ]

4. **Frontend da cozinha atualiza automaticamente**}

   - Kitchen dashboard recarrega lista periodicamente```

   - Novos pedidos aparecem automaticamente

### Kitchen Service (Port 8081)

5. **Cozinheiro gerencia o pedido**

   - Clica em "Iniciar" → status muda para `EM_PREPARO`#### Pedidos da Cozinha

   - Clica em "Pronto" → status muda para `PRONTO````http

   - Kitchen Service publica `PedidoFinalizadoEvent`GET /api/kitchen/orders                    # Listar pedidos (pendentes e em preparo)

PUT /api/kitchen/orders/{id}/status        # Atualizar status do pedido na cozinha

6. **Order Service atualiza status final**```

   - Consome `PedidoFinalizadoEvent`

   - Atualiza status no banco de dados**Parâmetros de status:**

- `PENDENTE` - Pedido criado, aguardando preparo

## 🎨 Funcionalidades do Frontend- `EM_PREPARO` - Pedido em preparação

- `PRONTO` - Pedido finalizado

### Sistema de Autenticação- `ENTREGUE` - Pedido entregue ao cliente (futuro)

- Formulários de login e registro

- Armazenamento de token JWT no localStorage## 📨 Fluxo de Mensageria

- Guards para proteção de rotas

- Tratamento de erros de autenticação### RabbitMQ Configuration

- **Exchange:** `restaurant.exchange` (Topic)

### Tela de Cardápio (Order Create)- **Routing Keys:**

- Grid responsivo de produtos  - `pedido.criado` → Queue: `pedido.criado.queue`

- Contador de quantidade por produto  - `pedido.finalizado` → Queue: `pedido.finalizado.queue`

- Observações gerais e por item

- Resumo do pedido com valor total### Fluxo Completo

- Validações de formulário

1. **Cliente cria pedido no frontend**

### Dashboard da Cozinha   - Frontend envia `POST /api/orders` para Order Service

- Cards coloridos por status do pedido

- Contadores em tempo real (Aguardando / Em Preparo)2. **Order Service processa o pedido**

- Lista inline de produtos por pedido   - Valida dados e calcula valores

- Botões de ação direta nos cards   - Persiste no banco MySQL (status: PENDENTE)

- Modal com detalhes completos   - Publica evento `PedidoCriadoEvent` no RabbitMQ

- Atualização automática via polling

3. **Kitchen Service consome o evento**

### Sistema de Notificações   - Recebe `PedidoCriadoEvent` da queue

- Toasts de sucesso (verde)   - Cria registro na tabela `kitchen_orders`

- Toasts de erro (vermelho)   - Armazena informações do pedido em JSON

- Auto-dismiss após 3 segundos

- Animações suaves4. **Frontend da cozinha atualiza automaticamente**

   - OrderService emite via RxJS Subject `orderCreated$`

## 🔧 Configurações Importantes   - Kitchen dashboard se inscreve e recarrega lista

   - Fallback: polling a cada 30 segundos

### application.properties (Order Service)

```properties5. **Cozinheiro gerencia o pedido**

spring.datasource.url=jdbc:mysql://localhost:3307/restaurant?createDatabaseIfNotExist=true   - Clica em "Iniciar" → status muda para `EM_PREPARO`

spring.rabbitmq.host=localhost   - Clica em "Pronto" → status muda para `PRONTO`

server.port=8080   - Kitchen Service publica `PedidoFinalizadoEvent`

```

6. **Order Service atualiza status final**

### application.properties (Kitchen Service)   - Consome `PedidoFinalizadoEvent`

```properties   - Atualiza status no banco de dados

spring.datasource.url=jdbc:mysql://localhost:3307/kitchen?createDatabaseIfNotExist=true

spring.rabbitmq.host=rabbitmq## 🎨 Funcionalidades do Frontend

server.port=8081

```### Sistema de Autenticação

- Formulários de login e registro

### Environment Variables (Frontend)- Armazenamento de token JWT no localStorage

O frontend aponta para:- Guards para proteção de rotas

- Order Service: `http://localhost:8080`- Tratamento de erros de autenticação

- Kitchen Service: `http://localhost:8081`

### Tela de Cardápio (Order Create)

## 🐛 Troubleshooting- Grid responsivo de produtos

- Contador de quantidade por produto

### Problema: Frontend não conecta ao backend- Observações gerais e por item

**Solução:** Verifique se os serviços backend estão rodando e acessíveis nas portas 8080 e 8081.- Resumo do pedido com valor total

- Validações de formulário

### Problema: Pedidos não aparecem na cozinha

**Solução:** ### Dashboard da Cozinha

1. Verifique RabbitMQ Management (http://localhost:15672)- Cards coloridos por status do pedido

2. Confirme que as queues foram criadas- Contadores em tempo real (Aguardando / Em Preparo)

3. Veja logs dos serviços: `docker-compose logs kitchen-service`- Lista inline de produtos por pedido

- Botões de ação direta nos cards

### Problema: Erro de CORS no navegador- Modal com detalhes completos

**Solução:** Verifique a configuração do `CorsConfig` no Order Service - deve permitir `http://localhost:4200`.- Atualização automática via RxJS



### Problema: npm não executa no PowerShell### Sistema de Notificações

**Solução:** Use `cmd` ao invés do PowerShell ou configure o ExecutionPolicy:- Toasts de sucesso (verde)

```powershell- Toasts de erro (vermelho)

Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned- Auto-dismiss após 3 segundos

```- Animações suaves



### Problema: Erro de conexão com MySQL## 🔧 Configurações Importantes

**Solução:** Aguarde o healthcheck do MySQL completar. O Docker Compose está configurado para esperar o MySQL estar pronto antes de iniciar os serviços.

### application.properties (Order Service)

## 📈 Melhorias Futuras```properties

spring.datasource.url=jdbc:mysql://db:3306/restaurant

- [ ] Implementar WebSocket para push real-time multi-clientespring.rabbitmq.host=rabbitmq

- [ ] Adicionar histórico completo de pedidosserver.port=8080

- [ ] Sistema de relatórios e dashboards administrativos```

- [ ] Testes unitários e de integração

- [ ] CI/CD pipeline### application.properties (Kitchen Service)

- [ ] Monitoramento com Prometheus e Grafana```properties

spring.datasource.url=jdbc:mysql://db:3306/kitchen

## 📄 Licençaspring.rabbitmq.host=rabbitmq

server.port=8081

Projeto desenvolvido para fins educacionais.```



---### Environment Variables (Frontend)

O frontend aponta para:

**Desenvolvido com ❤️ utilizando Spring Boot, RabbitMQ e Angular**- Order Service: `http://localhost:8080`

- Kitchen Service: `http://localhost:8081`

## 🐛 Troubleshooting

### Problema: Frontend não conecta ao backend
**Solução:** Verifique se os serviços backend estão rodando e acessíveis nas portas 8080 e 8081.

### Problema: Pedidos não aparecem na cozinha
**Solução:** 
1. Verifique RabbitMQ Management (http://localhost:15672)
2. Confirme que as queues foram criadas
3. Veja logs dos serviços: `docker-compose logs kitchen-service`

### Problema: Erro de CORS no navegador
**Solução:** Verifique a configuração do `CorsConfig` no Order Service - deve permitir `http://localhost:4200`.

### Problema: "undefinedx Item" na listagem de produtos
**Solução:** Já corrigido! O sistema agora trata corretamente os nomes dos produtos usando `?.` (optional chaining) e fallbacks.

### Problema: npm não executa no PowerShell
**Solução:** Use `cmd` ao invés do PowerShell ou configure o ExecutionPolicy:
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

## 📈 Próximas Melhorias

- [ ] Implementar WebSocket para push real-time multi-cliente
- [ ] Adicionar histórico completo de pedidos
- [ ] Sistema de relatórios e dashboards administrativos
- [ ] Testes unitários e de integração
- [ ] CI/CD pipeline
- [ ] Monitoramento com Prometheus e Grafana
- [ ] Cache com Redis

## 📄 Licença

Projeto desenvolvido para fins educacionais.

---

**Desenvolvido com ❤️ utilizando Spring Boot, RabbitMQ e Angular**
