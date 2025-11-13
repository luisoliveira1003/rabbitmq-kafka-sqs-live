// RabbitMQ: arquitetura e características principais.

export function demoRabbitMqConcepts(): void {
  console.log("RabbitMQ é um Message Broker que implementa o protocolo AMQP.");
  console.log("Arquitetura: Produtores -> Exchanges -> Bindings -> Queues -> Consumidores.");
  console.log("Tipos de Exchange: direct, fanout, topic (e headers).");
  console.log("Confiabilidade: Publisher Confirms e Consumer ACKs garantem entrega.");
  console.log("Persistência: filas duráveis e mensagens persistentes podem sobreviver a falhas.");
  console.log("Casos de uso típicos: filas de tarefas, microsserviços, transações críticas.");
}
