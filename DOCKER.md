# Running this Angular SSR app in Docker

A beginner-friendly, step-by-step guide. No prior Docker knowledge assumed.

---

## What is Docker (30-second version)?

Docker packages your app and everything it needs to run (Node.js, dependencies, config) into a single, self-contained unit called an **image**. When you run that image, Docker creates a **container** — an isolated mini-environment on your machine. The app inside has no idea it's not running on a "real" server.

Key terms you'll see:

| Term | Analogy |
|------|---------|
| **Image** | A recipe / blueprint (read-only) |
| **Container** | A running instance of that recipe |
| **Dockerfile** | The instructions for building an image |
| **Build context** | The folder Docker reads when building |
| **Port mapping** | A tunnel from your laptop → the container |

---

## Files added to this project

Two files were added at the root of this repo:

```
Dockerfile        ← instructions for building the image
.dockerignore     ← files Docker should NOT copy (like .gitignore)
```

### How the Dockerfile works (multi-stage build)

The Dockerfile has **two stages**:

1. **`builder` stage** — uses a full Node.js image, installs all dependencies, and compiles the Angular app with `npm run build`.
2. **`runner` stage** — starts from a clean Node.js image and copies only the compiled `dist/` folder plus production dependencies. Dev tooling (TypeScript, Angular CLI, etc.) is left behind, so the final image is much smaller.

```
Your source code
      │
      ▼
[Stage 1: builder]  ──  npm ci  ──  npm run build
      │
      │ (only dist/ is copied across)
      ▼
[Stage 2: runner]   ──  npm ci --omit=dev  ──  node server.mjs
      │
      ▼
Docker image (~small)
```

---

## Prerequisites

- Docker Desktop installed and **running** (you should see the Docker whale icon in your system tray).
- A terminal open at the root of this project (`C:\src\playground\ng-app-v21`).

---

## Step-by-step guide

### Step 1 — Verify Docker is working

Open a terminal and run:

```bash
docker --version
```

You should see something like `Docker version 27.x.x`. If you get "command not found", start Docker Desktop first.

---

### Step 2 — Build the Docker image

```bash
docker build -t ng-app-v21 .
```

**What this does:**
- `docker build` — tells Docker to build an image.
- `-t ng-app-v21` — gives the image a name ("tag"). You can choose any name.
- `.` — the build context is the current folder (where the Dockerfile lives).

**What you'll see:**  
Docker runs each line in the Dockerfile one by one and prints the progress. The first build takes a few minutes (downloading Node.js, running `npm ci`, building Angular). Subsequent builds are much faster because Docker caches layers.

---

### Step 3 — Run the container

```bash
docker run -p 4000:4000 --name ng-demo ng-app-v21
```

**What this does:**
- `docker run` — creates and starts a container from the image.
- `-p 4000:4000` — maps port 4000 on **your laptop** → port 4000 **inside the container**. Format is `host:container`.
- `--name ng-demo` — gives the container a friendly name so you can refer to it later.
- `ng-app-v21` — the image to use.

**What you'll see:**
```
Node Express server listening on http://localhost:4000
```

Open your browser and go to **http://localhost:4000** — the app is live!

---

### Step 4 — Stop the container

Press `Ctrl+C` in the terminal where the container is running, or from another terminal:

```bash
docker stop ng-demo
```

---

## Running in the background (detached mode)

If you don't want to keep a terminal window open, add the `-d` flag:

```bash
docker run -d -p 4000:4000 --name ng-demo ng-app-v21
```

The container runs silently in the background. To see its output (logs):

```bash
docker logs ng-demo
docker logs -f ng-demo   # -f = follow (live streaming)
```

---

## Handy Docker commands for day-to-day use

```bash
# List running containers
docker ps

# List ALL containers (including stopped ones)
docker ps -a

# Start a stopped container
docker start ng-demo

# Stop a running container
docker stop ng-demo

# Remove a container (must be stopped first)
docker rm ng-demo

# List all images on your machine
docker images

# Remove an image
docker rmi ng-app-v21

# Remove the container and run fresh (one-liner)
docker rm -f ng-demo && docker run -d -p 4000:4000 --name ng-demo ng-app-v21

# Open a shell inside a running container (useful for debugging)
docker exec -it ng-demo sh
```

