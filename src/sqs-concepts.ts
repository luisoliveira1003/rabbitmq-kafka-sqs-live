// Amazon SQS: filas de mensagens gerenciadas pela AWS.

export function demoSqsConcepts(): void {
  console.log("Amazon SQS é um serviço de fila totalmente gerenciado pela AWS.");
  console.log("Dois tipos principais de fila:");
  console.log("- Standard: alta vazão, entrega pelo menos uma vez, ordem best-effort.");
  console.log("- FIFO: ordem garantida (First-In-First-Out) e entrega exatamente uma vez.");
  console.log("Vantagens: escalabilidade automática, alta disponibilidade, integração nativa com outros serviços AWS.");
}
