# Aetrix AI Workers

A comprehensive worker backend system for Aetrix AI that provides distributed processing capabilities through specialized worker services.

## Overview

This repository contains all worker services for the Aetrix AI platform. Each worker is designed to handle specific tasks in a distributed, scalable manner, enabling efficient processing of various AI and automation workflows.

## Available Workers

| Worker | Description | Purpose |
|--------|-------------|---------|
| **Email Worker** | Email service integration using Resend | Handles automated email communications and notifications |
| **GitHub Worker** | Git repository management | Automates code pushing and repository operations |
| **Docs Generator** | AI-powered documentation creation | Automatically generates and publishes documentation |
| **Deployer** | Application deployment service | Manages automated deployments and infrastructure |

> **Note**: The deployer and GitHub workers are separated to provide flexibility for users who want codebase management without automatic deployment.

## Quick Start

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Aetrix-ai/workers.git
   cd workers
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

### Development

#### Start all workers in development mode
```bash
npm run dev
```

#### Start individual workers
```bash
# Email worker
npm run dev:mailer

# GitHub worker
npm run dev:github

# Documentation generator
npm run dev:docs

# Deployer service
npm run dev:deployer
```

### Production

#### Build the project
```bash
npm run build
```

#### Start all workers in production mode
```bash
npm run start
```

#### Start individual workers in production
```bash
# Email worker
npm run start:mailer

# GitHub worker
npm run start:github

# Documentation generator
npm run start:docs

# Deployer service
npm run start:deployer
```

## Architecture

Each worker operates independently and can be scaled horizontally based on demand. The modular design allows for:

- **Independent scaling** of individual services
- **Fault isolation** - if one worker fails, others continue operating
- **Flexible deployment** - deploy only the workers you need
- **Easy maintenance** - update workers individually without affecting the entire system

## Contributing

We welcome contributions! Please read our contributing guidelines and submit pull requests for any improvements.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please open an issue in this repository or contact the Aetrix AI team.
