# OncoScreen Assist (Educational Demo)

A full-stack patient screening workflow demo built with HTML, CSS, TypeScript (Vite), and Java Spring Boot. It uses in-memory sample data only and seeds 100 fictional patients with screening cases (`PAT-1001`–`PAT-1100` and `CASE-2001`–`CASE-2100`) on every backend startup. Do not enter real patient information.

## Project Structure

```text
OncoScreen-Assist/
├── .vscode/
│   ├── launch.json               # Attach debugger (port 5005) & launch Edge
│   └── tasks.json                # Tasks for backend debug, frontend build & serve
├── backend/
│   ├── pom.xml                   # Spring Boot 3.4.1, Java 17
│   └── src/main/java/com/oncoscreen/
│       ├── OncoScreenApplication.java
│       ├── DemoDataInitializer.java
│       ├── config/
│       │   └── CorsConfig.java
│       ├── controller/
│       │   ├── PatientController.java
│       │   └── ScreeningController.java
│       └── model/
│           ├── Patient.java
│           └── Screening.java
├── frontend/
│   ├── index.html
│   ├── styles.css
│   ├── package.json
│   ├── package-lock.json
│   ├── tsconfig.json
│   ├── vite.config.ts            # Proxies /api -> http://127.0.0.1:8080
│   └── src/
│       └── app.ts
├── .dockerignore
├── .gitignore
├── Dockerfile                    # Multi-stage build: frontend + Spring Boot JAR
├── docker-compose.yml            # Runs the unified container on port 8080
└── README.md
```

## API Endpoints

All endpoints are served under `/api`:

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/patients` | List all patients sorted by `createdAt` |
| `POST` | `/api/patients` | Create a patient (requires non-blank `name`, `age` 1–120, `consent: true`) |
| `GET` | `/api/screenings` | List all screenings sorted by `submittedAt` |
| `POST` | `/api/screenings` | Create a screening for an existing `patientId` (requires non-blank `symptoms` and `duration`) |

### Priority Flag Rules

Both `ScreeningController.java` and `frontend/src/app.ts` (for the offline `localStorage` fallback) assign one of three workflow labels:

- **Urgent Review**: `symptoms` or `history` (case-insensitive) contains `emergency`, `severe`, or `urgent`.
- **Review Soon**: `duration` is `"More than 3 months"` or `"1–3 months"`.
- **Routine**: all other cases.

These rules are transparent workflow flags only, not a clinical assessment.

## Run with Docker

Requirements: Docker with the Compose plugin.

```bash
docker compose up --build
```

Open http://localhost:8080. The same Spring Boot container serves both the UI and `/api`. Stop with `Ctrl+C`; run `docker compose down` to remove the container.

## Deploy on Render

Create a Render **Web Service** from this repository with:

- **Branch**: `master`
- **Runtime**: `Docker`
- **Build Context**: `.` (repository root)
- **Dockerfile Path**: `./Dockerfile`

The container builds the TypeScript frontend, copies `index.html`, `styles.css`, and `dist/` into Spring Boot's `src/main/resources/static/`, and listens on `${PORT:-8080}`. Records are in memory and reset whenever the service restarts.

## Run without Docker

Requirements: JDK 17+, Maven 3.9+, Node.js 18+ (Dockerfile uses Node 20), and npm.

1. Start the backend from `backend/`:
   ```bash
   mvn spring-boot:run
   ```
   Backend runs on http://localhost:8080.

2. Start the frontend from `frontend/`:
   ```bash
   npm install
   npm run dev
   ```
   Open http://127.0.0.1:5173. `npm run dev` (and `npm start`) runs `tsc` first via `predev`, then starts Vite with `/api` proxied to `http://127.0.0.1:8080`. Use `npm run build` to compile TypeScript without starting the server.

## Debug in VS Code

Install the Java Extension Pack. Run the tasks **backend: debug** and **frontend: serve**, then launch **Debug Full Stack** from Run and Debug to attach to the backend JDWP debugger on `127.0.0.1:5005` and open Edge with TypeScript source maps at http://127.0.0.1:5173. Stop any existing backend using port 8080 first.

## Known Limitations

- **Demo login only**: Accepting any username and password in the UI; there is no backend authentication or session handling.
- **In-memory storage**: Data is stored in `ConcurrentHashMap` instances and resets on every backend restart.
- **Offline fallback**: If `/api` requests fail, the frontend falls back to browser `localStorage` (`demoPatients`, `demoScreenings`) and displays a toast notification.
- **Permissive CORS**: `CorsConfig.java` allows `allowedOrigins("*")` on `/api/**` for `GET`, `POST`, and `OPTIONS`.
- **No automated test suite**: Neither backend nor frontend includes tests yet.

## Medical Disclaimer

This project only organizes screening information and assigns transparent workflow labels. It does not diagnose cancer, estimate cancer probability, recommend treatment, or replace clinical judgement. Priority labels are workflow flags only.
