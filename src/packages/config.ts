import pino from "pino";
import dotenv from "dotenv";
dotenv.config();

export const logger = pino({
  transport: {
    target: "pino-pretty",
    options: { colorize: true },
  },
});

const Credentials = {
  //TODO: Replace it with gemini // or any provided LLM api key
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  KAFKA_CLIENT_ID: process.env.KAFKA_CLIENT_ID,
  KAFKA_GROUP_ID: process.env.KAFKA_GROUP_ID,
  KAFKA_BROKER: process.env.KAFKA_BROKER,
  KAFKA_TOPIC: process.env.KAFKA_TOPIC,
  ENVIRONMENT: process.env.ENVIRONMENT || "development",
};

export const loadConfig = (): typeof Credentials => {
  if (Credentials.ENVIRONMENT !== "development" && Credentials.ENVIRONMENT !== "production") {
    logger.error("ENVIRONMENT must be either 'development' or 'production'");
    throw new Error("ENVIRONMENT must be either 'development' or 'production'");
  }

  // Validate required credentials in production
  if (Credentials.ENVIRONMENT === "production") {
    logger.info("Running in production mode");
    if (!Credentials.OPENAI_API_KEY) {
      logger.error("Missing OPENAI_API_KEY in environment variables");
      throw new Error("Missing OPENAI_API_KEY in environment variables");
    }

    if (!Credentials.KAFKA_CLIENT_ID) {
      logger.error("Missing KAFKA_CLIENT_ID in environment variables");
      throw new Error("Missing KAFKA_CLIENT_ID in environment variables");
    }

    if (!Credentials.KAFKA_GROUP_ID) {
      logger.error("Missing KAFKA_GROUP_ID in environment variables");
      throw new Error("Missing KAFKA_GROUP_ID in environment variables");
    }

    if (!Credentials.KAFKA_BROKER) {
      logger.error("Missing KAFKA_BROKER in environment variables");
      throw new Error("Missing KAFKA_BROKER in environment variables");
    }

    if (!Credentials.KAFKA_TOPIC) {
      logger.error("Missing KAFKA_TOPIC in environment variables");
      throw new Error("Missing KAFKA_TOPIC in environment variables");
    }
    // All required credentials are present or development mode
    // Proceed with application logic
  } else {
    logger.info("Running in development mode");
    if (!Credentials.OPENAI_API_KEY) {
      logger.warn("Missing OPENAI_API_KEY in environment variables");
    }

    if (!Credentials.KAFKA_CLIENT_ID) {
      logger.warn("Missing KAFKA_CLIENT_ID in environment variables");
      // client id is required even in development to connect to kafka
      throw new Error("Missing KAFKA_CLIENT_ID in environment variables");
    }

    if (!Credentials.KAFKA_GROUP_ID) {
      // Group ID is required even in development to connect to Kafka
      logger.error("Missing KAFKA_GROUP_ID in environment variables");
      throw new Error("Missing KAFKA_GROUP_ID in environment variables");
    }

    if (!Credentials.KAFKA_BROKER) {
      logger.error("Missing KAFKA_BROKER in environment variables");
      Credentials.KAFKA_BROKER = "localhost:9092"; // Default to localhost for development
    }

    if (!Credentials.KAFKA_TOPIC) {
      // Topic is required even in development to connect to Kafka to consume/produce messages
      logger.error("Missing KAFKA_TOPIC in environment variables");
      throw new Error("Missing KAFKA_TOPIC in environment variables");
    }
  }

  return Credentials;
};
