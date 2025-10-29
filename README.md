
# URL Shortener (Spring Boot + React)

A minimal URL shortener project with a Spring Boot backend and a React frontend.

This repository contains:

- Backend: Java, Spring Boot, Maven (root project)
- Frontend: React (Vite) in `url-shortener-react/`

## Highlights

- REST API to create short URLs, redirect endpoints, and track click events
- JWT authentication for users
- Small React SPA for creating and managing shortened URLs

## Repository layout

```
.
├─ pom.xml                   # Maven parent / backend
├─ src/main/java/...         # Spring Boot application
├─ url-shortener-react/      # React frontend (Vite)
└─ README.md
```

## Prerequisites

- Java 17+ (or as defined by `pom.xml`)
- Maven 3.6+
- Node.js 16+ and npm/yarn for frontend

## Backend — Run locally

1. Build and run with Maven (from repo root):

```
mvn clean package
mvn spring-boot:run
```

2. Or run the generated jar:

```
java -jar target/url-shortener-sb-<version>.jar
```

The backend will start on the port defined in `src/main/resources/application.properties` (default 8080).

### Environment variables

Add any required environment variables (for production or local overrides) as `.env` or by setting system env vars. Typical values:

- `SPRING_DATASOURCE_URL` — JDBC URL for the database
- `SPRING_DATASOURCE_USERNAME` — DB user
- `SPRING_DATASOURCE_PASSWORD` — DB password
- `JWT_SECRET` — secret for signing JWTs

Keep secrets out of the repository. Use the `.env` file locally (it's ignored by `.gitignore`).

## Frontend — Run locally

1. Install dependencies and start dev server:

```
cd url-shortener-react
npm install
npm run dev
```

2. The frontend dev server (Vite) runs on port 3000 or as configured. Use `VITE_API_URL` (or your project's env var) to point the frontend to the backend during development.

## Build for production

Backend: `mvn clean package` — produces a jar in `target/`.

Frontend: in `url-shortener-react` run:

```
npm run build
```


