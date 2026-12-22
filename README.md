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

## Deploy one container on Render
Create a Render Web Service from this repository and select Docker as the runtime.
Use the repository root as the build context and `./Dockerfile` as the Dockerfile
path. The image builds the frontend and packages it with Spring Boot, which serves
both the UI and `/api` on the same Render-assigned port. No separate frontend
service or port setting is needed. Records are in memory and reset when the
service restarts.

## Run without Docker
Requirements: JDK 17+, Maven 3.9+, Node.js 18+ and npm.

Run the Java backend from `backend`:
```bash
mvn spring-boot:run
```

Run the frontend from `frontend`:
```bash
npm install
npm run dev
# or: npm start
```
Open http://127.0.0.1:5173. Both frontend commands build the TypeScript before
starting the development server. Use `npm run build` to build without serving.

## Debug in VS Code
Install the Java Extension Pack. If the services are not already running, use
the Run Task menu to run **backend: debug** and **frontend: serve**; the frontend
task builds the TypeScript and serves it at http://127.0.0.1:5173. Then select
**Debug Full Stack** in Run and Debug to attach to the backend debugger on port
5005 and launch Edge with TypeScript source maps. The debugger binds to loopback
only. Stop any existing backend using port 8080 before starting **backend: debug**.

## Demo login
This is a UI-only demo login. Enter any username and password to continue.
It is not real authentication and must not be used in production.

## Important medical disclaimer
This project only organizes screening information and assigns transparent workflow labels.
It does not diagnose cancer, estimate cancer probability, recommend treatment, or replace
clinical judgement. Priority labels are workflow flags only.
