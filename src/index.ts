// Ponto de entrada da live "RabbitMQ x Kafka x SQS".
// Executa os conceitos e, se possível, os cenários de Producer + Consumer.

import { demoConcepts } from "./concepts";
import { demoRabbitMqConcepts } from "./rabbitmq-concepts";
import { demoKafkaConcepts } from "./kafka-concepts";
import { demoSqsConcepts } from "./sqs-concepts";
import { runRabbitmqScenario } from "./rabbitmq-scenario";
import { runKafkaScenario } from "./kafka-scenario";

async function main() {
  console.log("=== Conceitos Gerais de Mensageria ===");
  demoConcepts();

  console.log("\n=== RabbitMQ: Message Broker ===");
  demoRabbitMqConcepts();

  console.log("\n=== Kafka: Event Streaming ===");
  demoKafkaConcepts();

  console.log("\n=== SQS: Fila Gerenciada AWS ===");
  demoSqsConcepts();

  console.log("\n=== Cenário RabbitMQ (Producer + Consumer) ===");
  await runRabbitmqScenario();

  console.log("\n=== Cenário Kafka (Producer + Consumer) ===");
  await runKafkaScenario();
}

main().catch((err) => {
  console.error("[main] Erro inesperado:", err);
});
