import { Kafka, Producer, ProducerRecord } from "kafkajs";
import { Logger } from "../logger/logger";

export type EventPublisher = {
  publish: (topic: string, key: string, payload: Record<string, unknown>) => Promise<void>;
  disconnect: () => Promise<void>;
};

export function createEventPublisher(
  logger: Logger,
  brokers?: string
): EventPublisher {
  if (!brokers) {
    return {
      async publish(topic, key, payload) {
        logger.info("Kafka stub publish", { topic, key, payload });
      },
      async disconnect() {
        /* no-op */
      }
    };
  }

  const kafka = new Kafka({ clientId: "cariman", brokers: brokers.split(",") });
  const producer: Producer = kafka.producer();

  let connected = false;

  async function ensureConnected(): Promise<void> {
    if (!connected) {
      await producer.connect();
      connected = true;
    }
  }

  return {
    async publish(topic, key, payload) {
      await ensureConnected();
      const record: ProducerRecord = {
        topic,
        messages: [{ key, value: JSON.stringify(payload) }]
      };
      await producer.send(record);
      logger.info("Event published", { topic, key });
    },
    async disconnect() {
      if (connected) {
        await producer.disconnect();
        connected = false;
      }
    }
  };
}
