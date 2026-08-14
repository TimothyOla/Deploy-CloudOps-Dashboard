# CloudOps Dashboard

A production-style DevOps showcase project: a FastAPI backend and React frontend, containerized with Docker, deployed to AWS EKS via Terraform, Kubernetes, and Helm, with automated CI/CD through GitHub Actions.

![CI/CD](https://github.com/TimothyOla/Deploy-CloudOps-Dashboard/actions/workflows/deploy.yml/badge.svg)

## Overview

CloudOps Dashboard demonstrates an end-to-end DevOps pipeline — from infrastructure provisioning to application deployment — using tools commonly found in production environments:

- **Infrastructure as Code** with Terraform (VPC, EKS, ECR)
- **Containerization** with Docker
- **Orchestration** with Kubernetes (Amazon EKS)
- **Package management** with Helm
- **CI/CD automation** with GitHub Actions (build → push to ECR → deploy via Helm)

## Architecture

```
┌─────────────┐      ┌──────────────┐      ┌─────────────────────┐
│   React     │─────▶│   FastAPI    │─────▶│  PostgreSQL + Redis │
│  Frontend   │      │   Backend    │      │                     │
└─────────────┘      └──────────────┘      └─────────────────────┘
                             │
                      ┌──────▼───────┐
                      │  Amazon EKS  │
                      │ (Kubernetes) │
                      └──────────────┘
```

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Python, FastAPI, Gunicorn + Uvicorn |
| Frontend | React, Vite, Axios |
| Database / Cache | PostgreSQL, Redis |
| Containerization | Docker, Docker Compose |
| Infrastructure | Terraform (AWS VPC, EKS, ECR) |
| Orchestration | Kubernetes, Helm |
| CI/CD | GitHub Actions |

## Repository Structure

```
.
├── backend/          # FastAPI application + Dockerfile
├── frontend/          # React + Vite dashboard UI
├── terraform/         # AWS infrastructure (VPC, EKS, ECR)
├── k8s/                # Raw Kubernetes manifests
├── helm/cloudops-api/  # Helm chart for the API deployment
├── docker-compose.yml  # Local dev environment (API + Postgres + Redis)
└── .github/workflows/  # CI/CD pipeline
```

## Getting Started

### Prerequisites

- Docker & Docker Compose
- Node.js 18+
- Terraform >= 1.5
- kubectl & Helm 3
- AWS CLI configured with appropriate credentials

### Run locally with Docker Compose

```bash
docker-compose up --build
```

This starts the FastAPI backend on `http://localhost:8000`, along with PostgreSQL and Redis.

### Run the frontend

```bash
cd frontend
npm install
npm run dev
```

## Deployment

### 1. Provision infrastructure

```bash
cd terraform
terraform init
terraform apply
```

This provisions a VPC, an EKS cluster, and an ECR repository on AWS.

### 2. Deploy the application

The application deploys automatically via GitHub Actions on every push to `main`:

1. Builds the Docker image and pushes it to Amazon ECR (tagged with the commit SHA and `latest`)
2. Updates the kubeconfig for the target EKS cluster
3. Deploys/upgrades the release using the Helm chart in `helm/cloudops-api`

To deploy manually:

```bash
aws eks update-kubeconfig --region us-east-1 --name cloudops-eks
helm upgrade --install cloudops-api ./helm/cloudops-api \
  --set image.tag=<image-tag> \
  --set image.repository=<ecr-registry>/cloudops-api
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API status message |
| GET | `/health` | Health check (used by Kubernetes liveness/readiness probes) |

## Roadmap

- [ ] Wire up PostgreSQL and Redis in the backend (currently provisioned but unused)
- [ ] Add automated tests and a lint/test gate to the CI pipeline
- [ ] GitOps deployment via ArgoCD
- [ ] Observability with Prometheus, Grafana, and Loki
- [ ] Container image scanning with Trivy
- [ ] Environment-specific Helm values (dev/staging/prod)

## License

MIT