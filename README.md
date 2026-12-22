# OncoScreen Assist (Educational Demo)

A small full-stack patient screening workflow demo using HTML, CSS, TypeScript and Java Spring Boot.
It uses in-memory sample data only and creates 100 fictional patient records with screening cases
each time the backend starts. Do not enter real patient information.

## Run with Docker
Requirements: Docker with the Compose plugin.

From the project root, build and start both services:
```bash
docker compose up --build
```

Open the frontend at http://localhost:8081. The backend API is available at
http://localhost:8080. Stop the services with `Ctrl+C`; run `docker compose down`
to remove the containers.

## Run without Docker
Requirements: JDK 17+, Maven 3.9+, Node.js 18+ and npm.

Run the Java backend from `backend`:
```bash
mvn spring-boot:run
```

Build the frontend from `frontend`:
```bash
npm install
npm run build
```
Then open `frontend/index.html` in a browser (or use VS Code Live Server).

## Demo login
This is a UI-only demo login. Enter any username and password to continue.
It is not real authentication and must not be used in production.

## Important medical disclaimer
This project only organizes screening information and assigns transparent workflow labels.
It does not diagnose cancer, estimate cancer probability, recommend treatment, or replace
clinical judgement. Priority labels are workflow flags only.
