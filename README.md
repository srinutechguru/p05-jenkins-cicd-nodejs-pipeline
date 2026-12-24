p05-jenkins-cicd-nodejs-pipeline/
├── app/
│   ├── server.js
│   ├── package.json
│   ├── test.js
│   └── Dockerfile
├── k8s/
│   ├── base/
│   │   ├── kustomization.yaml
│   │   ├── namespace.yaml
│   │   └── app.yaml
│   └── overlays/
│       ├── dev/
│       │   └── kustomization.yaml
│       ├── qa/
│       │   └── kustomization.yaml
│       ├── perf/
│       │   └── kustomization.yaml
│       ├── uat/
│       │   └── kustomization.yaml
│       ├── pre-prod/
│       │   └── kustomization.yaml
│       └── prod/
│           └── kustomization.yaml
├── argocd/
│   └── applicationset.yaml
├── scripts/
│   ├── build-and-load.sh
│   ├── validate.sh
│   └── autofix.sh
├── docs/
│   ├── local_instructions_execution_validation.txt
│   ├── jenkins_instructions_execution_validation.txt
│   └── jenkins.gitops_instructions_execution_validation.txt
├── sonar-project.properties
├── .env.example
├── .gitignore
├── .gitignore.example
├── Jenkinsfile
├── Jenkinsfile.gitops
└── README.md

===================

# p05-jenkins-cicd-nodejs-pipeline

End-to-end **Automated CI/CD & DevSecOps Pipeline for Node.js** built for **Method 1 (Mac mini + OrbStack + KinD `cka` cluster)**, integrating:
- **Jenkins** (`http://localhost:8080`) — Direct CI/CD with 6 approval gates + GitOps (`[skip ci]`)
- **SonarQube** (`http://localhost:9000`) — Static Application Security Testing (SAST)
- **Nexus** (`http://localhost:808`) — Versioned `.tar.gz` release artifact storage
- **Trivy** — Container image CVE scanning
- **Docker Hub** (`srinutechguru/p05-node-cicd`) — Versioned image registry
- **Kustomize + ArgoCD** (`https://192.168.97.202/`) — 6-environment promotion (`dev` → `qa` → `perf` → `uat` → `pre-prod` → `prod`)

## Quick Start
```bash
cp .env.example .env
chmod +x scripts/*.sh
./scripts/validate.sh
