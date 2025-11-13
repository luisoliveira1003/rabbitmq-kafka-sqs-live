// Conceitos gerais de mensageria distribuída.
// Baseado nos slides da live: Message Broker x Event Streaming x SQS.

export function demoConcepts(): void {
  console.log("Message Broker (RabbitMQ, SQS):");
  console.log("- Focado na entrega de mensagens de um ponto A para um ponto B.");
  console.log("- Modelo geralmente destrutivo: após o consumo, a mensagem é removida.");
  console.log("- Ótimo para filas de tarefas, onde cada mensagem é processada uma vez.");

  console.log("\nEvent Streaming (Kafka):");
  console.log("- Focado na retenção e no fluxo contínuo de eventos.");
  console.log("- Log imutável (append-only) com possibilidade de replay dos eventos.");
  console.log("- Ideal para streaming em tempo real, event sourcing e data pipelines.");

  console.log("\nSQS (AWS):");
  console.log("- Serviço totalmente gerenciado de fila de mensagens.");
  console.log("- Fila Standard: alta vazão, entrega pelo menos uma vez, ordem best-effort.");
  console.log("- Fila FIFO: ordem garantida, exatamente uma vez, vazão menor.");
}
