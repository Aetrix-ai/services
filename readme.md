# Aetrix AI Workers

A comprehensive worker backend system for Aetrix AI that provides distributed processing capabilities through specialized worker services powered by Kafka message queues.

## Overview

This repository contains all worker services for the Aetrix AI platform. Each worker is designed to handle specific tasks in a distributed, scalable manner using Kafka for reliable message processing and task distribution.

## Project Structure

```
workers/
├── src/
│   ├── packages/           # Shared packages and utilities
│   │   ├── config.ts      # Environment configuration and validation
│   │   ├── queue.ts       # KafkaClient implementation for message handling
│   │   ├── types.ts       # TypeScript type definitions
│   │   └── ai.ts          # AI service integrations (planned)
│   └── workers/           # Individual worker implementations
│       ├── email-worker.ts    # Email processing worker
│       ├── github-worker.ts   # Git operations worker
│       ├── docs-worker.ts     # Documentation generation worker
│       └── deploy-worker.ts   # Deployment automation worker
├── dist/                  # Compiled JavaScript output
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
└── readme.md            # This file
```

## Architecture

The system is built on a **Kafka-based message queue architecture** that enables:

- **Event-driven processing**: Workers consume messages from Kafka topics
- **Horizontal scalability**: Multiple worker instances can process messages in parallel
- **Fault tolerance**: Kafka ensures message delivery and worker failure recovery
- **Decoupled services**: Each worker operates independently
- **Load distribution**: Messages are automatically distributed across available workers

### Core Components

#### KafkaClient (`src/packages/queue.ts`)
- Manages Kafka consumer connections
- Handles message subscription and processing
- Provides error handling and logging
- Supports dynamic topic subscription

#### Configuration (`src/packages/config.ts`)
- Environment-based configuration management
- Validation for required environment variables
- Separate development and production modes
- Integrated logging with Pino

## Available Workers

| Worker | Status | Description | Purpose |
|--------|--------|-------------|---------|
| **Email Worker** | 🚧 Planned | Email service integration | Handles automated email communications and notifications |
| **GitHub Worker** | 🚧 Planned | Git repository management | Automates code pushing and repository operations |
| **Docs Generator** | 🚧 Planned | AI-powered documentation creation | Automatically generates and publishes documentation |
| **Deployer** | 🚧 Planned | Application deployment service | Manages automated deployments and infrastructure |

> **Note**: The deployer and GitHub workers are separated to provide flexibility for users who want codebase management without automatic deployment.

## Quick Start

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager
- Git
- **Kafka broker** (local or remote)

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

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   # Required
   KAFKA_BROKER=localhost:9092
   KAFKA_TOPIC=your-topic-name

   # Optional (required in production)
   OPENAI_API_KEY=your-openai-api-key
   ENVIRONMENT=development
   ```

### Development

#### Build the TypeScript code
```bash
npm run build
```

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

## Technology Stack

- **TypeScript**: Type-safe development with modern ES modules
- **Kafka**: Distributed message streaming platform for reliable task processing
- **KafkaJS**: Native Kafka client for Node.js
- **Pino**: High-performance logging library
- **Dotenv**: Environment variable management

## Current Implementation Status

### ✅ Implemented
- **Kafka Integration**: Full KafkaClient implementation with consumer management
- **Configuration System**: Environment-based config with validation
- **Logging Infrastructure**: Structured logging with Pino
- **TypeScript Setup**: Modern TypeScript configuration with ES modules
- **Build System**: Automated compilation and development scripts

### 🚧 In Progress
- **Worker Implementations**: Individual worker logic (email, GitHub, docs, deploy)
- **Message Type Definitions**: Structured message schemas
- **AI Service Integration**: LLM API integrations

### 📋 Planned
- **Error Handling**: Enhanced error recovery and retry mechanisms
- **Monitoring**: Health checks and metrics collection
- **Testing**: Comprehensive test suite
- **Docker Support**: Containerization for easy deployment

## Development Notes

### Kafka Consumer Implementation

The `KafkaClient` class provides:
- Automatic consumer group management
- Message parsing and error handling
- Configurable topic subscription
- Connection management and reconnection

### Environment Configuration

The configuration system supports:
- **Development mode**: Relaxed validation, localhost defaults
- **Production mode**: Strict validation, all credentials required
- **Automatic validation**: Environment variable checking on startup

### Worker Pattern

Each worker follows the pattern:
1. Initialize KafkaClient with specific topic
2. Define message processing callback
3. Handle business logic for the worker type
4. Log operations and errors appropriately

## Kafka Setup

For local development, you can run Kafka using Docker:

```bash
# Start Kafka with Docker Compose (example)
docker run -d \
  --name kafka \
  -p 9092:9092 \
  -e KAFKA_ZOOKEEPER_CONNECT=localhost:2181 \
  -e KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://localhost:9092 \
  confluentinc/cp-kafka:latest
```

## Contributing

We welcome contributions! Please:

1. Follow the existing TypeScript patterns
2. Add appropriate logging for new features
3. Update environment configuration as needed
4. Test with both development and production configurations

## License

This project is licensed under the ISC License - see the package.json file for details.

## Support

For support and questions, please open an issue in this repository or contact the Aetrix AI team.
