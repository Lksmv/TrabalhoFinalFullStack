# 🍽️ Sistema de Gestão de Restaurante

Sistema fullstack para gerenciamento de pedidos em restaurantes, utilizando Spring Boot, RabbitMQ, MySQL e Angular.

## 👥 Integrante
- Lucas Miguel Vieira

## 📑 Descrição
Este projeto implementa um sistema de pedidos para restaurantes, com:
- Dois microsserviços backend (order-service e kitchen-service)
- Comunicação assíncrona via RabbitMQ
- Banco de dados relacional MySQL
- Frontend moderno em Angular

## 🏗️ Arquitetura
```
┌─────────────┐      HTTP      ┌──────────────┐
│  Frontend   │◄──────────────►│ OrderService │
│  Angular    │               │ Spring Boot  │
└─────────────┘               └──────┬───────┘
                                      │
                                      ▼
                                ┌──────────────┐
                                │  RabbitMQ    │
                                └──────┬───────┘
                                      │
                                      ▼
                                ┌──────────────┐
                                │KitchenService│
                                │ Spring Boot  │
                                └──────┬───────┘
                                      │
                                      ▼
                                ┌──────────────┐
                                │   MySQL      │
                                └──────────────┘
```

## 🚀 Tecnologias
- Java 17, Spring Boot 3.x, Spring Data JPA, Spring AMQP, Lombok
- MySQL 8, RabbitMQ 3.x
- Angular 18+, TypeScript, RxJS, TailwindCSS
- Docker & Docker Compose

## ✨ Funcionalidades
- Cadastro/login de usuários (JWT)
- CRUD de produtos (cardápio)
- Criação e acompanhamento de pedidos
- Dashboard da cozinha em tempo real
- Atualização automática de status
- Notificações visuais

## 🐳 Como Executar

### Pré-requisitos
- Docker e Docker Compose instalados
- Node.js 18+ e npm (para rodar frontend)

### 1. Subir backend (Docker Compose)
Na raiz do projeto:
```bash
cd TrabalhoFinal
docker-compose up --build
```
Aguarde todos os containers subirem (MySQL, RabbitMQ, order-service, kitchen-service).

### 2. Rodar frontend (Angular)
Em outro terminal:
```bash
cd frontend/restaurante
npm install
ng serve
```
Acesse: http://localhost:4200

### 3. Parar serviços
- Backend: `docker-compose down`
- Frontend: `Ctrl+C` no terminal do ng serve

## 📁 Estrutura do Projeto
```
TrabalhoFinal/
├── order-service/         # Microsserviço de pedidos
│   ├── src/main/java/com/restaurant/easy/
│   ├── Dockerfile
│   └── pom.xml
├── kitchen-service/       # Microsserviço da cozinha
│   ├── src/main/java/com/restaurant/kitchen/
│   ├── Dockerfile
│   └── pom.xml
├── frontend/restaurante/  # Frontend Angular
│   ├── src/app/
│   ├── package.json
│   └── angular.json
└── docker-compose.yml     # Orquestração dos serviços
```

## 🔌 APIs Principais
### Order Service (8080)
- POST   /api/auth/register, /api/auth/login
- GET    /api/products, /api/products/{id}
- POST   /api/products
- PUT    /api/products/{id}
- DELETE /api/products/{id}
- GET    /api/orders, /api/orders/{id}
- POST   /api/orders
- PUT    /api/orders/{id}/status
- DELETE /api/orders/{id}

### Kitchen Service (8081)
- GET    /api/kitchen/orders
- PUT    /api/kitchen/orders/{id}/status

## 📨 Mensageria (RabbitMQ)
- order-service publica evento `PedidoCriadoEvent` ao criar pedido
- kitchen-service consome, salva e publica `PedidoFinalizadoEvent` ao finalizar
- order-service consome evento de finalização e atualiza status

## 🐛 Troubleshooting
- Verifique containers com `docker-compose ps`
- RabbitMQ Management: http://localhost:15672 (guest/guest)
- Se portas ocupadas, pare processos ou altere as portas
- Se frontend não conecta, cheque CORS e URLs
