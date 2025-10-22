# 🍕 NestJS Pizza Order App

A full-stack web application built with NestJS and EJS for server-side rendering. This project simulates a pizza ordering system with dynamic ingredient selection, form validation, and order persistence using TypeORM and an in-memory SQLite database. It follows a clean MVC architecture and demonstrates custom repositories, cookie-based order tracking, and intuitive UI rendering.

## 🚀 Technologies Used

- Node.js 18+
- NestJS
- EJS
- Express
- TypeORM
- SQLite (in-memory)
- class-validator
- cookie-parser

## 📦 How to Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/yervandMarkosyan/pizza-order-app.git
cd pizza-order-app
```
### 2. Install 

```bash
npm install
```

### 3. Run the application

```bash
# Development
npm run start

# Watch mode
npm run start:dev
```

### 4. Access the app

```bash
http://localhost:3000/design
```
## 🧪 Features

- 🍕 Build-your-own pizza form with categorized ingredients (crust, sauce, cheese, toppings)
- 🧾 Order summary with delivery and payment details
- 🗃️ 🗃️ Custom TypeORM repository for saving orders and pizzas
- 🧠 Ingredient filtering by type using controller logic
- 🛠️ Form validation for name and ingredient selection
- 🍪 Cookie-based order tracking across multiple pizzas
- 🎨 EJS templates for dynamic server-side rendering

## 🛠️ Developer Notes

- SQLite is used in-memory for development; switch to PostgreSQL or MySQL for production
- Ingredient seeding occurs on first load via PizzaService.seedIngredients()
- Orders and pizzas are stored using TypeORM entities and repositories
- Cookie parsing enabled via cookie-parser middleware in main.ts
