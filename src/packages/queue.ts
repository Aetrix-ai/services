import { Kafka, type Consumer } from "kafkajs";
import { logger } from "./config.js";
export class KafkaClient {
  private clientId: string;
  private broker: string;
  private topic: string;
  private consumer: Consumer | null = null;

  constructor(clientId: string, broker: string, topic: string) {
    this.clientId = clientId;
    this.broker = broker;
    this.topic = topic;
    this.start();
  }
  private async start() {
    await this.createConsumer();
  }
  async createConsumer() {
    //provide a unique client id for each consumer
    const clientId = `aetrix-${this.topic}-${Date.now()}-consumer`;
    const groupId = `${this.topic}-group`;

    const kafka = new Kafka({
      clientId: this.clientId,
      brokers: [this.broker],
    });

    logger.info(`✅ Kafka consumer initialized [${clientId}]`);

    this.consumer = kafka.consumer({ groupId });
    await this.consumer.connect();
  }

  async startConsumer(callback: (message: string) => Promise<void>) {
    if (!this.consumer) {
      throw new Error("Consumer is not initialized");
    }
    await this.consumer.subscribe({ topic: "email.jobs" });

    await this.consumer.run({
      eachMessage: async ({ topic, partition, message }) => {
        try {
          const msgValue = message.value?.toString() || "";
          logger.info(`Received message: ${msgValue} on topic: ${topic}`);
          //TODO:  add types after parsing
          const parsedMessage = JSON.parse(msgValue);
          await callback(parsedMessage);
        } catch (error) {
          logger.error(`Error processing message: ${error}`);
        }
      },
    });

    logger.info(`🚀 Kafka consumer started on topic [${this.topic}]`);
  }
  // Logic to execute Kafka operations
  // on message consumption/production
}
