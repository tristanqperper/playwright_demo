import { expect, test } from '@playwright/test';

interface TodoPayload {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

test.describe('Todos API @todos @regression', () => {
  test('GET all todos @get', async ({ request }) => {
    const response = await request.get('/todos');

    expect(response.status()).toBe(200);
    console.log(await response.json());
  });

  test('GET todo 1 @get', async ({ request }) => {
    const response = await request.get('/todos/1');

    expect(response.status()).toBe(200);
    console.log(await response.json());
  });

  for (const todoId of [1, 2, 4, 8]) {
    test(`GET todo ${todoId} from examples @get`, async ({ request }) => {
      const response = await request.get(`/todos/${todoId}`);

      expect(response.status()).toBe(200);
      console.log(await response.json());
    });
  }

  test('POST a todo @post', async ({ request }) => {
    const payload: TodoPayload = {
      userId: 101,
      id: 101,
      title: 'Test todos creation',
      completed: false,
    };
    const response = await request.post('/todos', { data: payload });

    expect(response.status()).toBe(201);
    console.log(await response.json());
  });
});
