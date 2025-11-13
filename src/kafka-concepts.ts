// Kafka: plataforma de Event Streaming.

export function demoKafkaConcepts(): void {
  console.log("Kafka é uma Event Streaming Platform distribuída.");
  console.log("Mensagens são armazenadas em tópicos, divididos em partições.");
  console.log("Cada partição é um log imutável, com leituras controladas por offsets.");
  console.log("Consumer Groups permitem que múltiplas instâncias consumam em paralelo.");
  console.log("Pontos fortes: alta vazão, retenção configurável, replayability.");
}
