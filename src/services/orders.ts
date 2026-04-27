import { mockOrders } from '@/mock';
import type { Order } from '@/types/domain';

const SIMULATED_LATENCY_MS = 320;

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const fetchOrders = async (): Promise<Order[]> => {
  await wait(SIMULATED_LATENCY_MS);
  return mockOrders;
};

export const fetchOrder = async (orderId: string): Promise<Order | null> => {
  await wait(SIMULATED_LATENCY_MS);
  return mockOrders.find((o) => o.id === orderId) ?? null;
};

export const ordersKeys = {
  all: ['orders'] as const,
  list: () => ['orders', 'list'] as const,
  detail: (id: string) => ['orders', 'detail', id] as const,
};
