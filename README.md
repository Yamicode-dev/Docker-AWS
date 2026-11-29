# Frontend Demo: CI/CD Pipeline with Security Scanning

A containerized frontend (HTML/CSS/JS served by Nginx) with an automated
CI/CD pipeline built on GitHub Actions. Every push to `main` builds the
Docker image, scans it for security issues, and publishes it to Docker Hub.

## Pipeline Flow

```
git push -> GitHub Actions -> Gitleaks -> Build -> Trivy -> Docker Hub
```

1. **Checkout** the latest code
2. **Gitleaks** scans for leaked secrets (passwords, tokens, API keys)
3. **Build** the Docker image
4. **Trivy** scans the image for HIGH/CRITICAL vulnerabilities (fails the pipeline if found)
5. **Login** to Docker Hub using GitHub Secrets
6. **Push** the verified image

## Security Measures

- Secret scanning with Gitleaks
- Image vulnerability scanning with Trivy
- Credentials stored in GitHub Secrets (never in code)
- Workflow permissions limited to `contents: read`
- Dependabot for GitHub Actions and base image updates
- Base image packages upgraded in Dockerfile (`apk upgrade`)

## Tech Stack

GitHub Actions, Docker, Docker Hub, Nginx (Alpine), Trivy, Gitleaks

## Run Locally

```bash
docker pull YOUR_DOCKERHUB_USERNAME/my-frontend-demo:latest
docker run -p 8080:80 YOUR_DOCKERHUB_USERNAME/my-frontend-demo:latest
```

Open http://localhost:8080

## Required GitHub Secrets

| Secret | Description |
|---|---|
| `DOCKERHUB_USERNAME` | Docker Hub username |
| `DOCKERHUB_TOKEN` | Docker Hub access token (Read & Write) |

## Project Structure

```
.
├── .github/workflows/docker-publish.yml   # CI/CD pipeline
├── Dockerfile
├── index.html
├── style.css
└── app.js
```