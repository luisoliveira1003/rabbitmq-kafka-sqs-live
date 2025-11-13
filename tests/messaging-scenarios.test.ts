import { describe, it, expect } from "vitest";
import { buildRabbitOrderMessage } from "../src/rabbitmq-scenario";
import { buildKafkaOrderMessage } from "../src/kafka-scenario";

describe("Mensageria - construção de mensagens", () => {
  it("deve construir mensagem RabbitMQ com o evento ORDER_CREATED", () => {
    const buffer = buildRabbitOrderMessage({
      type: "ORDER_CREATED",
      payload: { orderId: "o1", userId: "u1", total: 100 },
    });

    const parsed = JSON.parse(buffer.toString("utf-8"));
    expect(parsed.type).toBe("ORDER_CREATED");
    expect(parsed.payload.orderId).toBe("o1");
    expect(parsed.payload.total).toBe(100);
  });

  it("deve construir mensagem Kafka com key e value JSON", () => {
    const msg = buildKafkaOrderMessage({
      orderId: "o2",
      userId: "u2",
      total: 200,
      occurredAt: "2025-01-01T00:00:00.000Z",
    });

    expect(msg.key).toBe("o2");
    const parsed = JSON.parse(msg.value as string);
    expect(parsed.orderId).toBe("o2");
    expect(parsed.total).toBe(200);
  });
});
