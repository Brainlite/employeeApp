# Employee Management System

A full-stack employee management application built with .NET 8 Web API and React with TypeScript.

## Screenshots

### Login Page
![Login](docs/login1.png)

![Employee List](docs/login2.png)

### Employee List
![Employee List](docs/list-loading.png)
![Employee List](docs/list.png)
![Employee List](docs/list-error.png)

### Add Employee
![Add Employee](docs/create.png)
![Add Employee](docs/saving.png)
![Add Employee](docs/create-error.png)

### Edit Employee
![Edit Employee](docs/update.png)


### Delete Confirmation
![Delete Confirmation](docs/confirm-delete.png)

### Swagger API Documentation
![Swagger](docs/swagger.png)

## Running the Application

### Backend (.NET API)

Use Visual Studio or the scripts below:

1. Restore dependencies:
   ```bash
   dotnet restore
   ```

2. Run the application:
   ```bash
   dotnet run
   ```

3. Access Swagger UI:
   ```
   https://localhost:56690/swagger/index.html
   ```

### Frontend (React)

1. Navigate to client folder:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Access the application:
   ```
   http://localhost:5173
   ```

## Default Credentials

- **Username:** admin
- **Password:** admin

## Tech Stack

### Backend
- .NET 8
- ASP.NET Core Web API
- Entity Framework Core (In-Memory)
- JWT Authentication
- FluentValidation
- Swagger/OpenAPI

### Frontend
- React 19
- TypeScript
- Vite
- React Router
- React Query (TanStack Query)
- Axios
- Formik