// Cenário prático: Producer + Consumer no Kafka
// Evento order-created produzido pelo serviço de checkout e consumido pelo serviço de billing.

import { Kafka, logLevel } from "kafkajs";

export interface KafkaOrderCreatedEvent {
  orderId: string;
  userId: string;
  total: number;
  occurredAt: string;
}

export function buildKafkaOrderMessage(event: KafkaOrderCreatedEvent) {
  return {
    key: event.orderId,
    value: JSON.stringify(event),
  };
}

export async function runKafkaScenario(): Promise<void> {
  const brokersEnv = process.env.KAFKA_BROKERS ?? "localhost:9092";
  const brokers = brokersEnv.split(",").map((b) => b.trim()).filter(Boolean);
  const topic = process.env.KAFKA_TOPIC ?? "orders-created";
  const groupId = process.env.KAFKA_GROUP_ID ?? "billing-service";

  console.log("\n[Kafka] Iniciando cenário Producer + Consumer...");
  console.log(`[Kafka] Brokers: ${brokers.join(", ")}`);
  console.log(`[Kafka] Topic: ${topic}, GroupId: ${groupId}`);

  const kafka = new Kafka({
    clientId: "orders-scenario-client",
    brokers,
    logLevel: logLevel.ERROR,
  });

  const producer = kafka.producer();
  const consumer = kafka.consumer({ groupId });

  try {
    await producer.connect();
    await consumer.connect();

    // Consumer: serviço de billing
    await consumer.subscribe({ topic, fromBeginning: true });

    await consumer.run({
      eachMessage: async ({ topic, partition, message }) => {
        const value = message.value?.toString("utf-8");
        console.log(
          `[Kafka] Consumer (billing) recebeu mensagem do tópico ${topic} [partição ${partition}]:`,
          value
        );
      },
    });

    // Producer: serviço de checkout
    const event: KafkaOrderCreatedEvent = {
      orderId: "order-456",
      userId: "user-xyz",
      total: 349.9,
      occurredAt: new Date().toISOString(),
    };

    const kafkaMessage = buildKafkaOrderMessage(event);
    await producer.send({
      topic,
      messages: [kafkaMessage],
    });

    console.log("[Kafka] Producer publicou evento order-created.");

    console.log("[Kafka] Consumer está rodando e recebendo mensagens (Ctrl+C para encerrar).");
  } catch (err) {
    console.error("[Kafka] Erro ao executar cenário:", err);
  }
}
