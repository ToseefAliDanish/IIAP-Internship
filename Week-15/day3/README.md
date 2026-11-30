### Day 3 — Docker Fundamentals and Docker Compose

## Topics Covered

- Docker fundamentals.
- Docker images.
- Docker containers.
- Docker Hub.
- Dockerfile.
- Docker volumes.
- Docker networking.
- Docker Compose.
- Environment variables.
- Container port mapping.
- Next.js containerization.
- PostgreSQL containerization.

## Important Definitions

- **Docker:** A platform for packaging and running applications in containers.
- **Container:** An isolated environment where an application runs.
- **Image:** A template used to create containers.
- **Docker Hub:** An online registry for Docker images.
- **Dockerfile:** A file containing instructions to build an image.
- **Volume:** Persistent storage used by containers.
- **Docker Compose:** A tool for managing multiple containers.
- **Container Network:** Allows containers to communicate.
- **Port Mapping:** Connects a host port to a container port.
- **Environment Variable:** Stores application configuration outside source code.
- **YAML:** A human-readable configuration file format.
- **.dockerignore:** Excludes unnecessary files from Docker build context.

## Important Docker Commands

```bash
docker --version
docker compose version
docker pull nginx
docker images
docker ps
docker ps -a
docker run -d -p 8080:80 nginx
docker stop CONTAINER_ID
docker start CONTAINER_ID
docker rm CONTAINER_ID
docker rmi IMAGE_NAME
docker logs CONTAINER_ID
docker exec -it CONTAINER_ID sh
```
