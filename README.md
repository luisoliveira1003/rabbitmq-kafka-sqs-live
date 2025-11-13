# RabbitMQ x Kafka x SQS – Mensageria Distribuída

Exemplos utilizados/planejados para a live **RabbitMQ x Kafka x SQS – Desvendando a Mensageria Distribuída**.

Baseado nos tópicos dos slides:
- Message Broker x Event Streaming
- RabbitMQ: Exchanges, Queues, Roteamento, Confiabilidade
- Kafka: Tópicos, Partições, Consumer Groups, Replayability
- SQS: filas gerenciadas na AWS (Standard x FIFO)
- Comparação de modelos e principais casos de uso

Além da parte conceitual, incluí **dois cenários práticos**:
- Um cenário de Producer + Consumer usando **RabbitMQ**
- Um cenário de Producer + Consumer usando **Kafka**

## Requisitos

- Node.js 18+
- npm, yarn ou pnpm
- Para executar os cenários reais:
  - Um broker RabbitMQ acessível (ex.: `amqp://localhost`)
  - Um cluster Kafka acessível (ex.: `localhost:9092`)

## Como rodar

```bash
# instalar dependências
npm install

# rodar exemplos conceituais + (tentar) cenários de RabbitMQ e Kafka
npm run dev

# rodar testes (não dependem de broker real)
npm test

# compilar para JavaScript
npm run build

# executar a versão compilada
npm start
```

## Arquivos principais

- `src/concepts.ts` — resumo Message Broker x Event Streaming x SQS
- `src/rabbitmq-concepts.ts` — pontos principais do RabbitMQ
- `src/kafka-concepts.ts` — pontos principais do Kafka
- `src/sqs-concepts.ts` — visão geral do SQS
- `src/rabbitmq-scenario.ts` — **cenário Producer + Consumer no RabbitMQ** para evento `ORDER_CREATED`
- `src/kafka-scenario.ts` — **cenário Producer + Consumer no Kafka** para evento `order-created`
- `src/index.ts` — ponto de entrada que executa os conceitos e, se possível, os cenários

Os testes em `tests/messaging-scenarios.test.ts` validam a construção das mensagens
(sem exigir um broker real).