---

## Rebuilding after code changes

Containers are **immutable** — you can't update a running container in place. It is a frozen snapshot of the image it was created from. So after editing your app, the process is always: rebuild the image → recreate the container.

```bash
# 1. Rebuild the image
docker build -t ng-app-v21 .

# 2. Stop and remove the old container
docker rm -f ng-demo

# 3. Start a new container from the updated image
docker run -d -p 4000:4000 --name ng-demo ng-app-v21
```

Steps 2+3 as a one-liner:
```bash
docker rm -f ng-demo && docker run -d -p 4000:4000 --name ng-demo ng-app-v21
```

**Rebuilds are fast after the first time** because Docker caches layers. If you only changed app code (not `package.json`), Docker skips the `npm ci` step entirely and only re-runs `npm run build`.

---

## How port mapping works (visual)

```
Your browser
    │
    │  http://localhost:4000
    │
    ▼
Your laptop (host)
    │  port 4000 on the host...
    │
    ▼  ...is tunneled into the container
Docker container
    │  port 4000 inside the container
    │
    ▼
Express server (Angular SSR)
```

You could map to a different host port if 4000 is already in use:

```bash
docker run -p 8080:4000 --name ng-demo ng-app-v21
# App is now at http://localhost:8080
```

---

## Checking the image size

```bash
docker images ng-app-v21
```

This shows how big the final image is. The multi-stage build keeps it small by throwing away the compiler and dev dependencies after the build step.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `port is already allocated` | Another process uses port 4000. Use `-p 4200:4000` instead. |
| `name is already in use` | A container named `ng-demo` already exists. Run `docker rm -f ng-demo` first. |
| Container exits immediately | Check logs: `docker logs ng-demo` |
| Build fails on `npm run build` | Make sure your app builds locally first: `npm run build` |
| `Cannot connect to the Docker daemon` | Docker Desktop is not running — start it first. |

---

## Multiple apps — one container or many?

**One container per app** — that's the standard practice Docker itself recommends.

Each app gets its own image and its own container, running on different ports:

```
Image A (ng-app-v21)       Image B (my-other-app)
       │                          │
       ▼                          ▼
  Container A               Container B
  port 4000                 port 4001
```

Why not put two apps in one container?
- Containers are designed around **one process**. Mixing apps breaks that model.
- If one app crashes, you don't want it taking the other down.
- Scaling, logging, and updating become messy.

To add a second Angular app:

```bash
cd C:\src\my-other-angular-app

# Add a Dockerfile (same pattern as this one), then:
docker build -t my-other-app .
docker run -d -p 4001:4000 --name my-other-demo my-other-app
```

In Docker Desktop you'd then see two containers (ports 4000 and 4001) and two images.

---

## Images tab vs Containers tab in Docker Desktop

For day-to-day use the **Containers tab is where the action is** — it shows what's running, lets you start/stop/remove containers, and streams logs. That's all you need most of the time.

The **Images tab** adds a few things Containers doesn't cover:

- **Disk usage** — images take up space (100–500 MB each). The Images tab shows the size of each one so you know what's eating your disk.
- **Cleanup** — every `docker build` can leave behind old image layers. You can spot and delete them here.
- **Pre-pulled base images** — if you download an image (e.g. `postgres`) before creating a container from it, it appears in Images but not yet in Containers.

The key insight: an image can exist with zero containers running from it (e.g. you built it but haven't run it yet, or you deleted the container but kept the image as a blueprint). Containers tab won't show it — Images tab will.

**For your playground use case:** ignore the Images tab until your disk fills up, then use it to clean old images with `docker image prune`.

---

## What to explore next

- **Docker Compose** — define multi-container apps (e.g., app + database) in a single `docker-compose.yml` file and start everything with `docker compose up`.
- **Environment variables** — pass config at runtime: `docker run -e MY_VAR=value ...`
- **Volumes** — mount a local folder into a container so changes are reflected immediately (useful for dev mode).
- **Docker Hub** — a public registry where you can push your image so others can pull and run it.
