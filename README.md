# Amazon/Flipkart Basic Clone

A complete full-stack e-commerce style application using React.js (Frontend) and Spring Boot (Backend). 
It features a secure JWT-based authentication system, Single Sign-On (Google OAuth2), Role-Based Access Control (RBAC), Product Management, and User Profile Management.

## Features List
1. **User Authentication (JWT-based)**: Secure login and registration.
2. **Single Sign-On (SSO)**: One-click login using Google integrated with Spring Security OAuth2.
3. **Role-Based Access Control (RBAC)**: Admin users can add/edit/delete products. Regular users can only view products.
4. **Product Management System**: Complete product catalog for the dashboard.
5. **User Profile Management**: Update personal details and change local passwords.
6. **Predefined Accounts**: `admin/admin123` and `user/user123` created automatically upon startup.
7. **Clean Architecture**: Follows best industry practices (Controller, Service, Repository, DTO).

## Technologies Used
- **Backend**: Java 17, Spring Boot 3.2, Spring Security, Spring Data JPA, JWT, OAuth2 Client, MySQL.
- **Frontend**: React 18, Vite, React Router, Axios, CSS (Amazon Theme).

## API Endpoints

### Auth APIs (Public)
- `POST /api/auth/login` - Login with username/password, returns JWT.
- `POST /api/auth/register` - Create a new user account.
- `GET /oauth2/authorization/google` - Trigger Google SSO login flow.

### Product APIs
- `GET /api/products` - Get all products (Public/Protected).
- `GET /api/products/{id}` - Get a single product by ID.
- `POST /api/products` - Create a product (ADMIN only).
- `PUT /api/products/{id}` - Update a product (ADMIN only).
- `DELETE /api/products/{id}` - Delete a product (ADMIN only).

### User APIs
- `GET /api/users/profile` - Get logged-in user profile.
- `PUT /api/users/profile` - Update profile.
- `PUT /api/users/change-password` - Update current password using old password.

## Setup Instructions

### 1. Database Setup
1. Ensure you have **MySQL** installed and running on port `3306`.
2. Access your MySQL instance (e.g., via MySQL Workbench or CLI) and create a database named `ecommerce`:
   ```sql
   CREATE DATABASE ecommerce;
   ```
3. The application is configured to connect using the default username `root` and password `password`. 
   > **Note**: If your MySQL credentials differ, update them in `backend/src/main/resources/application.properties`.
4. Tables will be automatically created upon Backend startup thanks to Hibernate's `ddl-auto=update`. Local `admin` and `user` accounts will be populated automatically.

### 2. Backend Setup
1. Open a terminal and navigate to the `backend` directory.
2. If you have Maven installed, you can build and run it with:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```
   *Alternatively, if running in an IDE like IntelliJ or Eclipse, simply open the `backend` folder as a Maven project and run `EcommerceApplication.java`.*
3. For Google OAuth2, you need to replace `YOUR_GOOGLE_CLIENT_ID` and `YOUR_GOOGLE_CLIENT_SECRET` in `application.properties` with your actual credentials from Google Cloud Console.
4. The backend server will run on `http://localhost:8080`.

### 3. Frontend Setup
1. Open another terminal and navigate to the `frontend` directory.
2. Install the necessary Node modules:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Access the frontend app at `http://localhost:5173`. 

*(We configured CORS and OAuth2 success handlers assuming frontend runs on port 5173.)*

Enjoy building and exploring!
