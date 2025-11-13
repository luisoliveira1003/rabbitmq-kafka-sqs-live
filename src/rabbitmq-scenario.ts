// Cenário prático: Producer + Consumer no RabbitMQ
// Evento: ORDER_CREATED enviado pelo serviço de checkout para o serviço de billing.

import amqp from "amqplib";

export interface OrderCreatedPayload {
  orderId: string;
  userId: string;
  total: number;
}

export interface OrderCreatedEvent {
  type: "ORDER_CREATED";
  payload: OrderCreatedPayload;
}

export function buildRabbitOrderMessage(event: OrderCreatedEvent): Buffer {
  return Buffer.from(JSON.stringify(event), "utf-8");
}

export async function runRabbitmqScenario(): Promise<void> {
  const url = process.env.RABBITMQ_URL ?? "amqp://localhost";
  const exchange = process.env.RABBITMQ_EXCHANGE ?? "orders-exchange";
  const routingKey = process.env.RABBITMQ_ROUTING_KEY ?? "order.created";
  const queue = process.env.RABBITMQ_QUEUE ?? "billing-orders";

  console.log("\n[RabbitMQ] Iniciando cenário Producer + Consumer...");
  console.log(`[RabbitMQ] URL: ${url}`);
  console.log(`[RabbitMQ] Exchange: ${exchange}, Queue: ${queue}, RoutingKey: ${routingKey}`);

  let connection;
  let channel;

  try {
    connection = await amqp.connect(url);
    channel = await connection.createChannel();

    await channel.assertExchange(exchange, "topic", { durable: true });
    await channel.assertQueue(queue, { durable: true });
    await channel.bindQueue(queue, exchange, routingKey);

    // Producer simulado: serviço de checkout publica ORDER_CREATED
    const event: OrderCreatedEvent = {
      type: "ORDER_CREATED",
      payload: {
        orderId: "order-123",
        userId: "user-abc",
        total: 199.9,
      },
    };

    const message = buildRabbitOrderMessage(event);
    channel.publish(exchange, routingKey, message, {
      contentType: "application/json",
      persistent: true,
    });
    console.log("[RabbitMQ] Producer publicou evento ORDER_CREATED.");

    // Consumer: serviço de billing consome da fila
    await channel.consume(
      queue,
      (msg) => {
        if (!msg) return;
        const content = msg.content.toString("utf-8");
        console.log("[RabbitMQ] Consumer (billing) recebeu:", content);
        channel!.ack(msg);
      },
      { noAck: false }
    );

    console.log("[RabbitMQ] Consumer está aguardando mensagens (Ctrl+C para encerrar).");
  } catch (err) {
    console.error("[RabbitMQ] Erro ao executar cenário:", err);
  }
}
